(()=>{var hd=0,Ou=1,fd=2;var Aa=1,dd=2,Pr=3,ps=0,En=1,Tn=2,Gs=0,ms=1,Ra=2,Fu=3,Bu=4,pd=5;var Vs=100,md=101,gd=102,xd=103,vd=104,_d=200,bd=201,yd=202,Md=203,zu=204,ku=205,Sd=206,Ed=207,Td=208,wd=209,Ad=210,Rd=211,Cd=212,Pd=213,Id=214,Vo=0,Wo=1,qo=2,_r=3,Xo=4,jo=5,$o=6,Yo=7,Ca=0,Ld=1,Dd=2,Ui=0,Hu=1,Gu=2,Vu=3,Wu=4,qu=5,Xu=6,ju=7;var $u=300,Qi=301,gs=302,Pa=303,Ia=304,Jo=1e3,wi=1001,Zo=1002,Nt=1003,Ml=1004;var Yu=1005;var yn=1006,Nd=1007;var Ws=1008;var In=1009,Ju=1010,Zu=1011,Ir=1012,Sl=1013,hi=1014,kn=1015,fi=1016,El=1017,Tl=1018,qs=1020,Ku=35902,Qu=35899,eh=1021,th=1022,di=1023,Ri=1026,Oi=1027,wl=1028,Al=1029,xs=1030,Rl=1031;var Cl=1033,La=33776,Da=33777,Na=33778,Ua=33779,Pl=35840,Il=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Ol=37496,Fl=37488,Bl=37489,Oa=37490,zl=37491,kl=37808,Hl=37809,Gl=37810,Vl=37811,Wl=37812,ql=37813,Xl=37814,jl=37815,$l=37816,Yl=37817,Jl=37818,Zl=37819,Kl=37820,Ql=37821,ec=36492,tc=36494,nc=36495,ic=36283,sc=36284,Fa=36285,rc=36286;var oa=2300,Ko=2301,Ho=2302,Cu=2303,Pu=2400,Iu=2401,Lu=2402;var Ud=3200;var Ba=0,Od=1,es="",Qt="srgb",la="srgb-linear",ca="linear",ft="srgb";var Go=7680;var Fd=519,Bd=512,zd=513,kd=514,nh=515,Hd=516,Gd=517,ih=518,sh=519,Vd=35044;var rh="300 es",Jn=2e3,br=2001;function a0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var o0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o0.Float16Array=Float16Array);function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=ua("canvas");return i.style.display="block",i}var Ff={},yr=null;function ah(...i){let e="THREE."+i.shift();yr?yr("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=qd(i);let e="THREE."+i.shift();if(yr)yr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=qd(i);let e="THREE."+i.shift();if(yr)yr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in Ff||(Ff[e]=!0,He(...i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var jd={[Vo]:Vo,[qo]:$o,[Xo]:Xo,[_r]:jo,[Wo]:Wo,[$o]:qo,[Yo]:Yo,[jo]:_r},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ru=Math.PI/180,Qo=180/Math.PI;function za(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function c0(i,e){return(i%e+e)%e}function au(i,e,t){return(1-t)*i+t*e}function ac(i){return Math.pow(2,Math.floor(Math.log2(i)))}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function u0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function h0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fh=class fh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fh.prototype.isVector2=!0;var qe=fh,Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==p||u!==v){let x=l*f+c*p+u*v+h*y;x<0&&(f=-f,p=-p,v=-v,y=-y,x=-x);let m=1-o;if(x<.9995){let _=Math.acos(x),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,l=l*m+f*o,c=c*m+p*o,u=u*m+v*o,h=h*m+y*o}else{l=l*m+f*o,c=c*m+p*o,u=u*m+v*o,h=h*m+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+u*h+l*p-c*f,e[t+1]=l*v+u*f+c*h-o*p,e[t+2]=c*v+u*p+o*f-l*h,e[t+3]=u*v-o*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"YXZ":this._x=f*u*h+c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"ZXY":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h-f*p*v;break;case"ZYX":this._x=f*u*h-c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h+f*p*v;break;case"YZX":this._x=f*u*h+c*p*v,this._y=c*p*h+f*u*v,this._z=c*u*v-f*p*h,this._w=c*u*h-f*p*v;break;case"XZY":this._x=f*u*h-c*p*v,this._y=c*p*h-f*u*v,this._z=c*u*v+f*p*h,this._w=c*u*h+f*p*v;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dh=class dh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ou.copy(this).projectOnVector(e),this.sub(ou)}reflect(e){return this.sub(ou.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;var k=dh,ou=new k,Bf=new Rn,ph=class ph{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],v=n[8],y=s[0],x=s[3],m=s[6],_=s[1],A=s[4],T=s[7],C=s[2],b=s[5],d=s[8];return r[0]=a*y+o*_+l*C,r[3]=a*x+o*A+l*b,r[6]=a*m+o*T+l*d,r[1]=c*y+u*_+h*C,r[4]=c*x+u*A+h*b,r[7]=c*m+u*T+h*d,r[2]=f*y+p*_+v*C,r[5]=f*x+p*A+v*b,r[8]=f*m+p*T+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,v=t*h+n*f+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=h*y,e[1]=(s*c-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lu.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lu.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ph.prototype.isMatrix3=!0;var Ge=ph,lu=new Ge,zf=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f0(){let i={enabled:!0,workingColorSpace:la,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?ca:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[la]:{primaries:e,whitePoint:n,transfer:ca,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:zf,fromXYZ:kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}var rt=f0();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=ua("canvas")),sr.width=e.width,sr.height=e.height;let s=sr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ji(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d0=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=za(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cu(s[a].image)):r.push(cu(s[a]))}else r=cu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var p0=0,uu=new k,Mn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=yn,a=Ws,o=di,l=In,c=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=za(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uu).x}get height(){return this.source.getSize(uu).y}get depth(){return this.source.getSize(uu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jo:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jo:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=$u;Mn.DEFAULT_ANISOTROPY=1;var mh=class mh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],v=l[9],y=l[2],x=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(v+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,T=(p+1)/2,C=(m+1)/2,b=(u+f)/4,d=(h+y)/4,g=(v+x)/4;return A>T&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=d/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=g/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=d/r,s=g/r),this.set(n,s,r,t),this}let _=Math.sqrt((x-v)*(x-v)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(x-v)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mh.prototype.isVector4=!0;var Et=mh,tl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Mr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,n,s,r,a,o,l,c,u,h,f,p,v,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,p,v,y,x)}set(e,t,n,s,r,a,o,l,c,u,h,f,p,v,y,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=v,m[11]=y,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/rr.setFromMatrixColumn(e,0).length(),r=1/rr.setFromMatrixColumn(e,1).length(),a=1/rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+v*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=v+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,v=c*u,y=c*h;t[0]=f+y*o,t[4]=v*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-v,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,v=c*u,y=c*h;t[0]=f-y*o,t[4]=-a*h,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*u,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,p=a*h,v=o*u,y=o*h;t[0]=l*u,t[4]=v*c-p,t[8]=f*c+y,t[1]=l*h,t[5]=y*c+f,t[9]=p*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=y-f*h,t[8]=v*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+v,t[10]=f-y*h}else if(e.order==="XZY"){let f=a*l,p=a*c,v=o*l,y=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+y,t[5]=a*u,t[9]=p*h-v,t[2]=v*h-p,t[6]=o*u,t[10]=y*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m0,e,g0)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),rs.crossVectors(n,On),rs.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),rs.crossVectors(n,On)),rs.normalize(),mo.crossVectors(On,rs),s[0]=rs.x,s[4]=mo.x,s[8]=On.x,s[1]=rs.y,s[5]=mo.y,s[9]=On.y,s[2]=rs.z,s[6]=mo.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],v=n[2],y=n[6],x=n[10],m=n[14],_=n[3],A=n[7],T=n[11],C=n[15],b=s[0],d=s[4],g=s[8],M=s[12],S=s[1],R=s[5],P=s[9],L=s[13],N=s[2],z=s[6],W=s[10],F=s[14],j=s[3],X=s[7],H=s[11],te=s[15];return r[0]=a*b+o*S+l*N+c*j,r[4]=a*d+o*R+l*z+c*X,r[8]=a*g+o*P+l*W+c*H,r[12]=a*M+o*L+l*F+c*te,r[1]=u*b+h*S+f*N+p*j,r[5]=u*d+h*R+f*z+p*X,r[9]=u*g+h*P+f*W+p*H,r[13]=u*M+h*L+f*F+p*te,r[2]=v*b+y*S+x*N+m*j,r[6]=v*d+y*R+x*z+m*X,r[10]=v*g+y*P+x*W+m*H,r[14]=v*M+y*L+x*F+m*te,r[3]=_*b+A*S+T*N+C*j,r[7]=_*d+A*R+T*z+C*X,r[11]=_*g+A*P+T*W+C*H,r[15]=_*M+A*L+T*F+C*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],v=e[3],y=e[7],x=e[11],m=e[15],_=l*p-c*f,A=o*p-c*h,T=o*f-l*h,C=a*p-c*u,b=a*f-l*u,d=a*h-o*u;return t*(y*_-x*A+m*T)-n*(v*_-x*C+m*b)+s*(v*A-y*C+m*d)-r*(v*T-y*b+x*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],v=e[12],y=e[13],x=e[14],m=e[15],_=t*o-n*a,A=t*l-s*a,T=t*c-r*a,C=n*l-s*o,b=n*c-r*o,d=s*c-r*l,g=u*y-h*v,M=u*x-f*v,S=u*m-p*v,R=h*x-f*y,P=h*m-p*y,L=f*m-p*x,N=_*L-A*P+T*R+C*S-b*M+d*g;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return e[0]=(o*L-l*P+c*R)*z,e[1]=(s*P-n*L-r*R)*z,e[2]=(y*d-x*b+m*C)*z,e[3]=(f*b-h*d-p*C)*z,e[4]=(l*S-a*L-c*M)*z,e[5]=(t*L-s*S+r*M)*z,e[6]=(x*T-v*d-m*A)*z,e[7]=(u*d-f*T+p*A)*z,e[8]=(a*P-o*S+c*g)*z,e[9]=(n*S-t*P-r*g)*z,e[10]=(v*b-y*T+m*_)*z,e[11]=(h*T-u*b-p*_)*z,e[12]=(o*M-a*R-l*g)*z,e[13]=(t*R-n*M+s*g)*z,e[14]=(y*A-v*C-x*_)*z,e[15]=(u*C-h*A+f*_)*z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,v=r*h,y=a*u,x=a*h,m=o*h,_=l*c,A=l*u,T=l*h,C=n.x,b=n.y,d=n.z;return s[0]=(1-(y+m))*C,s[1]=(p+T)*C,s[2]=(v-A)*C,s[3]=0,s[4]=(p-T)*b,s[5]=(1-(f+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(v+A)*d,s[9]=(x-_)*d,s[10]=(1-(f+y))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=rr.set(s[0],s[1],s[2]).length(),o=rr.set(s[4],s[5],s[6]).length(),l=rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let c=1/a,u=1/o,h=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===Jn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===br)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===Jn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===br)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yl.prototype.isMatrix4=!0;var ut=yl,rr=new k,ii=new ut,m0=new k(0,0,0),g0=new k(1,1,1),rs=new k,mo=new k,On=new k,Hf=new ut,Gf=new Rn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gf.setFromEuler(this),this.setFromQuaternion(Gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var fa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},x0=0,Vf=new k,ar=new Rn,qi=new ut,go=new k,ta=new k,v0=new k,_0=new Rn,Wf=new k(1,0,0),qf=new k(0,1,0),Xf=new k(0,0,1),jf={type:"added"},b0={type:"removed"},or={type:"childadded",child:null},hu={type:"childremoved",child:null},fu=!0,du=!0,Pn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Cn,n=new Rn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ge}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=fu,this.matrixWorldAutoUpdate=du,this.matrixWorldNeedsUpdate=!1,this.layers=new fa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(Wf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return Vf.copy(e).applyQuaternion(this.quaternion),this.position.add(Vf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?go.copy(e):go.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(ta,go,this.up):qi.lookAt(go,ta,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(qi),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),or.child=e,this.dispatchEvent(or),or.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(b0),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),or.child=e,this.dispatchEvent(or),or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,e,v0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ta,_0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),du=e}};Pn.DEFAULT_UP=new k(0,1,0);var Wt=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},y0={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),m=this._getHandJoint(c,y);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,v=.005;c.inputState.pinching&&f>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function pu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=c0(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=pu(a,r,e+1/3),this.g=pu(a,r,e),this.b=pu(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=$d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return rt.workingToColorSpace(hn.copy(this),e),Math.round(at(hn.r*255,0,255))*65536+Math.round(at(hn.g*255,0,255))*256+Math.round(at(hn.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Qt){rt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Ns),si.s===0&&(si.h=Ns.h),Ns.s===0&&(Ns.h=si.h);let n=au(si.h,Ns.h,t),s=au(si.s,Ns.s,t),r=au(si.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Oe;Oe.NAMES=$d;var da=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Er=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ri=new k,Xi=new k,mu=new k,ji=new k,lr=new k,cr=new k,$f=new k,gu=new k,xu=new k,vu=new k,_u=new Et,bu=new Et,yu=new Et,pa=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ri.subVectors(e,t),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ri.subVectors(s,t),Xi.subVectors(n,t),mu.subVectors(e,t);let a=ri.dot(ri),o=ri.dot(Xi),l=ri.dot(mu),c=Xi.dot(Xi),u=Xi.dot(mu),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,v=(a*u-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _u.setScalar(0),bu.setScalar(0),yu.setScalar(0),_u.fromBufferAttribute(e,t),bu.fromBufferAttribute(e,n),yu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_u,r.x),a.addScaledVector(bu,r.y),a.addScaledVector(yu,r.z),a}static isFrontFacing(e,t,n,s){return ri.subVectors(n,t),Xi.subVectors(e,t),ri.cross(Xi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ri.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ri.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;lr.subVectors(s,n),cr.subVectors(r,n),gu.subVectors(e,n);let l=lr.dot(gu),c=cr.dot(gu);if(l<=0&&c<=0)return t.copy(n);xu.subVectors(e,s);let u=lr.dot(xu),h=cr.dot(xu);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(lr,a);vu.subVectors(e,r);let p=lr.dot(vu),v=cr.dot(vu);if(v>=0&&p<=v)return t.copy(r);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(cr,o);let x=u*v-p*h;if(x<=0&&h-u>=0&&p-v>=0)return $f.subVectors(r,s),o=(h-u)/(h-u+(p-v)),t.copy(s).addScaledVector($f,o);let m=1/(x+y+f);return a=y*m,o=f*m,t.copy(n).addScaledVector(lr,a).addScaledVector(cr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xo.copy(n.boundingBox)),xo.applyMatrix4(e.matrixWorld),this.union(xo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(na),vo.subVectors(this.max,na),ur.subVectors(e.a,na),hr.subVectors(e.b,na),fr.subVectors(e.c,na),!Mu(M0,ur,hr,fr,vo)))return!1;as.subVectors(hr,ur),os.subVectors(fr,hr),Us.subVectors(ur,fr);let t=[0,-as.z,as.y,0,-os.z,os.y,0,-Us.z,Us.y,as.z,0,-as.x,os.z,0,-os.x,Us.z,0,-Us.x,-as.y,as.x,0,-os.y,os.x,0,-Us.y,Us.x,0];return Mu(t,ur,hr,fr,vo)?(_o.crossVectors(as,os),t=[_o.x,_o.y,_o.z],Mu(t,ur,hr,fr,vo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,xo=new Pi,ur=new k,hr=new k,fr=new k,as=new k,os=new k,Us=new k,na=new k,vo=new k,_o=new k,Os=new k,M0=[1,0,0,0,1,0,0,0,1];function Mu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Os.fromArray(i,r);let o=s.x*Math.abs(Os.x)+s.y*Math.abs(Os.y)+s.z*Math.abs(Os.z),l=e.dot(Os),c=t.dot(Os),u=n.dot(Os);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Vt=new k,bo=new qe,S0=0,li=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vd,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix3(e),this.setXY(t,bo.x,bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):u0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):h0(e,this.array)}};var ma=class extends li{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends li{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ot=class extends li{constructor(e,t,n){super(new Float32Array(e),t,n)}},E0=new Pi,ia=new k,Su=new k,Ii=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):E0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Su.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Su)),this.expandByPoint(ia.copy(e.center).sub(Su))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T0=0,Yn=new ut,Eu=new Pn,dr=new k,Fn=new Pi,sa=new Pi,Ei=new k,yo=new k,Mo=new k,dn=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,n){return Yn.makeTranslation(e,t,n),this.applyMatrix4(Yn),this}scale(e,t,n){return Yn.makeScale(e,t,n),this.applyMatrix4(Yn),this}lookAt(e){return Eu.lookAt(e),Eu.updateMatrix(),this.applyMatrix4(Eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Fn.min),Mo.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(Mo)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];sa.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Fn.min,sa.min),Mo.addVectors(Fn.max,sa.max),Fn.expandByPoint(yo),Fn.expandByPoint(Mo)):(Fn.expandByPoint(sa.min),Fn.expandByPoint(sa.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ei.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ei));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ei.fromBufferAttribute(o,c),l&&(dr.fromBufferAttribute(e,c),Ei.add(dr)),s=Math.max(s,n.distanceToSquared(Ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let M=0;M<n.count;M++)o[M]=new k,l[M]=new k;let u=new k,h=new k,f=new k,p=new qe,v=new qe,y=new qe,x=new k,m=new k;function _(M,S,R){c[M]=c[S]=c[R]=1,u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,R),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,S),y.fromBufferAttribute(r,R),h.sub(u),f.sub(u),v.sub(p),y.sub(p);let P=1/(v.x*y.y-y.x*v.y);isFinite(P)&&(x.copy(h).multiplyScalar(y.y).addScaledVector(f,-v.y).multiplyScalar(P),m.copy(f).multiplyScalar(v.x).addScaledVector(h,-y.x).multiplyScalar(P),o[M].add(x),o[S].add(x),o[R].add(x),l[M].add(m),l[S].add(m),l[R].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let M=0,S=A.length;M<S;++M){let R=A[M],P=R.start,L=R.count;for(let N=P,z=Math.min(e.count,P+L);N<z;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let T=new k,C=new k,b=new k,d=new k;function g(M){b.fromBufferAttribute(s,M),d.copy(b);let S=o[M];T.copy(S),T.sub(b.multiplyScalar(b.dot(S))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),C.crossVectors(d,S);let P=C.dot(l[M])<0?-1:1;a.setXYZW(M,T.x,T.y,T.z,P)}for(let M=0,S=n.count;M<S;++M)c[M]&&g(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new li(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ei.fromBufferAttribute(e,t),Ei.normalize(),e.setXYZ(t,Ei.x,Ei.y,Ei.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,v=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let m=0;m<u;m++)f[v++]=c[p++]}return new li(f,u,h)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tu=new k,w0=new k,A0=new Ge,oi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tu.subVectors(n,t).cross(w0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||A0.getNormalMatrix(e),s=this.coplanarPoint(Tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R0=0,Zi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=za(),this.name="",this.type="Material",this.blending=ms,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zu,this.blendDst=ku,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Yi=new k,wu=new k,So=new k,Eo=new k,il=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,t),Yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){wu.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Eo.dot(this.direction),l=-Eo.dot(So),c=Eo.lengthSq(),u=Math.abs(1-a*a),h,f,p,v;if(u>0)if(h=a*l-o,f=a*o-l,v=r*u,h>=0)if(f>=-v)if(f<=v){let y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(wu).addScaledVector(So,f),p}intersectSphere(e,t){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);let n=Yi.dot(this.direction),s=Yi.dot(Yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,v=t.x-a.x,y=t.y-a.y,x=t.z-a.z,m=n.x-a.x,_=n.y-a.y,A=n.z-a.z,T=Math.abs(l),C=Math.abs(c),b=Math.abs(u),d,g,M,S,R,P,L,N,z,W,F,j;if(T>=C&&T>=b?(M=l,P=h,z=v,j=m,l>=0?(d=c,g=u,S=f,R=p,L=y,N=x,W=_,F=A):(d=u,g=c,S=p,R=f,L=x,N=y,W=A,F=_)):C>=b?(M=c,P=f,z=y,j=_,c>=0?(d=u,g=l,S=p,R=h,L=x,N=v,W=A,F=m):(d=l,g=u,S=h,R=p,L=v,N=x,W=m,F=A)):(M=u,P=p,z=x,j=A,u>=0?(d=l,g=c,S=h,R=f,L=v,N=y,W=m,F=_):(d=c,g=l,S=f,R=h,L=y,N=v,W=_,F=m)),M===0)return null;let X=d/M,H=g/M,te=1/M,le=S-X*P,Ee=R-H*P,J=L-X*z,ne=N-H*z,Me=W-X*j,Pe=F-H*j,fe=Me*ne-Pe*J,Ve=le*Pe-Ee*Me,_t=J*Ee-ne*le;if(s){if(fe<0||Ve<0||_t<0)return null}else if((fe<0||Ve<0||_t<0)&&(fe>0||Ve>0||_t>0))return null;let Ne=fe+Ve+_t;if(Ne===0)return null;let gt=te*(fe*P+Ve*z+_t*j);return(Ne>0?gt<0:gt>0)?null:this.at(gt/Ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends Zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new ut,Fs=new il,To=new Ii,Jf=new k,wo=new k,Ao=new k,Ro=new k,Zf=new k,Kf=new k,Qf=new k,Co=new qe,Po=new qe,Io=new qe,Au=new Et,Lo=new Et,ed=new k,Do=new k,Ae=class extends Pn{constructor(e=new dn,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Au.fromBufferAttribute(a[c],t),o?Lo.addScaledVector(Au,h):Lo.addScaledVector(Au.sub(n),h))}n.add(Lo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(r),Fs.copy(e.ray).recast(e.near),!(To.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(To,Jf)===null||Fs.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),Fs.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&Fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],m=a[x.materialIndex],_=Math.max(x.start,p.start),A=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let T=_,C=A;T<C;T+=3){let b=o.getX(T),d=o.getX(T+1),g=o.getX(T+2);s=No(this,m,e,n,c,u,h,b,d,g),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let x=v,m=y;x<m;x+=3){let _=o.getX(x),A=o.getX(x+1),T=o.getX(x+2);s=No(this,a,e,n,c,u,h,_,A,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=f.length;v<y;v++){let x=f[v],m=a[x.materialIndex],_=Math.max(x.start,p.start),A=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let T=_,C=A;T<C;T+=3){let b=T,d=T+1,g=T+2;s=No(this,m,e,n,c,u,h,b,d,g),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=v,m=y;x<m;x+=3){let _=x,A=x+1,T=x+2;s=No(this,a,e,n,c,u,h,_,A,T),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function C0(i,e,t,n,s,r,a,o){let l;if(e.side===En?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ps,o),l===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Do);return c<t.near||c>t.far?null:{distance:c,point:Do.clone(),object:i}}function No(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wo),i.getVertexAttribute("position",l,Ao),i.getVertexAttribute("position",c,Ro);let u=C0(i,e,t,n,wo,Ao,Ro,ed);if(u){let h=new k;pa.getBarycoord(ed,wo,Ao,Ro,h),s&&(i.getVertexAttribute("uv",o,Co),i.getVertexAttribute("uv",l,Po),i.getVertexAttribute("uv",c,Io),u.uv=new qe().addScaledVector(Co,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),r&&(i.getVertexAttribute("uv1",o,Co),i.getVertexAttribute("uv1",l,Po),i.getVertexAttribute("uv1",c,Io),u.uv1=new qe().addScaledVector(Co,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),a&&(i.getVertexAttribute("normal",o,Zf),i.getVertexAttribute("normal",l,Kf),i.getVertexAttribute("normal",c,Qf),u.normal=new k().addScaledVector(Zf,h.x).addScaledVector(Kf,h.y).addScaledVector(Qf,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new k,materialIndex:0};pa.getNormal(wo,Ao,Ro,f.normal),u.face=f,u.barycoord=h}return u}var xa=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,u=Nt,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends li{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new ut,td=new ut,Uo=[],nd=new Pi,P0=new ut,ra=new Ae,aa=new Ii,Bn=class extends Ae{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,P0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),nd.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),aa.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(n),e.ray.intersectsSphere(aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),td.multiplyMatrices(n,pr),ra.matrixWorld=td,ra.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xa(new Float32Array(s*this.count),s,this.count,wl,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Bs=new Ii,I0=new qe(.5,.5),Oo=new k,Li=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],v=r[8],y=r[9],x=r[10],m=r[11],_=r[12],A=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,p-u,m-v,C-_).normalize(),s[1].setComponents(c+a,p+u,m+v,C+_).normalize(),s[2].setComponents(c+o,p+h,m+y,C+A).normalize(),s[3].setComponents(c-o,p-h,m-y,C-A).normalize(),n)s[4].setComponents(l,f,x,T).normalize(),s[5].setComponents(c-l,p-f,m-x,C-T).normalize();else if(s[4].setComponents(c-l,p-f,m-x,C-T).normalize(),t===Jn)s[5].setComponents(c+l,p+f,m+x,C+T).normalize();else if(t===br)s[5].setComponents(l,f,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(e){Bs.center.set(0,0,0);let t=I0.distanceTo(e.center);return Bs.radius=.7071067811865476+t,Bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oo.x=s.normal.x>0?e.max.x:e.min.x,Oo.y=s.normal.y>0?e.max.y:e.min.y,Oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new ut,sl=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var _a=class extends Mn{constructor(e=[],t=Qi,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zs=class extends Mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends Mn{constructor(e,t,n=hi,s,r,a,o=Nt,l=Nt,c,u=Ri,h=1){if(u!==Ri&&u!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends Ki{constructor(e,t=hi,n=Qi,s,r,a=Nt,o=Nt,l,c=Ri){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ya=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ci=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2));function v(y,x,m,_,A,T,C,b,d,g,M){let S=T/d,R=C/g,P=T/2,L=C/2,N=b/2,z=d+1,W=g+1,F=0,j=0,X=new k;for(let H=0;H<W;H++){let te=H*R-L;for(let le=0;le<z;le++){let Ee=le*S-P;X[y]=Ee*_,X[x]=te*A,X[m]=N,c.push(X.x,X.y,X.z),X[y]=0,X[x]=0,X[m]=b>0?1:-1,u.push(X.x,X.y,X.z),h.push(le/d),h.push(1-H/g),F+=1}}for(let H=0;H<g;H++)for(let te=0;te<d;te++){let le=f+te+z*H,Ee=f+te+z*(H+1),J=f+(te+1)+z*(H+1),ne=f+(te+1)+z*H;l.push(le,Ee,ne),l.push(Ee,J,ne),j+=6}o.addGroup(p,j,M),p+=j,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var cs=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,u=new qe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ui=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],v=0,y=[],x=n/2,m=0;_(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function _(){let T=new k,C=new k,b=0,d=(t-e)/n;for(let g=0;g<=r;g++){let M=[],S=g/r,R=S*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,N=L*l+o,z=Math.sin(N),W=Math.cos(N);C.x=R*z,C.y=-S*n+x,C.z=R*W,h.push(C.x,C.y,C.z),T.set(z,d,W).normalize(),f.push(T.x,T.y,T.z),p.push(L,1-S),M.push(v++)}y.push(M)}for(let g=0;g<s;g++)for(let M=0;M<r;M++){let S=y[M][g],R=y[M+1][g],P=y[M+1][g+1],L=y[M][g+1];(e>0||M!==0)&&(u.push(S,R,L),b+=3),(t>0||M!==r-1)&&(u.push(R,P,L),b+=3)}c.addGroup(m,b,0),m+=b}function A(T){let C=v,b=new qe,d=new k,g=0,M=T===!0?e:t,S=T===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,x*S,0),f.push(0,S,0),p.push(.5,.5),v++;let R=v;for(let P=0;P<=s;P++){let N=P/s*l+o,z=Math.cos(N),W=Math.sin(N);d.x=M*W,d.y=x*S,d.z=M*z,h.push(d.x,d.y,d.z),f.push(0,S,0),b.x=z*.5+.5,b.y=W*.5*S+.5,p.push(b.x,b.y),v++}for(let P=0;P<s;P++){let L=C+P,N=R+P;T===!0?u.push(N,N+1,L):u.push(N+1,N,L),g+=3}c.addGroup(m,g,T===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Tr=class i extends ui{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rl=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let A=new k,T=new k,C=new k;for(let b=0;b<t.length;b+=3)p(t[b+0],A),p(t[b+1],T),p(t[b+2],C),l(A,T,C,_)}function l(_,A,T,C){let b=C+1,d=[];for(let g=0;g<=b;g++){d[g]=[];let M=_.clone().lerp(T,g/b),S=A.clone().lerp(T,g/b),R=b-g;for(let P=0;P<=R;P++)P===0&&g===b?d[g][P]=M:d[g][P]=M.clone().lerp(S,P/R)}for(let g=0;g<b;g++)for(let M=0;M<2*(b-g)-1;M++){let S=Math.floor(M/2);M%2===0?(f(d[g][S+1]),f(d[g+1][S]),f(d[g][S])):(f(d[g][S+1]),f(d[g+1][S+1]),f(d[g+1][S]))}}function c(_){let A=new k;for(let T=0;T<r.length;T+=3)A.x=r[T+0],A.y=r[T+1],A.z=r[T+2],A.normalize().multiplyScalar(_),r[T+0]=A.x,r[T+1]=A.y,r[T+2]=A.z}function u(){let _=new k;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let T=x(_)/2/Math.PI+.5,C=m(_)/Math.PI+.5;a.push(T,1-C)}v(),h()}function h(){for(let _=0;_<a.length;_+=6){let A=a[_+0],T=a[_+2],C=a[_+4],b=Math.max(A,T,C),d=Math.min(A,T,C);b>.9&&d<.1&&(A<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,A){let T=_*3;A.x=e[T+0],A.y=e[T+1],A.z=e[T+2]}function v(){let _=new k,A=new k,T=new k,C=new k,b=new qe,d=new qe,g=new qe;for(let M=0,S=0;M<r.length;M+=9,S+=6){_.set(r[M+0],r[M+1],r[M+2]),A.set(r[M+3],r[M+4],r[M+5]),T.set(r[M+6],r[M+7],r[M+8]),b.set(a[S+0],a[S+1]),d.set(a[S+2],a[S+3]),g.set(a[S+4],a[S+5]),C.copy(_).add(A).add(T).divideScalar(3);let R=x(C);y(b,S+0,_,R),y(d,S+2,A,R),y(g,S+4,T,R)}}function y(_,A,T,C){C<0&&_.x===1&&(a[A]=_.x-1),T.x===0&&T.z===0&&(a[A]=C/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ma=class i extends rl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Di=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,p=[],v=[],y=[],x=[];for(let m=0;m<u;m++){let _=m*f-a;for(let A=0;A<c;A++){let T=A*h-r;v.push(T,-_,0),y.push(0,0,1),x.push(A/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let A=_+c*m,T=_+c*(m+1),C=_+1+c*(m+1),b=_+1+c*m;p.push(A,T,b),p.push(T,C,b)}this.setIndex(p),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},us=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,p=new k,v=new qe;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let m=r+x/n*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}h+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let m=0;m<n;m++){let _=m+x,A=_,T=_+n+1,C=_+n+2,b=_+1;o.push(A,T,b),o.push(T,C,b)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var pn=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new k,f=new k,p=[],v=[],y=[],x=[];for(let m=0;m<=n;m++){let _=[],A=m/n,T=a+A*o,C=e*Math.cos(T),b=Math.sqrt(e*e-C*C),d=0;m===0&&a===0?d=.5/t:m===n&&l===Math.PI&&(d=-.5/t);for(let g=0;g<=t;g++){let M=g/t,S=s+M*r;h.x=-b*Math.cos(S),h.y=C,h.z=b*Math.sin(S),v.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),x.push(M+d,1-A),_.push(c++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let A=u[m][_+1],T=u[m][_],C=u[m+1][_],b=u[m+1][_+1];(m!==0||a>0)&&p.push(A,T,b),(m!==n-1||l<Math.PI)&&p.push(T,C,b)}this.setIndex(p),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ks=class i extends dn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new k,p=new k,v=new k;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let m=0;m<=s;m++){let _=m/s*r;p.x=(e+t*Math.cos(x))*Math.cos(_),p.y=(e+t*Math.cos(x))*Math.sin(_),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),v.subVectors(p,f).normalize(),u.push(v.x,v.y,v.z),h.push(m/s),h.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let m=(s+1)*y+x-1,_=(s+1)*(y-1)+x-1,A=(s+1)*(y-1)+x,T=(s+1)*y+x;l.push(m,_,T),l.push(_,A,T)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(sd(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(sd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=Xs(i[t]);for(let s in n)e[s]=n[s]}return e}function sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function L0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Yd={clone:Xs,merge:mn},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ni=class extends Zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends Ni{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hs=class extends Zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var wr=class extends Zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ba,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ca,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ol=class extends Zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ll=class extends Zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cl=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,o=2*t-n;break;case Lu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:a=e,l=2*n-t;break;case Lu:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),y=v*v,x=y*v,m=-f*x+2*f*y-f*v,_=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*v+1,A=(-1-p)*x+(1.5+p)*y+.5*v,T=p*x-p*y;for(let C=0;C!==o;++C)r[C]=m*a[u+C]+_*a[c+C]+A*a[l+C]+T*a[h+C];return r}},ul=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},hl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends hs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let v=(n-t)/(s-t),y=1-v;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*v;return r}let f=o*2,p=e-1;for(let v=0;v!==o;++v){let y=a[c+v],x=a[l+v],m=p*f+v*2,_=h[m],A=h[m+1],T=e*f+v*2,C=u[T],b=u[T+1],d=O0(n,t,_,C,s);r[v]=Jd(d,y,A,b,x)}return r}};function Jd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function U0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function O0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Jd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=U0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fo(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fo(this.settings)&&(rd(this.settings.inTangents,e),rd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fo(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&l0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let y=t[h+v];if(y!==t[f+v]||y!==t[p+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Ko;var fs=class extends zn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=oa;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};dl.prototype.ValueTypeName="color";var pl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};pl.prototype.ValueTypeName="number";var ml=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends zn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=oa;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};gl.prototype.ValueTypeName="vector";var xl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],v=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new xl,vl=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ar=class extends Ea{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ru=new ut,od=new k,ld=new k,_l=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ld.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ld),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===br||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bo=new k,zo=new Rn,Ti=new k,Ta=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bo,zo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Bo,zo,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bo,zo,Ti.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ls=new k,cd=new qe,ud=new qe,fn=class extends Ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ru*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(ru*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,cd,ud),t.subVectors(ud,cd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ru*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wa=class extends Ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Du=class extends _l{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rr=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Du}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gr=-90,xr=1,Cr=class extends Pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(gr,xr,e,t);s.layers=this.layers,this.add(s);let r=new fn(gr,xr,e,t);r.layers=this.layers,this.add(r);let a=new fn(gr,xr,e,t);a.layers=this.layers,this.add(a);let o=new fn(gr,xr,e,t);o.layers=this.layers,this.add(o);let l=new fn(gr,xr,e,t);l.layers=this.layers,this.add(l);let c=new fn(gr,xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},bl=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",F0=new RegExp("["+ch+"]","g"),uh="[^"+ch+"]",B0="[^"+ch.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",uh),k0=/(WCOD+)?/.source.replace("WCOD",B0),H0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),G0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),V0=new RegExp("^"+z0+k0+H0+G0+"$"),W0=["material","materials","bones","map"],ko=["__proto__","constructor","prototype"],Nu=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(ko.includes(n)||ko.includes(t.objectIndex)||ko.includes(s)||ko.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Nu;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var gh=class gh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gh.prototype.isMatrix2=!0;var Uu=gh;function hh(i,e,t,n){let s=q0(n);switch(t){case eh:return i*e;case wl:return i*e/s.components*s.byteLength;case Al:return i*e/s.components*s.byteLength;case xs:return i*e*2/s.components*s.byteLength;case Rl:return i*e*2/s.components*s.byteLength;case th:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case Cl:return i*e*4/s.components*s.byteLength;case La:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Dl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Ll:return Math.max(i,8)*Math.max(e,8)/2;case Nl:case Ul:case Fl:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Oa:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ec:case tc:case nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case rc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q0(i){switch(i){case In:case Ju:return{byteLength:1,components:1};case Ir:case Zu:case fi:return{byteLength:2,components:1};case El:case Tl:return{byteLength:2,components:4};case hi:case Sl:case kn:return{byteLength:4,components:1};case Ku:case Qu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _p(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function j0(i){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,u){let h=c.array,f=c.updateRanges;if(i.bindBuffer(u,l),f.length===0)i.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let v=1;v<f.length;v++){let y=f[p],x=f[v];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,f[p]=x)}f.length=p+1;for(let v=0,y=f.length;v<y;v++){let x=f[v];i.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var $0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Y0=`#ifdef USE_ALPHAHASH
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
#endif`,J0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,zg=`#ifdef USE_ANISOTROPY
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,qg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i1=`#if defined( USE_POINTS_UV )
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
#endif`,s1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o1=`#if defined( USE_MORPHCOLORS )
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
#endif`,l1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g1=`#ifdef USE_NORMALMAP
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
#endif`,x1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,F1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j1=`varying vec2 vUv;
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
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J1=`uniform float backgroundBlurriness;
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
}`,Z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q1=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,dx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,bx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:$0,alphahash_pars_fragment:Y0,alphamap_fragment:J0,alphamap_pars_fragment:Z0,alphatest_fragment:K0,alphatest_pars_fragment:Q0,aomap_fragment:eg,aomap_pars_fragment:tg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:ag,iridescence_fragment:og,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:_g,displacementmap_vertex:bg,emissivemap_fragment:yg,emissivemap_pars_fragment:Mg,colorspace_fragment:Sg,colorspace_pars_fragment:Eg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:zg,envmap_vertex:Cg,fog_vertex:Pg,fog_pars_vertex:Ig,fog_fragment:Lg,fog_pars_fragment:Dg,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Ug,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Fg,lights_pars_begin:Bg,lights_toon_fragment:kg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Vg,lights_physical_fragment:Wg,lights_physical_pars_fragment:qg,lights_fragment_begin:Xg,lights_fragment_maps:jg,lights_fragment_end:$g,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Zg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Qg,map_fragment:e1,map_pars_fragment:t1,map_particle_fragment:n1,map_particle_pars_fragment:i1,metalnessmap_fragment:s1,metalnessmap_pars_fragment:r1,morphinstance_vertex:a1,morphcolor_vertex:o1,morphnormal_vertex:l1,morphtarget_pars_vertex:c1,morphtarget_vertex:u1,normal_fragment_begin:h1,normal_fragment_maps:f1,normal_pars_fragment:d1,normal_pars_vertex:p1,normal_vertex:m1,normalmap_pars_fragment:g1,clearcoat_normal_fragment_begin:x1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:_1,iridescence_pars_fragment:b1,opaque_fragment:y1,packing:M1,premultiplied_alpha_fragment:S1,project_vertex:E1,dithering_fragment:T1,dithering_pars_fragment:w1,roughnessmap_fragment:A1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:C1,shadowmap_pars_vertex:P1,shadowmap_vertex:I1,shadowmask_pars_fragment:L1,skinbase_vertex:D1,skinning_pars_vertex:N1,skinning_vertex:U1,skinnormal_vertex:O1,specularmap_fragment:F1,specularmap_pars_fragment:B1,tonemapping_fragment:z1,tonemapping_pars_fragment:k1,transmission_fragment:H1,transmission_pars_fragment:G1,uv_pars_fragment:V1,uv_pars_vertex:W1,uv_vertex:q1,worldpos_vertex:X1,background_vert:j1,background_frag:$1,backgroundCube_vert:Y1,backgroundCube_frag:J1,cube_vert:Z1,cube_frag:K1,depth_vert:Q1,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ax,meshbasic_vert:ox,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:fx,meshnormal_vert:dx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:_x,meshtoon_frag:bx,points_vert:yx,points_frag:Mx,shadow_vert:Sx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:wx},Ga=class extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _a(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ci(5,5,5),r=new Ni({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Gs});r.uniforms.tEquirect.value=t;let a=new Ae(s,r),o=t.minFilter;return t.minFilter===Ws&&(t.minFilter=yn),new Cr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},cc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new Ae(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qi||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(i,e,t){return new Ga(i,{minFilter:Ws,generateMipmaps:e,type:fi,colorSpace:la,depthBuffer:t})}function Dr(i,e,t){return new Ni({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:En,blending:Gs,depthTest:!1,depthWrite:!1})}function Kd(i){return Dr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qd(i){return Dr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ax=256,ep=256,Rx=512,_h=class{constructor(e){this._cubeMapGenerator=new cc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ac(6/r),16),Ax),o=Math.min(2*a,ep),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uc(a,!1,!1),n.texture.minFilter=yn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cx());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qi||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ac(s),ep),Rx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Cx(){return Dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ye={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Bi={basic:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:mn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:mn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:mn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:mn([ye.points,ye.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:mn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:mn([ye.common,ye.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:mn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:mn([ye.sprite,ye.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:mn([ye.common,ye.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:mn([ye.lights,ye.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Bi.physical={uniforms:mn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var oc={r:0,b:0,g:0},Px=new ut,bp=new Ge;bp.set(-1,0,0,0,1,0,0,0,1);function Ix(i,e,t,n,s,r){let a=new Oe(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,v=null;function y(C){let b=C.isScene===!0?C.background:null;if(b&&b.isTexture){let d=b.mapping;(d===Qi||d===gs||d===Pa||d===Ia)&&C.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(C):b=e.get(b)}return b}function x(C){let b=C.background,d=p.get(C);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(C,d));let g=C.backgroundBlurriness;if(d.texture!==b||d.version!==b.pmremVersion||d.blurriness!==g){let M=b.image;if(!(M&&(b.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;v===null&&(v=new _h(i)),d.renderTarget=v.fromTexture(b,g,d.renderTarget),d.texture!==b&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),b.addEventListener("dispose",d.onTextureDispose),d.texture=b),d.version=b.pmremVersion,d.blurriness=g}return d.renderTarget.texture}function m(C){let b=!1,d=y(C);d===null?A(a,o):d&&d.isColor&&(A(d,1),b=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?t.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,b){let d=y(b);d&&d.isCubeTexture?(c===void 0&&(c=new Ae(new ci(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:Xs(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Px.makeRotationFromEuler(b.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bp),c.material.toneMapped=rt.getTransfer(d.colorSpace)!==ft,(u!==d||h!==d.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ae(new Di(2,2),new Ni({name:"BackgroundMaterial",uniforms:Xs(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=rt.getTransfer(d.colorSpace)!==ft,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||h!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,h=d.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,b){C.getRGB(oc,lh(i)),t.buffers.color.setClear(oc.r,oc.g,oc.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(C,b=1){a.set(C),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:m,addToRenderList:_,dispose:T}}function Lx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(R,P,L,N,z){let W=!1,F=h(R,N,L,P);r!==F&&(r=F,c(r.object)),W=p(R,N,L,z),W&&v(R,N,L,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(R,P,L,N),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,P,L,N){let z=N.wireframe===!0,W=n[P.id];W===void 0&&(W={},n[P.id]=W);let F=R.isInstancedMesh===!0?R.id:0,j=W[F];j===void 0&&(j={},W[F]=j);let X=j[L.id];X===void 0&&(X={},j[L.id]=X);let H=X[z];return H===void 0&&(H=f(l()),X[z]=H),H}function f(R){let P=[],L=[],N=[];for(let z=0;z<t;z++)P[z]=0,L[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:N,object:R,attributes:{},index:null}}function p(R,P,L,N){let z=r.attributes,W=P.attributes,F=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let te=z[X],le=W[X];if(le===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),te===void 0||te.attribute!==le||le&&te.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==N}function v(R,P,L,N){let z={},W=P.attributes,F=0,j=L.getAttributes();for(let X in j)if(j[X].location>=0){let te=W[X];te===void 0&&(X==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),X==="instanceColor"&&R.instanceColor&&(te=R.instanceColor));let le={};le.attribute=te,te&&te.data&&(le.data=te.data),z[X]=le,F++}r.attributes=z,r.attributesNum=F,r.index=N}function y(){let R=r.newAttributes;for(let P=0,L=R.length;P<L;P++)R[P]=0}function x(R){m(R,0)}function m(R,P){let L=r.newAttributes,N=r.enabledAttributes,z=r.attributeDivisors;L[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),z[R]!==P&&(i.vertexAttribDivisor(R,P),z[R]=P)}function _(){let R=r.newAttributes,P=r.enabledAttributes;for(let L=0,N=P.length;L<N;L++)P[L]!==R[L]&&(i.disableVertexAttribArray(L),P[L]=0)}function A(R,P,L,N,z,W,F){F===!0?i.vertexAttribIPointer(R,P,L,z,W):i.vertexAttribPointer(R,P,L,N,z,W)}function T(R,P,L,N){y();let z=N.attributes,W=L.getAttributes(),F=P.defaultAttributeValues;for(let j in W){let X=W[j];if(X.location>=0){let H=z[j];if(H===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(H=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(H=R.instanceColor)),H!==void 0){let te=H.normalized,le=H.itemSize,Ee=e.get(H);if(Ee===void 0)continue;let J=Ee.buffer,ne=Ee.type,Me=Ee.bytesPerElement,Pe=ne===i.INT||ne===i.UNSIGNED_INT||H.gpuType===Sl;if(H.isInterleavedBufferAttribute){let fe=H.data,Ve=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,_t=H.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ne=0;Ne<X.locationSize;Ne++)m(X.location+Ne,fe.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ne=0;Ne<X.locationSize;Ne++)x(X.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Ne=0;Ne<X.locationSize;Ne++)A(X.location+Ne,le/X.locationSize,ne,te,Ve*Me,(_t+le/X.locationSize*Ne)*Me,Pe)}else{if(H.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe,H.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let fe=0;fe<X.locationSize;fe++)x(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let fe=0;fe<X.locationSize;fe++)A(X.location+fe,le/X.locationSize,ne,te,le*Me,le/X.locationSize*fe*Me,Pe)}}else if(F!==void 0){let te=F[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(X.location,te);break;case 3:i.vertexAttrib3fv(X.location,te);break;case 4:i.vertexAttrib4fv(X.location,te);break;default:i.vertexAttrib1fv(X.location,te)}}}}_()}function C(){M();for(let R in n){let P=n[R];for(let L in P){let N=P[L];for(let z in N){let W=N[z];for(let F in W)u(W[F].object),delete W[F];delete N[z]}}delete n[R]}}function b(R){if(n[R.id]===void 0)return;let P=n[R.id];for(let L in P){let N=P[L];for(let z in N){let W=N[z];for(let F in W)u(W[F].object),delete W[F];delete N[z]}}delete n[R.id]}function d(R){for(let P in n){let L=n[P];for(let N in L){let z=L[N];if(z[R.id]===void 0)continue;let W=z[R.id];for(let F in W)u(W[F].object),delete W[F];delete z[R.id]}}}function g(R){for(let P in n){let L=n[P],N=R.isInstancedMesh===!0?R.id:0,z=L[N];if(z!==void 0){for(let W in z){let F=z[W];for(let j in F)u(F[j].object),delete F[j];delete z[W]}delete L[N],Object.keys(L).length===0&&delete n[P]}}}function M(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:b,releaseStatesOfObject:g,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:x,disableUnusedAttributes:_}}function Dx(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Nx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==di&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let g=d===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==In&&d!==kn&&!g&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:T,maxSamples:C,samples:b}}function Ux(i){let e=this,t=null,n=0,s=!1,r=!1,a=new oi,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,y=h.clipIntersection,x=h.clipShadows,m=i.get(h);if(!s||v===null||v.length===0||r&&!x)r?u(null):c();else{let _=r?0:n,A=_*4,T=m.clippingState||null;l.value=T,T=u(v,f,A,p);for(let C=0;C!==A;++C)T[C]=t[C];m.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,v){let y=h!==null?h.length:0,x=null;if(y!==0){if(x=l.value,v!==!0||x===null){let m=p+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let A=0,T=p;A!==y;++A,T+=4)a.copy(h[A]).applyMatrix4(_,o),a.normal.toArray(x,T),x[T+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var tp=256,Ox=3,Fx=20,yp=256,Mp=16,Bx=3,zx=new k,kx=new Oe,hc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=zx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(kx));let x=new Cr(n,s,u);return x.position.copy(o),x.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tp,ac(e))}_fromTexture(e,t){e.mapping===Qi||e.mapping===gs?this._setSize(e.image.length===0?tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=uc(e,!1,!1),n=Math.log2(e)-Ox;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Hx(),this._integrationMaterial=Gx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Mp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Bx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Hx(){return Dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yp}u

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
	`)}function Gx(){return Dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function Vx(){return Dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fx}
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
	`)}function Wx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Pa||p===Ia)if(e.has(f)){let v=e.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let y=new Ga(v.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===Pa||p===Ia,y=p===Qi||p===gs;if(v||y){let x=t.get(f),m=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new hc(i)),x=v?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let _=f.image;return v&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new hc(i)),x=v?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function o(f,p){return p===Pa?f.mapping=Qi:p===Ia&&(f.mapping=gs),f}function l(f){let p=0,v=6;for(let y=0;y<v;y++)f[y]!==void 0&&p++;return p===v}function c(f){let p=f.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function qx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function Xx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(v){let y=v.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function h(v){let y=v.index,x=v.attributes.position,m=0;if(x===void 0)return;let _=y!==null?y.count:x.count-1,A=x.count>=65535?ga:ma,T=new A(Math.ceil(_/3)*6,1),C=T.array;if(y!==null){let d=y.array;m=y.version;for(let g=0,M=0;g<_;g+=3){let S=d[g+0],R=d[g+1],P=d[g+2];C[M++]=S,C[M++]=R,C[M++]=R,C[M++]=P,C[M++]=P,C[M++]=S}}else{m=x.version;for(let d=0,g=0;d<_;d+=3){let M=d+0,S=d+1,R=d+2;C[g++]=M,C[g++]=S,C[g++]=S,C[g++]=R,C[g++]=R,C[g++]=M}}T.version=m;let b=r.get(v);b&&e.remove(b),r.set(v,T)}function f(v){let y=r.get(v);if(y){let x=v.index;x!==null&&y.version<x.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function jx(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,h*a,p),t.update(f,n,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,p);let y=0;for(let x=0;x<p;x++)y+=f[x];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function $x(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Yx(i,e,t){let n=new WeakMap,s=new Et;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;p===!0&&(A=1),v===!0&&(A=2),y===!0&&(A=3);let T=o.attributes.position.count*A,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let b=new Float32Array(T*C*4*h),d=new ha(b,T,C,h);d.type=kn,d.needsUpdate=!0;let g=A*4;for(let S=0;S<h;S++){let R=x[S],P=m[S],L=_[S],N=T*C*4*S;for(let z=0;z<R.count;z++){let W=z*g;p===!0&&(s.fromBufferAttribute(R,z),b[N+W+0]=s.x,b[N+W+1]=s.y,b[N+W+2]=s.z,b[N+W+3]=0),v===!0&&(s.fromBufferAttribute(P,z),b[N+W+4]=s.x,b[N+W+5]=s.y,b[N+W+6]=s.z,b[N+W+7]=0),y===!0&&(s.fromBufferAttribute(L,z),b[N+W+8]=s.x,b[N+W+9]=s.y,b[N+W+10]=s.z,b[N+W+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:d,size:new qe(T,C)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Jx(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Zx={[Hu]:"LINEAR_TONE_MAPPING",[Gu]:"REINHARD_TONE_MAPPING",[Vu]:"CINEON_TONE_MAPPING",[Wu]:"ACES_FILMIC_TONE_MAPPING",[Xu]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function Kx(i,e,t,n,s,r){let a=new Sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new dn;u.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ot([0,2,0,0,2,0],2));let h=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ae(u,h),p=new wa(-1,1,1,-1,0,1),v=null,y=null,x=!1,m,_=null,A=[],T=!1,C=performance.now();this.setSize=function(b,d){a.setSize(b,d),o!==null&&o.setSize(b,d),l!==null&&l.setSize(b,d);for(let g=0;g<A.length;g++){let M=A[g];M.setSize&&M.setSize(b,d)}},this.setEffects=function(b){A=b,T=A.length>0&&A[0].isRenderPass===!0;let d=a.width,g=a.height;A.length>0&&o===null&&(o=new Sn(d,g,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(d,g,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&A.some(S=>S.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ki(d,g),r===!0&&(c.format=Oi,c.type=qs)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let S=0;S<A.length;S++){let R=A[S];R.setSize&&R.setSize(d,g),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,d){if(x||b.toneMapping===Ui&&A.length===0)return!1;if(_=d,d!==null){let g=d.width,M=d.height;(a.width!==g||a.height!==M)&&this.setSize(g,M)}return T===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Ui,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=m,x=!0;let d=performance.now(),g=(d-C)/1e3;C=d;let M=a,S=o;for(let R=0;R<A.length;R++){let P=A[R];P.enabled!==!1&&(P.render(b,S,M,g),P.needsSwap!==!1&&(M=S,S=S===o?l:o))}if(v!==b.outputColorSpace||y!==b.toneMapping){v=b.outputColorSpace,y=b.toneMapping,h.defines={},rt.getTransfer(v)===ft&&(h.defines.SRGB_TRANSFER="");let R=Zx[y];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=M.texture,b.setRenderTarget(_),b.render(f,p),_=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Sp=new Mn,Ep=new Ki(1,1),Tp=new ba(1),wp=new ha,Ap=new nl,Rp=new _a,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),ap=new Float32Array(4);function Nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dc(i,e){let t=ip[e];t===void 0&&(t=new Int32Array(e),ip[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;ap.set(n),i.uniformMatrix2fv(this.addr,!1,ap),$t(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),$t(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(jt(t,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),$t(t,n)}}function av(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function pc(i){return i.version===0&&(i.compareFunction=sh,i.needsUpdate=!0),i}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(Ep):r=Sp,t.setTexture2D(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ap,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(Tp):r=Rp,t.setTextureCube(e||r,s)}function xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function vv(i){switch(i){case 5126:return Qx;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return uv;case 36294:return hv;case 36295:return fv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}function _v(i,e){i.uniform1fv(this.addr,e)}function bv(i,e){let t=Nr(e,this.size,2);i.uniform2fv(this.addr,t)}function yv(i,e){let t=Nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mv(i,e){let t=Nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Sv(i,e){let t=Nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ev(i,e){let t=Nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Tv(i,e){let t=Nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function wv(i,e){i.uniform1iv(this.addr,e)}function Av(i,e){i.uniform2iv(this.addr,e)}function Rv(i,e){i.uniform3iv(this.addr,e)}function Cv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Iv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Dv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(Ep):a=Sp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Uv(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ap,r[a])}function Ov(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(Tp):a=Rp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=dc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wp,r[a])}function Bv(i){switch(i){case 5126:return _v;case 35664:return bv;case 35665:return yv;case 35666:return Mv;case 35674:return Sv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return wv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Ov;case 36289:case 36303:case 36311:case 36292:return Fv}}var bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bv(t.type)}},Mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function op(i,e){i.seq.push(e),i.map[e.id]=e}function zv(i,e,t){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let r=xh.exec(n),a=xh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){op(t,c===void 0?new bh(o,i,e):new yh(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Mh(o),op(t,h)),t=h}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);zv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var kv=37297,Hv=0;function Gv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cp=new Ge;function Vv(i){rt._getMatrix(cp,rt.workingColorSpace,i);let e=`mat3( ${cp.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case ca:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function up(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(e),o)}else return r}function Wv(i,e){let t=Vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var qv={[Hu]:"Linear",[Gu]:"Reinhard",[Vu]:"Cineon",[Wu]:"ACESFilmic",[Xu]:"AgX",[ju]:"Neutral",[qu]:"Custom"};function Xv(i,e){let t=qv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lc=new k;function jv(){rt.getLuminanceCoefficients(lc);let i=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Jv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ha(i){return i!==""}function hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function fp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sh(i){return i.replace(Zv,Kv)}function Kv(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sh(t)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dp(i){return i.replace(Qv,e_)}function e_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var t_={[Aa]:"SHADOWMAP_TYPE_PCF",[Pr]:"SHADOWMAP_TYPE_VSM"};function n_(i){return t_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i_={[gs]:"ENVMAP_MODE_REFRACTION"};function s_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r_={[Ca]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function a_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r_[i.combine]||"ENVMAP_BLENDING_NONE"}function o_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=n_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s_(t),h=a_(t),f=$v(t),p=Yv(r),v=s.createProgram(),y,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),x.length>0&&(x+=`
`)):(y=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),x=[pp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Ui?Xv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Wv("linearToOutputTexel",t.outputColorSpace),jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),a=Sh(a),a=hp(a,t),a=fp(a,t),o=Sh(o),o=hp(o,t),o=fp(o,t),a=dp(a),o=dp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let _=m+y+a,A=m+x+o,T=lp(s,s.VERTEX_SHADER,_),C=lp(s,s.FRAGMENT_SHADER,A);s.attachShader(v,T),s.attachShader(v,C),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(S){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(C)||"",N=R.trim(),z=P.trim(),W=L.trim(),F=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,C);else{let X=up(s,T,"vertex"),H=up(s,C,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+N+`
`+X+`
`+H)}else N!==""?He("WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(j=!1);j&&(S.diagnostics={runnable:F,programLog:N,vertexShader:{log:z,prefix:y},fragmentShader:{log:W,prefix:x}})}s.deleteShader(T),s.deleteShader(C),d=new Lr(s,v),g=Jv(s,v)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let g;this.getAttributes=function(){return g===void 0&&b(this),g};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,kv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=C,this}var l_=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=l_++,this.code=e,this.usedTimes=0}};function c_(i){return i===xs||i===Oa||i===Fa}function u_(i,e,t,n,s,r){let a=new fa,o=new Eh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}function v(d,g,M,S,R,P){let L=S.fog,N=R.geometry,z=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?S.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,F=e.get(d.envMap||z,W),j=f[d.type],X=n.precision;d.precision!==null&&(X=n.getMaxPrecision(d.precision),X!==d.precision&&He("WebGLProgram.getParameters:",d.precision,"not supported, using",X,"instead."));let H=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=H!==void 0?H.length:0,le=0;N.morphAttributes.position!==void 0&&(le=1),N.morphAttributes.normal!==void 0&&(le=2),N.morphAttributes.color!==void 0&&(le=3);let Ee,J,ne,Me;if(j){let _e=Bi[j];Ee=_e.vertexShader,J=_e.fragmentShader}else{Ee=d.vertexShader,J=d.fragmentShader;let _e=o.getVertexShaderStage(d),Je=o.getFragmentShaderStage(d);o.update(d,_e,Je),ne=_e.id,Me=Je.id}let Pe=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ve=R.isInstancedMesh===!0,_t=R.isBatchedMesh===!0,Ne=!!d.map,gt=!!d.matcap,Rt=!!F,it=Rt&&F.isPMREMTexture===!0,tn=!!d.aoMap,Ft=!!d.lightMap,qn=!!d.bumpMap&&d.wireframe===!1,Ct=!!d.normalMap,ei=!!d.displacementMap,nn=!!d.emissiveMap,Un=!!d.metalnessMap,Xn=!!d.roughnessMap,jn=d.anisotropy>0,B=d.clearcoat>0,$n=d.diffuseRoughness>0,Pt=d.dispersion>0,It=d.retroreflectivity>0,de=d.iridescence>0,qt=d.sheen>0,Fe=d.transmission>0,We=jn&&!!d.anisotropyMap,I=B&&!!d.clearcoatMap,E=B&&!!d.clearcoatNormalMap,G=B&&!!d.clearcoatRoughnessMap,se=$n&&!!d.diffuseRoughnessMap,ee=de&&!!d.iridescenceMap,ue=de&&!!d.iridescenceThicknessMap,pe=qt&&!!d.sheenColorMap,K=qt&&!!d.sheenRoughnessMap,Q=!!d.specularMap,he=!!d.specularColorMap,we=!!d.specularIntensityMap,D=Fe&&!!d.transmissionMap,Z=Fe&&!!d.thicknessMap,re=!!d.gradientMap,oe=!!d.alphaMap,xe=d.alphaTest>0,ve=!!d.alphaHash,Be=!!d.extensions,ae=Ui;d.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ae=i.toneMapping);let $e=it?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Le={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:Ee,fragmentShader:J,defines:d.defines,customVertexShaderID:ne,customFragmentShaderID:Me,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:X,batching:_t,batchingColor:_t&&R._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&R.instanceColor!==null,instancingMorph:Ve&&R.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ne,matcap:gt,envMap:Rt,envMapMode:Rt&&F.mapping,envMapPMREM:it,envMapMaxLod:it?$e.length-1:null,envMapSize:it?$e[0].width:null,aoMap:tn,lightMap:Ft,bumpMap:qn,normalMap:Ct,displacementMap:ei,emissiveMap:nn,normalMapObjectSpace:Ct&&d.normalMapType===Od,normalMapTangentSpace:Ct&&d.normalMapType===Ba,packedNormalMap:Ct&&d.normalMapType===Ba&&c_(d.normalMap.format),metalnessMap:Un,roughnessMap:Xn,anisotropy:jn,anisotropyMap:We,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:$n,diffuseRoughnessMap:se,dispersion:Pt,retroreflection:It,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:qt,sheenColorMap:pe,sheenRoughnessMap:K,specularMap:Q,specularColorMap:he,specularIntensityMap:we,transmission:Fe,transmissionMap:D,thicknessMap:Z,gradientMap:re,opaque:d.transparent===!1&&d.blending===ms&&d.alphaToCoverage===!1,alphaMap:oe,alphaTest:xe,alphaHash:ve,combine:d.combine,mapUv:Ne&&p(d.map.channel),aoMapUv:tn&&p(d.aoMap.channel),lightMapUv:Ft&&p(d.lightMap.channel),bumpMapUv:qn&&p(d.bumpMap.channel),normalMapUv:Ct&&p(d.normalMap.channel),displacementMapUv:ei&&p(d.displacementMap.channel),emissiveMapUv:nn&&p(d.emissiveMap.channel),metalnessMapUv:Un&&p(d.metalnessMap.channel),roughnessMapUv:Xn&&p(d.roughnessMap.channel),anisotropyMapUv:We&&p(d.anisotropyMap.channel),clearcoatMapUv:I&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(d.sheenRoughnessMap.channel),specularMapUv:Q&&p(d.specularMap.channel),specularColorMapUv:he&&p(d.specularColorMap.channel),specularIntensityMapUv:we&&p(d.specularIntensityMap.channel),transmissionMapUv:D&&p(d.transmissionMap.channel),thicknessMapUv:Z&&p(d.thicknessMap.channel),alphaMapUv:oe&&p(d.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ct||jn),vertexNormals:!!N.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Ne||oe),fog:!!L,useFog:d.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||N.attributes.normal===void 0&&Ct===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ne&&d.map.isVideoTexture===!0&&rt.getTransfer(d.map.colorSpace)===ft,decodeVideoTextureEmissive:nn&&d.emissiveMap.isVideoTexture===!0&&rt.getTransfer(d.emissiveMap.colorSpace)===ft,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Tn,flipSided:d.side===En,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Be&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&d.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function y(d){let g=[];if(d.shaderID?g.push(d.shaderID):(g.push(d.customVertexShaderID),g.push(d.customFragmentShaderID)),d.defines!==void 0)for(let M in d.defines)g.push(M),g.push(d.defines[M]);return d.isRawShaderMaterial===!1&&(x(g,d),m(g,d)),g.push(d.customProgramCacheKey),g.join()}function x(d,g){d.push(g.precision),d.push(g.outputColorSpace),d.push(g.envMapMode),d.push(g.envMapPMREM),d.push(g.envMapMaxLod),d.push(g.envMapSize),d.push(g.mapUv),d.push(g.alphaMapUv),d.push(g.lightMapUv),d.push(g.aoMapUv),d.push(g.bumpMapUv),d.push(g.normalMapUv),d.push(g.displacementMapUv),d.push(g.emissiveMapUv),d.push(g.metalnessMapUv),d.push(g.roughnessMapUv),d.push(g.anisotropyMapUv),d.push(g.clearcoatMapUv),d.push(g.clearcoatNormalMapUv),d.push(g.clearcoatRoughnessMapUv),d.push(g.diffuseRoughnessMapUv),d.push(g.iridescenceMapUv),d.push(g.iridescenceThicknessMapUv),d.push(g.sheenColorMapUv),d.push(g.sheenRoughnessMapUv),d.push(g.specularMapUv),d.push(g.specularColorMapUv),d.push(g.specularIntensityMapUv),d.push(g.transmissionMapUv),d.push(g.thicknessMapUv),d.push(g.combine),d.push(g.fogExp2),d.push(g.sizeAttenuation),d.push(g.morphTargetsCount),d.push(g.numSunLights),d.push(g.numDirLights),d.push(g.numPointLights),d.push(g.numSpotLights),d.push(g.numSpotLightMaps),d.push(g.numHemiLights),d.push(g.numRectAreaLights),d.push(g.numSunLightShadows),d.push(g.numDirLightShadows),d.push(g.numPointLightShadows),d.push(g.numSpotLightShadows),d.push(g.numSpotLightShadowsWithMaps),d.push(g.numLightProbeGrids),d.push(g.shadowMapType),d.push(g.toneMapping),d.push(g.numClippingPlanes),d.push(g.numClipIntersection),d.push(g.depthPacking)}function m(d,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function _(d){let g=f[d.type],M;if(g){let S=Bi[g];M=Yd.clone(S.uniforms)}else M=d.uniforms;return M}function A(d,g){let M=u.get(g);return M!==void 0?++M.usedTimes:(M=new o_(i,g,d,s),c.push(M),u.set(g,M)),M}function T(d){if(--d.usedTimes===0){let g=c.indexOf(d);c[g]=c[c.length-1],c.pop(),u.delete(d.cacheKey),d.destroy()}}function C(d){o.remove(d)}function b(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:b}}function h_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function f_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,v,y,x,m){let _=i[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:v,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:m},i[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=v,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=x,_.group=m),e++,_}function l(f,p,v,y,x,m,_){_.reversedDepth===!0&&(x=-x);let A=o(f,p,v,y,x,m);v.transmission>0?n.push(A):v.transparent===!0?s.push(A):t.push(A)}function c(f,p,v,y,x,m){let _=o(f,p,v,y,x,m);v.transmission>0?n.unshift(_):v.transparent===!0?s.unshift(_):t.unshift(_)}function u(f,p){t.length>1&&t.sort(f||f_),n.length>1&&n.sort(p||mp),s.length>1&&s.sort(p||mp)}function h(){for(let f=e,p=i.length;f<p;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function d_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gp,i.set(n,[a])):s>=r.length?(a=new gp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function p_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Oe};break;case"SpotLight":t={position:new k,direction:new k,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function m_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var g_=0;function x_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function v_(i){let e=new p_,t=m_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ut,a=new ut;function o(c){let u=0,h=0,f=0,p=0,v=0,y=0,x=0,m=0,_=0,A=0,T=0,C=0,b=0,d=0,g=0,M=0;c.sort(x_);for(let R=0,P=c.length;R<P;R++){let L=c[R],N=L.color,z=L.intensity,W=L.distance,F=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===xs?F=L.shadow.map.texture:F=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=N.r*z,h+=N.g*z,f+=N.b*z;else if(L.isSunLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=H,n.sunShadowMap[v]=F;let te=X.getViewportCount();for(let le=0;le<te;le++)n.sunShadowMatrix[y+le]=X.getMatrix(le),n.sunShadowCascade[y+le]=X._cascadeData[le];y+=te,v++}n.sun[p]=j,p++}else if(L.isDirectionalLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[x]=H,n.directionalShadowMap[x]=F,n.directionalShadowMatrix[x]=L.shadow.matrix,C++}n.directional[x]=j,x++}else if(L.isSpotLight){let j=e.get(L);j.position.setFromMatrixPosition(L.matrixWorld),j.color.copy(N).multiplyScalar(z),j.distance=W,j.coneCos=Math.cos(L.angle),j.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),j.decay=L.decay,n.spot[_]=j;let X=L.shadow;if(L.map&&(n.spotLightMap[g]=L.map,g++,X.updateMatrices(L),L.castShadow&&M++),n.spotLightMatrix[_]=X.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=F,d++}_++}else if(L.isRectAreaLight){let j=e.get(L);j.color.copy(N).multiplyScalar(z),j.halfWidth.set(L.width*.5,0,0),j.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=j,A++}else if(L.isPointLight){let j=e.get(L);if(j.color.copy(L.color).multiplyScalar(L.intensity),j.distance=L.distance,j.decay=L.decay,L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=j,m++}else if(L.isHemisphereLight){let j=e.get(L);j.skyColor.copy(L.color).multiplyScalar(z),j.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[T]=j,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let S=n.hash;(S.sunLength!==p||S.directionalLength!==x||S.pointLength!==m||S.spotLength!==_||S.rectAreaLength!==A||S.hemiLength!==T||S.numSunShadows!==v||S.numDirectionalShadows!==C||S.numPointShadows!==b||S.numSpotShadows!==d||S.numSpotMaps!==g)&&(n.sun.length=p,n.directional.length=x,n.spot.length=_,n.rectArea.length=A,n.point.length=m,n.hemi.length=T,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+g-M,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=M,S.sunLength=p,S.directionalLength=x,S.pointLength=m,S.spotLength=_,S.rectAreaLength=A,S.hemiLength=T,S.numSunShadows=v,S.numDirectionalShadows=C,S.numPointShadows=b,S.numSpotShadows=d,S.numSpotMaps=g,n.version=g_++)}function l(c,u){let h=0,f=0,p=0,v=0,y=0,x=0,m=u.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let T=c[_];if(T.isSunLight){let C=n.sun[h];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),h++}else if(T.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(T.isSpotLight){let C=n.spot[v];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),v++}else if(T.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),p++}else if(T.isHemisphereLight){let C=n.hemi[x];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function xp(i){let e=new v_(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function __(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new xp(i),e.set(s,[o])):r>=a.length?(o=new xp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`,M_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],S_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],vp=new ut,ka=new k,vh=new k;function E_(i,e,t){let n=new Li,s=new qe,r=new qe,a=new Et,o=new ol,l=new ll,c={},u=t.maxTextureSize,h={[ps]:En,[En]:ps,[Tn]:Tn},f=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:b_,fragmentShader:y_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new dn;v.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let m=this.type;this.render=function(b,d,g){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===dd&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Aa);let M=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Gs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==this.type;L&&d.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=b.length;N<z;N++){let W=b[N],F=W.shadow;if(F===void 0){He("WebGLShadowMap:",W,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let j=F.getFrameExtents();s.multiply(j),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,F.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||L===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Pr){if(W.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Sn(s.x,s.y,{format:xs,type:fi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),F.map.texture.name=W.name+".shadowMap",F.map.depthTexture=new Ki(s.x,s.y,kn),F.map.depthTexture.name=W.name+".shadowMapDepth",F.map.depthTexture.format=Ri,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt}else W.isPointLight?(F.map=new Ga(s.x),F.map.depthTexture=new ba(s.x,hi)):(F.map=new Sn(s.x,s.y),F.map.depthTexture=new Ki(s.x,s.y,hi)),F.map.depthTexture.name=W.name+".shadowMap",F.map.depthTexture.format=Ri,this.type===Aa?(F.map.depthTexture.compareFunction=X?ih:nh,F.map.depthTexture.minFilter=yn,F.map.depthTexture.magFilter=yn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Nt,F.map.depthTexture.magFilter=Nt);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let H=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();W.isPointLight!==!0&&F.updateMatrices(W,g);let te=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:g.layers;for(let le=0;le<H;le++){let Ee=F.getCamera(le);if(W.isPointLight){let J=F.camera,ne=F.matrix,Me=W.distance||J.far;Me!==J.far&&(J.far=Me,J.updateProjectionMatrix()),ka.setFromMatrixPosition(W.matrixWorld),J.position.copy(ka),vh.copy(J.position),vh.add(M_[le]),J.up.copy(S_[le]),J.lookAt(vh),J.updateMatrixWorld(),ne.makeTranslation(-ka.x,-ka.y,-ka.z),vp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F._frustum.setFromProjectionMatrix(vp,J.coordinateSystem,J.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,le),i.clear();else{le===0&&(i.setRenderTarget(F.map),i.clear());let J=F.getViewport(le);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}n=F.getFrustum(le),T(d,g,Ee,W,te,this.type)}F.isPointLightShadow!==!0&&this.type===Pr&&_(F,g),F.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(M,S,R)};function _(b,d){let g=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:xs,type:fi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,g,f,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,g,p,y,null)}function A(b,d,g,M){let S=null,R=g.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=g.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let P=S.uuid,L=d.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let z=N[L];z===void 0&&(z=S.clone(),N[L]=z,d.addEventListener("dispose",C)),S=z}if(S.visible=d.visible,S.wireframe=d.wireframe,M===Pr?S.side=d.shadowSide!==null?d.shadowSide:d.side:S.side=d.shadowSide!==null?d.shadowSide:h[d.side],S.alphaMap=d.alphaMap,S.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,S.map=d.map,S.clipShadows=d.clipShadows,S.clippingPlanes=d.clippingPlanes,S.clipIntersection=d.clipIntersection,S.displacementMap=d.displacementMap,S.displacementScale=d.displacementScale,S.displacementBias=d.displacementBias,S.wireframeLinewidth=d.wireframeLinewidth,S.linewidth=d.linewidth,g.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=g}return S}function T(b,d,g,M,S,R){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,b.matrixWorld);let N=e.update(b),z=b.material;if(Array.isArray(z)){let W=N.groups;for(let F=0,j=W.length;F<j;F++){let X=W[F],H=z[X.materialIndex];if(H&&H.visible){let te=A(b,H,M,R);b.onBeforeShadow(i,b,d,g,N,te,X),i.renderBufferDirect(g,null,N,te,b,X),b.onAfterShadow(i,b,d,g,N,te,X)}}}else if(z.visible){let W=A(b,z,M,R);b.onBeforeShadow(i,b,d,g,N,W,null),i.renderBufferDirect(g,null,N,W,b,null),b.onAfterShadow(i,b,d,g,N,W,null)}}let L=b.children;for(let N=0,z=L.length;N<z;N++)T(L[N],d,g,M,S,R)}function C(b){b.target.removeEventListener("dispose",C);for(let g in c){let M=c[g],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function T_(i,e){function t(){let D=!1,Z=new Et,re=null,oe=new Et(0,0,0,0);return{setMask:function(xe){re!==xe&&!D&&(i.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){D=xe},setClear:function(xe,ve,Be,ae,$e){$e===!0&&(xe*=ae,ve*=ae,Be*=ae),Z.set(xe,ve,Be,ae),oe.equals(Z)===!1&&(i.clearColor(xe,ve,Be,ae),oe.copy(Z))},reset:function(){D=!1,re=null,oe.set(-1,0,0,0)}}}function n(){let D=!1,Z=!1,re=null,oe=null,xe=null;return{setReversed:function(ve){if(Z!==ve){let Be=e.get("EXT_clip_control");ve?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Z=ve;let ae=xe;xe=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(ve){ve?fe(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(ve){re!==ve&&!D&&(i.depthMask(ve),re=ve)},setFunc:function(ve){if(Z&&(ve=jd[ve]),oe!==ve){switch(ve){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case _r:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case jo:i.depthFunc(i.GEQUAL);break;case $o:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=ve}},setLocked:function(ve){D=ve},setClear:function(ve){xe!==ve&&(xe=ve,Z&&(ve=1-ve),i.clearDepth(ve))},reset:function(){D=!1,re=null,oe=null,xe=null,Z=!1}}}function s(){let D=!1,Z=null,re=null,oe=null,xe=null,ve=null,Be=null,ae=null,$e=null;return{setTest:function(Le){D||(Le?fe(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(Le){Z!==Le&&!D&&(i.stencilMask(Le),Z=Le)},setFunc:function(Le,_e,Je){(re!==Le||oe!==_e||xe!==Je)&&(i.stencilFunc(Le,_e,Je),re=Le,oe=_e,xe=Je)},setOp:function(Le,_e,Je){(ve!==Le||Be!==_e||ae!==Je)&&(i.stencilOp(Le,_e,Je),ve=Le,Be=_e,ae=Je)},setLocked:function(Le){D=Le},setClear:function(Le){$e!==Le&&(i.clearStencil(Le),$e=Le)},reset:function(){D=!1,Z=null,re=null,oe=null,xe=null,ve=null,Be=null,ae=null,$e=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,v=[],y=null,x=!1,m=null,_=null,A=null,T=null,C=null,b=null,d=null,g=new Oe(0,0,0),M=0,S=!1,R=null,P=null,L=null,N=null,z=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=j>=2);let H=null,te={},le=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),J=new Et().fromArray(le),ne=new Et().fromArray(Ee);function Me(D,Z,re,oe){let xe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(D,ve),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<re;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(Z+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ve}let Pe={};Pe[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(_r),Ct(!1),ei(Ou),fe(i.CULL_FACE),Ft(Gs);function fe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Ve(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function _t(D,Z){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Z&&f[i.READ_FRAMEBUFFER]===Z?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Z),f[i.DRAW_FRAMEBUFFER]=Z,f[i.READ_FRAMEBUFFER]=Z,!0):f[D]===Z?!1:(i.bindFramebuffer(D,Z),f[D]=Z,!0)}function Ne(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function gt(D,Z){let re=v,oe=!1;if(D){re=p.get(Z),re===void 0&&(re=[],p.set(Z,re));let xe=D.textures;if(re.length!==xe.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Be=xe.length;ve<Be;ve++)re[ve]=i.COLOR_ATTACHMENT0+ve;re.length=xe.length,oe=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,oe=!0);oe&&i.drawBuffers(re)}function Rt(D){return y!==D?(i.useProgram(D),y=D,!0):!1}let it={[Vs]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};it[xd]=i.MIN,it[vd]=i.MAX;let tn={[_d]:i.ZERO,[bd]:i.ONE,[yd]:i.SRC_COLOR,[zu]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[ku]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Ed]:i.ONE_MINUS_DST_ALPHA,[Rd]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(D,Z,re,oe,xe,ve,Be,ae,$e,Le){if(D===Gs){x===!0&&(Ve(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),D!==pd){if(D!==m||Le!==S){if((_!==Vs||C!==Vs)&&(i.blendEquation(i.FUNC_ADD),_=Vs,C=Vs),Le)switch(D){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}A=null,T=null,b=null,d=null,g.set(0,0,0),M=0,m=D,S=Le}return}xe=xe||Z,ve=ve||re,Be=Be||oe,(Z!==_||xe!==C)&&(i.blendEquationSeparate(it[Z],it[xe]),_=Z,C=xe),(re!==A||oe!==T||ve!==b||Be!==d)&&(i.blendFuncSeparate(tn[re],tn[oe],tn[ve],tn[Be]),A=re,T=oe,b=ve,d=Be),(ae.equals(g)===!1||$e!==M)&&(i.blendColor(ae.r,ae.g,ae.b,$e),g.copy(ae),M=$e),m=D,S=!1}function qn(D,Z){D.side===Tn?Ve(i.CULL_FACE):fe(i.CULL_FACE);let re=D.side===En;Z&&(re=!re),Ct(re),D.blending===ms&&D.transparent===!1?Ft(Gs):Ft(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let oe=D.stencilWrite;o.setTest(oe),oe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Un(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function ei(D){D!==hd?(fe(i.CULL_FACE),D!==P&&(D===Ou?i.cullFace(i.BACK):D===fd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),P=D}function nn(D){D!==L&&(F&&i.lineWidth(D),L=D)}function Un(D,Z,re){D?(fe(i.POLYGON_OFFSET_FILL),(N!==Z||z!==re)&&(N=Z,z=re,a.getReversed()&&(Z=-Z,re=-re),i.polygonOffset(Z,re))):Ve(i.POLYGON_OFFSET_FILL)}function Xn(D){D?fe(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function jn(D){D===void 0&&(D=i.TEXTURE0+W-1),H!==D&&(i.activeTexture(D),H=D)}function B(D,Z,re){re===void 0&&(H===null?re=i.TEXTURE0+W-1:re=H);let oe=te[re];oe===void 0&&(oe={type:void 0,texture:void 0},te[re]=oe),(oe.type!==D||oe.texture!==Z)&&(H!==re&&(i.activeTexture(re),H=re),i.bindTexture(D,Z||Pe[D]),oe.type=D,oe.texture=Z)}function $n(){let D=te[H];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function de(){try{i.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function qt(){try{i.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function se(){try{i.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function ee(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function ue(D,Z){h[D]!==Z&&(i.pixelStorei(D,Z),h[D]=Z)}function pe(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function K(D){ne.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ne.copy(D))}function Q(D,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let oe=re.get(D);oe===void 0&&(oe=i.getUniformBlockIndex(Z,D.name),i.uniformBlockBinding(Z,oe,oe),re.set(D,oe))}function he(D,Z,re){let xe=c.get(Z).get(D);l[xe]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,re),l[xe]=re)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},H=null,te={},f={},l={},p=new WeakMap,v=[],y=null,x=!1,m=null,_=null,A=null,T=null,C=null,b=null,d=null,g=new Oe(0,0,0),M=0,S=!1,R=null,P=null,L=null,N=null,z=null,J.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ve,bindFramebuffer:_t,getBoundFramebuffer:Ne,drawBuffers:gt,useProgram:Rt,setBlending:Ft,setMaterial:qn,setFlipSided:Ct,setCullFace:ei,setLineWidth:nn,setPolygonOffset:Un,setScissorTest:Xn,activeTexture:jn,bindTexture:B,unbindTexture:$n,compressedTexImage2D:Pt,compressedTexImage3D:It,texImage2D:G,texImage3D:se,pixelStorei:ue,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:he,texStorage2D:I,texStorage3D:E,texSubImage2D:de,texSubImage3D:qt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:We,scissor:pe,viewport:K,reset:we}}function w_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,h=new Set,f,p=new WeakMap,v=new Set,y=new FinalizationRegistry(I=>v.delete(I)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,E){return x?new OffscreenCanvas(I,E):ua("canvas")}function _(I,E,G){let se=1,ee=We(I);if((ee.width>G||ee.height>G)&&(se=G/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(se*ee.width),pe=Math.floor(se*ee.height);f===void 0&&(f=m(ue,pe));let K=E?m(ue,pe):f;return K.width=ue,K.height=pe,K.getContext("2d").drawImage(I,0,0,ue,pe),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+pe+")."),K}else return"data"in I&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function A(I){return I.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,E,G,se,ee,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let pe;se&&(pe=e.get("EXT_texture_norm16"),pe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=E;if(E===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8),G===i.UNSIGNED_SHORT&&pe&&(K=pe.R16_EXT),G===i.SHORT&&pe&&(K=pe.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),E===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8),G===i.UNSIGNED_SHORT&&pe&&(K=pe.RG16_EXT),G===i.SHORT&&pe&&(K=pe.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&pe&&(K=pe.RGB16_EXT),G===i.SHORT&&pe&&(K=pe.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Q=ue?ca:rt.getTransfer(ee);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Q===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&pe&&(K=pe.RGBA16_EXT),G===i.SHORT&&pe&&(K=pe.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function d(I,E){let G;return I?E===null||E===hi||E===qs?G=i.DEPTH24_STENCIL8:E===kn?G=i.DEPTH32F_STENCIL8:E===Ir&&(G=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===hi||E===qs?G=i.DEPTH_COMPONENT24:E===kn?G=i.DEPTH_COMPONENT32F:E===Ir&&(G=i.DEPTH_COMPONENT16),G}function g(I,E){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nt&&I.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function M(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),y.register(I,E,E)}function S(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),y.unregister(E))}function R(I){L(I.target)}function P(I){N(I.target)}function L(I){I.removeEventListener("dispose",R),S(I),W(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&h.delete(I)}function N(I){I.removeEventListener("dispose",P),S(I),j(I)}function z(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):L(E))}v.clear(),h.clear()}function W(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,se=p.get(G);if(se){let ee=se[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&F(I),Object.keys(se).length===0&&p.delete(G)}n.remove(I)}function F(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,se=p.get(G);delete se[E.__cacheKey],a.memory.textures--}function j(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&L(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ue=0;ue<E.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(E.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=I.textures;for(let ee=0,ue=se.length;ee<ue;ee++){let pe=n.get(se[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(se[ee])}n.remove(I)}let X=0;function H(){X=0}function te(){return X}function le(I){X=I}function Ee(){let I=X;return I>=s.maxTextures&&He("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function J(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ne(I,E){let G=n.get(I);if(I.isVideoTexture&&qt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let se=I.image;if(se===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Me(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function Pe(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Ft(G,I,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function fe(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){qn(G,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Ve={[Jo]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},_t={[Nt]:i.NEAREST,[Ml]:i.NEAREST_MIPMAP_NEAREST,[Yu]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Nd]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},Ne={[Bd]:i.NEVER,[sh]:i.ALWAYS,[zd]:i.LESS,[nh]:i.LEQUAL,[kd]:i.EQUAL,[ih]:i.GEQUAL,[Hd]:i.GREATER,[Gd]:i.NOTEQUAL};function gt(I,E){let G=E.magFilter,se=E.minFilter;if(E.type===kn&&E.format!==Ri&&E.format!==Oi&&e.has("OES_texture_float_linear")===!1&&((G!==Nt||se!==Nt&&se!==Ml)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Nt,se=se!==Nt&&se!==yn&&E.mipmaps.length>0?Ml:Nt),i.texParameteri(I,i.TEXTURE_WRAP_S,Ve[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ve[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ve[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,_t[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,_t[se]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ne[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Nt||E.minFilter!==Yu&&E.minFilter!==Ws||E.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Rt(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",R),M(E));let se=E.source,ee=p.get(se);ee===void 0&&(ee={},p.set(se,ee));let ue=J(E);if(ue!==I.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[ue].usedTimes++;let pe=ee[I.__cacheKey];pe!==void 0&&(ee[I.__cacheKey].usedTimes--,pe.usedTimes===0&&F(E)),I.__cacheKey=ue,I.__webglTexture=ee[ue].texture}return G}function it(I,E,G){return Math.floor(Math.floor(I/G)/E)}function tn(I,E,G,se){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,se,E.data);else{ue.sort((we,D)=>we.start-D.start);let pe=0;for(let we=1;we<ue.length;we++){let D=ue[pe],Z=ue[we],re=D.start+D.count,oe=it(Z.start,E.width,4),xe=it(D.start,E.width,4);Z.start<=re+1&&oe===xe&&it(Z.start+Z.count-1,E.width,4)===oe?D.count=Math.max(D.count,Z.start+Z.count-D.start):(++pe,ue[pe]=Z)}ue.length=pe+1;let K=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let we=0,D=ue.length;we<D;we++){let Z=ue[we],re=Math.floor(Z.start/4),oe=Math.ceil(Z.count/4),xe=re%E.width,ve=Math.floor(re/E.width),Be=oe,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,xe,ve,Be,ae,G,se,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,K),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function Ft(I,E,G){let se=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=i.TEXTURE_3D);let ee=Rt(I,E),ue=E.source;t.bindTexture(se,I.__webglTexture,i.TEXTURE0+G);let pe=n.get(ue);if(ue.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),$e=E.colorSpace===es?null:rt.getPrimaries(E.colorSpace),Le=E.colorSpace===es||ae===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=_(E.image,!1,s.maxTextureSize);Q=Fe(E,Q);let he=r.convert(E.format,E.colorSpace),we=r.convert(E.type),D=b(E.internalFormat,he,we,E.normalized,E.colorSpace,E.isVideoTexture);gt(se,E);let Z,re=E.mipmaps,oe=E.isVideoTexture!==!0,xe=pe.__version===void 0||ee===!0,ve=ue.dataReady,Be=g(E,Q);if(E.isDepthTexture)D=d(E.format===Oi,E.type),xe&&(oe?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,he,we,null));else if(E.isDataTexture)if(re.length>0){oe&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,D,re[0].width,re[0].height);for(let ae=0,$e=re.length;ae<$e;ae++)Z=re[ae],oe?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,we,Z.data):t.texImage2D(i.TEXTURE_2D,ae,D,Z.width,Z.height,0,he,we,Z.data);E.generateMipmaps=!1}else oe?(xe&&t.texStorage2D(i.TEXTURE_2D,Be,D,Q.width,Q.height),ve&&tn(E,Q,he,we)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,he,we,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){oe&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,re[0].width,re[0].height,Q.depth);for(let ae=0,$e=re.length;ae<$e;ae++)if(Z=re[ae],E.format!==di)if(he!==null)if(oe){if(ve)if(E.layerUpdates.size>0){let Le=hh(Z.width,Z.height,E.format,E.type);for(let _e of E.layerUpdates){let Je=Z.data.subarray(_e*Le/Z.data.BYTES_PER_ELEMENT,(_e+1)*Le/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,_e,Z.width,Z.height,1,he,Je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,he,Z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,D,Z.width,Z.height,Q.depth,0,Z.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,Q.depth,he,we,Z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,D,Z.width,Z.height,Q.depth,0,he,we,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{oe&&xe&&t.texStorage2D(i.TEXTURE_2D,Be,D,re[0].width,re[0].height);for(let ae=0,$e=re.length;ae<$e;ae++)Z=re[ae],E.format!==di?he!==null?oe?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,Z.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,D,Z.width,Z.height,0,Z.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Z.width,Z.height,he,we,Z.data):t.texImage2D(i.TEXTURE_2D,ae,D,Z.width,Z.height,0,he,we,Z.data)}else if(E.isDataArrayTexture)if(oe){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,Q.width,Q.height,Q.depth),ve)if(E.layerUpdates.size>0){let ae=hh(Q.width,Q.height,E.format,E.type);for(let $e of E.layerUpdates){let Le=Q.data.subarray($e*ae/Q.data.BYTES_PER_ELEMENT,($e+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,Q.width,Q.height,1,he,we,Le)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,he,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,he,we,Q.data);else if(E.isData3DTexture)oe?(xe&&t.texStorage3D(i.TEXTURE_3D,Be,D,Q.width,Q.height,Q.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,he,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,he,we,Q.data);else if(E.isFramebufferTexture){if(xe)if(oe)t.texStorage2D(i.TEXTURE_2D,Be,D,Q.width,Q.height);else{let ae=Q.width,$e=Q.height;for(let Le=0;Le<Be;Le++)t.texImage2D(i.TEXTURE_2D,Le,D,ae,$e,0,he,we,null),ae>>=1,$e>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ae=i.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ae){ae.appendChild(Q),h.add(E),ae.onpaint=Je=>{let Gt=Je.changedElements;for(let ti of h)Gt.includes(ti.image)&&(ti.needsUpdate=!0)},ae.requestPaint();return}let $e;try{$e=ae.getElementImageDefaultSize(Q)}catch(Je){if(Je.name!=="InvalidStateError")throw Je;ae.requestPaint();return}let Le=Math.ceil($e.width),_e=Math.ceil($e.height);if(Le===0||_e===0)return;(xe||I.__width!==Le||I.__height!==_e)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Le,_e,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Le,I.__height=_e),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Le,height:_e}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(re.length>0){if(oe&&xe){let ae=We(re[0]);t.texStorage2D(i.TEXTURE_2D,Be,D,ae.width,ae.height)}for(let ae=0,$e=re.length;ae<$e;ae++)Z=re[ae],oe?ve&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,he,we,Z):t.texImage2D(i.TEXTURE_2D,ae,D,he,we,Z);E.generateMipmaps=!1}else if(oe){if(xe){let ae=We(Q);t.texStorage2D(i.TEXTURE_2D,Be,D,ae.width,ae.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,he,we,Q);A(E)&&E.mipmapsAutoUpdate===!0&&T(se),pe.__version=ue.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function qn(I,E,G){if(E.image.length!==6)return;let se=Rt(I,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let ue=n.get(ee);if(ee.version!==ue.__version||se===!0){t.activeTexture(i.TEXTURE0+G);let pe=rt.getPrimaries(rt.workingColorSpace),K=E.colorSpace===es?null:rt.getPrimaries(E.colorSpace),Q=E.colorSpace===es||pe===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let he=E.isCompressedTexture||E.image[0].isCompressedTexture,we=E.image[0]&&E.image[0].isDataTexture,D=[];for(let _e=0;_e<6;_e++)!he&&!we?D[_e]=_(E.image[_e],!0,s.maxCubemapSize):D[_e]=we?E.image[_e].image:E.image[_e],D[_e]=Fe(E,D[_e]);let Z=D[0],re=r.convert(E.format,E.colorSpace),oe=r.convert(E.type),xe=b(E.internalFormat,re,oe,E.normalized,E.colorSpace),ve=E.isVideoTexture!==!0,Be=ue.__version===void 0||se===!0,ae=ee.dataReady,$e=g(E,Z);gt(i.TEXTURE_CUBE_MAP,E);let Le;if(E.isDepthTexture){if(xe=d(E.format===Oi,E.type),Be)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,Z.width,Z.height,0,re,oe,null)}else if(he){ve&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,xe,Z.width,Z.height);for(let _e=0;_e<6;_e++){Le=D[_e].mipmaps;for(let Je=0;Je<Le.length;Je++){let Gt=Le[Je];E.format!==di?re!==null?ve?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je,0,0,Gt.width,Gt.height,re,Gt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je,xe,Gt.width,Gt.height,0,Gt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je,0,0,Gt.width,Gt.height,re,oe,Gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je,xe,Gt.width,Gt.height,0,re,oe,Gt.data)}}}else{if(Le=E.mipmaps,ve&&Be){Le.length>0&&$e++;let _e=We(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,xe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,D[_e].width,D[_e].height,re,oe,D[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,D[_e].width,D[_e].height,0,re,oe,D[_e].data);for(let Je=0;Je<Le.length;Je++){let ti=Le[Je].image[_e].image;ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je+1,0,0,ti.width,ti.height,re,oe,ti.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je+1,xe,ti.width,ti.height,0,re,oe,ti.data)}}else{ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,re,oe,D[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,xe,re,oe,D[_e]);for(let Je=0;Je<Le.length;Je++){let Gt=Le[Je];ve?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je+1,0,0,re,oe,Gt.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Je+1,xe,re,oe,Gt.image[_e])}}}A(E)&&E.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function Ct(I,E,G,se,ee,ue){let pe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),Q=b(G.internalFormat,pe,K,G.normalized,G.colorSpace),he=n.get(E),we=n.get(G);if(we.__renderTarget=E,!he.__hasExternalTextures){let D=Math.max(1,E.width>>ue),Z=Math.max(1,E.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,D,Z,E.depth,0,pe,K,null):t.texImage2D(ee,ue,Q,D,Z,0,pe,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ee,we.__webglTexture,0,It(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ee,we.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ei(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let se=E.depthTexture,ee=se&&se.isDepthTexture?se.type:null,ue=d(E.stencilBuffer,ee),pe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(E),ue,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(E),ue,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ue,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,I)}else{let se=E.textures;for(let ee=0;ee<se.length;ee++){let ue=se[ee],pe=r.convert(ue.format,ue.colorSpace),K=r.convert(ue.type),Q=b(ue.internalFormat,pe,K,ue.normalized,ue.colorSpace);de(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It(E),Q,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,It(E),Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nn(I,E,G){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let ue=se?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||ue.width!==E.width||ue.height!==E.height)&&(ue.width=E.width,ue.height=E.height,E.depthTexture.needsUpdate=!0),se?fe(E.depthTexture,0):ne(E.depthTexture,0);let pe=ee.__webglTexture,K=It(E),Q=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,he=E.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ri)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,pe,0);else if(E.depthTexture.format===Oi)de(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Q,pe,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,he,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=se}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let se=0;se<6;se++)nn(E.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?nn(E.__webglFramebuffer[0],I,0):nn(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=i.createRenderbuffer(),ei(E.__webglDepthbuffer[se],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),ei(E.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xn(I,E,G){let se=n.get(I);E!==void 0&&Ct(se.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Un(I)}function jn(I){let E=I.texture,G=n.get(I),se=n.get(E);I.addEventListener("dispose",P),M(I);let ee=I.textures,ue=I.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=E.version,a.memory.textures++),ue){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(E.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let Q=0;Q<E.mipmaps.length;Q++)G.__webglFramebuffer[K][Q]=i.createFramebuffer()}else G.__webglFramebuffer[K]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[K]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(pe)for(let K=0,Q=ee.length;K<Q;K++){let he=n.get(ee[K]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&de(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let Q=ee[K];G.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let he=r.convert(Q.format,Q.colorSpace),we=r.convert(Q.type),D=b(Q.internalFormat,he,we,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),Z=It(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ei(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),gt(i.TEXTURE_CUBE_MAP,E);for(let K=0;K<6;K++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Ct(G.__webglFramebuffer[K][Q],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Q);else Ct(G.__webglFramebuffer[K],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);A(E)?T(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let K=0,Q=ee.length;K<Q;K++){let he=ee[K],we=n.get(he),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,we.__webglTexture),gt(D,he),Ct(G.__webglFramebuffer,I,he,i.COLOR_ATTACHMENT0+K,D,0),A(he)&&T(D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,se.__webglTexture),gt(K,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)Ct(G.__webglFramebuffer[Q],I,E,i.COLOR_ATTACHMENT0,K,Q);else Ct(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,K,0);A(E)?T(K):E.mipmaps.length>0&&i.texParameteri(K,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Un(I)}function B(I){let E=I.textures;for(let G=0,se=E.length;G<se;G++){let ee=E[G];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let ue=C(I),pe=n.get(ee).__webglTexture;t.bindTexture(ue,pe),T(ue),t.unbindTexture()}}}let $n=[];function Pt(I){if(I.samples>0){if(de(I)===!1){let E=I.textures,G=I.width,se=I.height,ee=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(I),K=E.length>1;if(K)for(let he=0;he<E.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let he=0;he<E.length;he++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let we=n.get(E[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,G,se,0,0,G,se,ee,i.NEAREST),l===!0&&($n.length=0,$n.push(i.COLOR_ATTACHMENT0+he),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&$n.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$n))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let he=0;he<E.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,pe.__webglColorRenderbuffer[he]);let we=n.get(E[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function It(I){return Math.min(s.maxSamples,I.samples)}function de(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function qt(I){let E=a.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Fe(I,E){let G=I.colorSpace,se=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==la&&G!==es&&(rt.getTransfer(G)===ft?(se!==di||ee!==In)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),E}function We(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=H,this.getTextureUnits=te,this.setTextureUnits=le,this.setTexture2D=ne,this.setTexture2DArray=Me,this.setTexture3D=Pe,this.setTextureCube=fe,this.rebindTextures=Xn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=de,this.dispose=z}function A_(i,e){function t(n,s=es){let r,a=rt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ju)return i.BYTE;if(n===Zu)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Sl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===fi)return i.HALF_FLOAT;if(n===eh)return i.ALPHA;if(n===th)return i.RGB;if(n===di)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===wl)return i.RED;if(n===Al)return i.RED_INTEGER;if(n===xs)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Cl)return i.RGBA_INTEGER;if(n===La||n===Da||n===Na||n===Ua)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===La)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===La)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Ol||n===Fl||n===Bl||n===Oa||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ol)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Fl)return r.COMPRESSED_R11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===ql||n===Xl||n===jl||n===$l||n===Yl||n===Jl||n===Zl||n===Kl||n===Ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===tc||n===nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ec)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===Fa||n===rc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var R_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ya(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ni({vertexShader:R_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,v=null,y=typeof XRWebGLBinding<"u",x=new wh,m={},_=t.getContextAttributes(),A=null,T=null,C=[],b=[],d=new qe,g=null,M=null,S=new fn;S.viewport=new Et;let R=new fn;R.viewport=new Et;let P=[S,R],L=new bl,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=C[J];return ne===void 0&&(ne=new Sr,C[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=C[J];return ne===void 0&&(ne=new Sr,C[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=C[J];return ne===void 0&&(ne=new Sr,C[J]=ne),ne.getHandSpace()};function W(J){let ne=b.indexOf(J.inputSource);if(ne===-1)return;let Me=C[ne];Me!==void 0&&(Me.update(J.inputSource,J.frame,c||a),Me.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",j);for(let J=0;J<C.length;J++){let ne=b[J];ne!==null&&(b[J]=null,C[J].disconnect(ne))}N=null,z=null,x.reset();for(let J in m)delete m[J];if(e.setRenderTarget(A),p=null,f=null,h=null,s=null,T=null,Ee.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(d.width,d.height,!1),M!==null){let J=M.camera;J.fov=M.fov,J.zoom=M.zoom,J.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",F),s.addEventListener("inputsourceschange",j),_.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Pe=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=_.stencil?Oi:Ri,Pe=_.stencil?qs:hi);let Ve={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Sn(f.textureWidth,f.textureHeight,{format:di,type:In,depthTexture:new Ki(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Sn(p.framebufferWidth,p.framebufferHeight,{format:di,type:In,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(J){for(let ne=0;ne<J.removed.length;ne++){let Me=J.removed[ne],Pe=b.indexOf(Me);Pe>=0&&(b[Pe]=null,C[Pe].disconnect(Me))}for(let ne=0;ne<J.added.length;ne++){let Me=J.added[ne],Pe=b.indexOf(Me);if(Pe===-1){for(let Ve=0;Ve<C.length;Ve++)if(Ve>=b.length){b.push(Me),Pe=Ve;break}else if(b[Ve]===null){b[Ve]=Me,Pe=Ve;break}if(Pe===-1)break}let fe=C[Pe];fe&&fe.connect(Me)}}function X(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ne=J.near,Me=J.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),L.near=R.near=S.near=ne,L.far=R.far=S.far=Me,(N!==L.near||z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),N=L.near,z=L.far),L.layers.mask=J.layers.mask|6,S.layers.mask=L.layers.mask&-5,R.layers.mask=L.layers.mask&-3;let Pe=J.parent,fe=L.cameras;X(L,Pe);for(let Ve=0;Ve<fe.length;Ve++)X(fe[Ve],Pe);L.projectionMatrix.copy(S.projectionMatrix),L.projectionMatrixInverse.copy(S.projectionMatrixInverse),M===null&&J.isPerspectiveCamera&&(M={camera:J,fov:J.fov,zoom:J.zoom}),H(J,L,Pe)};function H(J,ne,Me){Me===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(Me.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Qo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let te=null;function le(J,ne){if(u=ne.getViewerPose(c||a),v=ne,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let Pe=!1;Me.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Ne=0;Ne<Me.length;Ne++){let gt=Me[Ne],Rt=null;if(p!==null)Rt=p.getViewport(gt);else{let tn=h.getViewSubImage(f,gt);Rt=tn.viewport,Ne===0&&(e.setRenderTargetTextures(T,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(T))}let it=P[Ne];it===void 0&&(it=new fn,it.layers.enable(Ne),it.viewport=new Et,P[Ne]=it),it.matrix.fromArray(gt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(gt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Ne===0&&(L.matrix.copy(it.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(it)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let Ne=h.getDepthInformation(Me[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(Ne,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let Ne=0;Ne<Me.length;Ne++){let gt=Me[Ne].camera;if(gt){let Rt=m[gt];Rt||(Rt=new ya,m[gt]=Rt);let it=h.getCameraImage(gt);Rt.sourceTexture=it}}}}for(let Me=0;Me<C.length;Me++){let Pe=b[Me],fe=C[Me];Pe!==null&&fe!==void 0&&fe.update(Pe,ne,c||a)}te&&te(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),v=null}let Ee=new _p;Ee.setAnimationLoop(le),this.setAnimationLoop=function(J){te=J},this.dispose=function(){}}},P_=new ut,Cp=new Ge;Cp.set(-1,0,0,0,1,0,0,0,1);function I_(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,lh(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,A,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),h(x,m)):m.isMeshPhongMaterial?(r(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&p(x,m,T)):m.isMeshMatcapMaterial?(r(x,m),v(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),y(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,A):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===En&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===En&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=e.get(m),A=_.envMap,T=_.envMapRotation;A&&(x.envMap.value=A,x.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Cp),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,A){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=A*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function h(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,_){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===En&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function y(x,m){let _=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L_(i,e,t,n){let s={},r={};function a(_,A){let T=A.program;n.uniformBlockBinding(_,T,s[_.id])}function o(_,A){let T=s[_.id];T===void 0&&(v(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",x));let C=A.program;n.updateUBOMapping(_,C);let b=e.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let A=i.createBuffer(),T=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],T=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,d=T.length;b<d;b++){let g=T[b];if(Array.isArray(g))for(let M=0,S=g.length;M<S;M++)u(g[M],b,M,C);else u(g,b,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(_,A,T,C){if(f(_,A,T,C)===!0){let b=_.__offset,d=_.value;if(Array.isArray(d)){let g=0;for(let M=0;M<d.length;M++){let S=d[M],R=y(S,!0);h(S,_.__data,g),g+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(d,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function h(_,A,T){typeof _=="number"||typeof _=="boolean"?A[T]=_:_.isMatrix3?(A[T]=_.elements[0],A[T+1]=_.elements[1],A[T+2]=_.elements[2],A[T+3]=0,A[T+4]=_.elements[3],A[T+5]=_.elements[4],A[T+6]=_.elements[5],A[T+7]=0,A[T+8]=_.elements[6],A[T+9]=_.elements[7],A[T+10]=_.elements[8],A[T+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-T),T):_.toArray(A,T)}function f(_,A,T,C){let b=_.value,d=A+"_"+T;if(Array.isArray(b)){C[d]===void 0&&(C[d]=[]);let g=C[d],M=!1;for(let S=0;S<b.length;S++)p(b[S],g,S)===!0&&(M=!0);return M}return p(b,C,d)}function p(_,A,T){if(A[T]===void 0)return typeof _=="number"||typeof _=="boolean"?A[T]=_:ArrayBuffer.isView(_)?A[T]=_.slice():A[T]=_.clone(),!0;{let C=A[T];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return A[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function v(_){let A=_.uniforms,T=0,C=16;for(let d=0,g=A.length;d<g;d++){let M=Array.isArray(A[d])?A[d]:[A[d]];for(let S=0,R=M.length;S<R;S++){let P=M[S],L=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(A[d])||Array.isArray(P.value),z=T;for(let F=0,j=L.length;F<j;F++){let X=L[F],H=y(X,N),te=T%C,le=te%H.boundary,Ee=te+le;T+=le,Ee!==0&&C-Ee<H.storage&&(T+=C-Ee),F===0&&(z=T),T+=H.storage}let W=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new W((T-z)/Float32Array.BYTES_PER_ELEMENT),P.__offset=z}}let b=T%C;return b>0&&(T+=C-b),_.__size=T,_.__cache={},this}function y(_,A){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):He("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function x(_){let A=_.target;A.removeEventListener("dispose",x),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var D_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function N_(){return Fi===null&&(Fi=new xa(D_,16,16,xs,fi),Fi.name="DFG_LUT",Fi.minFilter=yn,Fi.magFilter=yn,Fi.wrapS=wi,Fi.wrapT=wi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var fc=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=In}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=p,x=new Set([Cl,Rl,Al]),m=new Set([In,hi,Ir,qs,El,Tl]),_=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,b=null,d=[],g=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,R=!1,P=null,L=null,N=null,z=null;this._outputColorSpace=Qt;let W=0,F=0,j=null,X=-1,H=null,te=new Et,le=new Et,Ee=null,J=new Oe(0),ne=0,Me=t.width,Pe=t.height,fe=1,Ve=null,_t=null,Ne=new Et(0,0,Me,Pe),gt=new Et(0,0,Me,Pe),Rt=!1,it=new Li,tn=new sl,Ft=!1,qn=!1,Ct=new ut,ei=new k,nn=new Et,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xn=!1;function jn(){return j===null?fe:1}let B=n;function $n(w,U){return t.getContext(w,U)}let Pt,It,de,qt,Fe,We,I,E,G,se,ee,ue,pe,K,Q,he,we,D,Z,re,oe,xe,ve;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){let U="webgl2";if(B=$n(U,w),B===null)throw $n(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+w.message),w}function Be(){Pt=new qx(B),Pt.init(),oe=new A_(B,Pt),It=new Nx(B,Pt,e,oe),de=new T_(B,Pt),It.reversedDepthBuffer&&f&&de.buffers.depth.setReversed(!0),L=B.createFramebuffer(),N=B.createFramebuffer(),z=B.createFramebuffer(),qt=new $x(B),Fe=new h_,We=new w_(B,Pt,de,Fe,It,oe,qt),I=new Wx(S),E=new j0(B),xe=new Lx(B,E),G=new Xx(B,E,qt,xe),se=new Jx(B,G,E,xe,qt),D=new Yx(B,It,We),Q=new Ux(Fe),ee=new u_(S,I,Pt,It,xe,Q),ue=new I_(S,Fe),pe=new d_,K=new __(Pt),we=new Ix(S,I,de,se,v,l),he=new E_(S,se,It),ve=new L_(B,qt,It,de),Z=new Dx(B,Pt,qt),re=new jx(B,Pt,qt),qt.programs=ee.programs,S.capabilities=It,S.extensions=Pt,S.properties=Fe,S.renderLists=pe,S.shadowMap=he,S.state=de,S.info=qt}y!==In&&(M=new Kx(y,t.width,t.height,o,s,r));let ae=new Ah(S,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w===void 0||w===fe||(fe=w,this.setSize(Me,Pe,!1))},this.getSize=function(w){return w.set(Me,Pe)},this.setSize=function(w,U,$=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,Pe=U,t.width=Math.floor(w*fe),t.height=Math.floor(U*fe),$===!0&&(t.style.width=w+"px",t.style.height=U+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Me*fe,Pe*fe).floor()},this.setDrawingBufferSize=function(w,U,$){Me=w,Pe=U,fe=$,t.width=Math.floor(w*$),t.height=Math.floor(U*$),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(y===In){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(te)},this.getViewport=function(w){return w.copy(Ne)},this.setViewport=function(w,U,$,V){w.isVector4?Ne.set(w.x,w.y,w.z,w.w):Ne.set(w,U,$,V),de.viewport(te.copy(Ne).multiplyScalar(jn()).round())},this.getScissor=function(w){return w.copy(gt)},this.setScissor=function(w,U,$,V){w.isVector4?gt.set(w.x,w.y,w.z,w.w):gt.set(w,U,$,V),de.scissor(le.copy(gt).multiplyScalar(jn()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(w){de.setScissorTest(Rt=w)},this.setOpaqueSort=function(w){Ve=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,$=!0){let V=0;if(w){let q=!1;if(j!==null){let me=j.texture.format;q=x.has(me)}if(q){let me=j.texture.type,Re=m.has(me),ge=we.getClearColor(),Se=we.getClearAlpha(),Ue=ge.r,ke=ge.g,st=ge.b;Re?(_[0]=Ue,_[1]=ke,_[2]=st,_[3]=Se,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=Ue,A[1]=ke,A[2]=st,A[3]=Se,B.clearBufferiv(B.COLOR,0,A))}else V|=B.COLOR_BUFFER_BIT}U&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),P=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),M!==null&&M.dispose(),we.dispose(),pe.dispose(),K.dispose(),We.dispose(),Fe.dispose(),I.dispose(),se.dispose(),G.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Af),ae.removeEventListener("sessionend",Rf),Is.stop()};function $e(w){w.preventDefault(),ah("WebGLRenderer: Context Lost."),R=!0}function Le(){ah("WebGLRenderer: Context Restored."),R=!1;let w=qt.autoReset,U=he.enabled,$=he.autoUpdate,V=he.needsUpdate,q=he.type;Be(),qt.autoReset=w,he.enabled=U,he.autoUpdate=$,he.needsUpdate=V,he.type=q}function _e(w){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Je(w){let U=w.target;U.removeEventListener("dispose",Je),Gt(U)}function Gt(w){ti(w),Fe.remove(w)}function ti(w){let U=Fe.get(w).programs;U!==void 0&&(U.forEach(function($){ee.releaseProgram($)}),(w.isShaderMaterial||w.isNodeMaterial)&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,$,V,q,me){U===null&&(U=Un);let Re=q.isMesh&&q.matrixWorld.determinantAffine()<0,ge=i0(w,U,$,V,q);de.setMaterial(V,Re);let Se=$.index,Ue=1;if(V.wireframe===!0){if(Se=G.getWireframeAttribute($),Se===void 0)return;Ue=2}let ke=$.drawRange,st=$.attributes.position,Ie=ke.start*Ue,tt=(ke.start+ke.count)*Ue;me!==null&&(Ie=Math.max(Ie,me.start*Ue),tt=Math.min(tt,(me.start+me.count)*Ue)),Se!==null?(Ie=Math.max(Ie,0),tt=Math.min(tt,Se.count)):st!=null&&(Ie=Math.max(Ie,0),tt=Math.min(tt,st.count));let Bt=tt-Ie;if(Bt<0||Bt===1/0)return;xe.setup(q,V,ge,$,Se);let St,bt=Z;if(Se!==null&&(St=E.get(Se),bt=re,bt.setIndex(St)),q.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*jn()),bt.setMode(B.LINES)):bt.setMode(B.TRIANGLES);else if(q.isLine){let ln=V.linewidth;ln===void 0&&(ln=1),de.setLineWidth(ln*jn()),q.isLineSegments?bt.setMode(B.LINES):q.isLineLoop?bt.setMode(B.LINE_LOOP):bt.setMode(B.LINE_STRIP)}else q.isPoints?bt.setMode(B.POINTS):q.isSprite&&bt.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))bt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let ln=q._multiDrawStarts,Ce=q._multiDrawCounts,bn=q._multiDrawCount,ct=Se?E.get(Se).bytesPerElement:1,Ls=Fe.get(V).currentProgram.getUniforms();for(let cn=0;cn<bn;cn++)Ls.setValue(B,"_gl_DrawID",cn),bt.render(ln[cn]/ct,Ce[cn])}else if(q.isInstancedMesh)bt.renderInstances(Ie,Bt,q.count);else if($.isInstancedBufferGeometry){let ln=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ce=Math.min($.instanceCount,ln);bt.renderInstances(Ie,Bt,Ce)}else bt.render(Ie,Bt)};function wf(w,U,$,V){P!==null&&w.isNodeMaterial&&P.setObject(V,w),Ft===!0&&Q.setState(w,$,!1),w.transparent===!0&&w.side===Tn&&w.forceSinglePass===!1?(w.side=En,w.needsUpdate=!0,ea(w,U,V),w.side=ps,w.needsUpdate=!0,ea(w,U,V),w.side=Tn):ea(w,U,V)}this.compile=function(w,U,$=null){$===null&&($=w),P!==null&&P.renderStart(w,U,$),b=K.get($),b.init(U),g.push(b),$.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),w!==$&&w.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),qn=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,qn),Ft===!0&&Q.setGlobalState(this.clippingPlanes,U),P!==null&&he.render(b.state.shadowsArray,$,U);let V=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let me=q.material;if(me)if(Array.isArray(me))for(let Re=0;Re<me.length;Re++){let ge=me[Re];wf(ge,$,U,q),V.add(ge)}else wf(me,$,U,q),V.add(me)}),b=g.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(w,U,$=null){let V=this.compile(w,U,$);return new Promise(q=>{function me(){if(V.forEach(function(Re){let Se=Fe.get(Re).currentProgram;(Se===void 0||Se.isReady())&&V.delete(Re)}),V.size===0){q(w);return}setTimeout(me,10)}Pt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let iu=null;function t0(w){iu&&iu(w)}function Af(){Is.stop()}function Rf(){Is.start()}let Is=new _p;Is.setAnimationLoop(t0),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(w){iu=w,ae.setAnimationLoop(w),w===null?Is.stop():Is.start()},ae.addEventListener("sessionstart",Af),ae.addEventListener("sessionend",Rf),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;P!==null&&P.renderStart(w,U);let $=ae.enabled===!0&&ae.isPresenting===!0,V=M!==null&&(j===null||$)&&M.begin(S,j);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,U,j),b=K.get(w,g.length),b.init(U),b.state.textureUnits=We.getTextureUnits(),g.push(b),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?tn.setFromArrayCamera(U):it.setFromProjectionMatrix(Ct,Jn,U.reversedDepth),qn=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,qn),C=pe.get(w,d.length),C.init(),d.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Re=S.xr.getDepthSensingMesh();Re!==null&&su(Re,U,-1/0,S.sortObjects)}su(w,U,0,S.sortObjects),C.finish(),P!==null&&P.updateLights(b.state.lightsArray),S.sortObjects===!0&&C.sort(Ve,_t),Xn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Xn&&we.addToRenderList(C,w),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Q.beginShadows();let q=b.state.shadowsArray;if(he.render(q,w,U),Ft===!0&&Q.endShadows(),(V&&M.hasRenderPass())===!1){let Re=C.opaque,ge=C.transmissive;if(b.setupLights(),U.isArrayCamera){let Se=U.cameras;if(ge.length>0)for(let Ue=0,ke=Se.length;Ue<ke;Ue++){let st=Se[Ue];Pf(Re,ge,w,st)}Xn&&we.render(w);for(let Ue=0,ke=Se.length;Ue<ke;Ue++){let st=Se[Ue];Cf(C,w,st,st.viewport)}}else ge.length>0&&Pf(Re,ge,w,U),Xn&&we.render(w),Cf(C,w,U)}j!==null&&F===0&&(We.updateMultisampleRenderTarget(j),We.updateRenderTargetMipmap(j)),V&&M.end(S),w.isScene===!0&&w.onAfterRender(S,w,U),xe.resetDefaultState(),X=-1,H=null,g.pop(),g.length>0?(b=g[g.length-1],We.setTextureUnits(b.state.textureUnits),Ft===!0&&Q.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,P!==null&&P.renderEnd()};function su(w,U,$,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)$=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let Re=U.isArrayCamera?tn:it;if(!w.frustumCulled||w.intersectsFrustum(Re)){V&&nn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let ge=se.update(w),Se=w.material;Se.visible&&C.push(w,ge,Se,$,nn.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Re=U.isArrayCamera?tn:it;if(!w.frustumCulled||w.intersectsFrustum(Re)){let ge=se.update(w),Se=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),nn.copy(w.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),nn.copy(ge.boundingSphere.center)),nn.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(Se)){let Ue=ge.groups;for(let ke=0,st=Ue.length;ke<st;ke++){let Ie=Ue[ke],tt=Se[Ie.materialIndex];tt&&tt.visible&&C.push(w,ge,tt,$,nn.z,Ie,U)}}else Se.visible&&C.push(w,ge,Se,$,nn.z,null,U)}}}let me=w.children;for(let Re=0,ge=me.length;Re<ge;Re++)su(me[Re],U,$,V)}function Cf(w,U,$,V){let{opaque:q,transmissive:me,transparent:Re}=w;b.setupLightsView($),Ft===!0&&Q.setGlobalState(S.clippingPlanes,$),V&&de.viewport(te.copy(V)),q.length>0&&fo(q,U,$),me.length>0&&fo(me,U,$),Re.length>0&&fo(Re,U,$),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Pf(w,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Ie=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new Sn(1,1,{generateMipmaps:!0,type:Ie?fi:In,minFilter:Ws,samples:Math.max(4,It.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let me=b.state.transmissionRenderTarget[V.id],Re=V.viewport||te;me.setSize(Re.z*S.transmissionResolutionScale,Re.w*S.transmissionResolutionScale);let ge=S.getRenderTarget(),Se=S.getActiveCubeFace(),Ue=S.getActiveMipmapLevel();S.setRenderTarget(me),S.getClearColor(J),ne=S.getClearAlpha(),ne<1&&S.setClearColor(16777215,.5),S.clear(),Xn&&we.render($);let ke=S.toneMapping;S.toneMapping=Ui;let st=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),Ft===!0&&Q.setGlobalState(S.clippingPlanes,V),fo(w,$,V),We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let tt=0,Bt=U.length;tt<Bt;tt++){let St=U[tt],{object:bt,geometry:ln,material:Ce,group:bn}=St;if(Ce.side===Tn&&bt.layers.test(V.layers)){let ct=Ce.side;Ce.side=En,Ce.needsUpdate=!0,If(bt,$,V,ln,Ce,bn),Ce.side=ct,Ce.needsUpdate=!0,Ie=!0}}Ie===!0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me))}S.setRenderTarget(ge,Se,Ue),S.setClearColor(J,ne),st!==void 0&&(V.viewport=st),S.toneMapping=ke}function fo(w,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,me=w.length;q<me;q++){let Re=w[q],{object:ge,geometry:Se,group:Ue}=Re,ke=Re.material;ke.allowOverride===!0&&V!==null&&(ke=V),ge.layers.test($.layers)&&If(ge,U,$,Se,ke,Ue)}}function If(w,U,$,V,q,me){P!==null&&q.isNodeMaterial&&P.setObject(w,q),w.onBeforeRender(S,U,$,V,q,me),w.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(S,U,$,V,w,me),q.transparent===!0&&q.side===Tn&&q.forceSinglePass===!1?(q.side=En,q.needsUpdate=!0,S.renderBufferDirect($,U,V,q,w,me),q.side=ps,q.needsUpdate=!0,S.renderBufferDirect($,U,V,q,w,me),q.side=Tn):S.renderBufferDirect($,U,V,q,w,me),w.onAfterRender(S,U,$,V,q,me)}function Lf(w){let U=0;for(let $ of w)$.texture!==null&&U++;return U}function ea(w,U,$){U.isScene!==!0&&(U=Un);let V=Fe.get(w),q=b.state.lights,me=b.state.shadowsArray,Re=q.state.version,ge=ee.getParameters(w,q.state,me,U,$,b.state.lightProbeGridArray),Se=ee.getProgramCacheKey(ge),Ue=V.programs;V.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let ke=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;V.envMap=I.get(w.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Ue===void 0&&(w.addEventListener("dispose",Je),Ue=new Map,V.programs=Ue,V.programVariants=new Map);let st=Ue.get(Se);if(st!==void 0){if(V.currentProgram===st&&V.lightsStateVersion===Re)return Nf(w,ge),st}else ge.uniforms=ee.getUniforms(w),P!==null&&w.isNodeMaterial&&P.build(w,$,ge),w.onBeforeCompile(ge,S),st=ee.acquireProgram(ge,Se),Ue.set(Se,st),V.uniforms=ge.uniforms;let Ie=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ie.clippingPlanes=Q.uniform),Nf(w,ge),V.needsLights=r0(w),V.lightsStateVersion=Re,V.needsLights&&(Ie.ambientLightColor.value=q.state.ambient,Ie.sunLights.value=q.state.sun,Ie.sunLightShadows.value=q.state.sunShadow,Ie.directionalLights.value=q.state.directional,Ie.directionalLightShadows.value=q.state.directionalShadow,Ie.spotLights.value=q.state.spot,Ie.spotLightShadows.value=q.state.spotShadow,Ie.rectAreaLights.value=q.state.rectArea,Ie.ltc_1.value=q.state.rectAreaLTC1,Ie.ltc_2.value=q.state.rectAreaLTC2,Ie.pointLights.value=q.state.point,Ie.pointLightShadows.value=q.state.pointShadow,Ie.hemisphereLights.value=q.state.hemi,Ie.sunShadowMatrix.value=q.state.sunShadowMatrix,Ie.sunShadowCascade.value=q.state.sunShadowCascade,Ie.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ie.spotLightMatrix.value=q.state.spotLightMatrix,Ie.spotLightMap.value=q.state.spotLightMap,Ie.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=Lf(b.state.lightProbeGridArray),V.currentProgram=st,V.uniformsList=null,st}function n0(w,U,$,V,q){let me=Fe.get(w),Re=me.currentProgram.id+","+V+","+q,ge=me.programVariants.get(Re);return ge===void 0?(ge=ea(w,U,$),me.programVariants.set(Re,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=V,me.toneMapping=q),ge}function Df(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Lr.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Nf(w,U){let $=Fe.get(w);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function i0(w,U,$,V,q){U.isScene!==!0&&(U=Un),We.resetTextureUnits();let me=U.fog,Re=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ge=j===null?S.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:rt.workingColorSpace,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ue=I.get(V.envMap||Re,Se),ke=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,st=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ie=!!$.morphAttributes.position,tt=!!$.morphAttributes.normal,Bt=!!$.morphAttributes.color,St=Ui;V.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(St=S.toneMapping);let bt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ln=bt!==void 0?bt.length:0,Ce=Fe.get(V),bn=b.state.lights;if(Ft===!0&&(qn===!0||w!==H)){let Tt=w===H&&V.id===X;Q.setState(V,w,Tt)}let ct=!1,Ls=!1;V.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==bn.state.version||q.isBatchedMesh&&Ce.batching===!1||!q.isBatchedMesh&&Ce.batching===!0||q.isBatchedMesh&&Ce.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ce.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ce.instancing===!1||!q.isInstancedMesh&&Ce.instancing===!0||q.isSkinnedMesh&&Ce.skinning===!1||!q.isSkinnedMesh&&Ce.skinning===!0||q.isInstancedMesh&&Ce.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ce.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ce.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ce.instancingMorph===!1&&q.morphTexture!==null||Ce.envMap!==Ue||V.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Q.numPlanes||Ce.numIntersection!==Q.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==st||Ce.morphTargets!==Ie||Ce.morphNormals!==tt||Ce.morphColors!==Bt||Ce.morphTargetsCount!==ln||Ce.numLightProbeGrids!==Lf(b.state.lightProbeGridArray)?ct=!0:(Ce.outputColorSpace!==ge||Ce.toneMapping!==St)&&(Ls=!0):(ct=!0,Ce.__version=V.version);let cn=Ce.currentProgram;(ct===!0||Ls===!0)&&(cn=Ls===!0?n0(V,U,q,ge,St):ea(V,U,q),P&&V.isNodeMaterial&&P.onUpdateProgram(V,cn,Ce));let po=!1,ss=!1,Ds=!1,lt=cn.getUniforms(),Kt=Ce.uniforms;if(de.useProgram(cn.program)&&(po=!0,ss=!0,Ds=!0),V.id!==X&&(X=V.id,ss=!0),po||H!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),lt.setValue(B,"projectionMatrix",w.projectionMatrix),lt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Xt=lt.map.cameraPosition;Xt!==void 0&&Xt.setValue(B,ei.setFromMatrixPosition(w.matrixWorld)),It.logarithmicDepthBuffer&&lt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&lt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),H!==w&&(H=w,ss=!0,Ds=!0)}if(Ce.needsLights&&(bn.state.sunShadowMap.length>0&&lt.setValue(B,"sunShadowMap",bn.state.sunShadowMap,We),bn.state.directionalShadowMap.length>0&&lt.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,We),bn.state.spotShadowMap.length>0&&lt.setValue(B,"spotShadowMap",bn.state.spotShadowMap,We),bn.state.pointShadowMap.length>0&&lt.setValue(B,"pointShadowMap",bn.state.pointShadowMap,We)),q.isSkinnedMesh){lt.setOptional(B,q,"bindMatrix"),lt.setOptional(B,q,"bindMatrixInverse");let Tt=q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),lt.setValue(B,"boneTexture",Tt.boneTexture,We))}q.isBatchedMesh&&(lt.setOptional(B,q,"batchingTexture"),lt.setValue(B,"batchingTexture",q._matricesTexture,We),lt.setOptional(B,q,"batchingIdTexture"),lt.setValue(B,"batchingIdTexture",q._indirectTexture,We),lt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&lt.setValue(B,"batchingColorTexture",q._colorsTexture,We));let ni=$.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&D.update(q,$,cn),(ss||Ce.receiveShadow!==q.receiveShadow)&&(Ce.receiveShadow=q.receiveShadow,lt.setValue(B,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=N_()),ss){if(lt.setValue(B,"toneMappingExposure",S.toneMappingExposure),Ce.needsLights&&s0(Kt,Ds),me&&V.fog===!0&&ue.refreshFogUniforms(Kt,me),ue.refreshMaterialUniforms(Kt,V,fe,Pe,b.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Tt=T,Xt=0;for(let Si of b.state.lightProbeGridArray)Si.texture!==null&&(Tt.textures[Xt]=Si.texture,Tt.min[Xt]=Si.boundingBox.min,Tt.max[Xt]=Si.boundingBox.max,Tt.resolution[Xt]=Si.resolution,Tt.intensity[Xt]=Si.intensity,Xt++);for(let Si in Tt)Tt[Si].length=Xt;Kt.probesSH.value=Tt.textures,Kt.probesMin.value=Tt.min,Kt.probesMax.value=Tt.max,Kt.probesResolution.value=Tt.resolution,Kt.probesIntensity.value=Tt.intensity}Lr.upload(B,Df(Ce),Kt,We)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Lr.upload(B,Df(Ce),Kt,We),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&lt.setValue(B,"center",q.center),lt.setValue(B,"modelViewMatrix",q.modelViewMatrix),lt.setValue(B,"normalMatrix",q.normalMatrix),lt.setValue(B,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Tt=V.uniformsGroups;for(let Xt=0,Si=Tt.length;Xt<Si;Xt++){let Of=Tt[Xt];ve.update(Of,cn),ve.bind(Of,cn)}}return cn}function s0(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function r0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(w,U,$){let V=Fe.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=U,Fe.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let $=Fe.get(w);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,$=0){j=w,W=U,F=$;let V=null,q=!1,me=!1;if(w){let ge=Fe.get(w);if(ge.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(B.FRAMEBUFFER,ge.__webglFramebuffer),te.copy(w.viewport),le.copy(w.scissor),Ee=w.scissorTest,de.viewport(te),de.scissor(le),de.setScissorTest(Ee),X=-1;return}else if(ge.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ge.__hasExternalTextures)We.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ke=w.depthTexture;if(ge.__boundDepthTexture!==ke){if(ke!==null&&Fe.has(ke)&&(w.width!==ke.image.width||w.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let Se=w.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(me=!0);let Ue=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?V=Ue[U][$]:V=Ue[U],q=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?V=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ue)?V=Ue[$]:V=Ue,te.copy(w.viewport),le.copy(w.scissor),Ee=w.scissorTest}else te.copy(Ne).multiplyScalar(fe).round(),le.copy(gt).multiplyScalar(fe).round(),Ee=Rt;if($!==0&&(V=L),de.bindFramebuffer(B.FRAMEBUFFER,V)&&de.drawBuffers(w,V),de.viewport(te),de.scissor(le),de.setScissorTest(Ee),q){let ge=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,$)}else if(me){let ge=U;for(let Se=0;Se<w.textures.length;Se++){let Ue=Fe.get(w.textures[Se]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Se,Ue.__webglTexture,$,ge)}}else if(w!==null&&$!==0){let ge=Fe.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ge.__webglTexture,$)}X=-1};function Uf(w){let U=Fe.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=It.textureFormatReadable(w.format),U.__typeReadable=It.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,$,V,q,me,Re,ge=0){if(!(w&&w.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se){let Ue=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Se);try{let ke=w.textures[ge],st=ke.format,Ie=ke.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let tt=Uf(ke);if(tt.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&$>=0&&$<=w.height-q&&B.readPixels(U,$,V,q,oe.convert(st),oe.convert(Ie),me)}finally{de.bindFramebuffer(B.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(w,U,$,V,q,me,Re,ge=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re]),Array.isArray(Se)&&(Se=Se[0]),Se)if(U>=0&&U<=w.width-V&&$>=0&&$<=w.height-q){let Ue=de.getBoundFramebuffer(B.READ_FRAMEBUFFER);de.bindFramebuffer(B.READ_FRAMEBUFFER,Se);let ke=w.textures[ge],st=ke.format,Ie=ke.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ge);let tt=Uf(ke);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.bufferData(B.PIXEL_PACK_BUFFER,me.byteLength,B.STREAM_READ),B.readPixels(U,$,V,q,oe.convert(st),oe.convert(Ie),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(B.READ_FRAMEBUFFER,Ue);let St=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xd(B,St,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Bt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,me),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Bt),B.deleteSync(St),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,$=0){let V=Math.pow(2,-$),q=Math.floor(w.image.width*V),me=Math.floor(w.image.height*V),Re=U!==null?U.x:0,ge=U!==null?U.y:0;We.setTexture2D(w,0),de.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Re,ge,q,me),de.unbindTexture()},this.copyTextureToTexture=function(w,U,$=null,V=null,q=0,me=0){let Re,ge,Se,Ue,ke,st,Ie,tt,Bt,St=w.isCompressedTexture?w.mipmaps[me]:w.image;if($!==null)Re=$.max.x-$.min.x,ge=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Ue=$.min.x,ke=$.min.y,st=$.isBox3?$.min.z:0;else{let lt=Math.pow(2,-q);Re=Math.floor(w.width*lt),ge=Math.floor(w.height*lt),w.isDataArrayTexture?Se=St.depth:w.isData3DTexture?Se=Math.floor(St.depth*lt):Se=1,Ue=0,ke=0,st=0}V!==null?(Ie=V.x,tt=V.y,Bt=V.z):(Ie=0,tt=0,Bt=0);let bt=oe.convert(U.format),ln=oe.convert(U.type),Ce;U.isData3DTexture?(We.setTexture3D(U,0),Ce=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),Ce=B.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),Ce=B.TEXTURE_2D),de.activeTexture(B.TEXTURE0),de.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),de.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),de.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);let bn=de.getParameter(B.UNPACK_ROW_LENGTH),ct=de.getParameter(B.UNPACK_IMAGE_HEIGHT),Ls=de.getParameter(B.UNPACK_SKIP_PIXELS),cn=de.getParameter(B.UNPACK_SKIP_ROWS),po=de.getParameter(B.UNPACK_SKIP_IMAGES);de.pixelStorei(B.UNPACK_ROW_LENGTH,St.width),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,St.height),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Ue),de.pixelStorei(B.UNPACK_SKIP_ROWS,ke),de.pixelStorei(B.UNPACK_SKIP_IMAGES,st);let ss=w.isDataArrayTexture||w.isData3DTexture,Ds=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let lt=Fe.get(w),Kt=Fe.get(U),ni=Fe.get(lt.__renderTarget),Tt=Fe.get(Kt.__renderTarget);de.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<Se;Xt++)ss&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,q,st+Xt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,me,Bt+Xt)),B.blitFramebuffer(Ue,ke,Ue+Re,ke+ge,Ie,tt,Ie+Re,tt+ge,B.DEPTH_BUFFER_BIT,B.NEAREST);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Fe.has(w)){let lt=Fe.get(w),Kt=Fe.get(U);de.bindFramebuffer(B.READ_FRAMEBUFFER,N),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let ni=0;ni<Se;ni++)ss?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,q,st+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,q),Ds?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Kt.__webglTexture,me,Bt+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Kt.__webglTexture,me),q!==0?B.blitFramebuffer(Ue,ke,Ue+Re,ke+ge,Ie,tt,Ie+Re,tt+ge,B.COLOR_BUFFER_BIT,B.NEAREST):Ds?B.copyTexSubImage3D(Ce,me,Ie,tt,Bt+ni,Ue,ke,Re,ge):B.copyTexSubImage2D(Ce,me,Ie,tt,Ue,ke,Re,ge);de.bindFramebuffer(B.READ_FRAMEBUFFER,null),de.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ds?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Ce,me,Ie,tt,Bt,Re,ge,Se,bt,ln,St.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(Ce,me,Ie,tt,Bt,St.width,St.height,Se,bt,St.data):B.texSubImage3D(Ce,me,Ie,tt,Bt,Re,ge,Se,bt,ln,St):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,me,Ie,tt,Re,ge,bt,ln,St.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,me,Ie,tt,St.width,St.height,bt,St.data):B.texSubImage2D(B.TEXTURE_2D,me,Ie,tt,Re,ge,bt,ln,St);de.pixelStorei(B.UNPACK_ROW_LENGTH,bn),de.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),de.pixelStorei(B.UNPACK_SKIP_PIXELS,Ls),de.pixelStorei(B.UNPACK_SKIP_ROWS,cn),de.pixelStorei(B.UNPACK_SKIP_IMAGES,po),me===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(Ce),de.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){W=0,F=0,j=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var js={s:new pn(.5,18,12),q:new pn(.5,12,8),l:new pn(.5,8,6),m:new pn(.5,14,5,0,Math.PI*2,Math.PI/2,Math.PI/2),b:new ci(1,1,1),c:new ui(.5,.5,1,16),k:new Tr(.5,1,10),p:new Tr(.5,1,4),t:new ui(.32,.5,1,10),i:new Ma(.5,0),o:new ks(.4,.12,6,14),h:new pn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};js.r=new pn(.5,20,14);{let i=js.r.attributes.position,e=js.r.attributes.normal,t=n=>Math.sign(n)*Math.abs(n*2)**.5/2;for(let n=0;n<i.count;n++){let[s,r,a]=[i.getX(n),i.getY(n),i.getZ(n)],o=c=>Math.sign(c)*Math.abs(c*2)**1.6,l=new k(o(s),o(r),o(a)).normalize();i.setXYZ(n,t(s),t(r),t(a)),e.setXYZ(n,l.x,l.y,l.z)}}for(let i in js){let e=js[i],t=e.attributes.position,n=e.index?[...e.index.array]:Array.from({length:t.count},(l,c)=>c),s=new Uint8Array(t.count),r=new Map,a=[],o=[];for(let l of n)s[l]++;for(let l=0;l<t.count;l++){let c=[t.getX(l),t.getY(l),t.getZ(l)].map(u=>Math.round(u*500)).join();r.has(c)||(r.set(c,a.length),a.push(l)),o.push(r.get(c))}js[i]={P:t,N:e.attributes.normal,ix:n,n:s,un:a,de:o}}var Ur=new Oe,Rh=new ut,U_=new Rn,O_=new Cn,F_=new k,B_=new k,Ip=new Ge,z_="#1b1330",Or=Math.PI/2;function Lt(i,e=.045){let t=[],n=[],s=[],r=[],a=new k,o=new k,l=new Oe(z_);for(let[u,h,f=0,p=0,v=0,y=1,x=y,m=y,_=0,A=0,T=0,C]of i){let b=js[u],d=b.P.count,g=t.length/3;Ur.set(h),Rh.compose(F_.set(f,p,v),U_.setFromEuler(O_.set(_,A,T)),B_.set(y,x,m)),Ip.getNormalMatrix(Rh);let M=e&&!C?new Float64Array(b.un.length*3):null;for(let R=0;R<d;R++){a.fromBufferAttribute(b.P,R).applyMatrix4(Rh),o.fromBufferAttribute(b.N,R).applyMatrix3(Ip).normalize(),t.push(a.x,a.y,a.z),n.push(o.x,o.y,o.z);let P=.86+.14*Math.max(0,o.y);if(s.push(Ur.r*P,Ur.g*P,Ur.b*P),M){let L=b.de[R]*3,N=b.n[R];M[L]+=o.x*N,M[L+1]+=o.y*N,M[L+2]+=o.z*N}}for(let R of b.ix)r.push(g+R);if(!M)continue;let S=t.length/3;b.un.forEach((R,P)=>{let L=M[P*3],N=M[P*3+1],z=M[P*3+2],W=Math.hypot(L,N,z)||1,F=(g+R)*3;t.push(t[F]+L/W*e,t[F+1]+N/W*e,t[F+2]+z/W*e),n.push(0,-1,0),s.push(l.r,l.g,l.b)});for(let R=0;R<b.ix.length;R+=3)r.push(S+b.de[b.ix[R]],S+b.de[b.ix[R+2]],S+b.de[b.ix[R+1]])}let c=new dn;return c.setIndex(r),c.setAttribute("position",new ot(t,3)),c.setAttribute("normal",new ot(n,3)),c.setAttribute("color",new ot(s,3)),c.computeBoundingSphere(),c}var xt="#ffcb2e",gn=["#ffc79a","#c98a5b","#8d5a3a","#f3b58a"],Zn=(i,e=.6)=>"#"+Ur.set(i).multiplyScalar(e*e).getHexString(),pi=(i,e=.5)=>"#"+Ur.set(i).lerp(new Oe("#fff"),e).getHexString(),kp=(i,e,t,n=.15,s=1.5)=>[-1,1].flatMap(r=>[["q","#fff",r*.21,s,.43,.36,.43,.2,0,r*.15,0],["q",i,r*.185,s-.01,.51,.23,.29,.1,0,0,0,1],["q","#140c24",r*.18,s-.01,.545,.145,.19,.07,0,0,0,1],["q","#fff",r*.18+.045,s+.065,.575,.08,.09,.04,0,0,0,1],...e?[["h",e,r*.21,s+.115,.42,.4,.34,.25,0,r*.15,-r*n,1]]:[],...t?[["r",t,r*.22,s+.31,.46,.32,.09,.1,0,r*.3,-r*n*1.3,1]]:[]]),Lp=(i=1.2,e=.43,t=.34,n="#7a1230")=>[["m",n,0,i+.03,e,t,.32,.12,.12,0,0,1],["r","#fff",0,i+.02,e+.02,t*.86,.07,.08,.12,0,0,1],["q","#ff6b8a",0,i-.09,e+.012,t*.5,.08,.07,0,0,0,1]],mc=(i="#ff7f8f",e=1.3)=>[-1,1].map(t=>["q",i,t*.36,e,.345,.17,.11,.08,0,t*.7,0,1]),Dp=(i,e)=>[["c",e.jambe||Zn(i,.72),0,-.1,0,.3,.32,.3],["r",e.bottes||"#fff",0,-.25,.07,.38,.26,.54],["r",e.semelle||"#2b2540",0,-.36,.07,.4,.08,.57,0,0,0,1]],Np=(i,e,t)=>[["s",e.manche||i,0,-.1,.04,.34,.42,.34],["c",e.poignet||pi(i,.6),t*.02,-.24,.1,.3,.1,.3,.35],["s",e.main||e.peau,t*.03,-.36,.15,.35,.33,.35],["s",e.main||e.peau,-t*.1,-.3,.27,.13,.16,.13,0,0,0,1]],vs=(i,e)=>({body:{p:[0,0,0],g:[["r",e.torse||i,0,.7,0,.88,.78,.7],...e.tenue||[],...e.ceinture===null?[]:[["r",e.ceinture||"#2b2540",0,.43,0,.87,.13,.7],["r",xt,0,.43,.35,.2,.15,.06,0,0,0,1]],["s",e.peau,0,1.46,.02,1.06,.98,.96],...e.yeux||kp(e.iris||"#4a2a14",e.paup||Zn(e.peau,.9),e.sourcil,e.air),...e.plus]},armL:{p:[-.52,.94,.05],g:Np(i,e,-1)},armR:{p:[.52,.94,.05],g:Np(i,e,1)},legL:{p:[-.21,.4,0],g:Dp(i,e)},legR:{p:[.21,.4,0],g:Dp(i,e)}}),Ch=i=>[["s",i,-.53,1.44,0,.16,.24,.2],["s",i,.53,1.44,0,.16,.24,.2]],Ph=(i,e,t,n,s)=>[0,1,2,3,4].map(r=>["p",i,e+Math.sin(r*1.257)*s*.3,t+Math.cos(r*1.257)*s*.3,n,s*.42,s*.62,s*.22,0,0,-r*1.257,1]),_s=[["Requin",i=>vs(i,{peau:gn[0],iris:"#1f7ad0",sourcil:"#6b3d1f",ceinture:null,main:i,poignet:"#fff",tenue:[["s","#fff",0,.66,.17,.6,.66,.44,0,0,0,1]],plus:[["h",i,0,1.5,-.06,1.24,1.22,1.16],["s",i,0,1.34,-.2,1.2,1.04,.92],["s",i,0,2,.3,.86,.4,.78,.18],["q","#fff",-.33,2.08,.5,.15,.17,.1,0,0,0,1],["q","#fff",.33,2.08,.5,.15,.17,.1,0,0,0,1],["q","#140c24",-.33,2.08,.55,.08,.1,.06,0,0,0,1],["q","#140c24",.33,2.08,.55,.08,.1,.06,0,0,0,1],...[-2,-1,0,1,2].map(e=>["p","#fff",e*.155,1.83+Math.abs(e)*-.012,.6-Math.abs(e)*.05,.15,.19,.07,3.14,0,0,1]),["p",Zn(i,.85),0,2.36,-.22,.18,.74,.7,-.4],["p",Zn(i,.85),0,.72,-.6,.16,.9,.5,-1.2],...[-1,1].flatMap(e=>[0,1].map(t=>["b",Zn(i,.7),e*.575,1.36-t*.02,.04-t*.13,.04,.24,.045,0,0,0,1])),...Lp(1.19),...mc()]})],["Cocotte",i=>vs(i,{peau:i,iris:"#e07a00",paup:Zn(i,.8),sourcil:Zn(i,.55),main:pi(i,.7),poignet:pi(i,.35),bottes:"#ff9b2f",jambe:"#ff9b2f",ceinture:null,tenue:[["s",pi(i,.75),0,.68,.16,.66,.68,.46,0,0,0,1],...[-1,0,1].map(e=>["s",pi(i,.4),e*.17,.92-Math.abs(e)*.03,.33,.22,.2,.12]),...[-1,0,1].map(e=>["s",e?i:pi(i,.4),e*.2,.82,-.46,.22,.66,.26,-.75,0,-e*.4])],plus:[["k","#ffb12f",0,1.35,.6,.34,.38,.22,1.45],["k","#e88a10",0,1.24,.53,.24,.26,.14,1.75],["s","#ff3048",0,2,.2,.2,.36,.28],["s","#ff3048",0,2.1,-.03,.22,.5,.32],["s","#ff3048",0,2,-.28,.2,.4,.28],["s","#ff3048",-.09,1.08,.5,.15,.26,.12],["s","#ff3048",.09,1.08,.5,.15,.26,.12],...mc("#ff9aa8")]})],["Licorne",i=>vs(i,{peau:"#fff4fb",iris:"#8a4bff",paup:"#f3b8dc",main:"#fff4fb",poignet:xt,bottes:xt,ceinture:null,tenue:[...Ph(xt,0,.72,.36,.34)],plus:[["k",xt,0,2.24,.24,.22,.74,.22,.28],...[0,1,2].map(e=>["c","#fff1b0",0,2.02+e*.16,.18+e*.046,.2-e*.045,.035,.2-e*.045,.28,0,0,1]),["s","#ffd0e6",0,1.23,.36,.64,.44,.4],["q","#c0608c",-.12,1.3,.55,.08,.06,.05,0,0,0,1],["q","#c0608c",.12,1.3,.55,.08,.06,.05,0,0,0,1],["m","#a02a5a",0,1.18,.53,.2,.16,.06,0,0,0,1],["s",i,-.1,2,.04,.5,.34,.5],["s",pi(i,.45),.12,1.94,-.2,.56,.42,.5],["s",i,0,1.72,-.46,.54,.5,.42],["s",pi(i,.45),0,1.36,-.52,.5,.5,.4],["s",i,0,1,-.48,.42,.46,.34],...[-1,1].flatMap(e=>[["k","#fff4fb",e*.4,1.98,.02,.24,.42,.16,0,0,-e*.4],["k","#ffb3d6",e*.395,1.95,.075,.13,.26,.08,0,0,-e*.4,1]]),...mc("#ff9ac6",1.33)]})],["Viking",i=>vs(i,{peau:gn[3],iris:"#2a8f6a",sourcil:"#c9601a",air:.3,bottes:"#7a4b2a",main:"#8a5a34",poignet:"#f3e6cf",tenue:[["s","#f3e6cf",-.26,1,.04,.5,.26,.7],["s","#f3e6cf",.26,1,.04,.5,.26,.7],["b","#7a4b2a",0,.7,.345,.1,.5,.04,0,0,.7,1]],plus:[...Ch(gn[3]),["h",i,0,1.66,-.02,1.16,.96,1.1],["c",xt,0,1.69,-.02,1.19,.13,1.13],["r",xt,0,1.93,.2,.13,.56,.62,-.35],["s",xt,-.42,1.69,.41,.1,.1,.1,0,0,0,1],["s",xt,.42,1.69,.41,.1,.1,.1,0,0,0,1],...[-1,1].flatMap(e=>[["c",xt,e*.58,1.9,0,.3,.12,.3,0,0,-e*1.1],["s","#fff3dc",e*.7,1.96,0,.3,.26,.26],["k","#fff3dc",e*.82,2.2,0,.24,.58,.24,0,0,-e*.12]]),["s","#ef7f22",0,1.06,.27,.84,.5,.5],["s","#ff9a3d",-.17,1.27,.5,.38,.17,.17,0,0,.3],["s","#ff9a3d",.17,1.27,.5,.38,.17,.17,0,0,-.3],["s",gn[3],0,1.37,.52,.2,.18,.18],...[-1,1].flatMap(e=>[["k","#ef7f22",e*.16,.8,.42,.2,.42,.2,3.14],["c",xt,e*.16,.82,.42,.17,.07,.17,0,0,0,1]])]})],["Cow-boy",i=>vs(i,{peau:gn[1],iris:"#3a7a2a",sourcil:"#3a2010",air:.28,bottes:"#8a5228",main:"#e8c9a0",poignet:"#8a5228",tenue:[["r","#8a5228",-.32,.72,.03,.3,.68,.72],["r","#8a5228",.32,.72,.03,.3,.68,.72],...Ph(xt,.3,.8,.4,.22)],plus:[...Ch(gn[1]),["s",Zn(i,.92),0,1.84,.02,1.78,.16,1.56],["s",i,-.76,1.93,0,.36,.2,1.1,0,0,-.5],["s",i,.76,1.93,0,.36,.2,1.1,0,0,.5],["r",i,0,2.14,0,.86,.64,.78],["c","#4a2a14",0,1.95,0,.93,.13,.85],["r",xt,0,1.95,.42,.16,.13,.06,0,0,0,1],["s",gn[1],0,1.38,.52,.2,.17,.18],["s","#3a2010",-.14,1.26,.49,.3,.12,.13,0,0,.35],["s","#3a2010",.14,1.26,.49,.3,.12,.13,0,0,-.35],["m","#7a1230",0,1.18,.45,.2,.14,.08,.1,0,0,1],["s",pi(i,.3),0,1,.06,.84,.22,.76],["p",pi(i,.3),0,.84,.4,.5,.34,.16,3.14]]})],["Disco",i=>vs(i,{peau:gn[2],bottes:"#fff",semelle:xt,main:gn[2],poignet:xt,tenue:[["p",gn[2],0,.86,.33,.4,.5,.1,3.14,0,0,1],["p","#fff",-.2,.96,.36,.3,.34,.08,3.14,0,.4,1],["p","#fff",.2,.96,.36,.3,.34,.08,3.14,0,-.4,1],["q",xt,0,.76,.4,.16,.16,.06]],yeux:[["r","#fff",0,1.55,.47,.26,.09,.08],...[-1,1].flatMap(e=>[["c","#fff",e*.24,1.53,.46,.46,.1,.44,1.57,0,-e*.1],["c","#ff4fae",e*.24,1.53,.49,.35,.1,.33,1.57,0,0,1],["q","#ffd0ea",e*.24-.07,1.6,.54,.13,.07,.03,0,0,.6,1]])],plus:[["s",i,0,2.02,-.14,1.36,1,1.2],...[-1,1].flatMap(e=>[["s",i,e*.56,1.8,-.12,.72,.8,.86],["s",i,e*.34,2.22,-.02,.7,.56,.8],["s",Zn(i,.88),e*.6,1.42,-.2,.46,.5,.6]]),["s",pi(i,.2),0,2.26,.14,.74,.46,.66],["r",xt,0,1.8,.44,.84,.1,.16],...Ph("#fff",0,1.82,.54,.24),["s",gn[2],0,1.37,.5,.19,.16,.16],...Lp(1.19,.42,.38)]})],["Pirate",i=>vs(i,{peau:gn[0],bottes:"#3a2a20",main:gn[0],poignet:xt,tenue:[["r","#fff",0,.74,.16,.34,.66,.42],["r",xt,-.21,.74,.345,.05,.5,.05,0,0,0,1],["r",xt,.21,.74,.345,.05,.5,.05,0,0,0,1],["s","#fff",0,1,.3,.3,.16,.2]],yeux:[...kp("#2f8dc0",Zn(gn[0],.9),"#3a2010",.2).slice(6),["s","#1b1330",-.21,1.5,.44,.4,.42,.2,0,0,0,1],["b","#1b1330",0,1.66,.41,1.02,.06,.22,0,0,-.24,1]],plus:[...Ch(gn[0]),["h",i,0,1.72,-.02,1.12,.8,1.06],["s",i,0,1.92,.4,1.36,.52,.26,-.2],["s",Zn(i,.85),-.46,1.92,-.1,.3,.5,1,0,0,.3],["s",Zn(i,.85),.46,1.92,-.1,.3,.5,1,0,0,-.3],["r",xt,0,1.74,.5,1.1,.06,.1,0,0,0,1],["q","#fff",0,2,.53,.26,.24,.1],["r","#fff",0,1.89,.54,.15,.1,.08,0,0,0,1],["q","#1b1330",-.055,2,.585,.07,.08,.03,0,0,0,1],["q","#1b1330",.055,2,.585,.07,.08,.03,0,0,0,1],["s",gn[0],0,1.37,.52,.2,.17,.18],["s","#3a2010",-.13,1.26,.48,.28,.1,.12,0,0,-.25],["s","#3a2010",.13,1.26,.48,.28,.1,.12,0,0,.25],["k","#3a2010",0,.98,.4,.24,.34,.2,3.14],["m","#7a1230",0,1.2,.455,.26,.2,.08,.1,0,0,1],["o",xt,.57,1.24,.04,.24,.24,.2,0,1.2],...mc()]})],["Robot",i=>{let e=vs(i,{peau:"#e6edf8",main:"#e6edf8",poignet:i,manche:"#a4aec4",bottes:i,jambe:"#6a7590",ceinture:"#a4aec4",tenue:[["r","#1b1330",0,.78,.34,.5,.3,.06,0,0,0,1],["q","#ff4b6b",-.15,.78,.38,.1,.1,.05,0,0,0,1],["q","#ffe27a",0,.78,.38,.1,.1,.05,0,0,0,1],["q","#6dffd0",.15,.78,.38,.1,.1,.05,0,0,0,1]],yeux:[],plus:[["r","#1b1330",0,1.5,.4,.9,.62,.26,0,0,0,1],...[-1,1].flatMap(t=>[["q","#6dffd0",t*.2,1.57,.53,.2,.28,.06,0,0,0,1],["q","#fff",t*.2+.04,1.64,.56,.07,.08,.03,0,0,0,1],["c",i,t*.58,1.48,0,.46,.16,.46,0,0,1.57],["c","#e6edf8",t*.67,1.48,0,.24,.06,.24,0,0,1.57]]),["m","#6dffd0",0,1.36,.53,.3,.17,.05,0,0,0,1],["r",i,0,1.93,0,.7,.16,.66],["c","#6a7590",0,2.12,0,.1,.36,.1],["s","#ff4b6b",0,2.36,0,.28],["q","#fff",-.05,2.42,.1,.08,.08,.05,0,0,0,1]]});return e.body.g=e.body.g.map(t=>t[0]==="s"&&t[1]==="#e6edf8"&&t[5]>1?["r","#e6edf8",0,1.46,.02,1.1,.96,.92]:t),e}]],Fr="#7b4a2c",xc="#2a2636",Up=i=>[["s",xc,0,-.12,.04,.44,.54,.44],["c","#fff",i*.02,-.32,.12,.34,.09,.34,.35],["s",Fr,i*.03,-.46,.17,.4,.38,.4],["s",Fr,-i*.12,-.39,.31,.15,.18,.15,0,0,0,1]],Op=i=>({body:{p:[0,0,0],g:[["r",xc,0,.78,0,1.24,.92,.82],["p","#fff",0,.9,.4,.52,.62,.1,3.14,0,0,1],["p","#e3269a",0,.8,.46,.15,.52,.06,0,0,0,1],["q","#e3269a",0,1.08,.45,.15,.12,.1,0,0,0,1],["b","#4a4460",-.2,.92,.43,.1,.5,.05,0,0,-.38,1],["b","#4a4460",.2,.92,.43,.1,.5,.05,0,0,.38,1],["r","#5fe0ff",.4,.92,.42,.24,.15,.05,0,0,0,1],["r","#fff",.4,.92,.445,.16,.04,.03,0,0,0,1],["r","#15121e",0,.42,0,1.12,.13,.76],["r",xt,0,.42,.39,.22,.15,.06,0,0,0,1],["c",Fr,0,1.18,0,.5,.24,.46],["s",Fr,0,1.62,.02,1.02,1.08,.98],["s",Fr,-.52,1.58,0,.17,.27,.2],["s",Fr,.52,1.58,0,.17,.27,.2],["q","#c08a64",-.17,2.04,.24,.26,.12,.12,-.75,0,.35,1],...[-1,1].flatMap(e=>[["r","#0d0b14",e*.225,1.68,.46,.42,.3,.13,0,e*.18,-e*.05],["q","#6d7fa8",e*.225-.08,1.75,.53,.13,.05,.03,0,0,.5,1],["b","#0d0b14",e*.49,1.71,.22,.05,.06,.5,0,e*.08,0,1],["r","#24120a",e*.23,1.9,.43,.31,.08,.1,0,e*.3,e*.14,1]]),["r","#0d0b14",0,1.72,.51,.16,.06,.07,0,0,0,1],["s","#6a3e24",0,1.5,.52,.25,.2,.2],...i?[["m","#5a0f22",0,1.39,.42,.56,.52,.16,.15,0,0,1],["r","#fff",0,1.345,.455,.46,.085,.09,.1,0,0,1],["q","#ff6b8a",0,1.2,.43,.26,.1,.08,0,0,0,1]]:[["m","#5a0f22",0,1.4,.43,.56,.36,.14,.15,0,0,1],["m","#fff",0,1.385,.455,.48,.25,.12,.15,0,0,1]],["q","#8f5434",-.33,1.42,.34,.16,.14,.1,0,0,0,1],["q","#8f5434",.33,1.42,.34,.16,.14,.1,0,0,0,1],["s","#e6edf8",-.6,1.56,.06,.1],...[0,1,2,3,4].map(e=>["q","#e6edf8",-.6+e%2*.05,1.46-e*.08,.02-e*.03,.06,.07,.06,0,0,0,1])]},armL:{p:[-.7,1.02,.05],g:Up(-1)},armR:{p:[.7,1.02,.05],g:[...Up(1),["c","#3a3550",.03,-.42,.4,.13,.5,.13,1.3],["s",xt,.03,-.33,.68,.3]]},legL:{p:[-.25,.42,0],g:[["c",xc,0,-.1,0,.36,.34,.36],["r","#0d0b14",0,-.29,.09,.42,.26,.58]]},legR:{p:[.25,.42,0],g:[["c",xc,0,-.1,0,.36,.34,.36],["r","#0d0b14",0,-.29,.09,.42,.26,.58]]}}),Fp=new Map,Ln="#fbf6e6",Bp=i=>[["c",Ln,i*.05,-.17,.02,.11,.34,.11,0,0,i*.2],["s",Ln,0,0,0,.19],["s",Ln,i*.09,-.37,.04,.24,.2,.22],...[-1,0,1].map(e=>["s",Ln,i*.1+e*.075,-.47,.06,.075,.16,.08])],zp=()=>[["c",Ln,0,-.14,0,.12,.3,.12],["s",Ln,-.04,0,0,.15],["s",Ln,0,-.31,.08,.26,.17,.4]],k_=i=>({body:{p:[0,0,0],g:[["c",Ln,0,.7,-.02,.13,.62,.13],...[[.92,.74],[.76,.7],[.6,.58]].map(([e,t])=>["o",Ln,0,e,.03,t,t*.8,.62,Or]),["s",Ln,0,.42,0,.56,.2,.34],["s",Ln,-.18,.46,0,.26,.24,.26],["s",Ln,.18,.46,0,.26,.24,.26],["s",Ln,0,1.56,0,1.06,.94,.96],["r",Ln,0,1.16,.12,.6,.36,.62],...[-1,1].flatMap(e=>[["q","#1b1330",e*.22,1.52,.41,.34,.38,.18,0,e*.2,0,1],["q","#8ff0ff",e*.21,1.5,.5,.1,.12,.04,0,0,0,1]]),["p","#1b1330",0,1.32,.47,.13,.14,.07,0,0,0,1],["b","#1b1330",0,1.13,.425,.42,.035,.03,0,0,0,1],...[-2,-1,0,1,2].map(e=>["b","#1b1330",e*.09,1.13,.425-Math.abs(e)*.008,.025,.14,.03,0,0,0,1]),["o",i,0,1.01,.02,.66,.56,1.1,Or],["r",i,.2,.8,.33,.2,.42,.1,0,0,.15]]},armL:{p:[-.5,.94,.05],g:Bp(-1)},armR:{p:[.52,.94,.05],g:Bp(1)},legL:{p:[-.19,.4,0],g:zp()},legR:{p:[.19,.4,0],g:zp()}});function Br(i,e){let t=i+"|"+e,n=Fp.get(t);if(n)return n;let s=i==="kader"?Op(0):i==="kaderO"?Op(1):i==="os"?k_(e):_s[i][1](e);n={};for(let r in s)n[r]={geo:Lt(s[r].g,.045),p:s[r].p};return Fp.set(t,n),n}var gc=i=>[["b",i,0,.4,0,.8,.78,.8],...[-1,1].flatMap(e=>[["b","#fff",e*.33,.4,0,.1,.82,.84,0,0,0,1],["b","#fff",0,.4+e*.33,0,.84,.1,.84,0,0,0,1]])],Ih={bouteille:()=>[["c","#1f8a4c",0,0,0,.26,.46,.26,Or],["c","#fff",0,0,.02,.28,.2,.28,Or,0,0,1],["c","#1f8a4c",0,0,.34,.13,.26,.13,Or],["c","#ffcb2e",0,0,.43,.16,.14,.16,Or]],coupe:()=>[["t","#ffd34d",0,.07,0,.36,.2,.36,Math.PI],["c","#fff",0,.18,0,.37,.05,.37],["c","#fff",0,-.09,0,.07,.16,.07],["c","#fff",0,-.18,0,.24,.05,.24]],bouchon:()=>[["c","#d99a55",0,0,0,.17,.2,.17],["h","#c07f3c",0,.1,0,.26,.2,.26]],tarte:()=>[["t","#e0a050",0,0,0,.682,.176,.682,3.14],["s","#fff",0,.13,0,.594,.264,.594],["s","#fff",.05,.24,0,.33,.22,.33],["s","#ff3b4e",0,.37,0,.165]],creme:()=>[["s","#fff",0,1.5,.4,.92,.74,.36,0,0,0,1],["s","#fff",-.36,1.76,.34,.36,.3,.3,0,0,0,1],["s","#fff",.4,1.3,.36,.4,.36,.3,0,0,0,1],["s","#fff7e0",.1,1.16,.46,.3,.4,.22,0,0,0,1],["s","#ff3b4e",.1,1.6,.6,.15,.15,.15,0,0,0,1],["q","#1b1330",-.2,1.56,.57,.1,.12,.06,0,0,0,1],["q","#1b1330",.26,1.6,.55,.1,.12,.06,0,0,0,1]],coffreBas:()=>[["b","#b5702f",0,.36,0,1.25,.7,.86],["b",xt,-.5,.36,0,.14,.74,.9],["b",xt,.5,.36,0,.14,.74,.9],["b",xt,0,.58,.44,.26,.3,.1],["b","#2a1a10",0,.72,0,1.05,.03,.7,0,0,0,1]],coffreHaut:()=>[["c","#c98040",0,0,.43,.86,1.25,.56,0,0,1.57],["c",xt,-.5,0,.43,.92,.14,.62,0,0,1.57],["c",xt,.5,0,.43,.92,.14,.62,0,0,1.57]],bombe:()=>[["s","#2b2540",0,.4,0,.7],["c","#4a4266",0,.76,0,.22,.14,.22],["c","#d8b070",.06,.9,0,.06,.3,.06,0,0,-.4],["i","#ff8a1f",.14,1.06,0,.24],["q","#fff",-.14,.5,.3,.12,.14,.08,0,0,0,1],["q","#fff",.14,.5,.3,.12,.14,.08,0,0,0,1]],blaster:()=>[["r","#ff8a1f",0,.02,.16,.2,.24,.62],["c","#fff",0,.04,.52,.15,.16,.15,1.57],["r","#5fe0ff",0,.2,.1,.15,.2,.3],["r","#2b2540",0,-.17,-.04,.15,.3,.17,.25]],bandeau:()=>[["c","#e3269a",0,1.53,.01,1.13,.3,1.05],["r","#ff8ac8",0,1.53,.5,.5,.12,.08,0,0,0,1],["p","#e3269a",-.2,1.42,-.62,.2,.5,.1,0,0,-.5],["p","#e3269a",.16,1.38,-.62,.2,.56,.1,0,0,.35]],lunettes:()=>[-1,1].flatMap(i=>[["r","#0d0b14",i*.24,1.53,.53,.44,.32,.13,0,i*.16,-i*.05],["q","#8fa3d8",i*.24-.08,1.6,.605,.13,.05,.03,0,0,.5,1]]).concat([["r","#0d0b14",0,1.57,.58,.16,.06,.07,0,0,0,1]]),caisse0:()=>[...gc("#2fc95a"),["b","#fff",0,.9,0,.5,.14,.17],["b","#fff",0,.9,0,.17,.15,.5]],caisse1:()=>[...gc("#ffb21f"),...[-1,0,1].map(i=>["c","#fff",i*.2,.96,0,.13,.26,.13]),...[-1,0,1].map(i=>["k","#ff3b4e",i*.2,1.16,0,.14,.18,.14])],caisse2:()=>[...gc("#2f8dff"),["p","#ffe27a",-.1,.94,.06,.28,.5,.14,0,0,.5],["p","#ffe27a",.1,.94,-.06,.28,.5,.14,3.14,0,.5]],caisse3:()=>[...gc("#a94bff"),["h","#8ff0ff",0,.84,0,.56,.56,.56],["s","#fff",-.1,1.06,.1,.12,.08,.12,0,0,0,1]],noeud:()=>[["s","#fff",0,0,0,.3],["k","#ff3b4e",0,-.34,0,.34,.5,.06,3.14]]};var vc="Tourn\xE9e G\xE9n\xE9rale !";var Lh="L'Alog\xE8ne",Hp={bienvenue:["BONSOIR et bienvenue \xE0 L'Alog\xE8ne ! Moi c'est Kader, \xE0 la porte, au micro, et dans vos c\u0153urs !","Ce soir, tout le monde est sur la liste ! M\xEAme {a}. J'ai v\xE9rifi\xE9 deux fois !","Entrez, entrez ! {a}, essuie tes pieds. {b}, essuie ton sourire, \xE7a va se corser !","D'habitude je garde la porte. Ce soir je garde les SCORES. Et je suis incorruptible !","L'Alog\xE8ne est ouvert, la lumi\xE8re est belle, et vous \xEAtes pr\xEAts \xE0 perdre. PARFAIT !"],roue:["La roue tourne ! \xC0 L'Alog\xE8ne, m\xEAme le hasard passe par moi !","Tourne, ma belle, tourne ! Je parle \xE0 la roue, {a}, calme-toi.","Accroche-toi \xE0 ton verre, {a}, \xE7a tourne !","Allez la roue, fais-moi r\xEAver ! Fais boire {a} !","J'ai fouill\xE9 la roue \xE0 l'entr\xE9e : elle n'est pas truqu\xE9e. Enfin, presque !","Qui va souffrir ? Moi je parie sur {a}. Un videur, \xE7a sent ces choses !","Suspense insoutenable ! Enfin, surtout pour {a}.","La roue d\xE9cide, moi je souris. Chacun son m\xE9tier !","{a}, arr\xEAte de souffler sur la roue, je te vois !"],tartes:["{a}, prends les tartes, vise les copains, et ne r\xE9fl\xE9chis pas trop. \xC7a, tu sais faire !","Distribution de cr\xE8me par {a} ! C'est moi qui r\xE9gale, c'est {a} qui nettoie !","TARTES \xC0 VOLONT\xC9 ! {a} contre tout le monde. \xC7a va coller, mes ch\xE9ris !"],coffre:["{a} cache une bombe et ment comme un arracheur de dents. Ne croyez RIEN !","Trois coffres, une bombe, et {a} avec un sourire suspect. J'ADORE !","Le bluff, {a}, c'est comme une fausse carte VIP : il faut juste avoir l'air s\xFBr de soi !"],degaine:["Tapez quand je dis \xC0 BOIRE, et seulement l\xE0 ! Je vous connais, je vais vous pi\xE9ger !","R\xE9flexes de chat ou r\xE9flexes de canap\xE9 ? On va le savoir tout de suite !","Le doigt au-dessus de l'\xE9cran, {a} ! Non, pas dans le nez. L'\xC9CRAN !"],vote:["L'heure des r\xE8glements de comptes ! Votez, d\xE9noncez, reniez vos amis !","Balance ton pote ! C'est anonyme, donc soyez M\xC9CHANTS !","Vous vous aimez bien ? Parfait. Dans trente secondes, c'est fini !"],babyfoot:["BABYFOOT ! {a} et {b} d'un c\xF4t\xE9, et les ROULETTES sont interdites ! Je vous surveille !","Le premier \xE0 trois buts gagne. Et celui qui secoue la table, je le SORS !","Un au but, un \xE0 l'attaque ! {a}, {b}, si \xE7a rentre, c'est toujours la faute de l'autre !"],but:["BUUUUT de {a} ! M\xEAme la machine \xE0 gla\xE7ons applaudit !","{a} MARQUE ! Le gardien cherche encore la balle !","Oh la praline de {a} ! \xC7a m\xE9rite une statue devant le vestiaire !","BUT ! {a} a le poignet en OR !","Et c'est DEDANS ! {a}, tu me signeras un sous-bock !"],csc:["Contre son camp, {a} ! Ton \xE9quipe te remercie !","BUT de {a}\u2026 dans son propre but ! Quelle g\xE9n\xE9rosit\xE9 !","{a} a marqu\xE9 ! Du mauvais c\xF4t\xE9, mais {a} a marqu\xE9 !"],bouchons:["Un cerveau et un tireur par \xE9quipe ! {a}, {b}, d\xE9cidez vite lequel des deux a un cerveau !","CALCUL MENTAL et champagne ! Le premier qui trouve prend le bouchon !","Les maths, c'est ce qui vous s\xE9pare du dernier m\xE9tro. Et de la pyramide !"],calcul:["{a}, m\xEAme la caisse enregistreuse a touss\xE9 !","FAUX ! {a}, c'est toi qui fais l'addition ce soir ? On est mal !","Rat\xE9, {a} ! Trois secondes au coin, avec une calculatrice !","{a} compte comme apr\xE8s minuit !"],vent:["Qui a ouvert la porte ?! Attention, COURANT D'AIR !","\xC7a souffle ! Tenez vos perruques et corrigez le tir !","J'ai mis la clim \xE0 fond. Oui, EXPR\xC8S !"],cascade:["{a} fait tomber la MOITI\xC9 du service ! J'adore ce bruit !","Quelle CASCADE ! {a}, tu fais aussi les mariages ?","CLING CLANG BADABOUM ! Sign\xE9 {a} !"],pyramide:["PLUS UNE COUPE DEBOUT ! {a} a tout ras\xE9 !","{a} termine le m\xE9nage ! Enfin, fa\xE7on de parler\u2026","La pyramide n'est plus ! Merci {a}, c'\xE9tait les verres de ma belle-m\xE8re !"],corde:["\xC0 vos pouces ! {a} et {b} d'un c\xF4t\xE9, les victimes de l'autre. Ou l'inverse !","Tir \xE0 la corde ! Martelez l'\xE9cran comme s'il vous devait de l'argent !","On tire, on transpire, on \xE9vite de casser le t\xE9l\xE9phone. MARTELEZ !"],telepathie:["Une seule pens\xE9e pour deux cerveaux. Pour certains, \xE7a fera une moyenne !","On se connecte \xE0 son \xE9quipier, et on r\xE9pond PAREIL. Sans parler, {a}, je te vois !","T\xE9l\xE9pathie ! {a} et {b}, montrez-nous ce joli vide en commun !"],aveugle:["On coupe l'halog\xE8ne ! {a} n'y voit plus rien, et les autres retiennent leur souffle !","{a}, mets le bandeau et tends les bras ! Non, \xE7a c'est la lampe !","Plus de lumi\xE8re \xE0 L'Alog\xE8ne ! {a} cherche, les autres se font tout petits !"],pistolets:["On vide ses poches\u2026 et on REMPLIT ses pistolets ! Un seul debout \xE0 la fin !","Pistolets \xE0 mousse, caisses surprises, et z\xE9ro amiti\xE9 ! C'est parti !","Tout le monde contre tout le monde ! Je n'ai fouill\xE9 personne \xE0 l'entr\xE9e, expr\xE8s !"],pinte:["\xC0 vos pompes ! Je veux des pintes PARFAITES, comme si c'\xE9tait pour moi !","Une pinte, un trait, z\xE9ro excuse ! Et on ne l\xE8che pas le comptoir !","Atelier barman ! {a}, montre-leur que tu as rat\xE9 ta vocation !"],deborde:["{a} inonde le comptoir ! Une serpilli\xE8re, vite !","\xC7A D\xC9BORDE chez {a} ! La maison ne rembourse pas !","{a} a confondu la pinte et la piscine !","STOP, {a} ! Trop tard\u2026 Le carrelage a d\xE9j\xE0 bu !"],coupe:["PLANCHE AP\xC9RO ! On coupe droit, on coupe juste, et on garde ses doigts !","\xC0 vos couteaux ! {a}, ne mange pas la planche, on en a besoin !","Au pourcentage pr\xE8s ! Et non, \xAB \xE0 peu pr\xE8s la moiti\xE9 \xBB n'est pas une r\xE9ponse !"],tranche:["AU POURCENT PR\xC8S ! {a} a un compas dans l'\u0153il !","{a} coupe comme un horloger suisse ! Magnifique !","Quelle tranche, {a} ! Je te confie le saucisson du patron !"],boucher:["{a}, c'est une d\xE9coupe ou un accident ?","{a} a coup\xE9 les yeux ferm\xE9s, je ne vois que \xE7a !","La planche ap\xE9ro porte plainte contre {a} !"],soleil:["1, 2, 3, BARMAN ! {a} tourne le dos, et les verres se rapprochent des bouches !","On boit en douce ! {a}, surveille tes arri\xE8res, \xE7a glougloute !","Le jeu du comptoir ! {a} garde le bar, les trois autres font semblant d'\xEAtre sages !"],chope:["{b} chope {a} la bouche dans la mousse !","PRIS ! {a}, repose ce verre, tout le monde t'a vu !","{a} a bu une gorg\xE9e de trop ! Dehors !"],vide:["{a} a fini sa pinte dans le dos de {b} ! Quel talent !","Cul sec clandestin pour {a} ! {b} n'a rien vu !"],differences:["Les 7 diff\xE9rences ! Ouvrez les yeux, enfin ce qu'il en reste !","Deux affiches, sept erreurs ! L'imprimeur avait bu, lui aussi !","Cherchez bien ! {a}, non, tu ne vois pas double, c'est normal !"],chrono:["Le chrono INVISIBLE ! Comptez dans vos t\xEAtes, si elles comptent encore !","Je lance le chrono et je ne vous montre rien ! {a}, interdit de compter \xE0 voix haute !","Le temps file, et vous ne le voyez pas ! Comme tous les soirs, en somme !"],pilepoil:["{a} a aval\xE9 une horloge ! Pile dessus !","PILE POIL ! {a}, tu es engag\xE9 pour sonner minuit !","Au dixi\xE8me pr\xE8s, {a} ! M\xEAme ma montre est jalouse !"],horloge:["{a}, tu vis sur quel fuseau horaire ?","Avec {a}, minuit serait d\xE9j\xE0 pass\xE9 ! Ou jamais arriv\xE9 !","{a}, ton horloge interne r\xE9clame une r\xE9vision !"],sept:["SEPT SUR SEPT ! Vous avez des yeux de lynx !","Tout est trouv\xE9 ! Je peux renvoyer l'imprimeur !"],parfaite:["PINTE PARFAITE ! {a}, tu commences lundi !","Pile sur le trait, {a} ! J'ai la larme \xE0 l'\u0153il derri\xE8re mes lunettes !","{a} verse comme un robinet suisse ! Magnifique !"],sumo:["Le comptoir est \xE0 VOUS ! Pousse, charge, et regarde o\xF9 tu mets les pieds !","Sumo de comptoir ! La table r\xE9tr\xE9cit, votre dignit\xE9 aussi !","On monte sur la table ! D'habitude je l'interdis, profitez !"],videur:["{a}, ce soir tu prends MA place ! Personne n'entre, compris ?","Le plus beau m\xE9tier du monde ! {a} aux portes, les resquilleurs en face !","{a} garde l'entr\xE9e. Je regarde, je note, et je souris !"],refoule:["Pas ce soir, {a} ! {b} a l'\u0153il !","{a}, retour au trottoir ! La file, c'est derri\xE8re !","{b} bloque {a} ! J'ai la larme \xE0 l'\u0153il, quel talent !","{a}, avec ces baskets ? {b} dit non !","{b} dit \xAB c'est complet \xBB, {a} ! Il reste pourtant trois cents places !","{a} conna\xEEt le patron ? {b} s'en fiche, et le patron aussi !","{a}, ton nom n'est pas sur la liste. {b} vient de l'effacer !"],entre:["{a} est \xE0 l'int\xE9rieur ! Mais par o\xF9 ?!","Et {a} se faufile comme un courant d'air !","{a} passe les portes ! Le videur regardait ses chaussures !","{a} entre sans payer ! Je garde son manteau en otage !"],chute:["{b} \xE9jecte {a} ! Essuie la table en partant !","{a} vole ! {b}, tu ramasses !","Plouf, {a} ! {b} fait le m\xE9nage !"],seulchute:["{a} tombe sans l'aide de personne ! Du grand art !","{a} quitte la table par ses propres moyens !","Personne n'a touch\xE9 {a} ! M\xEAme la table s'excuse !"],attrape:["{b} attrape {a} ! Dans le noir, et du premier coup !","TOUCH\xC9 ! {a}, il fallait respirer moins fort !","{a}, la cachette \xE9tait pourtant excellente. Enfin, non !"],atchoum:["ATCHOUM g\xE9n\xE9ral ! {a}, l\xE0, tu n'as plus d'excuse !","Tout le monde \xE9ternue en ch\u0153ur ! On dirait une chorale enrhum\xE9e !","ATCHOUM ! Qui a mis du poivre dans la clim ? Pas moi !","\xC0 vos souhaits, tous ! {a}, \xE0 toi de jouer, \xE0 l'oreille !","Quelle discr\xE9tion, les cach\xE9s ! On vous entend depuis le parking !"],ko:["{b} sort {a} ! Direction le vestiaire !","{a} au tapis ! {b} n'a m\xEAme pas clign\xE9 des yeux !","Et PAF, {a} ! {b}, range \xE7a, on t'a vu !"],brule:["{a} tra\xEEne hors de la zone ! La r\xE8gle \xE9tait pourtant \xE9crite en ROUGE !","{a}, la piste est FERM\xC9E ! Tu veux un panneau plus grand ?","{a} prend la zone pour une suggestion !"],bonus:["{a} ouvre une caisse ! C'est No\xEBl \xE0 L'Alog\xE8ne !","Oh, {a} se sert ! Fais comme chez toi !","{a} d\xE9balle le colis ! C'\xE9tait pour le voisin, mais bon !","Une caisse pour {a} ! Promis, je n'ai pas regard\xE9 dedans !"],zone:["On ferme la piste ! Tout le monde AU MILIEU !","La zone r\xE9tr\xE9cit ! Serrez-vous, faites comme au comptoir !"],seul:["{a} contre le reste du monde ! Personne ne viendra t'aider !","{a}, te voil\xE0 en solo ! Comme moi \xE0 la porte un lundi soir !","La roue a parl\xE9 : {a}, tu joues sans filet !"],touche:["SPLATCH ! {a}, le dessert est offert par la maison !","Oh la belle tarte ! {a}, \xE7a te va \xE0 ravir !","{a} vient de go\xFBter la cr\xE8me. Alors, trop sucr\xE9 ?","{a}, on t'a dit d'esquiver, pas d'attraper !"],dehors:["{a}, je te raccompagne \xE0 la sortie ! Avec une serviette !","Deux tartes pour {a}, dessert termin\xE9 !","{a} quitte la piste ! C'\xE9tait court, c'\xE9tait nul, c'\xE9tait BEAU !"],rate:["{a}, tu vises qui, l\xE0 ? Le barman ?","Encore un tir dans le d\xE9cor, {a} ! \xC7a se paie, ce d\xE9cor !","{a} lance comme je chante : avec le c\u0153ur !"],annonce:["{a} dit que la bombe est {c}. Vrai ? Faux ? Moi, je m'\xE9loigne !","Oh le beau mensonge de {a} ! Ou la belle v\xE9rit\xE9. La bombe {c}, vraiment ?","{a} a jur\xE9 : {c} ! Regardez bien ses yeux !"],bouge:["{a} change d'avis ! La panique, c'est mon parfum pr\xE9f\xE9r\xE9 !","Tiens, {a} h\xE9site. \xC7a sent le flair en panne !","{a} change de coffre ! Chaises musicales, version explosive !"],tique:["Tic\u2026 tac\u2026 tic\u2026 tac\u2026 Derni\xE8re chance de changer !","Ouverture imminente ! Serrez les dents !"],fauxdepart:["FAUX D\xC9PART ! {a}, on respire, on relit, on se calme !","J'ai pas dit \xC0 BOIRE, {a} ! T'as soif \xE0 ce point ?","{a} tire sur un innocent ! Honteux ! J'adore !"],rapide:["{a} en {n} milli\xE8mes ! C'est un doigt ou un \xE9clair ?","Quel r\xE9flexe, {a} ! On dirait moi devant un buffet gratuit !","{a} d\xE9gaine en premier ! Les autres, vous dormiez ?"],verdict:["Le peuple a parl\xE9, {a} ! Et le peuple te conna\xEEt bien !","{a}, {n} voix contre toi ! Quelle belle amiti\xE9 !","Pas de surprise, c'est {a} ! M\xEAme ma grand-m\xE8re aurait vot\xE9 pareil !"],partage:["\xC9galit\xE9 ! Tout le monde trinque un peu, la d\xE9mocratie c'est magnifique !","Personne ne se met d'accord ! On dirait l'addition d'une table de douze !"],mene:["{t} prennent l'avantage ! Allez en face, on se r\xE9veille !","\xC7a tire du c\xF4t\xE9 des {u} ! Oh les pouces ! OH LES POUCES !","{t} arrachent tout ! Quelqu'un a mang\xE9 des \xE9pinards !"],serre:["C'est serr\xE9 ! Plus serr\xE9 que ma file d'attente un samedi soir !","Rien ne bouge ! Vous tirez ou vous posez pour la photo ?","Ni devant, ni derri\xE8re ! On dirait moi dans les bouchons !","\xC9galit\xE9 parfaite ! M\xEAme la corde s'ennuie !"],pareil:["M\xCAME R\xC9PONSE ! {a} et {b}, un seul cerveau pour deux !","Oh la connexion ! {a}, {b}, mariez-vous, je fais la s\xE9curit\xE9 !","{a} et {b} en parfaite harmonie ! J'ai une poussi\xE8re dans les lunettes !","{a} et {b}, vous partagez aussi le mot de passe ?","M\xEAme cerveau, {a} et {b} ! Qui le garde ce week-end ?"],different:["{a} et {b}, vous vous \xEAtes d\xE9j\xE0 rencontr\xE9s, au moins ?","Rat\xE9 ! {a} pense une chose, {b} fait autre chose, comme au bureau !","Z\xE9ro r\xE9seau entre {a} et {b} ! Red\xE9marrez la box !","{a} capte la 5G, {b} capte la radio !","Un ange passe entre {a} et {b}. Et il est bien seul !"],seulgagne:["{a} met tout le monde d'accord ! TROIS d'un coup, quel carnage !","Seul contre trois et \xE7a passe ! {a}, je t'embauche !","{a} a tout rafl\xE9 ! Les trois autres, vous \xE9tiez l\xE0 en spectateurs ?","{a} contre trois, et c'est les trois qu'il faut consoler !","Un contre trois, et {a} plie le match ! Vous trois, on en reparle au vestiaire !"],seulmoitie:["{a} boit {g}, et les \xE9limin\xE9s trois chacun ! Voil\xE0 ce que j'appelle un partage !","Du beau travail, {a}, mais pas fini ! {g} pour toi, trois par \xE9limin\xE9 !","{a} n'a pas eu tout le monde : {g} ! Les victimes, c'est trois chacune !"],seulperd:["{a}, un contre trois, et c'est le un qui coule ! {g} pour toi !","A\xEFe a\xEFe a\xEFe {a} ! Les trois n'ont fait qu'une bouch\xE9e de toi !","On applaudit {a} pour cette magnifique d\xE9faite ! {g} !","{a} voulait la vedette, {a} a eu l'addition ! {g} !","Trois contre un, c'est injuste ! Mais qu'est-ce que c'est dr\xF4le ! {g} pour {a} !"],gagne1:["{a} gagne ! Franchement, je ne m'y attendais pas DU TOUT !","Victoire pour {a} ! Un talent inutile, mais un talent !","{a} au sommet ! Profite, \xE7a ne durera pas !","Et c'est {a} qui l'emporte ! Le videur, c'est-\xE0-dire moi, est bluff\xE9 !","{a} gagne ! Vite, une photo, \xE7a n'arrivera peut-\xEAtre plus !","{a} en t\xEAte ! Je v\xE9rifie le r\xE8glement, par principe !"],perd1:["{a}, derni\xE8re place ! Mais premi\xE8re dans mon c\u0153ur ! {g} !","Bravo {a}, il fallait oser rater comme \xE7a ! {g} !","{a}, tu as brill\xE9. Comme une ampoule grill\xE9e ! {g} !","La d\xE9faite du jour est sign\xE9e {a} ! Un tonnerre d'applaudissements !","{a} finit en bas ! Au moins, la vue est d\xE9gag\xE9e ! {g} !","Tout le monde a gagn\xE9 quelque chose ! {a} a gagn\xE9 {g} !","{a}, on garde ta d\xE9faite au chaud pour les archives ! {g} !"],equipe:["Victoire de {a} et {b} ! Les autres, je vous garde un mouchoir !","{a} et {b}, duo de choc ! En face, duo de toc !","{a}, {b}, vous \xEAtes la plus belle paire depuis mes lunettes !","{a} et {b} gagnent ! En face, on cherche encore le mode d'emploi !","Carton plein pour {a} et {b} ! Les autres, la sortie est bien indiqu\xE9e !"],perdvote:["{a}, le verdict tombe : {g} ! Tu peux faire appel, mais c'est moi le juge !","Sentence pour {a} : {g} ! La cour se retire, avec des cacahu\xE8tes !","{a} paie sa r\xE9putation ! {g}, et aucun remboursement !"],perdvotes:["Plusieurs coupables ce soir ! Le tribunal de L'Alog\xE8ne ne ch\xF4me pas !","Tout le monde se d\xE9nonce ! Quelle belle ambiance de copropri\xE9t\xE9 !"],egalite:["\xC9GALIT\xC9 ! Donc tout le monde boit, c'est ma r\xE8gle et elle est g\xE9niale !","Match nul, et je p\xE8se mes mots ! {g} pour tout le monde !","\xC9galit\xE9 ! {g} chacun, et pas de jaloux !","Tout le monde pareil ! On se croirait sur une photo de classe ! {g} !"],personne:["Personne ne perd ?! C'est un bar ou une biblioth\xE8que, ici ?!","Z\xE9ro perdant ! Le patron va me tuer. Ah non, le patron c'est moi !"],plus2:["TOURN\xC9E G\xC9N\xC9RALE ! Deux gorg\xE9es pour tout le monde, sans exception !","La roue r\xE9gale ! Deux gorg\xE9es chacun, et on trinque en se regardant !","Deux pour tous ! \xC0 L'Alog\xE8ne, on ne laisse personne au sec !"],plus5:["L'ULTIME TOURN\xC9E ! Cinq gorg\xE9es pour tout le monde ! M\xEAme moi, je tremble !","CINQ POUR TOUS ! La roue a compl\xE8tement perdu la t\xEAte ! Prenez votre temps !"],quitte:["{a} tente le QUITTE OU DOUBLE ! La pi\xE8ce est en l'air !","Oh ! {a} joue sa dignit\xE9 \xE0 pile ou face !","{a} d\xE9fie le hasard ! Le hasard a d\xE9j\xE0 gagn\xE9 contre plus fort !"],quittegagne:["{a} GAGNE ! {g} \xE0 refiler \xE0 la victime de son choix !","La pi\xE8ce aime {a} ! {g} \xE0 offrir, choisis bien !"],quitteperd:["PERDU ! {a}, c'est doubl\xE9 : {g} !","La pi\xE8ce a parl\xE9, {a} ! {g}, et sans pleurer !","Double dose pour {a} ! {g} ! C'\xE9tait pourtant une si belle id\xE9e !"],cadeau:["{a}, tu as {g} \xE0 offrir ! Venge-toi, c'est permis !","Cadeau, {a} ! {g} \xE0 distribuer. Choisis bien tes ennemis !","{a}, un peu de g\xE9n\xE9rosit\xE9\u2026 avec le verre des AUTRES ! {g} !","{a}, {g} \xE0 placer ! Vise bien, et garde ton plus beau sourire !","Distribution, {a} ! {g}, et aucune obligation d'\xEAtre juste !","{a} tient la carafe ! {g} \xE0 servir, et tout le monde devient tr\xE8s gentil d'un coup !"],donne:["{a} offre un verre \xE0 {b} ! C'est beau, l'amiti\xE9 !","Oh {b}, {a} pense \xE0 toi ! Pas gentiment, mais \xE7a compte !","{a} vise {b} ! Je sens un vieux dossier l\xE0-dessous !","{a} paie sa tourn\xE9e \xE0 {b} ! Enfin, c'est moi qui paie, comme d'habitude !","{b}, un cadeau de {a} ! Sans ticket de caisse !","{a} n'oublie jamais {b}. Surtout quand il faut trinquer !","De {a} pour {b}, avec amour ! Et un tout petit peu de rancune !"],radin:["{a} n'offre rien ? Quelle classe. Ou quelle radinerie !","{a} range tout et ne dit rien. Quelle \xE9l\xE9gance, ou quel complot !","{a} \xE9pargne tout le monde ! Je note, c'est suspect !"],boire:["Allez, on l\xE8ve le coude ! Tranquillement, on n'est pas aux pi\xE8ces !","Sant\xE9 ! \xC0 la tienne, \xE0 la mienne, SURTOUT \xE0 la mienne !","C'est l'heure de la sanction liquide ! Petites gorg\xE9es, grand style !","Glou, glou, et on repose le verre avec \xE9l\xE9gance !","On trinque dans les yeux, sinon sept ans de mauvaises \xE9missions !","Levez vos verres, baissez vos exigences ! Sant\xE9 !","Une gorg\xE9e pour la route ! Enfin non, PAS pour la route. Pour le canap\xE9 !","\xC0 vos verres ! Et on ne renverse pas, c'est moi qui passe la serpilli\xE8re !","La note est sal\xE9e, la boisson est fra\xEEche ! On y va !","Buvez doucement, la soir\xE9e est longue et mes blagues aussi !","C'est la tourn\xE9e des perdants ! La plus fr\xE9quent\xE9e de L'Alog\xE8ne !","Tchin ! Eau, jus ou mousse, ici tous les verres entrent sans invitation !"],passe:["{a} passe son tour, et c'est tr\xE8s classe ! On continue !","Aucun souci {a}, ici on boit seulement si on en a envie !","{a} dit non, et si quelqu'un insiste, il voit avec moi ! La suite !"],soft:["{a} trinque sans alcool, et demain matin, qui rira ? {a} !","{a} au jus, la t\xEAte claire : le plus dangereux de la soir\xE9e !","Sant\xE9 {a} ! Sans alcool, mais pas sans panache !"],culsec:["STOP ! Avant le podium : {a} a le moins de points, donc CUL SEC DOR\xC9 ! Petit verre, hein !","Baissez l'halog\xE8ne\u2026 Tout en bas du classement : {a} ! Le CUL SEC DOR\xC9, c'est pour toi !","La maison n'oublie pas les derniers ! {a}, CUL SEC DOR\xC9 ! Un tout petit verre, et rien de fort !"],culsecs:["\xC9galit\xE9 tout en bas ! {a} : CUL SEC DOR\xC9, tous ensemble ! Petits verres, hein !","La derni\xE8re place se partage : {a} ! Alors le CUL SEC DOR\xC9 aussi !"],finale:["Derni\xE8re manche ! Apr\xE8s \xE7a, je rallume la lumi\xE8re et on voit vos t\xEAtes !","ULTIME manche avant la fermeture de L'Alog\xE8ne !"],podium:["C'est {a} qui gagne ! Carr\xE9 VIP \xE0 vie \xE0 L'Alog\xE8ne !","Le troph\xE9e est pour {a} ! Il est en plastique, mais le sourire est vrai !","{a}, tu entres dans la l\xE9gende ! Et sans faire la queue !"],aurevoir:["L'Alog\xE8ne ferme ! Buvez de l'eau, rentrez \xE0 pied, et envoyez un message en arrivant !","Celui qui conduit n'a pas bu, sinon Kader confisque les cl\xE9s ! Bonne nuit !"]},Gp=["\xC0 POIRE !","\xC0 VOIR !","\xC0 CROIRE !","ABOYER !","\xC0 BOUDER !","BAIGNOIRE !","\xC0 BIENT\xD4T !","\xC0 BO\xCETE !","ARROSOIR !","\xC0 VALOIR !","BOUDOIR !","\xC0 BLOC !"],Va="\xC0 BOIRE !",Dh=["envoyer un message g\xEAnant \xE0 son patron","se perdre dans son propre quartier","pleurer devant une pub","survivre deux jours sur une \xEEle d\xE9serte\u2026 et pas trois","oublier l'anniversaire de son meilleur ami","rater son train en \xE9tant \xE0 la gare","manger la part des autres \xAB sans faire expr\xE8s \xBB","devenir c\xE9l\xE8bre pour une b\xEAtise","chanter faux avec une confiance totale","adopter douze chats","gagner au loto et perdre le ticket","se f\xE2cher pour un jeu de soci\xE9t\xE9","r\xE9pondre \xAB j'arrive \xBB depuis son lit","croire \xE0 une arnaque par SMS","parler \xE0 son ex \xE0 trois heures du matin","inventer une excuse absurde pour ne pas venir","finir la soir\xE9e \xE0 refaire le monde dans la cuisine","commander \xE0 manger alors que le frigo est plein","liker une photo d'il y a six ans","dire \xAB juste un verre \xBB et rentrer \xE0 l'aube","se faire virer d'un karaok\xE9","se tromper de mariage et rester quand m\xEAme","devenir ami avec un chauffeur de taxi","tricher \xE0 ce jeu","vendre ses amis pour une pizza","raconter deux fois la m\xEAme histoire ce soir","tomber amoureux d'une voix de GPS","faire un discours que personne n'a demand\xE9","lancer une entreprise compl\xE8tement idiote","se battre contre une oie et perdre","oublier o\xF9 sont ses cl\xE9s, dans sa main","s'endormir au cin\xE9ma et donner son avis sur le film","faire croire \xE0 tout le monde que \xE7a va","partir en vacances sans son passeport","devenir videur et prendre la place de Kader","dire un secret \xAB mais tu le r\xE9p\xE8tes pas \xBB","applaudir \xE0 la fin du film, seul","dire \xAB je connais un raccourci \xBB et doubler le trajet","se faire des amis dans la file d'attente des toilettes","rire \xE0 un enterrement","oublier le pr\xE9nom de quelqu'un pendant qu'il se pr\xE9sente","envoyer un message \xE0 la mauvaise personne","dormir dans le bus et finir au terminus","mettre du sel dans son caf\xE9 et le boire quand m\xEAme","finir la soir\xE9e chez des inconnus","partir sans payer, sans m\xEAme s'en rendre compte","faire tomber son t\xE9l\xE9phone dans les toilettes","se vanter d'un exploit qui n'a jamais eu lieu","acheter un truc inutile \xE0 deux heures du matin","rater un \u0153uf au plat","mettre le feu \xE0 la cuisine avec des p\xE2tes","se r\xE9concilier avec tout le monde apr\xE8s trois verres","annuler une soir\xE9e cinq minutes avant","arriver avec deux heures de retard et r\xE2ler parce qu'on a commenc\xE9 sans lui","survivre \xE0 un film d'horreur","crier dans un film d'horreur\u2026 au g\xE9n\xE9rique","s'inscrire \xE0 la salle et n'y aller qu'une fois","parler \xE0 un animal comme \xE0 un coll\xE8gue","gagner un proc\xE8s contre son grille-pain","devenir pr\xE9sident par accident","se faire arnaquer par un enfant de six ans","partir \xE0 l'autre bout du monde sur un coup de t\xEAte","se marier \xE0 Las Vegas sans pr\xE9venir personne","lire les messages et r\xE9pondre trois jours apr\xE8s","dire \xAB je g\xE8re \xBB juste avant la catastrophe","danser sur la table avant minuit","pleurer en disant \xAB je vous aime les gars \xBB","finir le plat de tout le monde au restaurant","se perdre avec le GPS allum\xE9","raconter la fin d'une s\xE9rie que personne n'a vue","mentir sur son \xE2ge pour une r\xE9duction","garder un secret\u2026 pendant quatre minutes","demander l'addition et filer aux toilettes","se faire recaler par Kader \xE0 l'entr\xE9e","n\xE9gocier avec un distributeur automatique","ouvrir un bar et boire tout le stock","r\xE9pondre \xE0 son patron en vacances","s'inviter \xE0 un barbecue chez les voisins","tomber en panne d'essence avec le voyant allum\xE9 depuis lundi","perdre au jeu et demander \xE0 changer les r\xE8gles","finir la bouteille que personne ne voulait","dire \xAB dernier verre \xBB cinq fois dans la soir\xE9e","perdre son t\xE9l\xE9phone et l'appeler avec son t\xE9l\xE9phone","s'endormir sur le tas de manteaux","prendre le contr\xF4le de la musique sans demander","mettre la m\xEAme chanson six fois de suite","arriver les mains vides et repartir avec une bouteille","finir la soir\xE9e en chaussettes","casser un verre et accuser le chat","parler politique \xE0 quatre heures du matin","envoyer un vocal de sept minutes en pleine nuit","inventer un cocktail imbuvable et le finir par fiert\xE9","danser tout seul quand la musique est coup\xE9e","vider le bol de chips avant l'arriv\xE9e des invit\xE9s","faire un barbecue \xE0 trois heures du matin","se resservir en disant \xAB juste un fond \xBB","commander une tourn\xE9e et dispara\xEEtre au moment de payer","devenir le meilleur ami de tout le bar","partir de la soir\xE9e sans dire au revoir \xE0 personne","mettre trente minutes \xE0 dire au revoir \xE0 tout le monde","ne se souvenir de rien et demander les photos","se faire afficher dans le groupe le lendemain","jurer \xAB plus jamais \xBB et ressortir le soir m\xEAme","tomber de sa chaise sans l\xE2cher son verre","draguer avec une phrase trouv\xE9e sur Internet","embrasser quelqu'un \xE0 minuit et oublier son pr\xE9nom","faire un c\xE2lin \xE0 tout le monde apr\xE8s deux verres","provoquer le videur et s'excuser aussit\xF4t","se croire discret en fouillant dans le frigo","renverser son verre sur le canap\xE9 et retourner le coussin","perdre au beer-pong contre un d\xE9butant","expliquer les r\xE8gles d'un jeu \xE0 boire sans les conna\xEEtre","tricher au jeu de la bouteille","lancer un \xAB action ou v\xE9rit\xE9 \xBB \xE0 cinq heures du matin","prendre le karaok\xE9 beaucoup trop au s\xE9rieux","faire un discours debout sur une chaise","oublier qu'on est dimanche et qu'on travaille demain","finir en after chez quelqu'un dont personne ne conna\xEEt le nom","dormir dans la baignoire et trouver \xE7a confortable","r\xE9veiller les voisins et les inviter \xE0 boire un verre","commander douze kebabs pour quatre personnes","pleurer sur une chanson de f\xEAte","appeler tout le monde \xAB chef \xBB en fin de soir\xE9e","ramener chez soi un c\xF4ne de chantier","se d\xE9guiser alors que la soir\xE9e n'est pas d\xE9guis\xE9e","m\xE9langer tous les fonds de bouteille \xAB pour go\xFBter \xBB","dire \xAB je suis pas bourr\xE9 \xBB en parlant \xE0 une plante","organiser une soir\xE9e tranquille et finir \xE0 quarante","s'enfermer dans les toilettes et appeler \xE0 l'aide","faire le m\xE9nage en pleine soir\xE9e"],Nh=[["Il fait 40 degr\xE9s. Tu sautes dans\u2026","La piscine","La mer","Le frigo","La fontaine"],["Petit creux \xE0 3 h du matin","Kebab","P\xE2tes","C\xE9r\xE9ales","Fromage"],["Ton superpouvoir","Voler","Invisible","Lire dans les pens\xE9es","Arr\xEAter le temps"],["Le pire voisin","Le batteur","Le bricoleur","Le curieux","Le r\xE2leur"],["Sur une \xEEle d\xE9serte, tu prends\u2026","Un couteau","Un ami","Une guitare","De la cr\xE8me solaire"],["Animal de compagnie id\xE9al","Chien","Chat","Lama","Pieuvre"],["\xC0 l'ap\xE9ro, tu attaques\u2026","Les chips","Le saucisson","Les olives","Les tomates cerises"],["Zombies ! Tu te caches\u2026","Au supermarch\xE9","Dans la for\xEAt","Au sous-sol","Chez ta m\xE8re"],["Le meilleur moment du week-end","La grasse matin\xE9e","L'ap\xE9ro","Le brunch","Le canap\xE9"],["Au karaok\xE9, tu chantes\u2026","Un slow","Du rap","Un tube des ann\xE9es 80","Un g\xE9n\xE9rique de dessin anim\xE9"],["Tu gagnes un million. D'abord\u2026","Un voyage","Une maison","Une f\xEAte \xE9norme","Rien, tu te m\xE9fies"],["Garniture de pizza","Champignons","Chorizo","Quatre fromages","Ananas"],["Choisis une couleur","Rouge","Bleu","Vert","Jaune"],["Un chiffre au hasard","3","7","12","42"],["La pire corv\xE9e","La vaisselle","Le repassage","Les poubelles","Les toilettes"],["Moyen de transport r\xEAv\xE9","Montgolfi\xE8re","Moto","Dauphin","Jet priv\xE9"],["Au resto, tu craques pour\u2026","L'entr\xE9e","Le plat","Le dessert","Le pain gratuit"],["M\xE9tier de r\xEAve","Astronaute","Go\xFBteur de glaces","Pirate","Animateur t\xE9l\xE9"],["La saison parfaite","Printemps","\xC9t\xE9","Automne","Hiver"],["Que dis-tu \xE0 un extraterrestre ?","Bonjour","Une bi\xE8re ?","Au secours","Emm\xE8ne-moi"],["Le meilleur petit-d\xE9jeuner","Croissant","Tartines","\u0152ufs au bacon","Rien, je dors"],["Tu deviens invisible. D'abord\u2026","Espionner","Entrer au cin\xE9","Faire peur","Faire la sieste"],["Vacances id\xE9ales","Plage","Montagne","Grande ville","Mon canap\xE9"],["Le pire bruit","Le r\xE9veil","Le moustique","La perceuse","La craie"],["Un parfum de glace","Vanille","Chocolat","Fraise","Pistache"],["Dans un film, tu es\u2026","Le h\xE9ros","Le m\xE9chant","Le rigolo","Celui qui meurt en premier"],["Ta sauce pr\xE9f\xE9r\xE9e","Ketchup","Mayo","Barbecue","Samoura\xEF"],["Ton excuse pour un retard","Le m\xE9tro","Le r\xE9veil","Le chat","La v\xE9rit\xE9"],["Un sport \xE0 regarder","Foot","Tennis","Rugby","Curling"],["Que fait Kader le dimanche ?","Du tricot","De la muscu","La sieste","Des cr\xEApes"],["Que voler au bar de Kader ?","Le micro","Les lunettes","L'enseigne","Les cacahu\xE8tes"],["Le pire cadeau","Des chaussettes","Une bougie","Un aspirateur","Rien du tout"],["Une \xE9poque \xE0 visiter","Les dinosaures","Le Moyen \xC2ge","Les ann\xE9es 80","Le futur"],["Ton fromage","Comt\xE9","Camembert","Ch\xE8vre","Raclette"],["Au cin\xE9ma, tu prends\u2026","Pop-corn","Bonbons","Nachos","Rien, trop cher"],["Ta phobie","Araign\xE9es","Hauteur","Clowns","Lundi matin"],["Une plan\xE8te o\xF9 habiter","Mars","Saturne","Jupiter","La Terre, \xE7a va"],["Le meilleur jour","Vendredi","Samedi","Dimanche","Jour f\xE9ri\xE9"],["Tu ouvres un restaurant","Burgers","Sushis","Cr\xEApes","Tout au fromage"],["Un instrument","Guitare","Piano","Batterie","Triangle"],["En soir\xE9e, tu es\u2026","\xC0 la piste","Au buffet","Au balcon","D\xE9j\xE0 parti"],["Un jeu de soci\xE9t\xE9","Monopoly","Uno","Cluedo","Les \xE9checs"],["Le meilleur dessert","Tiramisu","Mousse au chocolat","Tarte aux pommes","Cr\xE8me br\xFBl\xE9e"],["Un lieu hant\xE9","Le grenier","La cave","L'\xE9cole","Le bureau"],["Tu appelles qui en premier ?","Ma m\xE8re","Mon meilleur ami","La police","Kader"],["Une forme","Rond","Carr\xE9","Triangle","\xC9toile"],["Un mot qui claque","Pamplemousse","Bagarre","Saperlipopette","Chaussette"],["Le pire plat de cantine","\xC9pinards","Choux de Bruxelles","Poisson pan\xE9","Endives"],["Ton surnom de catcheur","Le Marteau","La Tornade","Le Canap\xE9","Mamie Boum"],["Un moment pour chanter","Sous la douche","En voiture","En soir\xE9e","Jamais"],["Dans ton sac, toujours\u2026","Un chargeur","Des mouchoirs","\xC0 manger","Des miettes"],["Fast-food : tu prends\u2026","Un burger","Des nuggets","Des frites","Une salade, promis"],["Le pire moment pour rire","En r\xE9union","Chez le m\xE9decin","\xC0 la mairie","Au tribunal"],["Tu survis avec\u2026","Du pain","Du riz","Du chocolat","Des patates"],["Un animal pour la course","Gu\xE9pard","Autruche","Cheval","Escargot dop\xE9"],["Jeu t\xE9l\xE9 pr\xE9f\xE9r\xE9","Des chiffres","Des chansons","Des \xE9nigmes","Des chutes"],["Le bouton interdit. Tu\u2026","Appuies","Fuis","Demandes \xE0 un ami","Appuies deux fois"],["Une boisson sans alcool","Coca","Jus d'orange","Th\xE9 glac\xE9","Eau p\xE9tillante"],["Pile ou face ?","Pile","Face","La tranche","Je garde la pi\xE8ce"],["Une ville pour le week-end","Rome","Barcelone","Amsterdam","Londres"],["Pour impressionner, tu\u2026","Cuisines","Danses","Racontes une blague","Fais un tour de magie"],["Le truc qui dispara\xEEt toujours","Les briquets","Les chaussettes","Les stylos","Les amis au moment de payer"],["Meilleur alcool pour une soir\xE9e bourbier","Whisky","Vodka","Jet","Bi\xE8re"],["Le shot qui fait peur","Tequila","Absinthe","Rhum","Sambuca"],["Ton cocktail en terrasse","Mojito","Spritz","Pi\xF1a colada","Sex on the beach"],["Avec la vodka, tu mets\u2026","Jus d'orange","Boisson \xE9nergisante","Limonade","Rien du tout"],["La bi\xE8re parfaite","Blonde","Brune","Blanche","Ambr\xE9e"],["L'ap\xE9ro du Sud","Pastis","Ros\xE9","Bi\xE8re fra\xEEche","Vin blanc"],["Pour trinquer \xE0 minuit","Champagne","Shots","Bi\xE8re","Cidre"],["Le rem\xE8de contre la gueule de bois","De l'eau","Un burger","Dormir","Un caf\xE9"],["Le pire lendemain de soir\xE9e","Mal de t\xEAte","T\xE9l\xE9phone perdu","Compte vide","Photos g\xEAnantes"],["\xC0 4 h du matin, tu veux\u2026","Un kebab","Ton lit","Un after","Rentrer \xE0 pied"],["Le meilleur jeu \xE0 boire","Beer-pong","Le jeu du roi","Je n'ai jamais","Action ou v\xE9rit\xE9"],["La musique qui lance la soir\xE9e","Rap","Techno","Ann\xE9es 2000","Zouk"],["La chanson de fin de soir\xE9e","Un slow","C\xE9line Dion","Du Johnny","Les Lacs du Connemara"],["L'endroit o\xF9 finit toujours la soir\xE9e","La cuisine","Le balcon","Le canap\xE9","Le trottoir"],["Le premier \xE0 dormir est\u2026","Sur le canap\xE9","Dans la baignoire","Sur les manteaux","Assis"],["Tu apportes quoi \xE0 la soir\xE9e ?","Une bouteille","Des chips","Une enceinte","Rien, ma pr\xE9sence"],["L'invit\xE9 le plus relou","Celui qui crie","Le DJ impos\xE9","Celui qui pleure","Le philosophe"],["Th\xE8me de soir\xE9e d\xE9guis\xE9e","Ann\xE9es 80","Pirates","Super-h\xE9ros","Pyjama"],["Le meilleur endroit pour une f\xEAte","Une villa","La plage","Un bateau","Un garage"],["L'heure id\xE9ale pour rentrer","Minuit","3 heures","6 heures","Demain midi"],["Ton excuse pour ne pas sortir","Fatigu\xE9","Plus d'argent","Malade","D\xE9j\xE0 en pyjama"],["Ton style sur la piste","Le robot","Les bras en l'air","Le d\xE9hanch\xE9","Je garde les verres"],["Il n'y a plus de gla\xE7ons !","Petits pois surgel\xE9s","Boire ti\xE8de","Aller en acheter","Crise g\xE9n\xE9rale"],["Il n'y a plus d'alcool !","\xC9picerie de nuit","Chez le voisin","On passe \xE0 l'eau","Tout le monde rentre"],["La police sonne \xE0 la porte","Couper le son","Se cacher","Leur offrir \xE0 boire","Envoyer Kader"],["Le voisin se plaint du bruit","On s'excuse","On l'invite","On monte le son","On accuse la t\xE9l\xE9"],["Le verre de soir\xE9e","Gobelet rouge","Verre \xE0 pied","Chope","\xC0 la bouteille"],["L'objet vol\xE9 en fin de soir\xE9e","Un verre","Un briquet","Un panneau","Un nain de jardin"],["Le message regrett\xE9 le lendemain","\xC0 son ex","\xC0 son patron","\xC0 sa m\xE8re","Dans le groupe"],["\xC0 minuit, tu es\u2026","Sur la piste","Au bar","Aux toilettes","Au lit"],["Le plat de l'after","P\xE2tes au beurre","Pizza froide","Croque-monsieur","Nouilles instantan\xE9es"],["Le pire m\xE9lange","Vin et bi\xE8re","Whisky et lait","Pastis et coca","Tequila et ketchup"],["Le sujet de 5 h du matin","L'amour","Les extraterrestres","L'argent","Les vieux dossiers"],["Le meilleur pote de soir\xE9e","Le DJ","Le barman","Celui qui cuisine","Celui qui ram\xE8ne"],["Pour rentrer de soir\xE9e","Taxi","Bus de nuit","\xC0 pied","Dormir sur place"],["Le biscuit ap\xE9ro qui part en premier","Chips","Cacahu\xE8tes","Curly","Tuc"],["Le shot parfait est\u2026","Sucr\xE9","Acide","Tr\xE8s fort","En feu"],["Au bar, tu commandes\u2026","Une pinte","Un cocktail","Un verre de vin","Un soda"],["Le vin de ce soir","Rouge","Blanc","Ros\xE9","Le moins cher"],["Un gage pour le perdant","Chanter","Danser","Imiter Kader","Faire la vaisselle"],["Ta phrase de fin de soir\xE9e","Un dernier verre ?","Je vous aime","O\xF9 est ma veste ?","On mange quoi ?"],["Le meilleur soir pour sortir","Jeudi","Vendredi","Samedi","Tous les soirs"],["Le lieu des grandes discussions","Les toilettes","Le balcon","La cuisine","Le taxi"],["Pour s\xE9duire au bar, tu\u2026","Offres un verre","Fais une blague","Danses","Regardes tes pieds"],["L'animal que tu es en soir\xE9e","Le lion","Le paresseux","Le singe","Le hibou"],["Le pire moment de la soir\xE9e","L'addition","Les lumi\xE8res","Le m\xE9nage","Les au revoir"],["Tu te r\xE9veilles o\xF9 ?","Dans mon lit","Chez un inconnu","Dans le bus","Sous la table"],["La tenue de soir\xE9e","Chemise","Jean baskets","Tout en noir","Costume \xE0 paillettes"],["Une soir\xE9e sans Kader, c'est\u2026","Triste","Calme","Impossible","Moins cher"],["Le nom de notre \xE9quipe de f\xEAtards","Les Increvables","Les Assoiff\xE9s","Les Couche-tard","Les Sans-souci"]],Vp=[["faux",2,"G\xE2chette Folle","Tire d'abord, lit apr\xE8s"],["voix",3,"Ennemi Public n\xB0 1","Balance officielle du groupe"],["creme",3,"Tarte Humaine","A tout pris en pleine face"],["bombe",2,"D\xE9mineur du Dimanche","S'assoit toujours sur la bombe"],["deb",2,"Tsunami du Comptoir","Verse d'abord, \xE9ponge apr\xE8s"],["tir",2,"Cow-boy du Comptoir","Tire plus vite que sa soif"],["pris",2,"Discr\xE9tion Z\xE9ro","Se cache comme un sapin de No\xEBl"],["donne",3,"Barman Sadique","Tr\xE8s g\xE9n\xE9reux avec le verre des autres"],["tape",150,"Pouces en Feu","Le t\xE9l\xE9phone a port\xE9 plainte"],["ment",1,"Menteur en S\xE9rie","Ne lui achetez pas de voiture"],["bu",7,"Gosier en Or","A soutenu l'\xE9conomie locale"],["pts",4,"Star du Plateau","Kader est jaloux"]],Uh=["Capitaine Clair","Se souviendra de tout demain"],Wp=[["Chameau du D\xE9sert","A travers\xE9 la soir\xE9e au sec"],["Meuble de Luxe","Discret mais d\xE9coratif"],["Myst\xE8re Ambulant","Personne n'a compris sa strat\xE9gie"],["Figurant Oscaris\xE9","\xC9tait l\xE0, promis"]],qp=["Baby Jo","Chatounette","Giga Chad","Poire","Testo"],Oh=["Mandarines","Myrtilles"],mi=i=>i+(i>1?" gorg\xE9es":" gorg\xE9e");var{PI:Yp,sin:Dn,cos:zi,sign:Fh,abs:_c,min:Bh,max:Xp}=Math,Wa=(i,e)=>Array.from({length:i},(t,n)=>e(n/i*2*Yp)),zr=(i,e=3)=>{for(;e--;)i=i.flatMap(([t,n],s)=>{let[r,a]=i[(s+1)%i.length];return[[t*.8+r*.2,n*.8+a*.2],[t*.2+r*.8,n*.2+a*.8]]});return i},sn=(i,e,t)=>{i.fillStyle=e;for(let[n,s,r,a=1]of t)i.beginPath(),i.ellipse(n,s,r,r*a,0,0,7),i.fill()},bs=(i,e,t,n)=>{i.strokeStyle=e,i.lineWidth=t,i.lineCap="round";for(let[s,r,a,o]of n)i.beginPath(),i.moveTo(s,r),i.lineTo(a,o),i.stroke()},kr=i=>Array.from({length:i},(e,t)=>[Dn(t*12.99)*.95,Dn(t*78.2+1)*.95]),ys=[{nom:"du saucisson",a:.2,c:"#b5423c",p:Wa(64,i=>{let e=Fh(zi(i))*_c(zi(i))**.55;return[e,Fh(Dn(i))*_c(Dn(i))**.7*.3+.1*e*e]}),d:i=>{sn(i,"#d9695c",kr(40).map(([e,t])=>[e,t*.4+.05,.05,.7])),sn(i,"#ffe3d6",kr(34).map(([e,t])=>[t,e*.4+.05,.028])),bs(i,"#fff4",.05,[[-.75,-.13,.6,-.19]])}},{nom:"du biscuit \xE9toile",a:3,c:"#f0b04a",p:zr(Wa(10,i=>[zi(i)*(jp(i)?.46:1),Dn(i)*(jp(i)?.46:1)]),3),d:i=>{sn(i,"#ffd079",[[0,0,.42]]),sn(i,"#fff6dd",kr(38).map(([e,t])=>[e*.8,t*.8,.026]))}},{nom:"du fromage",a:3,c:"#ffd23f",p:zr([[-1,.42],[1,.5],[1,-.5]],2),d:i=>{sn(i,"#e8a81c",[[.55,.12,.15],[.05,.3,.1],[.75,-.2,.09],[-.35,.36,.06],[.3,-.02,.06],[.84,.36,.07]]),bs(i,"#fff5",.05,[[-.6,.2,.7,-.32]])}},{nom:"de la carotte",a:.25,c:"#ff8a1f",p:zr([[-1,.02],[-.2,-.2],[.65,-.33],[.98,-.22],[.98,.22],[.65,.33],[-.2,.2]],3),d:i=>{bs(i,"#d9640a",.025,[[-.5,-.1,-.4,.02],[-.1,.16,-.02,.02],[.2,-.24,.28,-.08],[.5,.28,.56,.1],[.72,-.28,.78,-.1]]),bs(i,"#ffc07a",.05,[[-.3,-.1,.6,-.2]]),sn(i,"#5fae3c",[[1,0,.07,2]])}},{nom:"du cornichon",a:.3,c:"#6fae3a",p:Wa(72,i=>{let e=zi(i),t=.27*(1+.09*Dn(e*13+(Dn(i)>0?1:3)));return[e,Fh(Dn(i))*_c(Dn(i))**.8*t+.28*e*e-.1]}),d:i=>{sn(i,"#4d8526",kr(30).map(([e,t])=>[e*.9,.28*e*e*.8-.1+t*.2,.032])),bs(i,"#d6f0a0",.04,[[-.6,-.08,-.1,-.22],[.05,-.22,.3,-.2]])}},{nom:"du biscuit poisson",a:.6,c:"#f59a3c",p:zr([[-1,0],[-.55,-.44],[.1,-.44],[.5,-.12],[1,-.48],[.86,0],[1,.48],[.5,.12],[.1,.44],[-.55,.44]],3),d:i=>{sn(i,"#ffbf73",[[-.35,-.05,.3,.7]]),sn(i,"#1b1330",[[-.62,-.12,.06]]),bs(i,"#c96d18",.035,[[-.75,.13,-.6,.2],[-.05,-.2,.02,0],[.02,0,-.05,.2],[.72,-.18,.86,-.24],[.72,.18,.86,.24]])}},{nom:"de la chips",a:3,c:"#f8cf57",p:Wa(64,i=>{let e=1+.06*Dn(3*i+1)+.035*Dn(5*i);return[zi(i)*e,Dn(i)*e*.66]}),d:i=>{bs(i,"#dba52c",.05,[-.7,-.42,-.14,.14,.42,.7].map(e=>[e-.1,-.7,e+.1,.7])),sn(i,"#c4811c",kr(16).map(([e,t])=>[e*.8,t*.5,.03]))}},{nom:"de la part de pizza",a:3,c:"#ffc93f",p:zr([[-1,0],[.68,-.62],[.94,-.55],[1,0],[.94,.55],[.68,.62]],2),d:i=>{bs(i,"#c9803a",.3,[[.9,-.7,.96,0],[.96,0,.9,.7]]),sn(i,"#d43c30",[[.42,-.22,.15],[.4,.26,.14],[-.12,.02,.14],[-.55,-.02,.08]]),sn(i,"#3f9142",[[.12,-.24,.05,.6],[.14,.28,.05,.6],[.62,.02,.06,.6],[-.36,.1,.04]])}},{nom:"du biscuit c\u0153ur",a:3,c:"#c9813f",p:Wa(64,i=>[16*Dn(i)**3/17,-(13*zi(i)-5*zi(2*i)-2*zi(3*i)-zi(4*i))/17]),d:i=>{sn(i,"#e3a566",[[-.35,-.25,.35],[.35,-.25,.35],[0,.15,.4]]),sn(i,"#5a2f14",kr(22).map(([e,t])=>[e*.75,t*.6-.05,.05]))}},{nom:"de l'avocat",a:3,c:"#4c7a2c",p:zr([[-1,-.12],[-.5,-.32],[.1,-.58],[.75,-.56],[1,0],[.75,.56],[.1,.58],[-.5,.32],[-1,.12]],3),d:i=>{sn(i,"#d8e87a",[[.35,0,.54,.88],[-.3,0,.56,.42]]),sn(i,"#8a5228",[[.4,0,.28]]),sn(i,"#b97a45",[[.32,-.1,.09]])}}];function jp(i){return Math.round(i/Yp*5)%2}function qa(i,e){let t=ys[i],n=zi(e),s=Dn(e),r=t.p.map(([y,x])=>[y*n-x*s,y*s+x*n]),a=r.map(y=>y[0]),o=r.map(y=>y[1]),l=Bh(...a),c=Xp(...a),u=Bh(...o),h=Xp(...o),f=Bh(490/(c-l),212/(h-u)),p=640/2-f*(l+c)/2,v=172-f*(u+h)/2;return{n:i,a:e,k:f,cx:p,cy:v,q:r.map(([y,x])=>[p+y*f,v+x*f]),x0:p+l*f,x1:p+c*f}}var $p=i=>_c(i.reduce((e,[t,n],s)=>{let[r,a]=i[(s+1)%i.length];return e+t*a-r*n},0))/2;function Xa({q:i},e){let t=[];return i.forEach(([n,s],r)=>{let[a,o]=i[(r+1)%i.length];n<=e&&t.push([n,s]),n<=e!=a<=e&&t.push([e,s+(o-s)*(e-n)/(a-n)])}),t.length<3?0:$p(t)/$p(i)*100}function Jp(i,e){let t=i.x0,n=i.x1;for(let s=0;s<24;s++){let r=(t+n)/2;Xa(i,r)<e?t=r:n=r}return(t+n)/2}var zh=(i,e,t,n,s,r)=>{i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function H_(i,e){let t=ys[e.n],n=()=>{i.beginPath(),e.q.forEach(([s,r],a)=>a?i.lineTo(s,r):i.moveTo(s,r)),i.closePath()};i.save(),n(),i.fillStyle=t.c,i.fill(),i.clip(),i.save(),i.translate(e.cx,e.cy),i.rotate(e.a),i.scale(e.k,e.k),t.d(i),i.restore(),i.restore(),n(),i.lineJoin="round",i.lineWidth=7,i.strokeStyle="#1b1330",i.stroke()}function Zp(i,e,t,n,s){i.clearRect(0,0,640,330),i.fillStyle="#1b1330",i.beginPath(),zh(i,4,34,632,292,34),i.fill(),i.save(),i.beginPath(),zh(i,11,41,618,272,28),i.clip(),i.fillStyle="#c98b50",i.fillRect(0,0,640,330);for(let l=0;l<6;l++){i.fillStyle=l%2?"#d79a5e":"#c98b50",i.fillRect(0,41+l*46,640,46),i.strokeStyle="#a96c36",i.lineWidth=2.5;for(let c of[0,23])i.beginPath(),i.moveTo(0,41+l*46+c),i.bezierCurveTo(200,34+l*46+c+l%3*7,420,52+l*46+c-l%2*14,640,42+l*46+c),i.stroke()}i.restore();let r=(l,c)=>{i.save(),i.translate(c,0),i.beginPath(),l?i.rect(-80,0,t+80,330):i.rect(t,0,640,330),i.clip(),i.save(),i.translate(5,9),i.globalAlpha=.28,i.fillStyle="#1b1330",i.beginPath(),e.q.forEach(([u,h],f)=>f?i.lineTo(u,h):i.moveTo(u,h)),i.fill(),i.restore(),H_(i,e),i.restore()},a=n*17;r(1,-a),r(0,a);let o=n?6*n:0;(!n||n<1)&&(i.globalAlpha=n?1-n:1,i.strokeStyle="#1b1330",i.lineWidth=9,i.beginPath(),i.moveTo(t,40+o),i.lineTo(t,312),i.stroke(),i.strokeStyle="#fff",i.lineWidth=4,i.stroke(),i.fillStyle="#ff4b4b",i.strokeStyle="#1b1330",i.lineWidth=5,i.beginPath(),zh(i,t-15,3+o,30,50,12),i.fill(),i.stroke(),i.globalAlpha=1),i.font="30px Lilita, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=9,i.strokeStyle="#1b1330";for(let[l,c,u,h]of s)i.fillStyle=h,i.strokeText(l,c,u),i.fillText(l,c,u)}var Ke="#1b1330",be,Hr=(i=2.5)=>{be.lineWidth=i,be.strokeStyle=Ke,be.lineJoin=be.lineCap="round",be.stroke()},vt=(i,e,t,n,s,r=3,a=2.5)=>{r=Math.min(r,n/2,s/2),be.beginPath(),be.moveTo(e+r,t),be.arcTo(e+n,t,e+n,t+s,r),be.arcTo(e+n,t+s,e,t+s,r),be.arcTo(e,t+s,e,t,r),be.arcTo(e,t,e+n,t,r),be.closePath(),be.fillStyle=i,be.fill(),a&&Hr(a)},Xe=(i,e,t,n,s=1,r=2.5)=>{be.beginPath(),be.ellipse(e,t,n,n*s,0,0,7),be.fillStyle=i,be.fill(),r&&Hr(r)},dt=(i,e,t=2.5)=>{be.beginPath(),e.forEach(([n,s],r)=>r?be.lineTo(n,s):be.moveTo(n,s)),be.closePath(),i&&(be.fillStyle=i,be.fill()),t&&Hr(t)},At=(i,e,...t)=>{be.beginPath(),t.forEach(([n,s],r)=>r?be.lineTo(n,s):be.moveTo(n,s)),be.lineCap=be.lineJoin="round",be.lineWidth=e,be.strokeStyle=i,be.stroke()},Ms=(i,e,t,n,s,r,a)=>{be.beginPath(),be.arc(t,n,s,r,a),be.lineCap="round",be.lineWidth=e,be.strokeStyle=i,be.stroke()},kh=(i,e,t,n,s=2)=>dt(i,Array.from({length:10},(r,a)=>{let o=a%2?n*.45:n,l=a*Math.PI/5-Math.PI/2;return[e+Math.cos(l)*o,t+Math.sin(l)*o]}),s),Hh=(i,e,t,n=30)=>{vt(i,e-7,62-n,14,n,4),vt(i,e-3,62-n-10,6,11,2),vt("#fff4d6",e-6,62-n+9,12,11,1,1.5),t?.(e,62-n+14.5)},$s=[{nom:"Le bar de Kader",fond(){be.fillStyle="#5b2aa8",be.fillRect(0,0,400,220),be.fillStyle="#6a35bd";for(let i=0;i<10;i++)be.fillRect(i*44,0,22,220);vt("#8a5228",14,62,172,8,2),vt("#b8733a",-5,150,410,80,2),vt("#ffcb2e",-5,145,410,10,2);for(let i=0;i<6;i++)vt("#a3622f",8+i*66,193,54,40,4,2);vt(Ke,172,112,56,34,14),dt("#fff",[[190,113],[210,113],[200,136]],2),Xe("#6b3f24",200,92,21,1.05),Ms("#fff",4,200,97,9,.35,2.8)},e:[[345,34,19,i=>{Xe("#fff4d6",345,34,17),i?At(Ke,3,[345,23],[345,34],[336,38]):At(Ke,3,[345,23],[345,34],[354,34])}],[232,24,20,i=>{vt(Ke,205,10,54,26,6),be.font="18px Lilita, sans-serif",be.textAlign="center",be.textBaseline="middle",be.fillStyle="#8ff0ff",be.fillText(i?"BRA":"BAR",232,24)}],[32,45,15,i=>{i||Hh("#2fc95a",32)}],[66,45,15,i=>Hh(i?"#2f8dff":"#ff4b4b",66,(e,t)=>Xe("#1b1330",e,t,2.5,1,0))],[100,42,15,i=>Hh("#ffb21f",100,(e,t)=>i?At("#e3269a",3,[e-3,t],[e+3,t]):kh("#e3269a",e,t,5,0),36)],[152,52,24,i=>{for(let e of i?[136,154]:[134,152,170])dt("#dff4ff",[[e-8,40],[e+8,40],[e,52]],2),At(Ke,2,[e,52],[e,61]),At(Ke,2.5,[e-5,61],[e+5,61])}],[288,28,17,i=>{At(Ke,2.5,[288,0],[288,16]),i||(be.globalAlpha=.28,dt("#ffe27a",[[276,30],[300,30],[318,88],[258,88]],0),be.globalAlpha=1),dt("#ff8a1f",[[280,14],[296,14],[304,31],[272,31]]),i||Xe("#fff3b0",288,33,5,.8,2)}],[368,94,24,i=>{vt("#ffcb2e",344,72,48,42,3),vt("#8fd8ff",349,77,38,32,1,2),dt("#fff",[[350,108],[364,88],[374,101],[380,94],[386,108]],2),i||Xe("#ffb21f",378,85,4,1,1.5)}],[292,112,20,i=>{Xe("#fff4d6",292,112,18),Xe("#ff4b4b",292,112,12),Xe("#fff4d6",292,112,7,1,1.5),Xe("#2fc95a",292,112,3,1,0),i||(At(Ke,3,[292,112],[303,100]),dt("#2f8dff",[[301,97],[309,92],[307,102]],1.5))}],[200,126,13,i=>{i?dt("#ff5db1",[[197,116],[203,116],[206,137],[200,143],[194,137]],2):(dt("#ff5db1",[[200,120],[189,114],[189,127]],2),dt("#ff5db1",[[200,120],[211,114],[211,127]],2))}],[200,88,14,i=>{i?(Xe("#8ff0ff",191,88,7.5),Xe("#8ff0ff",209,88,7.5)):(vt(Ke,183,82,15,11,3),vt(Ke,202,82,15,11,3)),At(Ke,2.5,[197,86],[203,86])}],[118,128,18,i=>{if(vt("#ffab1a",107,112,22,33,3),Ms(Ke,4,131,128,8,-1.4,1.4),!i)for(let[e,t]of[[111,111],[118,108],[125,111]])Xe("#fff",e,t,6,1,2)}],[160,173,18,i=>{Xe("#e8f4ff",160,175,24,.42);for(let e of i?[150,160]:[146,157,168])Xe("#c94a40",e,171,7,.8,2),Xe("#ffd9cc",e-1,170,1.6,1,0),Xe("#ffd9cc",e+3,172,1.4,1,0)}],[252,170,17,i=>{i||(At(Ke,2.5,[256,164],[262,147]),dt("#ff4b4b",[[262,146],[275,150],[261,155]],1.8));for(let e of[244,252,260])Xe("#7fbf3a",e,165,5,.9,2);dt("#ff8a1f",[[236,168],[268,168],[262,182],[242,182]])}],[330,128,19,i=>{vt("#cfd6e6",324,118,12,28,3),vt("#cfd6e6",316,124,14,6,2),i?Xe("#ffcb2e",330,108,8):vt("#ff4b4b",325,98,10,20,4)}],[368,170,16,i=>{vt("#fff4d6",361,166,14,18,3),At(Ke,2,[368,166],[368,161]),i||dt("#ff8a1f",[[368,146],[374,157],[368,162],[362,157]],2)}],[52,124,24,i=>{Ms("#ff9d3c",6,76,133,i?9:10,i?0:3.4,i?2.4:6),Xe("#ff9d3c",56,136,17,.6),Xe("#ff9d3c",42,121,12),dt("#ff9d3c",[[32,114],[33,102],[41,110]],2),dt("#ff9d3c",[[44,110],[51,102],[52,114]],2),Xe(Ke,38,120,2,1,0),Xe(Ke,47,120,2,1,0),Ms(Ke,1.8,42.5,124,3,.3,2.8)}]]},{nom:"Vacances \xE0 la plage",fond(){be.fillStyle="#7fd4ff",be.fillRect(0,0,400,220),be.fillStyle="#b5e8ff",be.fillRect(0,55,400,40),vt("#2f8dff",-5,92,410,60,2);for(let i=0;i<9;i++)Ms("#9fd0ff",2.5,20+i*46,118+i%2*12,8,3.4,6);be.beginPath(),be.moveTo(-5,146),be.quadraticCurveTo(110,128,220,144),be.quadraticCurveTo(320,156,405,138),be.lineTo(405,230),be.lineTo(-5,230),be.closePath(),be.fillStyle="#ffe0a0",be.fill(),Hr();for(let i=0;i<30;i++)Xe("#e8bf74",i*67%400,158+i*29%58,1.4,1,0)},e:[[338,34,22,i=>{for(let e=0;e<10;e++){let t=e*.628;At("#ffb21f",4,[338+Math.cos(t)*22,34+Math.sin(t)*22],[338+Math.cos(t)*28,34+Math.sin(t)*28])}Xe("#ffcb2e",338,34,18),Ms(Ke,2.5,338,38,7,.3,2.8),i?(Xe(Ke,332,31,2.2,1,0),Xe(Ke,344,31,2.2,1,0)):(vt(Ke,325,27,12,8,3),vt(Ke,339,27,12,8,3),At(Ke,2,[325,29],[351,29]))}],[60,32,24,i=>{for(let[e,t,n]of i?[[48,36,11],[64,34,13]]:[[42,36,11],[58,29,14],[76,35,12]])Xe("#fff",e,t,n,.85)}],[172,80,22,i=>{dt("#fff",[[172,52],[172,88],[150,88]]),dt(i?"#2fc95a":"#ff4b4b",[[176,58],[176,88],[194,88]]),dt("#8a5228",[[148,91],[198,91],[188,104],[156,104]])}],[232,32,19,i=>{for(let[e,t]of i?[[228,34]]:[[222,26],[242,38]])Ms(Ke,3,e-6,t+3,6.5,3.6,6),Ms(Ke,3,e+6,t+3,6.5,3.4,5.9)}],[268,78,21,i=>{dt("#7a4a9e",[[244,92],[261,66],[275,66],[292,92]]),dt("#ff6a2b",[[261,66],[275,66],[272,74],[268,70],[264,75]],1.8),i||(Xe("#d8d2e8",268,57,6,.9,2),Xe("#d8d2e8",276,48,5,.9,2))}],[38,106,19,i=>{let e=i?-1:1,t=n=>38+n*e;Xe("#ffcb2e",38,112,17,.5),Xe("#ffcb2e",t(8),98,9),dt("#ff8a1f",[[t(16),97],[t(25),100],[t(16),103]],2),Xe(Ke,t(10),96,2,1,0)}],[90,122,28,i=>{At(Ke,6,[104,108],[112,184]),At("#fff4d6",3,[104,108],[112,184]),dt("#fff",[[62,134],[70,114],[86,103],[104,100],[122,104],[138,116],[146,136]]),dt("#ff4b8b",[[86,103],[104,100],[122,104],[118,136],[90,135]],2),i&&dt("#ff4b8b",[[62,134],[70,114],[77,108],[74,134]],2),Xe("#ffcb2e",104,99,4,1,2)}],[160,194,25,i=>{if(dt("#2fc95a",[[134,180],[184,180],[192,208],[126,208]]),i)for(let[e,t]of[[145,188],[160,200],[175,188],[140,202],[180,202]])Xe("#fff",e,t,3.5,1,0);else for(let e of[.3,.7])At("#fff",5,[134-8*e+3,180+28*e],[184+8*e-3,180+28*e])}],[214,166,20,i=>{vt("#ff4b4b",196,158,38,24,3),vt("#fff",193,150,44,10,3),i?Xe("#fff",215,170,6,1,2):kh("#fff",215,170,8)}],[250,200,20,i=>{for(let e of i?[1]:[-1,1])At(Ke,4,[250+e*11,200],[250+e*18,192]),Xe("#ff6a2b",250+e*19,188,5.5);for(let e of[-1,1])At(Ke,2.5,[250+e*10,207],[250+e*17,211]);Xe("#ff6a2b",250,203,13,.7),Xe("#fff",245,195,3.5,1,1.8),Xe("#fff",255,195,3.5,1,1.8),Xe(Ke,245,195,1.2,1,0),Xe(Ke,255,195,1.2,1,0)}],[366,104,27,i=>{At(Ke,13,[376,176],[370,140],[366,100]),At("#b8733a",8,[376,176],[370,140],[366,100]);for(let[e,t]of[[334,92],[340,74],[366,68],[392,78],[398,98]])be.beginPath(),be.moveTo(366,98),be.quadraticCurveTo((366+e)/2,t-14,e,t+12),be.quadraticCurveTo((366+e)/2+2,t+4,366,98),be.closePath(),be.fillStyle="#2fa84a",be.fill(),Hr(2);i||(Xe("#7a4a22",360,103,5.5,1,2),Xe("#7a4a22",371,105,5.5,1,2))}],[274,158,17,i=>{Xe("#fff",274,158,14),dt(i?"#ffcb2e":"#2f8dff",[[274,158],[263,149],[274,144],[285,149]],1.8),dt("#ff4b8b",[[274,158],[264,168],[274,172],[284,168]],1.8)}],[324,184,22,i=>{vt("#e8b860",304,180,40,26,2),vt("#e8b860",301,172,11,34,2),vt("#e8b860",336,172,11,34,2),vt("#e8b860",317,164,14,24,2),vt(Ke,319,194,10,12,4,0),i||(At(Ke,2.5,[324,164],[324,148]),dt("#ff4b4b",[[324,148],[337,153],[324,158]],1.8))}],[28,196,17,i=>{i?(dt("#ffb6d9",[[28,208],[14,192],[20,183],[36,183],[42,192]]),At(Ke,1.8,[28,206],[24,185]),At(Ke,1.8,[28,206],[33,185])):kh("#ff8a1f",28,196,16,2.5)}],[78,200,17,i=>{for(let e of i?[78]:[70,86])Xe("#2f8dff",e,200,6,1.9),At("#fff",2.5,[e,192],[e-4,199]),At("#fff",2.5,[e,192],[e+4,199])}],[380,196,17,i=>{dt("#ff9ad2",[[370,186],[392,186],[388,210],[374,210]]),At(Ke,2.5,[384,186],[390,172]),i||(be.beginPath(),be.arc(376,183,11,Math.PI,0),be.closePath(),be.fillStyle="#ffcb2e",be.fill(),Hr(2))}]]}];function Kp(i,e,t){be=i,be.clearRect(0,0,400,220),$s[e].fond(),$s[e].e.forEach(([,,,n],s)=>n(t.includes(s)))}function bc(i,e,t,n,s=1){let[r,a,o]=$s[e].e[t];for(let[l,c]of[[7,Ke],[4,n]])i.beginPath(),i.arc(r,a,(o+3)*s,0,7),i.lineWidth=l,i.strokeStyle=c,i.stroke()}function Gh(i,e,t,n){let s=-1,r=1e9;for(let a of e){let[o,l,c]=$s[i].e[a],u=Math.hypot(t-o,n-l);u<c+9&&u<r&&(r=u,s=a)}return s}var ce=(i,e)=>i+Math.random()*(e-i),rn=i=>i[Math.random()*i.length|0],gi=i=>{i=[...i];for(let e=i.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[i[e],i[t]]=[i[t],i[e]]}return i},je=[0,1,2,3],Ut=(i,e,t)=>Math.max(e,Math.min(t,i)),Yt=i=>je.filter(e=>e!==i),yc=(i,e,t)=>{var r;let n=(r=i.vu)[e]||(r[e]=[]);n.length>=t.length&&(n.length=0);let s;do s=Math.random()*t.length|0;while(n.includes(s));return n.push(s),s},Vh={solo:"1 contre 3",ffa:"Chacun pour soi",duo:"2 contre 2"},Hn=2.3,xi=-3.6,Vn=.9,G_=3.6,Wh=.78,Ka=1.045,qh=["\xE0 gauche","au milieu","\xE0 droite"],ki=2.65,ts=-4.3,Gn=2.3,Jt=-1,Zs={pistolets:[[-1.4,-2.7,.5],[1.4,-2.7,.5],[-1.4,.7,.5],[1.4,.7,.5],[0,-1,.5]],aveugle:[[-1.75,-1.1,.55],[1.6,-2.7,.6],[1.5,.9,.55]],videur:[[0,-.4,.45]]},Gi=[-1.15,1.15];var Ja=5.2,Tc=.6,Xh=1.1,Qa=1.5,Hi=[4,3,2,1].flatMap((i,e)=>Array.from({length:i},(t,n)=>({r:e,c:n,x:(n-(i-1)/2)*.52,y:1.05+e*.55})));Hi.forEach(i=>{i.sous=i.r?[i.c,i.c+1].map(e=>Hi.findIndex(t=>t.r===i.r-1&&t.c===e)):[]});var Za=Hi.length,Qp=2**Za-1,Gr=i=>{let e=0;for(;i;i&=i-1)e++;return e};function wc(i,e){let t=i*7919+e*104729+13>>>0,n=()=>{t=t+1831565813>>>0;let u=t;return u=Math.imul(u^u>>>15,u|1),u^=u+Math.imul(u^u>>>7,u|61),((u^u>>>14)>>>0)/4294967296},s=(u,h)=>u+Math.floor(n()*(h-u+1)),r=n(),a,o;if(e<3)if(r<.5){let u=s(6,19),h=s(4,15);a=`${u} + ${h}`,o=u+h}else{let u=s(3,9),h=s(2,5);a=`${u} \xD7 ${h}`,o=u*h}else if(r<.3){let u=s(18,69),h=s(13,39);a=`${u} + ${h}`,o=u+h}else if(r<.55){let u=s(8,29),h=u+s(7,48);a=`${h} \u2212 ${u}`,o=h-u}else if(r<.85||e<7){let u=s(3,9),h=s(4,9);a=`${u} \xD7 ${h}`,o=u*h}else{let u=s(3,8),h=s(3,8),f=s(2,9);a=`${u} \xD7 ${h} + ${f}`,o=u*h+f}let l=[o],c=[1,-1,2,-2,10,-10,3,-3];for(;l.length<4;){let u=o+c[s(0,7)];u>0&&!l.includes(u)&&l.push(u)}for(let u=3;u;u--){let h=s(0,u);[l[u],l[h]]=[l[h],l[u]]}return[a,l,o]}var Ot=-1,vi=2.5,Wn=3.05,Vi=.95,Ya=[-1.5,0,1.5],V_={tartes:[Hn,xi,Vn],pistolets:[ki,ts,Gn],aveugle:[ki,ts,Gn],videur:[ki,-3.95,Gn]};function Js(i,e){let[t,n,s]=V_[i];for(let[r,a,o]of Zs[i]||[]){let l=e.x-r,c=e.z-a,u=Math.hypot(l,c),h=o+.34;if(u<h){let f=u>.001?h/u:1;e.x=r+(u>.001?l*f:h),e.z=a+c*f}}return e.x=Ut(e.x,-t,t),e.z=Ut(e.z,n,s),e}function jh(i,e,t,n){let s=i.mg;for(let r of Yt(i.seul)){if(r===e||!s.v[r])continue;let a=t.x-s.x[r],o=t.z-s.z[r],l=Math.hypot(a,o),c=.98-l;if(c<=0)continue;l<.01?(a=e<r?-1:1,o=0):(a/=l,o/=l);let u=Math.min(2.7,c*12.6)*n;t.x+=a*u,t.z+=o*u}return Js(i.jeu,t)}var Sc=(i,e,t)=>{let n=i.mg,s=Js(i.jeu,{x:+t[0]||0,z:+t[1]||0});n.x[e]=s.x,n.z[e]=s.z},ja=(i,e,t,n,s)=>{let r=i.mg,a=t-r.x[e],o=n-r.z[e],l=Math.hypot(a,o);return l>.06&&Sc(i,e,[r.x[e]+a/l*Math.min(l,s),r.z[e]+o/l*Math.min(l,s)]),l},W_=(i,e,t,n,s)=>Zs[i].every(([r,a,o])=>{let l=n-e,c=s-t,u=Ut(((r-e)*l+(a-t)*c)/(l*l+c*c||1),0,1);return Math.hypot(e+l*u-r,t+c*u-a)>o+.08}),Qe={tartes:{nom:"Tarte dans ta face",court:"TARTES",mode:"solo",duree:25,vif:!0,regle:(i,e)=>e===i.seul?"Touche l'\xE9cran l\xE0 o\xF9 la tarte doit tomber. Deux tartes par victime !":"Glisse ton doigt pour courir. Bloque les autres, \xE9vite les ronds rouges : deux tartes et tu sors !",init(i){let e={x:[0,0,0,0],z:[3.6,0,0,0],v:[2,2,2,2],p:[],cd:.54,id:0,lance:0,plouf:0};Yt(i.seul).forEach((t,n)=>{e.x[t]=(n-1)*1.5,e.z[t]=-1.4}),e.z[i.seul]=3.6,i.mg=e,i.bot={}},vitesse:(i,e)=>e===i.seul||!i.mg.v[e]?0:G_,entree(i,e,t){let n=i.mg;if(e===i.seul||!n.v[e])return;let s=Ut(+t[0]||0,-Hn,Hn),r=Ut(+t[1]||0,xi,Vn);n.x[e]=s,n.z[e]=r},action(i,e,t){let n=i.mg;t.k!=="t"||e!==i.seul||n.cd>.08||(n.cd=.42,n.lance++,n.p.push([++n.id,Ut(+t.x||0,-Hn-.5,Hn+.5),Ut(+t.z||0,xi-.5,Vn+.5),Wh]),i.ev(["lance",e]))},tick(i,e){let t=i.mg;t.cd=Math.max(0,t.cd-e);for(let n of t.p){if(n[3]-=e,n[3]>0)continue;let s=0;for(let r of Yt(i.seul))t.v[r]&&Math.hypot(t.x[r]-n[1],t.z[r]-n[2])<Ka&&(s=1,t.v[r]--,i.j[r].s.creme++,i.ev(["creme",r,n[1],n[2]]),i.dit(t.v[r]?"touche":"dehors",{a:r},"rire",1));s||(i.ev(["splat",n[1],n[2]]),++t.plouf%9===0&&i.dit("rate",{a:i.seul},"rire",1))}return t.p=t.p.filter(n=>n[3]>0),Yt(i.seul).every(n=>!t.v[n])},bot(i,e,t){var u;let n=i.mg,s=(u=i.bot)[e]||(u[e]={x:n.x[e],z:n.z[e],t:0,r:ce(.5,.85)});if(s.t-=t,e===i.seul){if(s.t<0){s.t=ce(.45,.75);let h=Yt(e).filter(f=>n.v[f]);if(h.length){let f=rn(h),p=i.bot["p"+f]||[n.x[f],n.z[f]],v=ce(0,1.1);this.action(i,e,{k:"t",x:n.x[f]+(n.x[f]-p[0])*v+ce(-.5,.5),z:n.z[f]+(n.z[f]-p[1])*v+ce(-.5,.5)}),i.bot["p"+f]=[n.x[f],n.z[f]]}}return}if(!n.v[e])return;s.t<0&&(s.t=ce(.5,1.4),s.x=ce(-Hn,Hn),s.z=ce(xi,Vn));for(let h of n.p)if(h[3]<.5&&h[3]>.1&&(h[0]*7+e*3)%10<6&&Math.hypot(h[1]-n.x[e],h[2]-n.z[e])<1.1){let f=Math.atan2(n.z[e]-h[2],n.x[e]-h[1])||1;s.x=Ut(h[1]+Math.cos(f)*1.6,-Hn,Hn),s.z=Ut(h[2]+Math.sin(f)*1.6,xi,Vn),s.t=.4}let r=s.x-n.x[e],a=s.z-n.z[e],o=Math.hypot(r,a),l=Math.min(o,2.88*t),c=jh(i,e,{x:n.x[e]+(o>.02?r/o*l:0),z:n.z[e]+(o>.02?a/o*l:0)},t);this.entree(i,e,[c.x,c.z])},fin:i=>$a(i,e=>!i.mg.v[e])},coffre:{nom:"Le coffre pi\xE9g\xE9",court:"BLUFF",mode:"solo",duree:22,regle:(i,e)=>e===i.seul?"Cache la bombe dans un coffre, puis baratine tout le monde \xE0 voix haute !":"Une bombe est cach\xE9e dans un coffre. Assieds-toi sur un autre !",init(i){i.mg={e:"cache",t:5,b:-1,dit:-1,c:[-1,-1,-1,-1],tic:0},i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;s<0||s>2||(e===i.seul?n.e==="cache"&&t.k==="b"?(n.b=s,n.e="choix",n.t=10,i.ev(["cache"])):n.e==="choix"&&t.k==="dit"&&n.dit!==s&&(n.dit=s,i.dit("annonce",{a:e,c:qh[s]},"choc",1)):t.k==="c"&&n.e==="choix"&&n.c[e]!==s&&(n.c[e]>=0&&i.dit("bouge",{a:e},"rire",1),n.c[e]=s,i.ev(["saut",e])))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="cache"&&t.t<=0)this.action(i,i.seul,{k:"b",n:Math.random()*3|0});else if(t.e==="choix"){if(!t.tic&&t.t<4&&(t.tic=1,i.dit("tique",{},"choc")),t.t<=0){for(let n of Yt(i.seul))t.c[n]<0&&(t.c[n]=Math.random()*3|0);t.e="suspense",t.t=2.2,i.ev(["tambour"])}}else if(t.e==="suspense"&&t.t<=0){t.e="boum",t.t=2.6,i.ev(["boum",t.b]);for(let n of Yt(i.seul))t.c[n]===t.b&&i.j[n].s.bombe++;t.dit>=0&&t.dit!==t.b&&i.j[i.seul].s.ment++}else if(t.e==="boum"&&t.t<=0)return!0},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(1.2,3)});s.t-=t,!(s.t>0)&&(s.t=ce(3,6),e===i.seul?this.action(i,e,{k:n.e==="cache"?"b":"dit",n:Math.random()*3|0}):n.e==="choix"&&(n.c[e]<0||Math.random()<.3)&&this.action(i,e,{k:"c",n:Math.random()*3|0}))},fin:i=>$a(i,e=>i.mg.c[e]===i.mg.b)},aveugle:{nom:"Dans le noir",court:"NOIR",mode:"solo",duree:38,vif:!0,regle:(i,e)=>e===i.seul?"Tu ne vois rien ! Glisse ton doigt pour marcher, suis les atchoum et touche les trois autres.":"Ne te fais pas toucher ! Toutes les 5 secondes, vous \xE9ternuez tous et le chasseur vous rep\xE8re : bouge vite !",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],at:5};e.z[i.seul]=Jt;let t=gi([[-2.2,-3.8],[2.2,-4],[-2.2,1.8],[2.3,2.1],[0,-4]]);Yt(i.seul).forEach((n,s)=>{[e.x[n],e.z[n]]=t[s]}),i.bot={}},vitesse:(i,e)=>i.mg.v[e]?e===i.seul?3.72:3.1:0,entree(i,e,t){i.mg.v[e]&&Sc(i,e,t)},tick(i,e){let t=i.mg,n=i.seul;for(let s of Yt(n))t.v[s]&&Math.hypot(t.x[s]-t.x[n],t.z[s]-t.z[n])<.7&&(t.v[s]=0,i.j[s].s.pris++,i.ev(["pris",s,t.x[s],t.z[s]]),i.dit("attrape",{a:s,b:n},"rire",1));if((t.at-=e)<=0){t.at=5;let s=Yt(n).filter(r=>t.v[r]);i.bot.sons=[],s.forEach(r=>this.eternue(i,r)),Math.random()<.35&&i.dit("atchoum",{a:n},"rire",1)}return Yt(n).every(s=>!t.v[s])},eternue(i,e){let t=i.mg,n=+(t.x[e]+ce(-.45,.45)).toFixed(2),s=+(t.z[e]+ce(-.45,.45)).toFixed(2);i.bot.sons.push([n,s]),i.bot[e]&&(i.bot[e].fuit=.5),i.ev(["atchoum",e,n,s])},bot(i,e,t){var l;let n=i.mg,s=(l=i.bot)[e]||(l[e]={x:n.x[e],z:n.z[e],t:ce(1,2),peur:1.6});if(s.t-=t,!n.v[e])return;if(e===i.seul){if(i.bot.sons?.length){let c=h=>Math.hypot(h[0]-n.x[e],h[1]-n.z[e]),u=i.bot.sons.sort((h,f)=>c(h)-c(f))[0];s.x=u[0]+ce(-.3,.3),s.z=u[1]+ce(-.3,.3),i.bot.sons=null,s.t=1.6}s.t<0&&(s.t=ce(1,1.8),s.x=ce(-ki,ki),s.z=ce(ts,Gn)),ja(i,e,s.x,s.z,3.42*t);return}let r=n.x[i.seul],a=n.z[i.seul],o=Math.hypot(n.x[e]-r,n.z[e]-a);if(s.fuit>0&&(s.fuit-=t)<=0&&(s.t=-1),s.t<0&&(o<s.peur||s.fuit<0)){s.fuit=0,s.t=ce(.25,.6),s.peur=ce(.85,1.9);let c=-99;for(let u=0;u<10;u++){let h=u*.628+ce(0,.6),f=Js("aveugle",{x:n.x[e]+Math.cos(h)*1.7,z:n.z[e]+Math.sin(h)*1.7}),p=Math.hypot(f.x-r,f.z-a)+Math.hypot((f.x+n.x[e])/2-r,(f.z+n.z[e])/2-a)-Math.max(0,Math.hypot(f.x,f.z-Jt)-2.3)*.5;p>c&&(c=p,s.x=f.x,s.z=f.z)}}ja(i,e,s.x,s.z,2.9*t)},fin:i=>$a(i,e=>!i.mg.v[e])},videur:{nom:"Le videur",court:"VIDEUR",mode:"solo",duree:26,vif:!0,regle:(i,e)=>e===i.seul?"Tu gardes les deux portes ! Glisse ton doigt et touche ceux qui essaient d'entrer.":"Faufile-toi par une des deux portes sans te faire toucher. Touch\xE9, tu repars du trottoir !",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],tp:[0,0,0,0],et:[0,0,0,0],n:0};e.z[i.seul]=-2.6,Yt(i.seul).forEach((t,n)=>{e.x[t]=(n-1)*1.7,e.z[t]=Gn}),i.bot={}},vitesse:(i,e)=>!i.mg.v[e]||i.mg.et[e]>0?0:e===i.seul?3.025:2.75,entree(i,e,t){let n=i.mg;n.v[e]&&!(n.et[e]>0)&&(t[6]===void 0||t[6]===n.tp[e])&&Sc(i,e,t)},tick(i,e){let t=i.mg,n=i.seul;for(let s of Yt(n))t.v[s]&&(t.et[s]=Math.max(0,t.et[s]-e),Math.hypot(t.x[s]-t.x[n],t.z[s]-t.z[n])<.85&&t.z[s]<1.2?(i.ev(["refoule",s,t.x[s],t.z[s]]),t.z[s]=Gn,t.x[s]=Ut(t.x[s],-2.2,2.2),t.et[s]=1.1,t.tp[s]++,i.dit("refoule",{a:s,b:n},"rire",1)):t.z[s]<-3.72&&Gi.some(r=>Math.abs(t.x[s]-r)<.55)&&(t.v[s]=0,t.n++,i.ev(["entre",s]),i.dit("entre",{a:s},"fou",1)));return Yt(n).every(s=>!t.v[s])},bot(i,e,t){var o;let n=i.mg,s=(o=i.bot)[e]||(o[e]={t:ce(0,.8),x:n.x[e],z:n.z[e],p:rn(Gi)});if(s.t-=t,!n.v[e]||n.et[e]>0)return;let r=this.vitesse(i,e)*.92*t;if(e===i.seul){if(s.t<0){s.t=ce(.12,.3);let l=Yt(e).filter(c=>n.v[c]&&!(n.et[c]>0)).sort((c,u)=>n.z[c]-n.z[u])[0];l!==void 0&&n.z[l]<.7?(s.x=n.x[l],s.z=n.z[l]-.15):(s.x=0,s.z=-2.8)}ja(i,e,s.x,s.z,r);return}let a=Math.abs(n.x[i.seul]-s.p)>Gi[1];s.t<0&&(s.t=ce(.4,1),!a&&n.z[e]>-1.5&&(s.p=Math.random()<.6?-s.p:s.p),s.va=a||Math.random()<.35),ja(i,e,s.p+(s.va?0:ce(-.5,.5)),s.va?-3.9:1,r)},fin:i=>$a(i,e=>i.mg.v[e])},soleil:{nom:"1, 2, 3, barman !",court:"1, 2, 3",mode:"solo",duree:40,vif:!0,PINTE:9.75,ALERTE:.5,ATTENTE:2,LIBRES:3,regle:(i,e)=>e===i.seul?"Tu es le barman, de dos. Retourne-toi pour surprendre ceux qui boivent, et feinte autant que tu veux !":"Garde appuy\xE9 pour boire dans le dos du barman. Rel\xE2che avant qu'il se retourne ! Finis ta pinte pour gagner.",init(i){i.mg={b:"dos",t:0,c:0,n:0,d:[0,0,0,0],l:[0,0,0,0],h:[0,0,0,0],v:[1,1,1,1],g:0},i.bot={}},entree(i,e,t){e!==i.seul&&(i.mg.h[e]=t[2]?1:0)},action(i,e,t){let n=i.mg;t.k!=="r"||e!==i.seul||n.b!=="dos"&&n.b!=="feinte"||!t.f&&n.c>0||(n.b=t.f?"feinte":"tourne",n.t=this.ALERTE,i.ev(["tourne"]))},tick(i,e){let t=i.mg,n=Yt(i.seul);if(t.t=Math.max(0,t.t-e),t.c=Math.max(0,t.c-e),t.t<=0&&t.b!=="dos"){let s=t.b;t.b=s==="tourne"?"regarde":"dos",t.t=s==="tourne"?1.5:0,s==="regarde"&&++t.n>=this.LIBRES&&(t.c=this.ATTENTE),t.b==="regarde"&&(t.g=.12,i.ev(["regarde"]))}t.b==="regarde"&&(t.g=Math.max(0,t.g-e));for(let s of n){if(!t.v[s]||t.d[s]>=1){t.l[s]=0;continue}t.l[s]=+Ut(t.l[s]+(t.h[s]?e/.2:-e/.13),0,1).toFixed(2),t.b==="regarde"&&!t.g&&t.l[s]>.35?(t.v[s]=0,i.j[s].s.pris++,i.ev(["chope",s]),i.dit("chope",{a:s,b:i.seul},"rire",1)):t.l[s]>=1&&(t.d[s]=Math.min(1,+(t.d[s]+e/this.PINTE).toFixed(4)),t.d[s]>=1&&(i.ev(["vide",s]),i.dit("vide",{a:s,b:i.seul},"fou",1)))}return n.every(s=>!t.v[s]||t.d[s]>=1)},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(.3,1.5),b:""});if(e===i.seul){if(n.b!=="dos"){s.t=n.b==="feinte"?ce(.2,1.6):ce(.7,3.8);return}(s.t-=t)<0&&this.action(i,e,{k:"r",f:n.c>0||Math.random()<.3?1:0});return}s.b!==n.b&&(s.b=n.b,s.t=n.b==="dos"?ce(.15,.7):ce(.24,.68)),(s.t-=t)<0&&(n.h[e]=n.b==="dos"?1:0)},fin:i=>$a(i,e=>!i.mg.v[e])},degaine:{nom:"D\xE9gaine !",court:"D\xC9GAINE",mode:"ffa",duree:50,regle:()=>`Tape d\xE8s que tu lis \xAB ${Va} \xBB. Pas avant, et pas pour autre chose. Trois duels !`,init(i){i.mg={n:0,pts:[0,0,0,0]},this.duel(i)},duel(i){let e=i.mg;e.r=[null,null,null,null],e.file=gi(Gp).slice(0,1+Math.random()*4|0),e.e="vide",e.t=ce(1.2,2),e.txt="",e.k=(e.k||0)+1,e.der=null,i.bot={}},action(i,e,t){let n=i.mg;if(t.k!=="d"||t.n!==n.n||n.r[e]!==null||n.e==="bilan")return;let s=Math.round(+t.ms);s>=0?n.e==="vrai"&&(n.r[e]=Math.max(80,s),i.ev(["tir",e])):(n.r[e]=-1,i.j[e].s.faux++,i.ev(["faux",e]),i.dit("fauxdepart",{a:e},"rire",1))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="vrai"&&t.r.every(n=>n!==null)&&(t.t=Math.min(t.t,0)),t.e!=="bilan"&&t.r.every(n=>n===-1)&&(t.t=0,t.e="vrai"),!(t.t>0))if(t.e==="vide")t.k++,t.file.length?(t.txt=t.file.pop(),t.e="faux",t.t=ce(.9,1.5)):(t.txt=Va,t.e="vrai",t.t=3,i.ev(["vrai"])),t.c=Math.random()*4|0;else if(t.e==="faux")t.txt="",t.k++,t.e="vide",t.t=ce(.35,1.1);else if(t.e==="vrai"){t.r=t.r.map(s=>s??9999);let n=je.filter(s=>t.r[s]>0&&t.r[s]<9999).sort((s,r)=>t.r[s]-t.r[r]);n.forEach((s,r)=>t.pts[s]+=3-r),je.forEach(s=>{t.r[s]===-1&&t.pts[s]--}),t.e="bilan",t.t=3,t.der=n,n.length&&i.dit("rapide",{a:n[0],n:t.r[n[0]]},"fou",1)}else{if(++t.n>=3)return!0;this.duel(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(.3,.75),f:Math.random()<.13});n.r[e]===null&&(n.e==="faux"&&s.f&&this.action(i,e,{k:"d",n:n.n,ms:-1}),n.e==="vrai"&&(s.t-=t)<0&&this.action(i,e,{k:"d",n:n.n,ms:3e3-n.t*1e3}))},fin:i=>Ec(i.mg.pts)},pinte:{nom:"La pinte parfaite",court:"PINTE",mode:"ffa",duree:48,regle:()=>"Garde le doigt appuy\xE9 pour verser, l\xE2che pile sur le trait. Trois pintes : le plus gros \xE9cart au total perd, et si \xE7a d\xE9borde, tu bois !",init(i){i.mg={n:0,ec:[0,0,0,0],deb:[0,0,0,0]},this.pinte(i)},pinte(i){let e=i.mg;e.v=[null,null,null,null],e.c=+ce(.6,.9).toFixed(3),e.d=[3.4,2,2.8][e.n],e.o=e.n===2?1:0,e.e="verse",e.t=10,e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.v;t.k!=="p"||t.n!==n.n||n.e!=="verse"||n.v[e]!==null||!(s>=0)||(n.v[e]=Math.min(1,s),s>=1?(n.deb[e]++,i.j[e].s.deb++,i.ev(["deborde",e]),i.dit("deborde",{a:e},"rire",1)):i.ev(["pose",e]))},DEBORDE:.5,ecart(i,e){return i.v[e]>=1?this.DEBORDE:Math.abs(i.v[e]-i.c)},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="verse"&&t.v.every(n=>n!==null)&&(t.t=Math.min(t.t,.7)),!(t.t>0))if(t.e==="verse"){t.v=t.v.map(s=>s??0),t.der=[...je].sort((s,r)=>this.ecart(t,s)-this.ecart(t,r)),je.forEach(s=>{t.ec[s]=+(t.ec[s]+this.ecart(t,s)*100).toFixed(1)}),t.e="bilan",t.t=4;let n=t.der[0];i.ev(["tournee",n]),this.ecart(t,n)<.012&&i.dit("parfaite",{a:n},"fou",1)}else{if(++t.n>=3)return!0;this.pinte(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(.8,3)+n.c*n.d,v:n.c+(ce(-1,1)+ce(-1,1))*[.07,.1,.13][n.n]});n.e==="verse"&&n.v[e]===null&&(s.t-=t)<0&&this.action(i,e,{k:"p",n:n.n,v:Math.max(.05,s.v)})},fin(i){let e=i.mg,t=em(e.ec);return je.forEach(n=>{e.deb[n]&&(t.perd[n]=Math.min(3,(t.perd[n]||0)+e.deb[n]))}),t}},coupe:{nom:"La planche ap\xE9ro",court:"AP\xC9RO",mode:"ffa",duree:55,regle:()=>"Glisse le couteau, puis coupe ! La part de GAUCHE doit faire pile le pourcentage demand\xE9. Trois planches : le plus gros \xE9cart au total perd !",init(i){i.mg={n:0,ec:[0,0,0,0]},this.planche(i)},planche(i){let e=i.mg;e.f=yc(i,"c",ys),e.a=+ce(-ys[e.f].a,ys[e.f].a).toFixed(3);do e.c=Math.round(ce(22,78));while(Math.abs(e.c-50)<3);e.k=[null,null,null,null],e.v=[null,null,null,null],e.e="coupe",e.T=e.t=[14,11,9][e.n],e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.x;t.k!=="c"||t.n!==n.n||n.e!=="coupe"||n.k[e]!==null||!(s>=0&&s<=640)||(n.k[e]=+s.toFixed(1),n.v[e]=+Xa(qa(n.f,n.a),s).toFixed(1),i.ev(["tranche",e]))},ecart:(i,e)=>i.v[e]===null?80:Math.abs(i.v[e]-i.c),tick(i,e){let t=i.mg;if(t.t-=e,t.e==="coupe"&&t.v.every(n=>n!==null)&&(t.t=Math.min(t.t,1.8)),!(t.t>0))if(t.e==="coupe"){t.der=[...je].sort((r,a)=>this.ecart(t,r)-this.ecart(t,a)),je.forEach(r=>{t.ec[r]=+(t.ec[r]+this.ecart(t,r)).toFixed(1)}),t.e="bilan",t.t=4.5;let n=t.der[0],s=t.der[3];i.ev(["tournee",n]),this.ecart(t,n)<1?i.dit("tranche",{a:n},"fou",1):t.v[s]!==null&&this.ecart(t,s)>14&&i.dit("boucher",{a:s},"rire",1)}else{if(++t.n>=3)return!0;this.planche(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(2.5,6)});n.e==="coupe"&&n.k[e]===null&&(s.t-=t)<0&&this.action(i,e,{k:"c",n:n.n,x:Jp(qa(n.f,n.a),Ut(n.c+(ce(-1,1)+ce(-1,1))*9,5,95))})},fin:i=>em(i.mg.ec)},chrono:{nom:"Le chrono invisible",court:"CHRONO",mode:"ffa",duree:80,direct:!0,regle:()=>"On te donne un temps. Le chrono part, puis dispara\xEEt apr\xE8s 1 seconde ! Appuie quand tu penses que le temps est atteint. Trois manches, et le dernier boit 2 gorg\xE9es.",init(i){i.mg={n:0,ec:[0,0,0,0]},this.temps(i)},MAX:6,temps(i){let e=i.mg;e.c=[rn([4,5,6]),rn([7,8,9,10]),rn([3.5,6.5,8.5,11])][e.n],e.k=[null,null,null,null],e.e="annonce",e.t=4,e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.v;t.k!=="t"||t.n!==n.n||n.e!=="court"||n.k[e]!==null||!(s>=0)||(n.k[e]=+Math.min(n.c+this.MAX,s).toFixed(2))},ecart:(i,e)=>+Math.abs(i.k[e]-i.c).toFixed(2),tick(i,e){let t=i.mg;if(t.t-=e,t.e==="court"&&t.k.every(n=>n!==null)&&(t.t=Math.min(t.t,.8)),!(t.t>0))if(t.e==="annonce")t.e="court",t.t=t.c+this.MAX;else if(t.e==="court"){t.k=t.k.map(r=>r??t.c+this.MAX),je.forEach(r=>{t.ec[r]=+(t.ec[r]+this.ecart(t,r)).toFixed(2)}),t.der=[...je].sort((r,a)=>this.ecart(t,r)-this.ecart(t,a)),t.e="bilan",t.t=4.2;let n=t.der[0],s=t.der[3];i.ev(["tournee",n]),this.ecart(t,n)<=.1?i.dit("pilepoil",{a:n},"fou",1):this.ecart(t,s)>2&&i.dit("horloge",{a:s},"rire",1)}else{if(++t.n>=3)return!0;this.temps(i)}},bot(i,e){var s;let t=i.mg;if(t.e!=="court"||t.k[e]!==null)return;let n=(s=i.bot)[e]||(s[e]={v:Math.max(.5,t.c*(1+(ce(-1,1)+ce(-1,1))*.13))});t.c+this.MAX-t.t>=n.v&&this.action(i,e,{k:"t",n:t.n,v:n.v})},fin(i){let e=i.mg.ec,t=Math.max(...e),n=Math.min(...e);return{...t===n?Ys():{perd:Object.fromEntries(je.filter(r=>e[r]===t).map(r=>[r,2])),gagne:je.filter(r=>e[r]===n),net:1},v:e.map(r=>-r),lb:e.map(r=>r.toFixed(2).replace(".",",")+" s")}}},differences:{nom:"Les 7 diff\xE9rences",court:"7 DIFF",mode:"ffa",duree:30,regle:()=>"Deux affiches, 7 diff\xE9rences, 20 secondes. Touche-les avant les autres : une diff\xE9rence trouv\xE9e est prise ! Le dernier boit 2 gorg\xE9es.",init(i){let e=yc(i,"a",$s);i.mg={s:e,d:gi($s[e].e.map((t,n)=>n)).slice(0,7),q:Array(7).fill(null),pts:[0,0,0,0],e:"cherche",t:20},i.bot={}},action(i,e,t){let n=i.mg,s=n.d.indexOf(t.n|0);t.k!=="d"||n.e!=="cherche"||s<0||n.q[s]!==null||(n.q[s]=e,n.pts[e]++,i.ev(["trouve",e,n.d[s]]),n.q.every(r=>r!==null)&&i.dit("sept",{},"fou",1))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="cherche")(t.t<=0||t.q.every(n=>n!==null))&&(t.e="bilan",t.t=3.5);else if(t.t<=0)return!0},bot(i,e,t){var a;let n=i.mg,s=(a=i.bot)[e]||(a[e]={t:ce(3,11)});if(n.e!=="cherche"||(s.t-=t)>0)return;s.t=ce(5,12);let r=n.d.filter((o,l)=>n.q[l]===null);r.length&&this.action(i,e,{k:"d",n:rn(r)})},fin(i){let e=i.mg.pts,t=Math.min(...e),n=Math.max(...e);return t===n?{...Ys(),v:e}:{v:e,perd:Object.fromEntries(je.filter(s=>e[s]===t).map(s=>[s,2])),gagne:je.filter(s=>e[s]===n),net:n>=4}}},vote:{nom:"Balance ton pote",court:"VOTE",mode:"ffa",duree:85,QUESTIONS:4,regle:()=>"Qui est le plus capable de\u2026 ? Vote en secret. Quatre questions, et les plus vot\xE9s boivent !",init(i){i.mg={n:0,tot:[0,0,0,0]},this.question(i)},question(i){let e=i.mg;e.q=Dh[yc(i,"v",Dh)],e.v=[-1,-1,-1,-1],e.e="vote",e.t=14,i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;t.k!=="v"||n.e!=="vote"||s<0||s>3||s===e||(n.v[e]<0&&i.ev(["urne",e]),n.v[e]=s)},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="vote"&&t.v.every(n=>n>=0)&&(t.t=Math.min(t.t,.6)),!(t.t>0))if(t.e==="vote"){t.c=[0,0,0,0];for(let r of t.v)r>=0&&t.c[r]++;let n=Math.max(...t.c),s=n?je.filter(r=>t.c[r]===n):[];t.top=s,t.c.forEach((r,a)=>{i.j[a].s.voix+=r}),s.forEach(r=>{t.tot[r]+=n}),t.e="bilan",t.t=5,i.ev(["verdict",...s]),s.length===1?i.dit("verdict",{a:s[0],n},"rire",1):i.dit("partage",{},"rire",1)}else{if(++t.n>=this.QUESTIONS)return!0;this.question(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(1.5,5)});n.e==="vote"&&n.v[e]<0&&(s.t-=t)<0&&this.action(i,e,{k:"v",n:rn(Yt(e))})},fin(i){let e=i.mg.tot,t={},n=Math.min(...e)<Math.max(...e)?Math.min(...e):0;return je.forEach(s=>{e[s]>n&&(t[s]=Math.min(3,Math.ceil(e[s]/this.QUESTIONS)))}),{perd:t,v:e.map(s=>-s),lb:e.map(s=>s+(s>1?" votes":" vote")),gagne:je.filter(s=>e[s]===n)}}},pistolets:{nom:"Dernier debout",court:"PISTOLETS",mode:"ffa",duree:48,vif:!0,regle:()=>"Glisse pour courir, rel\xE2che pour tirer : la vis\xE9e est automatique. Ramasse les caisses !",init(i){i.mg={x:[-2.2,2.2,-2.2,2.2],z:[-3.9,-3.9,1.9,1.9],v:[8,8,8,8],a:[0,0,0,0],p:[],c:[],bo:je.map(()=>[0,0,0]),o:[0,0,0,0],ko:0,id:0,nc:2,r:9};let e=gi(je),t=i.mg;t.x=e.map(n=>t.x[n]),t.z=e.map(n=>t.z[n]),i.bot={}},vitesse:(i,e)=>i.mg.v[e]<=0?0:i.mg.bo[e][1]>0?4.4:3.2,entree(i,e,t){i.mg.v[e]>0&&Sc(i,e,t)},blesse(i,e,t){let n=i.mg;if(!(n.v[e]<=0)){if(n.bo[e][2]>0){n.bo[e][2]--,i.ev(["pare",e]);return}n.v[e]--,i.ev(["balle",e]),!(n.v[e]>0)&&(n.o[e]=++n.ko,n.bo[e]=[0,0,0],i.ev(["ko",e]),t>=0?(i.j[t].s.tir++,i.dit("ko",{a:e,b:t},"fou",1)):i.dit("brule",{a:e},"rire",1))}},tick(i,e){var r,a;let t=i.mg,n=je.filter(o=>t.v[o]>0),s=this.duree-i.left;for(let o of n){let l=(r=i.bot)[a="h"+o]||(r[a]={x:t.x[o],z:t.z[o],im:0,cd:ce(.3,.6),b:0}),c=t.bo[o];c[0]=Math.max(0,c[0]-e),c[1]=Math.max(0,c[1]-e);let u=t.x[o]-l.x,h=t.z[o]-l.z;if(l.x=t.x[o],l.z=t.z[o],Math.hypot(u,h)>.012?(l.im=0,t.a[o]=Math.atan2(u,h)):l.im+=e,l.cd-=e,l.im>.1){let f=-1,p=99;for(let v of n)if(v!==o){let y=Math.hypot(t.x[v]-t.x[o],t.z[v]-t.z[o])+(W_("pistolets",t.x[o],t.z[o],t.x[v],t.z[v])?0:6);y<p&&(p=y,f=v)}if(f>=0){let v=t.a[o]=Math.atan2(t.x[f]-t.x[o],t.z[f]-t.z[o]);if(l.cd<=0){l.cd=1.05;for(let y of c[0]>0?[-.2,0,.2]:[0])t.p.push([++t.id,t.x[o]+Math.sin(v)*.45,t.z[o]+Math.cos(v)*.45,+(v+y+ce(-.16,.16)).toFixed(3),o]);i.ev(["feu",o])}}}for(let f of t.c)f[4]<=0&&!f[5]&&Math.hypot(f[2]-t.x[o],f[3]-t.z[o])<.68&&(f[5]=1,f[1]===0?t.v[o]=Math.min(10,t.v[o]+3):f[1]===3?c[2]=2:c[f[1]-1]=7,i.ev(["bonus",o,f[1]]),Math.random()<.5&&i.dit("bonus",{a:o},"fou",1));Math.hypot(t.x[o],t.z[o]-Jt)>t.r&&(l.b+=e)>1.1&&(l.b=0,this.blesse(i,o,-1))}for(let o of t.p)for(let l=0;l<2&&o[4]>=0;l++){if(o[1]+=Math.sin(o[3])*Ja*e/2,o[2]+=Math.cos(o[3])*Ja*e/2,Math.abs(o[1])>ki+.5||o[2]<ts-.5||o[2]>Gn+.5||Zs.pistolets.some(([c,u,h])=>Math.hypot(o[1]-c,o[2]-u)<h)){o[4]=-1;break}for(let c of n)if(c!==o[4]&&t.v[c]>0&&Math.hypot(o[1]-t.x[c],o[2]-t.z[c])<.4){this.blesse(i,c,o[4]),o[4]=-1;break}}t.p=t.p.filter(o=>o[4]>=0);for(let o of t.c)o[4]=Math.max(0,o[4]-e);if(t.c=t.c.filter(o=>!o[5]),(t.nc-=e)<=0&&(t.nc=3.2,t.c.length<3)){let o;for(let l=0;l<9&&(o={x:ce(-2.3,2.3),z:ce(ts+.4,Gn-.4)},Js("pistolets",o),!(Math.hypot(o.x,o.z-Jt)<t.r-.3));l++);t.c.push([++t.id,Math.random()*4|0,+o.x.toFixed(2),+o.z.toFixed(2),.9,0])}return s>24&&(t.r===9&&(t.r=4.3,i.dit("zone",{},"choc",1),i.ev(["zone"])),t.r=Math.max(1,t.r-e*.19)),je.filter(o=>t.v[o]>0).length<=1},bot(i,e,t){var a;let n=i.mg,s=(a=i.bot)[e]||(a[e]={t:ce(.2,.8),va:1,x:ce(-2,2),z:ce(-3,1)});if(n.v[e]<=0)return;s.t-=t;let r=Math.hypot(n.x[e],n.z[e]-Jt)>n.r-.3;if((s.t<0||r&&!s.va)&&(s.va=!s.va||r?1:0,s.t=s.va?ce(.4,1):ce(.6,1.5),s.va)){let o=n.c[0];r?(s.x=ce(-.6,.6),s.z=Jt+ce(-.8,.8)):o&&Math.random()<.6?(s.x=o[2],s.z=o[3]):(s.x=ce(-ki,ki),s.z=ce(ts,Gn))}s.va&&ja(i,e,s.x,s.z,this.vitesse(i,e)*.9*t)},fin(i){let e=i.mg;return Ec(je.map(t=>e.v[t]>0?10+e.v[t]:e.o[t]))}},sumo:{nom:"Sumo de comptoir",court:"SUMO",mode:"ffa",duree:40,vif:!0,pousse:!0,nerveux:!0,V:3.63,REP:16,regle:()=>"Glisse pour avancer, rel\xE2che pour CHARGER ! Pousse les autres hors de la table, elle r\xE9tr\xE9cit.",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],vx:[0,0,0,0],vz:[0,0,0,0],ch:[0,0,0,0],o:[0,0,0,0],ko:0,r:2.75};gi(je).forEach((t,n)=>{e.x[t]=Math.sin(n*Math.PI/2+.78)*1.7,e.z[t]=Jt+Math.cos(n*Math.PI/2+.78)*1.7}),i.bot={}},entree(i,e,t){i.mg.v[e]&&this.manche(i,e,+t[4]||0,+t[5]||0)},manche(i,e,t,n){var o,l;let s=i.mg,r=(o=i.bot)[l="s"+e]||(o[l]={x:0,z:0,lx:0,lz:-1}),a=Math.hypot(t,n);a>1&&(t/=a,n/=a),a>.3&&(r.lx=t/Math.min(a,1),r.lz=n/Math.min(a,1)),a<.1&&Math.hypot(r.x,r.z)>.3&&s.ch[e]<=0&&(s.vx[e]+=r.lx*6.6,s.vz[e]+=r.lz*6.6,s.ch[e]=1.6,i.ev(["charge",e])),r.x=t,r.z=n},pas(i,e,t,n){let s=1-Math.exp(-this.REP*n);i.wx=(i.wx||0)+(e*this.V-(i.wx||0))*s,i.wz=(i.wz||0)+(t*this.V-(i.wz||0))*s},tick(i,e){let t=i.mg,n=je.filter(r=>t.v[r]),s=r=>{var a,o;return(a=i.bot)[o="s"+r]||(a[o]={x:0,z:0,lx:0,lz:-1})};t.r=Math.max(.75,t.r-e*(t.r>2?.045:.062));for(let r of n){let a=s(r);t.ch[r]=Math.max(0,t.ch[r]-e),this.pas(a,a.x,a.z,e);let o=Math.exp(-4.65*e);t.vx[r]*=o,t.vz[r]*=o,t.x[r]+=(t.vx[r]+a.wx)*e,t.z[r]+=(t.vz[r]+a.wz)*e}for(let r of n)for(let a of n)if(a>r){let o=t.x[a]-t.x[r],l=t.z[a]-t.z[r],c=Math.hypot(o,l)||.01;if(c>.86)continue;o/=c,l/=c;let u=(.86-c)/2;t.x[r]-=o*u,t.z[r]-=l*u,t.x[a]+=o*u,t.z[a]+=l*u;let h=s(r),f=s(a),p=(t.vx[r]+h.wx-t.vx[a]-f.wx)*o+(t.vz[r]+h.wz-t.vz[a]-f.wz)*l;if(p>0){let v=t.ch[r]>1.1,y=t.ch[a]>1.1,x=p*.7+.75,m=v&&!y?.35:y&&!v?1.5:1,_=2-m<.6||y&&!v?.35:v&&!y?1.5:1;t.vx[r]-=o*x*m,t.vz[r]-=l*x*m,t.vx[a]+=o*x*_,t.vz[a]+=l*x*_,p>2.4&&i.ev(["choc",r,(t.x[r]+t.x[a])/2,(t.z[r]+t.z[a])/2]),i.bot["d"+r]=[a,i.clock],i.bot["d"+a]=[r,i.clock]}}for(let r of n)if(Math.hypot(t.x[r],t.z[r]-Jt)>t.r+.1){t.v[r]=0,t.o[r]=++t.ko,i.ev(["chute",r]);let a=i.bot["d"+r],o=a&&i.clock-a[1]<2.5?a[0]:void 0;i.dit(o!==void 0?"chute":"seulchute",{a:r,b:o??r},"rire",1)}return je.filter(r=>t.v[r]).length<=1},bot(i,e,t){var o;let n=i.mg,s=(o=i.bot)[e]||(o[e]={t:ce(.3,1),x:0,z:0});if(!n.v[e])return;s.t-=t;let r=Math.hypot(n.x[e],n.z[e]-Jt)/n.r;if(s.t<0){if(s.t=ce(.25,.6),r>.72)s.x=-n.x[e],s.z=Jt-n.z[e];else{let c=Yt(e).filter(u=>n.v[u]).sort((u,h)=>Math.hypot(n.x[u]-n.x[e],n.z[u]-n.z[e])-Math.hypot(n.x[h]-n.x[e],n.z[h]-n.z[e]))[0];if(c===void 0)return;s.x=n.x[c]-n.x[e],s.z=n.z[c]-n.z[e],n.ch[e]<=0&&Math.hypot(s.x,s.z)<1.5&&Math.random()<.5&&(this.manche(i,e,s.x,s.z),this.manche(i,e,0,0),s.x=s.z=0,s.t=.35)}let l=Math.hypot(s.x,s.z)||1;s.x*=.75/l,s.z*=.75/l}let a=i.bot["s"+e];s.x||s.z||!a?this.manche(i,e,s.x,s.z):a.x=a.z=0},fin:i=>Ec(je.map(e=>i.mg.v[e]?10:i.mg.o[e]))},babyfoot:{nom:"Le babyfoot",court:"BABYFOOT",mode:"duo",duree:60,vif:!0,nerveux:!0,BUTS:3,regle:()=>"Un au but, un \xE0 l'attaque. Glisse pour bouger, rel\xE2che pour TIRER ! Le premier \xE0 3 buts gagne.",init(i){let e=[0,0,0,0];for(let t of[0,1])e[rn(je.filter(n=>i.eq[n]===t))]=1;i.mg={g:e,x:[0,0,0,0],z:je.map(t=>Ot+(i.eq[t]?-1:1)*(e[t]?2.5:-1.35)),b:[0,Ot,0,0],s:[0,0],k:[0,0,0,0],d:-1,p:0,v:[1,1,1,1]},i.bot={ox:[0,0,0,0],vx:[0,0,0,0],cd:[0,0,0,0]},this.engage(i,Math.random()<.5?0:1)},engage(i,e){let t=i.mg;t.b=[ce(-.5,.5),Ot,ce(-1.2,1.2),e?-2:2],t.p=0,t.d=-1},vitesse:(i,e)=>i.mg.g[e]?3.3:3,cadre(i,e,t){let n=i.mg.g[e]?1.3:.8;return t.x=Ut(t.x,-n,n),t.z=i.mg.z[e],t},entree(i,e,t){i.mg.x[e]=this.cadre(i,e,{x:+t[0]||0}).x},action(i,e,t){let n=i.mg;t.k!=="t"||n.p||i.bot.cd[e]>0||(n.k[e]=.26,i.bot.cd[e]=.5,i.ev(["frappe",e]))},tick(i,e){let t=i.mg,n=i.bot,s=t.b;for(let a of je)t.k[a]=Math.max(0,t.k[a]-e),n.cd[a]-=e,n.vx[a]=n.vx[a]*.6+Ut((t.x[a]-n.ox[a])/e,-4,4)*.4,n.ox[a]=t.x[a];if(t.p){if(t.p-=e,t.p<=0){if(Math.max(...t.s)>=this.BUTS)return!0;this.engage(i,n.e)}return}for(let a=0;a<4;a++){let o=e/4,l=s[1];s[0]+=s[2]*o,s[1]+=s[3]*o,Math.abs(s[0])>vi-.2&&(s[0]=Math.sign(s[0])*(vi-.2),s[2]*=-.8,Math.abs(s[2])>1.5&&i.ev(["bande"]));let c=s[1]-Ot,u=c>0?0:1;if(Math.abs(c)>Wn-.2)if(Math.abs(s[0])<Vi){if(Math.abs(c)>Wn+.1){let h=1-u,f=t.d>=0&&i.eq[t.d]!==h,p=t.d>=0?t.d:je.find(v=>i.eq[v]===h);t.s[h]++,t.w=h,t.p=t.s[h]>=this.BUTS?1.8:2.4,n.e=u,s[2]=s[3]=0,i.ev(["but",h,p]),i.dit(f?"csc":"but",{a:p},f?"rire":"joie",1);return}}else s[1]=Ot+Math.sign(c)*(Wn-.2),s[3]*=-.7,i.ev(["bande"]);for(let h of je)for(let f of t.g[h]?[0]:Ya){let p=i.eq[h]?1:-1,v=s[0]-t.x[h]-f,y=(s[1]-t.z[h])*p,x=(l-t.z[h])*p;if(t.k[h]>0&&y>-.4&&y<.85&&Math.abs(v)<.62){let m=Ot+p*Wn;s[3]=p*8,s[2]=Ut((Ut(v*2.3,-1,1)*Vi*1.15-s[0])*8/Math.abs(m-s[1])+n.vx[h]*.3,-7,7),t.k[h]=0,t.d=h,i.ev(["tape",h,s[0],s[1]])}else s[3]*p<0&&x>=.28&&y<.28&&Math.abs(v)<.48&&(s[1]=t.z[h]+p*.28,s[3]=p*Math.max(1.8,Math.abs(s[3])*.4),s[2]=Ut(s[2]*.5+v*3+n.vx[h]*.35,-3,3),t.d=h,i.ev(["bande"]))}}let r=Math.exp(-.28*e);s[2]*=r,s[3]*=r,Math.abs(s[3])<1.8&&(s[3]=(Math.sign(s[3])||1)*1.8)},bot(i,e,t){var c;let n=i.mg,s=n.b,r=(c=i.bot)[e]||(c[e]={t:0,e:0,x:0}),a=i.eq[e]?1:-1,o=(s[1]-n.z[e])*a;if(n.p)return;if(r.t-=t,r.t<0){r.t=ce(.14,.3),r.e=ce(-.4,.4);let u=Ut(s[3]*a<0&&o>0?o/-(s[3]*a):0,0,.5),h=s[0]+s[2]*u;Math.abs(h)>vi-.2&&(h=Math.sign(h)*2*(vi-.2)-h),r.x=(n.g[e]?Ut(h,-.95,.95):h-Ya.map(f=>[Math.abs(h-f-n.x[e]),f]).sort((f,p)=>f[0]-p[0])[0][1])+r.e}let l=this.vitesse(i,e)*.62*t;n.x[e]=this.cadre(i,e,{x:n.x[e]+Ut(r.x-n.x[e],-l,l)}).x,o>-.35&&o<.7&&(n.g[e]?[0]:Ya).some(u=>Math.abs(s[0]-n.x[e]-u)<.55)&&Math.random()<t*8&&this.action(i,e,{k:"t"})},fin(i){let[e,t]=i.mg.s;return e===t?Ys():Mc(i,e>t?0:1,Ut(Math.abs(e-t),1,3))}},bouchons:{nom:"Bataille de bouchons",court:"BOUCHONS",mode:"duo",duree:50,vif:!0,PENA:3,RECH:.5,PAUSE:.9,DUEL:.22,regle:()=>"Calculateurs : m\xEAme calcul, le plus rapide gagne un bouchon. Tireurs : rasez votre pyramide avant l'autre !",init(i){let e=[0,0,0,0];for(let t of[0,1])e[rn(je.filter(n=>i.eq[n]===t))]=1;i.mg={c:e,gr:Math.random()*1e5|0,n:0,q:-1,a:0,p:[0,0],u:[2,2],r:[0,0],g:[Qp,Qp],b:[],k:0,f:0,w:0},i.bot={vent:ce(5,8)}},action(i,e,t){let n=i.mg,s=i.eq[e];if(!n.f){if(t.k==="r"&&n.c[e]){if(t.n!==n.n||n.a>0||n.p[s]>0)return;if(t.v===wc(n.gr,n.n)[2]){let r=Number.isFinite(+t.t)?Math.max(.2,+t.t):99,a=i.bot.duel;a?a.i!==e&&r<a.t&&(a.i=e,a.t=r):i.bot.duel={i:e,t:r,r:this.DUEL}}else n.p[s]=this.PENA,i.ev(["erreur",e,s]),Math.random()<.5&&i.dit("calcul",{a:e},"rire",1)}else if(t.k==="t"&&!n.c[e]){let r=+t.x,a=+t.y;if(!Number.isFinite(r+a)||n.u[s]<1||n.r[s]>.12)return;n.u[s]--,n.r[s]=this.RECH;let o=i.bot.avant,l=o&&i.clock-o[1]<.4&&t.w===o[0]?o[0]:n.w;n.b.push([n.k++,s,Ut(r,-2.6,2.6),Ut(a,.2,3.8),0,l]),i.ev(["bouchon",e])}}},tick(i,e){let t=i.mg;if(t.f)return t.f-=e,t.f<=0;let n=i.bot.duel;if(n&&(n.r-=e)<=0){i.bot.duel=null;let s=i.eq[n.i];t.u[s]++,t.q=n.i,t.a=this.PAUSE,i.ev(["juste",n.i,s])}else t.a>0&&(t.a-=e,t.a<=0&&(t.a=0,t.q=-1,t.n++));i.bot.vent=(i.bot.vent??ce(3,6))-e,i.bot.vent<0&&(i.bot.avant=[t.w,i.clock],t.w=t.w?0:rn([-1,1])*Math.round(ce(.45,1.15)*100)/100,i.bot.vent=t.w?ce(5,8):ce(3,6),i.ev(["vent",t.w]),t.w&&Math.random()<.6&&i.dit("vent",{},"choc",1));for(let s of[0,1])t.p[s]=Math.max(0,t.p[s]-e),t.r[s]=Math.max(0,t.r[s]-e);for(let s of t.b){if(s[4]+=e,s[4]<Tc||t.f)continue;let r=s[1],a=-1,o=.3;for(let h=0;h<Za;h++)if(t.g[r]>>h&1){let f=Math.hypot(s[2]+s[5]-Hi[h].x,s[3]-Hi[h].y);f<o&&(o=f,a=h)}if(a<0){i.ev(["rate",r]);continue}let l=Gr(t.g[r]);t.g[r]&=~(1<<a);for(let h=0;h<Za;h++)Hi[h].r&&Hi[h].sous.every(f=>!(t.g[r]>>f&1))&&(t.g[r]&=~(1<<h));let c=l-Gr(t.g[r]),u=je.find(h=>i.eq[h]===r&&!t.c[h]);i.ev(["coupes",u,r,c]),t.g[r]?c>=4&&i.dit("cascade",{a:u},"choc",1):(t.f=1.8,i.dit("pyramide",{a:u},"joie",1))}t.b=t.b.filter(s=>s[4]<Tc)},bot(i,e,t){var a;let n=i.mg,s=i.eq[e],r=(a=i.bot)[e]||(a[e]={t:ce(2.5,4.5)});if(!n.f)if(n.c[e]){if(r.n!==n.n&&(r.n=n.n,r.t=r.T=ce(1.8,4.6)),n.p[s]>0||n.a>0||(r.t-=t,r.t>0))return;r.t=ce(.8,2);let[,o,l]=wc(n.gr,n.n);this.action(i,e,{k:"r",n:n.n,t:r.T,v:Math.random()<.88?l:o.find(c=>c!==l)})}else{if(!n.u[s]||n.r[s]||(r.t-=t,r.t>0))return;r.t=ce(.6,1.6);let o=Hi.filter((c,u)=>n.g[s]>>u&1),l=o[Math.random()*Math.random()*o.length|0];l&&this.action(i,e,{k:"t",x:l.x-n.w*ce(.5,1.2)+ce(-.45,.45),y:l.y+ce(-.42,.42)})}},fin(i){let[e,t]=i.mg.g.map(Gr),n=Math.abs(e-t);return n?Mc(i,e<t?0:1,n>=6?3:n>=3?2:1):Ys()}},corde:{nom:"Tir \xE0 la corde",court:"CORDE",mode:"duo",duree:20,vif:!0,regle:()=>"Mart\xE8le le gros bouton le plus vite possible !",init(i){i.mg={n:[0,0,0,0],p:0,u:[0,0,0,0],a:0},i.bot={}},entree(i,e,t){let n=i.mg,s=t[2]|0,r=n.u[e]+3;if(s>n.n[e]){let a=Math.min(s-n.n[e],Math.max(0,r));n.n[e]=s,this.tire(i,e,a)}},tire(i,e,t){let n=i.mg;n.u[e]-=t,n.p+=(i.eq[e]?1:-1)*t*.019,i.j[e].s.tape+=t},tick(i,e){let t=i.mg;for(let n of je)t.u[n]=Math.min(4,t.u[n]+15*e);if(t.a+=e,t.a>5){t.a=0;let n=t.p<0?0:1;Math.abs(t.p)>.2?i.dit("mene",{t:"Les "+Oh[n],u:Oh[n]},"fou",1):i.dit("serre",{},"choc",1)}return Math.abs(t.p)>=1},bot(i,e,t){var r;let n=(r=i.bot)[e]||(r[e]={n:i.mg.n[e],v:ce(5,7.5)});n.n+=n.v*t*ce(.6,1.4);let s=Math.floor(n.n);s>i.mg.n[e]&&this.entree(i,e,[0,0,s])},fin(i){let e=i.mg,t=e.p<0?0:1;return e.p?Mc(i,t,Math.abs(e.p)>=1?3:Math.abs(e.p)>.35?2:1):Ys()}},telepathie:{nom:"T\xE9l\xE9pathie",court:"T\xC9L\xC9PATHIE",mode:"duo",duree:60,regle:()=>"R\xE9ponds la m\xEAme chose que ton \xE9quipier. Interdit de parler ou de faire des signes !",init(i){i.mg={n:0,pts:[0,0]},this.question(i)},question(i){let e=i.mg;e.q=Nh[yc(i,"t",Nh)],e.r=[-1,-1,-1,-1],e.e="choix",e.t=8,i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;t.k==="r"&&n.e==="choix"&&n.r[e]<0&&s>=0&&s<4&&(n.r[e]=s,i.ev(["urne",e]))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="choix"&&t.r.every(n=>n>=0)&&(t.t=Math.min(t.t,.4)),!(t.t>0))if(t.e==="choix"){t.ok=[0,1].map(o=>{let[l,c]=je.filter(u=>i.eq[u]===o);return t.r[l]>=0&&t.r[l]===t.r[c]?1:0}),t.pts=t.pts.map((o,l)=>o+t.ok[l]),t.e="bilan",t.t=3.6;let n=t.ok[0]===t.ok[1]?t.n%2:t.ok[0]?0:1,s=t.ok[n],[r,a]=je.filter(o=>i.eq[o]===n);i.ev(["accord",...t.ok]),i.dit(s?"pareil":"different",{a:r,b:a},s?"fou":"rire",1)}else{if(++t.n>=4)return!0;this.question(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:ce(1,4.5)});n.e==="choix"&&n.r[e]<0&&(s.t-=t)<0&&this.action(i,e,{k:"r",n:Math.random()<.55?0:Math.random()*4|0})},fin(i){let[e,t]=i.mg.pts;return e===t?Ys():Mc(i,e>t?0:1,Math.min(3,Math.abs(e-t)))}}},Ys=()=>({perd:{0:1,1:1,2:1,3:1},gagne:[],egal:1}),Mc=(i,e,t)=>({perd:Object.fromEntries(je.filter(n=>i.eq[n]!==e).map(n=>[n,t])),gagne:je.filter(n=>i.eq[n]===e),net:t===3}),em=i=>({...Ec(i.map(e=>-e)),lb:i.map(e=>e.toFixed(1).replace(".",",")+" %")});function $a(i,e){let t=Yt(i.seul),n=t.filter(e),s=3-n.length;return{perd:Object.fromEntries([...n.map(r=>[r,3]),...s?[[i.seul,s]]:[]]),gagne:s?t.filter(r=>!n.includes(r)):[i.seul],net:!s||s===3,el:n.length}}function Ec(i){let e=Math.max(...i),t=Math.min(...i);if(e===t)return{...Ys(),v:i};let n={},s=je.filter(a=>i[a]===t),r=[...je].sort((a,o)=>i[a]-i[o]);return s.forEach(a=>{n[a]=2}),s.length===1&&i[r[1]]<e&&i[r[1]]<i[r[2]]&&(n[r[1]]=1),{perd:n,v:i,gagne:je.filter(a=>i[a]===e),net:je.filter(a=>i[a]===e).length===1}}var Ac=Object.keys(Qe);var xn=[0,1,2,3],tm=[[0,0,1,1],[0,1,0,1],[0,1,1,0]],Ks={bienvenue:6.5,roue:6,regle:11,compte:3,bilan:5,cadeau:14,boire:20},$h=30,eo=10,Yh=7,Dt=["#2f8dff","#ff4b4b","#2fc95a","#ffc21f"],_i=["#ff8a1f","#a94bff"],nm=10;function q_(){let i=gi(xn),e=gi(tm),t=[],n=[],s=0,r=0;for(let a of gi([...Object.keys(Qe),"+2","+5"])){if(t.length===nm)break;if(a[0]==="+"){n.push(+a);continue}let o=Qe[a].mode;t.push({jeu:a,seul:o==="solo"?i[s++%4]:-1,eq:o==="duo"?e[r++%3]:null,plus:n}),n=[]}return t}var X_=()=>({bu:0,donne:0,passe:0,faux:0,voix:0,creme:0,bombe:0,tape:0,ment:0,tir:0,pris:0,deb:0,pts:0}),j_=i=>({pid:i.pid,nom:i.nom,perso:i.perso,bot:i.bot?1:0,parti:0,soft:i.soft?1:0,cul:0,qd:0,ack:0,pret:0,s:X_()}),Qs=class i{constructor(e,t={}){this.S={n:0,ph:"bienvenue",left:Ks.bienvenue,r:-1,nb:nm,prog:q_(),j:e.map(j_),jeu:"",seul:-1,eq:null,mg:null,res:null,du:[0,0,0,0],fait:[0,0,0,0],pf:[0,0,0,0],plus:0,or:[],cad:null,dire:{n:0,t:"",m:"fou"},evs:[],evn:0,vu:t.vu||(t.vu={}),joue:{},clock:0,ditA:0,att:0},this.lier(t),this.dit("bienvenue",{a:0,b:1},"fou")}static reprend(e,t={}){let n=Object.create(i.prototype);return n.S=e,n.lier(t),n}lier(e){let t=this.S;for(let[n,s]of Object.entries({ev:r=>{t.evs.push([++t.evn,...r]),t.evs.length>16&&t.evs.shift()},dit:(...r)=>this.dit(...r),bot:{}}))Object.defineProperty(t,n,{value:s,enumerable:!1,writable:!0,configurable:!0});this.recent=e.dit||(e.dit={})}nom(e){return this.S.j[e].nom}dit(e,t={},n="fou",s=0){let r=this.S;if(s&&r.clock-r.ditA<Math.min(4.5,this.lire()))return;let a=Hp[e],o=this.recent[e]=(this.recent[e]||[]).filter(u=>a.includes(u));o.length>=a.length&&o.splice(0,o.length-(a.length>>1));let l=rn(a.filter(u=>!o.includes(u)));o.push(l);let c={...t};for(let u of["a","b"])typeof t[u]=="number"&&(c[u]=this.nom(t[u]));t.g&&(c.g=mi(t.g)),r.dire={n:r.dire.n+1,t:l.replace(/\{(\w)\}/g,(u,h)=>c[h]??"").replace(/^./,u=>u.toUpperCase()),m:n},r.ditA=r.clock}lire(){return 1.2+this.S.dire.t.length/16}va(e,t=Ks[e]){let n=this.S;n.ph=e,n.left=t,n.att=0;for(let s of n.j)s.pret=0}choisit(e){let t=this.S;if(t.r=Math.min(t.nb-1,Math.max(0,t.r)),e[0]==="+")return t.prog[t.r].plus=[+e],t.r--,this.manche();let n=Qe[e].mode;Object.assign(t.prog[t.r],{jeu:e,seul:n==="solo"?Math.random()<.5?0:1+Math.random()*3|0:-1,eq:n==="duo"?rn(tm):null,plus:0}),t.r--,this.manche()}humain(e){let t=this.S.j[e];return!t.bot&&!t.parti}assoiffes(){let e=this.S;return xn.filter(t=>(e.du[t]||e.or.includes(t))&&!e.fait[t])}tousPrets(){return xn.every(e=>!this.humain(e)||this.S.j[e].pret)}verres(){let e=this.S;e.du=[0,0,0,0],e.fait=[0,0,0,0],e.pf=[0,0,0,0],e.or=[]}manche(){let e=this.S;if(e.r++,e.r>=e.nb)return e.cad=e.res=e.mg=null,e.plus=0,this.verres(),this.culsec();e.suite=[].concat(e.prog[e.r].plus||[]),this.suite()}suite(){let e=this.S;e.plus=e.suite?.shift()||0,this.tourne()}tourne(){let e=this.S,t=e.prog[e.r];e.cad=e.res=e.mg=null,this.verres(),Object.assign(e,{jeu:t.jeu,seul:t.seul,eq:t.eq}),this.va("roue"),this.dit(e.r===e.nb-1?"finale":"roue",{a:Math.random()*4|0})}regle(){let e=this.S,t=Qe[e.jeu],n=t.mode==="solo"?{a:e.seul}:t.mode==="duo"?{a:xn.find(s=>!e.eq[s]),b:xn.filter(s=>!e.eq[s])[1]}:{a:Math.random()*4|0};this.va("regle",e.joue[e.jeu]?9:Ks.regle),this.dit(t.mode==="solo"&&Math.random()<.3?"seul":e.jeu,n),e.joue[e.jeu]=1}bilan(){let e=this.S,t=Qe[e.jeu],n=e.res=t.fin(e),s=gi(Object.keys(n.perd).map(Number));if(this.va("bilan"),n.v&&(n.rg=n.v.map(r=>1+n.v.filter(a=>a>r).length),!n.lb&&e.mg.pts&&(n.lb=e.mg.pts.map(r=>r+(Math.abs(r)>1?" pts":" pt")))),s.forEach(r=>{e.du[r]=n.perd[r]}),n.gagne.forEach(r=>{e.j[r].s.pts+=t.mode==="solo"&&r===e.seul?2:1}),e.ev(["fin"]),n.egal)this.dit("egalite",{g:1},"rire");else if(e.jeu==="vote"&&s.length)this.dit(s.length>1?"perdvotes":"perdvote",{a:s[0],g:n.perd[s[0]]},"rire");else if(!s.length)this.dit("personne",{},"choc");else if(t.mode==="solo")n.gagne.includes(e.seul)?this.dit(s.length===3?"seulgagne":"gagne1",{a:e.seul}):this.dit(n.el?"seulmoitie":"seulperd",{a:e.seul,g:n.perd[e.seul]},"rire");else if(t.mode==="duo")this.dit("equipe",{a:n.gagne[0],b:n.gagne[1]});else if(s.length===1||n.gagne.length!==1||Math.random()<.5){let r=s.sort((a,o)=>n.perd[o]-n.perd[a])[0];this.dit("perd1",{a:r,g:n.perd[r]},"rire")}else this.dit("gagne1",{a:n.gagne[0]});e.left=Math.min(7,Math.max(n.v?6:e.left,this.lire())),e.r===e.nb-1&&(e.left=8),n.gagne.length&&!n.egal&&Math.random()<(n.net?.8:.3)&&(e.cad={q:rn(n.gagne),n:1+(Math.random()<.5?1:0),d:[0,0,0,0]})}boire(){let e=this.S;if(!e.du.some(t=>t))return this.manche();if(this.va("boire"),e.plus)this.dit("plus"+e.plus,{},e.plus>2?"choc":"rire");else{let t=xn.filter(n=>e.du[n]&&e.j[n].soft);t.length&&Math.random()<.5?this.dit("soft",{a:rn(t)}):this.dit("boire")}}culsec(){let e=this.S,t=Math.min(...e.j.map(s=>s.s.pts)),n=s=>s.length<2?s.join(""):s.slice(0,-1).join(", ")+" et "+s[s.length-1];e.or=xn.filter(s=>e.j[s].s.pts===t),e.or.forEach(s=>{e.j[s].cul++}),this.va("boire"),e.ev(["or",e.or[0]]),this.dit(e.or.length>1?"culsecs":"culsec",{a:n(e.or.map(s=>this.nom(s)))},"choc")}podium(){let e=this.S;e.r=e.nb;let t=[...xn].sort((r,a)=>e.j[a].s.pts-e.j[r].s.pts||e.j[r].s.bu-e.j[a].s.bu||r-a),n={};for(let[r,a,o,l]of Vp){let c=xn.filter(u=>!n[u]).sort((u,h)=>e.j[h].s[r]-e.j[u].s[r]);c.length&&e.j[c[0]].s[r]>=a&&(n[c[0]]=[o,l])}let s=gi(Wp);for(let r of xn)n[r]||(n[r]=e.j[r].soft&&!Object.values(n).includes(Uh)?Uh:s.pop());e.pod={o:t,t:xn.map(r=>n[r])},this.va("podium",9999),e.ev(["podium"]),this.dit("podium",{a:t[0]})}action(e,t){let n=this.S,s=n.j[e];if(!(!t||typeof t!="object")){if(t.k==="soft"){s.soft=t.v?1:0;return}if(t.k==="pret"){n.ph===t.ph&&(s.pret=1);return}if(n.ph==="jeu")return Qe[n.jeu].action?.(n,e,t);if(n.ph==="cadeau"&&t.k==="offre"&&n.cad.q===e&&n.cad.n>0){let r=t.n|0;if(r<0||r>3||r===e)return;n.cad.n--,n.cad.d[r]++,n.du[r]++,s.s.donne++,n.ev(["offre",e,r]),this.dit("donne",{a:e,b:r},"rire"),n.cad.n||(n.left=Math.min(n.left,3.6));return}if(n.ph==="cadeau"&&t.k==="rien"&&n.cad.q===e){n.cad.n=0,n.left=Math.min(n.left,2.6),this.dit("radin",{a:e});return}if(n.ph==="boire"&&!n.fait[e]&&n.du[e]&&!n.or.length){let r=n.pf[e];if(t.k==="qd"&&!r&&!s.qd){s.qd=1,n.pf[e]={c:t.c?1:0,r:Math.random()<.5?1:0,v:Math.random()<.5?1:0,e:"tourne",t:Yh},n.att=0,this.dit("quitte",{a:e},"choc");return}if(t.k==="donne"&&r&&r.e==="donne"){let a=t.n|0,o=n.du[e];if(a<0||a>3||a===e)return;n.fait[a]&&(n.fait[a]=0,n.du[a]=0,n.pf[a]=0),n.du[a]=Math.min(eo,n.du[a]+o),n.du[e]=0,r.e="fini",r.n=a,n.att=0,s.s.donne+=o,n.ev(["offre",e,a]),this.dit("donne",{a:e,b:a},"rire");return}if(r&&(r.e==="tourne"||r.e==="donne"&&t.k==="bu"))return}if(n.ph==="boire"&&(t.k==="bu"||t.k==="passe")&&!n.fait[e]&&(n.du[e]||n.or.includes(e))){n.fait[e]=t.k==="bu"?1:2,t.k==="bu"?(n.or.includes(e)?s.s.or=1:s.s.bu+=n.du[e],n.ev(["bu",e])):(s.s.passe++,this.dit("passe",{a:e}));return}if(n.ph==="boire"&&t.k==="saute"&&n.att>=$h){let r=this.assoiffes();r.includes(e)||r.forEach(a=>{n.fait[a]=2})}}}entree(e,t){let n=this.S;n.ph==="jeu"&&Array.isArray(t)&&t[3]===n.r&&!(Qe[n.jeu].vitesse&&t[0]===null)&&Qe[n.jeu].entree?.(n,e,t)}tick(e){let t=this.S;if(t.clock+=e,t.ph==="podium"){t.left>9e3&&t.left-e*1<9992?(this.dit("aurevoir"),t.left=8e3):t.left>9e3&&(t.left-=e);return}t.left-=e;for(let n of xn)this.humain(n)||this.robot(n,e);if(t.ph==="jeu"){(Qe[t.jeu].tick(t,e)||t.left<=0)&&this.bilan();return}if(t.ph==="boire")for(let n of xn){let s=t.pf[n];!s||s.e!=="tourne"||(s.t-=e)>0||(t.att=0,s.c===s.r?(s.e="donne",this.dit("quittegagne",{a:n,g:t.du[n]})):(s.e="perdu",t.du[n]=Math.min(eo,t.du[n]*2),this.dit("quitteperd",{a:n,g:t.du[n]},"rire")),t.ev(["piece",n,s.c===s.r?1:0]))}if(t.ph==="boire"){if(this.assoiffes().length){t.left=Ks.boire,t.att+=e;return}t.left=Math.min(t.left,t.fait.includes(1)?4.6+.7*Math.max(0,...t.du.map((n,s)=>t.fait[s]===1?n-3:0)):1.6),t.left<=0&&(t.or.length?this.podium():t.plus?this.suite():this.manche());return}if(t.ph==="regle"&&this.tousPrets()&&(t.left=Math.min(t.left,.3)),!(t.left>0))if(t.ph==="bienvenue")this.manche();else if(t.ph==="roue")t.plus?(t.du=[t.plus,t.plus,t.plus,t.plus],this.boire()):this.regle();else if(t.ph==="regle"){let n=Qe[t.jeu];n.direct?(this.va("jeu",n.duree),n.init(t)):(this.va("compte"),n.init(t),t.ev(["compte"]))}else t.ph==="compte"?(this.va("jeu",Qe[t.jeu].duree),t.ev(["go"])):t.ph==="bilan"?t.cad?(this.va("cadeau"),this.dit("cadeau",{a:t.cad.q,g:t.cad.n})):this.boire():t.ph==="cadeau"&&this.boire()}robot(e,t){let n=this.S,s=n.j[e];if(n.ph==="jeu")return Qe[n.jeu].bot(n,e,t);this.rt||(this.rt=[]);let r=n.ph+n.r+n.plus;this.rk!==r&&(this.rk=r,this.rt=xn.map(()=>ce(1.5,4))),!((this.rt[e]-=t)>0)&&(this.rt[e]=ce(1,1.6),n.ph==="cadeau"&&n.cad.q===e&&n.cad.n&&this.action(e,{k:"offre",n:rn(xn.filter(a=>a!==e))}),n.ph==="boire"&&!n.fait[e]&&!s.parti&&n.pf[e]?.e==="donne"?this.action(e,{k:"donne",n:rn(xn.filter(a=>a!==e))}):n.ph==="boire"&&!n.fait[e]&&!s.parti&&!s.qd&&n.du[e]&&!n.or.length&&Math.random()<.15?this.action(e,{k:"qd",c:Math.random()<.5?1:0}):n.ph==="boire"&&this.action(e,{k:!s.parti&&Math.random()<.93?"bu":"passe"}))}};var bi=new ut,Ss=new Rn,Kn=new k,ns=new k,$_=new k,Y_=.4,er=new Oe,Rc=new Cn,Ye=Math.PI,an=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),J_=i=>{let e=Math.sin(i*127.1)*43758.5;return e-Math.floor(e)},Nn=1.5,Vr=["pistolets","aveugle","videur","sumo","babyfoot"],Z_=.94,im=["#ff4b8b","#ffcb2e","#5fe0ff","#7dff8a","#b98bff","#ff8a1f"],rm={chope:{r:.22,h:.52,c:"#ffab1a",mousse:1,g:.55},soft:{r:.18,h:.5,c:"#ff5db1",paille:1,g:.55},shot:{r:.12,h:.26,c:"#ffd34d",g:.42}},yi=(i,e,t)=>(i=Math.max(0,Math.min(1,(i-e)/(t-e))),i*i*(3-2*i)),am=new k(.03,-.36,.15),K_=am.clone().normalize(),sm=am.length(),to=class extends Wt{constructor(e,t){super();let n=this.v=rm[t],{r:s,h:r}=n,a=[["c","#dff4ff",0,-r/2,0,s*2.05,.06,s*2.05]];n.mousse&&a.push(["o","#eaf7ff",s+.07,-.02,0,r*.62,r*.72,.4]),this.add(new Ae(e.cuit("socle"+t,()=>Lt(a,.03)),e.peau)),this.liq=new Ae(e.cuit("liq"+t,()=>{let c=new ui(s*.9,s*.86,r*.86,18);return c.translate(0,r*.43,0),c}),new wr({color:n.c,emissive:n.c,emissiveIntensity:.25})),this.liq.position.y=-r/2+.03,this.add(this.liq),n.mousse&&(this.mou=new Ae(e.cuit("mousse",()=>Lt([["s","#fff",0,.02,0,s*2.05,.15,s*2.05],["s","#fff",-.09,.09,.05,.19,.15,.19],["s","#fff",.08,.1,-.03,.22,.17,.22],["s","#fff7e0",.02,.08,.1,.17,.13,.17]],.025)),e.peau),this.add(this.mou)),n.paille&&this.add(new Ae(e.cuit("paille",()=>Lt([["c","#fff",.06,.16,0,.05,.62,.05,0,0,-.25]],.02)),e.peau));let o=new Ae(e.cuit("verre"+t,()=>new ui(s*1.02,s*.98,r,20,1,!0)),e.vitre),l=new Ae(e.cuit("bord"+t,()=>{let c=new ks(s*1.02,.018,6,22);return c.rotateX(Math.PI/2),c.translate(0,r/2,0),c}),e.blanc);o.renderOrder=2,this.add(o,l),this.niveau(1)}niveau(e){this.n=e,this.liq.visible=e>.03,this.liq.scale.y=Math.max(.03,e),this.mou&&(this.mou.position.y=-this.v.h/2+.03+this.v.h*.86*e,this.mou.scale.set(1,.35+e*.65,1),this.mou.visible=e>.03)}},Q_=[5,10,15,20,25,30],eb=i=>Q_.filter(e=>i>=e).length,Cc=class{constructor(e,t){this.g=new Wt,this.p={};for(let n in t){let s=this.p[n]=new Ae(t[n].geo,e.peau);s.position.set(...t[n].p),this.g.add(s)}this.R=e,e.scene.add(this.g),this.o=new Ae(e.geo("ombre"),e.ombre),this.o.rotation.x=-Ye/2,e.scene.add(this.o),this.t=Math.random()*9,this.cote=0,this.x=this.z=this.y=0,this.a=0,this.saut=0,this.pose="",this.neuf=!0,this.e=1}tient(e){this.quoi!==e&&(this.quoi=e,this.objet&&this.p.armR.remove(this.objet),this.objet=null,this.avale=!1,this.verre&&(this.g.remove(this.verre),this.verre.liq.material.dispose(),this.verre=null,this.p.armR.position.set(...this.epaule),this.p.armR.scale.setScalar(1)),this.mst&&(this.mst.visible=!1),this.bt=null,rm[e]?(this.epaule||(this.epaule=this.p.armR.position.toArray()),this.g.add(this.verre=new to(this.R,e))):e&&(this.objet=new Ae(this.R.geo(e),this.R.mat),this.objet.position.set(.04,-.3,.4),this.p.armR.add(this.objet)))}masque(e){if(this.mk!==e){if(this.mk=e,e){let t=this.R.geo(e);this.cr||(this.cr=new Ae(t,this.R.mat),this.p.body.add(this.cr)),this.cr.geometry=t}this.cr&&(this.cr.visible=!!e)}}pompette(e,t,n){if(!e&&!this.jo)return;let s=this.R;if(!this.jo){this.jo=[-1,1].map(a=>{let o=new Ae(s.cuit("joue",()=>Lt([["q","#ff4f7f",0,0,0,.25,.17,.09,0,0,0,1],["q","#ffb3c8",-.05,.035,.035,.07,.045,.03,0,0,0,1]],0)),s.peau);return o.position.set(a*.37,1.29,.375),o.rotation.y=a*.7,this.p.body.add(o),o}),this.nz=new Ae(s.cuit("nezR",()=>Lt([["q","#ff3b4e",0,0,0,.17,.15,.13],["q","#fff",-.03,.035,.05,.045,.04,.03,0,0,0,1]],.02)),s.peau),this.nz.position.set(0,1.36,.56),this.p.body.add(this.nz),this.et=new Wt;for(let a=0;a<4;a++){let o=new Ae(s.cuit("etoileT",()=>Lt([["p","#ffe03b",0,.07,0,.2,.2,.1],["p","#ffe03b",0,-.07,0,.2,.2,.1,3.14]],.03)),s.mat);this.et.add(o)}this.g.add(this.et),this.jk=this.ek=0}this.jk=an(this.jk,e?.75+e*.2:0,5,n);let r=this.jk*(1+Math.sin(t*3)*.05*e);for(let a of this.jo)a.visible=r>.05,a.scale.setScalar(r||.01);this.nz.visible=e>2&&!this.mort&&!this.sucre,this.ek=an(this.ek,e>3?1:0,6,n),this.et.visible=this.ek>.05,this.et.visible&&this.et.children.forEach((a,o)=>{let l=t*2.6+o*Ye/2;a.position.set(Math.cos(l)*.78,2.3+Math.sin(l*2)*.07,Math.sin(l)*.6),a.rotation.y=t*4+o,a.scale.setScalar(this.ek)})}os(e,t){if(!!this.mort===e)return;this.mort=e;let n=this.geos||(this.geos=Object.fromEntries(Object.entries(this.p).map(([r,a])=>[r,a.geometry]))),s=e&&Br("os",t);for(let r in this.p)this.p[r].geometry=e?s[r].geo:n[r];this.R.gerbe?.(this.x,this.y+.7,this.z+.9,["#fff","#d8ccf5"],16,3,.3)}libere(){this.R.scene.remove(this.g,this.o)}anime(e,t){this.neuf&&(this.x=t.x,this.z=t.z,this.y=t.y||0,this.a=t.a||0,this.neuf=!1);let n=this.x,s=this.z,r=t.colle?400:t.direct?40:t.vif?30:t.vite?20:t.suivi?16:11;this.x=an(this.x,t.x,r,e),this.z=an(this.z,t.z,r,e),this.y=an(this.y,t.y||0,10,e);let a=Math.hypot(this.x-n,this.z-s)/Math.max(e,.001);this.v=an(this.v||0,a,14,e);let o=this.v>.5,l=t.a||0;o&&!t.fixe&&(l=Math.atan2(this.x-n,this.z-s)),this.a+=Math.atan2(Math.sin(l-this.a),Math.cos(l-this.a))*(1-Math.exp(-12*e)),this.t+=e;let c=this.t,u=this.p,h=u.armL.rotation,f=u.armR.rotation,p=u.body,v=u.legL.rotation,y=u.legR.rotation,x=[0,0,.18],m=[0,0,-.18],_=[0,0,0],A=0,T=0,C=0,b=1+Math.sin(c*3.2)*.018,d=t.pose;if(o){let H=Math.sin(c*15)*Math.min(1,this.v/2.5);A=H,T=-H,x[0]=-H*1.1,m[0]=H*1.1,_[0]=.14,C=Math.abs(Math.cos(c*15))*.1}else if(d==="joie"){let H=Math.abs(Math.sin(c*6.5));C=H*.55,x=[-2.9+H*.3,0,.4],m=[-2.9+H*.3,0,-.4],b=1+(H-.4)*.13,A=-H*.4,T=H*.3}else d==="triste"&&(_[0]=.34+Math.sin(c*2)*.03,x[0]=m[0]=.1,b=.94);let g=null,M=0;if(this.verre)if(g={x:.62,y:.86+Math.sin(c*3)*.015,z:.52,i:0,p:0},d==="boit"){let H=Math.max(1,t.gorgees||1),te=this.verre.v.g,le=1.05,Ee=le+H*te,J=this.bt===null||this.bt===void 0?0:this.bt;!J&&this.bt!==0&&(this.gl=0),this.bt=J+e;let ne=this.bt;this.avale=ne<Ee+2.1;let Me=yi(ne,.1,.42)*(1-yi(ne,.66,le)),Pe=yi(ne,.66,le)*(1-yi(ne,Ee,Ee+.32)),fe=Math.max(0,Math.min(H,(ne-le)/te)),Ve=ne>le&&ne<Ee?Math.sin(fe%1*Ye):0,_t=yi(ne,Ee+.75,Ee+1)*(1-yi(ne,Ee+1.7,Ee+2));g.x+=Me*.1-Pe*.62,g.y+=Me*.95+Pe*.22,g.z+=-Me*.12+Pe*.3,M=Pe*1.02,g.i=-Me*.2,g.p=-Pe*(.72+.62*(fe/H)),this.verre.niveau(1-fe/H*.98),_[0]=-Pe*(.13+.17*(fe/H))-Ve*.035,x=[-Me*.4,0,.18+Me*.5],b=1+Me*.07+Ve*.05-yi(ne,0,.1)*(1-yi(ne,.1,.3))*.1,Math.floor(fe+.5)>this.gl&&ne<Ee&&(this.gl=Math.floor(fe+.5),this.R.glou?.(this,this.gl===1&&H===1?"Glou !":["Glou","Glou glou","GLOU !"][Math.min(2,this.gl-1)]));let Ne=yi(ne,Ee+.25,Ee+.42)*(1-yi(ne,Ee+.72,Ee+.92));Ne>.01&&(x=[-2.05*Ne,.75*Ne,.2+Math.sin(ne*26)*.13*Ne]),this.verre.v.mousse&&(this.mst||(this.mst=new Ae(this.R.cuit("moustache",()=>Lt([["s","#fff",-.13,1.29,.55,.3,.13,.13,0,0,.25],["s","#fff",.13,1.29,.55,.3,.13,.13,0,0,-.25],["s","#fff",0,1.31,.57,.2,.14,.13]],.02)),this.R.peau),u.body.add(this.mst)),this.mst.visible=ne>le+.3&&ne<Ee+.62),_t>0?(C=Math.abs(Math.sin((ne-Ee-.75)*6))*.34*_t,g.y+=_t*.8,g.x+=_t*.14,x=[-2.7*_t,0,.4],b=1+_t*.05,this.aah||(this.aah=1,this.R.glou?.(this,"Aaaah !",1))):ne<Ee&&(this.aah=0),this.quoi==="shot"&&ne>Ee+.1&&ne<Ee+.7&&(_[2]=Math.sin(ne*48)*.07),t.boucle&&ne>Ee+3.4&&(this.bt=null,this.verre.niveau(1))}else{this.avale=!1,this.bt=null;let H=t.niveau??1;this.verre.n!==H&&this.verre.niveau(H);let te=this.lv=an(this.lv||0,t.leve||0,18,e);_[2]=Math.sin(c*2)*.05*(1-te),te>.01&&(g.x-=te*.52,g.y+=te*.3,g.z+=te*.24,M=te*1.02,g.p=-te*(.72+.62*(1-H)),_[0]=-te*(.13+.17*(1-H))-Math.abs(Math.sin(c*7))*.035*te)}else if(d==="boit")m=[-1.1,0,0];else if(d==="tient")m=[-1.15+Math.sin(c*3)*.06,0,0],_[2]=Math.sin(c*2)*.05;else if(d==="parle")x=[-.9-Math.sin(c*7.3)*.5,0,.5+Math.sin(c*5.1)*.35],m=[-1.75,.5,.35+Math.sin(c*9)*.05],_=[Math.sin(c*8)*.05,Math.sin(c*3.1)*.22,Math.sin(c*4.7)*.08],C=Math.abs(Math.sin(c*7.3))*.08;else if(d==="pret")_[0]=.2,x[0]=m[0]=-.9,x[2]=.3,m[2]=-.3,b=.95+Math.sin(c*9)*.02;else if(d==="tire"){let H=Math.sin(c*13);x=m=[-1.5,0,0],_[0]=-.42+H*.09,A=.55,T=-.25+H*.15}else d==="pense"?(m=[-2.1,.4,.5],_[2]=Math.sin(c*1.7)*.09):d==="vise"?(m=[-2.4,0,-.1],x=[-1.1,0,.1],_[1]=-.25):d==="assis"&&(A=T=-1.45,C=-.05,x[0]=m[0]=-.45);t.bras==="arme"?m=[-1.5,0,0]:t.bras==="porte"?x=m=[-2.95,0,0]:t.bras==="avant"&&(x=[-1.45+Math.sin(c*5)*.15,0,.1],m=[-1.45-Math.sin(c*5)*.15,0,-.1]),t.sonne&&(_[2]=Math.sin(c*22)*.16,x=m=[-.3,0,0]),this.geste>0&&(this.geste-=e,m=[-2.6+(1-this.geste/.32)*2.4,0,0],_[0]=.25),this.saut>0&&(this.saut-=e,C+=Math.sin(Math.max(0,this.saut)/.4*Ye)*.8);let S=1-Math.exp(-(o?30:16)*e),R=(H,te)=>{H.x+=(te[0]-H.x)*S,H.y+=(te[1]-H.y)*S,H.z+=(te[2]-H.z)*S};R(h,x),R(p.rotation,_);let P=this.niv>4,L=Math.min(4,this.niv||0),N=!o&&d!=="boit"&&!P;this.pompette(this.mort?0:L,c,e);let z=0,W=0;this.tb=P?Math.min(1.6,(this.tb||0)+e):Math.max(0,Math.min(.5,this.tb||0)-e*1.4);let F=this.tb,j=P?F<.5?(F/.5)**2:1-Math.abs(Math.sin((F-.5)*5.5))*.1*Math.max(0,1.1-F):yi(F,0,.5);if(P){let H=Math.sin(c*1.6);C=0,d!=="boit"&&(_=[0,0,0]),x=[-.15,0,1.25+H*.06],m=[-.15,0,-1.25-H*.06],A=-.12,T=.1,b=1+H*.035;let te=(c*.16+this.cote*.2)%1;te<.16&&(m=[-1.5+Math.sin(te*90)*.25,0,-.5]),this.zz=(this.zz??1)-e,this.zz<0&&d!=="boit"&&(this.zz=2.6+Math.random()*1.6,this.R.glou?.(this,Math.random()<.25?"Hic\u2026":"Zzz\u2026"))}if(L&&this.sucre){if(N){let H=Math.abs(Math.sin(c*(4+L)));C+=H*.05*L,_[2]+=Math.sin(c*(4+L))*.03*L}}else if(L>1&&N){let H=L-1,te=c*(1.25+L*.08);if(_[2]+=Math.sin(te)*.07*H,_[0]+=Math.sin(te*.73+1)*.035*H,L>2){let le=Math.sin(c*5)*(.25+.1*L);z=Math.sin(te)*.09*H,W=Math.sin(te*.73)*.05*H,d!=="joie"&&(A+=le,T-=le,this.verre||(x=[-.35+Math.sin(te+1)*.5,0,1.15+Math.sin(te)*.35],m=[-.35-Math.sin(te+1)*.5,0,-1.15+Math.sin(te)*.35]))}}if(L>1&&N&&(this.hic=(this.hic??1+Math.random()*4)-e,this.hic<0&&(this.hic=(this.sucre?6:8.5-L)+Math.random()*3,this.hoq=.3,this.R.glou?.(this,this.sucre?"Youhou !":L>3?"HIC !":"Hic !"))),this.hoq>0){this.hoq-=e;let H=Math.sin(Math.max(0,this.hoq)/.3*Ye);C+=H*.22,b+=H*.09}if(g){let H=this.verre,te=1-Math.exp(-22*e),le=this.sv||(this.sv={...g});for(let Pe in g)le[Pe]+=(g[Pe]-le[Pe])*te;H.position.set(le.x,le.y,le.z).applyEuler(p.rotation),H.rotation.set(le.p+p.rotation.x,0,le.i);let Ee=this.epaule,J=Kn.set(this.verre.v.r+.06,-.03,0).applyEuler(H.rotation).add(H.position).sub(ns.set(...Ee)),ne=J.length(),Me=Math.min(1.25,Math.max(1,ne/sm));J.divideScalar(ne||1),u.armR.quaternion.setFromUnitVectors(K_,J),u.armR.scale.setScalar(Me),u.armR.position.set(Ee[0],Ee[1],Ee[2]).addScaledVector(J,Math.max(-.12,ne-sm*Me))}else this.sv=null,R(f,m);v.x+=(A-v.x)*S,y.x+=(T-y.x)*S,this.cligne===void 0&&(this.cligne=1),this.sq=an(this.sq||1,b,20,e),this.e=an(this.e,t.e||1,9,e),this.g.position.set(this.x+z-this.cote*j*.95*this.e,this.y+C*this.e+j*.42*this.e,this.z+W+j*(t.devant??.8+this.cote*.5)),this.ch=j,this.tour=an(this.tour||0,M,14,e),this.g.rotation.set(-1.45*j,this.a+this.tour*(1-j)-this.cote*1.2*j,0,"YXZ"),j>.01&&this.g.rotateY(this.cote*.6*j);let X=this.e;this.g.scale.set(X/Math.sqrt(this.sq),X*this.sq,X/Math.sqrt(this.sq)),this.g.visible=!t.cache,this.o.visible=!t.cache,this.o.position.set(this.x,(this.y||0)+(t.sol||.025),this.z+j*(t.devant??.6)),this.o.scale.setScalar(X*(1.25-Math.min(.6,C*.5))),this.o.scale.x*=1+j*.8}},Pc=class{constructor(e){let t=this.r=new fc({canvas:e,antialias:!0});this.scene=new Er,this.scene.background=new Oe("#2b1250"),this.scene.fog=new da("#2b1250",22,48),this.cam=new fn(38,.5,1,70),this.scene.add(new Ar("#ffffff","#a07fd0",2.35));let n=new Rr("#fff1d0",1.7);n.position.set(-4,9,7),this.scene.add(n),this.mat=new wr({vertexColors:!0}),this.peau=new Hs({vertexColors:!0,shininess:38,specular:"#4a4658"}),this.peau.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float lis = pow(1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), 2.6); outgoingLight += (diffuseColor.rgb * .75 + .12 * step(.12, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)))) * lis * smoothstep(-.35, .7, vNormal.y);
#include <opaque_fragment>`)},this.vitre=new Hs({color:"#dff4ff",transparent:!0,opacity:.3,shininess:90,specular:"#ffffff",side:Tn,forceSinglePass:!0,depthWrite:!1}),this.blanc=new zt({color:"#f4fbff"}),this.ombre=new zt({color:"#160a30",transparent:!0,opacity:.34,depthWrite:!1}),this.geos=new Map,this.max=Math.min(devicePixelRatio||1,2.6),this.pr=this.max,this.ft=16,this.lent=0,this.j=[],this.cle=[],this.time=0,this.fx=[],this.pies=new Map,this.vue={x:0,y:2.6,z:0,w:5.6,h:6,a:.16},this.cv=null,this.secousse=0,this.plateau(),this.arenes(),this.effets(),this.kader=new Cc(this,Br("kader")),this.fermee=this.kader.p.body.geometry,this.ouverte=Br("kaderO").body.geo,this.taille(),addEventListener("resize",()=>this.taille()),this.aMesurer=!1,window.ResizeObserver&&new ResizeObserver(()=>{this.aMesurer=!0}).observe(e),this.prepare()}prepare(){let e=new Wt;e.add(new to(this,"chope"),new Bn(new ci(1,1,1),new zt,1),...[this.clair(this.mat),this.clair(this.peau),this.creux=Object.assign(this.mat.clone(),{colorWrite:!1,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1})].map(t=>new Ae(this.balle.geometry,t))),this.scene.add(e),this.r.compile(this.scene,this.cam),this.scene.remove(e),this.modeleVerre=e,this.aFaire=[...Object.keys(Ih).map(t=>()=>this.geo(t)),...["soft","shot"].map(t=>()=>new to(this,t).liq.material.dispose())]}clair(e){let t=e.clone();return t.onBeforeCompile=e.onBeforeCompile,t.transparent=!0,t}voile(e,t){if(t>.98){e.voilee&&(e.voilee=!1,e.traverse(r=>{r.plein&&(r.material=r.plein,r.plein=null,r.renderOrder=0,r.creuse.visible=!1)}));return}e.voilee=!0;let n=e.voiles||(e.voiles=[this.mat,this.peau].map(r=>this.clair(r))),s=[];n[0].opacity=n[1].opacity=t,e.traverse(r=>{r.isMesh&&(r.plein||r.material===this.mat||r.material===this.peau)&&s.push(r)});for(let r of s)r.plein||(r.plein=r.material,r.material=n[r.plein===this.mat?0:1],r.renderOrder=2,r.creuse||(r.creuse=new Ae(r.geometry,this.creux),r.creuse.renderOrder=1,r.add(r.creuse)),r.creuse.visible=!0),r.creuse.geometry=r.geometry}devoile(e,t,n){let s=this.decor.babyfoot.position.z,r=Kn.copy(e);r.z+=s;let a=$_.copy(this.cam.position).sub(r).normalize(),o=(c,u,h,f)=>{let p=ns.set(c-r.x,u-r.y,h-r.z),v=p.dot(a);return v>.12&&p.addScaledVector(a,-v).length()<f},l=(c,u)=>{c.op=an(c.op??1,t&&u?Y_:1,u?18:8,n),this.voile(c,c.op)};for(let c of this.j)c&&l(c.g,[.3,.7,1.1,1.5,1.9].some(u=>o(c.x,c.y+u*c.e,c.z,.5*c.e+.14)));for(let c of this.pions)l(c,[-.35,0,.36].some(u=>o(c.position.x,c.position.y+u,c.position.z+s,.36)));for(let c of this.barres)l(c,o(r.x,c.position.y,c.position.z+s,.22))}cuit(e,t){let n=this.geos.get(e);return n||this.geos.set(e,n=t()),n}geo(e){let t=this.geos.get(e);return t||this.geos.set(e,t=e==="ombre"?new cs(.5,20):Lt(Ih[e](),.035)),t}taille(){let e=this.r.domElement;this.w=e.clientWidth||innerWidth,this.h=e.clientHeight||innerHeight,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix()}rythme(e){if(this.plein===!1||(this.ft+=(e*1e3-this.ft)*.05,this.time<4||this.fige))return;this.lent=this.ft>22?this.lent+e:0;let t=Math.min(this.max,1.6);if(this.essai){if((this.essai.t-=e)>0)return;this.ft>this.essai.ft*.88&&(this.pr=this.essai.pr,this.fige=!0,this.taille()),this.essai=null,this.lent=0;return}this.lent>1.5&&this.pr>t&&(this.essai={t:2.5,ft:this.ft,pr:this.pr},this.pr=Math.max(t,this.pr-.5),this.taille())}plateau(){let e=this.scene,t=(b,d=1,g)=>new zt({color:b,transparent:d<1||g,opacity:d,depthWrite:!(d<1||g),blending:g?Ra:ms,side:Tn,forceSinglePass:!0}),n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d");s.scale(2,2);for(let b=0;b<24;b++)s.fillStyle=b%2?"#7a3cf0":"#6a2fdc",s.beginPath(),s.moveTo(256,256),s.arc(256,256,256,b*Ye/12,(b+1)*Ye/12),s.fill();for(let[b,d,g]of[[246,18,"#ffcb2e"],[150,8,"#ff5db1"],[60,60,"#5a22c4"]])s.strokeStyle=g,s.lineWidth=d,s.beginPath(),s.arc(256,256,b,0,7),s.stroke();s.fillStyle="#ffcb2e",s.beginPath();for(let b=0;b<10;b++){let d=b%2?26:62,g=b*Ye/5-Ye/2;s.lineTo(256+Math.cos(g)*d,256+Math.sin(g)*d)}s.fill();let r=new zs(n);r.colorSpace=Qt,r.anisotropy=4;let a=new Ae(new cs(7.2,48),new zt({map:r}));a.rotation.x=-Ye/2,e.add(a);let o=new Ae(new cs(40,24),t("#3a1a6e"));o.rotation.x=-Ye/2,o.position.y=-.5,e.add(o);let l=[["c","#ffcb2e",0,-.27,0,14.7,.5,14.7,0,0,0,1]];l.push(["c","#ff5db1",0,.35,-5,3.6,.7,3.2],["c","#ffe27a",0,.72,-5,3.3,.08,2.9,0,0,0,1]);for(let b of[-1,1]){for(let d=0;d<4;d++)l.push(["b",d%2?"#ff4b8b":"#ffcb2e",b*(3.1+d*1.05),2.6+d*.15,-7.2+d*.75,1,6.4,.5,0,-b*.5]);l.push(["c","#5fe0ff",b*2.35,2.2,-6.4,.3,4.4,.3],["s","#fff",b*2.35,4.6,-6.4,.75])}l.push(["b","#4a1f96",0,3.6,-7.8,7,8,.4,0,0,0,1]),e.add(new Ae(Lt(l,.06),this.mat));let c=26,u=this.ampoules=new Bn(new pn(.13,8,6),new zt,c);for(let b=0;b<c;b++){let d=Ye*b/(c-1);u.setMatrixAt(b,bi.makeTranslation(Math.cos(d)*2.9,1.8+Math.sin(d)*4.3,-6.9)),u.setColorAt(b,er.set("#ffe27a"))}e.add(u);let h=[];for(let b=0;b<12;b++){let d=b*Ye/6;h.push(["b","#8a4bff",Math.sin(d)*1.6,3.9+Math.cos(d)*1.6,-7.5,.3,2.6,.1,0,0,-d,1])}this.soleil=new Ae(Lt(h.map(b=>(b=[...b],b[3]-=3.9,b[4]=0,b)),0),this.mat),this.soleil.position.set(0,3.9,-7.5),e.add(this.soleil);let f=document.createElement("canvas");f.width=1024,f.height=288;{let b=f.getContext("2d");b.scale(2,2),b.fillStyle="#160a30",b.beginPath(),b.roundRect?b.roundRect(4,4,504,136,34):b.rect(4,4,504,136),b.fill(),b.lineWidth=7,b.strokeStyle="#ff5db1",b.shadowColor="#ff5db1",b.shadowBlur=16,b.stroke(),b.font="86px Lilita, sans-serif",b.textAlign="center",b.textBaseline="middle",b.shadowColor="#5fe0ff",b.shadowBlur=24,b.fillStyle="#8ff0ff",b.fillText(Lh,256,76),b.shadowBlur=0,b.fillStyle="#fff",b.globalAlpha=.55,b.fillText(Lh,256,76)}let p=new zs(f);p.colorSpace=Qt;let v=new zt({map:p,transparent:!0});for(let[b,d,g,M]of[[2.5,.36,-3.32,0],[4.2,6.35,-6.6,.06]]){let S=new Ae(new Di(b,b*144/512),v);S.position.set(0,d,g),S.rotation.x=M,e.add(S),this.neon=S}this.public=[];let y=[...Array(3)].map(()=>[]),x=0;for(let b=0;b<3;b++)for(let d=0;d<15;d++){let g=-Ye*.06+(d+b%2*.5)/14*Ye*1.12,M=9.4+b*1.5,S=Math.cos(g)*M,R=-Math.sin(g)*M+1;Math.abs(S)<5.2&&R<0||y[x++%3].push([S,.1+b*.85,R,J_(x),Math.atan2(-S,-R+1)])}y.forEach((b,d)=>{let g=["#ff8ac0","#7fd0ff","#ffd76b"][d],M=new Bn(Lt([["l",g,0,.3,0,.9,1,.7],["l",["#ffc79a","#8d5a3a","#c98a5b"][d],0,1.05,0,.74,.72,.7],["l",["#5a2c14","#2a1a30","#ffb12f"][d],0,1.28,-.08,.8,.5,.74],["l","#1b1330",-.14,1.08,.34,.1,.13,.06,0,0,0,1],["l","#1b1330",.14,1.08,.34,.1,.13,.06,0,0,0,1],["l","#ffc79a",-.5,.95,.1,.24],["l","#ffc79a",.5,.95,.1,.24]],.04),this.mat,b.length);M.frustumCulled=!1,e.add(M),this.public.push([M,b])}),this.spots=[];let m=new ui(.12,1.5,11,14,1,!0);m.translate(0,-5.5,0);for(let b=0;b<6;b++){let d=new Ae(m,t(["#ff5db1","#5fe0ff","#ffe27a"][b%3],.13,1));d.position.set((b-2.5)*2,9.5,-6.6+b%2*.5),e.add(d),this.spots.push(d)}let _=new Wt,A=(b,d,g,M,S,R=.012)=>{let P=new Ae(new Di(d,g),t(b));return P.rotation.x=-Ye/2,P.position.set(M,R,S),_.add(P),P};A("#fff",Hn*2+1.5,Vn-xi+1.3,0,(xi+Vn)/2);for(let b=0;b<5;b++)for(let d=0;d<5;d++)A((b+d)%2?"#46c6e8":"#5fd8f4",(Hn*2+1.3)/5+.002,(Vn-xi+1.1)/5+.002,(b-2)*(Hn*2+1.3)/5,(xi+Vn)/2+(d-2)*(Vn-xi+1.1)/5,.02);_.visible=!1,this.piste=_,e.add(_),this.coffres=[-1,0,1].map(b=>{let d=new Wt,g=new Ae(this.geo("coffreBas"),this.mat),M=new Ae(this.geo("coffreHaut"),this.mat);return M.position.set(0,.74,-.43),d.add(g,M),d.position.set(b*1.75,0,.6),d.visible=!1,d.h=M,e.add(d),d}),this.bombe=new Ae(this.geo("bombe"),this.mat),this.bombe.visible=!1,e.add(this.bombe),this.comptoir=new Ae(Lt([["b","#8a5228",0,.55,.1,6.1,1.1,.7],...[-2,-1,0,1,2].map(b=>["b","#6e3f1c",b*1.2,.55,.47,.9,.75,.06]),["b","#ffcb2e",0,1.14,.12,6.4,.14,.95],["b","#e3269a",0,.1,.5,6.1,.12,.1],...[-1,0,1].map(b=>["c","#ff5db1",b*1.95,1.23,.12,.62,.04,.62])],.04),this.mat),this.comptoir.visible=!1,e.add(this.comptoir),this.corde=new Wt;let T=new Ae(Lt(Array.from({length:24},(b,d)=>["s",d%2?"#e8c27a":"#c9984e",(d-11.5)*.29,0,0,.36,.16,.16,0,0,.3]),.025),this.mat),C=new Ae(this.geo("noeud"),this.mat);this.corde.add(T,C),this.corde.visible=!1,e.add(this.corde),this.fosse=new Ae(Lt([["c","#fff",0,.02,0,1.5,.05,2.4,0,0,0,1],["c","#ffb21f",0,.05,0,1.25,.05,2.1,0,0,0,1],["s","#ffe27a",-.2,.07,.4,.3,.05,.3,0,0,0,1],["s","#ffe27a",.25,.07,-.3,.22,.05,.22,0,0,0,1]],0),this.mat),this.fosse.visible=!1,e.add(this.fosse),this.marches=[0,1,2,3].map(b=>{let d=[1.5,1,.6,.25][b],g=new Ae(Lt([["b",["#ffcb2e","#dfe7f5","#e59a5a","#b98bff"][b],0,d/2,0,1.42,d,1.3],["b","#fff",0,d-.06,.02,1.46,.1,1.32,0,0,0,1]],.05),this.mat);return g.position.set([-.7,.75,-2.1,2.15][b],0,.8),g.visible=!1,g.ht=d,e.add(g),g}),this.anneaux=[0,1,2,3].map(()=>{let b=new Ae(new us(.52,.74,28),t("#fff",.95));return b.rotation.x=-Ye/2,b.visible=!1,e.add(b),b}),this.fleche=new Ae(Lt([["p","#fff",0,0,0,.42,.4,.3,3.14]],.05),this.mat),this.fleche.visible=!1,e.add(this.fleche)}arenes(){let e=ki*2+1.1,t=ts-.55,n=Gn+.55,s=n-t,r=(t+n)/2,a=(M,S=1)=>new zt({color:M,transparent:S<1,opacity:S,depthWrite:S===1,side:Tn,forceSinglePass:!0}),o=(M,S,R=5,P=6,L="#fff")=>{let N=[["b",L,0,.01,r,e+.3,.05,s+.3,0,0,0,1]];for(let z=0;z<R;z++)for(let W=0;W<P;W++)N.push(["b",(z+W)%2?M:S,(z-(R-1)/2)*e/R,.035,t+(W+.5)*s/P,e/R,.04,s/P,0,0,0,1]);return N},l=([M,S],R)=>[["c",R,M,.5,S,.86,1,.86],["s",R,M,.5,S,1,.86,1],["c","#fff",M,.24,S,.96,.1,.96],["c","#fff",M,.76,S,.96,.1,.96],["c","#2b2540",M,1.02,S,.7,.04,.7,0,0,0,1]],c={};c.pistolets=[...o("#f2c27c","#e8b066"),...Zs.pistolets.flatMap((M,S)=>l(M,S===4?"#5fe0ff":S%3?"#2f8dff":"#ff4b4b"))];let[u,h,f]=Zs.aveugle;c.aveugle=[["b","#6b3a1c",0,.01,r,e+.3,.05,s+.3,0,0,0,1],...Array.from({length:9},(M,S)=>["b",S%2?"#b8743f":"#a8653a",(S-4)*e/9,.035,r,e/9-.02,.04,s,0,0,0,1]),["c","#e3269a",.1,.06,-.6,2.6,.02,2.6,0,0,0,1],["c","#ffb2dc",.1,.07,-.6,2.1,.02,2.1,0,0,0,1],["b","#7a4a9a",0,.45,t-.1,e+.5,.9,.2],["b","#7a4a9a",-e/2-.12,.3,r,.2,.6,s],["b","#7a4a9a",e/2+.12,.3,r,.2,.6,s],["c","#ffcb2e",u[0],.62,u[1],1.12,.12,1.12],["c","#8a5228",u[0],.3,u[1],.2,.6,.2],["c","#8ff0ff",u[0]+.2,.8,u[1],.16,.28,.16],["c","#ff5db1",u[0]-.15,.8,u[1]+.15,.16,.28,.16],["t","#ff8a1f",h[0],.26,h[1],.8,.5,.8,3.14],...[0,1,2,3,4,5].map(M=>["s",M%2?"#2fc95a":"#1f9a44",h[0]+Math.sin(M*1.05)*.28,.86+M%2*.18,h[1]+Math.cos(M*1.05)*.28,.5,.64,.5]),["s","#5a22c4",f[0],.3,f[1],1.08,.62,1.08],["s","#ffcb2e",f[0],.61,f[1],.2,.1,.2]];let[[p,v]]=Zs.videur,y=t+.3;c.videur=[...o("#57527c","#625c8a",5,6,"#2b2540"),["b","#b9b4d6",0,.05,n-.5,e,.06,1,0,0,0,1],...[-2,-1,0,1,2].map(M=>["b","#fff",M*1.25,.06,n-1.25,.6,.03,.14,0,0,0,1]),...Gi.flatMap(M=>[["b","#e3269a",M,.065,y+1.15,1.1,.03,2.1,0,0,0,1],["b","#ffcb2e",M-.52,.07,y+1.15,.07,.04,2.1,0,0,0,1],["b","#ffcb2e",M+.52,.07,y+1.15,.07,.04,2.1,0,0,0,1],["b","#ffe27a",M,.75,y-.08,1.05,1.5,.1,0,0,0,1],["b","#ffcb2e",M-.62,.8,y,.18,1.7,.4],["b","#ffcb2e",M+.62,.8,y,.18,1.7,.4],["b","#ffcb2e",M,1.72,y,1.5,.2,.44]]),["b","#4a1f96",0,.7,y,2*Gi[1]-1.4,1.4,.3],...[-1,1].map(M=>["b","#4a1f96",M*(Gi[1]+4.05)/2,.7,y,2.65-Gi[1],1.4,.3]),["c","#ff8a1f",p,.25,v,.84,.5,.84],["s","#2fc95a",p,.72,v,.9,.7,.9],["q","#ff5db1",p-.2,.98,v+.22,.2],["q","#ffe27a",p+.22,.9,v+.26,.18],["q","#fff",p,1.08,v,.18]],c.sumo=[["c","#1f6fe0",0,.03,Jt,6.9,.05,6.9,0,0,0,1],["c","#46a6ff",0,.05,Jt,6.5,.05,6.5,0,0,0,1],["t","#8a5228",0,.4,Jt,.9,.8,.9]];let x=vi*2,m=Wn*2,_=(M,S,R,P,L,N=.07)=>["b",M,S,N,R,P,.03,L,0,0,0,1];c.babyfoot=[["b","#6b3a1c",0,.02,Ot,x+.9,.06,m+.9],...[0,1,2,3,4,5].map(M=>_(M%2?"#35b85c":"#2ea650",0,Ot+(M-2.5)*m/6,x,m/6,.06)),_("#fff",0,Ot,x,.07),["c","#fff",0,.075,Ot,1.5,.02,1.5,0,0,0,1],["c","#2ea650",0,.085,Ot,1.34,.02,1.34,0,0,0,1],["c","#fff",0,.09,Ot,.2,.02,.2,0,0,0,1],...[-1,1].flatMap(M=>[["b","#a8653a",M*(vi+.2),.22,Ot,.36,.44,m+.76],...[-1,1].map(S=>["b","#a8653a",S*(vi+Vi+.1)/2,.2,Ot+M*(Wn+.2),vi-Vi+.1,.4,.36]),_(_i[M>0?0:1],0,Ot+M*(Wn-.32),Vi*2+.9,.64),_("#35b85c",0,Ot+M*(Wn-.27),Vi*2+.74,.56,.078),_("#160a30",0,Ot+M*(Wn+.2),Vi*2,.4,.08),...[-1,1].map(S=>["c","#fff",S*Vi,.36,Ot+M*(Wn+.05),.13,.72,.13])])],this.decor={};for(let M of Vr){let S=this.decor[M]=new Wt;S.add(new Ae(Lt(c[M],.04),this.mat)),S.position.z=Nn,S.visible=!1,this.scene.add(S)}let A=document.createElement("canvas");A.width=512,A.height=128;let T=A.getContext("2d");T.scale(2,2),T.fillStyle="#160a30",T.fillRect(0,0,256,64),T.font="46px Lilita, sans-serif",T.textAlign="center",T.textBaseline="middle",T.fillStyle="#8ff0ff",T.fillText("ENTR\xC9E",128,35);let C=new zs(A);C.colorSpace=Qt;let b=new zt({map:C});for(let M of Gi){let S=new Ae(new Di(1.4,.35),b);S.position.set(M,2,y+.24),S.rotation.x=-.6,this.decor.videur.add(S)}this.table=new Ae(Lt([["c","#c47a34",0,.8,0,2,.18,2],["c","#ffcb2e",0,.9,0,1.96,.02,1.96,0,0,0,1],["c","#e2a35c",0,.91,0,1.8,.02,1.8,0,0,0,1],["c","#ffcb2e",0,.92,0,.7,.02,.7,0,0,0,1],["c","#d08c44",0,.93,0,.56,.02,.56,0,0,0,1]],.04),this.mat),this.table.position.z=Jt,this.decor.sumo.add(this.table);{let M=this.decor.babyfoot,S=Lt([["c","#dfe7f5",0,0,0,.1,6.3,.1,0,0,Ye/2],["c","#2b2540",-3.1,0,0,.2,.4,.2,0,0,Ye/2],["c","#2b2540",3.1,0,0,.2,.4,.2,0,0,Ye/2]],.03);this.barres=[2.5,-1.35,1.35,-2.5].map(R=>{let P=new Ae(S,this.mat);return P.position.set(0,.55,Ot+R),M.add(P),P}),this.pions=[0,1].flatMap(R=>{let P=Lt([["b",_i[R],0,-.02,0,.42,.5,.3],["b",R?"#6d22c9":"#d9600a",0,-.34,0,.3,.24,.22],["b","#fff",0,-.48,.04,.34,.1,.34],["l","#ffe2c4",0,.36,0,.32,.32,.32]],.04);return[-1,1].map(L=>{let N=new Ae(P,this.mat);return N.e=R,N.s=L,M.add(N),N})}),this.frappe=[0,0,0,0],this.balle=new Ae(Lt([["l","#fff",0,0,0,.4],["l","#ff4b8b",0,.1,0,.27,.22,.27,0,0,0,1]],.04),this.mat),this.balleO=new Ae(this.geo("ombre"),this.ombre),this.balleO.rotation.x=-Ye/2,this.balleO.scale.setScalar(.5),M.add(this.balle,this.balleO)}this.zone=new Wt;let d=new Ae(new us(1,6,48),a("#ff2f4f",.42)),g=new Ae(new us(.97,1.03,48),a("#ffe27a"));d.rotation.x=g.rotation.x=-Ye/2,g.position.y=.01,this.zone.add(d,g),this.zone.position.set(0,.075,Jt),this.decor.pistolets.add(this.zone),this.balles=new Bn(new pn(.17,10,8),new zt,48),this.balles.frustumCulled=!1,this.balles.setColorAt(0,er.set("#fff")),this.decor.pistolets.add(this.balles),this.bl=new Map,this.caisses=[0,1,2].map(()=>{let M=new Ae(this.geo("caisse0"),this.mat),S=new Ae(this.geo("ombre"),this.ombre);return S.rotation.x=-Ye/2,M.o=S,this.decor.pistolets.add(M,S),M}),this.bulles=[0,1,2,3].map(()=>{let M=new Ae(new pn(.85,16,12),new Hs({color:"#8ff0ff",transparent:!0,opacity:.32,shininess:90,depthWrite:!1}));return this.decor.pistolets.add(M),M})}bouchonne(e,t,n,s,r){let a=t==="bouchons",o=-.9,l=_=>_?Qa:-Qa,c=_=>[l(_)*1.45,Xh,1.9],u=(_,A,T,C,b=0)=>{let[d,g,M]=c(_);return[d+(l(_)+A-d)*C+b*C*C,g+(T-g)*C+2.3*C*(1-C),M+(o-M)*C]};if(!this.bq){if(!a)return;let _=this.bq=new Wt,A=(T,C)=>{let b=new Bn(this.geo(T),this.mat,C);return b.frustumCulled=!1,_.add(b),b};this.bqC=A("coupe",Za*2),this.bqB=A("bouchon",40),this.bqV=new Map,_.add(new Ae(Lt([0,1].flatMap(T=>[["b","#8a5228",l(T),.74,o,2.5,.14,.8],["b",_i[T],l(T),.58,o+.06,2.4,.2,.78,0,0,0,1],...[-1,1].map(C=>["b","#6e3f1c",l(T)+C,.3,o,.18,.6,.5]),["b","#6e3f1c",l(T),.2,.25,2,.36,.46],["b",_i[T],l(T),.2,.49,1.9,.2,.03,0,0,0,1]]),.04),this.mat)),this.bqP=new Bn(new pn(.085,8,6),new zt({color:"#fff",depthTest:!1}),10),this.bqP.frustumCulled=!1,_.add(this.bqP),this.scene.add(_)}if(this.bq.visible=a,!a){this.bqE=null,this.bqV.clear();return}let h=(_,A,T,C,b,d=0,g=1)=>_.setMatrixAt(A,bi.compose(Kn.set(T,C,b),Ss.setFromEuler(Rc.set(0,0,d)),ns.setScalar(g)));(this.bqE||(this.bqE=[0,1].flatMap(_=>Hi.map((A,T)=>({e:_,n:T,x:l(_)+A.x,y:A.y,z:o,a:0,k:1.32}))))).forEach((_,A)=>{!(n.g[_.e]>>_.n&1)&&_.k&&(_.t||(_.vx=(Math.random()-.5)*2.4,_.vy=1+Math.random()*1.6,_.w=(Math.random()-.5)*14),_.t=(_.t||0)+s,_.vy-=11*s,_.x+=_.vx*s,_.y+=_.vy*s,_.z+=1.3*s,_.a+=_.w*s,_.y<.15&&(_.k=0,this.gerbe(_.x,.25,_.z,["#fff","#dff4ff","#ffc93a"],3,2.4,.2))),h(this.bqC,A,_.x,_.y,_.z,_.a,_.k)}),this.bqC.instanceMatrix.needsUpdate=!0;let p=new Set,v=0;for(let[_,A,T,C,b,d]of n.b){let g=this.bqV.get(_);g||this.bqV.set(_,g={u:b,s:b}),g.u+=s,g.s!==b&&(g.s=b,g.u+=(b-g.u)*.3),p.add(_),v<20&&h(this.bqB,v++,...u(A,T,C,Math.min(1,g.u/Tc),d),g.u*13,1.2)}for(let _ of this.bqV.keys())p.has(_)||this.bqV.delete(_);for(let _ of[0,1])for(let A=0;A<Math.min(8,n.u[_]);A++)h(this.bqB,v++,l(_)+(A-3.5)*.24,.5,.28,0,1.35);this.bqB.count=v,this.bqB.instanceMatrix.needsUpdate=!0,this.bqW||(this.bqW=new Bn(new ci(1,.035,.035),new zt({color:"#dff4ff",transparent:!0,opacity:.75,depthWrite:!1}),16),this.bqW.frustumCulled=!1,this.bq.add(this.bqW),this.bqX=Array.from({length:16},()=>[(Math.random()-.5)*8,.8+Math.random()*2.7,-.6+Math.random()*2,.6+Math.random()*.8]));let y=n.w||0;this.bqF=an(this.bqF||0,y,5,s),this.bqW.visible=Math.abs(this.bqF)>.08,this.bqW.visible&&(this.bqX.forEach((_,A)=>{_[0]+=this.bqF*9*_[3]*s,Math.abs(_[0])>4&&(_[0]=-Math.sign(this.bqF)*4,_[1]=.8+Math.random()*2.7),this.bqW.setMatrixAt(A,bi.compose(Kn.set(_[0],_[1]+Math.sin(_[0]*1.5+A)*.08,_[2]),Ss.identity(),ns.set(.25+Math.abs(this.bqF)*.7,1,1)))}),this.bqW.instanceMatrix.needsUpdate=!0);let x=this.vise?.(),m=e.eq[r];if(this.bqP.visible=!!x&&e.ph==="jeu"&&!n.f&&!n.c[r],this.bqP.visible){this.bqP.material.color.set(n.u[m]?"#fff":"#ff3b4e");for(let _=0;_<10;_++)h(this.bqP,_,...u(m,x[0],x[1],.06+_*.045),0,.95-_*.06);this.bqP.instanceMatrix.needsUpdate=!0}}arene(e,t,n,s,r){for(let a of Vr)this.decor[a].visible=a===t;if(t==="sumo"?(this.tr=an(this.tr||n.r,n.r,8,s),this.table.scale.set(this.tr,1,this.tr)):this.tr=0,t==="babyfoot"){let[a,o,l,c]=n.b,u=this.bb||(this.bb={x:a,z:o});if(u.sx!==a||u.sz!==o){let f=Math.hypot(u.x-a,u.z-o);u.sx=a,u.sz=o,u.vx=l,u.vz=c;let p=f>1?1:.4;u.x+=(a-u.x)*p,u.z+=(o-u.z)*p}!n.p&&e.ph==="jeu"&&(u.x+=u.vx*s,u.z+=u.vz*s,Math.abs(u.x)>vi-.2&&(u.x=Math.sign(u.x)*(vi-.2),u.vx*=-.8),Math.abs(u.z-Ot)>Wn-.2&&Math.abs(u.x)>Vi&&(u.z=Ot+Math.sign(u.z-Ot)*(Wn-.2),u.vz*=-.7));let h=this.balle;h.visible=this.balleO.visible=!(n.p&&n.p<.3),h.position.set(u.x,.29,u.z),h.rotation.x+=u.vz*s*3,h.rotation.z-=u.vx*s*3,this.balleO.position.set(u.x,.1,u.z);for(let f=0;f<4;f++)this.frappe[f]=Math.max(0,this.frappe[f]-s);for(let f of this.pions){let p=[0,1,2,3].find(m=>e.eq[m]===f.e&&!n.g[m]),v=this.j[p];if(!v)continue;let y=f.e?1:-1,x=this.frappe[p]/.26;f.position.set(v.x+f.s*Ya[2],.58,n.z[p]),f.rotation.x=-y*Math.sin(x*Ye)*1.1*(x>.5?-.6:1)}this.devoile(h.position,h.visible,s)}else if(this.bb){this.bb=null;for(let a of[...this.j.map(o=>o?.g),...this.pions,...this.barres])a&&(a.op=1,this.voile(a,1))}if(t==="pistolets"){this.zone.visible=n.r<9,this.zone.visible?(this.zr=an(this.zr||6,n.r,6,s),this.zone.scale.set(this.zr,1,this.zr)):this.zr=0;let a=new Set,o=0;for(let[l,c,u,h,f]of n.p){let p=this.bl.get(l);p||this.bl.set(l,p={x:c,z:u,sx:c,sz:u}),p.x+=Math.sin(h)*Ja*s,p.z+=Math.cos(h)*Ja*s,(p.sx!==c||p.sz!==u)&&(p.sx=c,p.sz=u,p.x+=(c-p.x)*.3,p.z+=(u-p.z)*.3),a.add(l),o<48&&(this.balles.setMatrixAt(o,bi.compose(Kn.set(p.x,.85,p.z),Ss.setFromEuler(Rc.set(0,h,0)),ns.set(1,1,1.7))),this.balles.setColorAt(o++,er.set(Dt[f])))}for(let l of this.bl.keys())a.has(l)||this.bl.delete(l);this.balles.count=o,this.balles.instanceMatrix.needsUpdate=!0,this.balles.instanceColor.needsUpdate=!0,this.caisses.forEach((l,c)=>{let u=n.c[c];l.visible=l.o.visible=!!u,u&&(l.geometry=this.geo("caisse"+u[1]),l.no!==u[0]&&(l.no=u[0],l.h=9),l.h=Math.max(0,Math.min(l.h,u[4]*10)-s*2),l.position.set(u[2],.06+l.h+(l.h?0:Math.abs(Math.sin(r*3+c))*.12),u[3]),l.rotation.y=r*1.2+c,l.scale.setScalar(.82),l.o.position.set(u[2],.08,u[3]))}),this.bulles.forEach((l,c)=>{let u=this.j[c];l.visible=n.v[c]>0&&n.bo[c][2]>0,l.visible&&u&&l.position.set(u.x,.85,u.z-Nn)})}else this.bl.size&&this.bl.clear()}effets(){let t=this.conf=new Bn(new Di(.17,.26),new zt({side:Tn}),170);t.frustumCulled=!1,this.cf=Array.from({length:170},()=>({y:-9}));for(let s=0;s<170;s++)t.setMatrixAt(s,bi.makeScale(0,0,0)),t.setColorAt(s,er.set(im[s%6]));this.ci=0,this.scene.add(t);let n=this.gout=new Bn(new pn(.5,8,6),new zt,90);n.frustumCulled=!1,this.gt=Array.from({length:90},()=>({v:0}));for(let s=0;s<90;s++)n.setMatrixAt(s,bi.makeScale(0,0,0)),n.setColorAt(s,er.set("#fff"));this.gi=0,this.scene.add(n),this.cibles=Array.from({length:6},()=>{let s=new Wt,r=new Ae(new us(Ka-.13,Ka,32),new zt({color:"#ff2f4f"})),a=new Ae(new cs(Ka-.13,28),new zt({color:"#ff2f4f",transparent:!0,opacity:.38,depthWrite:!1})),o=new Ae(this.geo("tarte"),this.mat);return r.rotation.x=a.rotation.x=-Ye/2,r.position.y=.05,a.position.y=.045,s.add(r,a),s.d=a,s.t=o,s.visible=o.visible=!1,this.scene.add(s,o),s}),this.flaques=Array.from({length:8},()=>{let s=new Ae(this.geo("ombre"),new zt({color:"#fffaf0",transparent:!0,depthWrite:!1}));return s.rotation.x=-Ye/2,s.visible=!1,s.v=0,this.scene.add(s),s}),this.fi=0}confettis(e=90){for(let t=0;t<e;t++)Object.assign(this.cf[this.ci++%170],{x:(Math.random()-.5)*9,y:7+Math.random()*5,z:-3+Math.random()*6,v:1.6+Math.random()*1.6,r:Math.random()*7,w:2+Math.random()*6})}gerbe(e,t,n,s,r=16,a=4,o=.3){for(let l=0;l<r;l++){let c=this.gi++%90,u=Math.random()*7,h=Math.random();this.gt[c]={x:e,y:t,z:n,vx:Math.cos(u)*a*h,vz:Math.sin(u)*a*h,vy:a*(.5+Math.random()*.7),t:o*(.5+Math.random()),v:1},this.gout.setColorAt(c,er.set(s[l%s.length]))}this.gout.instanceColor.needsUpdate=!0}tape(e){this.time-(this.tapeT||0)<.5||(this.tapeT=this.time,this.tapeI=e,this.frappe[e]=.26,this.j[e]&&(this.j[e].saut=.2))}evenement(e,t){let[,n,s,r,a]=e,o=l=>this.j[l];if(n==="bouchon"){let l=o(s);l&&(this.gerbe(l.x,Xh+.2,l.z-.4,["#fff","#fff6c0"],8,2.6,.17),l.saut=.18)}else if(n==="coupes"){let l=r?Qa:-Qa;this.gerbe(l,1.7,-.6,["#fff","#ffc93a","#dff4ff"],8+a*3,4,.24),a>3&&(this.secousse=.3)}else if(n==="juste"){let l=o(s);l&&(this.gerbe(l.x,1.5,l.z,["#7dff8a","#fff"],9,2.8,.2),l.saut=.35)}else if(n==="lance"){let l=o(s);l&&(l.geste=.32)}else if(n==="creme"||n==="splat"){let l=n==="creme"?r:s,c=n==="creme"?a:r;this.gerbe(l,.4,c,["#fff","#fff6dc","#ff3b4e"],18,3.4,.32);let u=this.flaques[this.fi++%8];u.position.set(l,.03+this.fi%8*.001,c),u.v=1,u.visible=!0,u.scale.setScalar(1.5),n==="creme"&&(this.secousse=.25,o(s).saut=.4)}else if(n==="saut"||n==="urne"||n==="tir"||n==="faux")o(s)&&(o(s).saut=.4);else if(n==="deborde"){let l=o(s);l&&(this.gerbe(l.x+.5,1.3,l.z+.6,["#fff","#ffb21f"],20,3.6,.3),l.saut=.4)}else if(n==="boum"){let l=(s-1)*1.75;this.gerbe(l,1,.6,["#ff8a1f","#ffe27a","#ff3b4e","#4a4266"],45,7,.55),this.secousse=.7}else if(n==="fin"||n==="vide")this.confettis(n==="vide"?40:70);else if(n==="chope"){let l=o(s);l&&(this.gerbe(l.x,1.9,l.z+.5,["#fff","#ffb21f","#ff3b4e"],24,4,.3),l.saut=.4),this.secousse=.3}else if(Vr.includes(t.jeu)&&o(s)){let l=o(s),c=(h,f,p,v,y=.9)=>this.gerbe(l.x,l.y+y,l.z,h,f,p,v),u=["#ffe27a","#ff8a1f","#fff"];n==="frappe"?(s!==this.tapeI||this.time-this.tapeT>.5)&&(this.frappe[s]=.26,l.saut=.2):n==="tape"?this.gerbe(r,.4,a+Nn,["#fff","#ffe27a"],7,2.6,.16):n==="but"&&(this.confettis(60),this.secousse=.3),n==="feu"?this.gerbe(l.x+Math.sin(l.a)*.7,.9,l.z+Math.cos(l.a)*.7,u,4,2,.16):n==="balle"?(c(["#ff3b4e","#fff"],9,3.4,.2),l.saut=.2):n==="pare"?c(["#8ff0ff","#fff"],14,4,.2):n==="bonus"?(c(im,14,4,.2,1.4),l.saut=.4):n==="ko"||n==="pris"||n==="chute"?(c(n==="ko"?u:["#5fe0ff","#fff","#ff5db1"],26,5,.4),l.saut=.4,this.secousse=.3):n==="refoule"?(c(["#fff","#ff5db1"],16,4.5,.28),this.secousse=.15):n==="entre"?this.confettis(35):n==="charge"?c(["#fff","#e8d8ff"],7,2.4,.26,.15):n==="choc"&&this.gerbe(r,1.7,a+Nn,u,12,4.5,.24)}else if(n==="podium")this.confettis(170);else if(n==="offre"){let l=o(r);l&&this.gerbe(l.x,2.6,l.z,["#ffb21f","#fff"],14,3,.22)}else n==="or"?(this.confettis(120),this.secousse=.4):n==="accord"&&this.j.forEach((l,c)=>{arguments[0][2+(t.eq?.[c]||0)]&&this.gerbe(l.x,2.4,l.z,["#ff5db1","#ffe27a"],10,3,.22)})}places(e,t,n){let s=[],r=e.mg,a=e.jeu,o=r&&(e.ph==="jeu"||e.ph==="compte"),l=e.res;for(let c=0;c<4;c++){let u=o&&r.x?this.vu?.[c]||{x:r.x[c],z:r.z[c]}:null,h={x:(c-1.5)*1.36,z:1.1+(c===0||c===3?.35:0),a:0,pose:""},f=l&&l.perd[c];if(e.ph==="podium"){let p=e.pod.o.indexOf(c),v=this.marches[p];h={x:v.position.x,z:.85,y:v.ht,a:0,pose:p===0?"joie":p===3?"triste":"tient"},h.objet=p?"chope":"",h.cote=h.x<0?1:-1,h.devant=[.5,.35,.2,.5][p]}else if(e.ph==="bilan")h.pose=f?"triste":"joie";else if(e.ph==="boire"){let p=e.du[c]||e.or.includes(c);if(h.gorgees=e.or.includes(c)?1:e.du[c],h.objet=e.or.includes(c)?"shot":e.j[c].soft?"soft":"chope",h.pose=p?e.fait[c]===1?"boit":e.fait[c]===2?"joie":"tient":"tient",e.or.length){let v=e.or.includes(c),y=v?e.or:[0,1,2,3].filter(_=>!e.or.includes(_)),x=y.indexOf(c),m=y.length;h.x=(x-(m-1)/2)*(v?1.55:m>2?1.85:4.5),h.z=v?2:0,v?h.e=m===1?1.25:m>2?.95:1.1:m===3&&x===1&&(h.x=-.75,h.z=-.4)}e.fait[c]===2&&(h.objet="")}else if(e.ph==="cadeau")h.pose=e.cad.q===c?"joie":"pret";else if((e.ph==="regle"||e.ph==="compte")&&e.eq&&a!=="corde"){let p=[0,1,2,3].filter(v=>e.eq[v]===e.eq[c]).indexOf(c);h.x=(e.eq[c]?1:-1)*(2.05-p*1.3)}else if(e.ph==="regle"&&e.seul>=0){let p=[0,1,2,3].filter(v=>v!==e.seul).indexOf(c);h=c===e.seul?{x:0,z:2.2,a:0,pose:"pret",e:1.12}:{x:(p-1)*1.75,z:p===1?-.6:.1,a:0,pose:"pret"}}if(o){if(a==="tartes"){let p=c===e.seul,v=c===t&&n;h={suivi:1,x:v?n.x:u.x,z:v?n.z:u.z,a:p?Ye:0,pose:p?"vise":"pret",direct:v,objet:p?"tarte":"",creme:!p&&r.v[c]<2,e:p?1:.82},!p&&!r.v[c]&&(h={x:(y=>(y-1)*2.35||1.55)([0,1,2,3].filter(y=>y!==e.seul).indexOf(c)),z:2.7,a:Ye*.9,pose:"triste",creme:1,e:.82})}else if(Vr.includes(a)){let p=c===t&&n,v=c===e.seul,y=[0,1,2,3].filter(x=>x!==e.seul).indexOf(c);if(h={suivi:1,x:p?n.x:u.x,z:(p?n.z:u.z)+Nn,a:0,pose:"pret",direct:p,e:.64,sol:.085},a==="pistolets")h.a=r.a[c],h.objet="blaster",h.bras="arme",r.v[c]<=0&&(h={x:(r.o[c]-2)*1.5,z:Gn+Nn+1.15,a:Ye,pose:"triste",e:.58});else if(a==="aveugle")h.a=v?0:Ye,v?(h.masque="bandeau",h.bras="avant"):r.v[c]||(h={x:(y-1)*1.5,z:Gn+Nn+1.15,a:Ye,pose:"triste",e:.58}),t===e.seul&&!v&&(h.cache=r.v[c]&&Math.hypot(r.x[c]-(n?.x??r.x[t]),r.z[c]-(n?.z??r.z[t]))>1.25);else if(a==="videur")h.a=v?0:Ye,v?(h.masque="lunettes",h.bras="avant"):r.v[c]?h.sonne=r.et[c]>0:h={x:Gi[r.x[c]<0?0:1]+(y-1)*.5,z:ts+Nn-.9,a:0,pose:"joie",e:.74};else if(a==="babyfoot"){if(h.fixe=1,h.colle=p,h.vif=1,h.a=e.eq[c]?0:Ye,h.e=.58,h.sol=.1,h.bras="avant",r.p){let x=r.w===e.eq[c];h.bras="",h.pose=x?"joie":"triste",h.a=0}}else if(a==="sumo"){let x=ns.set(r.x[c],0,r.z[c]-Jt);h.a=Math.atan2(-x.x,-x.z),h.y=Z_,h.sol=.025,h.vite=1,h.vif=c===t,h.bras=r.ch[c]>1?"avant":"",r.v[c]?r.x[c]*r.x[c]+x.z*x.z>r.r*r.r*.7&&(h.sonne=1):h={x:(r.o[c]-2)*1.7,z:Jt+Nn+3.7,a:Ye,pose:"triste",e:.62}}}else if(a==="coffre"){let p=[0,1,2,3].filter(v=>v!==e.seul).indexOf(c);if(c===e.seul)h={x:0,z:-2,y:0,a:0,pose:r.e==="boum"?r.c.filter(v=>v===r.b).length?"joie":"triste":"parle"};else if(r.c[c]<0)h={x:(p-1)*1.45,z:3,a:Ye,pose:"pense"};else{let v=[0,1,2,3].filter(m=>r.c[m]===r.c[c]),y=v.indexOf(c),x=r.e==="boum";h={x:(r.c[c]-1)*1.75+(v.length>1?(y-(v.length-1)/2)*.62:0),z:x?2.3:.72+y*.02,y:x?0:1.02,a:0,pose:x?r.c[c]===r.b?"triste":"joie":"assis",fixe:1,e:.86,couche:x&&r.c[c]===r.b}}}else if(a==="soleil"){let p=[0,1,2,3].filter(y=>y!==e.seul).indexOf(c),v=t!==e.seul||r.b==="regarde";this.nv||(this.nv=[1,1,1,1]),(v||e.ph==="compte")&&(this.nv[c]=1-r.d[c]),c===e.seul?h={x:0,z:2.75,a:r.b==="regarde"?Ye:r.b==="dos"?0:Ye*.42,pose:r.b==="regarde"?"pret":r.b==="dos"?"":"pense",fixe:1,e:.8}:h={x:(p-1)*1.95,z:-.75,y:.5,a:0,objet:r.v[c]?e.j[c].soft?"soft":"chope":"",niveau:this.nv[c],leve:v&&r.v[c]&&r.d[c]<1?r.l[c]:0,pose:r.v[c]?v&&r.d[c]>=1?"joie":"tient":"triste",fixe:1,e:.92}}else if(a==="bouchons"){let p=e.eq[c]?1:-1,v=r.c[c];h=v?{x:p*.62,z:1.5,a:p*.5,pose:"pense",e:.62}:{x:p*2.35,z:2.2,a:Ye,pose:"pret",fixe:1,e:.7,objet:"bouteille",bras:"arme"},v&&r.p[e.eq[c]]>0&&(h.pose="",h.sonne=1),r.f&&(h.objet=h.bras="",h.a=0,h.sonne=0,h.pose=r.g[e.eq[c]]?"triste":"joie")}else if(a==="corde"){let p=[0,1,2,3].filter(y=>e.eq[y]===e.eq[c]).indexOf(c),v=e.eq[c]?1:-1;h={x:v*(1.2+p*.98)+r.p*.85,z:.75,a:-v*Ye/2*.8,pose:e.ph==="compte"?"pret":"tire",fixe:1,e:.9}}else if(a==="pinte"){h.objet=e.j[c].soft?"soft":"chope";let p=r.v[c];h.niveau=p||0,h.pose=r.e==="bilan"&&r.der[0]===c?"joie":p>=1?"triste":"tient"}else if(a==="chrono")h.pose=r.e==="bilan"?r.der[0]===c?"joie":r.der[3]===c?"triste":"":"pense";else if(a==="differences")h.pose=r.e==="bilan"?r.pts[c]===Math.max(...r.pts)?"joie":r.pts[c]===Math.min(...r.pts)?"triste":"":"pense";else if(a==="coupe")h.pose=r.e==="bilan"?r.der[0]===c?"joie":r.der[3]===c?"triste":"":r.k[c]===null?"pense":"tient";else if(a==="degaine")h.pose=r.e==="bilan"?r.der?.[0]===c?"joie":r.r[c]<0||r.r[c]>9998?"triste":"":r.r[c]===-1?"triste":"pret";else if(a==="vote")h.pose=r.e==="vote"?r.v[c]<0?"pense":"tient":r.top?.includes(c)?"triste":"joie";else if(a==="telepathie"){let p=[0,1,2,3].filter(v=>e.eq[v]===e.eq[c]).indexOf(c);h.x=(e.eq[c]?1:-1)*(2.05-p*1.3),h.pose=r.e==="choix"?"pense":r.ok?.[e.eq[c]]?"joie":"triste"}}s.push(h)}return s}regard(e){let t=this.cadre(e);if(this.w<this.h*1.15)return t;let n=e?.mg&&(e.ph==="jeu"||e.ph==="compte")?e.jeu:"";return n==="tartes"?{...t,z:.1,h:8.4,a:1.05,dy:0}:n==="sumo"?{...t,h:9,a:1,dy:-.02}:Vr.includes(n)?{...t,z:Nn-.95,h:8.7,a:1.15,dx:n==="babyfoot"?.09:0,dy:0}:{...t,dx:e?.ph==="accueil"?.24:n==="bouchons"?.22:.17,dy:n==="soleil"?-.1:n==="corde"?.03:Math.min(t.dy||0,.03)}}cadre(e){let t=e?.jeu,n=e?.mg&&(e.ph==="jeu"||e.ph==="compte");return e?.ph==="accueil"?{x:0,y:2.3,z:-3,w:5.2,h:6,a:.1}:n&&t==="tartes"?{x:0,y:0,z:-.1,w:6.5,h:12.6,a:.85,dy:-.045}:n&&t==="sumo"?{x:0,y:.6,z:Jt+Nn+.3,w:6.3,h:12.6,a:.82,dy:-.05}:n&&Vr.includes(t)?{x:0,y:0,z:Nn-.85,w:6.5,h:13.4,a:.95,dy:t==="babyfoot"?.035:-.035}:n&&t==="soleil"?{x:0,y:1.05,z:.5,w:6.5,h:8.4,a:.44,dy:.1}:n&&t==="coffre"?{x:0,y:.9,z:.3,w:6.3,h:8,a:.42,dy:.07}:n&&t==="bouchons"?{x:0,y:1.35,z:.2,w:6.4,h:6.4,a:.3,dy:e.mg.c[this.moi]?.12:.06}:n&&t==="corde"?{x:0,y:1,z:.6,w:7.7,h:7,a:.24,dy:.1}:e?.ph==="podium"?{x:0,y:1.9,z:.5,w:7,h:7,a:.12,dy:.16}:{x:0,y:1.6,z:.4,w:e?.ph==="boire"?7.6:7.1,h:7,a:.17,dy:e?.ph==="bienvenue"?.02:.11}}image(e,t,n,s,r){this.moi=t,this.time+=n;let a=this.time;if(this.rythme(n),this.aMesurer){this.aMesurer=!1;let g=this.r.domElement;g.clientWidth&&(g.clientWidth!==this.w||g.clientHeight!==this.h)&&this.taille()}this.aFaire.length&&e?.ph!=="jeu"&&e?.ph!=="compte"&&this.aFaire.pop()();let o=e&&e.mg&&(e.ph==="jeu"||e.ph==="compte")?e.jeu:"",l=e?.mg;if(e?.j){e.j.forEach((S,R)=>{let P=S.perso+Dt[R];this.cle[R]!==P&&(this.j[R]?.libere(),this.j[R]=new Cc(this,Br(S.perso,Dt[R])),this.cle[R]=P)}),this.places(e,t,s).forEach((S,R)=>{let P=this.j[R];P.niv=o||e.ph==="bienvenue"?0:eb(e.j[R].s.bu),P.os(P.niv>5,Dt[R]),P.sucre=e.j[R].soft,P.cote=S.cote||(R%2?-1:1),P.tient(S.objet||""),P.masque(S.masque||(S.creme?"creme":"")),P.anime(n,S);let L=this.anneaux[R];L.visible=!!e.eq&&!!e.jeu&&["regle","compte","jeu","bilan"].includes(e.ph),L.visible&&(L.position.set(P.x,P.y+.04,P.z),L.material.color.set(_i[e.eq[R]]))});let M=this.j[t];this.fleche.visible=!!M&&!!o&&!(o==="coffre"&&t===e.seul),M&&(this.fleche.position.set(M.x,M.y+3*M.e*(1-.4*(M.ch||0))+Math.sin(a*5)*.1,M.z),this.fleche.rotation.y=a*2)}else this.j.forEach(g=>g?.libere()),this.j=[],this.cle=[],this.anneaux.forEach(g=>{g.visible=!1}),this.fleche.visible=!1;this.neon.position.y=e?.ph==="accueil"?5.75:6.35;let c=this.kader,u=e?.ph==="accueil"||!e?.j;c.anime(n,{x:0,z:-4.8,y:.72,a:Math.sin(a*.5)*.25,pose:r?"parle":e?.ph==="bilan"||e?.ph==="podium"?"joie":"",e:u?1.5:1.62});let h=r&&Math.sin(a*21)+Math.sin(a*13.7)>-.2?this.ouverte:this.fermee;if(c.p.body.geometry!==h&&(c.p.body.geometry=h),this.piste.visible=o==="tartes",this.coffres.forEach((g,M)=>{g.visible=o==="coffre";let S=l?.e==="boum"||t===e?.seul&&l?.e==="cache";if(g.visible){g.h.rotation.x=an(g.h.rotation.x,S?-1.5:0,9,n);let R=l.e==="suspense"?.05:0;g.position.x=(M-1)*1.75+Math.sin(a*47+M)*R,g.scale.setScalar(l.e==="suspense"?1+Math.sin(a*30+M*2)*.03:1)}}),this.bombe.visible=o==="coffre"&&(l.e==="boum"||t===e.seul&&l.b>=0),this.bombe.visible){let g=l.e==="boum"?1.25:.8;this.bombe.scale.setScalar(g*(1+Math.sin(a*9)*.05)),this.bombe.position.set((l.b-1)*1.75,l.e==="boum"?.8:1.7,l.e==="boum"?.6:-.5)}this.corde.visible=this.fosse.visible=o==="corde",o==="corde"&&(this.cp=an(this.cp||0,l.p,11,n),this.corde.position.set(this.cp*.85,.92+Math.sin(a*40)*.012,.98),this.fosse.position.set(0,0,.75)),this.marches.forEach(g=>{g.visible=e?.ph==="podium"}),this.comptoir.visible=o==="soleil",this.arene(e,o,l,n,a),this.bouchonne(e,o,l,n,t);let f=o==="tartes"?l.p:[],p=e?.seul>=0?this.j[e.seul]:null;this.cibles.forEach((g,M)=>{let S=f[M];if(g.visible=g.t.visible=!!S,!S)return;(g.no!==S[0]||Math.abs(g.tt-S[3])>.25)&&(g.no=S[0],g.tt=S[3]),g.tt=Math.max(0,g.tt-n);let R=1-g.tt/Wh;g.position.set(S[1],0,S[2]),g.d.scale.setScalar(Math.max(.05,R));let P=p?p.x:0,L=p?p.z:3.6;g.t.position.set(P+(S[1]-P)*R,1.8*(1-R)+Math.sin(R*Ye)*2.4+.15,L+(S[2]-L)*R),g.t.rotation.set(-1-R*6,0,a*4)});for(let g of this.flaques)g.visible&&(g.v-=n*.4,g.material.opacity=Math.min(.9,g.v*1.5),g.visible=g.v>0&&o==="tartes");let v=e?.ph==="bilan"||e?.ph==="podium"||e?.ph==="cadeau"?1:.35;if(this.pf=(this.pf||0)+1,this.pf%2||n>.025){let g=this.champ||(this.champ=new Li),M=this.boule||(this.boule=new Ii);g.setFromProjectionMatrix(bi.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse));for(let[S,R]of this.public){let P=0;for(let[L,N,z,W,F]of R){if(M.center.set(L,N+1,z),M.radius=2.4,this.pf>2&&!g.intersectsSphere(M))continue;let j=Math.abs(Math.sin(a*(3.5+W*2.5)+W*9))*v;Ss.setFromEuler(Rc.set(0,F,Math.sin(a*2+W*9)*.1)),S.setMatrixAt(P++,bi.compose(Kn.set(L,N+j*.6,z),Ss,ns.setScalar(1.05)))}S.count=P,S.visible=P>0,P&&(S.instanceMatrix.needsUpdate=!0)}}this.spots.forEach((g,M)=>g.rotation.set(-.1+Math.sin(a*.7+M)*.2,0,Math.sin(a*.55+M*1.7)*.5)),this.soleil.rotation.z=a*.2;let y=a*7|0;if(y!==this.aph){this.aph=y;for(let g=0;g<26;g++)this.ampoules.setColorAt(g,er.set((g+y)%3?"#a8641a":"#fff3b0"));this.ampoules.instanceColor.needsUpdate=!0}e?.ph==="podium"&&Math.random()<n*14&&this.confettis(3);let x=!1;this.cf.forEach((g,M)=>{g.y<-8||(x=!0,g.y-=g.v*n,g.r+=g.w*n,g.y<0?(g.y=-9,this.conf.setMatrixAt(M,bi.makeScale(0,0,0))):(Ss.setFromEuler(Rc.set(g.r,g.r*.7,g.r*.3)),this.conf.setMatrixAt(M,bi.compose(Kn.set(g.x+Math.sin(g.r)*.3,g.y,g.z),Ss,ns.setScalar(1)))))}),x&&(this.conf.instanceMatrix.needsUpdate=!0),this.conf.visible=x;let m=!1;this.gt.forEach((g,M)=>{if(g.v<=0)return;m=!0,g.v-=n*1.6,g.vy-=14*n,g.x+=g.vx*n,g.y=Math.max(.05,g.y+g.vy*n),g.z+=g.vz*n;let S=Math.max(0,g.v)*g.t;this.gout.setMatrixAt(M,bi.compose(Kn.set(g.x,g.y,g.z),Ss.identity(),ns.setScalar(S)))}),m&&(this.gout.instanceMatrix.needsUpdate=!0),this.gout.visible=m;let _=this.regard(e),A=this.vue,T=this.cv===null?99:4.5;this.cv=1;for(let g of["x","y","z","w","h","a","dx","dy"])A[g]=an(A[g]||0,_[g]||0,T,n);let C=Math.tan(this.cam.fov*Ye/360),b=Math.max(A.w/2/(C*this.cam.aspect),A.h/2/C);this.secousse=Math.max(0,this.secousse-n);let d=this.secousse*.35;this.cam.position.set(A.x+Math.sin(a*.4)*.2+(Math.random()-.5)*d,A.y+Math.sin(A.a)*b+(Math.random()-.5)*d,A.z+Math.cos(A.a)*b),this.cam.lookAt(A.x,A.y,A.z),this.cam.setViewOffset(this.w,this.h,A.dx*this.w,A.dy*this.h,this.w,this.h),this.bouge=x||m||this.secousse>0||Math.abs(A.x-_.x)+Math.abs(A.y-_.y)+Math.abs(A.z-_.z)+Math.abs(A.w-_.w)+Math.abs(A.h-_.h)>.15||this.j.some(g=>g&&(g.v>.5||g.geste>0||g.saut>0||g.avale)),this.scene.fog.near=b+9,this.scene.fog.far=b+34,this.r.render(this.scene,this.cam)}sol(e,t){let n=Kn.set(e/this.w*2-1,1-t/this.h*2,.5).unproject(this.cam).sub(this.cam.position),s=-this.cam.position.y/n.y;return{x:this.cam.position.x+n.x*s,z:this.cam.position.z+n.z*s}}pixel(e,t){let n=Kn.set(e,0,t+Nn).project(this.cam),s=(n.x+1)/2*this.w,r=(1-n.y)/2*this.h;return[s,r,Math.abs((Kn.set(e+1,0,t+Nn).project(this.cam).x+1)/2*this.w-s)]}ecran(e,t=2.75){let n=typeof e=="number"?this.j[e]:e;if(!n)return null;let s=Kn.set(n.x,n.y+t*n.e*(1-.5*(n.ch||0)),n.z).project(this.cam);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}portrait(e,t=""){this.pc||(this.pc=new Map);let n=e+t,s=this.pc.get(n);if(s)return s;if(!this.pr2){this.pr2={s:new Er,c:new fn(28,1,.1,20),t:new Sn(192,192,{samples:4,colorSpace:Qt})};let{s:v,c:y}=this.pr2;v.add(new Ar("#fff","#a07fd0",2.4));let x=new Rr("#fff1d0",1.7);x.position.set(-3,5,6),v.add(x),y.position.set(.7,1.9,4.2),y.lookAt(0,1.52,0)}let{s:r,c:a,t:o}=this.pr2,l=new Wt,c=Br(e,t);for(let v in c){let y=new Ae(c[v].geo,this.peau);y.position.set(...c[v].p),l.add(y)}r.add(l),r.background=new Oe(e==="kader"||e==="kaderO"?"#ffcb2e":t).lerp(new Oe("#fff"),.45),this.r.setRenderTarget(o),this.r.render(r,a);let u=new Uint8Array(36864*4);this.r.readRenderTargetPixels(o,0,0,192,192,u),this.r.setRenderTarget(null),r.remove(l);let h=document.createElement("canvas");h.width=h.height=192;let f=h.getContext("2d"),p=f.createImageData(192,192);for(let v=0;v<192;v++)p.data.set(u.subarray((191-v)*768,(192-v)*768),v*768);return f.putImageData(p,0,0),this.pc.set(n,s=h.toDataURL()),s}};var tb=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://mqtt.eclipseprojects.io:443/mqtt"],nb=["localhost","127.0.0.1"].includes(location.hostname),om=nb&&new URLSearchParams(location.search).get("relay"),lm=new TextEncoder,ib=new TextDecoder,Ic=i=>{let e=lm.encode(i);return[e.length>>8,e.length&255,...e]};function Lc(i,e){let t=[],n=e.length;do{let r=n%128;n=n>>7,n&&(r|=128),t.push(r)}while(n);let s=new Uint8Array(1+t.length+e.length);return s[0]=i,s.set(t,1),s.set(e,1+t.length),s}var Jh=class{constructor(e,t,n,s){Object.assign(this,{url:e,topic:t,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let e;try{e=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}e.binaryType="arraybuffer",e.onopen=()=>e.send(Lc(16,[...Ic("MQTT"),4,2,0,30,...Ic("tg"+Math.random().toString(36).slice(2,14))])),e.onmessage=t=>{this.ws===e&&this.read(new Uint8Array(t.data))},e.onclose=()=>{this.ws===e&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&e.readyState===1&&e.send(Lc(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let e=this.ws;this.ws=null;try{e?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(e){this.lastIn=Date.now();let t=new Uint8Array(this.buf.length+e.length);t.set(this.buf),t.set(e,this.buf.length);let n=0;for(;n+2<=t.length;){let s=n+1,r=0,a=1,o;do{if(s>=t.length){this.buf=t.slice(n);return}o=t[s++],r+=(o&127)*a,a*=128}while(o&128&&a<3e8);if(s+r>t.length)break;let l=t[n]>>4,c=t.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(Lc(130,[0,1,...Ic(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let u=c[0]<<8|c[1];this.onText(ib.decode(c.subarray(2+u)))}n=s+r}this.buf=t.slice(n)}send(e){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(Lc(48,[...Ic(this.topic),...lm.encode(e)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},Dc=class{constructor(e,t,n,s){this.me=t,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=o=>{let l;try{l=JSON.parse(o)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===t||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},a=()=>s(this.connected);this.relays=[],this.relays=(om?om.split(","):tb).map(o=>new Jh(o,"tournee-generale/v1/"+e,r,a)),this.wake=()=>{document.hidden||this.relays.forEach(o=>{(!o.ready||Date.now()-o.lastIn>7e3)&&o.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(e=>e.ready)}send(e){let t=JSON.stringify({...e,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(t))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(e=>e.close())}},sb={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},Nc=class{constructor(e,t,n,s){Object.assign(this,{id:e,host:t,signal:n,onMessage:s,tries:0,last:0}),t&&this.offer()}get open(){return this.dc?.readyState==="open"&&performance.now()-this.last<2200}fresh(){this.close();let e=this.pc=new RTCPeerConnection(sb);return e.ondatachannel=t=>this.use(t.channel),e}use(e){this.dc=e,e.onopen=()=>{this.last=performance.now()},e.readyState==="open"&&e.onopen(),e.onmessage=t=>{this.last=performance.now();try{this.onMessage(JSON.parse(t.data))}catch{}}}async full(e){return e.iceGatheringState!=="complete"&&await new Promise(t=>{let n=setTimeout(t,1500);e.onicegatheringstatechange=()=>{e.iceGatheringState==="complete"&&(clearTimeout(n),t())}}),e.localDescription.sdp}async offer(){if(!(typeof RTCPeerConnection>"u")){this.tries++;try{let e=this.fresh();this.use(e.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await e.setLocalDescription(await e.createOffer());let t=await this.full(e);this.pc===e&&this.signal({k:"o",sdp:t})}catch{}this.veille()}}veille(){if(clearTimeout(this.timer),this.ended)return this.close();this.open&&(this.tries=0),this.timer=setTimeout(()=>this.open?this.veille():this.offer(),this.open?3e3:Math.min(6e4,7e3*1.5**this.tries))}async got(e){try{if(e.k==="o"&&!this.host){let t=this.fresh();await t.setRemoteDescription({type:"offer",sdp:String(e.sdp)}),await t.setLocalDescription(await t.createAnswer());let n=await this.full(t);this.pc===t&&this.signal({k:"a",sdp:n})}else e.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(e.sdp)})}catch{}}send(e){if(!this.open){let t=performance.now();if(this.dc?.readyState==="open"&&t-(this.essai||0)>1e3){this.essai=t;try{this.dc.send("0")}catch{}}return!1}if(this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(e),!0}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,clearTimeout(this.timer),this.close()}};var Wr=function(i,e){let s=i,r=no[e],a=null,o=0,l=null,c=[],u={},h=function(d,g){o=s*4+17,a=(function(M){let S=new Array(M);for(let R=0;R<M;R+=1){S[R]=new Array(M);for(let P=0;P<M;P+=1)S[R][P]=null}return S})(o),f(0,0),f(o-7,0),f(0,o-7),y(),v(),m(d,g),s>=7&&x(d),l==null&&(l=T(s,r,c)),_(l,g)},f=function(d,g){for(let M=-1;M<=7;M+=1)if(!(d+M<=-1||o<=d+M))for(let S=-1;S<=7;S+=1)g+S<=-1||o<=g+S||(0<=M&&M<=6&&(S==0||S==6)||0<=S&&S<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=S&&S<=4?a[d+M][g+S]=!0:a[d+M][g+S]=!1)},p=function(){let d=0,g=0;for(let M=0;M<8;M+=1){h(!0,M);let S=Ts.getLostPoint(u);(M==0||d>S)&&(d=S,g=M)}return g},v=function(){for(let d=8;d<o-8;d+=1)a[d][6]==null&&(a[d][6]=d%2==0);for(let d=8;d<o-8;d+=1)a[6][d]==null&&(a[6][d]=d%2==0)},y=function(){let d=Ts.getPatternPosition(s);for(let g=0;g<d.length;g+=1)for(let M=0;M<d.length;M+=1){let S=d[g],R=d[M];if(a[S][R]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[S+P][R+L]=!0:a[S+P][R+L]=!1}},x=function(d){let g=Ts.getBCHTypeNumber(s);for(let M=0;M<18;M+=1){let S=!d&&(g>>M&1)==1;a[Math.floor(M/3)][M%3+o-8-3]=S}for(let M=0;M<18;M+=1){let S=!d&&(g>>M&1)==1;a[M%3+o-8-3][Math.floor(M/3)]=S}},m=function(d,g){let M=r<<3|g,S=Ts.getBCHTypeInfo(M);for(let R=0;R<15;R+=1){let P=!d&&(S>>R&1)==1;R<6?a[R][8]=P:R<8?a[R+1][8]=P:a[o-15+R][8]=P}for(let R=0;R<15;R+=1){let P=!d&&(S>>R&1)==1;R<8?a[8][o-R-1]=P:R<9?a[8][15-R-1+1]=P:a[8][15-R-1]=P}a[o-8][8]=!d},_=function(d,g){let M=-1,S=o-1,R=7,P=0,L=Ts.getMaskFunction(g);for(let N=o-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let z=0;z<2;z+=1)if(a[S][N-z]==null){let W=!1;P<d.length&&(W=(d[P]>>>R&1)==1),L(S,N-z)&&(W=!W),a[S][N-z]=W,R-=1,R==-1&&(P+=1,R=7)}if(S+=M,S<0||o<=S){S-=M,M=-M;break}}},A=function(d,g){let M=0,S=0,R=0,P=new Array(g.length),L=new Array(g.length);for(let F=0;F<g.length;F+=1){let j=g[F].dataCount,X=g[F].totalCount-j;S=Math.max(S,j),R=Math.max(R,X),P[F]=new Array(j);for(let Ee=0;Ee<P[F].length;Ee+=1)P[F][Ee]=255&d.getBuffer()[Ee+M];M+=j;let H=Ts.getErrorCorrectPolynomial(X),le=io(P[F],H.getLength()-1).mod(H);L[F]=new Array(H.getLength()-1);for(let Ee=0;Ee<L[F].length;Ee+=1){let J=Ee+le.getLength()-L[F].length;L[F][Ee]=J>=0?le.getAt(J):0}}let N=0;for(let F=0;F<g.length;F+=1)N+=g[F].totalCount;let z=new Array(N),W=0;for(let F=0;F<S;F+=1)for(let j=0;j<g.length;j+=1)F<P[j].length&&(z[W]=P[j][F],W+=1);for(let F=0;F<R;F+=1)for(let j=0;j<g.length;j+=1)F<L[j].length&&(z[W]=L[j][F],W+=1);return z},T=function(d,g,M){let S=cm.getRSBlocks(d,g),R=um();for(let L=0;L<M.length;L+=1){let N=M[L];R.put(N.getMode(),4),R.put(N.getLength(),Ts.getLengthInBits(N.getMode(),d)),N.write(R)}let P=0;for(let L=0;L<S.length;L+=1)P+=S[L].dataCount;if(R.getLengthInBits()>P*8)throw"code length overflow. ("+R.getLengthInBits()+">"+P*8+")";for(R.getLengthInBits()+4<=P*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=P*8||(R.put(236,8),R.getLengthInBits()>=P*8));)R.put(17,8);return A(R,S)};u.addData=function(d,g){g=g||"Byte";let M=null;switch(g){case"Numeric":M=rb(d);break;case"Alphanumeric":M=ab(d);break;case"Byte":M=ob(d);break;case"Kanji":M=lb(d);break;default:throw"mode:"+g}c.push(M),l=null},u.isDark=function(d,g){if(d<0||o<=d||g<0||o<=g)throw d+","+g;return a[d][g]},u.getModuleCount=function(){return o},u.make=function(){if(s<1){let d=1;for(;d<40;d++){let g=cm.getRSBlocks(d,r),M=um();for(let R=0;R<c.length;R++){let P=c[R];M.put(P.getMode(),4),M.put(P.getLength(),Ts.getLengthInBits(P.getMode(),d)),P.write(M)}let S=0;for(let R=0;R<g.length;R++)S+=g[R].dataCount;if(M.getLengthInBits()<=S*8)break}s=d}h(!1,p())},u.createTableTag=function(d,g){d=d||2,g=typeof g>"u"?d*4:g;let M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+g+"px;",M+='">',M+="<tbody>";for(let S=0;S<u.getModuleCount();S+=1){M+="<tr>";for(let R=0;R<u.getModuleCount();R+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+d+"px;",M+=" height: "+d+"px;",M+=" background-color: ",M+=u.isDark(S,R)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},u.createSvgTag=function(d,g,M,S){let R={};typeof arguments[0]=="object"&&(R=arguments[0],d=R.cellSize,g=R.margin,M=R.alt,S=R.title),d=d||2,g=typeof g>"u"?d*4:g,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-title":null;let P=u.getModuleCount()*d+g*2,L,N,z,W,F="",j;for(j="l"+d+",0 0,"+d+" -"+d+",0 0,-"+d+"z ",F+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',F+=R.scalable?"":' width="'+P+'px" height="'+P+'px"',F+=' viewBox="0 0 '+P+" "+P+'" ',F+=' preserveAspectRatio="xMinYMin meet"',F+=S.text||M.text?' role="img" aria-labelledby="'+C([S.id,M.id].join(" ").trim())+'"':"",F+=">",F+=S.text?'<title id="'+C(S.id)+'">'+C(S.text)+"</title>":"",F+=M.text?'<description id="'+C(M.id)+'">'+C(M.text)+"</description>":"",F+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',F+='<path d="',z=0;z<u.getModuleCount();z+=1)for(W=z*d+g,L=0;L<u.getModuleCount();L+=1)u.isDark(z,L)&&(N=L*d+g,F+="M"+N+","+W+j);return F+='" stroke="transparent" fill="black"/>',F+="</svg>",F},u.createDataURL=function(d,g){d=d||2,g=typeof g>"u"?d*4:g;let M=u.getModuleCount()*d+g*2,S=g,R=M-g;return fb(M,M,function(P,L){if(S<=P&&P<R&&S<=L&&L<R){let N=Math.floor((P-S)/d),z=Math.floor((L-S)/d);return u.isDark(z,N)?0:1}else return 1})},u.createImgTag=function(d,g,M){d=d||2,g=typeof g>"u"?d*4:g;let S=u.getModuleCount()*d+g*2,R="";return R+="<img",R+=' src="',R+=u.createDataURL(d,g),R+='"',R+=' width="',R+=S,R+='"',R+=' height="',R+=S,R+='"',M&&(R+=' alt="',R+=C(M),R+='"'),R+="/>",R};let C=function(d){let g="";for(let M=0;M<d.length;M+=1){let S=d.charAt(M);switch(S){case"<":g+="&lt;";break;case">":g+="&gt;";break;case"&":g+="&amp;";break;case'"':g+="&quot;";break;default:g+=S;break}}return g},b=function(d){d=typeof d>"u"?2:d;let M=u.getModuleCount()*1+d*2,S=d,R=M-d,P,L,N,z,W,F={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},j={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(P=0;P<M;P+=2){for(N=Math.floor((P-S)/1),z=Math.floor((P+1-S)/1),L=0;L<M;L+=1)W="\u2588",S<=L&&L<R&&S<=P&&P<R&&u.isDark(N,Math.floor((L-S)/1))&&(W=" "),S<=L&&L<R&&S<=P+1&&P+1<R&&u.isDark(z,Math.floor((L-S)/1))?W+=" ":W+="\u2588",X+=d<1&&P+1>=R?j[W]:F[W];X+=`
`}return M%2&&d>0?X.substring(0,X.length-M-1)+Array(M+1).join("\u2580"):X.substring(0,X.length-1)};return u.createASCII=function(d,g){if(d=d||1,d<2)return b(g);d-=1,g=typeof g>"u"?d*2:g;let M=u.getModuleCount()*d+g*2,S=g,R=M-g,P,L,N,z,W=Array(d+1).join("\u2588\u2588"),F=Array(d+1).join("  "),j="",X="";for(P=0;P<M;P+=1){for(N=Math.floor((P-S)/d),X="",L=0;L<M;L+=1)z=1,S<=L&&L<R&&S<=P&&P<R&&u.isDark(N,Math.floor((L-S)/d))&&(z=0),X+=z?W:F;for(N=0;N<d;N+=1)j+=X+`
`}return j.substring(0,j.length-1)},u.renderTo2dContext=function(d,g){g=g||2;let M=u.getModuleCount();for(let S=0;S<M;S++)for(let R=0;R<M;R++)d.fillStyle=u.isDark(S,R)?"black":"white",d.fillRect(R*g,S*g,g,g)},u};Wr.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};Wr.createStringToBytes=function(i,e){let t=(function(){let s=ub(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),h=r(),f=String.fromCharCode(l<<8|c),p=u<<8|h;o[f]=p,a+=1}if(a!=e)throw a+" != "+e;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=t[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var vn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},no={L:1,M:0,Q:3,H:2},Es={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Ts=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Es.PATTERN000:return function(o,l){return(o+l)%2==0};case Es.PATTERN001:return function(o,l){return o%2==0};case Es.PATTERN010:return function(o,l){return l%3==0};case Es.PATTERN011:return function(o,l){return(o+l)%3==0};case Es.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Es.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Es.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Es.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=io([1],0);for(let l=0;l<a;l+=1)o=o.multiply(io([1,ws.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case vn.MODE_NUMBER:return 10;case vn.MODE_ALPHA_NUM:return 9;case vn.MODE_8BIT_BYTE:return 8;case vn.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case vn.MODE_NUMBER:return 12;case vn.MODE_ALPHA_NUM:return 11;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case vn.MODE_NUMBER:return 14;case vn.MODE_ALPHA_NUM:return 13;case vn.MODE_8BIT_BYTE:return 16;case vn.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let h=0;h<o;h+=1)for(let f=0;f<o;f+=1){let p=0,v=a.isDark(h,f);for(let y=-1;y<=1;y+=1)if(!(h+y<0||o<=h+y))for(let x=-1;x<=1;x+=1)f+x<0||o<=f+x||y==0&&x==0||v==a.isDark(h+y,f+x)&&(p+=1);p>5&&(l+=3+p-5)}for(let h=0;h<o-1;h+=1)for(let f=0;f<o-1;f+=1){let p=0;a.isDark(h,f)&&(p+=1),a.isDark(h+1,f)&&(p+=1),a.isDark(h,f+1)&&(p+=1),a.isDark(h+1,f+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let h=0;h<o;h+=1)for(let f=0;f<o-6;f+=1)a.isDark(h,f)&&!a.isDark(h,f+1)&&a.isDark(h,f+2)&&a.isDark(h,f+3)&&a.isDark(h,f+4)&&!a.isDark(h,f+5)&&a.isDark(h,f+6)&&(l+=40);for(let h=0;h<o;h+=1)for(let f=0;f<o-6;f+=1)a.isDark(f,h)&&!a.isDark(f+1,h)&&a.isDark(f+2,h)&&a.isDark(f+3,h)&&a.isDark(f+4,h)&&!a.isDark(f+5,h)&&a.isDark(f+6,h)&&(l+=40);let c=0;for(let h=0;h<o;h+=1)for(let f=0;f<o;f+=1)a.isDark(f,h)&&(c+=1);let u=Math.abs(100*c/o/o-50)/5;return l+=u*10,l},s})(),ws=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),io=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=ws.gexp(ws.glog(n.getAt(a))+ws.glog(s.getAt(o)));return io(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=ws.glog(n.getAt(0))-ws.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=ws.gexp(ws.glog(s.getAt(o))+r);return io(a,0).mod(s)},n},cm=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},t={},n=function(s,r){switch(r){case no.L:return i[(s-1)*4+0];case no.M:return i[(s-1)*4+1];case no.Q:return i[(s-1)*4+2];case no.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let u=a[c*3+0],h=a[c*3+1],f=a[c*3+2];for(let p=0;p<u;p+=1)l.push(e(h,f))}return l},t})(),um=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},rb=function(i){let e=vn.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(a){return t.length},n.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},ab=function(i){let e=vn.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let a=t,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},ob=function(i){let e=vn.MODE_8BIT_BYTE,t=i,n=Wr.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},lb=function(i){let e=vn.MODE_KANJI,t=i,n=Wr.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},hm=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},cb=function(){let i=0,e=0,t=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},ub=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},hb=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,u,h){s[u*t+c]=h},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let u=2,h=o(u);c.writeByte(u);let f=0;for(;h.length-f>255;)c.writeByte(255),c.writeBytes(h,f,255),f+=255;c.writeByte(h.length-f),c.writeBytes(h,f,h.length-f),c.writeByte(0),c.writeString(";")};let a=function(c){let u=c,h=0,f=0,p={};return p.write=function(v,y){if(v>>>y)throw"length over";for(;h+y>=8;)u.writeByte(255&(v<<h|f)),y-=8-h,v>>>=8-h,f=0,h=0;f=v<<h|f,h=h+y},p.flush=function(){h>0&&u.writeByte(f)},p},o=function(c){let u=1<<c,h=(1<<c)+1,f=c+1,p=l();for(let _=0;_<u;_+=1)p.add(String.fromCharCode(_));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(h));let v=hm(),y=a(v);y.write(u,f);let x=0,m=String.fromCharCode(s[x]);for(x+=1;x<s.length;){let _=String.fromCharCode(s[x]);x+=1,p.contains(m+_)?m=m+_:(y.write(p.indexOf(m),f),p.size()<4095&&(p.size()==1<<f&&(f+=1),p.add(m+_)),m=_)}return y.write(p.indexOf(m),f),y.write(h,f),y.flush(),v.toByteArray()},l=function(){let c={},u=0,h={};return h.add=function(f){if(h.contains(f))throw"dup key:"+f;c[f]=u,u+=1},h.size=function(){return u},h.indexOf=function(f){return c[f]},h.contains=function(f){return typeof c[f]<"u"},h};return r},fb=function(i,e,t){let n=hb(i,e);for(let o=0;o<e;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,t(l,o));let s=hm();n.write(s);let r=cb(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},fm=Wr,LS=Wr.stringToBytes;var Mt="#1b1330",jr=Math.PI*2,Xr=264,dm={solo:[["#ff7fb0","#f0287f"],["#f75fa6","#c4137a"]],ffa:[["#ffd45c","#ff9d14"],["#ffb950","#f5761a"]],duo:[["#6fc0ff","#1f72ea"],["#6fc0ff","#1f72ea"]],"+2":[["#6ff09a","#16a34a"]],"+5":[["#57408f","#150c2b"]]},bm=[["#f0287f","1 contre 3"],["#ff9d14","Chacun pour soi"],["#1f72ea","2 contre 2"]],Zh=i=>Ac.filter(e=>Qe[e].mode===i),pm=Zh("ffa"),qr=Zh("solo"),so=Zh("duo"),mm=[[qr[0]],["+2"],[qr[1],so[0]],[qr[2]],[so[1],qr[3]],["+5"],[qr[4],so[2]],[so[3]],...qr.slice(5).map(i=>[i]),...so.slice(4).map(i=>[i])],Yr=Array.from({length:Math.max(pm.length,mm.length)},(i,e)=>[pm[e],...mm[e]||[]]).flat().filter(Boolean),ie,$r=(i,e=3.5)=>{i&&(ie.fillStyle=i,ie.fill()),e&&(ie.lineWidth=e,ie.strokeStyle=Mt,ie.stroke())},yt=(i,e,t,n,s)=>{ie.beginPath(),ie.arc(e,t,n,0,jr),$r(i,s)},is=(i,e,t)=>{ie.beginPath(),e.forEach(([n,s],r)=>r?ie.lineTo(n,s):ie.moveTo(n,s)),ie.closePath(),$r(i,t)},wn=(i,e,t,n,s,r)=>is(i,[[e,t],[e+n,t],[e+n,t+s],[e,t+s]],r),Zt=(i,e,...t)=>{ie.beginPath(),t.forEach(([n,s],r)=>r?ie.lineTo(n,s):ie.moveTo(n,s)),ie.lineWidth=e,ie.strokeStyle=i,ie.stroke()},gm=()=>{ie.beginPath(),ie.arc(9,3,7,-1.5,1.5),ie.lineWidth=9,ie.strokeStyle=Mt,ie.stroke(),ie.lineWidth=3,ie.strokeStyle="#fff",ie.stroke(),wn("#ffb21f",-12,-9,20,25),Zt("#ffe08a",3,[-6,-2],[-6,10]),Zt("#ffe08a",3,[1,-2],[1,10]);for(let[i,e,t]of[[-10,-10,6],[6,-10,6],[-2,-13,7]])yt("#fff",i,e,t);yt("#fff",-2,-9,6,0)},xm={tartes(){is("#d98a3a",[[-17,2],[17,2],[11,15],[-11,15]]);for(let[i,e,t]of[[-10,-1,7],[10,-1,7],[0,-5,9]])yt("#fff",i,e,t);wn("#fff",-11,-3,22,5,0),yt("#ff3b4e",0,-14,4.5)},coffre(){ie.beginPath(),ie.moveTo(-16,-2),ie.quadraticCurveTo(-16,-15,0,-15),ie.quadraticCurveTo(16,-15,16,-2),ie.closePath(),$r("#b8703a"),wn("#8f4f24",-16,-2,32,16),wn("#ffcb2e",-5,-6,10,11),yt(Mt,0,0,2,0)},aveugle(){ie.beginPath(),ie.arc(-1,0,16,.9,5.1),ie.quadraticCurveTo(-8,2,9,12.5),ie.closePath(),$r("#ffe066"),yt("#8a4bff",10,-7,3,2.5)},videur(){Zt(Mt,5,[-17,-6],[17,-6]);for(let i of[-9,9])ie.beginPath(),ie.moveTo(i-8,-7),ie.lineTo(i+8,-7),ie.quadraticCurveTo(i+8,8,i,8),ie.quadraticCurveTo(i-8,8,i-8,-7),$r("#2b2250"),Zt("#fff",2.5,[i-4,-3],[i-1,-3])},soleil(){ie.beginPath(),ie.moveTo(-18,0),ie.quadraticCurveTo(0,-20,18,0),ie.quadraticCurveTo(0,20,-18,0),$r("#fff"),yt("#2f8dff",0,0,7.5),yt(Mt,0,0,3.2,0),yt("#fff",2.5,-2.5,1.8,0)},degaine(){is("#ffe03b",[[4,-18],[-12,3],[-2,3],[-5,18],[12,-5],[2,-5]])},pinte:gm,coupe(){is("#ffcb2e",[[-17,4],[14,-13],[17,4]]),wn("#ffb21f",-17,4,34,11),yt("#e08a00",-6,10,3,0),yt("#e08a00",8,9,2.5,0),yt("#e08a00",7,-2,3,0)},chrono(){wn("#ff3b4e",-4,-19,8,6),yt("#ff3b4e",0,2,15),yt("#fff",0,2,10,2.5),Zt(Mt,3,[0,2],[0,-4]),Zt(Mt,3,[0,2],[4,4])},differences(){Zt(Mt,10,[5,5],[14,14]),Zt("#ff8a1f",4.5,[6,6],[14,14]),yt("#a8e6ff",-3,-3,11.5,4),Zt("#fff",3,[-9,-4],[-5,-9])},babyfoot(){Zt(Mt,6,[-19,-5],[19,-5]),Zt("#cfd6e6",2,[-18,-5],[18,-5]),wn("#2f8dff",-6,-9,12,16),wn("#2f8dff",-4,7,8,8),yt("#ffc79a",0,-13,5),yt("#fff",13,11,5)},bouchons(){ie.save(),ie.rotate(.6),wn("#1f8a4c",-7,-2,14,20),is("#1f8a4c",[[-7,-2],[-3,-9],[3,-9],[7,-2]]),wn("#fff",-7,4,14,7,2.5),wn("#ffcb2e",-4,-12,8,5),ie.restore(),wn("#d99a55",7,-18,8,7,3),Zt("#fff",3,[2,-18],[4,-14]),Zt("#fff",3,[17,-6],[13,-8])},vote(){wn("#fff",-7,-18,14,16),Zt("#ff3b4e",3,[-3,-14],[3,-8]),Zt("#ff3b4e",3,[3,-14],[-3,-8]),wn("#8a4bff",-16,-3,32,18),Zt(Mt,3.5,[-9,2],[9,2])},pistolets(){is("#2fc95a",[[-15,-10],[12,-10],[12,-1],[1,-1],[-3,13],[-13,13],[-10,-1],[-15,-1]]),wn("#ffcb2e",-8,-16,11,6),yt("#3fb4ff",17,-6,3.5,2.5)},sumo(){yt("#ff4b4b",-9,4,9.5),yt("#2f8dff",9,4,9.5),is("#ffe03b",[[0,-19],[3,-12],[10,-12],[4,-7],[0,-2],[-4,-7],[-10,-12],[-3,-12]],2.5);for(let[i,e]of[[-9,1],[9,-1]])yt(Mt,i+e*4,2,1.8,0)},corde(){Zt(Mt,11,[-18,3],[18,3]),Zt("#e8c38a",5.5,[-18,3],[18,3]);for(let i of[-12,-6,6,12])Zt("#a87a3c",2,[i-1.5,5.5],[i+1.5,.5]);is("#ff3b4e",[[-5,-2],[5,-2],[5,16],[0,11],[-5,16]],3)},telepathie(){for(let i of[3.5,0])for(let[e,t,n]of[[-9,-3,8],[9,-3,8],[0,-8,9],[0,1,8]])yt("#fff",e,t,n,i);yt("#fff",-8,13,3.5,2.5);for(let i of[-7,0,7])yt("#8a4bff",i,-4,2.3,0)},"+2":gm,"+5"(){is("#ffcb2e",[[-16,12],[-18,-10],[-8,-1],[0,-15],[8,-1],[18,-10],[16,12]]),yt("#ff3b4e",0,5,3,2),yt("#3fb4ff",-9,6,2.2,1.5),yt("#3fb4ff",9,6,2.2,1.5)}};function Kh(i,e=-1){let t=Yr.length,n=Math.PI/t,s={};if(ie=i.getContext("2d"),ie.setTransform(i.width/600,0,0,i.width/600,i.width/2,i.width/2),ie.clearRect(-300,-300,600,600),ie.lineJoin=ie.lineCap="round",Yr.forEach((r,a)=>{let o=Qe[r],l=o?o.mode:r,c=o?o.court:r+" GORG\xC9ES",u=a*jr/t-Math.PI/2;s[l]=(s[l]||0)+1;let[h,f]=dm[l][s[l]%dm[l].length],p=ie.createRadialGradient(0,0,50,0,0,Xr);p.addColorStop(0,f),p.addColorStop(1,h);let v=()=>{ie.beginPath(),ie.moveTo(0,0),ie.arc(0,0,Xr,u-n,u+n),ie.closePath()};v(),ie.fillStyle=p,ie.fill(),ie.lineWidth=5,ie.strokeStyle=Mt,ie.stroke(),ie.save(),ie.rotate(u),ie.beginPath(),ie.moveTo(70,-70*Math.tan(n)+4.5),ie.lineTo(Xr-4,-(Xr-4)*Math.tan(n)*.985+5),ie.lineWidth=2.5,ie.strokeStyle="#ffffff66",ie.stroke(),ie.font="100px Lilita",ie.textAlign="right",ie.textBaseline="middle";let y=[...c].map(A=>ie.measureText(A).width/100),x=A=>{let T=200,C=[];for(let b=c.length-1;b>=0;b--){let d=A*(.12+.88*T/200);C.push([c[b],T,d]),T-=y[b]*d}return[C,T]},m=47;for(;x(m)[1]<74;)m--;let _=x(m)[0];ie.strokeStyle=Mt;for(let[A,T,C]of _)ie.font=C+"px Lilita",ie.lineWidth=C*.24,ie.strokeText(A,T,1+C*.04);ie.fillStyle=r==="+5"?"#ffcb2e":"#fff";for(let[A,T,C]of _)ie.font=C+"px Lilita",ie.fillText(A,T,1);ie.translate(231,0),ie.rotate(Math.PI/2),ie.beginPath(),ie.arc(0,3,27,0,jr),ie.fillStyle=Mt,ie.fill(),ie.beginPath(),ie.arc(0,0,26,0,jr),ie.fillStyle=r==="+5"?"#8a4bff":"#fff6e0",ie.fill(),ie.lineWidth=4,ie.strokeStyle=Mt,ie.stroke(),xm[r]&&xm[r](),ie.restore(),e>=0&&e!==a&&(v(),ie.fillStyle="#1b133088",ie.fill())}),e>=0){let r=e*jr/t-Math.PI/2;ie.beginPath(),ie.moveTo(0,0),ie.arc(0,0,Xr-3,r-n,r+n),ie.closePath(),ie.lineWidth=9,ie.strokeStyle="#fff",ie.stroke()}}var vm=20,Uc=282,_m=`<path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="${Mt}" stroke-width="11"/><path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M-14-16H14L12 22Q12 25 8 25H-8Q-12 25-12 22Z" fill="#ffb21f" stroke="${Mt}" stroke-width="4" stroke-linejoin="round"/><path d="M-6-4V16M1-4V16M8-4V16" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/><path d="M-17-13Q-22-22-13-25Q-9-33 0-29Q9-34 13-25Q22-22 17-13Q13-8 9-12Q7-3 2-6Q0-10-3-11Q-12-7-17-13Z" fill="#fff" stroke="${Mt}" stroke-width="4" stroke-linejoin="round"/>`,db=[[-34,-34,5],[-15,-50,6.5],[6,-56,5],[22,-46,7],[38,-28,4.5],[0,-40,4]],ym=()=>`<svg viewBox="-300 -300 600 600" aria-hidden="true"><defs><linearGradient id="orR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".35" stop-color="#ffc21f"/><stop offset=".7" stop-color="#e58a00"/><stop offset="1" stop-color="#ffd452"/></linearGradient><linearGradient id="lui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="omb"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient></defs>
<circle r="${Xr}" fill="url(#omb)"/><path d="M-225-92A243 243 0 0 1 225-92Q0-190-225-92Z" fill="url(#lui)"/><circle r="${Uc}" fill="none" stroke="${Mt}" stroke-width="36"/><circle r="${Uc}" fill="none" stroke="url(#orR)" stroke-width="27"/>${Array.from({length:vm},(i,e)=>{let t=(e+.5)*jr/vm,n=`cx="${(Math.cos(t)*Uc).toFixed(1)}" cy="${(Math.sin(t)*Uc).toFixed(1)}"`;return`<circle ${n} r="8.500" fill="#b4560a" stroke="${Mt}" stroke-width="2.500"/><g class="amp${e%2?" b":""}"><circle ${n} r="14" fill="#fff6c0" opacity=".45"/><circle ${n} r="7.500" fill="#fffbe0"/></g>`}).join("")}
<circle r="60" cy="4" fill="${Mt}"/><circle r="58" fill="url(#orR)" stroke="${Mt}" stroke-width="5"/><circle r="47" fill="#5b2aa8" stroke="${Mt}" stroke-width="4"/><g transform="translate(0 5)"><g transform="translate(-20 0)"><g class="pinteR">${_m}</g></g><g transform="translate(20 0) scale(-1 1)"><g class="pinteR">${_m}</g></g>${db.map(([i,e,t])=>`<circle class="goutte" style="--x:${i}px;--y:${e}px" cy="-20" r="${t}" fill="#fff" stroke="${Mt}" stroke-width="2.500"/>`).join("")}</g></svg><b class="fleche"><svg viewBox="0 0 60 74"><path d="M30 70L6 26A25 25 0 1 1 54 26Z" fill="#ff2f7d" stroke="${Mt}" stroke-width="6" stroke-linejoin="round"/><circle cx="30" cy="25" r="11" fill="#fff" stroke="${Mt}" stroke-width="5"/><path d="M14 18A19 19 0 0 1 25 8" stroke="#ffb3d0" stroke-width="4" fill="none" stroke-linecap="round"/></svg></b>`;var et,Oc,Em={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},Qn={sons:Em.get("tgSons")!=="0"};function oo(){if(Qn.sons)try{et||(et=new(window.AudioContext||window.webkitAudioContext)),et.state!=="running"&&et.resume()}catch{}}var tf=()=>{try{et?.state==="running"&&et.suspend()}catch{}};addEventListener("pointerdown",oo,!0);addEventListener("click",oo,!0);function nt(i,e=.15,t="triangle",n=.1,s=i,r=0){if(!Qn.sons||et?.state!=="running")return;let a=et.currentTime+r,o=et.createOscillator(),l=et.createGain();o.type=t,o.frequency.setValueAtTime(i,a),o.frequency.exponentialRampToValueAtTime(Math.max(30,s),a+e),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(8e-4,a+e),o.connect(l).connect(et.destination),o.start(a),o.stop(a+e)}function en(i=1,e=.1,t=1200,n=0,s=0){if(!Qn.sons||et?.state!=="running")return;if(!Oc){Oc=et.createBuffer(1,et.sampleRate,et.sampleRate);let c=Oc.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1}let r=et.currentTime+n,a=et.createBufferSource(),o=et.createBiquadFilter(),l=et.createGain();a.buffer=Oc,a.loop=!0,o.type="bandpass",o.frequency.value=t,o.Q.value=.8,l.gain.setValueAtTime(s?.001:e,r),s&&l.gain.exponentialRampToValueAtTime(e,r+s),l.gain.exponentialRampToValueAtTime(8e-4,r+i),a.connect(o).connect(l).connect(et.destination),a.start(r),a.stop(r+i)}var Jr=(i,e=.1,t="triangle",n=.12)=>i.forEach((s,r)=>s&&nt(s,e*2.2,t,n,s,r*e)),ht=i=>({tic:()=>nt(1100,.04,"square",.035,700),bouton:()=>nt(520,.08,"triangle",.1,780),roue:()=>{let e=0;for(let t=0;t<40;t++)e+=.035+(t/40)**3*.3,e<4.3&&nt(900,.035,"square",.04,500,e)},tchin:()=>{for(let e of[.27,.72])nt(2350,.4,"sine",.07,2300,e),nt(3120,.3,"triangle",.035,3060,e)},piece:()=>{let e=.1,t=0;for(;e<4.4;)nt(1250-t*8,.035,"square",.035,700,e),e+=.06+(e/4.4)**3*.42,t++;[4.75,5,5.25,5.5,5.7,5.88].forEach((n,s)=>nt(95+s*9,.13,"sine",.16,60,n)),nt(1500,.25,"triangle",.09,1100,6.25)},choisi:()=>{Jr([523,659,784,1046],.08),en(1.4,.07,1500,.2,.3)},gorgee:()=>nt(250+Math.random()*50,.12,"sine",.16,430),tranche:()=>{nt(1800,.07,"triangle",.1,500),en(.12,.2,2600),nt(150,.1,"sine",.3,70,.06)},lance:()=>en(.25,.1,700),splat:()=>{nt(180,.16,"sine",.22,60),en(.2,.18,500)},creme:()=>{nt(160,.22,"sine",.3,50),en(.35,.25,600),ht("rires")},rires:()=>{for(let e=0;e<5;e++)nt(420+Math.random()*160,.1,"sawtooth",.018,300,.15+e*.12)},foule:()=>{en(2.2,.1,1300,0,.4);for(let e=0;e<12;e++)en(.05,.1,2200,.1+Math.random()*1.6)},boo:()=>{nt(180,.9,"sawtooth",.05,120),nt(186,.9,"sawtooth",.05,116)},trombone:()=>[[311,0],[294,.28],[277,.56],[262,.84]].forEach(([e,t],n)=>nt(e,n===3?.8:.26,"sawtooth",.06,n===3?235:e,t)),tambour:()=>{for(let e=0;e<44;e++)nt(120,.05,"triangle",.07+e*.003,80,e*.05)},boum:()=>{nt(120,.9,"sine",.45,30),en(.9,.4,300)},feu:()=>{nt(620,.09,"square",.035,160),en(.07,.06,1800)},balle:()=>nt(240,.12,"sine",.2,90),pare:()=>{nt(1250,.2,"triangle",.1,1500)},coule:()=>en(.16,.05,700+Math.random()*500),ko:()=>{nt(300,.5,"sawtooth",.07,60),en(.4,.25,500)},chute:()=>{nt(900,.7,"triangle",.12,120),en(.3,.22,400,.65)},atchoum:()=>{en(.12,.06,2500),en(.3,.25,1500,.14),nt(420,.2,"sawtooth",.04,200,.14)},faux:()=>nt(140,.4,"sawtooth",.1,90),compte:()=>[0,1,2].forEach(e=>nt(440,.15,"square",.06,440,e)),go:()=>nt(880,.4,"square",.08,880),glou:()=>{for(let e=0;e<3;e++)nt(260+e*40,.11,"sine",.22,420+e*50,e*.17)},or:()=>{for(let e=0;e<4;e++)nt(660,.22,"square",.06,990,e*.4),nt(990,.2,"square",.06,660,e*.4+.2)},victoire:()=>{Jr([523,523,523,659,784,0,659,784,1046],.13,"square",.06),ht("foule")},offre:()=>Jr([660,880],.08),arrive:()=>Jr([520,780],.08),seconde:()=>nt(700,.06,"square",.05),vent:()=>en(1.6,.16,650,0,.5),choisi2:()=>Jr([784,1175],.06),pop:()=>{nt(420,.09,"sine",.25,950),en(.12,.12,1600,.02)},verre:()=>{for(let e=0;e<6;e++)nt(1700+Math.random()*1900,.16,"triangle",.05,1500,e*.045);en(.25,.12,4200)},tape2:()=>{nt(210,.1,"triangle",.22,90),en(.06,.14,2400)},bande:()=>nt(330,.05,"triangle",.07,190),but:()=>{Jr([523,659,784,1046],.09,"square",.06),ht("foule")},tape:()=>nt(300,.04,"square",.025,200)})[i]?.(),nf=0,sf=()=>performance.now()<nf,Tm=i=>{nf=performance.now()+Math.min(5e3,500+i.length*45)},rf=()=>{nf=0},wm=i=>{Qn.sons=i,Em.set("tgSons",i?"1":"0"),i?oo():(af(!1),tf())},pb=[[0,3,7,10],[5,9,12,15],[10,14,17,21],[3,7,10,14],[8,12,15,19],[5,8,12,15],[7,11,14,17],[7,11,14,17]],mb=[0,null,null,0,null,null,12,null,0,null,7,null,10,null,7,12],gb=[0,0,1,0,0,1,0,0,0,0,1,0,0,1,0,0],xb=[[12,0,15,0,0,17,0,15,0,0,12,0,10,0,0,0],[9,0,12,0,0,15,0,17,0,0,15,0,0,0,0,0],[14,0,17,0,0,22,0,21,0,0,17,0,14,0,0,0],[15,0,14,0,0,10,0,7,0,0,0,0,10,0,12,0],[12,0,15,0,0,19,0,20,0,0,19,0,15,0,0,0],[17,0,15,0,0,12,0,8,0,0,0,0,12,0,15,0],[14,0,0,14,0,0,17,0,19,0,17,0,14,0,11,0],[19,0,17,0,14,0,11,0,7,0,0,0,0,0,0,0]],zc={calme:{t:104,v:.5},normal:{t:112,v:.6},vif:{t:134,v:.72},fete:{t:122,v:.85}},As=null,Bc=0,Zr=0,ao=zc.calme,ro=0,Fc,Qh=i=>130.81*2**(i/12);function ef(i,e,t,n,s,r){let a=et.createOscillator(),o=et.createGain(),l=et.createBiquadFilter();a.type=n,a.frequency.value=i,l.type="lowpass",l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(r*.3,e+t),o.gain.setValueAtTime(8e-4,e),o.gain.exponentialRampToValueAtTime(s,e+.008),o.gain.exponentialRampToValueAtTime(8e-4,e+t),a.connect(l).connect(o).connect(As),a.start(e),a.stop(e+t+.02)}function Mm(i,e,t,n,s="highpass"){if(!Fc){Fc=et.createBuffer(1,et.sampleRate/2,et.sampleRate);let l=Fc.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1}let r=et.createBufferSource(),a=et.createBiquadFilter(),o=et.createGain();r.buffer=Fc,a.type=s,a.frequency.value=n,o.gain.setValueAtTime(t,i),o.gain.exponentialRampToValueAtTime(8e-4,i+e),r.connect(a).connect(o).connect(As),r.start(i),r.stop(i+e)}function vb(i){let e=et.createOscillator(),t=et.createGain();e.frequency.setValueAtTime(140,i),e.frequency.exponentialRampToValueAtTime(45,i+.12),t.gain.setValueAtTime(.34,i),t.gain.exponentialRampToValueAtTime(8e-4,i+.2),e.connect(t).connect(As),e.start(i),e.stop(i+.22)}function _b(i,e){let t=Bc%16,n=(Bc/16|0)%32,s=pb[n%8],r=ao===zc.calme,a=mb[t];if(t%4===0&&(!r||t%8===0)&&vb(i),(t===4||t===12)&&Mm(i,.13,r?.06:.12,1500,"bandpass"),(t%2===0||ao===zc.vif)&&Mm(i,t%4===2?.09:.035,.045,7500),a!==null&&ef(Qh(s[0]-12-(s[0]>7?12:0)+a),i,e*1.7,"sawtooth",.2,620),gb[t])for(let l of s.slice(1))ef(Qh(l+(l>14?0:12)),i,.13,"square",.026,2400);let o=xb[n%8][t];o&&(n>>3)%2&&ef(Qh(o+12),i,e*2.6,"triangle",.11,3600),Bc++}function Sm(){if(et?.state!=="running")return;let i=et.currentTime+.45;for(Zr<et.currentTime&&(Zr=et.currentTime+.06);Zr<i;){let e=15/ao.t;_b(Zr+(Bc%2?e*.16:0),e),Zr+=e}}function af(i,e="normal"){if(i=i&&Qn.sons&&et?.state==="running",ao=zc[e],!As){if(!i)return;As=et.createGain(),As.gain.value=0,As.connect(et.destination)}As.gain.setTargetAtTime(i?ao.v*.55:0,et.currentTime,i?.35:.05),i&&!ro?(Zr=0,ro=setInterval(Sm,120),Sm()):!i&&ro&&(clearInterval(ro),ro=0)}window.__tg=1;var Y=i=>document.getElementById(i),Te=()=>performance.now()/1e3,Zc=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),Bm=i=>({get(e){try{return i().getItem(e)}catch{return null}},set(e,t){try{i().setItem(e,t)}catch{}}}),Mi=Bm(()=>localStorage),zm=Bm(()=>sessionStorage),Kc=i=>String(i??"").replace(/[<>&"'{}]/g,"").trim().slice(0,12)||"Joueur",kt=[0,1,2,3],hf=i=>i.replace(/ ([!?:»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"),An=(i,e,t)=>Math.max(e,Math.min(t,i)),De={id:zm.get("tgId")||Zc(8),nom:Kc(Mi.get("tgNom")||"Joueur "+(Math.random()*90+10|0)),perso:Math.min(7,Math.max(0,+(Mi.get("tgPerso")??Math.random()*8)|0)),soft:Mi.get("tgSoft")==="1"?1:0,j:null};zm.set("tgId",De.id);var mt,Ht=null,Qc="",on=new Map,O=null,ir="accueil",km=0,Cm=0,tr=null,eu="",qc={verre:'<svg viewBox="0 0 24 24"><path d="M4 7h12v14H4z" fill="#ffb21f" stroke="#1b1330" stroke-width="2"/><path d="M16 10h3a2 2 0 012 2v3a2 2 0 01-2 2h-3" fill="none" stroke="#fff" stroke-width="2.500"/><path d="M3 4h14v5H3z" fill="#fff" stroke="#1b1330" stroke-width="2"/></svg>',soft:'<svg viewBox="0 0 24 24"><path d="M5 7h13l-2 15H7z" fill="#5fe0ff" stroke="#1b1330" stroke-width="2"/><path d="M12 14L15 1" stroke="#ff5db1" stroke-width="3"/></svg>',son:'<svg viewBox="0 0 24 24"><path class="p" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>',muet:'<svg viewBox="0 0 24 24"><path class="p" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9l6 6M22 9l-6 6"/></svg>'},ff=0,nr=0,df=!0,Pm="",Hm=()=>{ff=Te(),nr=Math.max(nr,ff+1.2),df=!0},Qr=(()=>{try{let i=JSON.parse(Mi.get("tgVu"));if(i&&typeof i=="object")return i}catch{}return{}})(),pf=class{constructor(e){Object.assign(this,{id:e.id,hote:e.hote,hoteId:e.hoteId,ep:e.ep||1,solo:!!e.solo,jeu:e.jeu||null,S:e.jeu?.S||null,liens:new Map,attente:[],aid:Date.now(),envT:0,pleinT:0,inT:0,entendu:Te(),a:Te(),ev:-1,dire:-1,loc:null,tapes:0,k:""}),this.relie()}get moi(){return this.S?this.S.j.findIndex(e=>e.pid===De.id):-1}relie(){if(!this.solo){for(let e of this.liens.values())e.end();if(this.liens.clear(),this.hote)for(let e of this.S.j)!e.bot&&e.pid!==De.id&&this.lien(e.pid);else this.lien(this.hoteId)}}lien(e){this.liens.has(e)||this.liens.set(e,new Nc(e,this.hote,t=>Ht?.send({t:"rtc",to:e,g:this.id,...t}),t=>this.recu(t,e)))}recu(e,t){if(e.g!==this.id)return;if(e.t==="i"&&this.hote){let s=this.S.j.findIndex(a=>a.pid===t),r=this.S.j[s];if(!r)return;e.n>(this.vn?.[t]||0)&&((this.vn||(this.vn={}))[t]=e.n,Array.isArray(e.c)&&((this.echos||(this.echos=[]))[s]=[+e.c[7]||0,Te()]),Array.isArray(e.c)&&typeof e.c[0]=="number"&&((this.heures||(this.heures=[]))[s]=+e.c[7]||0,this.suit(s,e.c[0],e.c[1],this.heures[s])),this.jeu.entree(s,e.c));for(let a of Array.isArray(e.a)?e.a.slice(0,12):[])Array.isArray(a)&&a[0]>r.ack&&(r.ack=a[0],this.jeu.action(s,a[1]),this.vite=!0);return}if(e.t!=="s"||(this.hote?!(e.ep>this.ep):e.ep<this.ep||e.ep===this.ep&&t!==this.hoteId))return;(e.ep>this.ep||t!==this.hoteId)&&(this.ep=e.ep,this.hoteId=t,this.hote=!1,this.jeu=null,this.relie()),this.entendu=Te();let n=e.s;if(!(this.S&&n.n<=this.S.n&&e.ep===this.sep)){if(e.l){if(!this.S||n.r!==this.S.r||!this.S.mg)return;n.ack.forEach((s,r)=>{this.S.j[r].ack=s}),delete n.ack,Object.assign(this.S,n)}else{if(!Array.isArray(n.j)||n.j.length!==4)return;n.j.forEach(s=>{s.nom=Kc(s.nom),s.perso=An(s.perso|0,0,7)}),this.S=n}this.sep=e.ep,this.a=Te(),this.echo=Array.isArray(e.y)&&+e.y[this.moi]||0,this.S.mg?.x&&kt.forEach(s=>this.suit(s,this.S.mg.x[s],this.S.mg.z[s],Array.isArray(e.h)?+e.h[s]||0:this.S.clock))}}ordre(e){Hm();let t=++this.aid;this.hote?(this.jeu.action(this.moi,e),this.vite=!0):(this.attente.push([t,e]),this.inT=0)}entree(){let e=this.loc;return[e?+e.x.toFixed(2):null,e?+e.z.toFixed(2):null,this.tapes,this.S?.r??-1,+pt.x.toFixed(2),+pt.y.toFixed(2),this.S?.mg?.tp?.[this.moi]??0,+Te().toFixed(3)]}suit(e,t,n,s){let r=(this.traces||(this.traces=[]))[e],a=Te()-s,o=this.traces[e]={x:t,z:n,t:s,vx:0,vz:0,e:r&&Math.abs(a-r.e)<.6?r.e+(a-r.e)*.08:a};if(!r)return;let l=s-r.t;if(l<=0){l>-1&&(this.traces[e]=r);return}if(l>.6)return;let c=(t-r.x)/l,u=(n-r.z)/l;Math.hypot(c,u)>7||(o.vx=c*.75+r.vx*.25,o.vz=u*.75+r.vz*.25)}avance(e){let t=this.S,n=Qe[t?.jeu];if(!n?.pousse||this.hote||t.ph!=="jeu"){this.pasL=null;return}let s=this.pasL||(this.pasL={b:{},l:[]}),r=Math.max(1,Math.hypot(pt.x,pt.y)),a=Te();for(n.pas(s.b,pt.x/r,pt.y/r,e),s.l.push([a,s.b.wx*e,s.b.wz*e]);s.l.length&&a-s.l[0][0]>.4;)s.l.shift()}vues(){let e=this.S,t=e.mg;return!t?.x||e.ph!=="jeu"?null:kt.map(n=>{if(n===this.moi&&this.pasL&&this.echo&&t.v[n]){let l={x:t.x[n],z:t.z[n]},c=An(Te()-this.a,0,.12);l.x+=(t.vx[n]||0)*c,l.z+=(t.vz[n]||0)*c;for(let[u,h,f]of this.pasL.l)u>this.echo&&(l.x+=h,l.z+=f);return l}let s=this.traces?.[n],r={x:t.x[n],z:t.z[n]};if(!s||this.hote&&(!this.jeu.humain(n)||n===this.moi))return r;let a=An(Te()-s.e-s.t,0,.15);r.x+=s.vx*a,r.z+=s.vz*a;let o=Qe[e.jeu];return o.cadre?o.cadre(e,n,r):o.vitesse?Js(e.jeu,r):r})}tick(e){let t=Te();if(this.hote){let n=this.moi;for(n>=0&&this.jeu.entree(n,this.entree()),this.reste=(this.reste||0)+Math.min(e,.25);this.reste>1/30;)this.reste-=1/30,this.jeu.tick(1/30);this.a=t;let s=this.S.mg,r=this.S.ph+(Qe[this.S.jeu]?.vif||!s?"":s.e+"|"+s.n+"|"+s.k);if(this.S.ph!==this.mPh&&(this.mPh=this.S.ph,Mi.set("tgVu",JSON.stringify(Qr))),this.solo)return;let a=this.S,o=a.ph==="jeu"&&Qe[a.jeu].vif,l=a.j.some(y=>!y.bot&&!y.parti&&y.pid!==De.id&&!this.liens.get(y.pid)?.open);if(r!==this.pPh&&(this.pPh=r,this.vite=!0),t-this.envT<(this.vite?.06:o?l?.1:Qe[a.jeu].nerveux?.045:.066:.25))return;let c=this.vite||!o||t-this.pleinT>.6;this.envT=t,this.vite=!1,a.n++;let u=a.mg?.x?kt.map(y=>y!==this.moi&&this.jeu.humain(y)&&this.heures?.[y]||t):void 0,h=Qe[a.jeu]?.pousse?kt.map(y=>{let x=this.echos?.[y];return x&&y!==this.moi&&this.jeu.humain(y)?x[0]+t-x[1]:0}):void 0,f=c?{t:"s",h:u,y:h,g:this.id,ep:this.ep,s:a}:{t:"s",h:u,y:h,l:1,g:this.id,ep:this.ep,s:{n:a.n,ph:a.ph,r:a.r,left:+a.left.toFixed(2),clock:a.clock,mg:a.mg,evs:a.evs,evn:a.evn,dire:a.dire,ack:a.j.map(y=>y.ack)}},p=JSON.stringify(f,(y,x)=>typeof x=="number"&&x%1?Math.round(x*1e3)/1e3:x),v=t-(this.relT||0)>1&&c;for(let y of a.j)!y.bot&&!y.parti&&y.pid!==De.id&&!this.liens.get(y.pid)?.send(p)&&(v=!0);v&&(this.relT=t,Ht?.send(JSON.parse(p))),c&&(this.pleinT=t)}else{let n=this.moi;this.S&&n>=0&&(this.attente=this.attente.filter(a=>a[0]>this.S.j[n].ack));let s=this.liens.get(this.hoteId),r=this.S?.ph==="jeu"&&Qe[this.S.jeu].vif;if(t-this.inT>(r?s?.open?Qe[this.S.jeu].nerveux?.033:.05:.09:this.attente.length?.15:.7)){this.inT=t;let a={t:"i",g:this.id,n:this.nn=Math.max((this.nn||0)+1,Date.now()%1e10),c:this.entree(),a:this.attente.slice(0,12)};(!s?.send(JSON.stringify(a))||this.attente.length>3)&&Ht?.send(a)}t-this.entendu>4.5&&this.S&&this.releve(t)}}releve(e){let t=this.S;if(t.ph==="podium"&&e-this.entendu<9||[De,...on.values()].filter(r=>r.id!==this.hoteId&&t.j.some(a=>a.pid===r.id&&!a.bot)&&(r===De||e-r.vu<3.2)).sort((r,a)=>r.j-a.j)[0]!==De||!Ht?.connected)return;this.hote=!0,this.hoteId=De.id,this.ep++,this.sep=this.ep,t.left=this.left(),Qr.vu=t.vu,this.jeu=Qs.reprend(t,Qr);let s=t.j.find(r=>!on.has(r.pid)&&r.pid!==De.id&&!r.bot);s&&(s.parti=1),this.relie(),this.vite=!0,Ps()}presence(){let e=this.S;if(!(!this.hote||this.solo)){for(let t of e.j)if(!t.bot&&t.pid!==De.id){let n=on.has(t.pid)?0:1;n!==t.parti&&(t.parti=n,this.vite=!0,n||(this.liens.get(t.pid)?.end(),this.liens.delete(t.pid),this.lien(t.pid)))}for(let t of on.values())if(!e.j.some(n=>n.pid===t.id)){let n=e.j.find(s=>s.bot)||e.j.find(s=>s.parti);if(!n)break;this.liens.get(n.pid)?.end(),this.liens.delete(n.pid),Object.assign(n,{pid:t.id,nom:t.nom,bot:0,parti:0,soft:t.soft,ack:0}),e.j.some(s=>s!==n&&s.perso===t.perso)||(n.perso=t.perso),this.lien(t.id),this.vite=!0}}}left(){return Math.max(0,this.S.left-(Te()-this.a))}fin(){for(let e of this.liens.values())e.end()}},ho=i=>{ir=i,Y("accueil").hidden=i!=="accueil",Y("salon").hidden=i!=="salon",Y("haut").hidden=Y("cartes").hidden=i!=="jeu",Y("menu").hidden=!0,i!=="jeu"&&(Y("zone").replaceChildren(),Y("noms").replaceChildren(),Y("stick").style.display="none",Y("annonce").replaceChildren(),Y("ondes").replaceChildren(),Y("nuit").hidden=!0,Y("reseau").textContent="",rf(),jc="",$c="")},yb=i=>mt.portrait(O.S.j[i].perso,Dt[i]),_n=i=>O.S.j[i].nom,Wi=i=>`<img src="${yb(i)}" alt="">`;function Xc(i=Qn.sons){wm(i);let e=Y("bSon");e.innerHTML=i?qc.son:qc.muet,e.classList.toggle("non",!i),e.setAttribute("aria-label",i?"Couper le son":"Remettre le son")}Y("bSon").onclick=()=>Xc(!Qn.sons);Y("bMenu").onclick=Vc;var Gc=()=>{let i=Mi.get("tgZik");return i==="1"||i!=="0"&&(O?O.hote:ir==="accueil"||De.j!==null&&Sf())};function Vc(){let i=Y("menu"),e=O?.S?.j[O.moi];e&&(i.innerHTML=`<div class="boite"><h2>Pause pipi ?</h2><button class="bascule ${e.soft?"oui":""}" data-a="soft">${e.soft?"Je joue sans alcool \u2713":"Passer en mode sans alcool"}</button><button class="bascule ${Gc()?"oui":""}" data-a="zik">Musique sur ce t\xE9l\xE9phone : ${Gc()?"oui":"non"}</button><button class="bascule ${Qn.sons?"oui":""}" data-a="sons">Tous les sons : ${Qn.sons?"oui":"non"}</button>${O.solo?`<small>Essayer un mini-jeu ou une tourn\xE9e</small><div class="grille trois jeux">${Ac.map(t=>`<button data-jeu="${t}">${Qe[t].court}</button>`).join("")}${[2,5].map(t=>`<button class="tour${t}" data-jeu="+${t}">+${t} gorg.</button>`).join("")}</div>`:""}<small>${O.solo?"Partie contre des bots":"Code de la partie : "+Qc}</small><button data-a="x">Retour au jeu</button><button class="lien" data-a="q">Quitter la partie</button></div>`,i.hidden=!1,i.onclick=t=>{let n=t.target.dataset?.a,s=t.target.dataset?.jeu;if(s)O.jeu.choisit(s),ht("bouton"),i.hidden=!0;else if(n==="soft")De.soft=e.soft?0:1,e.soft=De.soft,Mi.set("tgSoft",String(De.soft)),O.ordre({k:"soft",v:De.soft}),Vc();else if(n==="zik"){let r=Gc()?"0":"1";Mi.set("tgZik",r),r==="1"&&!Qn.sons&&Xc(!0),Vc()}else n==="sons"?(Xc(!Qn.sons),Vc()):n==="x"||t.target===i?i.hidden=!0:n==="q"&&yf()})}var yf=()=>{eu=O?.id||"",tu(),Xm(),ho("accueil")},jc="",$c="",Im=null,of=i=>i==="videur"?"rest\xE9 dehors":"\xE9limin\xE9",Mb=i=>`<span class="puce">${Vh[i.mode]}</span>`,Lm=i=>kt.filter(e=>O.S.eq[e]===i),Sb=i=>`<figure style="--c:${Dt[i]}">${Wi(i)}<span></span></figure>`,Gm=i=>i.seul>=0?[[i.seul],kt.filter(e=>e!==i.seul)]:i.eq?[Lm(0),Lm(1)]:[kt],Eb=i=>`<div class="vs">${Gm(i).map(e=>`<div>${e.map(Sb).join("")}</div>`).join("VS")}</div>`,Tb=(i,e)=>i.querySelectorAll("figure span").forEach((t,n)=>{t.textContent=_n(Gm(e).flat()[n])}),wb='<svg viewBox="0 0 24 24"><path fill="#ffcb2e" stroke="#1b1330" stroke-width="2.5" stroke-linejoin="round" d="M12 2l3 6.6 7 .8-5.200 4.900 1.400 7.100L12 17.900 5.800 21.400l1.400-7.100L2 9.400l7-.8z"/></svg>',mf=(i,e,t=()=>"")=>i.map(n=>`<button data-n="${n}" style="--c:${Dt[n]}" ${e(n)}>${Wi(n)}<span></span>${t(n)}</button>`).join(""),gf=i=>i.querySelectorAll(".tetes button").forEach(e=>{e.querySelector("span").textContent=_n(+e.dataset.n)}),Rs=(i,e)=>i.querySelectorAll("button[data-n]").forEach(t=>{t.onclick=()=>{ht("bouton"),e(+t.dataset.n,t)}}),xf=i=>i+(Math.abs(i)>1?" pts":" pt"),lo="";function Ab(i,e){let t=i.mg,n=Qe[i.jeu],s=i.ph,r=i.j[e];if(s==="roue")return{k:"roue"+i.r+"+"+i.plus,plein:1,h:`<div id="roueB"><canvas id="roue" width="1000" height="1000"></canvas>${ym()}</div><div class="astuce" id="roueT">${bm.map(([a,o])=>`<span style="--c:${a}">${o}</span>`).join("")}</div>`,f:a=>{let o=Y("roue"),l=Yr.indexOf(i.plus?"+"+i.plus:i.jeu),c=360*6-l*360/Yr.length+(Math.random()-.5)*220/Yr.length,u=Ks.roue-O.left()>3.5;Kh(o),u?o.style.transition="none":(ht("roue"),a.querySelector(".fleche").classList.add("bat2")),requestAnimationFrame(()=>requestAnimationFrame(()=>{o.style.transform=`rotate(${c}deg)`})),clearTimeout(Im),Im=setTimeout(()=>{let h=Y("roueT");h&&(h.innerHTML=i.plus?`Tourn\xE9e g\xE9n\xE9rale : <b style="color:#ffcb2e">${mi(i.plus)} !</b>`:`${Vh[n.mode]} : <b style="color:#ffcb2e">${n.nom}</b>`,h.style.fontSize="min(22px,5.4vw)",Kh(o,l),Y("roueB").classList.add("gagne"),ht("choisi"),ht("tchin"),mt.confettis(30))},u?50:4350)}};if(s==="regle"){let a=n.mode==="solo"?e===i.seul?"Toi contre tous les autres !":"Tous contre @":n.mode==="duo"?"Tu joues avec @ !":"Chacun pour soi !",o=n.mode==="solo"?i.seul:i.eq?kt.find(l=>l!==e&&i.eq[l]===i.eq[e]):0;return{k:"regle"+i.r,h:`<div class="boite">${Mb(n)}<h2>${n.nom}</h2>${Eb(i)}<p class="role"></p><p>${n.regle(i,e)}</p>${n.mode==="solo"?`<small>${e===i.seul?"Tu bois 3 gorg\xE9es, moins une par joueur ":"Tu bois 3 gorg\xE9es si tu es "}${of(i.jeu)}.</small>`:""}<button class="gros" id="ok">Pr\xEAt !</button></div>`,f:l=>{Tb(l,i),l.querySelector(".role").textContent=a.replace("@",_n(o)),Y("ok").onclick=()=>{O.ordre({k:"pret",ph:"regle"}),ht("bouton"),Y("ok").disabled=!0,Y("ok").textContent="On attend les autres\u2026"}}}}if(s==="compte")return{k:"compte"+i.r,h:""};if(s==="jeu")return{...Rb[i.jeu](i,t,e),jeu:1};if(s==="bilan"){let a=i.res.perd,o=a[e];return{k:"bilan"+i.r,h:`<div class="boite"><h2>${i.res.egal?"\xC9galit\xE9 !":i.res.gagne.includes(e)?"Gagn\xE9 !":o?"Perdu !":"Tranquille !"}</h2><p>${o?"\xC7a te co\xFBte "+mi(o)+".":"Rien \xE0 boire pour toi."}${i.res.gagne.includes(e)?` <b style="color:var(--or)">+${xf(n.mode==="solo"&&e===i.seul?2:1)}</b>`:""}</p>${n.mode==="solo"?`<small>${e===i.seul?`${i.res.el} joueur${i.res.el>1?"s":""} ${of(i.jeu).replace(/é( |$)/,i.res.el>1?"\xE9s$1":"\xE9$1")} sur 3 : 3 \u2212 ${i.res.el} = ${3-i.res.el}`:o?`Tu es ${of(i.jeu)}`:"Tu es pass\xE9 entre les gouttes !"}</small>`:""}${i.res.rg?`<div class="clst">${[...kt].sort((l,c)=>i.res.rg[l]-i.res.rg[c]).map(l=>`<div style="--c:${Dt[l]}"${l===e?' class="moi"':""}><i>${i.res.rg[l]}${i.res.rg[l]>1?"e":"er"}</i>${Wi(l)}<b data-q="${l}"></b><small>${i.res.lb?.[l]||""}</small><u>${a[l]?a[l]+" gorg.":"au sec"}</u></div>`).join("")}</div>`:""}</div>`,f:l=>{l.querySelectorAll("[data-q]").forEach(c=>{c.textContent=_n(+c.dataset.q)}),ht(i.res.gagne.includes(e)?"victoire":o?"trombone":"foule")}}}if(s==="cadeau"){let a=i.cad;if(a.q!==e)return{k:"cad"+i.r+a.d,h:`<div class="boite"><h2>Distribution</h2><p><b></b> ${a.n?"choisit ses victimes\u2026":"a tout donn\xE9 !"}</p><p>${a.d[e]?"Tu re\xE7ois "+mi(a.d[e])+" !":"Fais un joli sourire."}</p></div>`,f:l=>{l.querySelector("b").textContent=_n(a.q)}};let o=kt.filter(l=>l!==e);return{k:"cad"+i.r+a.d+a.n,h:`<div class="boite"><h2>${a.n?"Offre "+mi(a.n):"Merci pour eux !"}</h2>${a.n?`<div class="grille trois tetes">${mf(o,()=>"",l=>`<small>${i.du[l]?"boit d\xE9j\xE0 "+i.du[l]:"au sec"}</small>`)}</div><button class="lien" id="rien">Ne rien offrir</button>`:""}</div>`,f:l=>{gf(l),Rs(l,c=>O.ordre({k:"offre",n:c})),Y("rien")&&(Y("rien").onclick=()=>O.ordre({k:"rien"}))}}}if(s==="boire"){let a=i.pf?.[e],o=_=>_?"Face":"Pile",l=a?.e==="tourne"?e:(i.du[e]||i.or.includes(e))&&!i.fait[e]?-1:kt.findIndex(_=>i.pf?.[_]?.e==="tourne");if(l>=0){let _=i.pf[l],A=l===e,T=i.du[l],C=Math.max(0,Yh-_.t);return{k:"pf"+i.r+i.plus+l,h:`<div class="boite"><small>${A?"Tu as choisi":'<b class="q"></b> a choisi'}</small><h2>${o(_.c)} !</h2><div class="piece"><i class="${_.r?"face":""}${_.v?" feinte":""}" style="animation-delay:-${C.toFixed(2)}s"><u>PILE</u><u>FACE</u></i></div><small>${A?`Gagn\xE9 : tu offres ${mi(T)}. Perdu : tu en bois ${Math.min(eo,T*2)}.`:`${mi(T)} en jeu\u2026`}</small></div>`,f:b=>{b.querySelectorAll(".q").forEach(d=>{d.textContent=_n(l)}),C<1&&ht("piece")}}}if(a&&a.e==="donne"&&!i.fait[e])return{k:"pfd"+i.r+i.plus+i.du,h:`<div class="boite"><small>${o(a.r)}, gagn\xE9 !</small><h2>Offre ${mi(i.du[e])}</h2><div class="grille trois tetes">${mf(kt.filter(_=>_!==e),()=>"")}</div></div>`,f:_=>{gf(_),Rs(_,A=>{O.ordre({k:"donne",n:A}),_.querySelectorAll("button").forEach(T=>{T.disabled=!0})})}};let c=i.du[e],u=i.or.includes(e),h=kt.filter(_=>(i.du[_]||i.or.includes(_))&&!i.fait[_]),f=h.length&&i.att>=$h,p=`<small>${h.length?"On attend "+h.map(_=>`<b class="q" data-q="${_}"></b>`).join(", "):"Tout le monde est servi !"}</small>${f?'<button id="saute" class="alt">Continuer sans attendre</button>':""}`,v=_=>{_.querySelectorAll(".q").forEach(A=>{A.textContent=_n(+A.dataset.q)});for(let A of["bu","passe"])Y(A)&&(Y(A).onclick=()=>{ht(A==="bu"?"glou":"bouton"),O.ordre({k:A}),Y("bu").disabled=Y("passe").disabled=!0});Y("saute")&&(Y("saute").onclick=()=>{ht("bouton"),O.ordre({k:"saute"}),Y("saute").disabled=!0}),Y("qd")&&(Y("qd").onclick=()=>{ht("bouton"),lo=y}),Y("qdNon")&&(Y("qdNon").onclick=()=>{ht("bouton"),lo=""}),Rs(_,A=>{O.ordre({k:"qd",c:A}),lo="",_.querySelectorAll("button").forEach(T=>{T.disabled=!0})})},y=O.id+i.r+"+"+i.plus,x="boire"+y+i.fait+i.du+r.soft+i.or+r.qd+(lo===y)+i.pf?.map(_=>_.e||""),m=x+f;return c&&!u&&!i.fait[e]&&!r.qd&&lo===y?{k:x,h:`<div class="boite"><small>Quitte ou double, une seule fois par partie</small><h2>Pile ou face ?</h2><p>Gagn\xE9, tu offres ${c>1?`tes ${c} gorg\xE9es`:"ta gorg\xE9e"}. Perdu, tu en bois ${Math.min(eo,c*2)}.</p><div class="grille"><button class="b3" data-n="0">Pile</button><button class="b1" data-n="1">Face</button></div><button class="lien" id="qdNon">Finalement, non</button></div>`,f:v}:(c||u)&&!i.fait[e]?{k:x,h:u?`<div class="boite or"><h2>Cul sec dor\xE9 !</h2><p>Le moins de points : ${r.s.pts}. ${r.soft?"Un petit verre de soft, d'un trait.":"Un petit verre seulement. Jamais d'alcool fort."}</p><button class="gros" id="bu" style="background:#e3269a">C'est fait !</button><button id="passe" class="alt">Je passe, sans souci</button></div>`:`<div class="boite"><small>${a&&a.e==="perdu"?`${o(a.r)}, perdu : c'est doubl\xE9`:i.plus?"Tourn\xE9e g\xE9n\xE9rale":r.soft?"Sans alcool":"\xC0 toi de boire"}</small><h2>${mi(c)}${r.soft?" de soft":""} !</h2><button class="gros" id="bu">C'est fait !</button>${r.qd?"<small>Pile ou face d\xE9j\xE0 utilis\xE9 dans cette partie</small>":'<button id="qd" class="b1 pf"><i></i><span>Pile ou face<small>Quitte ou double, une fois par partie</small></span></button>'}<button id="passe" class="alt">Je passe mon tour</button></div>`,f:v}:{k:m,h:`<div class="boite"><h2>${a&&a.e==="fini"&&!i.fait[e]?"Bien jou\xE9 !":i.fait[e]===1?"Sant\xE9 !":i.fait[e]===2?"Pas de souci !":i.or.length?"Cul sec dor\xE9 !":"Tu es au sec !"}</h2>${i.or.length&&!u?`<p>Pour ${i.or.map(_=>`<b class="q" data-q="${_}"></b>`).join(" et ")}, avec le moins de points. On applaudit !</p>`:""}${p}</div>`,f:v}}return s==="podium"?{k:"podium"+O.id+O.hote,h:`<div class="titres">${i.pod.o.map((a,o)=>`<div style="--c:${Dt[a]}"><i>${o+1}</i>${Wi(a)}<span><b></b><small></small></span><u>${xf(i.j[a].s.pts)}<br>${i.j[a].s.bu} gorg.</u></div>`).join("")}</div>${O.hote?'<button class="gros" id="encore">Encore une partie !</button>':'<div class="astuce">Le cr\xE9ateur peut relancer une partie</div>'}<button class="lien" id="fin">Quitter</button>`,f:a=>{a.querySelectorAll(".titres div").forEach((o,l)=>{let c=i.pod.o[l];o.querySelector("b").textContent=_n(c)+", "+i.pod.t[c][0],o.querySelector("small").textContent=i.pod.t[c][1]}),Y("encore")&&(Y("encore").onclick=()=>zb()),Y("fin").onclick=yf}}:{k:s+i.r,h:""}}var co=(i,e,t,n,s="")=>({k:i,h:s+(e?`<div class="pas" id="courir"></div><div class="astuce txt">${t}</div>`:`<div class="astuce txt">${n}</div>`),f:()=>{e?Vm(Y("courir")):(pt.x=pt.y=0,Y("stick").style.display="none")}}),Rb={pistolets:(i,e,t)=>co("pi"+(e.v[t]>0),e.v[t]>0,"Glisse pour courir, rel\xE2che pour tirer","K.-O. ! Admire la suite."),aveugle:(i,e,t)=>co("av"+i.seul+e.v[t],e.v[t],t===i.seul?"Suis les atchoum et touche-les !":"Apr\xE8s chaque atchoum, change vite de place !","Tu t'es fait attraper !"),videur:(i,e,t)=>co("vi"+i.seul+e.v[t],e.v[t],t===i.seul?"Touche-les avant les portes !":"Atteins une porte sans te faire toucher","Tu es \xE0 l'int\xE9rieur, bien jou\xE9 !"),babyfoot:(i,e,t)=>{let n=i.eq[t],s=r=>`<i id="but${r}" style="background:${_i[r]}">${e.s[r]}</i>`;return{...co("bb"+i.r,1,""),h:`<div class="pas" id="courir"></div><div class="astuce txt buts">${s(0)}<span><b>${e.g[t]?"Au but":"\xC0 l'attaque"} !</b> Marque en ${n?"bas \u2193":"haut \u2191"}<br>Glisse, rel\xE2che pour tirer</span>${s(1)}</div>`}},bouchons:(i,e,t)=>{let n=i.eq[t],s=f=>`<i id="but${f}" style="background:${_i[f]}">${Gr(e.g[f])}</i>`,r=`<div id="reserve" class="txt" style="border-color:${_i[n]}"></div>`;if(!e.c[t])return{k:"bq"+i.r,h:`<div class="pas" id="fronde"></div>${r}<div class="astuce txt buts">${s(0)}<span><b id="muni"></b><br><span id="vent"></span></span>${s(1)}</div>`,f:()=>Pb(Y("fronde"))};let a=e.n,[o,l,c]=wc(e.gr,a),u=e.a>0,h=u||e.p[n]>0;return O.calN!==i.r+"-"+a&&(O.calN=i.r+"-"+a,O.calT=Te()),{k:"bc"+i.r+"-"+a+h+u,h:`${r}<div class="astuce txt buts calc">${s(0)}<span id="calc"${h?' class="mot"':""}>${h?"":o+" = ?"}</span>${s(1)}</div><div class="grille calcs">${l.map((f,p)=>`<button class="b${p} ${u&&f===c?"juste":""}" data-v="${f}" ${h?"disabled":""}>${f}</button>`).join("")}</div>`,f:f=>f.querySelectorAll(".calcs button").forEach(p=>{p.onpointerdown=v=>{if(v.preventDefault(),p.disabled||O.S.ph!=="jeu")return;let y=+p.dataset.v===c;f.querySelectorAll(".calcs button").forEach(x=>{x.disabled=!0}),p.classList.add(y?"juste":"rate"),O.ordre({k:"r",n:a,t:+(Te()-O.calT).toFixed(3),v:+p.dataset.v})}})}},sumo:(i,e,t)=>co("su"+e.v[t],e.v[t],"Glisse pour avancer, rel\xE2che pour charger","Tomb\xE9 de la table !"),tartes:(i,e,t)=>t===i.seul?{k:"tv",h:'<div class="pas" id="viser"></div><div class="astuce txt">Touche l\xE0 o\xF9 la tarte doit tomber</div>',f:()=>{Y("viser").onpointerdown=n=>{let s=mt.sol(n.clientX,n.clientY);s.z>Vn+1.2||Te()-(O.tirT||0)<.4||O.S.ph!=="jeu"||O.S.mg.cd-(Te()-O.a)>.04||(O.tirT=Te(),O.ordre({k:"t",x:+s.x.toFixed(2),z:+s.z.toFixed(2)}))}}}:{k:"te"+(e.v[t]?1:0),h:e.v[t]?'<div class="pas" id="courir"></div><div class="astuce txt">Cours, et bloque les autres !</div>':'<div class="astuce txt">Tu es hors jeu, plein de cr\xE8me !</div>',f:()=>{Y("courir")?Vm(Y("courir")):(pt.x=pt.y=0,Y("stick").style.display="none")}},coffre:(i,e,t)=>{let n=["Gauche","Milieu","Droite"],s=(r,a)=>`<div class="grille trois">${n.map((o,l)=>`<button data-n="${l}" class="b${l===1?3:l*1?1:0} ${l===r?"oui":""} ${a||""}">${o}</button>`).join("")}</div>`;if(e.e==="boum"){let r=kt.filter(a=>a!==i.seul&&e.c[a]===e.b);return{k:"cb",h:`<div class="boite"><h2>${r.length?"BOUM !":"Rat\xE9 !"}</h2><p>${r.length?r.length+(r.length>1?" victimes":" victime"):"La bombe explose toute seule."}</p></div>`}}return e.e==="suspense"?{k:"cs",h:'<div class="astuce txt">Ouverture des coffres\u2026</div>'}:t===i.seul?e.e==="cache"?{k:"cc",h:`<div class="boite"><p>O\xF9 caches-tu la bombe ? <small>(secret)</small></p>${s(-1)}</div>`,f:r=>Rs(r,a=>O.ordre({k:"b",n:a}))}:{k:"cd"+e.dit,h:`<div class="boite"><small>La bombe est ${qh[e.b]}. Chut !</small><p>Annonce officielle : \xAB La bombe est\u2026 \xBB</p>${s(e.dit)}</div>`,f:r=>Rs(r,a=>O.ordre({k:"dit",n:a}))}:e.e==="cache"?{k:"ca",h:'<div class="astuce txt"><b></b> cache la bombe\u2026</div>',f:r=>{r.querySelector("b").textContent=_n(i.seul)}}:{k:"ce"+e.c[t],h:`<div class="boite"><p>Sur quel coffre t'assieds-tu ?</p>${s(e.c[t])}</div>`,f:r=>Rs(r,(a,o)=>{r.querySelectorAll("button").forEach(l=>l.classList.toggle("oui",l===o)),O.ordre({k:"c",n:a})})}},degaine:(i,e,t)=>e.e==="bilan"?{k:"dr"+e.n,h:`<div class="boite"><h2>Duel ${e.n+1} sur 3</h2><div class="titres">${[...kt].sort((n,s)=>(e.r[n]<0?1e5:e.r[n])-(e.r[s]<0?1e5:e.r[s])).map((n,s)=>`<div style="--c:${Dt[n]}" data-q="${n}"><i>${s+1}</i>${Wi(n)}<b></b><u>${e.r[n]<0?"Faux d\xE9part":e.r[n]>9998?"Trop tard":e.r[n]+" ms"}<br>${xf(e.pts[n])}</u></div>`).join("")}</div></div>`,f:n=>n.querySelectorAll("[data-q]").forEach(s=>{s.querySelector("b").textContent=_n(+s.dataset.q)})}:{k:"dj"+e.n,h:'<div class="panneau"><span class="mot"></span></div><button class="feu" id="feu">D\xE9gaine&nbsp;!</button>',f:()=>{O.t0=0,O.motK="",Y("feu").onpointerdown=()=>{let n=O.S.mg;if(O.tir===i.r+"-"+n.n||n.e==="bilan")return;O.tir=i.r+"-"+n.n;let s=O.t0?Math.round(performance.now()-O.t0):-1;s<0&&ht("faux"),Y("feu").disabled=!0,Y("feu").textContent=s<0?"Trop t\xF4t !":s+" ms",O.ordre({k:"d",n:n.n,ms:s})}}},pinte:(i,e,t)=>e.e==="bilan"?{k:"pr"+e.n,h:`<div class="boite"><h2>Pinte ${e.n+1} sur 3</h2><div class="titres">${e.der.map((n,s)=>{let r=e.v[n],a=(r-e.c)*100;return`<div style="--c:${Dt[n]}" data-q="${n}"><i>${s+1}</i>${Wi(n)}<b></b><u>${r>=1?"\xC7a d\xE9borde !":r?Math.abs(a)<1.2?"Parfaite !":(a>0?"+":"\u2212")+Math.abs(a).toFixed(0)+" %":"Verre vide"}<br>Total ${e.ec[n].toFixed(1).replace(".",",")} %</u></div>`}).join("")}</div></div>`,f:n=>n.querySelectorAll("[data-q]").forEach(s=>{s.querySelector("b").textContent=_n(+s.dataset.q)})}:{k:"pj"+i.r+e.n,h:`<div class="astuce txt" id="pinteT">${["Garde appuy\xE9, l\xE2che sur le trait","Attention, \xE7a coule plus vite !","Chope opaque : devine quand l\xE2cher !"][e.n]}</div><div class="bar"><div class="pinte ${e.o?"opaque":""}"><u></u><div class="jus ${i.j[t].soft?"soft":""}"></div>${e.o?"<s></s>":""}<em style="bottom:${e.c*100}%"></em></div><button class="feu" id="verse">Verse !</button></div>`,f:()=>{let n=O.pinte={n:e.n,d:e.d,v:e.v[t]??0,t0:0,fini:e.v[t]!==null,son:0},s=Y("verse");n.fini&&(s.disabled=!0),n.stop=()=>{!n.t0||n.fini||(n.v=Math.min(1,(performance.now()-n.t0)/1e3/n.d),n.fini=!0,s.disabled=!0,s.textContent=n.v>=1?"Oups !":"Servi !",Y("pinteT").textContent=n.v>=1?"\xC7a d\xE9borde ! Une gorg\xE9e pour toi.":"On attend les autres\u2026",ht(n.v>=1?"splat":"bouton"),O.ordre({k:"p",n:n.n,v:+n.v.toFixed(4)}))},s.onpointerdown=r=>{if(r.preventDefault(),!(n.fini||n.t0)){n.t0=performance.now();try{s.setPointerCapture(r.pointerId)}catch{}s.textContent="L\xE2che !"}},s.onpointerup=s.onpointercancel=s.onlostpointercapture=()=>n.stop()}},coupe:(i,e,t)=>{let n=ys[e.f],s=a=>a.toFixed(1).replace(".",","),r='<canvas id="planche"></canvas>';return e.e==="bilan"?{k:"cr"+i.r+e.n,h:`<div class="boite"><small>Planche ${e.n+1} sur 3</small><h2>Il fallait ${e.c} %</h2><div class="titres">${e.der.map((a,o)=>`<div style="--c:${Dt[a]}" data-q="${a}"><i>${o+1}</i>${Wi(a)}<b></b><u>${e.v[a]===null?"Pas coup\xE9":s(e.v[a])+" %"}<br>\xC9carts : ${s(e.ec[a])} %</u></div>`).join("")}</div></div>`,f:a=>a.querySelectorAll("[data-q]").forEach(o=>{o.querySelector("b").textContent=_n(+o.dataset.q)})}:{k:"cj"+i.r+e.n,h:`<div class="boite coupe"><small>Planche ${e.n+1} sur 3. La part de gauche doit faire :</small><h2><b>${e.c} %</b> ${n.nom}</h2>${r}<button class="gros" id="tranche">Coupe !</button></div>`,f:()=>{let a=Y("planche"),o=Y("tranche"),l=Math.min(2,devicePixelRatio||1);a.width=640*l,a.height=330*l;let c=a.getContext("2d");c.scale(l,l);let u=O.coupe={n:e.n,p:qa(e.f,e.a),cv:a,x:c,k:e.k[t]??60,t0:e.k[t]===null?0:-9e9,fini:e.k[t]!==null,net:null},h=null,f=0;u.coupe=()=>{u.fini||(u.fini=!0,u.t0=performance.now(),o.disabled=!0,o.textContent="On attend les autres\u2026",ht("tranche"),navigator.vibrate?.(40),O.ordre({k:"c",n:u.n,x:+u.k.toFixed(1)}))},u.fini&&(o.disabled=!0,o.textContent="On attend les autres\u2026");let p=v=>{let y=a.getBoundingClientRect();return(v.clientX-y.left)/y.width*640};a.onpointerdown=v=>{if(v.preventDefault(),!u.fini){h=v.pointerId;try{a.setPointerCapture(h)}catch{}f=p(v),Math.abs(f-u.k)>45&&(u.k=An(f,14,626))}},a.onpointermove=v=>{if(v.pointerId!==h||u.fini)return;let y=p(v);u.k=An(u.k+y-f,14,626),f=y},a.onpointerup=a.onpointercancel=()=>{h=null},o.onpointerdown=v=>{v.preventDefault(),u.coupe()}}}},chrono:(i,e,t)=>{let n=(r,a)=>r.toFixed(a).replace(".",",")+" s",s=`${String(e.c).replace(".",",")} secondes`;return e.e==="bilan"?{k:"chr"+e.n,h:`<div class="boite"><small>Manche ${e.n+1} sur 3</small><h2>Il fallait ${s}</h2><div class="titres">${e.der.map((r,a)=>{let o=e.k[r]-e.c;return`<div style="--c:${Dt[r]}" data-q="${r}"><i>${a+1}</i>${Wi(r)}<b></b><u>${n(e.k[r],2)}<br>${Math.abs(o)<.005?"Parfait !":(o>0?"+":"\u2212")+n(Math.abs(o),2)}</u></div>`}).join("")}</div></div>`,f:r=>r.querySelectorAll("[data-q]").forEach(a=>{a.querySelector("b").textContent=_n(+a.dataset.q)})}:e.e==="annonce"?{k:"cha"+i.r+e.n,h:`<div class="boite"><small>Manche ${e.n+1} sur 3 : temps \xE0 deviner</small><h2 class="but">${s}</h2><div class="mini" id="rebours"></div></div>`}:{k:"chj"+i.r+e.n,h:`<div class="mini" id="mini">0,0</div><div class="astuce txt" id="chT">Appuie \xE0 ${s}</div><button class="stop" id="stop">STOP !</button>`,f:()=>{let r=Y("stop"),a=e.n,o=e.c+Qe.chrono.MAX-e.t+Te()-O.a,l=performance.now()-(o>1?o*1e3:0),c=()=>{r.disabled=!0,r.textContent="?",Y("chT").textContent="C'est not\xE9 ! Ne dis rien aux autres\u2026"};if(e.k[t]!==null)return c();O.chr=l,o<1&&ht("go"),r.onpointerdown=u=>{if(u.preventDefault(),r.disabled)return;let h=(performance.now()-l)/1e3;h<.4||(O.ordre({k:"t",n:a,v:+h.toFixed(2)}),c())}}}},differences:(i,e,t)=>({k:"df"+i.r,cl:"affi",h:`<div class="astuce txt" id="difT"></div><canvas class="affiche"></canvas><canvas class="affiche"></canvas><div class="compte txt">${kt.map(n=>`<b style="--c:${Dt[n]}">0</b>`).join("")}</div>`,f:n=>{let s=Math.min(2,devicePixelRatio||1),r=[...n.querySelectorAll("canvas")],a=O.dif={cv:r,x:r.map(o=>{o.width=400*s,o.height=220*s;let l=o.getContext("2d");return l.scale(s,s),l}),cle:"",croix:null,bloc:0,mien:[]};r.forEach((o,l)=>{o.onpointerdown=c=>{c.preventDefault();let u=O?.S?.mg;if(O?.S?.jeu!=="differences"||u?.e!=="cherche"||Te()<a.bloc)return;let h=o.getBoundingClientRect(),f=(c.clientX-h.left)/h.width*400,p=(c.clientY-h.top)/h.height*220,v=Gh(u.s,u.d.filter((y,x)=>u.q[x]===null&&!a.mien.includes(u.d[x])),f,p);if(v>=0){a.mien.push(v),ht("bouton"),O.ordre({k:"d",n:v});return}Gh(u.s,u.d,f,p)>=0||(a.croix=[l,f,p],a.bloc=Te()+1,ht("faux"),navigator.vibrate?.(60))}})}}),vote:(i,e,t)=>{let n=kt.filter(r=>r!==t),s=e.v[t];return e.e==="vote"?{k:"v"+e.n,h:`<div class="boite"><small>Question ${e.n+1} sur ${Qe.vote.QUESTIONS} : qui est le plus capable de\u2026</small><p style="font-size:22px"></p><div class="grille trois tetes">${mf(n,r=>r===s?'class="oui"':"")}</div><small id="votes"></small></div>`,f:r=>{r.querySelector("p").textContent=hf(e.q+" ?"),gf(r),Rs(r,(a,o)=>{r.querySelectorAll(".tetes button").forEach(l=>l.classList.toggle("oui",l===o)),O.ordre({k:"v",n:a})})}}:{k:"vr"+e.n,h:`<div class="boite"><small></small><div class="titres">${[...kt].sort((r,a)=>e.c[a]-e.c[r]).map(r=>`<div style="--c:${Dt[r]}" data-q="${r}"><i>${e.c[r]}</i>${Wi(r)}<b></b><u>voix</u></div>`).join("")}</div></div>`,f:r=>{r.querySelector("small").textContent="\u2026 "+e.q+" ?",r.querySelectorAll("[data-q]").forEach(a=>{a.querySelector("b").textContent=_n(+a.dataset.q)})}}},soleil:(i,e,t)=>t===i.seul?{k:"sb"+i.r,h:'<div class="astuce txt" id="solT"></div><div class="grille" id="solB"><button class="b0" id="retour">Retourne-toi !</button><button class="b1" id="feinte">Feinte</button></div>',f:()=>{for(let[n,s]of[["retour",0],["feinte",1]])Y(n).onpointerdown=r=>{r.preventDefault(),!Y(n).disabled&&(O.ordre({k:"r",f:s}),s||(Y("retour").disabled=Y("feinte").disabled=!0,O.solA=Te()))}}}:{k:"sc"+i.r+e.v[t]+(e.d[t]>=1),h:e.v[t]?e.d[t]>=1?'<div class="astuce txt">Pinte finie, bien jou\xE9 ! Reste discret\u2026</div>':`<div class="astuce txt" id="solT"></div><div class="bar"><div class="pinte" id="solP"><div class="jus ${i.j[t].soft?"soft":""}"></div></div><button class="feu" id="boit">Bois !</button></div>`:'<div class="astuce txt">Pris en flagrant d\xE9lit ! Tu es \xE9limin\xE9.</div>',f:()=>{O.tapes=0;let n=Y("boit");if(!n)return;let s=()=>{O.tapes=0,O.inT=0,n.classList.remove("tenu")};n.onpointerdown=r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}O.tapes=1,O.inT=0,n.classList.add("tenu")},n.onpointerup=n.onpointercancel=n.onlostpointercapture=s}},corde:(i,e,t)=>({k:"co"+i.r,h:`<div class="force txt"><i></i></div><div class="pouces" style="--c:${_i[i.eq[t]]}"><button id="tire">TIRE !</button></div>`,f:()=>{O.tapes=e.n[t];let n=Y("tire");n.onpointerdown=s=>{s.preventDefault(),O.tapes++,ht("tape"),n.classList.add("bas"),clearTimeout(n.t),n.t=setTimeout(()=>n.classList.remove("bas"),60)}}}),telepathie:(i,e,t)=>{let[,...n]=e.q,s=kt.find(o=>o!==t&&i.eq[o]===i.eq[t]),r=e.e==="bilan",a=`<small>Question ${e.n+1} sur 4. Ton \xE9quipe ${e.pts[i.eq[t]]}, en face ${e.pts[1-i.eq[t]]}</small>`;return{k:"t"+e.n+e.e,h:`<div class="boite">${a}<p style="font-size:22px"></p><div class="grille">${n.map((o,l)=>`<button data-n="${l}" class="b${l} ${r?l===e.r[t]&&l===e.r[s]?"bon":l===e.r[t]?"oui":"":""}" ${r&&l!==e.r[t]&&l!==e.r[s]?"disabled":""}>${o}${r&&(l===e.r[t]||l===e.r[s])?"<br><small></small>":""}</button>`).join("")}</div><p class="role"></p></div>`,f:o=>{o.querySelector("p").textContent=hf(e.q[0]);let l=o.querySelector(".role");r?(o.querySelectorAll(".grille button").forEach((c,u)=>{let h=c.querySelector("small");h&&(h.textContent=[u===e.r[t]?"toi":"",u===e.r[s]?_n(s):""].filter(Boolean).join(" et "))}),l.textContent=e.ok[i.eq[t]]?"Un seul cerveau !":"Pas de r\xE9seau\u2026",ht(e.ok[i.eq[t]]?"choisi":"faux")):(l.textContent="Pense comme "+_n(s)+" !",Rs(o,(c,u)=>{o.dit!=="t"+i.r+e.n&&(o.dit="t"+i.r+e.n,u.classList.add("oui"),o.querySelectorAll(".grille button").forEach(h=>{h.disabled=h!==u}),O.ordre({k:"r",n:c}))}))}}}};function Cb(i,e,t){let n=i.mg;if(i.ph==="jeu"){if(i.jeu==="bouchons"){let s=i.eq[e],r=Y("muni"),a=Y("calc"),o=n.u[s],l=kt.find(y=>y!==e&&i.eq[y]===s),c=r?o?"\xC0 toi de tirer !":`Attends le calcul de ${i.j[l].nom}`:n.a>0?n.q===e?"Bouchon gagn\xE9 !":"Trop tard !":n.p[s]>0?`Erreur ! Attends ${Math.max(1,Math.ceil(n.p[s]-(Te()-O.a)))} s`:"",u=r||a;u&&c&&u.textContent!==c&&(u.textContent=c);let h=Y("reserve");h&&h.dataset.n!==""+o&&(h.dataset.n=o,h.innerHTML=Array.from({length:Math.max(1,Math.min(6,o))},(y,x)=>`<u class="${o?"":"vide"}${o>(O.resU??o)&&x===Math.min(6,o)-1?" saute":""}"></u>`).join("")+`<b>${o}</b>${o>1?"bouchons":"bouchon"}`,O.resU=o);let f=Y("vent"),p=Math.abs(n.w)>.8?3:2,v=n.w>0?"Vent "+"\u2192".repeat(p):n.w<0?"\u2190".repeat(p)+" Vent":"Tire en arri\xE8re, vise, rel\xE2che";f&&f.textContent!==v&&(f.textContent=v,f.className=n.w?"vent":"")}if(i.jeu==="babyfoot"||i.jeu==="bouchons")for(let s of[0,1]){let r=Y("but"+s),a=n.s?n.s[s]:Gr(n.g[s]);r&&r.textContent!==""+a&&(r.textContent=a,r.classList.add("saute"))}if(i.jeu==="soleil"){let s=Y("solT"),r=e===i.seul,a=n.c-(Te()-O.a),o=n.b==="dos"||n.b==="feinte",l=o&&a<=0;if(s){let h=r?n.b==="regarde"?"Qui boit ?!":n.b==="feinte"?"Tu feintes\u2026":n.b!=="dos"?"Tu te retournes\u2026":l?n.n<3?`Retournements sans attente : ${3-n.n}`:"Tends l'oreille, et surprends-les !":"Feinte en attendant !":n.b==="dos"?"Il a le dos tourn\xE9 : bois !":n.b==="regarde"?"IL REGARDE ! Ne touche plus \xE0 rien":"Attention\u2026";s.textContent!==h&&(s.textContent=h,s.style.background=n.b==="regarde"?"#ff3b4e":n.b==="dos"?"":"#ff8a1f")}if(r&&Y("retour")){let h=Y("retour"),f=o&&a>0?`Encore ${Math.max(.1,a).toFixed(1).replace(".",",")} s`:"Retourne-toi !";h.textContent!==f&&(h.textContent=f),Te()-(O.solA||0)>.5&&(h.disabled=!l,Y("feinte").disabled=!o)}let c=document.querySelector("#solP .jus");c&&(c.style.height=(1-n.d[e])*100+"%"),n.l.filter((h,f)=>f!==i.seul&&h>=1).length&&Te()-(O.glouA||0)>(r?1.1:.55)&&(r||O.tapes)&&(O.glouA=Te(),ht("gorgee"))}if(i.jeu==="chrono"){let s=Y("rebours"),r=Y("mini");if(s){let a=n.t-(Te()-O.a),o=a>3.05?"":String(An(Math.ceil(a),1,3));s.textContent!==o&&(s.textContent=o,s.classList.remove("bat"),s.offsetWidth,s.classList.add("bat"),o&&ht("seconde"))}if(r&&n.k[e]===null){let a=(performance.now()-O.chr)/1e3,o=a<1?a.toFixed(1).replace(".",","):a<1.25?"1,0":"?";r.textContent!==o&&(r.textContent=o,r.classList.toggle("cache",o==="?"))}else r&&r.textContent!=="?"&&(r.textContent="?",r.classList.add("cache"))}if(i.jeu==="corde"){let s=document.querySelector(".force i");s&&(s.style.left=50+An(n.p,-1,1)*46+"%")}if(i.jeu==="degaine"&&n.e!=="bilan"){let s=n.n+"|"+n.k;if(O.motK!==s){O.motK=s;let r=document.querySelector(".mot");r&&(r.style.animation="none",r.offsetWidth,r.style.animation="",r.textContent=n.txt,r.parentNode.style.background=n.txt?["#e3269a","#1f8fd0","#ff8a1f","#2fa050"][n.c]:"#4a2a86",O.t0=0,n.txt===Va&&requestAnimationFrame(()=>{O.t0=performance.now()}))}}if(i.jeu==="differences"&&O.dif?.cv[0].isConnected){let s=O.dif,r=n.e==="bilan",a=Te()<s.bloc,o=n.q+"|"+n.e+a+s.mien;if(o!==s.cle){s.cle=o;let l=n.q.filter(c=>c===null).length;s.x.forEach((c,u)=>{Kp(c,n.s,u?n.d:[]),n.d.forEach((h,f)=>{n.q[f]!==null?bc(c,n.s,h,Dt[n.q[f]]):r?bc(c,n.s,h,"#fff"):s.mien.includes(h)&&bc(c,n.s,h,Dt[e],.8)}),a&&s.croix?.[0]===u&&(c.font="40px Lilita, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=8,c.strokeStyle="#1b1330",c.fillStyle="#ff3b4e",c.strokeText("\u2715",s.croix[1],s.croix[2]),c.fillText("\u2715",s.croix[1],s.croix[2]))}),Y("difT").textContent=r?l?`Temps \xE9coul\xE9 ! ${l>1?`Il en restait ${l}`:"Il en restait une"}, en blanc`:"Toutes trouv\xE9es !":a?"Rat\xE9 ! Une seconde de pause":`${7-l} sur 7 trouv\xE9e${7-l>1?"s":""}`,document.querySelectorAll(".compte b").forEach((c,u)=>{c.textContent=n.pts[u],c.className=u===e?"moi":""})}}if(i.jeu==="coupe"&&n.e==="coupe"&&O.coupe?.n===n.n&&O.coupe.cv.isConnected){let s=O.coupe;s.fini||(pt.x&&(s.k=An(s.k+pt.x*2.5,14,626)),n.t-(Te()-O.a)<.4&&s.coupe());let r=s.fini?An((performance.now()-s.t0)/380,.01,1):0,a=s.k+" "+r;if(a!==s.net){s.net=a;let o=s.fini?Xa(s.p,s.k):0,l=c=>c.toFixed(1).replace(".",",")+" %";Zp(s.x,s.p,s.k,r,r>.5?[[l(o),Math.max(90,(s.p.x0+s.k)/2-17),292,"#ffcb2e"],[l(100-o),Math.min(550,(s.p.x1+s.k)/2+17),292,"#fff"]]:[])}}if(i.jeu==="pinte"&&n.e==="verse"&&O.pinte?.n===n.n){let s=O.pinte,r=document.querySelector(".pinte");s.t0&&!s.fini&&(s.v=Math.min(1,(performance.now()-s.t0)/1e3/s.d),(s.v>=1||n.t-(Te()-O.a)<.5)&&s.stop(),Te()-s.son>.09&&(s.son=Te(),ht("coule"))),r&&(r.querySelector(".jus").style.height=s.v*100+"%",r.classList.toggle("coule",!!s.t0&&!s.fini),r.classList.toggle("deborde",s.v>=1))}if(i.jeu==="vote"&&n.e==="vote"){let s=Y("votes");if(s){let r=n.v.filter(o=>o>=0).length,a=r+(r>1?" votes sur 4":" vote sur 4");s.textContent!==a&&(s.textContent=a)}}}}function Pb(i){let e=null,t,n,s=null,r=0,a=Y("stick"),o=a.firstElementChild,l=()=>{e=s=null,mt.vise=null,a.style.display="none"},c=()=>{let u=Te()-r;return[An(s[0]+Math.sin(u*3.1)*.17+Math.sin(u*5.3)*.07,-2.6,2.6),An(s[1]+Math.sin(u*2.3+1)*.15,.2,3.8)]};i.onpointerdown=u=>{if(e===null){e=u.pointerId;try{i.setPointerCapture(e)}catch{}t=u.clientX,n=u.clientY,s=null,r=Te()-Math.random()*6,a.style.display="block",a.style.left=t+"px",a.style.top=n+"px",o.style.transform=""}},i.onpointermove=u=>{if(u.pointerId!==e)return;let h=u.clientX-t,f=u.clientY-n,p=Math.hypot(h,f),v=Math.min(p,48)/(p||1);o.style.transform=`translate(${h*v}px,${f*v}px)`,s=p<14?null:[-h*.025,.55+f*.026],mt.vise=s&&c},i.onpointerup=u=>{if(u.pointerId===e){if(s&&O?.S?.ph==="jeu"){let h=c();O.ordre({k:"t",x:+h[0].toFixed(2),y:+h[1].toFixed(2),w:O.S.mg.w})}l()}},i.onpointercancel=u=>{u.pointerId===e&&l()}}var pt={x:0,y:0};function Vm(i){let e=null,t,n,s=Y("stick"),r=s.firstElementChild;pt.x=pt.y=0;let a=()=>O?.S?.jeu==="babyfoot",o=.81,l=c=>{let u=O.S,h=O.loc;if(u.ph!=="jeu"||!h){t=c.clientX;return}let f=innerHeight/2,p=(mt.sol(innerWidth/2+50,f).x-mt.sol(innerWidth/2-50,f).x)/100;h.x+=(c.clientX-t)*p*o,t=c.clientX,Qe.babyfoot.cadre(u,O.moi,h)};i.onpointerdown=c=>{if(e===null){e=c.pointerId;try{i.setPointerCapture(e)}catch{}t=c.clientX,n=c.clientY,!a()&&(s.style.display="block",s.style.left=t+"px",s.style.top=n+"px",r.style.transform="")}},i.onpointermove=c=>{if(c.pointerId!==e)return;if(a())return l(c);let u=c.clientX-t,h=c.clientY-n,f=Math.hypot(u,h),p=44;f>p&&(u*=p/f,h*=p/f,f>74&&(t+=(c.clientX-t)*(1-74/f),n+=(c.clientY-n)*(1-74/f),s.style.left=t+"px",s.style.top=n+"px")),r.style.transform=`translate(${u}px,${h}px)`;let v=Math.min(1,f/30),y=Math.max(f,.01);f<5?(pt.x=O?.S?.jeu==="sumo"?.12:0,pt.y=0):(pt.x=(c.clientX-t)/y*v,pt.y=(c.clientY-n)/y*v)},i.onpointerup=i.onpointercancel=c=>{c.pointerId===e&&(e=null,pt.x=pt.y=0,s.style.display="none",c.type==="pointerup"&&a()&&O.S.ph==="jeu"&&(l(c),mt.tape(O.moi),O.ordre({k:"t"})))}}addEventListener("keydown",i=>{let e={ArrowLeft:["x",-1],ArrowRight:["x",1],ArrowUp:["y",-1],ArrowDown:["y",1]}[i.key];e&&O&&(pt[e[0]]=e[1]);let t=Y("feu")||Y("tire")||Y("verse")||Y("tranche")||Y("boit")||Y("retour");i.code==="Space"&&t&&!i.repeat&&(i.preventDefault(),t.dispatchEvent(new Event("pointerdown",{cancelable:!0})))});addEventListener("keyup",i=>{i.code==="Space"&&(Y("verse")||Y("boit"))?.dispatchEvent(new Event("pointerup")),/Arrow(L|R)/.test(i.key)&&(pt.x=0),/Arrow(U|D)/.test(i.key)&&(pt.y=0)});for(let i of["contextmenu","gesturestart","dblclick"])document.addEventListener(i,e=>e.preventDefault());var Ib={regle:1,cadeau:1};function Lb(i,e){let t=i.mg;if(i.ph==="jeu"){if(i.jeu==="degaine")return null;if(t.t!==void 0&&i.jeu!=="soleil"){let n=t.e==="cache"?5:t.e==="choix"?i.jeu==="coffre"?10:8:t.e==="vote"?14:t.e==="verse"?10:t.e==="coupe"?t.T:t.e==="cherche"?20:0;return n?[Math.max(0,t.t-(Te()-O.a)),n]:null}return[e,Qe[i.jeu].duree]}return Ib[i.ph]?[e,Ks[i.ph]]:null}var Dm=-1,kc=0,uo=[];function Db(i){let e=O.S,t=O.moi;if(!e)return;if(t<0){!O.hote&&Te()-O.a<1&&yf();return}let n=O.left();if(e.dire.n!==O.dire){let m=O.dire>=0||Te()-O.ne<3;O.dire=e.dire.n;let _=Y("bulle");_.firstElementChild.textContent=hf(e.dire.t),_.className=e.dire.m,_.offsetWidth,_.classList.add("pop"),kc=Te()+3.2+e.dire.t.length*.055,m&&Tm(e.dire.t)}kc&&Te()>kc&&(kc=0,Y("bulle").classList.add("fini"));let s=sf();Y("kader").classList.toggle("parle",s);let r=s&&(Te()*7|0)%2?"kaderO":"kader";O.im!==r&&(O.im=r,Y("tete").src=mt.portrait(r)),O.ev<0&&(O.ev=e.evn-(e.clock<1?e.evn:0));for(let m of e.evs)if(m[0]>O.ev){O.ev=m[0],nr=Math.max(nr,Te()+1.5),mt.evenement(m,e);let _=m[1];_==="atchoum"&&Ob(m[3],m[4]);let A={deborde:m[2]===t?"":"splat",pose:"",tournee:"choisi",tranche:m[2]===t?"":"bouton",trouve:m[2]===t?"choisi":"offre",tourne:"lance",regarde:"pare",chope:"faux",vide:"choisi",feu:"feu",balle:"balle",pare:"pare",ko:"ko",bonus:"choisi",zone:"boo",pris:"creme",refoule:"faux",entre:"offre",charge:"lance",choc:"splat",chute:"chute",frappe:"",tape:"tape2",bande:"bande",but:"but",bouchon:"pop",coupes:"verre",juste:m[3]===e.eq?.[t]?"choisi2":"",erreur:m[2]===t?"faux":"",vent:m[2]?"vent":"",rate:"",atchoum:"atchoum",lance:"lance",splat:"splat",creme:"creme",saut:"bouton",tambour:"tambour",boum:"boum",compte:"compte",go:"go",offre:"offre",bu:"glou",or:"or",podium:"victoire",piece:m[3]?"victoire":"trombone",verdict:"rires"}[_];A&&!(_==="atchoum"&&Te()-(O.atchA||0)<.5)&&ht(A),_==="atchoum"&&(O.atchA=Te()),_==="compte"&&[3,2,1].forEach((T,C)=>setTimeout(()=>lf(T),C*1e3)),_==="but"&&(lf("BUT !"),navigator.vibrate?.(120)),_==="go"&&(lf("GO !"),navigator.vibrate?.(60)),["creme","balle","ko","pris","refoule","chute","lache","erreur"].includes(_)&&m[2]===t&&navigator.vibrate?.(200),_==="offre"&&m[3]===t&&navigator.vibrate?.(120)}let a=e.ph+e.r+e.jeu,o=!O.P||O.mo!==a||df||Te()-O.pA>.03;o&&(O.mo=a,O.pA=Te(),df=!1,O.P=Ab(e,t));let l=O.P,c=Y("zone");l.k!==jc&&(nr=Te()+1.5,jc=l.k,(e.ph!=="jeu"||!(Qe[e.jeu].vitesse||Qe[e.jeu].pousse))&&(Y("stick").style.display="none",pt.x=pt.y=0),c.innerHTML=l.h,c.className=l.cl||(l.plein?"plein":e.ph==="podium"?"fin":""),l.f?.(c),e.ph==="boire"&&(e.du[t]||e.or.includes(t))&&!e.fait[t]&&navigator.vibrate?.([80,60,80])),Cb(e,t,n);let u=Y("manche"),h=e.r>=e.nb?"Fin":e.r<0?vc:e.plus&&e.ph==="boire"?"Hors manche":`Manche ${e.r+1}/${e.nb}`;u.textContent!==h&&(u.textContent=h);let f=Lb(e,n),p=Y("temps");if(p.style.visibility=f?"visible":"hidden",f){p.firstElementChild.style.transform=`scaleX(${An(f[0]/f[1],0,1)})`;let m=f[0]<5&&e.ph==="jeu";p.classList.toggle("vite",m);let _=Math.ceil(f[0]);m&&_!==Dm&&_>0&&ht("seconde"),Dm=_}if(o){let m=e.j.map((_,A)=>[_.nom,_.perso,_.s.bu,_.s.pts,_.soft,_.parti,_.cul,e.du[A],e.fait[A],e.or.includes(A)].join()).join("|")+e.ph;if(m!==$c){$c=m,Y("cartes").hidden=e.ph==="podium";let _=["bilan","cadeau","boire"].includes(e.ph);Y("cartes").innerHTML=e.j.map((A,T)=>`<div class="${T===t?"moi":""} ${A.parti?"off":""}" style="--c:${Dt[T]}">${Wi(T)}<span></span><b><u>${wb}${A.s.pts}</u>${A.soft?qc.soft:qc.verre}${A.s.bu}</b>${e.ph==="boire"&&e.or.includes(T)?`<em>${e.fait[T]?"\u2713":"CUL SEC"}</em>`:_&&e.du[T]?`<em class="${e.fait[T]?"v":""}">${e.fait[T]?"\u2713":"+"+e.du[T]}</em>`:""}</div>`).join(""),Y("cartes").querySelectorAll("span").forEach((A,T)=>{A.textContent=e.j[T].nom})}}Ub(e,t);let v=Y("noms");(uo.length!==4||!uo[0].isConnected)&&(uo=kt.map(()=>document.createElement("span")),v.replaceChildren(...uo));let y=[];uo.forEach((m,_)=>{let A=l.plein||e.ph==="regle"||(e.jeu==="babyfoot"||e.jeu==="bouchons")&&e.ph==="jeu"&&!e.mg.p&&n<Qe[e.jeu].duree-5||!mt.j[_]?.g.visible?null:mt.ecran(_),T=A?"":"none";if(m.ici!==T&&(m.style.display=m.ici=T),A){let C=e.j[_].nom+(e.mg?.bo&&e.mg.v[_]>0&&e.ph==="jeu"?" \u2665"+e.mg.v[_]:"");m.textContent!==C&&(m.textContent=C),m.fond||(m.fond=1,m.style.background=Dt[_]);for(let d of y)Math.abs(d[0]-A[0])<74&&Math.abs(d[1]-A[1])<21&&(A[1]=d[1]-22);y.push(A);let b=`translate(${An(A[0],34,mt.w-34).toFixed(1)}px,${A[1].toFixed(1)}px) translate(-50%,-50%)`;m.ou!==b&&(m.style.transform=m.ou=b)}});let x=O.solo?"":!Ht?.connected&&!O.hote&&Te()-O.entendu>2?"Connexion perdue\u2026":!O.hote&&Te()-O.entendu>2.2?"On cherche l'h\xF4te\u2026":"";Y("reseau").textContent!==x&&(Y("reseau").textContent=x)}var Nb=(i,e,t)=>{let n=mt.ecran(i,2.1);if(!n||ir!=="jeu")return;let s=document.createElement("em");s.textContent=e,s.className=t?"fort":"",s.style.left=An(n[0]-34,46,mt.w-46)+"px",s.style.top=n[1]+"px",Y("noms").append(s),setTimeout(()=>s.remove(),1e3)};function Ub(i,e){let t=i.jeu==="aveugle"&&i.mg&&e===i.seul&&(i.ph==="jeu"||i.ph==="compte"),n=Y("nuit");if(n.hidden===t&&(n.hidden=!t),!t||!mt.j[e])return;let[r,a,o]=mt.pixel(O.loc?.x??i.mg.x[e],O.loc?.z??i.mg.z[e]),l=r.toFixed(1),c=(a-o*.5).toFixed(1),u=o*1.9,h=(u-2).toFixed(1),f=l+c+h;if(n.ou===f)return;n.ou=f;let[p,v,y,x,m]=n.children;p.style.transform=`translate(${l}px,${c}px) scale(${(u/200).toFixed(3)})`,v.style.transform=`translateY(calc(${c}px - ${h}px - 100%))`,y.style.transform=`translateY(calc(${c}px + ${h}px))`,x.style.transform=`translateX(calc(${l}px - ${h}px - 100%))`,m.style.transform=`translateX(calc(${l}px + ${h}px))`}function Ob(i,e){let[t,n,s]=mt.pixel(i,e),r=document.createElement("i"),a=s*2.6;r.style.cssText=`left:${t}px;top:${n}px;width:${a}px;height:${a}px;margin:${-a/2}px`,r.innerHTML="<b>Atchoum&nbsp;!</b>",Y("ondes").append(r),setTimeout(()=>r.remove(),1500)}var lf=i=>{let e=document.createElement("b");e.textContent=i,Y("annonce").replaceChildren(e),setTimeout(()=>e.remove(),900)};function Fb(i){let e=O.S,t=O.moi,n=e?.mg,s=n&&t>=0&&(e.ph==="jeu"||e.ph==="compte")&&Qe[e.jeu].vitesse?.(e,t)||0,r=e?.r+"-"+(n?.tp?.[t]??0);if((!s||r!==O.tp)&&(O.loc=null),O.tp=r,!s||(O.loc||(O.loc={x:n.x[t],z:n.z[t]}),e.ph!=="jeu"))return;let a=Math.max(1,Math.hypot(pt.x,pt.y));O.loc.x+=pt.x/a*s*i,O.loc.z+=pt.y/a*s*i,e.jeu==="tartes"&&jh(e,t,O.loc,i),Qe[e.jeu].cadre?Qe[e.jeu].cadre(e,t,O.loc):Js(e.jeu,O.loc)}var Mf=()=>[...De.j===null?[]:[De],...on.values()].sort((i,e)=>i.j-e.j||(i.id<e.id?-1:1)),Sf=()=>Mf()[0]===De;function Wm(){let i=new Set;return Mf().slice(0,4).map(e=>{let t=e.perso;for(;i.has(t);)t=(t+1)%_s.length;return i.add(t),{pid:e.id,nom:e.nom,perso:t,soft:e.soft}})}function qm(i,e){tu(),Qc=i,_f=!1,on=new Map,De.j=e?0:null,Cm=Te();let t=()=>{if(tr=null,!(!Ht||De.j!==null)){if(!Ht.connected)return void(tr=setTimeout(t,800));if(!on.size&&Te()-Cm<6)return Ht.send({t:"q"}),void(tr=setTimeout(t,1e3));_f=!on.size,De.j=Math.max(-1,...[...on.values()].map(s=>s.j))+1,Ps(),Cs()}};Ht=new Dc(i,De.id,Bb,s=>{s&&(Ht.send({t:"q"}),De.j!==null?Ps():tr||(tr=setTimeout(t,1300))),Cs()});try{history.replaceState(null,"","#"+i)}catch{}Y("codeG").textContent=i;let n=fm(0,"M");n.addData(vf()),n.make(),Y("qr").innerHTML=n.createSvgTag({cellSize:4,margin:8,scalable:!0}),ho("salon"),Cs()}var vf=()=>location.href.split("#")[0].split("?")[0]+"#"+Qc,Xm=()=>{try{history.replaceState(null,"",location.pathname+location.search)}catch{}};function tu(){if(clearTimeout(tr),tr=null,Ht){Ht.send({t:"bye"});let i=Ht;setTimeout(()=>i.close(),200),Ht=null}O?.fin(),O=null,Jc(),on=new Map,De.j=null}function Ps(){!Ht||De.j===null||(km=Te(),Ht.send({t:"p",n:De.nom,j:De.j,c:De.perso,s:De.soft}))}function Bb(i){let e=i.f;if(i.t==="q"){Ps(),O?.hote&&(O.vite=!0);return}if(i.t==="pause"){O&&!O.hote&&O.hoteId===e&&(O.entendu=Math.min(O.entendu,Te()-4));return}if(i.t==="bye")return on.delete(e),O&&O.hoteId===e&&!O.hote&&(O.entendu=Math.min(O.entendu,Te()-9)),Cs();let t=on.get(e);if(t&&i.t!=="rtc"&&(t.vu=Te()),i.t==="p")return!t&&on.size>8?void 0:(on.set(e,{id:e,nom:Kc(i.n),j:Math.max(0,+i.j||0),perso:An(i.c|0,0,_s.length-1),soft:i.s?1:0,vu:Te()}),t||(Ps(),ir==="salon"&&ht("arrive")),Cs());if(i.t==="rtc"){i.to===De.id&&O&&i.g===O.id&&!(O.hote&&!O.liens.has(e))&&O.liens.get(e)?.got(i);return}if(i.t==="s"&&(!O||O.id!==i.g&&!O.hote&&(e===O.hoteId||O.S?.ph==="podium"))){if(i.l||i.g===eu||!Array.isArray(i.s?.j)||!i.s.j.some(n=>n.pid===De.id))return;nu({id:i.g,hote:!1,hoteId:e,ep:i.ep})}O?.recu(i,e)}function nu(i){O?.fin(),O=new pf(i),O.ne=Te(),jc=$c="",ho("jeu"),$m()}function Ef(){let i=Wm(),e=qp.slice().sort(()=>Math.random()-.5),t=new Set(i.map(n=>n.perso));for(;i.length<4;){let n;do n=Math.random()*_s.length|0;while(t.has(n));t.add(n),i.push({pid:"bot"+i.length,nom:e.pop(),perso:n,bot:1})}return i}function zb(){if(O?.solo)return jm();let i=Ef();O.fin(),nu({id:Zc(6),hote:!0,hoteId:De.id,jeu:new Qs(i,Qr)}),O.vite=!0}function jm(){tu(),De.j=0;let i=Ef();De.j=null,nu({id:Zc(6),hote:!0,hoteId:De.id,solo:!0,jeu:new Qs(i,Qr)})}var Yc=null,Jc=()=>{Yc?.release?.().catch(()=>{}),Yc=null};async function $m(){try{let i=await navigator.wakeLock?.request("screen");Jc(),Yc=i,O||Jc()}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(rf(),bf(),tf(),O?.hote&&!O.solo&&Ht?.send({t:"pause"})):(O&&$m(),oo(),bf(),O&&(O.entendu=Te(),O.hote&&(O.vite=!0)))});var _f=!1,Nm="";function Cs(){if(ir!=="salon")return;let i=Wm(),e=Mf(),t=JSON.stringify([i,e.length,De.j,Ht?.connected,De.perso,De.soft]);if(t===Nm&&Y("liste").children.length)return;Nm=t,Y("liste").innerHTML=kt.map(o=>i[o]?`<li style="--c:${Dt[o]}"><img src="${mt.portrait(i[o].perso,Dt[o])}" alt=""><div><span></span><small>${i[o].pid===De.id?"toi, ":""}${_s[i[o].perso][0]}${i[o].soft?", sans alcool":""}</small></div></li>`:'<li class="vide">Place libre<br>(sinon un bot)</li>').join(""),Y("liste").querySelectorAll("li span").forEach((o,l)=>{o.textContent=i[l].nom});let n=i.findIndex(o=>o.pid===De.id),s=Dt[Math.max(0,n)],r=new Set(i.filter(o=>o.pid!==De.id).map(o=>o.perso));Y("persos").innerHTML=_s.map((o,l)=>`<button data-n="${l}" class="${n>=0&&i[n].perso===l?"oui":r.has(l)?"pris":""}" ${r.has(l)?"disabled":""}><img src="${mt.portrait(l,s)}" alt="${o[0]}"></button>`).join(""),Y("persos").querySelectorAll("button").forEach(o=>{o.onclick=()=>{De.perso=+o.dataset.n,Mi.set("tgPerso",String(De.perso)),ht("bouton"),Ps(),Cs()}}),Y("soft").className="bascule"+(De.soft?" oui":""),Y("soft").textContent=De.soft?"Je joue sans alcool \u2713":"Je veux jouer sans alcool";let a=De.j!==null&&Sf();Y("lancer").hidden=!a,Y("etat").textContent=Ht?.connected?De.j===null?"Recherche de la partie\u2026":n<0?"La partie est compl\xE8te, attends une place.":a&&_f&&i.length<2?`Personne avec le code ${Qc} pour l'instant. V\xE9rifie les 4 lettres.`:a?i.length<4?`${i.length} joueur${i.length>1?"s":""} sur 4. Des bots compl\xE8tent.`:"Tout le monde est l\xE0 !":"Le cr\xE9ateur lance l'\xE9mission.":"Connexion\u2026"}var Tf=()=>{De.nom=Kc(Y("nom").value),Y("nom").value=De.nom,Mi.set("tgNom",De.nom)};Y("creer").onclick=()=>{Tf(),eu="",qm(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};Y("rejoindre").onclick=()=>{Tf(),eu="";let i=Y("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(Y("msg").textContent="Le code a 4 lettres.");Y("msg").textContent="",qm(i,!1)};Y("seul").onclick=()=>{Tf(),jm()};Y("quitter").onclick=()=>{tu(),Xm(),ho("accueil")};Y("lancer").onclick=()=>{if(Ht&&Sf()){let i=Ef();nu({id:Zc(6),hote:!0,hoteId:De.id,jeu:new Qs(i,Qr)}),O.vite=!0}};Y("soft").onclick=()=>{De.soft=De.soft?0:1,Mi.set("tgSoft",String(De.soft)),Ps(),Cs()};Y("partage").onclick=async()=>{try{navigator.share?await navigator.share({title:vc,url:vf()}):(await navigator.clipboard.writeText(vf()),Y("partage").textContent="Lien copi\xE9")}catch{}};var bf=()=>{let i=O?.S;af(!document.hidden&&Gc(),i?i.ph==="jeu"&&Qe[i.jeu].vif?"vif":i.ph==="podium"?"fete":i.ph==="jeu"?"calme":"normal":"calme")},cf=Te(),uf=0,kb={ph:"accueil"};function Ym(i){if(uf+=i,uf>.2){if(uf=0,bf(),Ht){let e=Te();e-km>1&&Ps();for(let[t,n]of on)e-n.vu>8&&(on.delete(t),Cs())}O?.S&&(O.presence(),Yc&&O.S.ph==="podium"&&Te()-ff>180&&Jc())}O&&(Fb(i),O.avance(i),O.tick(i))}var Hb=["vote","telepathie","coffre","differences","chrono"],Wc=16.7,Um=0,Hc=[],Jm=!1;function Zm(){if(Jm)return 1;let i=Te(),e=O?.S;return i<nr?16.7:e?e.ph!==Pm?(Pm=e.ph,nr=i+(e.ph==="podium"?12:1.5),16.7):e.ph==="compte"||e.ph==="bilan"||e.ph==="jeu"&&!Hb.includes(e.jeu)||e.ph!=="podium"&&mt.bouge?16.7:33.4:ir==="salon"?100:33.4}function Gb(i){let e=(i-Um)*1e3;Um=i,e>2&&e<200&&(Hc.push(e),Hc.length>39&&(Wc=Hc.sort((n,s)=>n-s)[10],Hc=[]));let t=Zm();return mt.plein=t<17,(Math.max(1,Math.floor(t/Wc+.15))-.5)*Wc/1e3}function Km(){requestAnimationFrame(Km);let i=Te();if(i-cf<Gb(i))return;let e=Math.min(.25,i-cf);if(cf=i,Ym(e),O?.S){if(Db(e),!O)return;mt.vu=O.vues(),mt.image(O.S,O.moi,Math.min(e,.1),O.loc,sf())}else ir==="accueil"&&mt.image(kb,-1,Math.min(e,.1),null,Math.sin(i*.8)>.2)}for(let i of["pointerdown","pointermove","pointerup","click","keydown"])addEventListener(i,Hm,{capture:!0,passive:!0});(async()=>{document.body.append(Object.assign(document.createElement("div"),{id:"stick",innerHTML:"<i></i>"}));try{await Promise.race([document.fonts?.load("20px Lilita"),new Promise(n=>setTimeout(n,3e3))])}catch{}try{mt=new Pc(Y("c")),mt.glou=Nb,mt.portrait("kaderO"),Y("tete").src=mt.portrait("kader")}catch(n){Y("charge").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(n);return}let i=vc.split(" "),e=document.querySelector("#accueil h1");e.textContent=i[0],e.append(Object.assign(document.createElement("em"),{textContent:i.slice(1).join(" ")})),Y("nom").value=De.nom,Xc();let t=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");t.length===4&&(Y("code").value=t,Y("rejoindre").className="gros",Y("creer").hidden=!0,Y("msg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.TG_SOLO&&(Y("creer").hidden=Y("rejoindreR").hidden=!0,Y("seul").className="gros",Y("seul").textContent="Jouer contre des bots"),Y("charge").remove(),ho("accueil"),Km(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return O},R:mt,moi:De,pad:pt,pas:Ym,set plein(n){Jm=n},get cadence(){return[Wc,Zm()]},get pairs(){return on}})})();var Qm=/game\.js\?v=(\w+)/,Om=document.documentElement.innerHTML.match(Qm)?.[1],Fm=-99;async function e0(){if(!(!Om||O||document.hidden||Te()-Fm<20)){Fm=Te();try{let i=(await(await fetch("./?f="+Date.now(),{cache:"no-store"})).text()).match(Qm)?.[1];i&&i!==Om&&!O&&sessionStorage.maj!==i&&(sessionStorage.maj=i,location.reload())}catch{}}}e0();document.addEventListener("visibilitychange",e0);})();
