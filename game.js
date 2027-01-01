(()=>{var Bf=0,pu=1,zf=2;var mo=1,kf=2,vr=3,rs=0,vn=1,_n=2,Ns=0,os=1,go=2,mu=3,gu=4,Hf=5;var Us=100,Gf=101,Vf=102,Wf=103,qf=104,Xf=200,$f=201,jf=202,Yf=203,xu=204,vu=205,Jf=206,Zf=207,Kf=208,Qf=209,ed=210,td=211,nd=212,id=213,sd=214,Ta=0,Aa=1,wa=2,ar=3,Ra=4,Ca=5,Pa=6,Ia=7,xo=0,rd=1,od=2,Mi=0,_u=1,yu=2,bu=3,Mu=4,Su=5,Eu=6,Tu=7;var Au=300,ki=301,as=302,vo=303,_o=304,La=1e3,mi=1001,Da=1002,Pt=1003,sl=1004;var wu=1005;var pn=1006,ad=1007;var Os=1008;var En=1009,Ru=1010,Cu=1011,_r=1012,rl=1013,si=1014,Ln=1015,ri=1016,ol=1017,al=1018,Fs=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,oi=1023,xi=1026,Si=1027,ll=1028,cl=1029,ls=1030,ul=1031;var hl=1033,yo=33776,bo=33777,Mo=33778,So=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,xl=37492,vl=37496,_l=37488,yl=37489,Eo=37490,bl=37491,Ml=37808,Sl=37809,El=37810,Tl=37811,Al=37812,wl=37813,Rl=37814,Cl=37815,Pl=37816,Il=37817,Ll=37818,Dl=37819,Nl=37820,Ul=37821,Ol=36492,Fl=36494,Bl=36495,zl=36283,kl=36284,To=36285,Hl=36286;var jr=2300,Na=2301,Sa=2302,au=2303,lu=2400,cu=2401,uu=2402;var ld=3200;var Ao=0,cd=1,Hi="",jt="srgb",Yr="srgb-linear",Jr="linear",ut="srgb";var Ea=7680;var ud=519,hd=512,fd=513,dd=514,Nu=515,pd=516,md=517,Uu=518,Ou=519,gd=35044;var Fu="300 es",Wn=2e3,lr=2001;function Pm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Im={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Im.Float16Array=Float16Array);function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){let i=Zr("canvas");return i.style.display="block",i}var uf={},cr=null;function Bu(...i){let e="THREE."+i.shift();cr?cr("log",e,...i):console.log(e,...i)}function vd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function He(...i){i=vd(i);let e="THREE."+i.shift();if(cr)cr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=vd(i);let e="THREE."+i.shift();if(cr)cr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function gi(...i){let e=i.join(" ");e in uf||(uf[e]=!0,He(...i))}function _d(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yd={[Ta]:Ta,[wa]:Pa,[Ra]:Ra,[ar]:Ca,[Aa]:Aa,[Pa]:wa,[Ia]:Ia,[Ca]:ar},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,Ua=180/Math.PI;function wo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function Dm(i,e){return(i%e+e)%e}function Bc(i,e,t){return(1-t)*i+t*e}function Gl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Um(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wu=class Wu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wu.prototype.isVector2=!0;var We=Wu,bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],v=r[o+2],b=r[o+3];if(f!==b||l!==d||c!==p||u!==v){let m=l*d+c*p+u*v+f*b;m<0&&(d=-d,p=-p,v=-v,b=-b,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),C=Math.sin(y);x=Math.sin(x*y)/C,a=Math.sin(a*y)/C,l=l*x+d*a,c=c*x+p*a,u=u*x+v*a,f=f*x+b*a}else{l=l*x+d*a,c=c*x+p*a,u=u*x+v*a,f=f*x+b*a;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return e[t]=a*v+u*f+l*p-c*d,e[t+1]=l*v+u*d+c*f-a*p,e[t+2]=c*v+u*p+a*d-l*f,e[t+3]=u*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),f=a(r/2),d=l(n/2),p=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"YXZ":this._x=d*u*f+c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"ZXY":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f-d*p*v;break;case"ZYX":this._x=d*u*f-c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f+d*p*v;break;case"YZX":this._x=d*u*f+c*p*v,this._y=c*p*f+d*u*v,this._z=c*u*v-d*p*f,this._w=c*u*f-d*p*v;break;case"XZY":this._x=d*u*f-c*p*v,this._y=c*p*f-d*u*v,this._z=c*u*v+d*p*f,this._w=c*u*f+d*p*v;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-r*f,this.z=s+l*f+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zc.copy(this).projectOnVector(e),this.sub(zc)}reflect(e){return this.sub(zc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var z=qu,zc=new z,hf=new bn,Xu=class Xu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],v=n[8],b=s[0],m=s[3],x=s[6],y=s[1],C=s[4],w=s[7],P=s[2],_=s[5],h=s[8];return r[0]=o*b+a*y+l*P,r[3]=o*m+a*C+l*_,r[6]=o*x+a*w+l*h,r[1]=c*b+u*y+f*P,r[4]=c*m+u*C+f*_,r[7]=c*x+u*w+f*h,r[2]=d*b+p*y+v*P,r[5]=d*m+p*C+v*_,r[8]=d*x+p*w+v*h,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*r,p=c*r-o*l,v=t*f+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=f*b,e[1]=(s*c-u*n)*b,e[2]=(a*n-s*o)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-a*t)*b,e[6]=p*b,e[7]=(n*l-c*t)*b,e[8]=(o*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kc.makeScale(e,t)),this}rotate(e){return gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kc.makeRotation(-e)),this}translate(e,t){return gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xu.prototype.isMatrix3=!0;var Ge=Xu,kc=new Ge,ff=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ut&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ut&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Yr]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:ff,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var tt=Om();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=Zr("canvas")),Xs.width=e.width,Xs.height=e.height;let s=Xs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fm=0,ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Hc(s[o].image)):r.push(Hc(s[o]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}var Bm=0,Gc=new z,mn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=pn,o=Os,a=oi,l=En,c=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=wo(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Au)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Au;mn.DEFAULT_ANISOTROPY=1;var $u=class $u{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=nt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],v=l[9],b=l[2],m=l[6],x=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(v-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,w=(p+1)/2,P=(x+1)/2,_=(u+d)/4,h=(f+b)/4,g=(v+m)/4;return C>w&&C>P?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=_/n,r=h/n):w>P?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=_/s,r=g/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=h/r,s=g/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-v)*(m-v)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-v)/y,this.y=(f-b)/y,this.z=(d-u)/y,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$u.prototype.isVector4=!0;var _t=$u,Fa=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ba=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var il=class il{constructor(e,t,n,s,r,o,a,l,c,u,f,d,p,v,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,f,d,p,v,b,m)}set(e,t,n,s,r,o,a,l,c,u,f,d,p,v,b,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=u,x[10]=f,x[14]=d,x[3]=p,x[7]=v,x[11]=b,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new il().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/$s.setFromMatrixColumn(e,0).length(),r=1/$s.setFromMatrixColumn(e,1).length(),o=1/$s.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*u,p=o*f,v=a*u,b=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+v*c,t[5]=d-b*c,t[9]=-a*l,t[2]=b-d*c,t[6]=v+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,v=c*u,b=c*f;t[0]=d+b*a,t[4]=v*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-v,t[6]=b+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,v=c*u,b=c*f;t[0]=d-b*a,t[4]=-o*f,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*u,t[9]=b-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*f,v=a*u,b=a*f;t[0]=l*u,t[4]=v*c-p,t[8]=d*c+b,t[1]=l*f,t[5]=b*c+d,t[9]=p*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,v=a*l,b=a*c;t[0]=l*u,t[4]=b-d*f,t[8]=v*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+v,t[10]=d-b*f}else if(e.order==="XZY"){let d=o*l,p=o*c,v=a*l,b=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+b,t[5]=o*u,t[9]=p*f-v,t[2]=v*f-p,t[6]=a*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(zm,e,km)}lookAt(e,t,n){let s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),$i.crossVectors(n,Cn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),$i.crossVectors(n,Cn)),$i.normalize(),Zo.crossVectors(Cn,$i),s[0]=$i.x,s[4]=Zo.x,s[8]=Cn.x,s[1]=$i.y,s[5]=Zo.y,s[9]=Cn.y,s[2]=$i.z,s[6]=Zo.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],v=n[2],b=n[6],m=n[10],x=n[14],y=n[3],C=n[7],w=n[11],P=n[15],_=s[0],h=s[4],g=s[8],S=s[12],M=s[1],A=s[5],L=s[9],R=s[13],N=s[2],B=s[6],H=s[10],O=s[14],W=s[3],X=s[7],Q=s[11],fe=s[15];return r[0]=o*_+a*M+l*N+c*W,r[4]=o*h+a*A+l*B+c*X,r[8]=o*g+a*L+l*H+c*Q,r[12]=o*S+a*R+l*O+c*fe,r[1]=u*_+f*M+d*N+p*W,r[5]=u*h+f*A+d*B+p*X,r[9]=u*g+f*L+d*H+p*Q,r[13]=u*S+f*R+d*O+p*fe,r[2]=v*_+b*M+m*N+x*W,r[6]=v*h+b*A+m*B+x*X,r[10]=v*g+b*L+m*H+x*Q,r[14]=v*S+b*R+m*O+x*fe,r[3]=y*_+C*M+w*N+P*W,r[7]=y*h+C*A+w*B+P*X,r[11]=y*g+C*L+w*H+P*Q,r[15]=y*S+C*R+w*O+P*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],v=e[3],b=e[7],m=e[11],x=e[15],y=l*p-c*d,C=a*p-c*f,w=a*d-l*f,P=o*p-c*u,_=o*d-l*u,h=o*f-a*u;return t*(b*y-m*C+x*w)-n*(v*y-m*P+x*_)+s*(v*C-b*P+x*h)-r*(v*w-b*_+m*h)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],v=e[12],b=e[13],m=e[14],x=e[15],y=t*a-n*o,C=t*l-s*o,w=t*c-r*o,P=n*l-s*a,_=n*c-r*a,h=s*c-r*l,g=u*b-f*v,S=u*m-d*v,M=u*x-p*v,A=f*m-d*b,L=f*x-p*b,R=d*x-p*m,N=y*R-C*L+w*A+P*M-_*S+h*g;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/N;return e[0]=(a*R-l*L+c*A)*B,e[1]=(s*L-n*R-r*A)*B,e[2]=(b*h-m*_+x*P)*B,e[3]=(d*_-f*h-p*P)*B,e[4]=(l*M-o*R-c*S)*B,e[5]=(t*R-s*M+r*S)*B,e[6]=(m*w-v*h-x*C)*B,e[7]=(u*h-d*w+p*C)*B,e[8]=(o*L-a*M+c*g)*B,e[9]=(n*M-t*L-r*g)*B,e[10]=(v*_-b*w+x*y)*B,e[11]=(f*w-u*_-p*y)*B,e[12]=(a*S-o*A-l*g)*B,e[13]=(t*A-n*S+s*g)*B,e[14]=(b*C-v*P-m*y)*B,e[15]=(u*P-f*C+d*y)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,f=a+a,d=r*c,p=r*u,v=r*f,b=o*u,m=o*f,x=a*f,y=l*c,C=l*u,w=l*f,P=n.x,_=n.y,h=n.z;return s[0]=(1-(b+x))*P,s[1]=(p+w)*P,s[2]=(v-C)*P,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(d+x))*_,s[6]=(m+y)*_,s[7]=0,s[8]=(v+C)*h,s[9]=(m-y)*h,s[10]=(1-(d+b))*h,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=$s.set(s[0],s[1],s[2]).length(),a=$s.set(s[4],s[5],s[6]).length(),l=$s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Zn.copy(this);let c=1/o,u=1/a,f=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),v,b;if(l)v=r/(o-r),b=o*r/(o-r);else if(a===Wn)v=-(o+r)/(o-r),b=-2*o*r/(o-r);else if(a===lr)v=-o/(o-r),b=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Wn,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),v,b;if(l)v=1/(o-r),b=o/(o-r);else if(a===Wn)v=-2/(o-r),b=-(o+r)/(o-r);else if(a===lr)v=-1/(o-r),b=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};il.prototype.isMatrix4=!0;var ct=il,$s=new z,Zn=new ct,zm=new z(0,0,0),km=new z(1,1,1),$i=new z,Zo=new z,Cn=new z,pf=new ct,mf=new bn,Mn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mf.setFromEuler(this),this.setFromQuaternion(mf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,gf=new z,js=new bn,Ii=new ct,Ko=new z,Gr=new z,Gm=new z,Vm=new bn,xf=new z(1,0,0),vf=new z(0,1,0),_f=new z(0,0,1),yf={type:"added"},Wm={type:"removed"},Ys={type:"childadded",child:null},Vc={type:"childremoved",child:null},Wc=!0,qc=!0,Sn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Mn,n=new bn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new Ge}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=qc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(_f,e)}translateOnAxis(e,t){return gf.copy(e).applyQuaternion(this.quaternion),this.position.add(gf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(_f,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ko.copy(e):Ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Gr,Ko,this.up):Ii.lookAt(Ko,Gr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),js.setFromRotationMatrix(Ii),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wm),Vc.child=e,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,Gm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qc=e}};Sn.DEFAULT_UP=new z(0,1,0);var Zt=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qm={type:"move"},hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),x=this._getHandJoint(c,b);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},As={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Dm(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return tt.workingToColorSpace(rn.copy(this),e),Math.round(nt(rn.r*255,0,255))*65536+Math.round(nt(rn.g*255,0,255))*256+Math.round(nt(rn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=jt){tt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(As),Kn.s===0&&(Kn.h=As.h),As.s===0&&(As.h=Kn.h);let n=Bc(Kn.h,As.h,t),s=Bc(Kn.s,As.s,t),r=Bc(Kn.l,As.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ne;Ne.NAMES=bd;var eo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ne(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},fr=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new z,Li=new z,$c=new z,Di=new z,Js=new z,Zs=new z,bf=new z,jc=new z,Yc=new z,Jc=new z,Zc=new _t,Kc=new _t,Qc=new _t,to=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Li.subVectors(n,t),$c.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Li),l=Qn.dot($c),c=Li.dot(Li),u=Li.dot($c),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,v=(o*u-a*l)*d;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(o,Di.y),l.addScaledVector(a,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),Kc.setScalar(0),Qc.setScalar(0),Zc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Li.subVectors(e,t),Qn.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),Qn.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Js.subVectors(s,n),Zs.subVectors(r,n),jc.subVectors(e,n);let l=Js.dot(jc),c=Zs.dot(jc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let u=Js.dot(Yc),f=Zs.dot(Yc);if(u>=0&&f<=u)return t.copy(s);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Js,o);Jc.subVectors(e,r);let p=Js.dot(Jc),v=Zs.dot(Jc);if(v>=0&&p<=v)return t.copy(r);let b=p*c-l*v;if(b<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Zs,a);let m=u*v-p*f;if(m<=0&&f-u>=0&&p-v>=0)return bf.subVectors(r,s),a=(f-u)/(f-u+(p-v)),t.copy(s).addScaledVector(bf,a);let x=1/(m+b+d);return o=b*x,a=d*x,t.copy(n).addScaledVector(Js,o).addScaledVector(Zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vr),ea.subVectors(this.max,Vr),Ks.subVectors(e.a,Vr),Qs.subVectors(e.b,Vr),er.subVectors(e.c,Vr),!eu(Xm,Ks,Qs,er,ea)))return!1;ji.subVectors(Qs,Ks),Yi.subVectors(er,Qs),ws.subVectors(Ks,er);let t=[0,-ji.z,ji.y,0,-Yi.z,Yi.y,0,-ws.z,ws.y,ji.z,0,-ji.x,Yi.z,0,-Yi.x,ws.z,0,-ws.x,-ji.y,ji.x,0,-Yi.y,Yi.x,0,-ws.y,ws.x,0];return eu(t,Ks,Qs,er,ea)?(ta.crossVectors(ji,Yi),t=[ta.x,ta.y,ta.z],eu(t,Ks,Qs,er,ea)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new z,new z,new z,new z,new z,new z,new z,new z],ei=new z,Qo=new _i,Ks=new z,Qs=new z,er=new z,ji=new z,Yi=new z,ws=new z,Vr=new z,ea=new z,ta=new z,Rs=new z,Xm=[1,0,0,0,1,0,0,0,1];function eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Bt=new z,na=new We,$m=0,ni=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$m++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Um(e,this.array)}};var no=class extends ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends ni{constructor(e,t,n){super(new Float32Array(e),t,n)}},jm=new _i,Wr=new z,tu=new z,Zi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wr.subVectors(e,this.center);let t=Wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wr.copy(e.center).add(tu)),this.expandByPoint(Wr.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ym=0,Vn=new ct,nu=new Sn,tr=new z,Pn=new _i,qr=new _i,di=new z,ia=new z,sa=new z,an=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pm(e)?io:no)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return nu.lookAt(e),nu.updateMatrix(),this.applyMatrix4(nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tr).negate(),this.translate(tr.x,tr.y,tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ia.addVectors(this.boundingBox.min,Pn.min),sa.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(ia),this.boundingBox.expandByPoint(sa)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(ia.addVectors(Pn.min,qr.min),sa.addVectors(Pn.max,qr.max),Pn.expandByPoint(ia),Pn.expandByPoint(sa)):(Pn.expandByPoint(qr.min),Pn.expandByPoint(qr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)di.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(di));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)di.fromBufferAttribute(a,c),l&&(tr.fromBufferAttribute(e,c),di.add(tr)),s=Math.max(s,n.distanceToSquared(di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new z,l[S]=new z;let u=new z,f=new z,d=new z,p=new We,v=new We,b=new We,m=new z,x=new z;function y(S,M,A){c[S]=c[M]=c[A]=1,u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(n,A),p.fromBufferAttribute(r,S),v.fromBufferAttribute(r,M),b.fromBufferAttribute(r,A),f.sub(u),d.sub(u),v.sub(p),b.sub(p);let L=1/(v.x*b.y-b.x*v.y);isFinite(L)&&(m.copy(f).multiplyScalar(b.y).addScaledVector(d,-v.y).multiplyScalar(L),x.copy(d).multiplyScalar(v.x).addScaledVector(f,-b.x).multiplyScalar(L),a[S].add(m),a[M].add(m),a[A].add(m),l[S].add(x),l[M].add(x),l[A].add(x))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let S=0,M=C.length;S<M;++S){let A=C[S],L=A.start,R=A.count;for(let N=L,B=Math.min(e.count,L+R);N<B;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let w=new z,P=new z,_=new z,h=new z;function g(S){_.fromBufferAttribute(s,S),h.copy(_);let M=a[S];w.copy(M),w.sub(_.multiplyScalar(_.dot(M))).normalize(),w.lengthSq()===0&&(Math.abs(h.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(h,w).normalize()),P.crossVectors(h,M);let L=P.dot(l[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,L)}for(let S=0,M=n.count;S<M;++S)c[S]&&g(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,u=new z,f=new z;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,b),o.fromBufferAttribute(t,m),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),f.subVectors(s,r),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)di.fromBufferAttribute(e,t),di.normalize(),e.setXYZ(t,di.x,di.y,di.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,v=0;for(let b=0,m=l.length;b<m;b++){a.isInterleavedBufferAttribute?p=l[b]*a.data.stride+a.offset:p=l[b]*u;for(let x=0;x<u;x++)d[v++]=c[p++]}return new ni(d,u,f)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var iu=new z,Jm=new z,Zm=new Ge,ti=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=iu.subVectors(n,t).cross(Jm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zm.getNormalMatrix(e),s=this.coplanarPoint(iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Km=0,Fi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=os,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ui=new z,su=new z,ra=new z,oa=new z,za=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){su.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),oa.copy(this.origin).sub(su);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ra),a=oa.dot(this.direction),l=-oa.dot(ra),c=oa.lengthSq(),u=Math.abs(1-o*o),f,d,p,v;if(u>0)if(f=o*l-a,d=o*a-l,v=r*u,f>=0)if(d>=-v)if(d<=v){let b=1/u;f*=b,d*=b,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(su).addScaledVector(ra,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,p=e.z-o.z,v=t.x-o.x,b=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,C=n.z-o.z,w=Math.abs(l),P=Math.abs(c),_=Math.abs(u),h,g,S,M,A,L,R,N,B,H,O,W;if(w>=P&&w>=_?(S=l,L=f,B=v,W=x,l>=0?(h=c,g=u,M=d,A=p,R=b,N=m,H=y,O=C):(h=u,g=c,M=p,A=d,R=m,N=b,H=C,O=y)):P>=_?(S=c,L=d,B=b,W=y,c>=0?(h=u,g=l,M=p,A=f,R=m,N=v,H=C,O=x):(h=l,g=u,M=f,A=p,R=v,N=m,H=x,O=C)):(S=u,L=p,B=m,W=C,u>=0?(h=l,g=c,M=f,A=d,R=v,N=b,H=x,O=y):(h=c,g=l,M=d,A=f,R=b,N=v,H=y,O=x)),S===0)return null;let X=h/S,Q=g/S,fe=1/S,be=M-X*L,Pe=A-Q*L,J=R-X*B,ve=N-Q*B,Ee=H-X*W,De=O-Q*W,_e=Ee*ve-De*J,Xe=be*De-Pe*Ee,Ot=J*Pe-ve*be;if(s){if(_e<0||Xe<0||Ot<0)return null}else if((_e<0||Xe<0||Ot<0)&&(_e>0||Xe>0||Ot>0))return null;let Oe=_e+Xe+Ot;if(Oe===0)return null;let pt=fe*(_e*L+Xe*B+Ot*W);return(Oe>0?pt<0:pt>0)?null:this.at(pt/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gt=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=xo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mf=new ct,Cs=new za,aa=new Zi,Sf=new z,la=new z,ca=new z,ua=new z,Ef=new z,Tf=new z,Af=new z,ha=new We,fa=new We,da=new We,ru=new _t,pa=new _t,wf=new z,ma=new z,Le=class extends Sn{constructor(e=new an,t=new Gt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){pa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(ru.fromBufferAttribute(o[c],t),a?pa.addScaledVector(ru,f):pa.addScaledVector(ru.sub(n),f))}n.add(pa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(aa.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(aa,Sf)===null||Cs.origin.distanceToSquared(Sf)>(e.far-e.near)**2))&&(Mf.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Mf),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,b=d.length;v<b;v++){let m=d[v],x=o[m.materialIndex],y=Math.max(m.start,p.start),C=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,P=C;w<P;w+=3){let _=a.getX(w),h=a.getX(w+1),g=a.getX(w+2);s=ga(this,x,e,n,c,u,f,_,h,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let m=v,x=b;m<x;m+=3){let y=a.getX(m),C=a.getX(m+1),w=a.getX(m+2);s=ga(this,o,e,n,c,u,f,y,C,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,b=d.length;v<b;v++){let m=d[v],x=o[m.materialIndex],y=Math.max(m.start,p.start),C=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let w=y,P=C;w<P;w+=3){let _=w,h=w+1,g=w+2;s=ga(this,x,e,n,c,u,f,_,h,g),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),b=Math.min(l.count,p.start+p.count);for(let m=v,x=b;m<x;m+=3){let y=m,C=m+1,w=m+2;s=ga(this,o,e,n,c,u,f,y,C,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Qm(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===rs,a),l===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ma);return c<t.near||c>t.far?null:{distance:c,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,la),i.getVertexAttribute("position",l,ca),i.getVertexAttribute("position",c,ua);let u=Qm(i,e,t,n,la,ca,ua,wf);if(u){let f=new z;to.getBarycoord(wf,la,ca,ua,f),s&&(i.getVertexAttribute("uv",a,ha),i.getVertexAttribute("uv",l,fa),i.getVertexAttribute("uv",c,da),u.uv=new We().addScaledVector(ha,f.x).addScaledVector(fa,f.y).addScaledVector(da,f.z)),r&&(i.getVertexAttribute("uv1",a,ha),i.getVertexAttribute("uv1",l,fa),i.getVertexAttribute("uv1",c,da),u.uv1=new We().addScaledVector(ha,f.x).addScaledVector(fa,f.y).addScaledVector(da,f.z)),o&&(i.getVertexAttribute("normal",a,Ef),i.getVertexAttribute("normal",l,Tf),i.getVertexAttribute("normal",c,Af),u.normal=new z().addScaledVector(Ef,f.x).addScaledVector(Tf,f.y).addScaledVector(Af,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new z,materialIndex:0};to.getNormal(la,ca,ua,d.normal),u.face=d,u.barycoord=f}return u}var so=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Pt,u=Pt,f,d){super(null,o,a,l,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ro=class extends ni{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new ct,Rf=new ct,xa=[],Cf=new _i,e0=new ct,Xr=new Le,$r=new Zi,Bi=class extends Le{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ro(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),Cf.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),$r.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union($r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),e.ray.intersectsSphere($r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),Rf.multiplyMatrices(n,nr),Xr.matrixWorld=Rf,Xr.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){let l=xa[o];l.instanceId=r,l.object=this,t.push(l)}xa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ro(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,ll,Ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Zi,t0=new We(.5,.5),va=new z,Ki=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],f=r[5],d=r[6],p=r[7],v=r[8],b=r[9],m=r[10],x=r[11],y=r[12],C=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-o,p-u,x-v,P-y).normalize(),s[1].setComponents(c+o,p+u,x+v,P+y).normalize(),s[2].setComponents(c+a,p+f,x+b,P+C).normalize(),s[3].setComponents(c-a,p-f,x-b,P-C).normalize(),n)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,p-d,x-m,P-w).normalize();else if(s[4].setComponents(c-l,p-d,x-m,P-w).normalize(),t===Wn)s[5].setComponents(c+l,p+d,x+m,P+w).normalize();else if(t===lr)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=t0.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(va.x=s.normal.x>0?e.max.x:e.min.x,va.y=s.normal.y>0?e.max.y:e.min.y,va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new ct,ka=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ki),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oo=class extends mn{constructor(e=[],t=ki,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends mn{constructor(e,t,n=si,s,r,o,a=Pt,l=Pt,c,u=xi,f=1){if(u!==xi&&u!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ao=class extends zi{constructor(e,t=si,n=ki,s,r,o=Pt,a=Pt,l,c=xi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lo=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Qi=class i extends an{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,s,o,2),v("x","z","y",1,-1,e,n,-t,s,o,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function v(b,m,x,y,C,w,P,_,h,g,S){let M=w/h,A=P/g,L=w/2,R=P/2,N=_/2,B=h+1,H=g+1,O=0,W=0,X=new z;for(let Q=0;Q<H;Q++){let fe=Q*A-R;for(let be=0;be<B;be++){let Pe=be*M-L;X[b]=Pe*y,X[m]=fe*C,X[x]=N,c.push(X.x,X.y,X.z),X[b]=0,X[m]=0,X[x]=_>0?1:-1,u.push(X.x,X.y,X.z),f.push(be/h),f.push(1-Q/g),O+=1}}for(let Q=0;Q<g;Q++)for(let fe=0;fe<h;fe++){let be=d+fe+B*Q,Pe=d+fe+B*(Q+1),J=d+(fe+1)+B*(Q+1),ve=d+(fe+1)+B*Q;l.push(be,Pe,ve),l.push(Pe,J,ve),W+=6}a.addGroup(p,W,S),p+=W,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var es=class i extends an{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new z,u=new We;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ii=class i extends an{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],p=[],v=0,b=[],m=n/2,x=0;y(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(p,2));function y(){let w=new z,P=new z,_=0,h=(t-e)/n;for(let g=0;g<=r;g++){let S=[],M=g/r,A=M*(t-e)+e;for(let L=0;L<=s;L++){let R=L/s,N=R*l+a,B=Math.sin(N),H=Math.cos(N);P.x=A*B,P.y=-M*n+m,P.z=A*H,f.push(P.x,P.y,P.z),w.set(B,h,H).normalize(),d.push(w.x,w.y,w.z),p.push(R,1-M),S.push(v++)}b.push(S)}for(let g=0;g<s;g++)for(let S=0;S<r;S++){let M=b[S][g],A=b[S+1][g],L=b[S+1][g+1],R=b[S][g+1];(e>0||S!==0)&&(u.push(M,A,R),_+=3),(t>0||S!==r-1)&&(u.push(A,L,R),_+=3)}c.addGroup(x,_,0),x+=_}function C(w){let P=v,_=new We,h=new z,g=0,S=w===!0?e:t,M=w===!0?1:-1;for(let L=1;L<=s;L++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),v++;let A=v;for(let L=0;L<=s;L++){let N=L/s*l+a,B=Math.cos(N),H=Math.sin(N);h.x=S*H,h.y=m*M,h.z=S*B,f.push(h.x,h.y,h.z),d.push(0,M,0),_.x=B*.5+.5,_.y=H*.5*M+.5,p.push(_.x,_.y),v++}for(let L=0;L<s;L++){let R=P+L,N=A+L;w===!0?u.push(N,N+1,R):u.push(N+1,N,R),g+=3}c.addGroup(x,g,w===!0?1:2),x+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dr=class i extends ii{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ha=class i extends an{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let C=new z,w=new z,P=new z;for(let _=0;_<t.length;_+=3)p(t[_+0],C),p(t[_+1],w),p(t[_+2],P),l(C,w,P,y)}function l(y,C,w,P){let _=P+1,h=[];for(let g=0;g<=_;g++){h[g]=[];let S=y.clone().lerp(w,g/_),M=C.clone().lerp(w,g/_),A=_-g;for(let L=0;L<=A;L++)L===0&&g===_?h[g][L]=S:h[g][L]=S.clone().lerp(M,L/A)}for(let g=0;g<_;g++)for(let S=0;S<2*(_-g)-1;S++){let M=Math.floor(S/2);S%2===0?(d(h[g][M+1]),d(h[g+1][M]),d(h[g][M])):(d(h[g][M+1]),d(h[g+1][M+1]),d(h[g+1][M]))}}function c(y){let C=new z;for(let w=0;w<r.length;w+=3)C.x=r[w+0],C.y=r[w+1],C.z=r[w+2],C.normalize().multiplyScalar(y),r[w+0]=C.x,r[w+1]=C.y,r[w+2]=C.z}function u(){let y=new z;for(let C=0;C<r.length;C+=3){y.x=r[C+0],y.y=r[C+1],y.z=r[C+2];let w=m(y)/2/Math.PI+.5,P=x(y)/Math.PI+.5;o.push(w,1-P)}v(),f()}function f(){for(let y=0;y<o.length;y+=6){let C=o[y+0],w=o[y+2],P=o[y+4],_=Math.max(C,w,P),h=Math.min(C,w,P);_>.9&&h<.1&&(C<.2&&(o[y+0]+=1),w<.2&&(o[y+2]+=1),P<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,C){let w=y*3;C.x=e[w+0],C.y=e[w+1],C.z=e[w+2]}function v(){let y=new z,C=new z,w=new z,P=new z,_=new We,h=new We,g=new We;for(let S=0,M=0;S<r.length;S+=9,M+=6){y.set(r[S+0],r[S+1],r[S+2]),C.set(r[S+3],r[S+4],r[S+5]),w.set(r[S+6],r[S+7],r[S+8]),_.set(o[M+0],o[M+1]),h.set(o[M+2],o[M+3]),g.set(o[M+4],o[M+5]),P.copy(y).add(C).add(w).divideScalar(3);let A=m(P);b(_,M+0,y,A),b(h,M+2,C,A),b(g,M+4,w,A)}}function b(y,C,w,P){P<0&&y.x===1&&(o[C]=y.x-1),w.x===0&&w.z===0&&(o[C]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var co=class i extends Ha{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yi=class i extends an{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,f=e/a,d=t/l,p=[],v=[],b=[],m=[];for(let x=0;x<u;x++){let y=x*d-o;for(let C=0;C<c;C++){let w=C*f-r;v.push(w,-y,0),b.push(0,0,1),m.push(C/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let C=y+c*x,w=y+c*(x+1),P=y+1+c*(x+1),_=y+1+c*x;p.push(C,w,_),p.push(w,P,_)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class i extends an{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/s,p=new z,v=new We;for(let b=0;b<=s;b++){for(let m=0;m<=n;m++){let x=r+m/n*o;p.x=f*Math.cos(x),p.y=f*Math.sin(x),l.push(p.x,p.y,p.z),c.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,u.push(v.x,v.y)}f+=d}for(let b=0;b<s;b++){let m=b*(n+1);for(let x=0;x<n;x++){let y=x+m,C=y,w=y+n+1,P=y+n+2,_=y+1;a.push(C,w,_),a.push(w,P,_)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xn=class i extends an{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new z,d=new z,p=[],v=[],b=[],m=[];for(let x=0;x<=n;x++){let y=[],C=x/n,w=o+C*a,P=e*Math.cos(w),_=Math.sqrt(e*e-P*P),h=0;x===0&&o===0?h=.5/t:x===n&&l===Math.PI&&(h=-.5/t);for(let g=0;g<=t;g++){let S=g/t,M=s+S*r;f.x=-_*Math.cos(M),f.y=P,f.z=_*Math.sin(M),v.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),m.push(S+h,1-C),y.push(c++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let C=u[x][y+1],w=u[x][y],P=u[x+1][y],_=u[x+1][y+1];(x!==0||o>0)&&p.push(C,w,_),(x!==n-1||l<Math.PI)&&p.push(w,P,_)}this.setIndex(p),this.setAttribute("position",new st(v,3)),this.setAttribute("normal",new st(b,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ls=class i extends an{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],d=new z,p=new z,v=new z;for(let b=0;b<=n;b++){let m=o+b/n*a;for(let x=0;x<=s;x++){let y=x/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),v.subVectors(p,d).normalize(),u.push(v.x,v.y,v.z),f.push(x/s),f.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let x=(s+1)*b+m-1,y=(s+1)*(b-1)+m-1,C=(s+1)*(b-1)+m,w=(s+1)*b+m;l.push(x,y,w),l.push(y,C,w)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(If(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(If(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Bs(i[t]);for(let s in n)e[s]=n[s]}return e}function If(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ku(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Md={clone:Bs,merge:ln},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends Fi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ne(16777215),this.specular=new Ne(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pr=class extends Fi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=xo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Va=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wa=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lu,endingEnd:lu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=e,a=2*t-n;break;case uu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cu:o=e,l=2*n-t;break;case uu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),b=v*v,m=b*v,x=-d*m+2*d*b-d*v,y=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*v+1,C=(-1-p)*m+(1.5+p)*b+.5*v,w=p*m-p*b;for(let P=0;P!==a;++P)r[P]=x*o[u+P]+y*o[c+P]+C*o[l+P]+w*o[f+P];return r}},Xa=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),f=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*u;return r}},$a=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ja=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(s-t),b=1-v;for(let m=0;m!==a;++m)r[m]=o[c+m]*b+o[l+m]*v;return r}let d=a*2,p=e-1;for(let v=0;v!==a;++v){let b=o[c+v],m=o[l+v],x=p*d+v*2,y=f[x],C=f[x+1],w=e*d+v*2,P=u[w],_=u[w+1],h=o0(n,t,y,P,s);r[v]=Sd(h,b,C,_,m)}return r}};function Sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function r0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function o0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Sd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=r0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_a(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return He("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_a(this.settings)&&(Lf(this.settings.inTangents,e),Lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_a(this.settings)&&(Df(this.settings.inTangents,e),Df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Lm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let v=0;v!==n;++v){let b=t[f+v];if(b!==t[d+v]||b!==t[p+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Lf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Df(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Na;var is=class extends In{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=jr;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ya.prototype.ValueTypeName="color";var Ja=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ja.prototype.ValueTypeName="number";var Za=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)bn.slerpFlat(r,0,o,c-a,o,c,l);return r}},uo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Za(this.times,this.values,this.getValueSize(),e)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends In{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=jr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ka.prototype.ValueTypeName="vector";var Qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Qa,el=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends Sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mr=class extends ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ou=new ct,Nf=new z,Uf=new z,tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Uf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Uf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ya=new z,ba=new bn,pi=new z,fo=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ya,ba,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,ba,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ya,ba,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ya,ba,pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ji=new z,Of=new We,Ff=new We,on=class extends fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ua*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Of,Ff),t.subVectors(Ff,Of)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var po=class extends fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends tl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gr=class extends ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var sr=-90,rr=1,xr=class extends Sn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(sr,rr,e,t);s.layers=this.layers,this.add(s);let r=new on(sr,rr,e,t);r.layers=this.layers,this.add(r);let o=new on(sr,rr,e,t);o.layers=this.layers,this.add(o);let a=new on(sr,rr,e,t);a.layers=this.layers,this.add(a);let l=new on(sr,rr,e,t);l.layers=this.layers,this.add(l);let c=new on(sr,rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},nl=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hu="\\[\\]\\.:\\/",a0=new RegExp("["+Hu+"]","g"),Gu="[^"+Hu+"]",l0="[^"+Hu.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Gu),u0=/(WCOD+)?/.source.replace("WCOD",l0),h0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),f0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),d0=new RegExp("^"+c0+u0+h0+f0+"$"),p0=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],fu=class{constructor(e,t,n){let s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a0,"")}static parseTrackName(e){let t=d0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(n)||Ma.includes(t.objectIndex)||Ma.includes(s)||Ma.includes(r)){ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=fu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var ju=class ju{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ju.prototype.isMatrix2=!0;var du=ju;function Vu(i,e,t,n){let s=m0(n);switch(t){case Lu:return i*e;case ll:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case ul:return i*e*2/s.components*s.byteLength;case Du:return i*e*3/s.components*s.byteLength;case oi:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case yo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case xl:case _l:case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:case Eo:case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ol:case Fl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case zl:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case To:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case En:case Ru:return{byteLength:1,components:1};case _r:case Cu:case ri:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case si:case rl:case Ln:return{byteLength:4,components:1};case Pu:case Iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function x0(i){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,f),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let f=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,f);else{d.sort(s);let p=0;for(let v=1;v<d.length;v++){let b=d[p],m=d[v];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++p,d[p]=m)}d.length=p+1;for(let v=0,b=d.length;v<b;v++){let m=d[v];i.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_0=`#ifdef USE_ALPHAHASH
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
#endif`,y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E0=`#ifdef USE_AOMAP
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
#endif`,T0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,w0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,L0=`#ifdef USE_BUMPMAP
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
#endif`,D0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,H0=`#define PI 3.141592653589793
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
} // validated`,G0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",j0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Y0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ng=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ig=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sg=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cg=`#ifdef USE_ANISOTROPY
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
#endif`,ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pg=`PhysicalMaterial material;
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
#endif`,mg=`uniform sampler2D dfgLUT;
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
}`,gg=`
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
#endif`,xg=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ag=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wg=`#if defined( USE_POINTS_UV )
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
#endif`,Rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Og=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n1=`float getShadowMask() {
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
}`,i1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,a1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y1=`uniform float backgroundBlurriness;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C1=`uniform float scale;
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#include <common>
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
}`,L1=`uniform vec3 diffuse;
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
}`,D1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,U1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,B1=`#define NORMAL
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
}`,z1=`#define PHONG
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
}`,k1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,V1=`#define TOON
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
}`,W1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,X1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,j1=`uniform vec3 color;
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
}`,Y1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:v0,alphahash_pars_fragment:_0,alphamap_fragment:y0,alphamap_pars_fragment:b0,alphatest_fragment:M0,alphatest_pars_fragment:S0,aomap_fragment:E0,aomap_pars_fragment:T0,batching_pars_vertex:A0,batching_vertex:w0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:L0,clipping_planes_fragment:D0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:U0,clipping_planes_vertex:O0,color_fragment:F0,color_pars_fragment:B0,color_pars_vertex:z0,color_vertex:k0,common:H0,defaultnormal_vertex:G0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:q0,emissivemap_pars_fragment:X0,colorspace_fragment:$0,colorspace_pars_fragment:j0,envmap_fragment:Y0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Z0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:cg,envmap_vertex:Q0,fog_vertex:eg,fog_pars_vertex:tg,fog_fragment:ng,fog_pars_fragment:ig,gradientmap_pars_fragment:sg,lightmap_pars_fragment:rg,lights_lambert_fragment:og,lights_lambert_pars_fragment:ag,lights_pars_begin:lg,lights_toon_fragment:ug,lights_toon_pars_fragment:hg,lights_phong_fragment:fg,lights_phong_pars_fragment:dg,lights_physical_fragment:pg,lights_physical_pars_fragment:mg,lights_fragment_begin:gg,lights_fragment_maps:xg,lights_fragment_end:vg,lightprobes_pars_fragment:_g,logdepthbuf_fragment:yg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:Mg,logdepthbuf_vertex:Sg,map_fragment:Eg,map_pars_fragment:Tg,map_particle_fragment:Ag,map_particle_pars_fragment:wg,metalnessmap_fragment:Rg,metalnessmap_pars_fragment:Cg,morphinstance_vertex:Pg,morphcolor_vertex:Ig,morphnormal_vertex:Lg,morphtarget_pars_vertex:Dg,morphtarget_vertex:Ng,normal_fragment_begin:Ug,normal_fragment_maps:Og,normal_pars_fragment:Fg,normal_pars_vertex:Bg,normal_vertex:zg,normalmap_pars_fragment:kg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Gg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Wg,opaque_fragment:qg,packing:Xg,premultiplied_alpha_fragment:$g,project_vertex:jg,dithering_fragment:Yg,dithering_pars_fragment:Jg,roughnessmap_fragment:Zg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:e1,shadowmap_vertex:t1,shadowmask_pars_fragment:n1,skinbase_vertex:i1,skinning_pars_vertex:s1,skinning_vertex:r1,skinnormal_vertex:o1,specularmap_fragment:a1,specularmap_pars_fragment:l1,tonemapping_fragment:c1,tonemapping_pars_fragment:u1,transmission_fragment:h1,transmission_pars_fragment:f1,uv_pars_fragment:d1,uv_pars_vertex:p1,uv_vertex:m1,worldpos_vertex:g1,background_vert:x1,background_frag:v1,backgroundCube_vert:_1,backgroundCube_frag:y1,cube_vert:b1,cube_frag:M1,depth_vert:S1,depth_frag:E1,distance_vert:T1,distance_frag:A1,equirect_vert:w1,equirect_frag:R1,linedashed_vert:C1,linedashed_frag:P1,meshbasic_vert:I1,meshbasic_frag:L1,meshlambert_vert:D1,meshlambert_frag:N1,meshmatcap_vert:U1,meshmatcap_frag:O1,meshnormal_vert:F1,meshnormal_frag:B1,meshphong_vert:z1,meshphong_frag:k1,meshphysical_vert:H1,meshphysical_frag:G1,meshtoon_vert:V1,meshtoon_frag:W1,points_vert:q1,points_frag:X1,shadow_vert:$1,shadow_frag:j1,sprite_vert:Y1,sprite_frag:J1},Po=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qi(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:Bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ns});r.uniforms.tEquirect.value=t;let o=new Le(s,r),a=t.minFilter;return t.minFilter===Os&&(t.minFilter=pn),new xr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ql=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Le(new Qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ki||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ad(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Xl(i,e,t){return new Po(i,{minFilter:Os,generateMipmaps:e,type:ri,colorSpace:Yr,depthBuffer:t})}function br(i,e,t){return new bi({name:i,uniforms:e,vertexShader:Ye.cube_vert,fragmentShader:t,side:vn,blending:Ns,depthTest:!1,depthWrite:!1})}function Td(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ad(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Z1=256,wd=256,K1=512,Zu=class{constructor(e){this._cubeMapGenerator=new ql(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Gl(6/r),16),Z1),a=Math.min(2*o,wd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xl(o,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Q1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ki||e.mapping===as?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Gl(s),wd),K1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Q1(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xe={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ti={basic:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:ln([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:ln([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:ln([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:ln([xe.points,xe.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:ln([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:ln([xe.common,xe.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:ln([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:ln([xe.sprite,xe.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:ln([xe.common,xe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:ln([xe.lights,xe.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};Ti.physical={uniforms:ln([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Vl={r:0,b:0,g:0},ex=new ct,$d=new Ge;$d.set(-1,0,0,0,1,0,0,0,1);function tx(i,e,t,n,s,r){let o=new Ne(0),a=s===!0?0:1,l,c,u=null,f=0,d=null,p=new WeakMap,v=null;function b(P){let _=P.isScene===!0?P.background:null;if(_&&_.isTexture){let h=_.mapping;(h===ki||h===as||h===vo||h===_o)&&P.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(P):_=e.get(_)}return _}function m(P){let _=P.background,h=p.get(P);h===void 0&&(h={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){h.texture.removeEventListener("dispose",h.onTextureDispose),h.texture=null,h.renderTarget.dispose(),h.renderTarget=null}},p.set(P,h));let g=P.backgroundBlurriness;if(h.texture!==_||h.version!==_.pmremVersion||h.blurriness!==g){let S=_.image;if(!(S&&(_.isCubeTexture===!0?S.length===6&&S.includes(void 0)===!1:S.height>0)))return null;v===null&&(v=new Zu(i)),h.renderTarget=v.fromTexture(_,g,h.renderTarget),h.texture!==_&&(h.texture!==null&&h.texture.removeEventListener("dispose",h.onTextureDispose),_.addEventListener("dispose",h.onTextureDispose),h.texture=_),h.version=_.pmremVersion,h.blurriness=g}return h.renderTarget.texture}function x(P){let _=!1,h=b(P);h===null?C(o,a):h&&h.isColor&&(C(h,1),_=!0);let g=i.xr.getEnvironmentBlendMode();g==="additive"?t.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(P,_){let h=b(_);h&&h.isCubeTexture?(c===void 0&&(c=new Le(new Qi(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Bs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(g,S,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=h,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(_.backgroundRotation)).transpose(),h.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=tt.getTransfer(h.colorSpace)!==ut,(u!==h||f!==h.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):h&&h.isTexture&&(l===void 0&&(l=new Le(new yi(2,2),new bi({name:"BackgroundMaterial",uniforms:Bs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=h,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=tt.getTransfer(h.colorSpace)!==ut,h.matrixAutoUpdate===!0&&h.updateMatrix(),l.material.uniforms.uvTransform.value.copy(h.matrix),(u!==h||f!==h.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=h,f=h.version,d=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function C(P,_){P.getRGB(Vl,ku(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,_,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(P,_=1){o.set(P),a=_,C(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(P){a=P,C(o,a)},render:x,addToRenderList:y,dispose:w}}function nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(A,L,R,N,B){let H=!1,O=f(A,N,R,L);r!==O&&(r=O,c(r.object)),H=p(A,N,R,B),H&&v(A,N,R,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,w(A,L,R,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function u(A){return i.deleteVertexArray(A)}function f(A,L,R,N){let B=N.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let O=A.isInstancedMesh===!0?A.id:0,W=H[O];W===void 0&&(W={},H[O]=W);let X=W[R.id];X===void 0&&(X={},W[R.id]=X);let Q=X[B];return Q===void 0&&(Q=d(l()),X[B]=Q),Q}function d(A){let L=[],R=[],N=[];for(let B=0;B<t;B++)L[B]=0,R[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:N,object:A,attributes:{},index:null}}function p(A,L,R,N){let B=r.attributes,H=L.attributes,O=0,W=R.getAttributes();for(let X in W)if(W[X].location>=0){let fe=B[X],be=H[X];if(be===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(be=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(be=A.instanceColor)),fe===void 0||fe.attribute!==be||be&&fe.data!==be.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function v(A,L,R,N){let B={},H=L.attributes,O=0,W=R.getAttributes();for(let X in W)if(W[X].location>=0){let fe=H[X];fe===void 0&&(X==="instanceMatrix"&&A.instanceMatrix&&(fe=A.instanceMatrix),X==="instanceColor"&&A.instanceColor&&(fe=A.instanceColor));let be={};be.attribute=fe,fe&&fe.data&&(be.data=fe.data),B[X]=be,O++}r.attributes=B,r.attributesNum=O,r.index=N}function b(){let A=r.newAttributes;for(let L=0,R=A.length;L<R;L++)A[L]=0}function m(A){x(A,0)}function x(A,L){let R=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;R[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),B[A]!==L&&(i.vertexAttribDivisor(A,L),B[A]=L)}function y(){let A=r.newAttributes,L=r.enabledAttributes;for(let R=0,N=L.length;R<N;R++)L[R]!==A[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function C(A,L,R,N,B,H,O){O===!0?i.vertexAttribIPointer(A,L,R,B,H):i.vertexAttribPointer(A,L,R,N,B,H)}function w(A,L,R,N){b();let B=N.attributes,H=R.getAttributes(),O=L.defaultAttributeValues;for(let W in H){let X=H[W];if(X.location>=0){let Q=B[W];if(Q===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let fe=Q.normalized,be=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;let J=Pe.buffer,ve=Pe.type,Ee=Pe.bytesPerElement,De=ve===i.INT||ve===i.UNSIGNED_INT||Q.gpuType===rl;if(Q.isInterleavedBufferAttribute){let _e=Q.data,Xe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ot=Q.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Oe=0;Oe<X.locationSize;Oe++)x(X.location+Oe,_e.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Oe=0;Oe<X.locationSize;Oe++)m(X.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,J);for(let Oe=0;Oe<X.locationSize;Oe++)C(X.location+Oe,be/X.locationSize,ve,fe,Xe*Ee,(Ot+be/X.locationSize*Oe)*Ee,De)}else{if(Q.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)x(X.location+_e,Q.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);i.bindBuffer(i.ARRAY_BUFFER,J);for(let _e=0;_e<X.locationSize;_e++)C(X.location+_e,be/X.locationSize,ve,fe,be*Ee,be/X.locationSize*_e*Ee,De)}}else if(O!==void 0){let fe=O[W];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(X.location,fe);break;case 3:i.vertexAttrib3fv(X.location,fe);break;case 4:i.vertexAttrib4fv(X.location,fe);break;default:i.vertexAttrib1fv(X.location,fe)}}}}y()}function P(){S();for(let A in n){let L=n[A];for(let R in L){let N=L[R];for(let B in N){let H=N[B];for(let O in H)u(H[O].object),delete H[O];delete N[B]}}delete n[A]}}function _(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let R in L){let N=L[R];for(let B in N){let H=N[B];for(let O in H)u(H[O].object),delete H[O];delete N[B]}}delete n[A.id]}function h(A){for(let L in n){let R=n[L];for(let N in R){let B=R[N];if(B[A.id]===void 0)continue;let H=B[A.id];for(let O in H)u(H[O].object),delete H[O];delete B[A.id]}}}function g(A){for(let L in n){let R=n[L],N=A.isInstancedMesh===!0?A.id:0,B=R[N];if(B!==void 0){for(let H in B){let O=B[H];for(let W in O)u(O[W].object),delete O[W];delete B[H]}delete R[N],Object.keys(R).length===0&&delete n[L]}}}function S(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:M,dispose:P,releaseStatesOfGeometry:_,releaseStatesOfObject:g,releaseStatesOfProgram:h,initAttributes:b,enableAttribute:m,disableUnusedAttributes:y}}function ix(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(h){return!(h!==oi&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){let g=h===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==En&&h!==Ln&&!g&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(He("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:w,maxSamples:P,samples:_}}function rx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new ti,a=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,b=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||v===null||v.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,C=y*4,w=x.clippingState||null;l.value=w,w=u(v,d,C,p);for(let P=0;P!==C;++P)w[P]=t[P];x.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,v){let b=f!==null?f.length:0,m=null;if(b!==0){if(m=l.value,v!==!0||m===null){let x=p+b*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let C=0,w=p;C!==b;++C,w+=4)o.copy(f[C]).applyMatrix4(y,a),o.normal.toArray(m,w),m[w+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Rd=256,ox=3,ax=20,jd=256,Yd=16,lx=3,cx=new z,ux=new Ne,$l=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(ux));let m=new xr(n,s,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=v,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rd,Gl(e))}_fromTexture(e,t){e.mapping===ki||e.mapping===as?this._setSize(e.image.length===0?Rd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-ox;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=fx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yd);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lx)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function hx(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function fx(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function dx(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===vo||p===_o)if(e.has(d)){let v=e.get(d).texture;return a(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let b=new Po(v.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),a(b.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,v=p===vo||p===_o,b=p===ki||p===as;if(v||b){let m=t.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new $l(i)),m=v?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return v&&y&&y.height>0||b&&y&&l(y)?(n===null&&(n=new $l(i)),m=v?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,p){return p===vo?d.mapping=ki:p===_o&&(d.mapping=as),d}function l(d){let p=0,v=6;for(let b=0;b<v;b++)d[b]!==void 0&&p++;return p===v}function c(d){let p=d.target;p.removeEventListener("dispose",c);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&gi("WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(v=>delete s[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let m in v.attributes)e.remove(v.attributes[m]);v.removeEventListener("dispose",a),delete s[v.id],o.unregister(v);let b=r.get(v);b&&(e.remove(b),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",a),s[b.id]=new WeakRef(b),o.register(b,b.id,b),t.memory.geometries++),b}function u(v){let b=v.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function f(v){let b=v.index,m=v.attributes.position,x=0;if(m===void 0)return;let y=b!==null?b.count:m.count-1,C=m.count>=65535?io:no,w=new C(Math.ceil(y/3)*6,1),P=w.array;if(b!==null){let h=b.array;x=b.version;for(let g=0,S=0;g<y;g+=3){let M=h[g+0],A=h[g+1],L=h[g+2];P[S++]=M,P[S++]=A,P[S++]=A,P[S++]=L,P[S++]=L,P[S++]=M}}else{x=m.version;for(let h=0,g=0;h<y;h+=3){let S=h+0,M=h+1,A=h+2;P[g++]=S,P[g++]=M,P[g++]=M,P[g++]=A,P[g++]=A,P[g++]=S}}w.version=x;let _=r.get(v);_&&e.remove(_),r.set(v,w)}function d(v){let b=r.get(v);if(b){let m=v.index;m!==null&&b.version<m.version&&f(v)}else f(v);return r.get(v)}function p(){for(let v in s){let b=s[v].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function xx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let b=0;for(let m=0;m<p;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ze("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){h.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],C=0;p===!0&&(C=1),v===!0&&(C=2),b===!0&&(C=3);let w=a.attributes.position.count*C,P=1;w>e.maxTextureSize&&(P=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let _=new Float32Array(w*P*4*f),h=new Kr(_,w,P,f);h.type=Ln,h.needsUpdate=!0;let g=C*4;for(let M=0;M<f;M++){let A=m[M],L=x[M],R=y[M],N=w*P*4*M;for(let B=0;B<A.count;B++){let H=B*g;p===!0&&(s.fromBufferAttribute(A,B),_[N+H+0]=s.x,_[N+H+1]=s.y,_[N+H+2]=s.z,_[N+H+3]=0),v===!0&&(s.fromBufferAttribute(L,B),_[N+H+4]=s.x,_[N+H+5]=s.y,_[N+H+6]=s.z,_[N+H+7]=0),b===!0&&(s.fromBufferAttribute(R,B),_[N+H+8]=s.x,_[N+H+9]=s.y,_[N+H+10]=s.z,_[N+H+11]=R.itemSize===4?s.w:1)}}d={count:f,texture:h,size:new We(w,P)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let b=0;b<c.length;b++)p+=c[b];let v=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function yx(i,e,t,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var bx={[_u]:"LINEAR_TONE_MAPPING",[yu]:"REINHARD_TONE_MAPPING",[bu]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,s,r){let o=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new an;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Le(u,f),p=new po(-1,1,1,-1,0,1),v=null,b=null,m=!1,x,y=null,C=[],w=!1,P=performance.now();this.setSize=function(_,h){o.setSize(_,h),a!==null&&a.setSize(_,h),l!==null&&l.setSize(_,h);for(let g=0;g<C.length;g++){let S=C[g];S.setSize&&S.setSize(_,h)}},this.setEffects=function(_){C=_,w=C.length>0&&C[0].isRenderPass===!0;let h=o.width,g=o.height;C.length>0&&a===null&&(a=new gn(h,g,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new gn(h,g,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&C.some(M=>M.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new zi(h,g),r===!0&&(c.format=Si,c.type=Fs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let M=0;M<C.length;M++){let A=C[M];A.setSize&&A.setSize(h,g),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(_,h){if(m||_.toneMapping===Mi&&C.length===0)return!1;if(y=h,h!==null){let g=h.width,S=h.height;(o.width!==g||o.height!==S)&&this.setSize(g,S)}return w===!1&&_.setRenderTarget(o),x=_.toneMapping,_.toneMapping=Mi,!0},this.hasRenderPass=function(){return w},this.end=function(_){_.toneMapping=x,m=!0;let h=performance.now(),g=(h-P)/1e3;P=h;let S=o,M=a;for(let A=0;A<C.length;A++){let L=C[A];L.enabled!==!1&&(L.render(_,M,S,g),L.needsSwap!==!1&&(S=M,M=M===a?l:a))}if(v!==_.outputColorSpace||b!==_.toneMapping){v=_.outputColorSpace,b=_.toneMapping,f.defines={},tt.getTransfer(v)===ut&&(f.defines.SRGB_TRANSFER="");let A=bx[b];A&&(f.defines[A]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=S.texture,_.setRenderTarget(y),_.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Jd=new mn,Zd=new zi(1,1),Kd=new ao(1),Qd=new Kr,ep=new Ba,tp=new oo,Cd=[],Pd=[],Id=new Float32Array(16),Ld=new Float32Array(9),Dd=new Float32Array(4);function Mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=Pd[e];t===void 0&&(t=new Int32Array(e),Pd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Dd.set(n),i.uniformMatrix2fv(this.addr,!1,Dd),Wt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Ld.set(n),i.uniformMatrix3fv(this.addr,!1,Ld),Wt(t,n)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Wt(t,n)}}function Px(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Jl(i){return i.version===0&&(i.compareFunction=Ou,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(Zd):r=Jd,t.setTexture2D(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ep,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(Kd):r=tp,t.setTextureCube(e||r,s)}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qd,s)}function Gx(i){switch(i){case 5126:return Sx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return wx;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Lx;case 35669:case 35673:return Dx;case 5125:return Nx;case 36294:return Ux;case 36295:return Ox;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Hx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=Mr(e,this.size,2);i.uniform2fv(this.addr,t)}function qx(i,e){let t=Mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Xx(i,e){let t=Mr(e,this.size,4);i.uniform4fv(this.addr,t)}function $x(i,e){let t=Mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jx(i,e){let t=Mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yx(i,e){let t=Mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jx(i,e){i.uniform1iv(this.addr,e)}function Zx(i,e){i.uniform2iv(this.addr,e)}function Kx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function ev(i,e){i.uniform1uiv(this.addr,e)}function tv(i,e){i.uniform2uiv(this.addr,e)}function nv(i,e){i.uniform3uiv(this.addr,e)}function iv(i,e){i.uniform4uiv(this.addr,e)}function sv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jl(Zd):o=Jd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function rv(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||ep,r[o])}function ov(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jl(Kd):o=tp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function av(i,e,t){let n=this.cache,s=e.length,r=Yl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qd,r[o])}function lv(i){switch(i){case 5126:return Vx;case 35664:return Wx;case 35665:return qx;case 35666:return Xx;case 35674:return $x;case 35675:return jx;case 35676:return Yx;case 5124:case 35670:return Jx;case 35667:case 35671:return Zx;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}var Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gx(t.type)}},Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function Nd(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nd(t,c===void 0?new Ku(a,i,e):new Qu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new eh(a),Nd(t,f)),t=f}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ud(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uv=37297,hv=0;function fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Od=new Ge;function dv(i){tt._getMatrix(Od,tt.workingColorSpace,i);let e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),a)}else return r}function pv(i,e){let t=dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mv={[_u]:"Linear",[yu]:"Reinhard",[bu]:"Cineon",[Mu]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[Su]:"Custom"};function gv(i,e){let t=mv[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new z;function xv(){tt.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Co).join(`
`)}function _v(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Co(i){return i!==""}function Bd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(bv,Mv)}function Mv(i,e){let t=Ye[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return th(t)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(i){return i.replace(Sv,Ev)}function Ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tv={[mo]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Av(i){return Tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wv={[as]:"ENVMAP_MODE_REFRACTION"};function Rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cv={[xo]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[od]:"ENVMAP_BLENDING_ADD"};function Pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[i.combine]||"ENVMAP_BLENDING_NONE"}function Iv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Av(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rv(t),f=Pv(t),d=vv(t),p=_v(r),v=s.createProgram(),b,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Co).join(`
`),m.length>0&&(m+=`
`)):(b=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Co).join(`
`),m=[Hd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Mi?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Co).join(`
`)),o=th(o),o=Bd(o,t),o=zd(o,t),a=th(a),a=Bd(a,t),a=zd(a,t),o=kd(o),a=kd(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+b+o,C=x+m+a,w=Ud(s,s.VERTEX_SHADER,y),P=Ud(s,s.FRAGMENT_SHADER,C);s.attachShader(v,w),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(M){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(w)||"",R=s.getShaderInfoLog(P)||"",N=A.trim(),B=L.trim(),H=R.trim(),O=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,P);else{let X=Fd(s,w,"vertex"),Q=Fd(s,P,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+X+`
`+Q)}else N!==""?He("WebGLProgram: Program Info Log:",N):(B===""||H==="")&&(W=!1);W&&(M.diagnostics={runnable:O,programLog:N,vertexShader:{log:B,prefix:b},fragmentShader:{log:H,prefix:m}})}s.deleteShader(w),s.deleteShader(P),h=new yr(s,v),g=yv(s,v)}let h;this.getUniforms=function(){return h===void 0&&_(this),h};let g;this.getAttributes=function(){return g===void 0&&_(this),g};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(v,uv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hv++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=P,this}var Lv=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}};function Dv(i){return i===ls||i===Eo||i===To}function Nv(i,e,t,n,s,r){let o=new Qr,a=new nh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(h){return l.add(h),h===0?"uv":`uv${h}`}function v(h,g,S,M,A,L){let R=M.fog,N=A.geometry,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?M.environment:null,H=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,O=e.get(h.envMap||B,H),W=d[h.type],X=n.precision;h.precision!==null&&(X=n.getMaxPrecision(h.precision),X!==h.precision&&He("WebGLProgram.getParameters:",h.precision,"not supported, using",X,"instead."));let Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,fe=Q!==void 0?Q.length:0,be=0;N.morphAttributes.position!==void 0&&(be=1),N.morphAttributes.normal!==void 0&&(be=2),N.morphAttributes.color!==void 0&&(be=3);let Pe,J,ve,Ee;if(W){let me=Ti[W];Pe=me.vertexShader,J=me.fragmentShader}else{Pe=h.vertexShader,J=h.fragmentShader;let me=a.getVertexShaderStage(h),je=a.getFragmentShaderStage(h);a.update(h,me,je),ve=me.id,Ee=je.id}let De=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Xe=A.isInstancedMesh===!0,Ot=A.isBatchedMesh===!0,Oe=!!h.map,pt=!!h.matcap,At=!!O,Qe=At&&O.isPMREMTexture===!0,Yt=!!h.aoMap,Dt=!!h.lightMap,zn=!!h.bumpMap&&h.wireframe===!1,wt=!!h.normalMap,jn=!!h.displacementMap,Jt=!!h.emissiveMap,Rn=!!h.metalnessMap,kn=!!h.roughnessMap,Hn=h.anisotropy>0,F=h.clearcoat>0,Gn=h.diffuseRoughness>0,Rt=h.dispersion>0,Ct=h.retroreflectivity>0,le=h.iridescence>0,kt=h.sheen>0,Fe=h.transmission>0,Ve=Hn&&!!h.anisotropyMap,I=F&&!!h.clearcoatMap,E=F&&!!h.clearcoatNormalMap,G=F&&!!h.clearcoatRoughnessMap,te=Gn&&!!h.diffuseRoughnessMap,ee=le&&!!h.iridescenceMap,oe=le&&!!h.iridescenceThicknessMap,ce=kt&&!!h.sheenColorMap,Z=kt&&!!h.sheenRoughnessMap,K=!!h.specularMap,ae=!!h.specularColorMap,Se=!!h.specularIntensityMap,D=Fe&&!!h.transmissionMap,j=Fe&&!!h.thicknessMap,ne=!!h.gradientMap,re=!!h.alphaMap,de=h.alphaTest>0,pe=!!h.alphaHash,Be=!!h.extensions,ie=Mi;h.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ie=i.toneMapping);let $e=Qe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Re={shaderID:W,shaderType:h.type,shaderName:h.name,vertexShader:Pe,fragmentShader:J,defines:h.defines,customVertexShaderID:ve,customFragmentShaderID:Ee,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:X,batching:Ot,batchingColor:Ot&&A._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&A.instanceColor!==null,instancingMorph:Xe&&A.morphTexture!==null,outputColorSpace:De===null?i.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Oe,matcap:pt,envMap:At,envMapMode:At&&O.mapping,envMapPMREM:Qe,envMapMaxLod:Qe?$e.length-1:null,envMapSize:Qe?$e[0].width:null,aoMap:Yt,lightMap:Dt,bumpMap:zn,normalMap:wt,displacementMap:jn,emissiveMap:Jt,normalMapObjectSpace:wt&&h.normalMapType===cd,normalMapTangentSpace:wt&&h.normalMapType===Ao,packedNormalMap:wt&&h.normalMapType===Ao&&Dv(h.normalMap.format),metalnessMap:Rn,roughnessMap:kn,anisotropy:Hn,anisotropyMap:Ve,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:Gn,diffuseRoughnessMap:te,dispersion:Rt,retroreflection:Ct,iridescence:le,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:kt,sheenColorMap:ce,sheenRoughnessMap:Z,specularMap:K,specularColorMap:ae,specularIntensityMap:Se,transmission:Fe,transmissionMap:D,thicknessMap:j,gradientMap:ne,opaque:h.transparent===!1&&h.blending===os&&h.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:pe,combine:h.combine,mapUv:Oe&&p(h.map.channel),aoMapUv:Yt&&p(h.aoMap.channel),lightMapUv:Dt&&p(h.lightMap.channel),bumpMapUv:zn&&p(h.bumpMap.channel),normalMapUv:wt&&p(h.normalMap.channel),displacementMapUv:jn&&p(h.displacementMap.channel),emissiveMapUv:Jt&&p(h.emissiveMap.channel),metalnessMapUv:Rn&&p(h.metalnessMap.channel),roughnessMapUv:kn&&p(h.roughnessMap.channel),anisotropyMapUv:Ve&&p(h.anisotropyMap.channel),clearcoatMapUv:I&&p(h.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(h.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&p(h.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&p(h.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&p(h.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(h.sheenRoughnessMap.channel),specularMapUv:K&&p(h.specularMap.channel),specularColorMapUv:ae&&p(h.specularColorMap.channel),specularIntensityMapUv:Se&&p(h.specularIntensityMap.channel),transmissionMapUv:D&&p(h.transmissionMap.channel),thicknessMapUv:j&&p(h.thicknessMap.channel),alphaMapUv:re&&p(h.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(wt||Hn),vertexNormals:!!N.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(Oe||re),fog:!!R,useFog:h.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||N.attributes.normal===void 0&&wt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:be,numSunLights:g.sun.length,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numSunLightShadows:g.sunShadowMap.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(me=>me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:h.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Oe&&h.map.isVideoTexture===!0&&tt.getTransfer(h.map.colorSpace)===ut,decodeVideoTextureEmissive:Jt&&h.emissiveMap.isVideoTexture===!0&&tt.getTransfer(h.emissiveMap.colorSpace)===ut,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===_n,flipSided:h.side===vn,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Be&&h.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&h.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function b(h){let g=[];if(h.shaderID?g.push(h.shaderID):(g.push(h.customVertexShaderID),g.push(h.customFragmentShaderID)),h.defines!==void 0)for(let S in h.defines)g.push(S),g.push(h.defines[S]);return h.isRawShaderMaterial===!1&&(m(g,h),x(g,h)),g.push(h.customProgramCacheKey),g.join()}function m(h,g){h.push(g.precision),h.push(g.outputColorSpace),h.push(g.envMapMode),h.push(g.envMapPMREM),h.push(g.envMapMaxLod),h.push(g.envMapSize),h.push(g.mapUv),h.push(g.alphaMapUv),h.push(g.lightMapUv),h.push(g.aoMapUv),h.push(g.bumpMapUv),h.push(g.normalMapUv),h.push(g.displacementMapUv),h.push(g.emissiveMapUv),h.push(g.metalnessMapUv),h.push(g.roughnessMapUv),h.push(g.anisotropyMapUv),h.push(g.clearcoatMapUv),h.push(g.clearcoatNormalMapUv),h.push(g.clearcoatRoughnessMapUv),h.push(g.diffuseRoughnessMapUv),h.push(g.iridescenceMapUv),h.push(g.iridescenceThicknessMapUv),h.push(g.sheenColorMapUv),h.push(g.sheenRoughnessMapUv),h.push(g.specularMapUv),h.push(g.specularColorMapUv),h.push(g.specularIntensityMapUv),h.push(g.transmissionMapUv),h.push(g.thicknessMapUv),h.push(g.combine),h.push(g.fogExp2),h.push(g.sizeAttenuation),h.push(g.morphTargetsCount),h.push(g.numSunLights),h.push(g.numDirLights),h.push(g.numPointLights),h.push(g.numSpotLights),h.push(g.numSpotLightMaps),h.push(g.numHemiLights),h.push(g.numRectAreaLights),h.push(g.numSunLightShadows),h.push(g.numDirLightShadows),h.push(g.numPointLightShadows),h.push(g.numSpotLightShadows),h.push(g.numSpotLightShadowsWithMaps),h.push(g.numLightProbeGrids),h.push(g.shadowMapType),h.push(g.toneMapping),h.push(g.numClippingPlanes),h.push(g.numClipIntersection),h.push(g.depthPacking)}function x(h,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function y(h){let g=d[h.type],S;if(g){let M=Ti[g];S=Md.clone(M.uniforms)}else S=h.uniforms;return S}function C(h,g){let S=u.get(g);return S!==void 0?++S.usedTimes:(S=new Iv(i,g,h,s),c.push(S),u.set(g,S)),S}function w(h){if(--h.usedTimes===0){let g=c.indexOf(h);c[g]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}}function P(h){a.remove(h)}function _(){a.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:y,acquireProgram:C,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:_}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ov(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,v,b,m,x){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:p,material:v,materialVariant:o(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:x},i[e]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=v,y.materialVariant=o(d),y.groupOrder=b,y.renderOrder=d.renderOrder,y.z=m,y.group=x),e++,y}function l(d,p,v,b,m,x,y){y.reversedDepth===!0&&(m=-m);let C=a(d,p,v,b,m,x);v.transmission>0?n.push(C):v.transparent===!0?s.push(C):t.push(C)}function c(d,p,v,b,m,x){let y=a(d,p,v,b,m,x);v.transmission>0?n.unshift(y):v.transparent===!0?s.unshift(y):t.unshift(y)}function u(d,p){t.length>1&&t.sort(d||Ov),n.length>1&&n.sort(p||Gd),s.length>1&&s.sort(p||Gd)}function f(){for(let d=e,p=i.length;d<p;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function Fv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Vd,i.set(n,[o])):s>=r.length?(o=new Vd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new Ne};break;case"SpotLight":t={position:new z,direction:new z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Hv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Gv(i){let e=new Bv,t=zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ct,o=new ct;function a(c){let u=0,f=0,d=0,p=0,v=0,b=0,m=0,x=0,y=0,C=0,w=0,P=0,_=0,h=0,g=0,S=0;c.sort(Hv);for(let A=0,L=c.length;A<L;A++){let R=c[A],N=R.color,B=R.intensity,H=R.distance,O=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ls?O=R.shadow.map.texture:O=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=N.r*B,f+=N.g*B,d+=N.b*B;else if(R.isSunLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Q=t.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=Q,n.sunShadowMap[v]=O;let fe=X.getViewportCount();for(let be=0;be<fe;be++)n.sunShadowMatrix[b+be]=X.getMatrix(be),n.sunShadowCascade[b+be]=X._cascadeData[be];b+=fe,v++}n.sun[p]=W,p++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let X=R.shadow,Q=t.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=R.shadow.matrix,P++}n.directional[m]=W,m++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(N).multiplyScalar(B),W.distance=H,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[y]=W;let X=R.shadow;if(R.map&&(n.spotLightMap[g]=R.map,g++,X.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[y]=X.matrix,R.castShadow){let Q=t.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,n.spotShadow[y]=Q,n.spotShadowMap[y]=O,h++}y++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(N).multiplyScalar(B),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[C]=W,C++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let X=R.shadow,Q=t.get(R);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,n.pointShadow[x]=Q,n.pointShadowMap[x]=O,n.pointShadowMatrix[x]=R.shadow.matrix,_++}n.point[x]=W,x++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(B),W.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[w]=W,w++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let M=n.hash;(M.sunLength!==p||M.directionalLength!==m||M.pointLength!==x||M.spotLength!==y||M.rectAreaLength!==C||M.hemiLength!==w||M.numSunShadows!==v||M.numDirectionalShadows!==P||M.numPointShadows!==_||M.numSpotShadows!==h||M.numSpotMaps!==g)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=C,n.point.length=x,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=h,n.spotShadowMap.length=h,n.spotLightMatrix.length=h+g-S,n.spotLightMap.length=g,n.numSpotLightShadowsWithMaps=S,M.sunLength=p,M.directionalLength=m,M.pointLength=x,M.spotLength=y,M.rectAreaLength=C,M.hemiLength=w,M.numSunShadows=v,M.numDirectionalShadows=P,M.numPointShadows=_,M.numSpotShadows=h,M.numSpotMaps=g,n.version=kv++)}function l(c,u){let f=0,d=0,p=0,v=0,b=0,m=0,x=u.matrixWorldInverse;for(let y=0,C=c.length;y<C;y++){let w=c[y];if(w.isSunLight){let P=n.sun[f];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),f++}else if(w.isDirectionalLight){let P=n.directional[d];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),d++}else if(w.isSpotLight){let P=n.spot[v];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),v++}else if(w.isRectAreaLight){let P=n.rectArea[b];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),o.identity(),r.copy(w.matrixWorld),r.premultiply(x),o.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),b++}else if(w.isPointLight){let P=n.point[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){let P=n.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function Wd(i){let e=new Gv(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Vv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wd(i),e.set(s,[a])):r>=o.length?(a=new Wd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qv=`uniform sampler2D shadow_pass;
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
}`,Xv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],$v=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],qd=new ct,Ro=new z,Ju=new z;function jv(i,e,t){let n=new Ki,s=new We,r=new We,o=new _t,a=new Va,l=new Wa,c={},u=t.maxTextureSize,f={[rs]:vn,[vn]:rs,[_n]:_n},d=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Wv,fragmentShader:qv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new an;v.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Le(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let x=this.type;this.render=function(_,h,g){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===kf&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let S=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ns),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=x!==this.type;R&&h.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(B=>B.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,B=_.length;N<B;N++){let H=_[N],O=H.shadow;if(O===void 0){He("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||R===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===vr){if(H.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(s.x,s.y,{format:ls,type:ri,minFilter:pn,magFilter:pn,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new zi(s.x,s.y,Ln),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=xi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else H.isPointLight?(O.map=new Po(s.x),O.map.depthTexture=new ao(s.x,si)):(O.map=new gn(s.x,s.y),O.map.depthTexture=new zi(s.x,s.y,si)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=xi,this.type===mo?(O.map.depthTexture.compareFunction=X?Uu:Nu,O.map.depthTexture.minFilter=pn,O.map.depthTexture.magFilter=pn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let Q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,g);let fe=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:g.layers;for(let be=0;be<Q;be++){let Pe=O.getCamera(be);if(H.isPointLight){let J=O.camera,ve=O.matrix,Ee=H.distance||J.far;Ee!==J.far&&(J.far=Ee,J.updateProjectionMatrix()),Ro.setFromMatrixPosition(H.matrixWorld),J.position.copy(Ro),Ju.copy(J.position),Ju.add(Xv[be]),J.up.copy($v[be]),J.lookAt(Ju),J.updateMatrixWorld(),ve.makeTranslation(-Ro.x,-Ro.y,-Ro.z),qd.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),O._frustum.setFromProjectionMatrix(qd,J.coordinateSystem,J.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,be),i.clear();else{be===0&&(i.setRenderTarget(O.map),i.clear());let J=O.getViewport(be);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),L.viewport(o)}n=O.getFrustum(be),w(h,g,Pe,H,fe,this.type)}O.isPointLightShadow!==!0&&this.type===vr&&y(O,g),O.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,A)};function y(_,h){let g=e.update(b);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new gn(s.x,s.y,{format:ls,type:ri}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(h,null,g,d,b,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(h,null,g,p,b,null)}function C(_,h,g,S){let M=null,A=g.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(A!==void 0)M=A;else if(M=g.isPointLight===!0?l:a,i.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){let L=M.uuid,R=h.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[R];B===void 0&&(B=M.clone(),N[R]=B,h.addEventListener("dispose",P)),M=B}if(M.visible=h.visible,M.wireframe=h.wireframe,S===vr?M.side=h.shadowSide!==null?h.shadowSide:h.side:M.side=h.shadowSide!==null?h.shadowSide:f[h.side],M.alphaMap=h.alphaMap,M.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,M.map=h.map,M.clipShadows=h.clipShadows,M.clippingPlanes=h.clippingPlanes,M.clipIntersection=h.clipIntersection,M.displacementMap=h.displacementMap,M.displacementScale=h.displacementScale,M.displacementBias=h.displacementBias,M.wireframeLinewidth=h.wireframeLinewidth,M.linewidth=h.linewidth,g.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=i.properties.get(M);L.light=g}return M}function w(_,h,g,S,M,A){if(_.visible===!1)return;if(_.layers.test(M)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&A===vr)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(g.matrixWorldInverse,_.matrixWorld);let N=e.update(_),B=_.material;if(Array.isArray(B)){let H=N.groups;for(let O=0,W=H.length;O<W;O++){let X=H[O],Q=B[X.materialIndex];if(Q&&Q.visible){let fe=C(_,Q,S,A);_.onBeforeShadow(i,_,h,g,N,fe,X),i.renderBufferDirect(g,null,N,fe,_,X),_.onAfterShadow(i,_,h,g,N,fe,X)}}}else if(B.visible){let H=C(_,B,S,A);_.onBeforeShadow(i,_,h,g,N,H,null),i.renderBufferDirect(g,null,N,H,_,null),_.onAfterShadow(i,_,h,g,N,H,null)}}let R=_.children;for(let N=0,B=R.length;N<B;N++)w(R[N],h,g,S,M,A)}function P(_){_.target.removeEventListener("dispose",P);for(let g in c){let S=c[g],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}function Yv(i,e){function t(){let D=!1,j=new _t,ne=null,re=new _t(0,0,0,0);return{setMask:function(de){ne!==de&&!D&&(i.colorMask(de,de,de,de),ne=de)},setLocked:function(de){D=de},setClear:function(de,pe,Be,ie,$e){$e===!0&&(de*=ie,pe*=ie,Be*=ie),j.set(de,pe,Be,ie),re.equals(j)===!1&&(i.clearColor(de,pe,Be,ie),re.copy(j))},reset:function(){D=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,ne=null,re=null,de=null;return{setReversed:function(pe){if(j!==pe){let Be=e.get("EXT_clip_control");pe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),j=pe;let ie=de;de=null,this.setClear(ie)}},getReversed:function(){return j},setTest:function(pe){pe?_e(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(pe){ne!==pe&&!D&&(i.depthMask(pe),ne=pe)},setFunc:function(pe){if(j&&(pe=yd[pe]),re!==pe){switch(pe){case Ta:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=pe}},setLocked:function(pe){D=pe},setClear:function(pe){de!==pe&&(de=pe,j&&(pe=1-pe),i.clearDepth(pe))},reset:function(){D=!1,ne=null,re=null,de=null,j=!1}}}function s(){let D=!1,j=null,ne=null,re=null,de=null,pe=null,Be=null,ie=null,$e=null;return{setTest:function(Re){D||(Re?_e(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(Re){j!==Re&&!D&&(i.stencilMask(Re),j=Re)},setFunc:function(Re,me,je){(ne!==Re||re!==me||de!==je)&&(i.stencilFunc(Re,me,je),ne=Re,re=me,de=je)},setOp:function(Re,me,je){(pe!==Re||Be!==me||ie!==je)&&(i.stencilOp(Re,me,je),pe=Re,Be=me,ie=je)},setLocked:function(Re){D=Re},setClear:function(Re){$e!==Re&&(i.clearStencil(Re),$e=Re)},reset:function(){D=!1,j=null,ne=null,re=null,de=null,pe=null,Be=null,ie=null,$e=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,u={},f={},d={},p=new WeakMap,v=[],b=null,m=!1,x=null,y=null,C=null,w=null,P=null,_=null,h=null,g=new Ne(0,0,0),S=0,M=!1,A=null,L=null,R=null,N=null,B=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=W>=2);let Q=null,fe={},be=i.getParameter(i.SCISSOR_BOX),Pe=i.getParameter(i.VIEWPORT),J=new _t().fromArray(be),ve=new _t().fromArray(Pe);function Ee(D,j,ne,re){let de=new Uint8Array(4),pe=i.createTexture();i.bindTexture(D,pe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<ne;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(j+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return pe}let De={};De[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(i.DEPTH_TEST),o.setFunc(ar),wt(!1),jn(pu),_e(i.CULL_FACE),Dt(Ns);function _e(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function Xe(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function Ot(D,j){return D===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===j&&d[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),d[i.DRAW_FRAMEBUFFER]=j,d[i.READ_FRAMEBUFFER]=j,!0):d[D]===j?!1:(i.bindFramebuffer(D,j),d[D]=j,!0)}function Oe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),d[D]||null}function pt(D,j){let ne=v,re=!1;if(D){ne=p.get(j),ne===void 0&&(ne=[],p.set(j,ne));let de=D.textures;if(ne.length!==de.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Be=de.length;pe<Be;pe++)ne[pe]=i.COLOR_ATTACHMENT0+pe;ne.length=de.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function At(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let Qe={[Us]:i.FUNC_ADD,[Gf]:i.FUNC_SUBTRACT,[Vf]:i.FUNC_REVERSE_SUBTRACT};Qe[Wf]=i.MIN,Qe[qf]=i.MAX;let Yt={[Xf]:i.ZERO,[$f]:i.ONE,[jf]:i.SRC_COLOR,[xu]:i.SRC_ALPHA,[ed]:i.SRC_ALPHA_SATURATE,[Kf]:i.DST_COLOR,[Jf]:i.DST_ALPHA,[Yf]:i.ONE_MINUS_SRC_COLOR,[vu]:i.ONE_MINUS_SRC_ALPHA,[Qf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Dt(D,j,ne,re,de,pe,Be,ie,$e,Re){if(D===Ns){m===!0&&(Xe(i.BLEND),m=!1);return}if(m===!1&&(_e(i.BLEND),m=!0),D!==Hf){if(D!==x||Re!==M){if((y!==Us||P!==Us)&&(i.blendEquation(i.FUNC_ADD),y=Us,P=Us),Re)switch(D){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",D);break}else switch(D){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",D);break}C=null,w=null,_=null,h=null,g.set(0,0,0),S=0,x=D,M=Re}return}de=de||j,pe=pe||ne,Be=Be||re,(j!==y||de!==P)&&(i.blendEquationSeparate(Qe[j],Qe[de]),y=j,P=de),(ne!==C||re!==w||pe!==_||Be!==h)&&(i.blendFuncSeparate(Yt[ne],Yt[re],Yt[pe],Yt[Be]),C=ne,w=re,_=pe,h=Be),(ie.equals(g)===!1||$e!==S)&&(i.blendColor(ie.r,ie.g,ie.b,$e),g.copy(ie),S=$e),x=D,M=!1}function zn(D,j){D.side===_n?Xe(i.CULL_FACE):_e(i.CULL_FACE);let ne=D.side===vn;j&&(ne=!ne),wt(ne),D.blending===os&&D.transparent===!1?Dt(Ns):Dt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let re=D.stencilWrite;a.setTest(re),re&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(D){A!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),A=D)}function jn(D){D!==Bf?(_e(i.CULL_FACE),D!==L&&(D===pu?i.cullFace(i.BACK):D===zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),L=D}function Jt(D){D!==R&&(O&&i.lineWidth(D),R=D)}function Rn(D,j,ne){D?(_e(i.POLYGON_OFFSET_FILL),(N!==j||B!==ne)&&(N=j,B=ne,o.getReversed()&&(j=-j,ne=-ne),i.polygonOffset(j,ne))):Xe(i.POLYGON_OFFSET_FILL)}function kn(D){D?_e(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Hn(D){D===void 0&&(D=i.TEXTURE0+H-1),Q!==D&&(i.activeTexture(D),Q=D)}function F(D,j,ne){ne===void 0&&(Q===null?ne=i.TEXTURE0+H-1:ne=Q);let re=fe[ne];re===void 0&&(re={type:void 0,texture:void 0},fe[ne]=re),(re.type!==D||re.texture!==j)&&(Q!==ne&&(i.activeTexture(ne),Q=ne),i.bindTexture(D,j||De[D]),re.type=D,re.texture=j)}function Gn(){let D=fe[Q];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Rt(){try{i.compressedTexImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function le(){try{i.texSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function kt(){try{i.texSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function I(){try{i.texStorage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function E(){try{i.texStorage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function G(){try{i.texImage2D(...arguments)}catch(D){ze("WebGLState:",D)}}function te(){try{i.texImage3D(...arguments)}catch(D){ze("WebGLState:",D)}}function ee(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function oe(D,j){f[D]!==j&&(i.pixelStorei(D,j),f[D]=j)}function ce(D){J.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),J.copy(D))}function Z(D){ve.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ve.copy(D))}function K(D,j){let ne=c.get(j);ne===void 0&&(ne=new WeakMap,c.set(j,ne));let re=ne.get(D);re===void 0&&(re=i.getUniformBlockIndex(j,D.name),i.uniformBlockBinding(j,re,re),ne.set(D,re))}function ae(D,j,ne){let de=c.get(j).get(D);l[de]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ne),l[de]=ne)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,fe={},d={},l={},p=new WeakMap,v=[],b=null,m=!1,x=null,y=null,C=null,w=null,P=null,_=null,h=null,g=new Ne(0,0,0),S=0,M=!1,A=null,L=null,R=null,N=null,B=null,J.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:_e,disable:Xe,bindFramebuffer:Ot,getBoundFramebuffer:Oe,drawBuffers:pt,useProgram:At,setBlending:Dt,setMaterial:zn,setFlipSided:wt,setCullFace:jn,setLineWidth:Jt,setPolygonOffset:Rn,setScissorTest:kn,activeTexture:Hn,bindTexture:F,unbindTexture:Gn,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:G,texImage3D:te,pixelStorei:oe,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:ae,texStorage2D:I,texStorage3D:E,texSubImage2D:le,texSubImage3D:kt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ve,scissor:ce,viewport:Z,reset:Se}}function Jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,f=new Set,d,p=new WeakMap,v=new Set,b=new FinalizationRegistry(I=>v.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,E){return m?new OffscreenCanvas(I,E):Zr("canvas")}function y(I,E,G){let te=1,ee=Ve(I);if((ee.width>G||ee.height>G)&&(te=G/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let oe=Math.floor(te*ee.width),ce=Math.floor(te*ee.height);d===void 0&&(d=x(oe,ce));let Z=E?x(oe,ce):d;return Z.width=oe,Z.height=ce,Z.getContext("2d").drawImage(I,0,0,oe,ce),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+ce+")."),Z}else return"data"in I&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),I;return I}function C(I){return I.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function P(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,G,te,ee,oe=!1){if(I!==null){if(i[I]!==void 0)return i[I];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8),G===i.UNSIGNED_SHORT&&ce&&(Z=ce.R16_EXT),G===i.SHORT&&ce&&(Z=ce.R16_SNORM_EXT)),E===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),E===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8),G===i.UNSIGNED_SHORT&&ce&&(Z=ce.RG16_EXT),G===i.SHORT&&ce&&(Z=ce.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(G===i.UNSIGNED_SHORT&&ce&&(Z=ce.RGB16_EXT),G===i.SHORT&&ce&&(Z=ce.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let K=oe?Jr:tt.getTransfer(ee);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=K===ut?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&ce&&(Z=ce.RGBA16_EXT),G===i.SHORT&&ce&&(Z=ce.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function h(I,E){let G;return I?E===null||E===si||E===Fs?G=i.DEPTH24_STENCIL8:E===Ln?G=i.DEPTH32F_STENCIL8:E===_r&&(G=i.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===si||E===Fs?G=i.DEPTH_COMPONENT24:E===Ln?G=i.DEPTH_COMPONENT32F:E===_r&&(G=i.DEPTH_COMPONENT16),G}function g(I,E){return C(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pt&&I.minFilter!==pn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=new WeakRef(I);n.get(I).__ref=E,v.add(E),b.register(I,E,E)}function M(I){let E=n.get(I).__ref;E!==void 0&&(v.delete(E),b.unregister(E))}function A(I){R(I.target)}function L(I){N(I.target)}function R(I){I.removeEventListener("dispose",A),M(I),H(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&f.delete(I)}function N(I){I.removeEventListener("dispose",L),M(I),W(I)}function B(){for(let I of v){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):R(E))}v.clear(),f.clear()}function H(I){let E=n.get(I);if(E.__webglInit===void 0)return;let G=I.source,te=p.get(G);if(te){let ee=te[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(I),Object.keys(te).length===0&&p.delete(G)}n.remove(I)}function O(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let G=I.source,te=p.get(G);delete te[E.__cacheKey],o.memory.textures--}function W(I){let E=n.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=I.depthTexture;if(G&&G.renderTarget===I&&R(G),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let oe=0;oe<E.__webglFramebuffer[ee].length;oe++)i.deleteFramebuffer(E.__webglFramebuffer[ee][oe]);else i.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)i.deleteFramebuffer(E.__webglFramebuffer[ee]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let te=I.textures;for(let ee=0,oe=te.length;ee<oe;ee++){let ce=n.get(te[ee]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),o.memory.textures--),n.remove(te[ee])}n.remove(I)}let X=0;function Q(){X=0}function fe(){return X}function be(I){X=I}function Pe(){let I=X;return I>=s.maxTextures&&He("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,I}function J(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ve(I,E){let G=n.get(I);if(I.isVideoTexture&&kt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&G.__version!==I.version){let te=I.image;if(te===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{Dt(G,I,E);return}}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+E)}function Ee(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Dt(G,I,E);return}else I.isExternalTexture&&(G.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+E)}function De(I,E){let G=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&G.__version!==I.version){Dt(G,I,E);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+E)}function _e(I,E){let G=n.get(I);if(I.version>0&&G.__version!==I.version){zn(G,I,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+E)}let Xe={[La]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Da]:i.MIRRORED_REPEAT},Ot={[Pt]:i.NEAREST,[sl]:i.NEAREST_MIPMAP_NEAREST,[wu]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[Os]:i.LINEAR_MIPMAP_LINEAR},Oe={[hd]:i.NEVER,[Ou]:i.ALWAYS,[fd]:i.LESS,[Nu]:i.LEQUAL,[dd]:i.EQUAL,[Uu]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function pt(I,E){let G=E.magFilter,te=E.minFilter;if(E.type===Ln&&E.format!==xi&&E.format!==Si&&e.has("OES_texture_float_linear")===!1&&((G!==Pt||te!==Pt&&te!==sl)&&gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Pt,te=te!==Pt&&te!==pn&&E.mipmaps.length>0?sl:Pt),i.texParameteri(I,i.TEXTURE_WRAP_S,Xe[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Xe[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Xe[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ot[G]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ot[te]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Pt||E.minFilter!==wu&&E.minFilter!==Os||E.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function At(I,E){let G=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",A),S(E));let te=E.source,ee=p.get(te);ee===void 0&&(ee={},p.set(te,ee));let oe=J(E);if(oe!==I.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ee[oe].usedTimes++;let ce=ee[I.__cacheKey];ce!==void 0&&(ee[I.__cacheKey].usedTimes--,ce.usedTimes===0&&O(E)),I.__cacheKey=oe,I.__webglTexture=ee[oe].texture}return G}function Qe(I,E,G){return Math.floor(Math.floor(I/G)/E)}function Yt(I,E,G,te){let oe=I.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,G,te,E.data);else{oe.sort((Se,D)=>Se.start-D.start);let ce=0;for(let Se=1;Se<oe.length;Se++){let D=oe[ce],j=oe[Se],ne=D.start+D.count,re=Qe(j.start,E.width,4),de=Qe(D.start,E.width,4);j.start<=ne+1&&re===de&&Qe(j.start+j.count-1,E.width,4)===re?D.count=Math.max(D.count,j.start+j.count-D.start):(++ce,oe[ce]=j)}oe.length=ce+1;let Z=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Se=0,D=oe.length;Se<D;Se++){let j=oe[Se],ne=Math.floor(j.start/4),re=Math.ceil(j.count/4),de=ne%E.width,pe=Math.floor(ne/E.width),Be=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe),t.texSubImage2D(i.TEXTURE_2D,0,de,pe,Be,ie,G,te,E.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Z),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Dt(I,E,G){let te=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(te=i.TEXTURE_3D);let ee=At(I,E),oe=E.source;t.bindTexture(te,I.__webglTexture,i.TEXTURE0+G);let ce=n.get(oe);if(oe.version!==ce.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ie=tt.getPrimaries(tt.workingColorSpace),$e=E.colorSpace===Hi?null:tt.getPrimaries(E.colorSpace),Re=E.colorSpace===Hi||ie===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let K=y(E.image,!1,s.maxTextureSize);K=Fe(E,K);let ae=r.convert(E.format,E.colorSpace),Se=r.convert(E.type),D=_(E.internalFormat,ae,Se,E.normalized,E.colorSpace,E.isVideoTexture);pt(te,E);let j,ne=E.mipmaps,re=E.isVideoTexture!==!0,de=ce.__version===void 0||ee===!0,pe=oe.dataReady,Be=g(E,K);if(E.isDepthTexture)D=h(E.format===Si,E.type),de&&(re?t.texStorage2D(i.TEXTURE_2D,1,D,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,ae,Se,null));else if(E.isDataTexture)if(ne.length>0){re&&de&&t.texStorage2D(i.TEXTURE_2D,Be,D,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)j=ne[ie],re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,j.width,j.height,ae,Se,j.data):t.texImage2D(i.TEXTURE_2D,ie,D,j.width,j.height,0,ae,Se,j.data);E.generateMipmaps=!1}else re?(de&&t.texStorage2D(i.TEXTURE_2D,Be,D,K.width,K.height),pe&&Yt(E,K,ae,Se)):t.texImage2D(i.TEXTURE_2D,0,D,K.width,K.height,0,ae,Se,K.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){re&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,ne[0].width,ne[0].height,K.depth);for(let ie=0,$e=ne.length;ie<$e;ie++)if(j=ne[ie],E.format!==oi)if(ae!==null)if(re){if(pe)if(E.layerUpdates.size>0){let Re=Vu(j.width,j.height,E.format,E.type);for(let me of E.layerUpdates){let je=j.data.subarray(me*Re/j.data.BYTES_PER_ELEMENT,(me+1)*Re/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,me,j.width,j.height,1,ae,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,j.width,j.height,K.depth,ae,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,D,j.width,j.height,K.depth,0,j.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,j.width,j.height,K.depth,ae,Se,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,D,j.width,j.height,K.depth,0,ae,Se,j.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{re&&de&&t.texStorage2D(i.TEXTURE_2D,Be,D,ne[0].width,ne[0].height);for(let ie=0,$e=ne.length;ie<$e;ie++)j=ne[ie],E.format!==oi?ae!==null?re?pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,j.width,j.height,ae,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,D,j.width,j.height,0,j.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,j.width,j.height,ae,Se,j.data):t.texImage2D(i.TEXTURE_2D,ie,D,j.width,j.height,0,ae,Se,j.data)}else if(E.isDataArrayTexture)if(re){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,K.width,K.height,K.depth),pe)if(E.layerUpdates.size>0){let ie=Vu(K.width,K.height,E.format,E.type);for(let $e of E.layerUpdates){let Re=K.data.subarray($e*ie/K.data.BYTES_PER_ELEMENT,($e+1)*ie/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,K.width,K.height,1,ae,Se,Re)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ae,Se,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,K.width,K.height,K.depth,0,ae,Se,K.data);else if(E.isData3DTexture)re?(de&&t.texStorage3D(i.TEXTURE_3D,Be,D,K.width,K.height,K.depth),pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ae,Se,K.data)):t.texImage3D(i.TEXTURE_3D,0,D,K.width,K.height,K.depth,0,ae,Se,K.data);else if(E.isFramebufferTexture){if(de)if(re)t.texStorage2D(i.TEXTURE_2D,Be,D,K.width,K.height);else{let ie=K.width,$e=K.height;for(let Re=0;Re<Be;Re++)t.texImage2D(i.TEXTURE_2D,Re,D,ie,$e,0,ae,Se,null),ie>>=1,$e>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ie){ie.appendChild(K),f.add(E),ie.onpaint=je=>{let Ft=je.changedElements;for(let Yn of f)Ft.includes(Yn.image)&&(Yn.needsUpdate=!0)},ie.requestPaint();return}let $e;try{$e=ie.getElementImageDefaultSize(K)}catch(je){if(je.name!=="InvalidStateError")throw je;ie.requestPaint();return}let Re=Math.ceil($e.width),me=Math.ceil($e.height);if(Re===0||me===0)return;(de||I.__width!==Re||I.__height!==me)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,me,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Re,I.__height=me),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,K,{width:Re,height:me}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&de){let ie=Ve(ne[0]);t.texStorage2D(i.TEXTURE_2D,Be,D,ie.width,ie.height)}for(let ie=0,$e=ne.length;ie<$e;ie++)j=ne[ie],re?pe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ae,Se,j):t.texImage2D(i.TEXTURE_2D,ie,D,ae,Se,j);E.generateMipmaps=!1}else if(re){if(de){let ie=Ve(K);t.texStorage2D(i.TEXTURE_2D,Be,D,ie.width,ie.height)}pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Se,K)}else t.texImage2D(i.TEXTURE_2D,0,D,ae,Se,K);C(E)&&E.mipmapsAutoUpdate===!0&&w(te),ce.__version=oe.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function zn(I,E,G){if(E.image.length!==6)return;let te=At(I,E),ee=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+G);let oe=n.get(ee);if(ee.version!==oe.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let ce=tt.getPrimaries(tt.workingColorSpace),Z=E.colorSpace===Hi?null:tt.getPrimaries(E.colorSpace),K=E.colorSpace===Hi||ce===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ae=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,D=[];for(let me=0;me<6;me++)!ae&&!Se?D[me]=y(E.image[me],!0,s.maxCubemapSize):D[me]=Se?E.image[me].image:E.image[me],D[me]=Fe(E,D[me]);let j=D[0],ne=r.convert(E.format,E.colorSpace),re=r.convert(E.type),de=_(E.internalFormat,ne,re,E.normalized,E.colorSpace),pe=E.isVideoTexture!==!0,Be=oe.__version===void 0||te===!0,ie=ee.dataReady,$e=g(E,j);pt(i.TEXTURE_CUBE_MAP,E);let Re;if(E.isDepthTexture){if(de=h(E.format===Si,E.type),Be)if(pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,j.width,j.height);else for(let me=0;me<6;me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,j.width,j.height,0,ne,re,null)}else if(ae){pe&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,de,j.width,j.height);for(let me=0;me<6;me++){Re=D[me].mipmaps;for(let je=0;je<Re.length;je++){let Ft=Re[je];E.format!==oi?ne!==null?pe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je,0,0,Ft.width,Ft.height,ne,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je,de,Ft.width,Ft.height,0,Ft.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je,0,0,Ft.width,Ft.height,ne,re,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je,de,Ft.width,Ft.height,0,ne,re,Ft.data)}}}else{if(Re=E.mipmaps,pe&&Be){Re.length>0&&$e++;let me=Ve(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,de,me.width,me.height)}for(let me=0;me<6;me++)if(Se){pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,D[me].width,D[me].height,ne,re,D[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,D[me].width,D[me].height,0,ne,re,D[me].data);for(let je=0;je<Re.length;je++){let Yn=Re[je].image[me].image;pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je+1,0,0,Yn.width,Yn.height,ne,re,Yn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je+1,de,Yn.width,Yn.height,0,ne,re,Yn.data)}}else{pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ne,re,D[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,de,ne,re,D[me]);for(let je=0;je<Re.length;je++){let Ft=Re[je];pe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je+1,0,0,ne,re,Ft.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,je+1,de,ne,re,Ft.image[me])}}}C(E)&&E.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),oe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function wt(I,E,G,te,ee,oe){let ce=r.convert(G.format,G.colorSpace),Z=r.convert(G.type),K=_(G.internalFormat,ce,Z,G.normalized,G.colorSpace),ae=n.get(E),Se=n.get(G);if(Se.__renderTarget=E,!ae.__hasExternalTextures){let D=Math.max(1,E.width>>oe),j=Math.max(1,E.height>>oe);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,K,D,j,E.depth,0,ce,Z,null):t.texImage2D(ee,oe,K,D,j,0,ce,Z,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,Se.__webglTexture,0,Ct(E)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,Se.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function jn(I,E,G){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let te=E.depthTexture,ee=te&&te.isDepthTexture?te.type:null,oe=h(E.stencilBuffer,ee),ce=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(E),oe,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(E),oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,oe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,I)}else{let te=E.textures;for(let ee=0;ee<te.length;ee++){let oe=te[ee],ce=r.convert(oe.format,oe.colorSpace),Z=r.convert(oe.type),K=_(oe.internalFormat,ce,Z,oe.normalized,oe.colorSpace);le(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(E),K,E.width,E.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(E),K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(I,E,G){let te=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(E.depthTexture);ee.__renderTarget=E;let oe=te?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),te?_e(E.depthTexture,0):ve(E.depthTexture,0);let ce=ee.__webglTexture,Z=Ct(E),K=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,ae=E.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===xi)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,ce,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,ce,0);else if(E.depthTexture.format===Si)le(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,K,ce,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,ae,K,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rn(I){let E=n.get(I),G=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let te=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),te){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=te}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let te=0;te<6;te++)Jt(E.__webglFramebuffer[te],I,te);else I.texture.mipmaps.length>0?Jt(E.__webglFramebuffer[0],I,0):Jt(E.__webglFramebuffer,I,0);else if(G){E.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[te]),E.__webglDepthbuffer[te]===void 0)E.__webglDepthbuffer[te]=i.createRenderbuffer(),jn(E.__webglDepthbuffer[te],I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),jn(E.__webglDepthbuffer,I,!1);else{let ee=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function kn(I,E,G){let te=n.get(I);E!==void 0&&wt(te.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Rn(I)}function Hn(I){let E=I.texture,G=n.get(I),te=n.get(E);I.addEventListener("dispose",L),S(I);let ee=I.textures,oe=I.isWebGLCubeRenderTarget===!0,ce=ee.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=E.version,o.memory.textures++),oe){G.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){G.__webglFramebuffer[Z]=[];for(let K=0;K<E.mipmaps.length;K++)G.__webglFramebuffer[Z][K]=i.createFramebuffer()}else G.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)G.__webglFramebuffer[Z]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Z=0,K=ee.length;Z<K;Z++){let ae=n.get(ee[Z]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&le(I)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){let K=ee[Z];G.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[Z]);let ae=r.convert(K.format,K.colorSpace),Se=r.convert(K.type),D=_(K.internalFormat,ae,Se,K.normalized,K.colorSpace,I.isXRRenderTarget===!0),j=Ct(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,D,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,G.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),jn(G.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),pt(i.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)wt(G.__webglFramebuffer[Z][K],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,K);else wt(G.__webglFramebuffer[Z],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);C(E)?w(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Z=0,K=ee.length;Z<K;Z++){let ae=ee[Z],Se=n.get(ae),D=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(D=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Se.__webglTexture),pt(D,ae),wt(G.__webglFramebuffer,I,ae,i.COLOR_ATTACHMENT0+Z,D,0),C(ae)&&w(D)}t.unbindTexture()}else{let Z=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,te.__webglTexture),pt(Z,E),E.mipmaps.length>0)for(let K=0;K<E.mipmaps.length;K++)wt(G.__webglFramebuffer[K],I,E,i.COLOR_ATTACHMENT0,Z,K);else wt(G.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,Z,0);C(E)?w(Z):E.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Rn(I)}function F(I){let E=I.textures;for(let G=0,te=E.length;G<te;G++){let ee=E[G];if(C(ee)&&ee.mipmapsAutoUpdate===!0){let oe=P(I),ce=n.get(ee).__webglTexture;t.bindTexture(oe,ce),w(oe),t.unbindTexture()}}}let Gn=[];function Rt(I){if(I.samples>0){if(le(I)===!1){let E=I.textures,G=I.width,te=I.height,ee=i.COLOR_BUFFER_BIT,oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(I),Z=E.length>1;if(Z)for(let ae=0;ae<E.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<E.length;ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let Se=n.get(E[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,ee,i.NEAREST),l===!0&&(Gn.length=0,Gn.push(i.COLOR_ATTACHMENT0+ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Gn.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let ae=0;ae<E.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let Se=n.get(E[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Ct(I){return Math.min(s.maxSamples,I.samples)}function le(I){let E=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function kt(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function Fe(I,E){let G=I.colorSpace,te=I.format,ee=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||G!==Yr&&G!==Hi&&(tt.getTransfer(G)===ut?(te!==oi||ee!==En)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",G)),E}function Ve(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=Q,this.getTextureUnits=fe,this.setTextureUnits=be,this.setTexture2D=ve,this.setTexture2DArray=Ee,this.setTexture3D=De,this.setTextureCube=_e,this.rebindTextures=kn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Rn,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=le,this.dispose=B}function Zv(i,e){function t(n,s=Hi){let r,o=tt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return i.BYTE;if(n===Cu)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Lu)return i.ALPHA;if(n===Du)return i.RGB;if(n===oi)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===ll)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===yo||n===bo||n===Mo||n===So)if(o===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===Eo||n===bl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===xl)return o===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===yl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Eo)return r.COMPRESSED_RG11_EAC;if(n===bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===Sl||n===El||n===Tl||n===Al||n===wl||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Fl||n===Bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===kl||n===To||n===Hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bi({vertexShader:Kv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Le(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,v=null,b=typeof XRWebGLBinding<"u",m=new sh,x={},y=t.getContextAttributes(),C=null,w=null,P=[],_=[],h=new We,g=null,S=null,M=new on;M.viewport=new _t;let A=new on;A.viewport=new _t;let L=[M,A],R=new nl,N=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ve=P[J];return ve===void 0&&(ve=new hr,P[J]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(J){let ve=P[J];return ve===void 0&&(ve=new hr,P[J]=ve),ve.getGripSpace()},this.getHand=function(J){let ve=P[J];return ve===void 0&&(ve=new hr,P[J]=ve),ve.getHandSpace()};function H(J){let ve=_.indexOf(J.inputSource);if(ve===-1)return;let Ee=P[ve];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,c||o),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function O(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let J=0;J<P.length;J++){let ve=_[J];ve!==null&&(_[J]=null,P[J].disconnect(ve))}N=null,B=null,m.reset();for(let J in x)delete x[J];if(e.setRenderTarget(C),p=null,d=null,f=null,s=null,w=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(h.width,h.height,!1),S!==null){let J=S.camera;J.fov=S.fov,J.zoom=S.zoom,J.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(h),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,De=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?Si:xi,De=y.stencil?Fs:si);let Xe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new gn(d.textureWidth,d.textureHeight,{format:oi,type:En,depthTexture:new zi(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new gn(p.framebufferWidth,p.framebufferHeight,{format:oi,type:En,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pe.setContext(s),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(J){for(let ve=0;ve<J.removed.length;ve++){let Ee=J.removed[ve],De=_.indexOf(Ee);De>=0&&(_[De]=null,P[De].disconnect(Ee))}for(let ve=0;ve<J.added.length;ve++){let Ee=J.added[ve],De=_.indexOf(Ee);if(De===-1){for(let Xe=0;Xe<P.length;Xe++)if(Xe>=_.length){_.push(Ee),De=Xe;break}else if(_[Xe]===null){_[Xe]=Ee,De=Xe;break}if(De===-1)break}let _e=P[De];_e&&_e.connect(Ee)}}function X(J,ve){ve===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ve.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ve=J.near,Ee=J.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),R.near=A.near=M.near=ve,R.far=A.far=M.far=Ee,(N!==R.near||B!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),N=R.near,B=R.far),R.layers.mask=J.layers.mask|6,M.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let De=J.parent,_e=R.cameras;X(R,De);for(let Xe=0;Xe<_e.length;Xe++)X(_e[Xe],De);R.projectionMatrix.copy(M.projectionMatrix),R.projectionMatrixInverse.copy(M.projectionMatrixInverse),S===null&&J.isPerspectiveCamera&&(S={camera:J,fov:J.fov,zoom:J.zoom}),Q(J,R,De)};function Q(J,ve,Ee){Ee===null?J.matrix.copy(ve.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(ve.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ve.projectionMatrix),J.projectionMatrixInverse.copy(ve.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ua*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return x[J]};let fe=null;function be(J,ve){if(u=ve.getViewerPose(c||o),v=ve,u!==null){let Ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let De=!1;Ee.length!==R.cameras.length&&(R.cameras.length=0,De=!0);for(let Oe=0;Oe<Ee.length;Oe++){let pt=Ee[Oe],At=null;if(p!==null)At=p.getViewport(pt);else{let Yt=f.getViewSubImage(d,pt);At=Yt.viewport,Oe===0&&(e.setRenderTargetTextures(w,Yt.colorTexture,Yt.depthStencilTexture),e.setRenderTarget(w))}let Qe=L[Oe];Qe===void 0&&(Qe=new on,Qe.layers.enable(Oe),Qe.viewport=new _t,L[Oe]=Qe),Qe.matrix.fromArray(pt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(pt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(At.x,At.y,At.width,At.height),Oe===0&&(R.matrix.copy(Qe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),De===!0&&R.cameras.push(Qe)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let Oe=f.getDepthInformation(Ee[0]);Oe&&Oe.isValid&&Oe.texture&&m.init(Oe,s.renderState)}if(_e&&_e.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let Oe=0;Oe<Ee.length;Oe++){let pt=Ee[Oe].camera;if(pt){let At=x[pt];At||(At=new lo,x[pt]=At);let Qe=f.getCameraImage(pt);At.sourceTexture=Qe}}}}for(let Ee=0;Ee<P.length;Ee++){let De=_[Ee],_e=P[Ee];De!==null&&_e!==void 0&&_e.update(De,ve,c||o)}fe&&fe(J,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),v=null}let Pe=new Xd;Pe.setAnimationLoop(be),this.setAnimationLoop=function(J){fe=J},this.dispose=function(){}}},e_=new ct,np=new Ge;np.set(-1,0,0,0,1,0,0,0,1);function t_(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,ku(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,C,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&p(m,x,w)):x.isMeshMatcapMaterial?(r(m,x),v(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),b(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,y,C):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===vn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===vn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),C=y.envMap,w=y.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(np),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,y,C){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=C*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,x){x.matcap&&(m.matcap.value=x.matcap)}function b(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,e,t,n){let s={},r={};function o(y,C){let w=C.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,C){let w=s[y.id];w===void 0&&(v(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",m));let P=C.program;n.updateUBOMapping(y,P);let _=e.render.frame;r[y.id]!==_&&(c(y),r[y.id]=_)}function l(y){let C=i.createBuffer(),w=y.__size,P=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,w,P),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(y){let C=s[y.id],w=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let _=0,h=w.length;_<h;_++){let g=w[_];if(Array.isArray(g))for(let S=0,M=g.length;S<M;S++)u(g[S],_,S,P);else u(g,_,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,C,w,P){if(d(y,C,w,P)===!0){let _=y.__offset,h=y.value;if(Array.isArray(h)){let g=0;for(let S=0;S<h.length;S++){let M=h[S],A=b(M,!0);f(M,y.__data,g),g+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(h,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,y.__data)}}function f(y,C,w){typeof y=="number"||typeof y=="boolean"?C[w]=y:y.isMatrix3?(C[w]=y.elements[0],C[w+1]=y.elements[1],C[w+2]=y.elements[2],C[w+3]=0,C[w+4]=y.elements[3],C[w+5]=y.elements[4],C[w+6]=y.elements[5],C[w+7]=0,C[w+8]=y.elements[6],C[w+9]=y.elements[7],C[w+10]=y.elements[8],C[w+11]=0):ArrayBuffer.isView(y)?C.set(y.subarray(0,C.length-w),w):y.toArray(C,w)}function d(y,C,w,P){let _=y.value,h=C+"_"+w;if(Array.isArray(_)){P[h]===void 0&&(P[h]=[]);let g=P[h],S=!1;for(let M=0;M<_.length;M++)p(_[M],g,M)===!0&&(S=!0);return S}return p(_,P,h)}function p(y,C,w){if(C[w]===void 0)return typeof y=="number"||typeof y=="boolean"?C[w]=y:ArrayBuffer.isView(y)?C[w]=y.slice():C[w]=y.clone(),!0;{let P=C[w];if(typeof y=="number"||typeof y=="boolean"){if(P!==y)return C[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(P.equals(y)===!1)return P.copy(y),!0}}return!1}function v(y){let C=y.uniforms,w=0,P=16;for(let h=0,g=C.length;h<g;h++){let S=Array.isArray(C[h])?C[h]:[C[h]];for(let M=0,A=S.length;M<A;M++){let L=S[M],R=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(C[h])||Array.isArray(L.value),B=w;for(let O=0,W=R.length;O<W;O++){let X=R[O],Q=b(X,N),fe=w%P,be=fe%Q.boundary,Pe=fe+be;w+=be,Pe!==0&&P-Pe<Q.storage&&(w+=P-Pe),O===0&&(B=w),w+=Q.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((w-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let _=w%P;return _>0&&(w+=P-_),y.__size=w,y.__cache={},this}function b(y,C){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):He("WebGLRenderer: Unsupported uniform value type.",y),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(y){let C=y.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function s_(){return Ei===null&&(Ei=new so(i_,16,16,ls,ri),Ei.name="DFG_LUT",Ei.minFilter=pn,Ei.magFilter=pn,Ei.wrapS=mi,Ei.wrapT=mi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var jl=class{constructor(e={}){let{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=En}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let b=p,m=new Set([hl,ul,cl]),x=new Set([En,si,_r,Fs,ol,al]),y=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,_=null,h=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,A=!1,L=null,R=null,N=null,B=null;this._outputColorSpace=jt;let H=0,O=0,W=null,X=-1,Q=null,fe=new _t,be=new _t,Pe=null,J=new Ne(0),ve=0,Ee=t.width,De=t.height,_e=1,Xe=null,Ot=null,Oe=new _t(0,0,Ee,De),pt=new _t(0,0,Ee,De),At=!1,Qe=new Ki,Yt=new ka,Dt=!1,zn=!1,wt=new ct,jn=new z,Jt=new _t,Rn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kn=!1;function Hn(){return W===null?_e:1}let F=n;function Gn(T,U){return t.getContext(T,U)}let Rt,Ct,le,kt,Fe,Ve,I,E,G,te,ee,oe,ce,Z,K,ae,Se,D,j,ne,re,de,pe;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",me,!1),F===null){let U="webgl2";if(F=Gn(U,T),F===null)throw Gn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(T){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),ze("WebGLRenderer: "+T.message),T}function Be(){Rt=new mx(F),Rt.init(),re=new Zv(F,Rt),Ct=new sx(F,Rt,e,re),le=new Yv(F,Rt),Ct.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),R=F.createFramebuffer(),N=F.createFramebuffer(),B=F.createFramebuffer(),kt=new vx(F),Fe=new Uv,Ve=new Jv(F,Rt,le,Fe,Ct,re,kt),I=new px(M),E=new x0(F),de=new nx(F,E),G=new gx(F,E,kt,de),te=new yx(F,G,E,de,kt),D=new _x(F,Ct,Ve),K=new rx(Fe),ee=new Nv(M,I,Rt,Ct,de,K),oe=new t_(M,Fe),ce=new Fv,Z=new Vv(Rt),Se=new tx(M,I,le,te,v,l),ae=new jv(M,te,Ct),pe=new n_(F,kt,Ct,le),j=new ix(F,Rt,kt),ne=new xx(F,Rt,kt),kt.programs=ee.programs,M.capabilities=Ct,M.extensions=Rt,M.properties=Fe,M.renderLists=ce,M.shadowMap=ae,M.state=le,M.info=kt}b!==En&&(S=new Mx(b,t.width,t.height,a,s,r));let ie=new rh(M,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=Rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T===void 0||T===_e||(_e=T,this.setSize(Ee,De,!1))},this.getSize=function(T){return T.set(Ee,De)},this.setSize=function(T,U,$=!0){if(ie.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=T,De=U,t.width=Math.floor(T*_e),t.height=Math.floor(U*_e),$===!0&&(t.style.width=T+"px",t.style.height=U+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(Ee*_e,De*_e).floor()},this.setDrawingBufferSize=function(T,U,$){Ee=T,De=U,_e=$,t.width=Math.floor(T*$),t.height=Math.floor(U*$),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(b===En){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(fe)},this.getViewport=function(T){return T.copy(Oe)},this.setViewport=function(T,U,$,V){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,U,$,V),le.viewport(fe.copy(Oe).multiplyScalar(Hn()).round())},this.getScissor=function(T){return T.copy(pt)},this.setScissor=function(T,U,$,V){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,U,$,V),le.scissor(be.copy(pt).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){le.setScissorTest(At=T)},this.setOpaqueSort=function(T){Xe=T},this.setTransparentSort=function(T){Ot=T},this.getClearColor=function(T){return T.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,$=!0){let V=0;if(T){let q=!1;if(W!==null){let ue=W.texture.format;q=m.has(ue)}if(q){let ue=W.texture.type,Te=x.has(ue),he=Se.getClearColor(),ye=Se.getClearAlpha(),Ie=he.r,ke=he.g,et=he.b;Te?(y[0]=Ie,y[1]=ke,y[2]=et,y[3]=ye,F.clearBufferuiv(F.COLOR,0,y)):(C[0]=Ie,C[1]=ke,C[2]=et,C[3]=ye,F.clearBufferiv(F.COLOR,0,C))}else V|=F.COLOR_BUFFER_BIT}U&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",me,!1),S!==null&&S.dispose(),Se.dispose(),ce.dispose(),Z.dispose(),Ve.dispose(),Fe.dispose(),I.dispose(),te.dispose(),G.dispose(),de.dispose(),pe.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Qh),ie.removeEventListener("sessionend",ef),Ss.stop()};function $e(T){T.preventDefault(),Bu("WebGLRenderer: Context Lost."),A=!0}function Re(){Bu("WebGLRenderer: Context Restored."),A=!1;let T=kt.autoReset,U=ae.enabled,$=ae.autoUpdate,V=ae.needsUpdate,q=ae.type;Be(),kt.autoReset=T,ae.enabled=U,ae.autoUpdate=$,ae.needsUpdate=V,ae.type=q}function me(T){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function je(T){let U=T.target;U.removeEventListener("dispose",je),Ft(U)}function Ft(T){Yn(T),Fe.remove(T)}function Yn(T){let U=Fe.get(T).programs;U!==void 0&&(U.forEach(function($){ee.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,$,V,q,ue){U===null&&(U=Rn);let Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,he=wm(T,U,$,V,q);le.setMaterial(V,Te);let ye=$.index,Ie=1;if(V.wireframe===!0){if(ye=G.getWireframeAttribute($),ye===void 0)return;Ie=2}let ke=$.drawRange,et=$.attributes.position,we=ke.start*Ie,Ze=(ke.start+ke.count)*Ie;ue!==null&&(we=Math.max(we,ue.start*Ie),Ze=Math.min(Ze,(ue.start+ue.count)*Ie)),ye!==null?(we=Math.max(we,0),Ze=Math.min(Ze,ye.count)):et!=null&&(we=Math.max(we,0),Ze=Math.min(Ze,et.count));let Nt=Ze-we;if(Nt<0||Nt===1/0)return;de.setup(q,V,he,$,ye);let vt,xt=j;if(ye!==null&&(vt=E.get(ye),xt=ne,xt.setIndex(vt)),q.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*Hn()),xt.setMode(F.LINES)):xt.setMode(F.TRIANGLES);else if(q.isLine){let tn=V.linewidth;tn===void 0&&(tn=1),le.setLineWidth(tn*Hn()),q.isLineSegments?xt.setMode(F.LINES):q.isLineLoop?xt.setMode(F.LINE_LOOP):xt.setMode(F.LINE_STRIP)}else q.isPoints?xt.setMode(F.POINTS):q.isSprite&&xt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))xt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let tn=q._multiDrawStarts,Ae=q._multiDrawCounts,dn=q._multiDrawCount,lt=ye?E.get(ye).bytesPerElement:1,Es=Fe.get(V).currentProgram.getUniforms();for(let nn=0;nn<dn;nn++)Es.setValue(F,"_gl_DrawID",nn),xt.render(tn[nn]/lt,Ae[nn])}else if(q.isInstancedMesh)xt.renderInstances(we,Nt,q.count);else if($.isInstancedBufferGeometry){let tn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ae=Math.min($.instanceCount,tn);xt.renderInstances(we,Nt,Ae)}else xt.render(we,Nt)};function Kh(T,U,$,V){L!==null&&T.isNodeMaterial&&L.setObject(V,T),Dt===!0&&K.setState(T,$,!1),T.transparent===!0&&T.side===_n&&T.forceSinglePass===!1?(T.side=vn,T.needsUpdate=!0,Hr(T,U,V),T.side=rs,T.needsUpdate=!0,Hr(T,U,V),T.side=_n):Hr(T,U,V)}this.compile=function(T,U,$=null){$===null&&($=T),L!==null&&L.renderStart(T,U,$),_=Z.get($),_.init(U),g.push(_),$.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),T!==$&&T.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(_.pushLight(q),q.castShadow&&_.pushShadow(q))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),zn=this.localClippingEnabled,Dt=K.init(this.clippingPlanes,zn),Dt===!0&&K.setGlobalState(this.clippingPlanes,U),L!==null&&ae.render(_.state.shadowsArray,$,U);let V=new Set;return T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ue=q.material;if(ue)if(Array.isArray(ue))for(let Te=0;Te<ue.length;Te++){let he=ue[Te];Kh(he,$,U,q),V.add(he)}else Kh(ue,$,U,q),V.add(ue)}),_=g.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(T,U,$=null){let V=this.compile(T,U,$);return new Promise(q=>{function ue(){if(V.forEach(function(Te){let ye=Fe.get(Te).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Te)}),V.size===0){q(T);return}setTimeout(ue,10)}Rt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let Uc=null;function Tm(T){Uc&&Uc(T)}function Qh(){Ss.stop()}function ef(){Ss.start()}let Ss=new Xd;Ss.setAnimationLoop(Tm),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(T){Uc=T,ie.setAnimationLoop(T),T===null?Ss.stop():Ss.start()},ie.addEventListener("sessionstart",Qh),ie.addEventListener("sessionend",ef),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(T,U);let $=ie.enabled===!0&&ie.isPresenting===!0,V=S!==null&&(W===null||$)&&S.begin(M,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,U,W),_=Z.get(T,g.length),_.init(U),_.state.textureUnits=Ve.getTextureUnits(),g.push(_),wt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Yt.setFromArrayCamera(U):Qe.setFromProjectionMatrix(wt,Wn,U.reversedDepth),zn=this.localClippingEnabled,Dt=K.init(this.clippingPlanes,zn),P=ce.get(T,h.length),P.init(),h.push(P),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();Te!==null&&Oc(Te,U,-1/0,M.sortObjects)}Oc(T,U,0,M.sortObjects),P.finish(),L!==null&&L.updateLights(_.state.lightsArray),M.sortObjects===!0&&P.sort(Xe,Ot),kn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,kn&&Se.addToRenderList(P,T),this.info.autoReset===!0&&this.info.reset(),Dt===!0&&K.beginShadows();let q=_.state.shadowsArray;if(ae.render(q,T,U),Dt===!0&&K.endShadows(),(V&&S.hasRenderPass())===!1){let Te=P.opaque,he=P.transmissive;if(_.setupLights(),U.isArrayCamera){let ye=U.cameras;if(he.length>0)for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let et=ye[Ie];nf(Te,he,T,et)}kn&&Se.render(T);for(let Ie=0,ke=ye.length;Ie<ke;Ie++){let et=ye[Ie];tf(P,T,et,et.viewport)}}else he.length>0&&nf(Te,he,T,U),kn&&Se.render(T),tf(P,T,U)}W!==null&&O===0&&(Ve.updateMultisampleRenderTarget(W),Ve.updateRenderTargetMipmap(W)),V&&S.end(M),T.isScene===!0&&T.onAfterRender(M,T,U),de.resetDefaultState(),X=-1,Q=null,g.pop(),g.length>0?(_=g[g.length-1],Ve.setTextureUnits(_.state.textureUnits),Dt===!0&&K.setGlobalState(M.clippingPlanes,_.state.camera)):_=null,h.pop(),h.length>0?P=h[h.length-1]:P=null,L!==null&&L.renderEnd()};function Oc(T,U,$,V){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)_.pushLight(T),T.castShadow&&_.pushShadow(T);else if(T.isSprite){let Te=U.isArrayCamera?Yt:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){V&&Jt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(wt);let he=te.update(T),ye=T.material;ye.visible&&P.push(T,he,ye,$,Jt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){let Te=U.isArrayCamera?Yt:Qe;if(!T.frustumCulled||T.intersectsFrustum(Te)){let he=te.update(T),ye=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Jt.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Jt.copy(he.boundingSphere.center)),Jt.applyMatrix4(T.matrixWorld).applyMatrix4(wt)),Array.isArray(ye)){let Ie=he.groups;for(let ke=0,et=Ie.length;ke<et;ke++){let we=Ie[ke],Ze=ye[we.materialIndex];Ze&&Ze.visible&&P.push(T,he,Ze,$,Jt.z,we,U)}}else ye.visible&&P.push(T,he,ye,$,Jt.z,null,U)}}}let ue=T.children;for(let Te=0,he=ue.length;Te<he;Te++)Oc(ue[Te],U,$,V)}function tf(T,U,$,V){let{opaque:q,transmissive:ue,transparent:Te}=T;_.setupLightsView($),Dt===!0&&K.setGlobalState(M.clippingPlanes,$),V&&le.viewport(fe.copy(V)),q.length>0&&Yo(q,U,$),ue.length>0&&Yo(ue,U,$),Te.length>0&&Yo(Te,U,$),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function nf(T,U,$,V){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let we=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new gn(1,1,{generateMipmaps:!0,type:we?ri:En,minFilter:Os,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ue=_.state.transmissionRenderTarget[V.id],Te=V.viewport||fe;ue.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let he=M.getRenderTarget(),ye=M.getActiveCubeFace(),Ie=M.getActiveMipmapLevel();M.setRenderTarget(ue),M.getClearColor(J),ve=M.getClearAlpha(),ve<1&&M.setClearColor(16777215,.5),M.clear(),kn&&Se.render($);let ke=M.toneMapping;M.toneMapping=Mi;let et=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),Dt===!0&&K.setGlobalState(M.clippingPlanes,V),Yo(T,$,V),Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let we=!1;for(let Ze=0,Nt=U.length;Ze<Nt;Ze++){let vt=U[Ze],{object:xt,geometry:tn,material:Ae,group:dn}=vt;if(Ae.side===_n&&xt.layers.test(V.layers)){let lt=Ae.side;Ae.side=vn,Ae.needsUpdate=!0,sf(xt,$,V,tn,Ae,dn),Ae.side=lt,Ae.needsUpdate=!0,we=!0}}we===!0&&(Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue))}M.setRenderTarget(he,ye,Ie),M.setClearColor(J,ve),et!==void 0&&(V.viewport=et),M.toneMapping=ke}function Yo(T,U,$){let V=U.isScene===!0?U.overrideMaterial:null;for(let q=0,ue=T.length;q<ue;q++){let Te=T[q],{object:he,geometry:ye,group:Ie}=Te,ke=Te.material;ke.allowOverride===!0&&V!==null&&(ke=V),he.layers.test($.layers)&&sf(he,U,$,ye,ke,Ie)}}function sf(T,U,$,V,q,ue){L!==null&&q.isNodeMaterial&&L.setObject(T,q),T.onBeforeRender(M,U,$,V,q,ue),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(M,U,$,V,T,ue),q.transparent===!0&&q.side===_n&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,M.renderBufferDirect($,U,V,q,T,ue),q.side=rs,q.needsUpdate=!0,M.renderBufferDirect($,U,V,q,T,ue),q.side=_n):M.renderBufferDirect($,U,V,q,T,ue),T.onAfterRender(M,U,$,V,q,ue)}function rf(T){let U=0;for(let $ of T)$.texture!==null&&U++;return U}function Hr(T,U,$){U.isScene!==!0&&(U=Rn);let V=Fe.get(T),q=_.state.lights,ue=_.state.shadowsArray,Te=q.state.version,he=ee.getParameters(T,q.state,ue,U,$,_.state.lightProbeGridArray),ye=ee.getProgramCacheKey(he),Ie=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let ke=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=I.get(T.envMap||V.environment,ke),V.envMapRotation=V.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",je),Ie=new Map,V.programs=Ie,V.programVariants=new Map);let et=Ie.get(ye);if(et!==void 0){if(V.currentProgram===et&&V.lightsStateVersion===Te)return af(T,he),et}else he.uniforms=ee.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,$,he),T.onBeforeCompile(he,M),et=ee.acquireProgram(he,ye),Ie.set(ye,et),V.uniforms=he.uniforms;let we=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(we.clippingPlanes=K.uniform),af(T,he),V.needsLights=Cm(T),V.lightsStateVersion=Te,V.needsLights&&(we.ambientLightColor.value=q.state.ambient,we.sunLights.value=q.state.sun,we.sunLightShadows.value=q.state.sunShadow,we.directionalLights.value=q.state.directional,we.directionalLightShadows.value=q.state.directionalShadow,we.spotLights.value=q.state.spot,we.spotLightShadows.value=q.state.spotShadow,we.rectAreaLights.value=q.state.rectArea,we.ltc_1.value=q.state.rectAreaLTC1,we.ltc_2.value=q.state.rectAreaLTC2,we.pointLights.value=q.state.point,we.pointLightShadows.value=q.state.pointShadow,we.hemisphereLights.value=q.state.hemi,we.sunShadowMatrix.value=q.state.sunShadowMatrix,we.sunShadowCascade.value=q.state.sunShadowCascade,we.directionalShadowMatrix.value=q.state.directionalShadowMatrix,we.spotLightMatrix.value=q.state.spotLightMatrix,we.spotLightMap.value=q.state.spotLightMap,we.pointShadowMatrix.value=q.state.pointShadowMatrix),V.numLightProbeGrids=rf(_.state.lightProbeGridArray),V.currentProgram=et,V.uniformsList=null,et}function Am(T,U,$,V,q){let ue=Fe.get(T),Te=ue.currentProgram.id+","+V+","+q,he=ue.programVariants.get(Te);return he===void 0?(he=Hr(T,U,$),ue.programVariants.set(Te,he)):(ue.currentProgram=he,ue.uniformsList=null,ue.outputColorSpace=V,ue.toneMapping=q),he}function of(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=yr.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function af(T,U){let $=Fe.get(T);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function wm(T,U,$,V,q){U.isScene!==!0&&(U=Rn),Ve.resetTextureUnits();let ue=U.fog,Te=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,he=W===null?M.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ie=I.get(V.envMap||Te,ye),ke=V.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,et=!!$.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),we=!!$.morphAttributes.position,Ze=!!$.morphAttributes.normal,Nt=!!$.morphAttributes.color,vt=Mi;V.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(vt=M.toneMapping);let xt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,tn=xt!==void 0?xt.length:0,Ae=Fe.get(V),dn=_.state.lights;if(Dt===!0&&(zn===!0||T!==Q)){let Mt=T===Q&&V.id===X;K.setState(V,T,Mt)}let lt=!1,Es=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==dn.state.version||q.isBatchedMesh&&Ae.batching===!1||!q.isBatchedMesh&&Ae.batching===!0||q.isBatchedMesh&&Ae.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ae.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ae.instancing===!1||!q.isInstancedMesh&&Ae.instancing===!0||q.isSkinnedMesh&&Ae.skinning===!1||!q.isSkinnedMesh&&Ae.skinning===!0||q.isInstancedMesh&&Ae.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ae.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ae.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ae.instancingMorph===!1&&q.morphTexture!==null||Ae.envMap!==Ie||V.fog===!0&&Ae.fog!==ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==K.numPlanes||Ae.numIntersection!==K.numIntersection)||Ae.vertexAlphas!==ke||Ae.vertexTangents!==et||Ae.morphTargets!==we||Ae.morphNormals!==Ze||Ae.morphColors!==Nt||Ae.morphTargetsCount!==tn||Ae.numLightProbeGrids!==rf(_.state.lightProbeGridArray)?lt=!0:(Ae.outputColorSpace!==he||Ae.toneMapping!==vt)&&(Es=!0):(lt=!0,Ae.__version=V.version);let nn=Ae.currentProgram;(lt===!0||Es===!0)&&(nn=Es===!0?Am(V,U,q,he,vt):Hr(V,U,q),L&&V.isNodeMaterial&&L.onUpdateProgram(V,nn,Ae));let Jo=!1,Xi=!1,Ts=!1,ot=nn.getUniforms(),$t=Ae.uniforms;if(le.useProgram(nn.program)&&(Jo=!0,Xi=!0,Ts=!0),V.id!==X&&(X=V.id,Xi=!0),Jo||Q!==T){le.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ot.setValue(F,"projectionMatrix",T.projectionMatrix),ot.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ht=ot.map.cameraPosition;Ht!==void 0&&Ht.setValue(F,jn.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&ot.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(F,"isOrthographic",T.isOrthographicCamera===!0),Q!==T&&(Q=T,Xi=!0,Ts=!0)}if(Ae.needsLights&&(dn.state.sunShadowMap.length>0&&ot.setValue(F,"sunShadowMap",dn.state.sunShadowMap,Ve),dn.state.directionalShadowMap.length>0&&ot.setValue(F,"directionalShadowMap",dn.state.directionalShadowMap,Ve),dn.state.spotShadowMap.length>0&&ot.setValue(F,"spotShadowMap",dn.state.spotShadowMap,Ve),dn.state.pointShadowMap.length>0&&ot.setValue(F,"pointShadowMap",dn.state.pointShadowMap,Ve)),q.isSkinnedMesh){ot.setOptional(F,q,"bindMatrix"),ot.setOptional(F,q,"bindMatrixInverse");let Mt=q.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),ot.setValue(F,"boneTexture",Mt.boneTexture,Ve))}q.isBatchedMesh&&(ot.setOptional(F,q,"batchingTexture"),ot.setValue(F,"batchingTexture",q._matricesTexture,Ve),ot.setOptional(F,q,"batchingIdTexture"),ot.setValue(F,"batchingIdTexture",q._indirectTexture,Ve),ot.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&ot.setValue(F,"batchingColorTexture",q._colorsTexture,Ve));let Jn=$.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&D.update(q,$,nn),(Xi||Ae.receiveShadow!==q.receiveShadow)&&(Ae.receiveShadow=q.receiveShadow,ot.setValue(F,"receiveShadow",q.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&($t.envMapIntensity.value=U.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=s_()),Xi){if(ot.setValue(F,"toneMappingExposure",M.toneMappingExposure),Ae.needsLights&&Rm($t,Ts),ue&&V.fog===!0&&oe.refreshFogUniforms($t,ue),oe.refreshMaterialUniforms($t,V,_e,De,_.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let Mt=w,Ht=0;for(let fi of _.state.lightProbeGridArray)fi.texture!==null&&(Mt.textures[Ht]=fi.texture,Mt.min[Ht]=fi.boundingBox.min,Mt.max[Ht]=fi.boundingBox.max,Mt.resolution[Ht]=fi.resolution,Mt.intensity[Ht]=fi.intensity,Ht++);for(let fi in Mt)Mt[fi].length=Ht;$t.probesSH.value=Mt.textures,$t.probesMin.value=Mt.min,$t.probesMax.value=Mt.max,$t.probesResolution.value=Mt.resolution,$t.probesIntensity.value=Mt.intensity}yr.upload(F,of(Ae),$t,Ve)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(yr.upload(F,of(Ae),$t,Ve),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(F,"center",q.center),ot.setValue(F,"modelViewMatrix",q.modelViewMatrix),ot.setValue(F,"normalMatrix",q.normalMatrix),ot.setValue(F,"modelMatrix",q.matrixWorld),V.uniformsGroups!==void 0){let Mt=V.uniformsGroups;for(let Ht=0,fi=Mt.length;Ht<fi;Ht++){let cf=Mt[Ht];pe.update(cf,nn),pe.bind(cf,nn)}}return nn}function Rm(T,U){T.ambientLightColor.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function Cm(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,U,$){let V=Fe.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Fe.get(T.texture).__webglTexture=U,Fe.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:$,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){let $=Fe.get(T);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,$=0){W=T,H=U,O=$;let V=null,q=!1,ue=!1;if(T){let he=Fe.get(T);if(he.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(F.FRAMEBUFFER,he.__webglFramebuffer),fe.copy(T.viewport),be.copy(T.scissor),Pe=T.scissorTest,le.viewport(fe),le.scissor(be),le.setScissorTest(Pe),X=-1;return}else if(he.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(he.__hasExternalTextures)Ve.rebindTextures(T,Fe.get(T.texture).__webglTexture,Fe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ke=T.depthTexture;if(he.__boundDepthTexture!==ke){if(ke!==null&&Fe.has(ke)&&(T.width!==ke.image.width||T.height!==ke.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let ye=T.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ue=!0);let Ie=Fe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ie[U])?V=Ie[U][$]:V=Ie[U],q=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?V=Fe.get(T).__webglMultisampledFramebuffer:Array.isArray(Ie)?V=Ie[$]:V=Ie,fe.copy(T.viewport),be.copy(T.scissor),Pe=T.scissorTest}else fe.copy(Oe).multiplyScalar(_e).round(),be.copy(pt).multiplyScalar(_e).round(),Pe=At;if($!==0&&(V=R),le.bindFramebuffer(F.FRAMEBUFFER,V)&&le.drawBuffers(T,V),le.viewport(fe),le.scissor(be),le.setScissorTest(Pe),q){let he=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,he.__webglTexture,$)}else if(ue){let he=U;for(let ye=0;ye<T.textures.length;ye++){let Ie=Fe.get(T.textures[ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ye,Ie.__webglTexture,$,he)}}else if(T!==null&&$!==0){let he=Fe.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,he.__webglTexture,$)}X=-1};function lf(T){let U=Fe.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=Ct.textureFormatReadable(T.format),U.__typeReadable=Ct.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,$,V,q,ue,Te,he=0){if(!(T&&T.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ie=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);try{let ke=T.textures[he],et=ke.format,we=ke.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ze=lf(ke);if(Ze.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-V&&$>=0&&$<=T.height-q&&F.readPixels(U,$,V,q,re.convert(et),re.convert(we),ue)}finally{le.bindFramebuffer(F.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,U,$,V,q,ue,Te,he=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Fe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=T.width-V&&$>=0&&$<=T.height-q){let Ie=le.getBoundFramebuffer(F.READ_FRAMEBUFFER);le.bindFramebuffer(F.READ_FRAMEBUFFER,ye);let ke=T.textures[he],et=ke.format,we=ke.type;T.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+he);let Ze=lf(ke);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.bufferData(F.PIXEL_PACK_BUFFER,ue.byteLength,F.STREAM_READ),F.readPixels(U,$,V,q,re.convert(et),re.convert(we),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(F.READ_FRAMEBUFFER,Ie);let vt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _d(F,vt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Nt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Nt),F.deleteSync(vt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,$=0){let V=Math.pow(2,-$),q=Math.floor(T.image.width*V),ue=Math.floor(T.image.height*V),Te=U!==null?U.x:0,he=U!==null?U.y:0;Ve.setTexture2D(T,0),le.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,$,0,0,Te,he,q,ue),le.unbindTexture()},this.copyTextureToTexture=function(T,U,$=null,V=null,q=0,ue=0){let Te,he,ye,Ie,ke,et,we,Ze,Nt,vt=T.isCompressedTexture?T.mipmaps[ue]:T.image;if($!==null)Te=$.max.x-$.min.x,he=$.max.y-$.min.y,ye=$.isBox3?$.max.z-$.min.z:1,Ie=$.min.x,ke=$.min.y,et=$.isBox3?$.min.z:0;else{let ot=Math.pow(2,-q);Te=Math.floor(T.width*ot),he=Math.floor(T.height*ot),T.isDataArrayTexture?ye=vt.depth:T.isData3DTexture?ye=Math.floor(vt.depth*ot):ye=1,Ie=0,ke=0,et=0}V!==null?(we=V.x,Ze=V.y,Nt=V.z):(we=0,Ze=0,Nt=0);let xt=re.convert(U.format),tn=re.convert(U.type),Ae;U.isData3DTexture?(Ve.setTexture3D(U,0),Ae=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ve.setTexture2DArray(U,0),Ae=F.TEXTURE_2D_ARRAY):(Ve.setTexture2D(U,0),Ae=F.TEXTURE_2D),le.activeTexture(F.TEXTURE0),le.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let dn=le.getParameter(F.UNPACK_ROW_LENGTH),lt=le.getParameter(F.UNPACK_IMAGE_HEIGHT),Es=le.getParameter(F.UNPACK_SKIP_PIXELS),nn=le.getParameter(F.UNPACK_SKIP_ROWS),Jo=le.getParameter(F.UNPACK_SKIP_IMAGES);le.pixelStorei(F.UNPACK_ROW_LENGTH,vt.width),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,vt.height),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Ie),le.pixelStorei(F.UNPACK_SKIP_ROWS,ke),le.pixelStorei(F.UNPACK_SKIP_IMAGES,et);let Xi=T.isDataArrayTexture||T.isData3DTexture,Ts=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){let ot=Fe.get(T),$t=Fe.get(U),Jn=Fe.get(ot.__renderTarget),Mt=Fe.get($t.__renderTarget);le.bindFramebuffer(F.READ_FRAMEBUFFER,Jn.__webglFramebuffer),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ht=0;Ht<ye;Ht++)Xi&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(T).__webglTexture,q,et+Ht),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.get(U).__webglTexture,ue,Nt+Ht)),F.blitFramebuffer(Ie,ke,Ie+Te,ke+he,we,Ze,we+Te,Ze+he,F.DEPTH_BUFFER_BIT,F.NEAREST);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Fe.has(T)){let ot=Fe.get(T),$t=Fe.get(U);le.bindFramebuffer(F.READ_FRAMEBUFFER,N),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let Jn=0;Jn<ye;Jn++)Xi?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ot.__webglTexture,q,et+Jn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ot.__webglTexture,q),Ts?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$t.__webglTexture,ue,Nt+Jn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$t.__webglTexture,ue),q!==0?F.blitFramebuffer(Ie,ke,Ie+Te,ke+he,we,Ze,we+Te,Ze+he,F.COLOR_BUFFER_BIT,F.NEAREST):Ts?F.copyTexSubImage3D(Ae,ue,we,Ze,Nt+Jn,Ie,ke,Te,he):F.copyTexSubImage2D(Ae,ue,we,Ze,Ie,ke,Te,he);le.bindFramebuffer(F.READ_FRAMEBUFFER,null),le.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ts?T.isDataTexture||T.isData3DTexture?F.texSubImage3D(Ae,ue,we,Ze,Nt,Te,he,ye,xt,tn,vt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,ue,we,Ze,Nt,vt.width,vt.height,ye,xt,vt.data):F.texSubImage3D(Ae,ue,we,Ze,Nt,Te,he,ye,xt,tn,vt):T.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ue,we,Ze,Te,he,xt,tn,vt.data):T.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ue,we,Ze,vt.width,vt.height,xt,vt.data):F.texSubImage2D(F.TEXTURE_2D,ue,we,Ze,Te,he,xt,tn,vt);le.pixelStorei(F.UNPACK_ROW_LENGTH,dn),le.pixelStorei(F.UNPACK_IMAGE_HEIGHT,lt),le.pixelStorei(F.UNPACK_SKIP_PIXELS,Es),le.pixelStorei(F.UNPACK_SKIP_ROWS,nn),le.pixelStorei(F.UNPACK_SKIP_IMAGES,Jo),ue===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ae),le.unbindTexture()},this.initRenderTarget=function(T){Fe.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),le.unbindTexture()},this.resetState=function(){H=0,O=0,W=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Gi={s:new xn(.5,18,12),q:new xn(.5,12,8),l:new xn(.5,8,6),m:new xn(.5,14,5,0,Math.PI*2,Math.PI/2,Math.PI/2),b:new Qi(1,1,1),c:new ii(.5,.5,1,16),k:new dr(.5,1,10),p:new dr(.5,1,4),t:new ii(.32,.5,1,10),i:new co(.5,0),o:new Ls(.4,.12,6,14),h:new xn(.5,12,5,0,Math.PI*2,0,Math.PI/2)};Gi.r=new xn(.5,20,14);{let i=Gi.r.attributes.position,e=Gi.r.attributes.normal,t=n=>Math.sign(n)*Math.abs(n*2)**.5/2;for(let n=0;n<i.count;n++){let[s,r,o]=[i.getX(n),i.getY(n),i.getZ(n)],a=c=>Math.sign(c)*Math.abs(c*2)**1.6,l=new z(a(s),a(r),a(o)).normalize();i.setXYZ(n,t(s),t(r),t(o)),e.setXYZ(n,l.x,l.y,l.z)}}for(let i in Gi)Gi[i]=Gi[i].index?Gi[i].toNonIndexed():Gi[i];var Sr=new Ne,oh=new ct,r_=new bn,o_=new Mn,a_=new z,l_=new z,sp=new Ge,c_="#1b1330";function Kt(i,e=.045){let t=[],n=[],s=[],r=new z,o=new z,a=new Ne(c_);for(let[c,u,f=0,d=0,p=0,v=1,b=v,m=v,x=0,y=0,C=0,w]of i){let P=Gi[c],_=P.attributes.position,h=P.attributes.normal;Sr.set(u),oh.compose(a_.set(f,d,p),r_.setFromEuler(o_.set(x,y,C)),l_.set(v,b,m)),sp.getNormalMatrix(oh);let g=[],S=[],M=new Map;for(let A=0;A<_.count;A++){r.fromBufferAttribute(_,A);let L=r.toArray().map(B=>Math.round(B*500)).join();r.applyMatrix4(oh),o.fromBufferAttribute(h,A).applyMatrix3(sp).normalize(),g.push(r.clone()),S.push(o.clone());let R=M.get(L);R?R.add(o):M.set(L,o.clone()),g[A].key=L,t.push(r.x,r.y,r.z),n.push(o.x,o.y,o.z);let N=.86+.14*Math.max(0,o.y);s.push(Sr.r*N,Sr.g*N,Sr.b*N)}if(e&&!w)for(let A=0;A<g.length;A+=3)for(let L of[A,A+2,A+1]){let R=M.get(g[L].key),N=R.length()||1;t.push(g[L].x+R.x/N*e,g[L].y+R.y/N*e,g[L].z+R.z/N*e),n.push(0,-1,0),s.push(a.r,a.g,a.b)}}let l=new an;return l.setAttribute("position",new st(t,3)),l.setAttribute("normal",new st(n,3)),l.setAttribute("color",new st(s,3)),l.computeBoundingSphere(),l}var mt="#ffcb2e",cn=["#ffc79a","#c98a5b","#8d5a3a","#f3b58a"],qn=(i,e=.6)=>"#"+Sr.set(i).multiplyScalar(e*e).getHexString(),ai=(i,e=.5)=>"#"+Sr.set(i).lerp(new Ne("#fff"),e).getHexString(),hp=(i,e,t,n=.15,s=1.5)=>[-1,1].flatMap(r=>[["q","#fff",r*.21,s,.43,.36,.43,.2,0,r*.15,0],["q",i,r*.185,s-.01,.51,.23,.29,.1,0,0,0,1],["q","#140c24",r*.18,s-.01,.545,.145,.19,.07,0,0,0,1],["q","#fff",r*.18+.045,s+.065,.575,.08,.09,.04,0,0,0,1],...e?[["h",e,r*.21,s+.115,.42,.4,.34,.25,0,r*.15,-r*n,1]]:[],...t?[["r",t,r*.22,s+.31,.46,.32,.09,.1,0,r*.3,-r*n*1.3,1]]:[]]),rp=(i=1.2,e=.43,t=.34,n="#7a1230")=>[["m",n,0,i+.03,e,t,.32,.12,.12,0,0,1],["r","#fff",0,i+.02,e+.02,t*.86,.07,.08,.12,0,0,1],["q","#ff6b8a",0,i-.09,e+.012,t*.5,.08,.07,0,0,0,1]],Zl=(i="#ff7f8f",e=1.3)=>[-1,1].map(t=>["q",i,t*.36,e,.345,.17,.11,.08,0,t*.7,0,1]),op=(i,e)=>[["c",e.jambe||qn(i,.72),0,-.1,0,.3,.32,.3],["r",e.bottes||"#fff",0,-.25,.07,.38,.26,.54],["r",e.semelle||"#2b2540",0,-.36,.07,.4,.08,.57,0,0,0,1]],ap=(i,e,t)=>[["s",e.manche||i,0,-.1,.04,.34,.42,.34],["c",e.poignet||ai(i,.6),t*.02,-.24,.1,.3,.1,.3,.35],["s",e.main||e.peau,t*.03,-.36,.15,.35,.33,.35],["s",e.main||e.peau,-t*.1,-.3,.27,.13,.16,.13,0,0,0,1]],cs=(i,e)=>({body:{p:[0,0,0],g:[["r",e.torse||i,0,.7,0,.88,.78,.7],...e.tenue||[],...e.ceinture===null?[]:[["r",e.ceinture||"#2b2540",0,.43,0,.87,.13,.7],["r",mt,0,.43,.35,.2,.15,.06,0,0,0,1]],["s",e.peau,0,1.46,.02,1.06,.98,.96],...e.yeux||hp(e.iris||"#4a2a14",e.paup||qn(e.peau,.9),e.sourcil,e.air),...e.plus]},armL:{p:[-.52,.94,.05],g:ap(i,e,-1)},armR:{p:[.52,.94,.05],g:ap(i,e,1)},legL:{p:[-.21,.4,0],g:op(i,e)},legR:{p:[.21,.4,0],g:op(i,e)}}),ah=i=>[["s",i,-.53,1.44,0,.16,.24,.2],["s",i,.53,1.44,0,.16,.24,.2]],lh=(i,e,t,n,s)=>[0,1,2,3,4].map(r=>["p",i,e+Math.sin(r*1.257)*s*.3,t+Math.cos(r*1.257)*s*.3,n,s*.42,s*.62,s*.22,0,0,-r*1.257,1]),us=[["Requin",i=>cs(i,{peau:cn[0],iris:"#1f7ad0",sourcil:"#6b3d1f",ceinture:null,main:i,poignet:"#fff",tenue:[["s","#fff",0,.66,.17,.6,.66,.44,0,0,0,1]],plus:[["h",i,0,1.5,-.06,1.24,1.22,1.16],["s",i,0,1.34,-.2,1.2,1.04,.92],["s",i,0,2,.3,.86,.4,.78,.18],["q","#fff",-.33,2.08,.5,.15,.17,.1,0,0,0,1],["q","#fff",.33,2.08,.5,.15,.17,.1,0,0,0,1],["q","#140c24",-.33,2.08,.55,.08,.1,.06,0,0,0,1],["q","#140c24",.33,2.08,.55,.08,.1,.06,0,0,0,1],...[-2,-1,0,1,2].map(e=>["p","#fff",e*.155,1.83+Math.abs(e)*-.012,.6-Math.abs(e)*.05,.15,.19,.07,3.14,0,0,1]),["p",qn(i,.85),0,2.36,-.22,.18,.74,.7,-.4],["p",qn(i,.85),0,.72,-.6,.16,.9,.5,-1.2],...[-1,1].flatMap(e=>[0,1].map(t=>["b",qn(i,.7),e*.575,1.36-t*.02,.04-t*.13,.04,.24,.045,0,0,0,1])),...rp(1.19),...Zl()]})],["Cocotte",i=>cs(i,{peau:i,iris:"#e07a00",paup:qn(i,.8),sourcil:qn(i,.55),main:ai(i,.7),poignet:ai(i,.35),bottes:"#ff9b2f",jambe:"#ff9b2f",ceinture:null,tenue:[["s",ai(i,.75),0,.68,.16,.66,.68,.46,0,0,0,1],...[-1,0,1].map(e=>["s",ai(i,.4),e*.17,.92-Math.abs(e)*.03,.33,.22,.2,.12]),...[-1,0,1].map(e=>["s",e?i:ai(i,.4),e*.2,.82,-.46,.22,.66,.26,-.75,0,-e*.4])],plus:[["k","#ffb12f",0,1.35,.6,.34,.38,.22,1.45],["k","#e88a10",0,1.24,.53,.24,.26,.14,1.75],["s","#ff3048",0,2,.2,.2,.36,.28],["s","#ff3048",0,2.1,-.03,.22,.5,.32],["s","#ff3048",0,2,-.28,.2,.4,.28],["s","#ff3048",-.09,1.08,.5,.15,.26,.12],["s","#ff3048",.09,1.08,.5,.15,.26,.12],...Zl("#ff9aa8")]})],["Licorne",i=>cs(i,{peau:"#fff4fb",iris:"#8a4bff",paup:"#f3b8dc",main:"#fff4fb",poignet:mt,bottes:mt,ceinture:null,tenue:[...lh(mt,0,.72,.36,.34)],plus:[["k",mt,0,2.24,.24,.22,.74,.22,.28],...[0,1,2].map(e=>["c","#fff1b0",0,2.02+e*.16,.18+e*.046,.2-e*.045,.035,.2-e*.045,.28,0,0,1]),["s","#ffd0e6",0,1.23,.36,.64,.44,.4],["q","#c0608c",-.12,1.3,.55,.08,.06,.05,0,0,0,1],["q","#c0608c",.12,1.3,.55,.08,.06,.05,0,0,0,1],["m","#a02a5a",0,1.18,.53,.2,.16,.06,0,0,0,1],["s",i,-.1,2,.04,.5,.34,.5],["s",ai(i,.45),.12,1.94,-.2,.56,.42,.5],["s",i,0,1.72,-.46,.54,.5,.42],["s",ai(i,.45),0,1.36,-.52,.5,.5,.4],["s",i,0,1,-.48,.42,.46,.34],...[-1,1].flatMap(e=>[["k","#fff4fb",e*.4,1.98,.02,.24,.42,.16,0,0,-e*.4],["k","#ffb3d6",e*.395,1.95,.075,.13,.26,.08,0,0,-e*.4,1]]),...Zl("#ff9ac6",1.33)]})],["Viking",i=>cs(i,{peau:cn[3],iris:"#2a8f6a",sourcil:"#c9601a",air:.3,bottes:"#7a4b2a",main:"#8a5a34",poignet:"#f3e6cf",tenue:[["s","#f3e6cf",-.26,1,.04,.5,.26,.7],["s","#f3e6cf",.26,1,.04,.5,.26,.7],["b","#7a4b2a",0,.7,.345,.1,.5,.04,0,0,.7,1]],plus:[...ah(cn[3]),["h",i,0,1.66,-.02,1.16,.96,1.1],["c",mt,0,1.69,-.02,1.19,.13,1.13],["r",mt,0,1.93,.2,.13,.56,.62,-.35],["s",mt,-.42,1.69,.41,.1,.1,.1,0,0,0,1],["s",mt,.42,1.69,.41,.1,.1,.1,0,0,0,1],...[-1,1].flatMap(e=>[["c",mt,e*.58,1.9,0,.3,.12,.3,0,0,-e*1.1],["s","#fff3dc",e*.7,1.96,0,.3,.26,.26],["k","#fff3dc",e*.82,2.2,0,.24,.58,.24,0,0,-e*.12]]),["s","#ef7f22",0,1.06,.27,.84,.5,.5],["s","#ff9a3d",-.17,1.27,.5,.38,.17,.17,0,0,.3],["s","#ff9a3d",.17,1.27,.5,.38,.17,.17,0,0,-.3],["s",cn[3],0,1.37,.52,.2,.18,.18],...[-1,1].flatMap(e=>[["k","#ef7f22",e*.16,.8,.42,.2,.42,.2,3.14],["c",mt,e*.16,.82,.42,.17,.07,.17,0,0,0,1]])]})],["Cow-boy",i=>cs(i,{peau:cn[1],iris:"#3a7a2a",sourcil:"#3a2010",air:.28,bottes:"#8a5228",main:"#e8c9a0",poignet:"#8a5228",tenue:[["r","#8a5228",-.32,.72,.03,.3,.68,.72],["r","#8a5228",.32,.72,.03,.3,.68,.72],...lh(mt,.3,.8,.4,.22)],plus:[...ah(cn[1]),["s",qn(i,.92),0,1.84,.02,1.78,.16,1.56],["s",i,-.76,1.93,0,.36,.2,1.1,0,0,-.5],["s",i,.76,1.93,0,.36,.2,1.1,0,0,.5],["r",i,0,2.14,0,.86,.64,.78],["c","#4a2a14",0,1.95,0,.93,.13,.85],["r",mt,0,1.95,.42,.16,.13,.06,0,0,0,1],["s",cn[1],0,1.38,.52,.2,.17,.18],["s","#3a2010",-.14,1.26,.49,.3,.12,.13,0,0,.35],["s","#3a2010",.14,1.26,.49,.3,.12,.13,0,0,-.35],["m","#7a1230",0,1.18,.45,.2,.14,.08,.1,0,0,1],["s",ai(i,.3),0,1,.06,.84,.22,.76],["p",ai(i,.3),0,.84,.4,.5,.34,.16,3.14]]})],["Disco",i=>cs(i,{peau:cn[2],bottes:"#fff",semelle:mt,main:cn[2],poignet:mt,tenue:[["p",cn[2],0,.86,.33,.4,.5,.1,3.14,0,0,1],["p","#fff",-.2,.96,.36,.3,.34,.08,3.14,0,.4,1],["p","#fff",.2,.96,.36,.3,.34,.08,3.14,0,-.4,1],["q",mt,0,.76,.4,.16,.16,.06]],yeux:[["r","#fff",0,1.55,.47,.26,.09,.08],...[-1,1].flatMap(e=>[["c","#fff",e*.24,1.53,.46,.46,.1,.44,1.57,0,-e*.1],["c","#ff4fae",e*.24,1.53,.49,.35,.1,.33,1.57,0,0,1],["q","#ffd0ea",e*.24-.07,1.6,.54,.13,.07,.03,0,0,.6,1]])],plus:[["s",i,0,2.02,-.14,1.36,1,1.2],...[-1,1].flatMap(e=>[["s",i,e*.56,1.8,-.12,.72,.8,.86],["s",i,e*.34,2.22,-.02,.7,.56,.8],["s",qn(i,.88),e*.6,1.42,-.2,.46,.5,.6]]),["s",ai(i,.2),0,2.26,.14,.74,.46,.66],["r",mt,0,1.8,.44,.84,.1,.16],...lh("#fff",0,1.82,.54,.24),["s",cn[2],0,1.37,.5,.19,.16,.16],...rp(1.19,.42,.38)]})],["Pirate",i=>cs(i,{peau:cn[0],bottes:"#3a2a20",main:cn[0],poignet:mt,tenue:[["r","#fff",0,.74,.16,.34,.66,.42],["r",mt,-.21,.74,.345,.05,.5,.05,0,0,0,1],["r",mt,.21,.74,.345,.05,.5,.05,0,0,0,1],["s","#fff",0,1,.3,.3,.16,.2]],yeux:[...hp("#2f8dc0",qn(cn[0],.9),"#3a2010",.2).slice(6),["s","#1b1330",-.21,1.5,.44,.4,.42,.2,0,0,0,1],["b","#1b1330",0,1.66,.41,1.02,.06,.22,0,0,-.24,1]],plus:[...ah(cn[0]),["h",i,0,1.72,-.02,1.12,.8,1.06],["s",i,0,1.92,.4,1.36,.52,.26,-.2],["s",qn(i,.85),-.46,1.92,-.1,.3,.5,1,0,0,.3],["s",qn(i,.85),.46,1.92,-.1,.3,.5,1,0,0,-.3],["r",mt,0,1.74,.5,1.1,.06,.1,0,0,0,1],["q","#fff",0,2,.53,.26,.24,.1],["r","#fff",0,1.89,.54,.15,.1,.08,0,0,0,1],["q","#1b1330",-.055,2,.585,.07,.08,.03,0,0,0,1],["q","#1b1330",.055,2,.585,.07,.08,.03,0,0,0,1],["s",cn[0],0,1.37,.52,.2,.17,.18],["s","#3a2010",-.13,1.26,.48,.28,.1,.12,0,0,-.25],["s","#3a2010",.13,1.26,.48,.28,.1,.12,0,0,.25],["k","#3a2010",0,.98,.4,.24,.34,.2,3.14],["m","#7a1230",0,1.2,.455,.26,.2,.08,.1,0,0,1],["o",mt,.57,1.24,.04,.24,.24,.2,0,1.2],...Zl()]})],["Robot",i=>{let e=cs(i,{peau:"#e6edf8",main:"#e6edf8",poignet:i,manche:"#a4aec4",bottes:i,jambe:"#6a7590",ceinture:"#a4aec4",tenue:[["r","#1b1330",0,.78,.34,.5,.3,.06,0,0,0,1],["q","#ff4b6b",-.15,.78,.38,.1,.1,.05,0,0,0,1],["q","#ffe27a",0,.78,.38,.1,.1,.05,0,0,0,1],["q","#6dffd0",.15,.78,.38,.1,.1,.05,0,0,0,1]],yeux:[],plus:[["r","#1b1330",0,1.5,.4,.9,.62,.26,0,0,0,1],...[-1,1].flatMap(t=>[["q","#6dffd0",t*.2,1.57,.53,.2,.28,.06,0,0,0,1],["q","#fff",t*.2+.04,1.64,.56,.07,.08,.03,0,0,0,1],["c",i,t*.58,1.48,0,.46,.16,.46,0,0,1.57],["c","#e6edf8",t*.67,1.48,0,.24,.06,.24,0,0,1.57]]),["m","#6dffd0",0,1.36,.53,.3,.17,.05,0,0,0,1],["r",i,0,1.93,0,.7,.16,.66],["c","#6a7590",0,2.12,0,.1,.36,.1],["s","#ff4b6b",0,2.36,0,.28],["q","#fff",-.05,2.42,.1,.08,.08,.05,0,0,0,1]]});return e.body.g=e.body.g.map(t=>t[0]==="s"&&t[1]==="#e6edf8"&&t[5]>1?["r","#e6edf8",0,1.46,.02,1.1,.96,.92]:t),e}]],Er="#7b4a2c",Ql="#2a2636",lp=i=>[["s",Ql,0,-.12,.04,.44,.54,.44],["c","#fff",i*.02,-.32,.12,.34,.09,.34,.35],["s",Er,i*.03,-.46,.17,.4,.38,.4],["s",Er,-i*.12,-.39,.31,.15,.18,.15,0,0,0,1]],cp=i=>({body:{p:[0,0,0],g:[["r",Ql,0,.78,0,1.24,.92,.82],["p","#fff",0,.9,.4,.52,.62,.1,3.14,0,0,1],["p","#e3269a",0,.8,.46,.15,.52,.06,0,0,0,1],["q","#e3269a",0,1.08,.45,.15,.12,.1,0,0,0,1],["b","#4a4460",-.2,.92,.43,.1,.5,.05,0,0,-.38,1],["b","#4a4460",.2,.92,.43,.1,.5,.05,0,0,.38,1],["r","#5fe0ff",.4,.92,.42,.24,.15,.05,0,0,0,1],["r","#fff",.4,.92,.445,.16,.04,.03,0,0,0,1],["r","#15121e",0,.42,0,1.12,.13,.76],["r",mt,0,.42,.39,.22,.15,.06,0,0,0,1],["c",Er,0,1.18,0,.5,.24,.46],["s",Er,0,1.62,.02,1.02,1.08,.98],["s",Er,-.52,1.58,0,.17,.27,.2],["s",Er,.52,1.58,0,.17,.27,.2],["q","#c08a64",-.17,2.04,.24,.26,.12,.12,-.75,0,.35,1],...[-1,1].flatMap(e=>[["r","#0d0b14",e*.225,1.68,.46,.42,.3,.13,0,e*.18,-e*.05],["q","#6d7fa8",e*.225-.08,1.75,.53,.13,.05,.03,0,0,.5,1],["b","#0d0b14",e*.49,1.71,.22,.05,.06,.5,0,e*.08,0,1],["r","#24120a",e*.23,1.9,.43,.31,.08,.1,0,e*.3,e*.14,1]]),["r","#0d0b14",0,1.72,.51,.16,.06,.07,0,0,0,1],["s","#6a3e24",0,1.5,.52,.25,.2,.2],...i?[["m","#5a0f22",0,1.39,.42,.56,.52,.16,.15,0,0,1],["r","#fff",0,1.345,.455,.46,.085,.09,.1,0,0,1],["q","#ff6b8a",0,1.2,.43,.26,.1,.08,0,0,0,1]]:[["m","#5a0f22",0,1.4,.43,.56,.36,.14,.15,0,0,1],["m","#fff",0,1.385,.455,.48,.25,.12,.15,0,0,1]],["q","#8f5434",-.33,1.42,.34,.16,.14,.1,0,0,0,1],["q","#8f5434",.33,1.42,.34,.16,.14,.1,0,0,0,1],["s","#e6edf8",-.6,1.56,.06,.1],...[0,1,2,3,4].map(e=>["q","#e6edf8",-.6+e%2*.05,1.46-e*.08,.02-e*.03,.06,.07,.06,0,0,0,1])]},armL:{p:[-.7,1.02,.05],g:lp(-1)},armR:{p:[.7,1.02,.05],g:[...lp(1),["c","#3a3550",.03,-.42,.4,.13,.5,.13,1.3],["s",mt,.03,-.33,.68,.3]]},legL:{p:[-.25,.42,0],g:[["c",Ql,0,-.1,0,.36,.34,.36],["r","#0d0b14",0,-.29,.09,.42,.26,.58]]},legR:{p:[.25,.42,0],g:[["c",Ql,0,-.1,0,.36,.34,.36],["r","#0d0b14",0,-.29,.09,.42,.26,.58]]}}),up=new Map;function Io(i,e){let t=i+"|"+e,n=up.get(t);if(n)return n;let s=i==="kader"?cp(0):i==="kaderO"?cp(1):us[i][1](e);n={};for(let r in s)n[r]={geo:Kt(s[r].g,.045),p:s[r].p};return up.set(t,n),n}var Kl=i=>[["b",i,0,.4,0,.8,.78,.8],...[-1,1].flatMap(e=>[["b","#fff",e*.33,.4,0,.1,.82,.84,0,0,0,1],["b","#fff",0,.4+e*.33,0,.84,.1,.84,0,0,0,1]])],fp={tarte:()=>[["t","#e0a050",0,0,0,.682,.176,.682,3.14],["s","#fff",0,.13,0,.594,.264,.594],["s","#fff",.05,.24,0,.33,.22,.33],["s","#ff3b4e",0,.37,0,.165]],creme:()=>[["s","#fff",0,1.5,.4,.92,.74,.36,0,0,0,1],["s","#fff",-.36,1.76,.34,.36,.3,.3,0,0,0,1],["s","#fff",.4,1.3,.36,.4,.36,.3,0,0,0,1],["s","#fff7e0",.1,1.16,.46,.3,.4,.22,0,0,0,1],["s","#ff3b4e",.1,1.6,.6,.15,.15,.15,0,0,0,1],["q","#1b1330",-.2,1.56,.57,.1,.12,.06,0,0,0,1],["q","#1b1330",.26,1.6,.55,.1,.12,.06,0,0,0,1]],coffreBas:()=>[["b","#b5702f",0,.36,0,1.25,.7,.86],["b",mt,-.5,.36,0,.14,.74,.9],["b",mt,.5,.36,0,.14,.74,.9],["b",mt,0,.58,.44,.26,.3,.1],["b","#2a1a10",0,.72,0,1.05,.03,.7,0,0,0,1]],coffreHaut:()=>[["c","#c98040",0,0,.43,.86,1.25,.56,0,0,1.57],["c",mt,-.5,0,.43,.92,.14,.62,0,0,1.57],["c",mt,.5,0,.43,.92,.14,.62,0,0,1.57]],bombe:()=>[["s","#2b2540",0,.4,0,.7],["c","#4a4266",0,.76,0,.22,.14,.22],["c","#d8b070",.06,.9,0,.06,.3,.06,0,0,-.4],["i","#ff8a1f",.14,1.06,0,.24],["q","#fff",-.14,.5,.3,.12,.14,.08,0,0,0,1],["q","#fff",.14,.5,.3,.12,.14,.08,0,0,0,1]],blaster:()=>[["r","#ff8a1f",0,.02,.16,.2,.24,.62],["c","#fff",0,.04,.52,.15,.16,.15,1.57],["r","#5fe0ff",0,.2,.1,.15,.2,.3],["r","#2b2540",0,-.17,-.04,.15,.3,.17,.25]],bandeau:()=>[["c","#e3269a",0,1.53,.01,1.13,.3,1.05],["r","#ff8ac8",0,1.53,.5,.5,.12,.08,0,0,0,1],["p","#e3269a",-.2,1.42,-.62,.2,.5,.1,0,0,-.5],["p","#e3269a",.16,1.38,-.62,.2,.56,.1,0,0,.35]],lunettes:()=>[-1,1].flatMap(i=>[["r","#0d0b14",i*.24,1.53,.53,.44,.32,.13,0,i*.16,-i*.05],["q","#8fa3d8",i*.24-.08,1.6,.605,.13,.05,.03,0,0,.5,1]]).concat([["r","#0d0b14",0,1.57,.58,.16,.06,.07,0,0,0,1]]),caisse0:()=>[...Kl("#2fc95a"),["b","#fff",0,.9,0,.5,.14,.17],["b","#fff",0,.9,0,.17,.15,.5]],caisse1:()=>[...Kl("#ffb21f"),...[-1,0,1].map(i=>["c","#fff",i*.2,.96,0,.13,.26,.13]),...[-1,0,1].map(i=>["k","#ff3b4e",i*.2,1.16,0,.14,.18,.14])],caisse2:()=>[...Kl("#2f8dff"),["p","#ffe27a",-.1,.94,.06,.28,.5,.14,0,0,.5],["p","#ffe27a",.1,.94,-.06,.28,.5,.14,3.14,0,.5]],caisse3:()=>[...Kl("#a94bff"),["h","#8ff0ff",0,.84,0,.56,.56,.56],["s","#fff",-.1,1.06,.1,.12,.08,.12,0,0,0,1]],noeud:()=>[["s","#fff",0,0,0,.3],["k","#ff3b4e",0,-.34,0,.34,.5,.06,3.14]]};var ec="Tourn\xE9e G\xE9n\xE9rale !";var ch="L'Alog\xE8ne",dp={bienvenue:["BONSOIR et bienvenue \xE0 L'Alog\xE8ne ! Moi c'est Kader, \xE0 la porte, au micro, et dans vos c\u0153urs !","Ce soir, tout le monde est sur la liste ! M\xEAme {a}. J'ai v\xE9rifi\xE9 deux fois !","Entrez, entrez ! {a}, essuie tes pieds. {b}, essuie ton sourire, \xE7a va se corser !","D'habitude je garde la porte. Ce soir je garde les SCORES. Et je suis incorruptible !","L'Alog\xE8ne est ouvert, la lumi\xE8re est belle, et vous \xEAtes pr\xEAts \xE0 perdre. PARFAIT !"],roue:["La roue tourne ! \xC0 L'Alog\xE8ne, m\xEAme le hasard passe par moi !","Tourne, ma belle, tourne ! Je parle \xE0 la roue, {a}, calme-toi.","Accroche-toi \xE0 ton verre, {a}, \xE7a tourne !","Allez la roue, fais-moi r\xEAver ! Fais boire {a} !","J'ai fouill\xE9 la roue \xE0 l'entr\xE9e : elle n'est pas truqu\xE9e. Enfin, presque !","Qui va souffrir ? Moi je parie sur {a}. Un videur, \xE7a sent ces choses !","Suspense insoutenable ! Enfin, surtout pour {a}.","La roue d\xE9cide, moi je souris. Chacun son m\xE9tier !","{a}, arr\xEAte de souffler sur la roue, je te vois !"],tartes:["{a}, prends les tartes, vise les copains, et ne r\xE9fl\xE9chis pas trop. \xC7a, tu sais faire !","Distribution de cr\xE8me par {a} ! C'est moi qui r\xE9gale, c'est {a} qui nettoie !","TARTES \xC0 VOLONT\xC9 ! {a} contre tout le monde. \xC7a va coller, mes ch\xE9ris !"],coffre:["{a} cache une bombe et ment comme un arracheur de dents. Ne croyez RIEN !","Trois coffres, une bombe, et {a} avec un sourire suspect. J'ADORE !","Le bluff, {a}, c'est comme une fausse carte VIP : il faut juste avoir l'air s\xFBr de soi !"],degaine:["Tapez quand je dis \xC0 BOIRE, et seulement l\xE0 ! Je vous connais, je vais vous pi\xE9ger !","R\xE9flexes de chat ou r\xE9flexes de canap\xE9 ? On va le savoir tout de suite !","Le doigt au-dessus de l'\xE9cran, {a} ! Non, pas dans le nez. L'\xC9CRAN !"],vote:["L'heure des r\xE8glements de comptes ! Votez, d\xE9noncez, reniez vos amis !","Balance ton pote ! C'est anonyme, donc soyez M\xC9CHANTS !","Vous vous aimez bien ? Parfait. Dans trente secondes, c'est fini !"],corde:["\xC0 vos pouces ! {a} et {b} d'un c\xF4t\xE9, les victimes de l'autre. Ou l'inverse !","Tir \xE0 la corde ! Martelez l'\xE9cran comme s'il vous devait de l'argent !","On tire, on transpire, on \xE9vite de casser le t\xE9l\xE9phone. MARTELEZ !"],telepathie:["Une seule pens\xE9e pour deux cerveaux. Pour certains, \xE7a fera une moyenne !","On se connecte \xE0 son \xE9quipier, et on r\xE9pond PAREIL. Sans parler, {a}, je te vois !","T\xE9l\xE9pathie ! {a} et {b}, montrez-nous ce joli vide en commun !"],aveugle:["On coupe l'halog\xE8ne ! {a} n'y voit plus rien, et les autres retiennent leur souffle !","{a}, mets le bandeau et tends les bras ! Non, \xE7a c'est la lampe !","Plus de lumi\xE8re \xE0 L'Alog\xE8ne ! {a} cherche, les autres se font tout petits !"],pistolets:["On vide ses poches\u2026 et on REMPLIT ses pistolets ! Un seul debout \xE0 la fin !","Pistolets \xE0 mousse, caisses surprises, et z\xE9ro amiti\xE9 ! C'est parti !","Tout le monde contre tout le monde ! Je n'ai fouill\xE9 personne \xE0 l'entr\xE9e, expr\xE8s !"],pinte:["\xC0 vos pompes ! Je veux des pintes PARFAITES, comme si c'\xE9tait pour moi !","Une pinte, un trait, z\xE9ro excuse ! Et on ne l\xE8che pas le comptoir !","Atelier barman ! {a}, montre-leur que tu as rat\xE9 ta vocation !"],deborde:["{a} inonde le comptoir ! Une serpilli\xE8re, vite !","\xC7A D\xC9BORDE chez {a} ! La maison ne rembourse pas !","{a} a confondu la pinte et la piscine !","STOP, {a} ! Trop tard\u2026 Le carrelage a d\xE9j\xE0 bu !"],coupe:["PLANCHE AP\xC9RO ! On coupe droit, on coupe juste, et on garde ses doigts !","\xC0 vos couteaux ! {a}, ne mange pas la planche, on en a besoin !","Au pourcentage pr\xE8s ! Et non, \xAB \xE0 peu pr\xE8s la moiti\xE9 \xBB n'est pas une r\xE9ponse !"],tranche:["AU POURCENT PR\xC8S ! {a} a un compas dans l'\u0153il !","{a} coupe comme un horloger suisse ! Magnifique !","Quelle tranche, {a} ! Je te confie le saucisson du patron !"],boucher:["{a}, c'est une d\xE9coupe ou un accident ?","{a} a coup\xE9 les yeux ferm\xE9s, je ne vois que \xE7a !","La planche ap\xE9ro porte plainte contre {a} !"],soleil:["1, 2, 3, BARMAN ! {a} tourne le dos, et les verres se rapprochent des bouches !","On boit en douce ! {a}, surveille tes arri\xE8res, \xE7a glougloute !","Le jeu du comptoir ! {a} garde le bar, les trois autres font semblant d'\xEAtre sages !"],chope:["{b} chope {a} la bouche dans la mousse !","PRIS ! {a}, repose ce verre, tout le monde t'a vu !","{a} a bu une gorg\xE9e de trop ! Dehors !"],vide:["{a} a fini sa pinte dans le dos de {b} ! Quel talent !","Cul sec clandestin pour {a} ! {b} n'a rien vu !"],differences:["Les 7 diff\xE9rences ! Ouvrez les yeux, enfin ce qu'il en reste !","Deux affiches, sept erreurs ! L'imprimeur avait bu, lui aussi !","Cherchez bien ! {a}, non, tu ne vois pas double, c'est normal !"],chrono:["Le chrono INVISIBLE ! Comptez dans vos t\xEAtes, si elles comptent encore !","Je lance le chrono et je ne vous montre rien ! {a}, interdit de compter \xE0 voix haute !","Le temps file, et vous ne le voyez pas ! Comme tous les soirs, en somme !"],pilepoil:["{a} a aval\xE9 une horloge ! Pile dessus !","PILE POIL ! {a}, tu es engag\xE9 pour sonner minuit !","Au dixi\xE8me pr\xE8s, {a} ! M\xEAme ma montre est jalouse !"],horloge:["{a}, tu vis sur quel fuseau horaire ?","Avec {a}, minuit serait d\xE9j\xE0 pass\xE9 ! Ou jamais arriv\xE9 !","{a}, ton horloge interne r\xE9clame une r\xE9vision !"],sept:["SEPT SUR SEPT ! Vous avez des yeux de lynx !","Tout est trouv\xE9 ! Je peux renvoyer l'imprimeur !"],parfaite:["PINTE PARFAITE ! {a}, tu commences lundi !","Pile sur le trait, {a} ! J'ai la larme \xE0 l'\u0153il derri\xE8re mes lunettes !","{a} verse comme un robinet suisse ! Magnifique !"],sumo:["Le comptoir est \xE0 VOUS ! Pousse, charge, et regarde o\xF9 tu mets les pieds !","Sumo de comptoir ! La table r\xE9tr\xE9cit, votre dignit\xE9 aussi !","On monte sur la table ! D'habitude je l'interdis, profitez !"],videur:["{a}, ce soir tu prends MA place ! Personne n'entre, compris ?","Le plus beau m\xE9tier du monde ! {a} aux portes, les resquilleurs en face !","{a} garde l'entr\xE9e. Je regarde, je note, et je souris !"],refoule:["Pas ce soir, {a} ! {b} a l'\u0153il !","{a}, retour au trottoir ! La file, c'est derri\xE8re !","{b} bloque {a} ! J'ai la larme \xE0 l'\u0153il, quel talent !","{a}, avec ces baskets ? {b} dit non !","{b} dit \xAB c'est complet \xBB, {a} ! Il reste pourtant trois cents places !","{a} conna\xEEt le patron ? {b} s'en fiche, et le patron aussi !","{a}, ton nom n'est pas sur la liste. {b} vient de l'effacer !"],entre:["{a} est \xE0 l'int\xE9rieur ! Mais par o\xF9 ?!","Et {a} se faufile comme un courant d'air !","{a} passe les portes ! Le videur regardait ses chaussures !","{a} entre sans payer ! Je garde son manteau en otage !"],chute:["{b} \xE9jecte {a} ! Essuie la table en partant !","{a} vole ! {b}, tu ramasses !","Plouf, {a} ! {b} fait le m\xE9nage !"],seulchute:["{a} tombe sans l'aide de personne ! Du grand art !","{a} quitte la table par ses propres moyens !","Personne n'a touch\xE9 {a} ! M\xEAme la table s'excuse !"],attrape:["{b} attrape {a} ! Dans le noir, et du premier coup !","TOUCH\xC9 ! {a}, il fallait respirer moins fort !","{a}, la cachette \xE9tait pourtant excellente. Enfin, non !"],atchoum:["ATCHOUM g\xE9n\xE9ral ! {a}, l\xE0, tu n'as plus d'excuse !","Tout le monde \xE9ternue en ch\u0153ur ! On dirait une chorale enrhum\xE9e !","ATCHOUM ! Qui a mis du poivre dans la clim ? Pas moi !","\xC0 vos souhaits, tous ! {a}, \xE0 toi de jouer, \xE0 l'oreille !","Quelle discr\xE9tion, les cach\xE9s ! On vous entend depuis le parking !"],ko:["{b} sort {a} ! Direction le vestiaire !","{a} au tapis ! {b} n'a m\xEAme pas clign\xE9 des yeux !","Et PAF, {a} ! {b}, range \xE7a, on t'a vu !"],brule:["{a} tra\xEEne hors de la zone ! La r\xE8gle \xE9tait pourtant \xE9crite en ROUGE !","{a}, la piste est FERM\xC9E ! Tu veux un panneau plus grand ?","{a} prend la zone pour une suggestion !"],bonus:["{a} ouvre une caisse ! C'est No\xEBl \xE0 L'Alog\xE8ne !","Oh, {a} se sert ! Fais comme chez toi !","{a} d\xE9balle le colis ! C'\xE9tait pour le voisin, mais bon !","Une caisse pour {a} ! Promis, je n'ai pas regard\xE9 dedans !"],zone:["On ferme la piste ! Tout le monde AU MILIEU !","La zone r\xE9tr\xE9cit ! Serrez-vous, faites comme au comptoir !"],seul:["{a} contre le reste du monde ! Personne ne viendra t'aider !","{a}, te voil\xE0 en solo ! Comme moi \xE0 la porte un lundi soir !","La roue a parl\xE9 : {a}, tu joues sans filet !"],touche:["SPLATCH ! {a}, le dessert est offert par la maison !","Oh la belle tarte ! {a}, \xE7a te va \xE0 ravir !","{a} vient de go\xFBter la cr\xE8me. Alors, trop sucr\xE9 ?","{a}, on t'a dit d'esquiver, pas d'attraper !"],dehors:["{a}, je te raccompagne \xE0 la sortie ! Avec une serviette !","Deux tartes pour {a}, dessert termin\xE9 !","{a} quitte la piste ! C'\xE9tait court, c'\xE9tait nul, c'\xE9tait BEAU !"],rate:["{a}, tu vises qui, l\xE0 ? Le barman ?","Encore un tir dans le d\xE9cor, {a} ! \xC7a se paie, ce d\xE9cor !","{a} lance comme je chante : avec le c\u0153ur !"],annonce:["{a} dit que la bombe est {c}. Vrai ? Faux ? Moi, je m'\xE9loigne !","Oh le beau mensonge de {a} ! Ou la belle v\xE9rit\xE9. La bombe {c}, vraiment ?","{a} a jur\xE9 : {c} ! Regardez bien ses yeux !"],bouge:["{a} change d'avis ! La panique, c'est mon parfum pr\xE9f\xE9r\xE9 !","Tiens, {a} h\xE9site. \xC7a sent le flair en panne !","{a} change de coffre ! Chaises musicales, version explosive !"],tique:["Tic\u2026 tac\u2026 tic\u2026 tac\u2026 Derni\xE8re chance de changer !","Ouverture imminente ! Serrez les dents !"],fauxdepart:["FAUX D\xC9PART ! {a}, on respire, on relit, on se calme !","J'ai pas dit \xC0 BOIRE, {a} ! T'as soif \xE0 ce point ?","{a} tire sur un innocent ! Honteux ! J'adore !"],rapide:["{a} en {n} milli\xE8mes ! C'est un doigt ou un \xE9clair ?","Quel r\xE9flexe, {a} ! On dirait moi devant un buffet gratuit !","{a} d\xE9gaine en premier ! Les autres, vous dormiez ?"],verdict:["Le peuple a parl\xE9, {a} ! Et le peuple te conna\xEEt bien !","{a}, {n} voix contre toi ! Quelle belle amiti\xE9 !","Pas de surprise, c'est {a} ! M\xEAme ma grand-m\xE8re aurait vot\xE9 pareil !"],partage:["\xC9galit\xE9 ! Tout le monde trinque un peu, la d\xE9mocratie c'est magnifique !","Personne ne se met d'accord ! On dirait l'addition d'une table de douze !"],mene:["{t} prennent l'avantage ! Allez en face, on se r\xE9veille !","\xC7a tire du c\xF4t\xE9 des {u} ! Oh les pouces ! OH LES POUCES !","{t} arrachent tout ! Quelqu'un a mang\xE9 des \xE9pinards !"],serre:["C'est serr\xE9 ! Plus serr\xE9 que ma file d'attente un samedi soir !","Rien ne bouge ! Vous tirez ou vous posez pour la photo ?","Ni devant, ni derri\xE8re ! On dirait moi dans les bouchons !","\xC9galit\xE9 parfaite ! M\xEAme la corde s'ennuie !"],pareil:["M\xCAME R\xC9PONSE ! {a} et {b}, un seul cerveau pour deux !","Oh la connexion ! {a}, {b}, mariez-vous, je fais la s\xE9curit\xE9 !","{a} et {b} en parfaite harmonie ! J'ai une poussi\xE8re dans les lunettes !","{a} et {b}, vous partagez aussi le mot de passe ?","M\xEAme cerveau, {a} et {b} ! Qui le garde ce week-end ?"],different:["{a} et {b}, vous vous \xEAtes d\xE9j\xE0 rencontr\xE9s, au moins ?","Rat\xE9 ! {a} pense une chose, {b} fait autre chose, comme au bureau !","Z\xE9ro r\xE9seau entre {a} et {b} ! Red\xE9marrez la box !","{a} capte la 5G, {b} capte la radio !","Un ange passe entre {a} et {b}. Et il est bien seul !"],seulgagne:["{a} met tout le monde d'accord ! TROIS d'un coup, quel carnage !","Seul contre trois et \xE7a passe ! {a}, je t'embauche !","{a} a tout rafl\xE9 ! Les trois autres, vous \xE9tiez l\xE0 en spectateurs ?","{a} contre trois, et c'est les trois qu'il faut consoler !","Un contre trois, et {a} plie le match ! Vous trois, on en reparle au vestiaire !"],seulmoitie:["{a} boit {g}, et les \xE9limin\xE9s trois chacun ! Voil\xE0 ce que j'appelle un partage !","Du beau travail, {a}, mais pas fini ! {g} pour toi, trois par \xE9limin\xE9 !","{a} n'a pas eu tout le monde : {g} ! Les victimes, c'est trois chacune !"],seulperd:["{a}, un contre trois, et c'est le un qui coule ! {g} pour toi !","A\xEFe a\xEFe a\xEFe {a} ! Les trois n'ont fait qu'une bouch\xE9e de toi !","On applaudit {a} pour cette magnifique d\xE9faite ! {g} !","{a} voulait la vedette, {a} a eu l'addition ! {g} !","Trois contre un, c'est injuste ! Mais qu'est-ce que c'est dr\xF4le ! {g} pour {a} !"],gagne1:["{a} gagne ! Franchement, je ne m'y attendais pas DU TOUT !","Victoire pour {a} ! Un talent inutile, mais un talent !","{a} au sommet ! Profite, \xE7a ne durera pas !","Et c'est {a} qui l'emporte ! Le videur, c'est-\xE0-dire moi, est bluff\xE9 !","{a} gagne ! Vite, une photo, \xE7a n'arrivera peut-\xEAtre plus !","{a} en t\xEAte ! Je v\xE9rifie le r\xE8glement, par principe !"],perd1:["{a}, derni\xE8re place ! Mais premi\xE8re dans mon c\u0153ur ! {g} !","Bravo {a}, il fallait oser rater comme \xE7a ! {g} !","{a}, tu as brill\xE9. Comme une ampoule grill\xE9e ! {g} !","La d\xE9faite du jour est sign\xE9e {a} ! Un tonnerre d'applaudissements !","{a} finit en bas ! Au moins, la vue est d\xE9gag\xE9e ! {g} !","Tout le monde a gagn\xE9 quelque chose ! {a} a gagn\xE9 {g} !","{a}, on garde ta d\xE9faite au chaud pour les archives ! {g} !"],equipe:["Victoire de {a} et {b} ! Les autres, je vous garde un mouchoir !","{a} et {b}, duo de choc ! En face, duo de toc !","{a}, {b}, vous \xEAtes la plus belle paire depuis mes lunettes !","{a} et {b} gagnent ! En face, on cherche encore le mode d'emploi !","Carton plein pour {a} et {b} ! Les autres, la sortie est bien indiqu\xE9e !"],perdvote:["{a}, le verdict tombe : {g} ! Tu peux faire appel, mais c'est moi le juge !","Sentence pour {a} : {g} ! La cour se retire, avec des cacahu\xE8tes !","{a} paie sa r\xE9putation ! {g}, et aucun remboursement !"],perdvotes:["Plusieurs coupables ce soir ! Le tribunal de L'Alog\xE8ne ne ch\xF4me pas !","Tout le monde se d\xE9nonce ! Quelle belle ambiance de copropri\xE9t\xE9 !"],egalite:["\xC9GALIT\xC9 ! Donc tout le monde boit, c'est ma r\xE8gle et elle est g\xE9niale !","Match nul, et je p\xE8se mes mots ! {g} pour tout le monde !","\xC9galit\xE9 ! {g} chacun, et pas de jaloux !","Tout le monde pareil ! On se croirait sur une photo de classe ! {g} !"],personne:["Personne ne perd ?! C'est un bar ou une biblioth\xE8que, ici ?!","Z\xE9ro perdant ! Le patron va me tuer. Ah non, le patron c'est moi !"],plus2:["TOURN\xC9E G\xC9N\xC9RALE ! Deux gorg\xE9es pour tout le monde, sans exception !","La roue r\xE9gale ! Deux gorg\xE9es chacun, et on trinque en se regardant !","Deux pour tous ! \xC0 L'Alog\xE8ne, on ne laisse personne au sec !"],plus5:["L'ULTIME TOURN\xC9E ! Cinq gorg\xE9es pour tout le monde ! M\xEAme moi, je tremble !","CINQ POUR TOUS ! La roue a compl\xE8tement perdu la t\xEAte ! Prenez votre temps !"],quitte:["{a} tente le QUITTE OU DOUBLE ! La pi\xE8ce est en l'air !","Oh ! {a} joue sa dignit\xE9 \xE0 pile ou face !","{a} d\xE9fie le hasard ! Le hasard a d\xE9j\xE0 gagn\xE9 contre plus fort !"],quittegagne:["{a} GAGNE ! {g} \xE0 refiler \xE0 la victime de son choix !","La pi\xE8ce aime {a} ! {g} \xE0 offrir, choisis bien !"],quitteperd:["PERDU ! {a}, c'est doubl\xE9 : {g} !","La pi\xE8ce a parl\xE9, {a} ! {g}, et sans pleurer !","Double dose pour {a} ! {g} ! C'\xE9tait pourtant une si belle id\xE9e !"],cadeau:["{a}, tu as {g} \xE0 offrir ! Venge-toi, c'est permis !","Cadeau, {a} ! {g} \xE0 distribuer. Choisis bien tes ennemis !","{a}, un peu de g\xE9n\xE9rosit\xE9\u2026 avec le verre des AUTRES ! {g} !","{a}, {g} \xE0 placer ! Vise bien, et garde ton plus beau sourire !","Distribution, {a} ! {g}, et aucune obligation d'\xEAtre juste !","{a} tient la carafe ! {g} \xE0 servir, et tout le monde devient tr\xE8s gentil d'un coup !"],donne:["{a} offre un verre \xE0 {b} ! C'est beau, l'amiti\xE9 !","Oh {b}, {a} pense \xE0 toi ! Pas gentiment, mais \xE7a compte !","{a} vise {b} ! Je sens un vieux dossier l\xE0-dessous !","{a} paie sa tourn\xE9e \xE0 {b} ! Enfin, c'est moi qui paie, comme d'habitude !","{b}, un cadeau de {a} ! Sans ticket de caisse !","{a} n'oublie jamais {b}. Surtout quand il faut trinquer !","De {a} pour {b}, avec amour ! Et un tout petit peu de rancune !"],radin:["{a} n'offre rien ? Quelle classe. Ou quelle radinerie !","{a} range tout et ne dit rien. Quelle \xE9l\xE9gance, ou quel complot !","{a} \xE9pargne tout le monde ! Je note, c'est suspect !"],boire:["Allez, on l\xE8ve le coude ! Tranquillement, on n'est pas aux pi\xE8ces !","Sant\xE9 ! \xC0 la tienne, \xE0 la mienne, SURTOUT \xE0 la mienne !","C'est l'heure de la sanction liquide ! Petites gorg\xE9es, grand style !","Glou, glou, et on repose le verre avec \xE9l\xE9gance !","On trinque dans les yeux, sinon sept ans de mauvaises \xE9missions !","Levez vos verres, baissez vos exigences ! Sant\xE9 !","Une gorg\xE9e pour la route ! Enfin non, PAS pour la route. Pour le canap\xE9 !","\xC0 vos verres ! Et on ne renverse pas, c'est moi qui passe la serpilli\xE8re !","La note est sal\xE9e, la boisson est fra\xEEche ! On y va !","Buvez doucement, la soir\xE9e est longue et mes blagues aussi !","C'est la tourn\xE9e des perdants ! La plus fr\xE9quent\xE9e de L'Alog\xE8ne !","Tchin ! Eau, jus ou mousse, ici tous les verres entrent sans invitation !"],passe:["{a} passe son tour, et c'est tr\xE8s classe ! On continue !","Aucun souci {a}, ici on boit seulement si on en a envie !","{a} dit non, et si quelqu'un insiste, il voit avec moi ! La suite !"],soft:["{a} trinque sans alcool, et demain matin, qui rira ? {a} !","{a} au jus, la t\xEAte claire : le plus dangereux de la soir\xE9e !","Sant\xE9 {a} ! Sans alcool, mais pas sans panache !"],culsec:["STOP ! Avant le podium : {a} a le moins de points, donc CUL SEC DOR\xC9 ! Petit verre, hein !","Baissez l'halog\xE8ne\u2026 Tout en bas du classement : {a} ! Le CUL SEC DOR\xC9, c'est pour toi !","La maison n'oublie pas les derniers ! {a}, CUL SEC DOR\xC9 ! Un tout petit verre, et rien de fort !"],culsecs:["\xC9galit\xE9 tout en bas ! {a} : CUL SEC DOR\xC9, tous ensemble ! Petits verres, hein !","La derni\xE8re place se partage : {a} ! Alors le CUL SEC DOR\xC9 aussi !"],finale:["Derni\xE8re manche ! Apr\xE8s \xE7a, je rallume la lumi\xE8re et on voit vos t\xEAtes !","ULTIME manche avant la fermeture de L'Alog\xE8ne !"],podium:["C'est {a} qui gagne ! Carr\xE9 VIP \xE0 vie \xE0 L'Alog\xE8ne !","Le troph\xE9e est pour {a} ! Il est en plastique, mais le sourire est vrai !","{a}, tu entres dans la l\xE9gende ! Et sans faire la queue !"],aurevoir:["L'Alog\xE8ne ferme ! Buvez de l'eau, rentrez \xE0 pied, et envoyez un message en arrivant !","Celui qui conduit n'a pas bu, sinon Kader confisque les cl\xE9s ! Bonne nuit !"]},pp=["\xC0 POIRE !","\xC0 VOIR !","\xC0 CROIRE !","ABOYER !","\xC0 BOUDER !","BAIGNOIRE !","\xC0 BIENT\xD4T !","\xC0 BO\xCETE !","ARROSOIR !","\xC0 VALOIR !","BOUDOIR !","\xC0 BLOC !"],Lo="\xC0 BOIRE !",uh=["envoyer un message g\xEAnant \xE0 son patron","se perdre dans son propre quartier","pleurer devant une pub","survivre deux jours sur une \xEEle d\xE9serte\u2026 et pas trois","oublier l'anniversaire de son meilleur ami","rater son train en \xE9tant \xE0 la gare","manger la part des autres \xAB sans faire expr\xE8s \xBB","devenir c\xE9l\xE8bre pour une b\xEAtise","chanter faux avec une confiance totale","adopter douze chats","gagner au loto et perdre le ticket","se f\xE2cher pour un jeu de soci\xE9t\xE9","r\xE9pondre \xAB j'arrive \xBB depuis son lit","croire \xE0 une arnaque par SMS","parler \xE0 son ex \xE0 trois heures du matin","inventer une excuse absurde pour ne pas venir","finir la soir\xE9e \xE0 refaire le monde dans la cuisine","commander \xE0 manger alors que le frigo est plein","liker une photo d'il y a six ans","dire \xAB juste un verre \xBB et rentrer \xE0 l'aube","se faire virer d'un karaok\xE9","se tromper de mariage et rester quand m\xEAme","devenir ami avec un chauffeur de taxi","tricher \xE0 ce jeu","vendre ses amis pour une pizza","raconter deux fois la m\xEAme histoire ce soir","tomber amoureux d'une voix de GPS","faire un discours que personne n'a demand\xE9","lancer une entreprise compl\xE8tement idiote","se battre contre une oie et perdre","oublier o\xF9 sont ses cl\xE9s, dans sa main","s'endormir au cin\xE9ma et donner son avis sur le film","faire croire \xE0 tout le monde que \xE7a va","partir en vacances sans son passeport","devenir videur et prendre la place de Kader","dire un secret \xAB mais tu le r\xE9p\xE8tes pas \xBB","applaudir \xE0 la fin du film, seul","dire \xAB je connais un raccourci \xBB et doubler le trajet","se faire des amis dans la file d'attente des toilettes","rire \xE0 un enterrement","oublier le pr\xE9nom de quelqu'un pendant qu'il se pr\xE9sente","envoyer un message \xE0 la mauvaise personne","dormir dans le bus et finir au terminus","mettre du sel dans son caf\xE9 et le boire quand m\xEAme","finir la soir\xE9e chez des inconnus","partir sans payer, sans m\xEAme s'en rendre compte","faire tomber son t\xE9l\xE9phone dans les toilettes","se vanter d'un exploit qui n'a jamais eu lieu","acheter un truc inutile \xE0 deux heures du matin","rater un \u0153uf au plat","mettre le feu \xE0 la cuisine avec des p\xE2tes","se r\xE9concilier avec tout le monde apr\xE8s trois verres","annuler une soir\xE9e cinq minutes avant","arriver avec deux heures de retard et r\xE2ler parce qu'on a commenc\xE9 sans lui","survivre \xE0 un film d'horreur","crier dans un film d'horreur\u2026 au g\xE9n\xE9rique","s'inscrire \xE0 la salle et n'y aller qu'une fois","parler \xE0 un animal comme \xE0 un coll\xE8gue","gagner un proc\xE8s contre son grille-pain","devenir pr\xE9sident par accident","se faire arnaquer par un enfant de six ans","partir \xE0 l'autre bout du monde sur un coup de t\xEAte","se marier \xE0 Las Vegas sans pr\xE9venir personne","lire les messages et r\xE9pondre trois jours apr\xE8s","dire \xAB je g\xE8re \xBB juste avant la catastrophe","danser sur la table avant minuit","pleurer en disant \xAB je vous aime les gars \xBB","finir le plat de tout le monde au restaurant","se perdre avec le GPS allum\xE9","raconter la fin d'une s\xE9rie que personne n'a vue","mentir sur son \xE2ge pour une r\xE9duction","garder un secret\u2026 pendant quatre minutes","demander l'addition et filer aux toilettes","se faire recaler par Kader \xE0 l'entr\xE9e","n\xE9gocier avec un distributeur automatique","ouvrir un bar et boire tout le stock","r\xE9pondre \xE0 son patron en vacances","s'inviter \xE0 un barbecue chez les voisins","tomber en panne d'essence avec le voyant allum\xE9 depuis lundi","perdre au jeu et demander \xE0 changer les r\xE8gles","finir la bouteille que personne ne voulait","dire \xAB dernier verre \xBB cinq fois dans la soir\xE9e","perdre son t\xE9l\xE9phone et l'appeler avec son t\xE9l\xE9phone","s'endormir sur le tas de manteaux","prendre le contr\xF4le de la musique sans demander","mettre la m\xEAme chanson six fois de suite","arriver les mains vides et repartir avec une bouteille","finir la soir\xE9e en chaussettes","casser un verre et accuser le chat","parler politique \xE0 quatre heures du matin","envoyer un vocal de sept minutes en pleine nuit","inventer un cocktail imbuvable et le finir par fiert\xE9","danser tout seul quand la musique est coup\xE9e","vider le bol de chips avant l'arriv\xE9e des invit\xE9s","faire un barbecue \xE0 trois heures du matin","se resservir en disant \xAB juste un fond \xBB","commander une tourn\xE9e et dispara\xEEtre au moment de payer","devenir le meilleur ami de tout le bar","partir de la soir\xE9e sans dire au revoir \xE0 personne","mettre trente minutes \xE0 dire au revoir \xE0 tout le monde","ne se souvenir de rien et demander les photos","se faire afficher dans le groupe le lendemain","jurer \xAB plus jamais \xBB et ressortir le soir m\xEAme","tomber de sa chaise sans l\xE2cher son verre","draguer avec une phrase trouv\xE9e sur Internet","embrasser quelqu'un \xE0 minuit et oublier son pr\xE9nom","faire un c\xE2lin \xE0 tout le monde apr\xE8s deux verres","provoquer le videur et s'excuser aussit\xF4t","se croire discret en fouillant dans le frigo","renverser son verre sur le canap\xE9 et retourner le coussin","perdre au beer-pong contre un d\xE9butant","expliquer les r\xE8gles d'un jeu \xE0 boire sans les conna\xEEtre","tricher au jeu de la bouteille","lancer un \xAB action ou v\xE9rit\xE9 \xBB \xE0 cinq heures du matin","prendre le karaok\xE9 beaucoup trop au s\xE9rieux","faire un discours debout sur une chaise","oublier qu'on est dimanche et qu'on travaille demain","finir en after chez quelqu'un dont personne ne conna\xEEt le nom","dormir dans la baignoire et trouver \xE7a confortable","r\xE9veiller les voisins et les inviter \xE0 boire un verre","commander douze kebabs pour quatre personnes","pleurer sur une chanson de f\xEAte","appeler tout le monde \xAB chef \xBB en fin de soir\xE9e","ramener chez soi un c\xF4ne de chantier","se d\xE9guiser alors que la soir\xE9e n'est pas d\xE9guis\xE9e","m\xE9langer tous les fonds de bouteille \xAB pour go\xFBter \xBB","dire \xAB je suis pas bourr\xE9 \xBB en parlant \xE0 une plante","organiser une soir\xE9e tranquille et finir \xE0 quarante","s'enfermer dans les toilettes et appeler \xE0 l'aide","faire le m\xE9nage en pleine soir\xE9e"],hh=[["Il fait 40 degr\xE9s. Tu sautes dans\u2026","La piscine","La mer","Le frigo","La fontaine"],["Petit creux \xE0 3 h du matin","Kebab","P\xE2tes","C\xE9r\xE9ales","Fromage"],["Ton superpouvoir","Voler","Invisible","Lire dans les pens\xE9es","Arr\xEAter le temps"],["Le pire voisin","Le batteur","Le bricoleur","Le curieux","Le r\xE2leur"],["Sur une \xEEle d\xE9serte, tu prends\u2026","Un couteau","Un ami","Une guitare","De la cr\xE8me solaire"],["Animal de compagnie id\xE9al","Chien","Chat","Lama","Pieuvre"],["\xC0 l'ap\xE9ro, tu attaques\u2026","Les chips","Le saucisson","Les olives","Les tomates cerises"],["Zombies ! Tu te caches\u2026","Au supermarch\xE9","Dans la for\xEAt","Au sous-sol","Chez ta m\xE8re"],["Le meilleur moment du week-end","La grasse matin\xE9e","L'ap\xE9ro","Le brunch","Le canap\xE9"],["Au karaok\xE9, tu chantes\u2026","Un slow","Du rap","Un tube des ann\xE9es 80","Un g\xE9n\xE9rique de dessin anim\xE9"],["Tu gagnes un million. D'abord\u2026","Un voyage","Une maison","Une f\xEAte \xE9norme","Rien, tu te m\xE9fies"],["Garniture de pizza","Champignons","Chorizo","Quatre fromages","Ananas"],["Choisis une couleur","Rouge","Bleu","Vert","Jaune"],["Un chiffre au hasard","3","7","12","42"],["La pire corv\xE9e","La vaisselle","Le repassage","Les poubelles","Les toilettes"],["Moyen de transport r\xEAv\xE9","Montgolfi\xE8re","Moto","Dauphin","Jet priv\xE9"],["Au resto, tu craques pour\u2026","L'entr\xE9e","Le plat","Le dessert","Le pain gratuit"],["M\xE9tier de r\xEAve","Astronaute","Go\xFBteur de glaces","Pirate","Animateur t\xE9l\xE9"],["La saison parfaite","Printemps","\xC9t\xE9","Automne","Hiver"],["Que dis-tu \xE0 un extraterrestre ?","Bonjour","Une bi\xE8re ?","Au secours","Emm\xE8ne-moi"],["Le meilleur petit-d\xE9jeuner","Croissant","Tartines","\u0152ufs au bacon","Rien, je dors"],["Tu deviens invisible. D'abord\u2026","Espionner","Entrer au cin\xE9","Faire peur","Faire la sieste"],["Vacances id\xE9ales","Plage","Montagne","Grande ville","Mon canap\xE9"],["Le pire bruit","Le r\xE9veil","Le moustique","La perceuse","La craie"],["Un parfum de glace","Vanille","Chocolat","Fraise","Pistache"],["Dans un film, tu es\u2026","Le h\xE9ros","Le m\xE9chant","Le rigolo","Celui qui meurt en premier"],["Ta sauce pr\xE9f\xE9r\xE9e","Ketchup","Mayo","Barbecue","Samoura\xEF"],["Ton excuse pour un retard","Le m\xE9tro","Le r\xE9veil","Le chat","La v\xE9rit\xE9"],["Un sport \xE0 regarder","Foot","Tennis","Rugby","Curling"],["Que fait Kader le dimanche ?","Du tricot","De la muscu","La sieste","Des cr\xEApes"],["Que voler au bar de Kader ?","Le micro","Les lunettes","L'enseigne","Les cacahu\xE8tes"],["Le pire cadeau","Des chaussettes","Une bougie","Un aspirateur","Rien du tout"],["Une \xE9poque \xE0 visiter","Les dinosaures","Le Moyen \xC2ge","Les ann\xE9es 80","Le futur"],["Ton fromage","Comt\xE9","Camembert","Ch\xE8vre","Raclette"],["Au cin\xE9ma, tu prends\u2026","Pop-corn","Bonbons","Nachos","Rien, trop cher"],["Ta phobie","Araign\xE9es","Hauteur","Clowns","Lundi matin"],["Une plan\xE8te o\xF9 habiter","Mars","Saturne","Jupiter","La Terre, \xE7a va"],["Le meilleur jour","Vendredi","Samedi","Dimanche","Jour f\xE9ri\xE9"],["Tu ouvres un restaurant","Burgers","Sushis","Cr\xEApes","Tout au fromage"],["Un instrument","Guitare","Piano","Batterie","Triangle"],["En soir\xE9e, tu es\u2026","\xC0 la piste","Au buffet","Au balcon","D\xE9j\xE0 parti"],["Un jeu de soci\xE9t\xE9","Monopoly","Uno","Cluedo","Les \xE9checs"],["Le meilleur dessert","Tiramisu","Mousse au chocolat","Tarte aux pommes","Cr\xE8me br\xFBl\xE9e"],["Un lieu hant\xE9","Le grenier","La cave","L'\xE9cole","Le bureau"],["Tu appelles qui en premier ?","Ma m\xE8re","Mon meilleur ami","La police","Kader"],["Une forme","Rond","Carr\xE9","Triangle","\xC9toile"],["Un mot qui claque","Pamplemousse","Bagarre","Saperlipopette","Chaussette"],["Le pire plat de cantine","\xC9pinards","Choux de Bruxelles","Poisson pan\xE9","Endives"],["Ton surnom de catcheur","Le Marteau","La Tornade","Le Canap\xE9","Mamie Boum"],["Un moment pour chanter","Sous la douche","En voiture","En soir\xE9e","Jamais"],["Dans ton sac, toujours\u2026","Un chargeur","Des mouchoirs","\xC0 manger","Des miettes"],["Fast-food : tu prends\u2026","Un burger","Des nuggets","Des frites","Une salade, promis"],["Le pire moment pour rire","En r\xE9union","Chez le m\xE9decin","\xC0 la mairie","Au tribunal"],["Tu survis avec\u2026","Du pain","Du riz","Du chocolat","Des patates"],["Un animal pour la course","Gu\xE9pard","Autruche","Cheval","Escargot dop\xE9"],["Jeu t\xE9l\xE9 pr\xE9f\xE9r\xE9","Des chiffres","Des chansons","Des \xE9nigmes","Des chutes"],["Le bouton interdit. Tu\u2026","Appuies","Fuis","Demandes \xE0 un ami","Appuies deux fois"],["Une boisson sans alcool","Coca","Jus d'orange","Th\xE9 glac\xE9","Eau p\xE9tillante"],["Pile ou face ?","Pile","Face","La tranche","Je garde la pi\xE8ce"],["Une ville pour le week-end","Rome","Barcelone","Amsterdam","Londres"],["Pour impressionner, tu\u2026","Cuisines","Danses","Racontes une blague","Fais un tour de magie"],["Le truc qui dispara\xEEt toujours","Les briquets","Les chaussettes","Les stylos","Les amis au moment de payer"],["Meilleur alcool pour une soir\xE9e bourbier","Whisky","Vodka","Jet","Bi\xE8re"],["Le shot qui fait peur","Tequila","Absinthe","Rhum","Sambuca"],["Ton cocktail en terrasse","Mojito","Spritz","Pi\xF1a colada","Sex on the beach"],["Avec la vodka, tu mets\u2026","Jus d'orange","Boisson \xE9nergisante","Limonade","Rien du tout"],["La bi\xE8re parfaite","Blonde","Brune","Blanche","Ambr\xE9e"],["L'ap\xE9ro du Sud","Pastis","Ros\xE9","Bi\xE8re fra\xEEche","Vin blanc"],["Pour trinquer \xE0 minuit","Champagne","Shots","Bi\xE8re","Cidre"],["Le rem\xE8de contre la gueule de bois","De l'eau","Un burger","Dormir","Un caf\xE9"],["Le pire lendemain de soir\xE9e","Mal de t\xEAte","T\xE9l\xE9phone perdu","Compte vide","Photos g\xEAnantes"],["\xC0 4 h du matin, tu veux\u2026","Un kebab","Ton lit","Un after","Rentrer \xE0 pied"],["Le meilleur jeu \xE0 boire","Beer-pong","Le jeu du roi","Je n'ai jamais","Action ou v\xE9rit\xE9"],["La musique qui lance la soir\xE9e","Rap","Techno","Ann\xE9es 2000","Zouk"],["La chanson de fin de soir\xE9e","Un slow","C\xE9line Dion","Du Johnny","Les Lacs du Connemara"],["L'endroit o\xF9 finit toujours la soir\xE9e","La cuisine","Le balcon","Le canap\xE9","Le trottoir"],["Le premier \xE0 dormir est\u2026","Sur le canap\xE9","Dans la baignoire","Sur les manteaux","Assis"],["Tu apportes quoi \xE0 la soir\xE9e ?","Une bouteille","Des chips","Une enceinte","Rien, ma pr\xE9sence"],["L'invit\xE9 le plus relou","Celui qui crie","Le DJ impos\xE9","Celui qui pleure","Le philosophe"],["Th\xE8me de soir\xE9e d\xE9guis\xE9e","Ann\xE9es 80","Pirates","Super-h\xE9ros","Pyjama"],["Le meilleur endroit pour une f\xEAte","Une villa","La plage","Un bateau","Un garage"],["L'heure id\xE9ale pour rentrer","Minuit","3 heures","6 heures","Demain midi"],["Ton excuse pour ne pas sortir","Fatigu\xE9","Plus d'argent","Malade","D\xE9j\xE0 en pyjama"],["Ton style sur la piste","Le robot","Les bras en l'air","Le d\xE9hanch\xE9","Je garde les verres"],["Il n'y a plus de gla\xE7ons !","Petits pois surgel\xE9s","Boire ti\xE8de","Aller en acheter","Crise g\xE9n\xE9rale"],["Il n'y a plus d'alcool !","\xC9picerie de nuit","Chez le voisin","On passe \xE0 l'eau","Tout le monde rentre"],["La police sonne \xE0 la porte","Couper le son","Se cacher","Leur offrir \xE0 boire","Envoyer Kader"],["Le voisin se plaint du bruit","On s'excuse","On l'invite","On monte le son","On accuse la t\xE9l\xE9"],["Le verre de soir\xE9e","Gobelet rouge","Verre \xE0 pied","Chope","\xC0 la bouteille"],["L'objet vol\xE9 en fin de soir\xE9e","Un verre","Un briquet","Un panneau","Un nain de jardin"],["Le message regrett\xE9 le lendemain","\xC0 son ex","\xC0 son patron","\xC0 sa m\xE8re","Dans le groupe"],["\xC0 minuit, tu es\u2026","Sur la piste","Au bar","Aux toilettes","Au lit"],["Le plat de l'after","P\xE2tes au beurre","Pizza froide","Croque-monsieur","Nouilles instantan\xE9es"],["Le pire m\xE9lange","Vin et bi\xE8re","Whisky et lait","Pastis et coca","Tequila et ketchup"],["Le sujet de 5 h du matin","L'amour","Les extraterrestres","L'argent","Les vieux dossiers"],["Le meilleur pote de soir\xE9e","Le DJ","Le barman","Celui qui cuisine","Celui qui ram\xE8ne"],["Pour rentrer de soir\xE9e","Taxi","Bus de nuit","\xC0 pied","Dormir sur place"],["Le biscuit ap\xE9ro qui part en premier","Chips","Cacahu\xE8tes","Curly","Tuc"],["Le shot parfait est\u2026","Sucr\xE9","Acide","Tr\xE8s fort","En feu"],["Au bar, tu commandes\u2026","Une pinte","Un cocktail","Un verre de vin","Un soda"],["Le vin de ce soir","Rouge","Blanc","Ros\xE9","Le moins cher"],["Un gage pour le perdant","Chanter","Danser","Imiter Kader","Faire la vaisselle"],["Ta phrase de fin de soir\xE9e","Un dernier verre ?","Je vous aime","O\xF9 est ma veste ?","On mange quoi ?"],["Le meilleur soir pour sortir","Jeudi","Vendredi","Samedi","Tous les soirs"],["Le lieu des grandes discussions","Les toilettes","Le balcon","La cuisine","Le taxi"],["Pour s\xE9duire au bar, tu\u2026","Offres un verre","Fais une blague","Danses","Regardes tes pieds"],["L'animal que tu es en soir\xE9e","Le lion","Le paresseux","Le singe","Le hibou"],["Le pire moment de la soir\xE9e","L'addition","Les lumi\xE8res","Le m\xE9nage","Les au revoir"],["Tu te r\xE9veilles o\xF9 ?","Dans mon lit","Chez un inconnu","Dans le bus","Sous la table"],["La tenue de soir\xE9e","Chemise","Jean baskets","Tout en noir","Costume \xE0 paillettes"],["Une soir\xE9e sans Kader, c'est\u2026","Triste","Calme","Impossible","Moins cher"],["Le nom de notre \xE9quipe de f\xEAtards","Les Increvables","Les Assoiff\xE9s","Les Couche-tard","Les Sans-souci"]],mp=[["faux",2,"G\xE2chette Folle","Tire d'abord, lit apr\xE8s"],["voix",3,"Ennemi Public n\xB0 1","Balance officielle du groupe"],["creme",3,"Tarte Humaine","A tout pris en pleine face"],["bombe",2,"D\xE9mineur du Dimanche","S'assoit toujours sur la bombe"],["deb",2,"Tsunami du Comptoir","Verse d'abord, \xE9ponge apr\xE8s"],["tir",2,"Cow-boy du Comptoir","Tire plus vite que sa soif"],["pris",2,"Discr\xE9tion Z\xE9ro","Se cache comme un sapin de No\xEBl"],["donne",3,"Barman Sadique","Tr\xE8s g\xE9n\xE9reux avec le verre des autres"],["tape",150,"Pouces en Feu","Le t\xE9l\xE9phone a port\xE9 plainte"],["ment",1,"Menteur en S\xE9rie","Ne lui achetez pas de voiture"],["bu",7,"Gosier en Or","A soutenu l'\xE9conomie locale"],["pts",4,"Star du Plateau","Kader est jaloux"]],fh=["Capitaine Clair","Se souviendra de tout demain"],gp=[["Chameau du D\xE9sert","A travers\xE9 la soir\xE9e au sec"],["Meuble de Luxe","Discret mais d\xE9coratif"],["Myst\xE8re Ambulant","Personne n'a compris sa strat\xE9gie"],["Figurant Oscaris\xE9","\xC9tait l\xE0, promis"]],xp=["Baby Jo","Chatounette","Giga Chad","Poire","Testo"],dh=["Mandarines","Myrtilles"],li=i=>i+(i>1?" gorg\xE9es":" gorg\xE9e");var{PI:bp,sin:Tn,cos:Ai,sign:ph,abs:tc,min:mh,max:vp}=Math,Do=(i,e)=>Array.from({length:i},(t,n)=>e(n/i*2*bp)),Tr=(i,e=3)=>{for(;e--;)i=i.flatMap(([t,n],s)=>{let[r,o]=i[(s+1)%i.length];return[[t*.8+r*.2,n*.8+o*.2],[t*.2+r*.8,n*.2+o*.8]]});return i},Qt=(i,e,t)=>{i.fillStyle=e;for(let[n,s,r,o=1]of t)i.beginPath(),i.ellipse(n,s,r,r*o,0,0,7),i.fill()},hs=(i,e,t,n)=>{i.strokeStyle=e,i.lineWidth=t,i.lineCap="round";for(let[s,r,o,a]of n)i.beginPath(),i.moveTo(s,r),i.lineTo(o,a),i.stroke()},Ar=i=>Array.from({length:i},(e,t)=>[Tn(t*12.99)*.95,Tn(t*78.2+1)*.95]),fs=[{nom:"du saucisson",a:.2,c:"#b5423c",p:Do(64,i=>{let e=ph(Ai(i))*tc(Ai(i))**.55;return[e,ph(Tn(i))*tc(Tn(i))**.7*.3+.1*e*e]}),d:i=>{Qt(i,"#d9695c",Ar(40).map(([e,t])=>[e,t*.4+.05,.05,.7])),Qt(i,"#ffe3d6",Ar(34).map(([e,t])=>[t,e*.4+.05,.028])),hs(i,"#fff4",.05,[[-.75,-.13,.6,-.19]])}},{nom:"du biscuit \xE9toile",a:3,c:"#f0b04a",p:Tr(Do(10,i=>[Ai(i)*(_p(i)?.46:1),Tn(i)*(_p(i)?.46:1)]),3),d:i=>{Qt(i,"#ffd079",[[0,0,.42]]),Qt(i,"#fff6dd",Ar(38).map(([e,t])=>[e*.8,t*.8,.026]))}},{nom:"du fromage",a:3,c:"#ffd23f",p:Tr([[-1,.42],[1,.5],[1,-.5]],2),d:i=>{Qt(i,"#e8a81c",[[.55,.12,.15],[.05,.3,.1],[.75,-.2,.09],[-.35,.36,.06],[.3,-.02,.06],[.84,.36,.07]]),hs(i,"#fff5",.05,[[-.6,.2,.7,-.32]])}},{nom:"de la carotte",a:.25,c:"#ff8a1f",p:Tr([[-1,.02],[-.2,-.2],[.65,-.33],[.98,-.22],[.98,.22],[.65,.33],[-.2,.2]],3),d:i=>{hs(i,"#d9640a",.025,[[-.5,-.1,-.4,.02],[-.1,.16,-.02,.02],[.2,-.24,.28,-.08],[.5,.28,.56,.1],[.72,-.28,.78,-.1]]),hs(i,"#ffc07a",.05,[[-.3,-.1,.6,-.2]]),Qt(i,"#5fae3c",[[1,0,.07,2]])}},{nom:"du cornichon",a:.3,c:"#6fae3a",p:Do(72,i=>{let e=Ai(i),t=.27*(1+.09*Tn(e*13+(Tn(i)>0?1:3)));return[e,ph(Tn(i))*tc(Tn(i))**.8*t+.28*e*e-.1]}),d:i=>{Qt(i,"#4d8526",Ar(30).map(([e,t])=>[e*.9,.28*e*e*.8-.1+t*.2,.032])),hs(i,"#d6f0a0",.04,[[-.6,-.08,-.1,-.22],[.05,-.22,.3,-.2]])}},{nom:"du biscuit poisson",a:.6,c:"#f59a3c",p:Tr([[-1,0],[-.55,-.44],[.1,-.44],[.5,-.12],[1,-.48],[.86,0],[1,.48],[.5,.12],[.1,.44],[-.55,.44]],3),d:i=>{Qt(i,"#ffbf73",[[-.35,-.05,.3,.7]]),Qt(i,"#1b1330",[[-.62,-.12,.06]]),hs(i,"#c96d18",.035,[[-.75,.13,-.6,.2],[-.05,-.2,.02,0],[.02,0,-.05,.2],[.72,-.18,.86,-.24],[.72,.18,.86,.24]])}},{nom:"de la chips",a:3,c:"#f8cf57",p:Do(64,i=>{let e=1+.06*Tn(3*i+1)+.035*Tn(5*i);return[Ai(i)*e,Tn(i)*e*.66]}),d:i=>{hs(i,"#dba52c",.05,[-.7,-.42,-.14,.14,.42,.7].map(e=>[e-.1,-.7,e+.1,.7])),Qt(i,"#c4811c",Ar(16).map(([e,t])=>[e*.8,t*.5,.03]))}},{nom:"de la part de pizza",a:3,c:"#ffc93f",p:Tr([[-1,0],[.68,-.62],[.94,-.55],[1,0],[.94,.55],[.68,.62]],2),d:i=>{hs(i,"#c9803a",.3,[[.9,-.7,.96,0],[.96,0,.9,.7]]),Qt(i,"#d43c30",[[.42,-.22,.15],[.4,.26,.14],[-.12,.02,.14],[-.55,-.02,.08]]),Qt(i,"#3f9142",[[.12,-.24,.05,.6],[.14,.28,.05,.6],[.62,.02,.06,.6],[-.36,.1,.04]])}},{nom:"du biscuit c\u0153ur",a:3,c:"#c9813f",p:Do(64,i=>[16*Tn(i)**3/17,-(13*Ai(i)-5*Ai(2*i)-2*Ai(3*i)-Ai(4*i))/17]),d:i=>{Qt(i,"#e3a566",[[-.35,-.25,.35],[.35,-.25,.35],[0,.15,.4]]),Qt(i,"#5a2f14",Ar(22).map(([e,t])=>[e*.75,t*.6-.05,.05]))}},{nom:"de l'avocat",a:3,c:"#4c7a2c",p:Tr([[-1,-.12],[-.5,-.32],[.1,-.58],[.75,-.56],[1,0],[.75,.56],[.1,.58],[-.5,.32],[-1,.12]],3),d:i=>{Qt(i,"#d8e87a",[[.35,0,.54,.88],[-.3,0,.56,.42]]),Qt(i,"#8a5228",[[.4,0,.28]]),Qt(i,"#b97a45",[[.32,-.1,.09]])}}];function _p(i){return Math.round(i/bp*5)%2}function No(i,e){let t=fs[i],n=Ai(e),s=Tn(e),r=t.p.map(([b,m])=>[b*n-m*s,b*s+m*n]),o=r.map(b=>b[0]),a=r.map(b=>b[1]),l=mh(...o),c=vp(...o),u=mh(...a),f=vp(...a),d=mh(490/(c-l),212/(f-u)),p=640/2-d*(l+c)/2,v=172-d*(u+f)/2;return{n:i,a:e,k:d,cx:p,cy:v,q:r.map(([b,m])=>[p+b*d,v+m*d]),x0:p+l*d,x1:p+c*d}}var yp=i=>tc(i.reduce((e,[t,n],s)=>{let[r,o]=i[(s+1)%i.length];return e+t*o-r*n},0))/2;function Uo({q:i},e){let t=[];return i.forEach(([n,s],r)=>{let[o,a]=i[(r+1)%i.length];n<=e&&t.push([n,s]),n<=e!=o<=e&&t.push([e,s+(a-s)*(e-n)/(o-n)])}),t.length<3?0:yp(t)/yp(i)*100}function Mp(i,e){let t=i.x0,n=i.x1;for(let s=0;s<24;s++){let r=(t+n)/2;Uo(i,r)<e?t=r:n=r}return(t+n)/2}var gh=(i,e,t,n,s,r)=>{i.moveTo(e+r,t),i.arcTo(e+n,t,e+n,t+s,r),i.arcTo(e+n,t+s,e,t+s,r),i.arcTo(e,t+s,e,t,r),i.arcTo(e,t,e+n,t,r),i.closePath()};function u_(i,e){let t=fs[e.n],n=()=>{i.beginPath(),e.q.forEach(([s,r],o)=>o?i.lineTo(s,r):i.moveTo(s,r)),i.closePath()};i.save(),n(),i.fillStyle=t.c,i.fill(),i.clip(),i.save(),i.translate(e.cx,e.cy),i.rotate(e.a),i.scale(e.k,e.k),t.d(i),i.restore(),i.restore(),n(),i.lineJoin="round",i.lineWidth=7,i.strokeStyle="#1b1330",i.stroke()}function Sp(i,e,t,n,s){i.clearRect(0,0,640,330),i.fillStyle="#1b1330",i.beginPath(),gh(i,4,34,632,292,34),i.fill(),i.save(),i.beginPath(),gh(i,11,41,618,272,28),i.clip(),i.fillStyle="#c98b50",i.fillRect(0,0,640,330);for(let l=0;l<6;l++){i.fillStyle=l%2?"#d79a5e":"#c98b50",i.fillRect(0,41+l*46,640,46),i.strokeStyle="#a96c36",i.lineWidth=2.5;for(let c of[0,23])i.beginPath(),i.moveTo(0,41+l*46+c),i.bezierCurveTo(200,34+l*46+c+l%3*7,420,52+l*46+c-l%2*14,640,42+l*46+c),i.stroke()}i.restore();let r=(l,c)=>{i.save(),i.translate(c,0),i.beginPath(),l?i.rect(-80,0,t+80,330):i.rect(t,0,640,330),i.clip(),i.save(),i.translate(5,9),i.globalAlpha=.28,i.fillStyle="#1b1330",i.beginPath(),e.q.forEach(([u,f],d)=>d?i.lineTo(u,f):i.moveTo(u,f)),i.fill(),i.restore(),u_(i,e),i.restore()},o=n*17;r(1,-o),r(0,o);let a=n?6*n:0;(!n||n<1)&&(i.globalAlpha=n?1-n:1,i.strokeStyle="#1b1330",i.lineWidth=9,i.beginPath(),i.moveTo(t,40+a),i.lineTo(t,312),i.stroke(),i.strokeStyle="#fff",i.lineWidth=4,i.stroke(),i.fillStyle="#ff4b4b",i.strokeStyle="#1b1330",i.lineWidth=5,i.beginPath(),gh(i,t-15,3+a,30,50,12),i.fill(),i.stroke(),i.globalAlpha=1),i.font="30px Lilita, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=9,i.strokeStyle="#1b1330";for(let[l,c,u,f]of s)i.fillStyle=f,i.strokeText(l,c,u),i.fillText(l,c,u)}var Je="#1b1330",ge,wr=(i=2.5)=>{ge.lineWidth=i,ge.strokeStyle=Je,ge.lineJoin=ge.lineCap="round",ge.stroke()},gt=(i,e,t,n,s,r=3,o=2.5)=>{r=Math.min(r,n/2,s/2),ge.beginPath(),ge.moveTo(e+r,t),ge.arcTo(e+n,t,e+n,t+s,r),ge.arcTo(e+n,t+s,e,t+s,r),ge.arcTo(e,t+s,e,t,r),ge.arcTo(e,t,e+n,t,r),ge.closePath(),ge.fillStyle=i,ge.fill(),o&&wr(o)},qe=(i,e,t,n,s=1,r=2.5)=>{ge.beginPath(),ge.ellipse(e,t,n,n*s,0,0,7),ge.fillStyle=i,ge.fill(),r&&wr(r)},ht=(i,e,t=2.5)=>{ge.beginPath(),e.forEach(([n,s],r)=>r?ge.lineTo(n,s):ge.moveTo(n,s)),ge.closePath(),i&&(ge.fillStyle=i,ge.fill()),t&&wr(t)},Et=(i,e,...t)=>{ge.beginPath(),t.forEach(([n,s],r)=>r?ge.lineTo(n,s):ge.moveTo(n,s)),ge.lineCap=ge.lineJoin="round",ge.lineWidth=e,ge.strokeStyle=i,ge.stroke()},ds=(i,e,t,n,s,r,o)=>{ge.beginPath(),ge.arc(t,n,s,r,o),ge.lineCap="round",ge.lineWidth=e,ge.strokeStyle=i,ge.stroke()},xh=(i,e,t,n,s=2)=>ht(i,Array.from({length:10},(r,o)=>{let a=o%2?n*.45:n,l=o*Math.PI/5-Math.PI/2;return[e+Math.cos(l)*a,t+Math.sin(l)*a]}),s),vh=(i,e,t,n=30)=>{gt(i,e-7,62-n,14,n,4),gt(i,e-3,62-n-10,6,11,2),gt("#fff4d6",e-6,62-n+9,12,11,1,1.5),t?.(e,62-n+14.5)},zs=[{nom:"Le bar de Kader",fond(){ge.fillStyle="#5b2aa8",ge.fillRect(0,0,400,220),ge.fillStyle="#6a35bd";for(let i=0;i<10;i++)ge.fillRect(i*44,0,22,220);gt("#8a5228",14,62,172,8,2),gt("#b8733a",-5,150,410,80,2),gt("#ffcb2e",-5,145,410,10,2);for(let i=0;i<6;i++)gt("#a3622f",8+i*66,193,54,40,4,2);gt(Je,172,112,56,34,14),ht("#fff",[[190,113],[210,113],[200,136]],2),qe("#6b3f24",200,92,21,1.05),ds("#fff",4,200,97,9,.35,2.8)},e:[[345,34,19,i=>{qe("#fff4d6",345,34,17),i?Et(Je,3,[345,23],[345,34],[336,38]):Et(Je,3,[345,23],[345,34],[354,34])}],[232,24,20,i=>{gt(Je,205,10,54,26,6),ge.font="18px Lilita, sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.fillStyle="#8ff0ff",ge.fillText(i?"BRA":"BAR",232,24)}],[32,45,15,i=>{i||vh("#2fc95a",32)}],[66,45,15,i=>vh(i?"#2f8dff":"#ff4b4b",66,(e,t)=>qe("#1b1330",e,t,2.5,1,0))],[100,42,15,i=>vh("#ffb21f",100,(e,t)=>i?Et("#e3269a",3,[e-3,t],[e+3,t]):xh("#e3269a",e,t,5,0),36)],[152,52,24,i=>{for(let e of i?[136,154]:[134,152,170])ht("#dff4ff",[[e-8,40],[e+8,40],[e,52]],2),Et(Je,2,[e,52],[e,61]),Et(Je,2.5,[e-5,61],[e+5,61])}],[288,28,17,i=>{Et(Je,2.5,[288,0],[288,16]),i||(ge.globalAlpha=.28,ht("#ffe27a",[[276,30],[300,30],[318,88],[258,88]],0),ge.globalAlpha=1),ht("#ff8a1f",[[280,14],[296,14],[304,31],[272,31]]),i||qe("#fff3b0",288,33,5,.8,2)}],[368,94,24,i=>{gt("#ffcb2e",344,72,48,42,3),gt("#8fd8ff",349,77,38,32,1,2),ht("#fff",[[350,108],[364,88],[374,101],[380,94],[386,108]],2),i||qe("#ffb21f",378,85,4,1,1.5)}],[292,112,20,i=>{qe("#fff4d6",292,112,18),qe("#ff4b4b",292,112,12),qe("#fff4d6",292,112,7,1,1.5),qe("#2fc95a",292,112,3,1,0),i||(Et(Je,3,[292,112],[303,100]),ht("#2f8dff",[[301,97],[309,92],[307,102]],1.5))}],[200,126,13,i=>{i?ht("#ff5db1",[[197,116],[203,116],[206,137],[200,143],[194,137]],2):(ht("#ff5db1",[[200,120],[189,114],[189,127]],2),ht("#ff5db1",[[200,120],[211,114],[211,127]],2))}],[200,88,14,i=>{i?(qe("#8ff0ff",191,88,7.5),qe("#8ff0ff",209,88,7.5)):(gt(Je,183,82,15,11,3),gt(Je,202,82,15,11,3)),Et(Je,2.5,[197,86],[203,86])}],[118,128,18,i=>{if(gt("#ffab1a",107,112,22,33,3),ds(Je,4,131,128,8,-1.4,1.4),!i)for(let[e,t]of[[111,111],[118,108],[125,111]])qe("#fff",e,t,6,1,2)}],[160,173,18,i=>{qe("#e8f4ff",160,175,24,.42);for(let e of i?[150,160]:[146,157,168])qe("#c94a40",e,171,7,.8,2),qe("#ffd9cc",e-1,170,1.6,1,0),qe("#ffd9cc",e+3,172,1.4,1,0)}],[252,170,17,i=>{i||(Et(Je,2.5,[256,164],[262,147]),ht("#ff4b4b",[[262,146],[275,150],[261,155]],1.8));for(let e of[244,252,260])qe("#7fbf3a",e,165,5,.9,2);ht("#ff8a1f",[[236,168],[268,168],[262,182],[242,182]])}],[330,128,19,i=>{gt("#cfd6e6",324,118,12,28,3),gt("#cfd6e6",316,124,14,6,2),i?qe("#ffcb2e",330,108,8):gt("#ff4b4b",325,98,10,20,4)}],[368,170,16,i=>{gt("#fff4d6",361,166,14,18,3),Et(Je,2,[368,166],[368,161]),i||ht("#ff8a1f",[[368,146],[374,157],[368,162],[362,157]],2)}],[52,124,24,i=>{ds("#ff9d3c",6,76,133,i?9:10,i?0:3.4,i?2.4:6),qe("#ff9d3c",56,136,17,.6),qe("#ff9d3c",42,121,12),ht("#ff9d3c",[[32,114],[33,102],[41,110]],2),ht("#ff9d3c",[[44,110],[51,102],[52,114]],2),qe(Je,38,120,2,1,0),qe(Je,47,120,2,1,0),ds(Je,1.8,42.5,124,3,.3,2.8)}]]},{nom:"Vacances \xE0 la plage",fond(){ge.fillStyle="#7fd4ff",ge.fillRect(0,0,400,220),ge.fillStyle="#b5e8ff",ge.fillRect(0,55,400,40),gt("#2f8dff",-5,92,410,60,2);for(let i=0;i<9;i++)ds("#9fd0ff",2.5,20+i*46,118+i%2*12,8,3.4,6);ge.beginPath(),ge.moveTo(-5,146),ge.quadraticCurveTo(110,128,220,144),ge.quadraticCurveTo(320,156,405,138),ge.lineTo(405,230),ge.lineTo(-5,230),ge.closePath(),ge.fillStyle="#ffe0a0",ge.fill(),wr();for(let i=0;i<30;i++)qe("#e8bf74",i*67%400,158+i*29%58,1.4,1,0)},e:[[338,34,22,i=>{for(let e=0;e<10;e++){let t=e*.628;Et("#ffb21f",4,[338+Math.cos(t)*22,34+Math.sin(t)*22],[338+Math.cos(t)*28,34+Math.sin(t)*28])}qe("#ffcb2e",338,34,18),ds(Je,2.5,338,38,7,.3,2.8),i?(qe(Je,332,31,2.2,1,0),qe(Je,344,31,2.2,1,0)):(gt(Je,325,27,12,8,3),gt(Je,339,27,12,8,3),Et(Je,2,[325,29],[351,29]))}],[60,32,24,i=>{for(let[e,t,n]of i?[[48,36,11],[64,34,13]]:[[42,36,11],[58,29,14],[76,35,12]])qe("#fff",e,t,n,.85)}],[172,80,22,i=>{ht("#fff",[[172,52],[172,88],[150,88]]),ht(i?"#2fc95a":"#ff4b4b",[[176,58],[176,88],[194,88]]),ht("#8a5228",[[148,91],[198,91],[188,104],[156,104]])}],[232,32,19,i=>{for(let[e,t]of i?[[228,34]]:[[222,26],[242,38]])ds(Je,3,e-6,t+3,6.5,3.6,6),ds(Je,3,e+6,t+3,6.5,3.4,5.9)}],[268,78,21,i=>{ht("#7a4a9e",[[244,92],[261,66],[275,66],[292,92]]),ht("#ff6a2b",[[261,66],[275,66],[272,74],[268,70],[264,75]],1.8),i||(qe("#d8d2e8",268,57,6,.9,2),qe("#d8d2e8",276,48,5,.9,2))}],[38,106,19,i=>{let e=i?-1:1,t=n=>38+n*e;qe("#ffcb2e",38,112,17,.5),qe("#ffcb2e",t(8),98,9),ht("#ff8a1f",[[t(16),97],[t(25),100],[t(16),103]],2),qe(Je,t(10),96,2,1,0)}],[90,122,28,i=>{Et(Je,6,[104,108],[112,184]),Et("#fff4d6",3,[104,108],[112,184]),ht("#fff",[[62,134],[70,114],[86,103],[104,100],[122,104],[138,116],[146,136]]),ht("#ff4b8b",[[86,103],[104,100],[122,104],[118,136],[90,135]],2),i&&ht("#ff4b8b",[[62,134],[70,114],[77,108],[74,134]],2),qe("#ffcb2e",104,99,4,1,2)}],[160,194,25,i=>{if(ht("#2fc95a",[[134,180],[184,180],[192,208],[126,208]]),i)for(let[e,t]of[[145,188],[160,200],[175,188],[140,202],[180,202]])qe("#fff",e,t,3.5,1,0);else for(let e of[.3,.7])Et("#fff",5,[134-8*e+3,180+28*e],[184+8*e-3,180+28*e])}],[214,166,20,i=>{gt("#ff4b4b",196,158,38,24,3),gt("#fff",193,150,44,10,3),i?qe("#fff",215,170,6,1,2):xh("#fff",215,170,8)}],[250,200,20,i=>{for(let e of i?[1]:[-1,1])Et(Je,4,[250+e*11,200],[250+e*18,192]),qe("#ff6a2b",250+e*19,188,5.5);for(let e of[-1,1])Et(Je,2.5,[250+e*10,207],[250+e*17,211]);qe("#ff6a2b",250,203,13,.7),qe("#fff",245,195,3.5,1,1.8),qe("#fff",255,195,3.5,1,1.8),qe(Je,245,195,1.2,1,0),qe(Je,255,195,1.2,1,0)}],[366,104,27,i=>{Et(Je,13,[376,176],[370,140],[366,100]),Et("#b8733a",8,[376,176],[370,140],[366,100]);for(let[e,t]of[[334,92],[340,74],[366,68],[392,78],[398,98]])ge.beginPath(),ge.moveTo(366,98),ge.quadraticCurveTo((366+e)/2,t-14,e,t+12),ge.quadraticCurveTo((366+e)/2+2,t+4,366,98),ge.closePath(),ge.fillStyle="#2fa84a",ge.fill(),wr(2);i||(qe("#7a4a22",360,103,5.5,1,2),qe("#7a4a22",371,105,5.5,1,2))}],[274,158,17,i=>{qe("#fff",274,158,14),ht(i?"#ffcb2e":"#2f8dff",[[274,158],[263,149],[274,144],[285,149]],1.8),ht("#ff4b8b",[[274,158],[264,168],[274,172],[284,168]],1.8)}],[324,184,22,i=>{gt("#e8b860",304,180,40,26,2),gt("#e8b860",301,172,11,34,2),gt("#e8b860",336,172,11,34,2),gt("#e8b860",317,164,14,24,2),gt(Je,319,194,10,12,4,0),i||(Et(Je,2.5,[324,164],[324,148]),ht("#ff4b4b",[[324,148],[337,153],[324,158]],1.8))}],[28,196,17,i=>{i?(ht("#ffb6d9",[[28,208],[14,192],[20,183],[36,183],[42,192]]),Et(Je,1.8,[28,206],[24,185]),Et(Je,1.8,[28,206],[33,185])):xh("#ff8a1f",28,196,16,2.5)}],[78,200,17,i=>{for(let e of i?[78]:[70,86])qe("#2f8dff",e,200,6,1.9),Et("#fff",2.5,[e,192],[e-4,199]),Et("#fff",2.5,[e,192],[e+4,199])}],[380,196,17,i=>{ht("#ff9ad2",[[370,186],[392,186],[388,210],[374,210]]),Et(Je,2.5,[384,186],[390,172]),i||(ge.beginPath(),ge.arc(376,183,11,Math.PI,0),ge.closePath(),ge.fillStyle="#ffcb2e",ge.fill(),wr(2))}]]}];function Ep(i,e,t){ge=i,ge.clearRect(0,0,400,220),zs[e].fond(),zs[e].e.forEach(([,,,n],s)=>n(t.includes(s)))}function nc(i,e,t,n,s=1){let[r,o,a]=zs[e].e[t];for(let[l,c]of[[7,Je],[4,n]])i.beginPath(),i.arc(r,o,(a+3)*s,0,7),i.lineWidth=l,i.strokeStyle=c,i.stroke()}function _h(i,e,t,n){let s=-1,r=1e9;for(let o of e){let[a,l,c]=zs[i].e[o],u=Math.hypot(t-a,n-l);u<c+9&&u<r&&(r=u,s=o)}return s}var Me=(i,e)=>i+Math.random()*(e-i),An=i=>i[Math.random()*i.length|0],Un=i=>{i=[...i];for(let e=i.length-1;e>0;e--){let t=Math.random()*(e+1)|0;[i[e],i[t]]=[i[t],i[e]]}return i},it=[0,1,2,3],Xn=(i,e,t)=>Math.max(e,Math.min(t,i)),qt=i=>it.filter(e=>e!==i),ic=(i,e,t)=>{var r;let n=(r=i.vu)[e]||(r[e]=[]);n.length>=t.length&&(n.length=0);let s;do s=Math.random()*t.length|0;while(n.includes(s));return n.push(s),s},yh={solo:"1 contre 3",ffa:"Chacun pour soi",duo:"2 contre 2"},Dn=2.3,ci=-3.6,On=.9,h_=3.6,bh=.78,ko=1.045,Mh=["\xE0 gauche","au milieu","\xE0 droite"],wi=2.65,Vi=-4.3,Nn=2.3,Xt=-1,Hs={pistolets:[[-1.4,-2.7,.5],[1.4,-2.7,.5],[-1.4,.7,.5],[1.4,.7,.5],[0,-1,.5]],aveugle:[[-1.75,-1.1,.55],[1.6,-2.7,.6],[1.5,.9,.55]],videur:[[0,-.4,.45]]},Ri=[-1.15,1.15];var zo=5.2,f_={tartes:[Dn,ci,On],pistolets:[wi,Vi,Nn],aveugle:[wi,Vi,Nn],videur:[wi,-3.95,Nn]};function ks(i,e){let[t,n,s]=f_[i];for(let[r,o,a]of Hs[i]||[]){let l=e.x-r,c=e.z-o,u=Math.hypot(l,c),f=a+.34;if(u<f){let d=u>.001?f/u:1;e.x=r+(u>.001?l*d:f),e.z=o+c*d}}return e.x=Xn(e.x,-t,t),e.z=Xn(e.z,n,s),e}function Sh(i,e,t,n){let s=i.mg;for(let r of qt(i.seul)){if(r===e||!s.v[r])continue;let o=t.x-s.x[r],a=t.z-s.z[r],l=Math.hypot(o,a),c=.98-l;if(c<=0)continue;l<.01?(o=e<r?-1:1,a=0):(o/=l,a/=l);let u=Math.min(2.7,c*12.6)*n;t.x+=o*u,t.z+=a*u}return ks(i.jeu,t)}var sc=(i,e,t)=>{let n=i.mg,s=ks(i.jeu,{x:+t[0]||0,z:+t[1]||0});n.x[e]=s.x,n.z[e]=s.z},Oo=(i,e,t,n,s)=>{let r=i.mg,o=t-r.x[e],a=n-r.z[e],l=Math.hypot(o,a);return l>.06&&sc(i,e,[r.x[e]+o/l*Math.min(l,s),r.z[e]+a/l*Math.min(l,s)]),l},d_=(i,e,t,n,s)=>Hs[i].every(([r,o,a])=>{let l=n-e,c=s-t,u=Xn(((r-e)*l+(o-t)*c)/(l*l+c*c||1),0,1);return Math.hypot(e+l*u-r,t+c*u-o)>a+.08}),ft={tartes:{nom:"Tarte dans ta face",court:"TARTES",mode:"solo",duree:25,vif:!0,regle:(i,e)=>e===i.seul?"Touche l'\xE9cran l\xE0 o\xF9 la tarte doit tomber. Deux tartes par victime !":"Glisse ton doigt pour courir. Bloque les autres, \xE9vite les ronds rouges : deux tartes et tu sors !",init(i){let e={x:[0,0,0,0],z:[3.6,0,0,0],v:[2,2,2,2],p:[],cd:.54,id:0,lance:0,plouf:0};qt(i.seul).forEach((t,n)=>{e.x[t]=(n-1)*1.5,e.z[t]=-1.4}),e.z[i.seul]=3.6,i.mg=e,i.bot={}},vitesse:(i,e)=>e===i.seul||!i.mg.v[e]?0:h_,entree(i,e,t){let n=i.mg;if(e===i.seul||!n.v[e])return;let s=Xn(+t[0]||0,-Dn,Dn),r=Xn(+t[1]||0,ci,On);n.x[e]=s,n.z[e]=r},action(i,e,t){let n=i.mg;t.k!=="t"||e!==i.seul||n.cd>.08||(n.cd=.42,n.lance++,n.p.push([++n.id,Xn(+t.x||0,-Dn-.5,Dn+.5),Xn(+t.z||0,ci-.5,On+.5),bh]),i.ev(["lance",e]))},tick(i,e){let t=i.mg;t.cd=Math.max(0,t.cd-e);for(let n of t.p){if(n[3]-=e,n[3]>0)continue;let s=0;for(let r of qt(i.seul))t.v[r]&&Math.hypot(t.x[r]-n[1],t.z[r]-n[2])<ko&&(s=1,t.v[r]--,i.j[r].s.creme++,i.ev(["creme",r,n[1],n[2]]),i.dit(t.v[r]?"touche":"dehors",{a:r},"rire",1));s||(i.ev(["splat",n[1],n[2]]),++t.plouf%9===0&&i.dit("rate",{a:i.seul},"rire",1))}return t.p=t.p.filter(n=>n[3]>0),qt(i.seul).every(n=>!t.v[n])},bot(i,e,t){var u;let n=i.mg,s=(u=i.bot)[e]||(u[e]={x:n.x[e],z:n.z[e],t:0,r:Me(.5,.85)});if(s.t-=t,e===i.seul){if(s.t<0){s.t=Me(.45,.75);let f=qt(e).filter(d=>n.v[d]);if(f.length){let d=An(f),p=i.bot["p"+d]||[n.x[d],n.z[d]],v=Me(0,1.1);this.action(i,e,{k:"t",x:n.x[d]+(n.x[d]-p[0])*v+Me(-.5,.5),z:n.z[d]+(n.z[d]-p[1])*v+Me(-.5,.5)}),i.bot["p"+d]=[n.x[d],n.z[d]]}}return}if(!n.v[e])return;s.t<0&&(s.t=Me(.5,1.4),s.x=Me(-Dn,Dn),s.z=Me(ci,On));for(let f of n.p)if(f[3]<.5&&f[3]>.1&&(f[0]*7+e*3)%10<6&&Math.hypot(f[1]-n.x[e],f[2]-n.z[e])<1.1){let d=Math.atan2(n.z[e]-f[2],n.x[e]-f[1])||1;s.x=Xn(f[1]+Math.cos(d)*1.6,-Dn,Dn),s.z=Xn(f[2]+Math.sin(d)*1.6,ci,On),s.t=.4}let r=s.x-n.x[e],o=s.z-n.z[e],a=Math.hypot(r,o),l=Math.min(a,2.88*t),c=Sh(i,e,{x:n.x[e]+(a>.02?r/a*l:0),z:n.z[e]+(a>.02?o/a*l:0)},t);this.entree(i,e,[c.x,c.z])},fin:i=>Fo(i,e=>!i.mg.v[e])},coffre:{nom:"Le coffre pi\xE9g\xE9",court:"BLUFF",mode:"solo",duree:22,regle:(i,e)=>e===i.seul?"Cache la bombe dans un coffre, puis baratine tout le monde \xE0 voix haute !":"Une bombe est cach\xE9e dans un coffre. Assieds-toi sur un autre !",init(i){i.mg={e:"cache",t:5,b:-1,dit:-1,c:[-1,-1,-1,-1],tic:0},i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;s<0||s>2||(e===i.seul?n.e==="cache"&&t.k==="b"?(n.b=s,n.e="choix",n.t=10,i.ev(["cache"])):n.e==="choix"&&t.k==="dit"&&n.dit!==s&&(n.dit=s,i.dit("annonce",{a:e,c:Mh[s]},"choc",1)):t.k==="c"&&n.e==="choix"&&n.c[e]!==s&&(n.c[e]>=0&&i.dit("bouge",{a:e},"rire",1),n.c[e]=s,i.ev(["saut",e])))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="cache"&&t.t<=0)this.action(i,i.seul,{k:"b",n:Math.random()*3|0});else if(t.e==="choix"){if(!t.tic&&t.t<4&&(t.tic=1,i.dit("tique",{},"choc")),t.t<=0){for(let n of qt(i.seul))t.c[n]<0&&(t.c[n]=Math.random()*3|0);t.e="suspense",t.t=2.2,i.ev(["tambour"])}}else if(t.e==="suspense"&&t.t<=0){t.e="boum",t.t=2.6,i.ev(["boum",t.b]);for(let n of qt(i.seul))t.c[n]===t.b&&i.j[n].s.bombe++;t.dit>=0&&t.dit!==t.b&&i.j[i.seul].s.ment++}else if(t.e==="boum"&&t.t<=0)return!0},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(1.2,3)});s.t-=t,!(s.t>0)&&(s.t=Me(3,6),e===i.seul?this.action(i,e,{k:n.e==="cache"?"b":"dit",n:Math.random()*3|0}):n.e==="choix"&&(n.c[e]<0||Math.random()<.3)&&this.action(i,e,{k:"c",n:Math.random()*3|0}))},fin:i=>Fo(i,e=>i.mg.c[e]===i.mg.b)},aveugle:{nom:"Dans le noir",court:"NOIR",mode:"solo",duree:38,vif:!0,regle:(i,e)=>e===i.seul?"Tu ne vois rien ! Glisse ton doigt pour marcher, suis les atchoum et touche les trois autres.":"Ne te fais pas toucher ! Toutes les 5 secondes, vous \xE9ternuez tous et le chasseur vous rep\xE8re : bouge vite !",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],at:5};e.z[i.seul]=Xt;let t=Un([[-2.2,-3.8],[2.2,-4],[-2.2,1.8],[2.3,2.1],[0,-4]]);qt(i.seul).forEach((n,s)=>{[e.x[n],e.z[n]]=t[s]}),i.bot={}},vitesse:(i,e)=>i.mg.v[e]?e===i.seul?3.72:3.1:0,entree(i,e,t){i.mg.v[e]&&sc(i,e,t)},tick(i,e){let t=i.mg,n=i.seul;for(let s of qt(n))t.v[s]&&Math.hypot(t.x[s]-t.x[n],t.z[s]-t.z[n])<.7&&(t.v[s]=0,i.j[s].s.pris++,i.ev(["pris",s,t.x[s],t.z[s]]),i.dit("attrape",{a:s,b:n},"rire",1));if((t.at-=e)<=0){t.at=5;let s=qt(n).filter(r=>t.v[r]);i.bot.sons=[],s.forEach(r=>this.eternue(i,r)),Math.random()<.35&&i.dit("atchoum",{a:n},"rire",1)}return qt(n).every(s=>!t.v[s])},eternue(i,e){let t=i.mg,n=+(t.x[e]+Me(-.45,.45)).toFixed(2),s=+(t.z[e]+Me(-.45,.45)).toFixed(2);i.bot.sons.push([n,s]),i.bot[e]&&(i.bot[e].fuit=.5),i.ev(["atchoum",e,n,s])},bot(i,e,t){var l;let n=i.mg,s=(l=i.bot)[e]||(l[e]={x:n.x[e],z:n.z[e],t:Me(1,2),peur:1.6});if(s.t-=t,!n.v[e])return;if(e===i.seul){if(i.bot.sons?.length){let c=f=>Math.hypot(f[0]-n.x[e],f[1]-n.z[e]),u=i.bot.sons.sort((f,d)=>c(f)-c(d))[0];s.x=u[0]+Me(-.3,.3),s.z=u[1]+Me(-.3,.3),i.bot.sons=null,s.t=1.6}s.t<0&&(s.t=Me(1,1.8),s.x=Me(-wi,wi),s.z=Me(Vi,Nn)),Oo(i,e,s.x,s.z,3.42*t);return}let r=n.x[i.seul],o=n.z[i.seul],a=Math.hypot(n.x[e]-r,n.z[e]-o);if(s.fuit>0&&(s.fuit-=t)<=0&&(s.t=-1),s.t<0&&(a<s.peur||s.fuit<0)){s.fuit=0,s.t=Me(.25,.6),s.peur=Me(.85,1.9);let c=-99;for(let u=0;u<10;u++){let f=u*.628+Me(0,.6),d=ks("aveugle",{x:n.x[e]+Math.cos(f)*1.7,z:n.z[e]+Math.sin(f)*1.7}),p=Math.hypot(d.x-r,d.z-o)+Math.hypot((d.x+n.x[e])/2-r,(d.z+n.z[e])/2-o)-Math.max(0,Math.hypot(d.x,d.z-Xt)-2.3)*.5;p>c&&(c=p,s.x=d.x,s.z=d.z)}}Oo(i,e,s.x,s.z,2.9*t)},fin:i=>Fo(i,e=>!i.mg.v[e])},videur:{nom:"Le videur",court:"VIDEUR",mode:"solo",duree:26,vif:!0,regle:(i,e)=>e===i.seul?"Tu gardes les deux portes ! Glisse ton doigt et touche ceux qui essaient d'entrer.":"Faufile-toi par une des deux portes sans te faire toucher. Touch\xE9, tu repars du trottoir !",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],tp:[0,0,0,0],et:[0,0,0,0],n:0};e.z[i.seul]=-2.6,qt(i.seul).forEach((t,n)=>{e.x[t]=(n-1)*1.7,e.z[t]=Nn}),i.bot={}},vitesse:(i,e)=>!i.mg.v[e]||i.mg.et[e]>0?0:e===i.seul?3.025:2.75,entree(i,e,t){let n=i.mg;n.v[e]&&!(n.et[e]>0)&&(t[6]===void 0||t[6]===n.tp[e])&&sc(i,e,t)},tick(i,e){let t=i.mg,n=i.seul;for(let s of qt(n))t.v[s]&&(t.et[s]=Math.max(0,t.et[s]-e),Math.hypot(t.x[s]-t.x[n],t.z[s]-t.z[n])<.85&&t.z[s]<1.2?(i.ev(["refoule",s,t.x[s],t.z[s]]),t.z[s]=Nn,t.x[s]=Xn(t.x[s],-2.2,2.2),t.et[s]=1.1,t.tp[s]++,i.dit("refoule",{a:s,b:n},"rire",1)):t.z[s]<-3.72&&Ri.some(r=>Math.abs(t.x[s]-r)<.55)&&(t.v[s]=0,t.n++,i.ev(["entre",s]),i.dit("entre",{a:s},"fou",1)));return qt(n).every(s=>!t.v[s])},bot(i,e,t){var a;let n=i.mg,s=(a=i.bot)[e]||(a[e]={t:Me(0,.8),x:n.x[e],z:n.z[e],p:An(Ri)});if(s.t-=t,!n.v[e]||n.et[e]>0)return;let r=this.vitesse(i,e)*.92*t;if(e===i.seul){if(s.t<0){s.t=Me(.12,.3);let l=qt(e).filter(c=>n.v[c]&&!(n.et[c]>0)).sort((c,u)=>n.z[c]-n.z[u])[0];l!==void 0&&n.z[l]<.7?(s.x=n.x[l],s.z=n.z[l]-.15):(s.x=0,s.z=-2.8)}Oo(i,e,s.x,s.z,r);return}let o=Math.abs(n.x[i.seul]-s.p)>Ri[1];s.t<0&&(s.t=Me(.4,1),!o&&n.z[e]>-1.5&&(s.p=Math.random()<.6?-s.p:s.p),s.va=o||Math.random()<.35),Oo(i,e,s.p+(s.va?0:Me(-.5,.5)),s.va?-3.9:1,r)},fin:i=>Fo(i,e=>i.mg.v[e])},soleil:{nom:"1, 2, 3, barman !",court:"1, 2, 3",mode:"solo",duree:40,vif:!0,PINTE:13,ALERTE:.5,ATTENTE:2,LIBRES:3,regle:(i,e)=>e===i.seul?"Tu es le barman, de dos. Retourne-toi pour surprendre ceux qui boivent, et feinte autant que tu veux !":"Garde appuy\xE9 pour boire dans le dos du barman. Rel\xE2che avant qu'il se retourne ! Finis ta pinte pour gagner.",init(i){i.mg={b:"dos",t:0,c:0,n:0,d:[0,0,0,0],l:[0,0,0,0],h:[0,0,0,0],v:[1,1,1,1],g:0},i.bot={}},entree(i,e,t){e!==i.seul&&(i.mg.h[e]=t[2]?1:0)},action(i,e,t){let n=i.mg;t.k!=="r"||e!==i.seul||n.b!=="dos"&&n.b!=="feinte"||!t.f&&n.c>0||(n.b=t.f?"feinte":"tourne",n.t=this.ALERTE,i.ev(["tourne"]))},tick(i,e){let t=i.mg,n=qt(i.seul);if(t.t=Math.max(0,t.t-e),t.c=Math.max(0,t.c-e),t.t<=0&&t.b!=="dos"){let s=t.b;t.b=s==="tourne"?"regarde":"dos",t.t=s==="tourne"?1.5:0,s==="regarde"&&++t.n>=this.LIBRES&&(t.c=this.ATTENTE),t.b==="regarde"&&(t.g=.12,i.ev(["regarde"]))}t.b==="regarde"&&(t.g=Math.max(0,t.g-e));for(let s of n){if(!t.v[s]||t.d[s]>=1){t.l[s]=0;continue}t.l[s]=+Xn(t.l[s]+(t.h[s]?e/.2:-e/.13),0,1).toFixed(2),t.b==="regarde"&&!t.g&&t.l[s]>.35?(t.v[s]=0,i.j[s].s.pris++,i.ev(["chope",s]),i.dit("chope",{a:s,b:i.seul},"rire",1)):t.l[s]>=1&&(t.d[s]=Math.min(1,+(t.d[s]+e/this.PINTE).toFixed(4)),t.d[s]>=1&&(i.ev(["vide",s]),i.dit("vide",{a:s,b:i.seul},"fou",1)))}return n.every(s=>!t.v[s]||t.d[s]>=1)},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(.3,1.5),b:""});if(e===i.seul){if(n.b!=="dos"){s.t=n.b==="feinte"?Me(.2,1.6):Me(.7,3.8);return}(s.t-=t)<0&&this.action(i,e,{k:"r",f:n.c>0||Math.random()<.3?1:0});return}s.b!==n.b&&(s.b=n.b,s.t=n.b==="dos"?Me(.15,.7):Me(.24,.68)),(s.t-=t)<0&&(n.h[e]=n.b==="dos"?1:0)},fin:i=>Fo(i,e=>!i.mg.v[e])},degaine:{nom:"D\xE9gaine !",court:"D\xC9GAINE",mode:"ffa",duree:50,regle:()=>`Tape d\xE8s que tu lis \xAB ${Lo} \xBB. Pas avant, et pas pour autre chose. Trois duels !`,init(i){i.mg={n:0,pts:[0,0,0,0]},this.duel(i)},duel(i){let e=i.mg;e.r=[null,null,null,null],e.file=Un(pp).slice(0,1+Math.random()*4|0),e.e="vide",e.t=Me(1.2,2),e.txt="",e.k=(e.k||0)+1,e.der=null,i.bot={}},action(i,e,t){let n=i.mg;if(t.k!=="d"||t.n!==n.n||n.r[e]!==null||n.e==="bilan")return;let s=Math.round(+t.ms);s>=0?n.e==="vrai"&&(n.r[e]=Math.max(80,s),i.ev(["tir",e])):(n.r[e]=-1,i.j[e].s.faux++,i.ev(["faux",e]),i.dit("fauxdepart",{a:e},"rire",1))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="vrai"&&t.r.every(n=>n!==null)&&(t.t=Math.min(t.t,0)),t.e!=="bilan"&&t.r.every(n=>n===-1)&&(t.t=0,t.e="vrai"),!(t.t>0))if(t.e==="vide")t.k++,t.file.length?(t.txt=t.file.pop(),t.e="faux",t.t=Me(.9,1.5)):(t.txt=Lo,t.e="vrai",t.t=3,i.ev(["vrai"])),t.c=Math.random()*4|0;else if(t.e==="faux")t.txt="",t.k++,t.e="vide",t.t=Me(.35,1.1);else if(t.e==="vrai"){t.r=t.r.map(s=>s??9999);let n=it.filter(s=>t.r[s]>0&&t.r[s]<9999).sort((s,r)=>t.r[s]-t.r[r]);n.forEach((s,r)=>t.pts[s]+=3-r),it.forEach(s=>{t.r[s]===-1&&t.pts[s]--}),t.e="bilan",t.t=3,t.der=n,n.length&&i.dit("rapide",{a:n[0],n:t.r[n[0]]},"fou",1)}else{if(++t.n>=3)return!0;this.duel(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(.3,.75),f:Math.random()<.13});n.r[e]===null&&(n.e==="faux"&&s.f&&this.action(i,e,{k:"d",n:n.n,ms:-1}),n.e==="vrai"&&(s.t-=t)<0&&this.action(i,e,{k:"d",n:n.n,ms:3e3-n.t*1e3}))},fin:i=>rc(i.mg.pts)},pinte:{nom:"La pinte parfaite",court:"PINTE",mode:"ffa",duree:48,regle:()=>"Garde le doigt appuy\xE9 pour verser, l\xE2che pile sur le trait. Trois pintes : le plus gros \xE9cart au total perd, et si \xE7a d\xE9borde, tu bois !",init(i){i.mg={n:0,ec:[0,0,0,0],deb:[0,0,0,0]},this.pinte(i)},pinte(i){let e=i.mg;e.v=[null,null,null,null],e.c=+Me(.6,.9).toFixed(3),e.d=[3.4,2,2.8][e.n],e.o=e.n===2?1:0,e.e="verse",e.t=10,e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.v;t.k!=="p"||t.n!==n.n||n.e!=="verse"||n.v[e]!==null||!(s>=0)||(n.v[e]=Math.min(1,s),s>=1?(n.deb[e]++,i.j[e].s.deb++,i.ev(["deborde",e]),i.dit("deborde",{a:e},"rire",1)):i.ev(["pose",e]))},DEBORDE:.5,ecart(i,e){return i.v[e]>=1?this.DEBORDE:Math.abs(i.v[e]-i.c)},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="verse"&&t.v.every(n=>n!==null)&&(t.t=Math.min(t.t,.7)),!(t.t>0))if(t.e==="verse"){t.v=t.v.map(s=>s??0),t.der=[...it].sort((s,r)=>this.ecart(t,s)-this.ecart(t,r)),it.forEach(s=>{t.ec[s]=+(t.ec[s]+this.ecart(t,s)*100).toFixed(1)}),t.e="bilan",t.t=4;let n=t.der[0];i.ev(["tournee",n]),this.ecart(t,n)<.012&&i.dit("parfaite",{a:n},"fou",1)}else{if(++t.n>=3)return!0;this.pinte(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(.8,3)+n.c*n.d,v:n.c+(Me(-1,1)+Me(-1,1))*[.07,.1,.13][n.n]});n.e==="verse"&&n.v[e]===null&&(s.t-=t)<0&&this.action(i,e,{k:"p",n:n.n,v:Math.max(.05,s.v)})},fin(i){let e=i.mg,t=Ap(e.ec);return it.forEach(n=>{e.deb[n]&&(t.perd[n]=Math.min(3,(t.perd[n]||0)+e.deb[n]))}),t}},coupe:{nom:"La planche ap\xE9ro",court:"AP\xC9RO",mode:"ffa",duree:55,regle:()=>"Glisse le couteau, puis coupe ! La part de GAUCHE doit faire pile le pourcentage demand\xE9. Trois planches : le plus gros \xE9cart au total perd !",init(i){i.mg={n:0,ec:[0,0,0,0]},this.planche(i)},planche(i){let e=i.mg;e.f=ic(i,"c",fs),e.a=+Me(-fs[e.f].a,fs[e.f].a).toFixed(3);do e.c=Math.round(Me(22,78));while(Math.abs(e.c-50)<3);e.k=[null,null,null,null],e.v=[null,null,null,null],e.e="coupe",e.T=e.t=[14,11,9][e.n],e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.x;t.k!=="c"||t.n!==n.n||n.e!=="coupe"||n.k[e]!==null||!(s>=0&&s<=640)||(n.k[e]=+s.toFixed(1),n.v[e]=+Uo(No(n.f,n.a),s).toFixed(1),i.ev(["tranche",e]))},ecart:(i,e)=>i.v[e]===null?80:Math.abs(i.v[e]-i.c),tick(i,e){let t=i.mg;if(t.t-=e,t.e==="coupe"&&t.v.every(n=>n!==null)&&(t.t=Math.min(t.t,1.8)),!(t.t>0))if(t.e==="coupe"){t.der=[...it].sort((r,o)=>this.ecart(t,r)-this.ecart(t,o)),it.forEach(r=>{t.ec[r]=+(t.ec[r]+this.ecart(t,r)).toFixed(1)}),t.e="bilan",t.t=4.5;let n=t.der[0],s=t.der[3];i.ev(["tournee",n]),this.ecart(t,n)<1?i.dit("tranche",{a:n},"fou",1):t.v[s]!==null&&this.ecart(t,s)>14&&i.dit("boucher",{a:s},"rire",1)}else{if(++t.n>=3)return!0;this.planche(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(2.5,6)});n.e==="coupe"&&n.k[e]===null&&(s.t-=t)<0&&this.action(i,e,{k:"c",n:n.n,x:Mp(No(n.f,n.a),Xn(n.c+(Me(-1,1)+Me(-1,1))*9,5,95))})},fin:i=>Ap(i.mg.ec)},chrono:{nom:"Le chrono invisible",court:"CHRONO",mode:"ffa",duree:50,regle:()=>"On te donne un temps. Le chrono part, puis dispara\xEEt apr\xE8s 1 seconde ! Appuie quand tu penses que le temps est atteint. Trois manches, et le dernier boit 2 gorg\xE9es.",init(i){i.mg={n:0,ec:[0,0,0,0]},this.temps(i)},MAX:6,temps(i){let e=i.mg;e.c=[An([4,5,6]),An([7,8,9,10]),An([3.5,6.5,8.5,11])][e.n],e.k=[null,null,null,null],e.e="annonce",e.t=4,e.der=null,i.bot={}},action(i,e,t){let n=i.mg,s=+t.v;t.k!=="t"||t.n!==n.n||n.e!=="court"||n.k[e]!==null||!(s>=0)||(n.k[e]=+Math.min(n.c+this.MAX,s).toFixed(2))},ecart:(i,e)=>+Math.abs(i.k[e]-i.c).toFixed(2),tick(i,e){let t=i.mg;if(t.t-=e,t.e==="court"&&t.k.every(n=>n!==null)&&(t.t=Math.min(t.t,.8)),!(t.t>0))if(t.e==="annonce")t.e="court",t.t=t.c+this.MAX;else if(t.e==="court"){t.k=t.k.map(r=>r??t.c+this.MAX),it.forEach(r=>{t.ec[r]=+(t.ec[r]+this.ecart(t,r)).toFixed(2)}),t.der=[...it].sort((r,o)=>this.ecart(t,r)-this.ecart(t,o)),t.e="bilan",t.t=4.2;let n=t.der[0],s=t.der[3];i.ev(["tournee",n]),this.ecart(t,n)<=.1?i.dit("pilepoil",{a:n},"fou",1):this.ecart(t,s)>2&&i.dit("horloge",{a:s},"rire",1)}else{if(++t.n>=3)return!0;this.temps(i)}},bot(i,e){var s;let t=i.mg;if(t.e!=="court"||t.k[e]!==null)return;let n=(s=i.bot)[e]||(s[e]={v:Math.max(.5,t.c*(1+(Me(-1,1)+Me(-1,1))*.13))});t.c+this.MAX-t.t>=n.v&&this.action(i,e,{k:"t",n:t.n,v:n.v})},fin(i){let e=i.mg.ec,t=Math.max(...e),n=Math.min(...e);return{...t===n?Bo():{perd:Object.fromEntries(it.filter(r=>e[r]===t).map(r=>[r,2])),gagne:it.filter(r=>e[r]===n),net:1},v:e.map(r=>-r),lb:e.map(r=>r.toFixed(2).replace(".",",")+" s")}}},differences:{nom:"Les 7 diff\xE9rences",court:"7 DIFF",mode:"ffa",duree:30,regle:()=>"Deux affiches, 7 diff\xE9rences, 20 secondes. Touche-les avant les autres : une diff\xE9rence trouv\xE9e est prise ! Le dernier boit 2 gorg\xE9es.",init(i){let e=ic(i,"a",zs);i.mg={s:e,d:Un(zs[e].e.map((t,n)=>n)).slice(0,7),q:Array(7).fill(null),pts:[0,0,0,0],e:"cherche",t:20},i.bot={}},action(i,e,t){let n=i.mg,s=n.d.indexOf(t.n|0);t.k!=="d"||n.e!=="cherche"||s<0||n.q[s]!==null||(n.q[s]=e,n.pts[e]++,i.ev(["trouve",e,n.d[s]]),n.q.every(r=>r!==null)&&i.dit("sept",{},"fou",1))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="cherche")(t.t<=0||t.q.every(n=>n!==null))&&(t.e="bilan",t.t=3.5);else if(t.t<=0)return!0},bot(i,e,t){var o;let n=i.mg,s=(o=i.bot)[e]||(o[e]={t:Me(3,11)});if(n.e!=="cherche"||(s.t-=t)>0)return;s.t=Me(5,12);let r=n.d.filter((a,l)=>n.q[l]===null);r.length&&this.action(i,e,{k:"d",n:An(r)})},fin(i){let e=i.mg.pts,t=Math.min(...e),n=Math.max(...e);return t===n?{...Bo(),v:e}:{v:e,perd:Object.fromEntries(it.filter(s=>e[s]===t).map(s=>[s,2])),gagne:it.filter(s=>e[s]===n),net:n>=4}}},vote:{nom:"Balance ton pote",court:"VOTE",mode:"ffa",duree:60,regle:()=>"Qui est le plus capable de\u2026 ? Vote en secret. Le plus vot\xE9 boit !",init(i){i.mg={n:0,tot:[0,0,0,0]},this.question(i)},question(i){let e=i.mg;e.q=uh[ic(i,"v",uh)],e.v=[-1,-1,-1,-1],e.e="vote",e.t=14,i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;t.k!=="v"||n.e!=="vote"||s<0||s>3||s===e||(n.v[e]<0&&i.ev(["urne",e]),n.v[e]=s)},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="vote"&&t.v.every(n=>n>=0)&&(t.t=Math.min(t.t,.6)),!(t.t>0))if(t.e==="vote"){t.c=[0,0,0,0];for(let r of t.v)r>=0&&t.c[r]++;let n=Math.max(...t.c),s=n?it.filter(r=>t.c[r]===n):[];t.top=s,t.c.forEach((r,o)=>{i.j[o].s.voix+=r}),s.forEach(r=>{t.tot[r]+=n}),t.e="bilan",t.t=5,i.ev(["verdict",...s]),s.length===1?i.dit("verdict",{a:s[0],n},"rire",1):i.dit("partage",{},"rire",1)}else{if(++t.n>=2)return!0;this.question(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(1.5,5)});n.e==="vote"&&n.v[e]<0&&(s.t-=t)<0&&this.action(i,e,{k:"v",n:An(qt(e))})},fin(i){let e=i.mg.tot,t={};return it.forEach(n=>{e[n]&&(t[n]=Math.min(3,Math.ceil(e[n]/2)))}),{perd:t,v:e.map(n=>-n),lb:e.map(n=>n+(n>1?" votes":" vote")),gagne:it.filter(n=>!e[n])}}},pistolets:{nom:"Dernier debout",court:"PISTOLETS",mode:"ffa",duree:48,vif:!0,regle:()=>"Glisse pour courir, rel\xE2che pour tirer : la vis\xE9e est automatique. Ramasse les caisses !",init(i){i.mg={x:[-2.2,2.2,-2.2,2.2],z:[-3.9,-3.9,1.9,1.9],v:[8,8,8,8],a:[0,0,0,0],p:[],c:[],bo:it.map(()=>[0,0,0]),o:[0,0,0,0],ko:0,id:0,nc:2,r:9};let e=Un(it),t=i.mg;t.x=e.map(n=>t.x[n]),t.z=e.map(n=>t.z[n]),i.bot={}},vitesse:(i,e)=>i.mg.v[e]<=0?0:i.mg.bo[e][1]>0?4.4:3.2,entree(i,e,t){i.mg.v[e]>0&&sc(i,e,t)},blesse(i,e,t){let n=i.mg;if(!(n.v[e]<=0)){if(n.bo[e][2]>0){n.bo[e][2]--,i.ev(["pare",e]);return}n.v[e]--,i.ev(["balle",e]),!(n.v[e]>0)&&(n.o[e]=++n.ko,n.bo[e]=[0,0,0],i.ev(["ko",e]),t>=0?(i.j[t].s.tir++,i.dit("ko",{a:e,b:t},"fou",1)):i.dit("brule",{a:e},"rire",1))}},tick(i,e){var r,o;let t=i.mg,n=it.filter(a=>t.v[a]>0),s=this.duree-i.left;for(let a of n){let l=(r=i.bot)[o="h"+a]||(r[o]={x:t.x[a],z:t.z[a],im:0,cd:Me(.3,.6),b:0}),c=t.bo[a];c[0]=Math.max(0,c[0]-e),c[1]=Math.max(0,c[1]-e);let u=t.x[a]-l.x,f=t.z[a]-l.z;if(l.x=t.x[a],l.z=t.z[a],Math.hypot(u,f)>.012?(l.im=0,t.a[a]=Math.atan2(u,f)):l.im+=e,l.cd-=e,l.im>.1){let d=-1,p=99;for(let v of n)if(v!==a){let b=Math.hypot(t.x[v]-t.x[a],t.z[v]-t.z[a])+(d_("pistolets",t.x[a],t.z[a],t.x[v],t.z[v])?0:6);b<p&&(p=b,d=v)}if(d>=0){let v=t.a[a]=Math.atan2(t.x[d]-t.x[a],t.z[d]-t.z[a]);if(l.cd<=0){l.cd=1.05;for(let b of c[0]>0?[-.2,0,.2]:[0])t.p.push([++t.id,t.x[a]+Math.sin(v)*.45,t.z[a]+Math.cos(v)*.45,+(v+b+Me(-.16,.16)).toFixed(3),a]);i.ev(["feu",a])}}}for(let d of t.c)d[4]<=0&&!d[5]&&Math.hypot(d[2]-t.x[a],d[3]-t.z[a])<.68&&(d[5]=1,d[1]===0?t.v[a]=Math.min(10,t.v[a]+3):d[1]===3?c[2]=2:c[d[1]-1]=7,i.ev(["bonus",a,d[1]]),Math.random()<.5&&i.dit("bonus",{a},"fou",1));Math.hypot(t.x[a],t.z[a]-Xt)>t.r&&(l.b+=e)>1.1&&(l.b=0,this.blesse(i,a,-1))}for(let a of t.p)for(let l=0;l<2&&a[4]>=0;l++){if(a[1]+=Math.sin(a[3])*zo*e/2,a[2]+=Math.cos(a[3])*zo*e/2,Math.abs(a[1])>wi+.5||a[2]<Vi-.5||a[2]>Nn+.5||Hs.pistolets.some(([c,u,f])=>Math.hypot(a[1]-c,a[2]-u)<f)){a[4]=-1;break}for(let c of n)if(c!==a[4]&&t.v[c]>0&&Math.hypot(a[1]-t.x[c],a[2]-t.z[c])<.4){this.blesse(i,c,a[4]),a[4]=-1;break}}t.p=t.p.filter(a=>a[4]>=0);for(let a of t.c)a[4]=Math.max(0,a[4]-e);if(t.c=t.c.filter(a=>!a[5]),(t.nc-=e)<=0&&(t.nc=3.2,t.c.length<3)){let a;for(let l=0;l<9&&(a={x:Me(-2.3,2.3),z:Me(Vi+.4,Nn-.4)},ks("pistolets",a),!(Math.hypot(a.x,a.z-Xt)<t.r-.3));l++);t.c.push([++t.id,Math.random()*4|0,+a.x.toFixed(2),+a.z.toFixed(2),.9,0])}return s>24&&(t.r===9&&(t.r=4.3,i.dit("zone",{},"choc",1),i.ev(["zone"])),t.r=Math.max(1,t.r-e*.19)),it.filter(a=>t.v[a]>0).length<=1},bot(i,e,t){var o;let n=i.mg,s=(o=i.bot)[e]||(o[e]={t:Me(.2,.8),va:1,x:Me(-2,2),z:Me(-3,1)});if(n.v[e]<=0)return;s.t-=t;let r=Math.hypot(n.x[e],n.z[e]-Xt)>n.r-.3;if((s.t<0||r&&!s.va)&&(s.va=!s.va||r?1:0,s.t=s.va?Me(.4,1):Me(.6,1.5),s.va)){let a=n.c[0];r?(s.x=Me(-.6,.6),s.z=Xt+Me(-.8,.8)):a&&Math.random()<.6?(s.x=a[2],s.z=a[3]):(s.x=Me(-wi,wi),s.z=Me(Vi,Nn))}s.va&&Oo(i,e,s.x,s.z,this.vitesse(i,e)*.9*t)},fin(i){let e=i.mg;return rc(it.map(t=>e.v[t]>0?10+e.v[t]:e.o[t]))}},sumo:{nom:"Sumo de comptoir",court:"SUMO",mode:"ffa",duree:40,vif:!0,pousse:!0,regle:()=>"Glisse pour avancer, rel\xE2che pour CHARGER ! Pousse les autres hors de la table, elle r\xE9tr\xE9cit.",init(i){let e=i.mg={x:[0,0,0,0],z:[0,0,0,0],v:[1,1,1,1],vx:[0,0,0,0],vz:[0,0,0,0],ch:[0,0,0,0],o:[0,0,0,0],ko:0,r:2.75};Un(it).forEach((t,n)=>{e.x[t]=Math.sin(n*Math.PI/2+.78)*1.7,e.z[t]=Xt+Math.cos(n*Math.PI/2+.78)*1.7}),i.bot={}},entree(i,e,t){i.mg.v[e]&&this.manche(i,e,+t[4]||0,+t[5]||0)},manche(i,e,t,n){var a,l;let s=i.mg,r=(a=i.bot)[l="s"+e]||(a[l]={x:0,z:0,lx:0,lz:-1}),o=Math.hypot(t,n);o>1&&(t/=o,n/=o),o>.3&&(r.lx=t/Math.min(o,1),r.lz=n/Math.min(o,1)),o<.1&&Math.hypot(r.x,r.z)>.3&&s.ch[e]<=0&&(s.vx[e]+=r.lx*4.4,s.vz[e]+=r.lz*4.4,s.ch[e]=1.6,i.ev(["charge",e])),r.x=t,r.z=n},tick(i,e){let t=i.mg,n=it.filter(s=>t.v[s]);t.r=Math.max(.75,t.r-e*(t.r>2?.045:.062));for(let s of n){let r=i.bot["s"+s]||{x:0,z:0};t.ch[s]=Math.max(0,t.ch[s]-e);let o=Math.exp(-3.1*e);t.vx[s]=(t.vx[s]+r.x*7.5*e)*o,t.vz[s]=(t.vz[s]+r.z*7.5*e)*o,t.x[s]+=t.vx[s]*e,t.z[s]+=t.vz[s]*e}for(let s of n)for(let r of n)if(r>s){let o=t.x[r]-t.x[s],a=t.z[r]-t.z[s],l=Math.hypot(o,a)||.01;if(l>.86)continue;o/=l,a/=l;let c=(.86-l)/2;t.x[s]-=o*c,t.z[s]-=a*c,t.x[r]+=o*c,t.z[r]+=a*c;let u=(t.vx[s]-t.vx[r])*o+(t.vz[s]-t.vz[r])*a;if(u>0){let f=t.ch[s]>1.1,d=t.ch[r]>1.1,p=u*.7+.5,v=f&&!d?.35:d&&!f?1.5:1,b=2-v<.6||d&&!f?.35:f&&!d?1.5:1;t.vx[s]-=o*p*v,t.vz[s]-=a*p*v,t.vx[r]+=o*p*b,t.vz[r]+=a*p*b,u>1.6&&i.ev(["choc",s,(t.x[s]+t.x[r])/2,(t.z[s]+t.z[r])/2]),i.bot["d"+s]=[r,i.clock],i.bot["d"+r]=[s,i.clock]}}for(let s of n)if(Math.hypot(t.x[s],t.z[s]-Xt)>t.r+.1){t.v[s]=0,t.o[s]=++t.ko,i.ev(["chute",s]);let r=i.bot["d"+s],o=r&&i.clock-r[1]<2.5?r[0]:void 0;i.dit(o!==void 0?"chute":"seulchute",{a:s,b:o??s},"rire",1)}return it.filter(s=>t.v[s]).length<=1},bot(i,e,t){var a;let n=i.mg,s=(a=i.bot)[e]||(a[e]={t:Me(.3,1),x:0,z:0});if(!n.v[e])return;s.t-=t;let r=Math.hypot(n.x[e],n.z[e]-Xt)/n.r;if(s.t<0){if(s.t=Me(.25,.6),r>.72)s.x=-n.x[e],s.z=Xt-n.z[e];else{let c=qt(e).filter(u=>n.v[u]).sort((u,f)=>Math.hypot(n.x[u]-n.x[e],n.z[u]-n.z[e])-Math.hypot(n.x[f]-n.x[e],n.z[f]-n.z[e]))[0];if(c===void 0)return;s.x=n.x[c]-n.x[e],s.z=n.z[c]-n.z[e],n.ch[e]<=0&&Math.hypot(s.x,s.z)<1.5&&Math.random()<.5&&(this.manche(i,e,s.x,s.z),this.manche(i,e,0,0),s.x=s.z=0,s.t=.35)}let l=Math.hypot(s.x,s.z)||1;s.x*=.75/l,s.z*=.75/l}let o=i.bot["s"+e];s.x||s.z||!o?this.manche(i,e,s.x,s.z):o.x=o.z=0},fin:i=>rc(it.map(e=>i.mg.v[e]?10:i.mg.o[e]))},corde:{nom:"Tir \xE0 la corde",court:"CORDE",mode:"duo",duree:20,vif:!0,regle:()=>"Mart\xE8le le gros bouton le plus vite possible !",init(i){i.mg={n:[0,0,0,0],p:0,u:[0,0,0,0],a:0},i.bot={}},entree(i,e,t){let n=i.mg,s=t[2]|0,r=n.u[e]+3;if(s>n.n[e]){let o=Math.min(s-n.n[e],Math.max(0,r));n.n[e]=s,this.tire(i,e,o)}},tire(i,e,t){let n=i.mg;n.u[e]-=t,n.p+=(i.eq[e]?1:-1)*t*.019,i.j[e].s.tape+=t},tick(i,e){let t=i.mg;for(let n of it)t.u[n]=Math.min(4,t.u[n]+15*e);if(t.a+=e,t.a>5){t.a=0;let n=t.p<0?0:1;Math.abs(t.p)>.2?i.dit("mene",{t:"Les "+dh[n],u:dh[n]},"fou",1):i.dit("serre",{},"choc",1)}return Math.abs(t.p)>=1},bot(i,e,t){var r;let n=(r=i.bot)[e]||(r[e]={n:i.mg.n[e],v:Me(5,7.5)});n.n+=n.v*t*Me(.6,1.4);let s=Math.floor(n.n);s>i.mg.n[e]&&this.entree(i,e,[0,0,s])},fin(i){let e=i.mg,t=e.p<0?0:1;return e.p?Tp(i,t,Math.abs(e.p)>=1?3:Math.abs(e.p)>.35?2:1):Bo()}},telepathie:{nom:"T\xE9l\xE9pathie",court:"T\xC9L\xC9PATHIE",mode:"duo",duree:70,regle:()=>"R\xE9ponds la m\xEAme chose que ton \xE9quipier. Interdit de parler ou de faire des signes !",init(i){i.mg={n:0,pts:[0,0]},this.question(i)},question(i){let e=i.mg;e.q=hh[ic(i,"t",hh)],e.r=[-1,-1,-1,-1],e.e="choix",e.t=8,i.bot={}},action(i,e,t){let n=i.mg,s=t.n|0;t.k==="r"&&n.e==="choix"&&n.r[e]<0&&s>=0&&s<4&&(n.r[e]=s,i.ev(["urne",e]))},tick(i,e){let t=i.mg;if(t.t-=e,t.e==="choix"&&t.r.every(n=>n>=0)&&(t.t=Math.min(t.t,.4)),!(t.t>0))if(t.e==="choix"){t.ok=[0,1].map(a=>{let[l,c]=it.filter(u=>i.eq[u]===a);return t.r[l]>=0&&t.r[l]===t.r[c]?1:0}),t.pts=t.pts.map((a,l)=>a+t.ok[l]),t.e="bilan",t.t=3.6;let n=t.ok[0]===t.ok[1]?t.n%2:t.ok[0]?0:1,s=t.ok[n],[r,o]=it.filter(a=>i.eq[a]===n);i.ev(["accord",...t.ok]),i.dit(s?"pareil":"different",{a:r,b:o},s?"fou":"rire",1)}else{if(++t.n>=4)return!0;this.question(i)}},bot(i,e,t){var r;let n=i.mg,s=(r=i.bot)[e]||(r[e]={t:Me(1,4.5)});n.e==="choix"&&n.r[e]<0&&(s.t-=t)<0&&this.action(i,e,{k:"r",n:Math.random()<.55?0:Math.random()*4|0})},fin(i){let[e,t]=i.mg.pts;return e===t?Bo():Tp(i,e>t?0:1,Math.min(3,Math.abs(e-t)))}}},Bo=()=>({perd:{0:1,1:1,2:1,3:1},gagne:[],egal:1}),Tp=(i,e,t)=>({perd:Object.fromEntries(it.filter(n=>i.eq[n]!==e).map(n=>[n,t])),gagne:it.filter(n=>i.eq[n]===e),net:t===3}),Ap=i=>({...rc(i.map(e=>-e)),lb:i.map(e=>e.toFixed(1).replace(".",",")+" %")});function Fo(i,e){let t=qt(i.seul),n=t.filter(e),s=3-n.length;return{perd:Object.fromEntries([...n.map(r=>[r,3]),...s?[[i.seul,s]]:[]]),gagne:s?t.filter(r=>!n.includes(r)):[i.seul],net:!s||s===3,el:n.length}}function rc(i){let e=Math.max(...i),t=Math.min(...i);if(e===t)return{...Bo(),v:i};let n={},s=it.filter(o=>i[o]===t),r=[...it].sort((o,a)=>i[o]-i[a]);return s.forEach(o=>{n[o]=2}),s.length===1&&i[r[1]]<e&&i[r[1]]<i[r[2]]&&(n[r[1]]=1),{perd:n,v:i,gagne:it.filter(o=>i[o]===e),net:it.filter(o=>i[o]===e).length===1}}var oc=Object.keys(ft);var un=[0,1,2,3],wp=[[0,0,1,1],[0,1,0,1],[0,1,1,0]],Gs={bienvenue:6.5,roue:6,regle:11,compte:3,bilan:5,cadeau:14,boire:20},Eh=30,Ho=10,Th=7,It=["#2f8dff","#ff4b4b","#2fc95a","#ffc21f"],ac=["#ff8a1f","#a94bff"],Rp=10;function p_(){let i=Un(un),e=Un(wp),t=l=>Un(Object.keys(ft).filter(c=>ft[c].mode===l)),n={solo:t("solo"),duo:["telepathie","corde"],ffa:t("ffa")},s;do s=Un(["solo","solo","solo","solo","duo","duo","duo","ffa","ffa","ffa"]);while(s.some((l,c)=>c&&l===s[c-1]));let r=Array(Rp).fill(0),o=Un([1,2,3,4,5,6,7,8]);r[o[0]]=2,Math.random()<.5&&(r[o[1]]=2),Math.random()<.25&&(r[6+Math.random()*3|0]=5);let a={solo:0,duo:0,ffa:0};return s.map((l,c)=>{let u=a[l]++;return{jeu:n[l][u%n[l].length],seul:l==="solo"?i[u]:-1,eq:l==="duo"?e[u]:null,plus:r[c]}})}var m_=()=>({bu:0,donne:0,passe:0,faux:0,voix:0,creme:0,bombe:0,tape:0,ment:0,tir:0,pris:0,deb:0,pts:0}),g_=i=>({pid:i.pid,nom:i.nom,perso:i.perso,bot:i.bot?1:0,parti:0,soft:i.soft?1:0,cul:0,qd:0,ack:0,pret:0,s:m_()}),Vs=class i{constructor(e,t={}){this.S={n:0,ph:"bienvenue",left:Gs.bienvenue,r:-1,nb:Rp,prog:p_(),j:e.map(g_),jeu:"",seul:-1,eq:null,mg:null,res:null,du:[0,0,0,0],fait:[0,0,0,0],pf:[0,0,0,0],plus:0,or:[],cad:null,dire:{n:0,t:"",m:"fou"},evs:[],evn:0,vu:t.vu||(t.vu={}),joue:{},clock:0,ditA:0,att:0},this.lier(t),this.dit("bienvenue",{a:0,b:1},"fou")}static reprend(e,t={}){let n=Object.create(i.prototype);return n.S=e,n.lier(t),n}lier(e){let t=this.S;for(let[n,s]of Object.entries({ev:r=>{t.evs.push([++t.evn,...r]),t.evs.length>16&&t.evs.shift()},dit:(...r)=>this.dit(...r),bot:{}}))Object.defineProperty(t,n,{value:s,enumerable:!1,writable:!0,configurable:!0});this.recent=e.dit||(e.dit={})}nom(e){return this.S.j[e].nom}dit(e,t={},n="fou",s=0){let r=this.S;if(s&&r.clock-r.ditA<Math.min(4.5,this.lire()))return;let o=dp[e],a=this.recent[e]=(this.recent[e]||[]).filter(u=>o.includes(u));a.length>=o.length&&a.splice(0,a.length-(o.length>>1));let l=An(o.filter(u=>!a.includes(u)));a.push(l);let c={...t};for(let u of["a","b"])typeof t[u]=="number"&&(c[u]=this.nom(t[u]));t.g&&(c.g=li(t.g)),r.dire={n:r.dire.n+1,t:l.replace(/\{(\w)\}/g,(u,f)=>c[f]??"").replace(/^./,u=>u.toUpperCase()),m:n},r.ditA=r.clock}lire(){return 1.2+this.S.dire.t.length/16}va(e,t=Gs[e]){let n=this.S;n.ph=e,n.left=t,n.att=0;for(let s of n.j)s.pret=0}choisit(e){let t=this.S,n=ft[e].mode;t.r=Math.min(t.nb-1,Math.max(0,t.r)),Object.assign(t.prog[t.r],{jeu:e,seul:n==="solo"?Math.random()<.5?0:1+Math.random()*3|0:-1,eq:n==="duo"?An(wp):null,plus:0}),t.r--,this.manche()}humain(e){let t=this.S.j[e];return!t.bot&&!t.parti}assoiffes(){let e=this.S;return un.filter(t=>(e.du[t]||e.or.includes(t))&&!e.fait[t])}tousPrets(){return un.every(e=>!this.humain(e)||this.S.j[e].pret)}verres(){let e=this.S;e.du=[0,0,0,0],e.fait=[0,0,0,0],e.pf=[0,0,0,0],e.or=[]}manche(){let e=this.S;if(e.r++,e.r>=e.nb)return e.cad=e.res=e.mg=null,e.plus=0,this.verres(),this.culsec();e.plus=e.prog[e.r].plus||0,this.tourne()}tourne(){let e=this.S,t=e.prog[e.r];e.cad=e.res=e.mg=null,this.verres(),Object.assign(e,{jeu:t.jeu,seul:t.seul,eq:t.eq}),this.va("roue"),this.dit(e.r===e.nb-1?"finale":"roue",{a:Math.random()*4|0})}regle(){let e=this.S,t=ft[e.jeu],n=t.mode==="solo"?{a:e.seul}:t.mode==="duo"?{a:un.find(s=>!e.eq[s]),b:un.filter(s=>!e.eq[s])[1]}:{a:Math.random()*4|0};this.va("regle",e.joue[e.jeu]?9:Gs.regle),this.dit(t.mode==="solo"&&Math.random()<.3?"seul":e.jeu,n),e.joue[e.jeu]=1}bilan(){let e=this.S,t=ft[e.jeu],n=e.res=t.fin(e),s=Un(Object.keys(n.perd).map(Number));if(this.va("bilan"),n.v&&(n.rg=n.v.map(r=>1+n.v.filter(o=>o>r).length),!n.lb&&e.mg.pts&&(n.lb=e.mg.pts.map(r=>r+(Math.abs(r)>1?" pts":" pt")))),s.forEach(r=>{e.du[r]=n.perd[r]}),n.gagne.forEach(r=>{e.j[r].s.pts+=t.mode==="solo"&&r===e.seul?2:1}),e.ev(["fin"]),n.egal)this.dit("egalite",{g:1},"rire");else if(e.jeu==="vote"&&s.length)this.dit(s.length>1?"perdvotes":"perdvote",{a:s[0],g:n.perd[s[0]]},"rire");else if(!s.length)this.dit("personne",{},"choc");else if(t.mode==="solo")n.gagne.includes(e.seul)?this.dit(s.length===3?"seulgagne":"gagne1",{a:e.seul}):this.dit(n.el?"seulmoitie":"seulperd",{a:e.seul,g:n.perd[e.seul]},"rire");else if(t.mode==="duo")this.dit("equipe",{a:n.gagne[0],b:n.gagne[1]});else if(s.length===1||n.gagne.length!==1||Math.random()<.5){let r=s.sort((o,a)=>n.perd[a]-n.perd[o])[0];this.dit("perd1",{a:r,g:n.perd[r]},"rire")}else this.dit("gagne1",{a:n.gagne[0]});e.left=Math.min(7,Math.max(n.v?6:e.left,this.lire())),n.gagne.length&&!n.egal&&Math.random()<(n.net?.8:.3)&&(e.cad={q:An(n.gagne),n:1+(Math.random()<.5?1:0),d:[0,0,0,0]})}boire(){let e=this.S;if(!e.du.some(t=>t))return this.manche();if(this.va("boire"),e.plus)this.dit("plus"+e.plus,{},e.plus>2?"choc":"rire");else{let t=un.filter(n=>e.du[n]&&e.j[n].soft);t.length&&Math.random()<.5?this.dit("soft",{a:An(t)}):this.dit("boire")}}culsec(){let e=this.S,t=Math.min(...e.j.map(s=>s.s.pts)),n=s=>s.length<2?s.join(""):s.slice(0,-1).join(", ")+" et "+s[s.length-1];e.or=un.filter(s=>e.j[s].s.pts===t),e.or.forEach(s=>{e.j[s].cul++}),this.va("boire"),e.ev(["or",e.or[0]]),this.dit(e.or.length>1?"culsecs":"culsec",{a:n(e.or.map(s=>this.nom(s)))},"choc")}podium(){let e=this.S;e.r=e.nb;let t=[...un].sort((r,o)=>e.j[o].s.pts-e.j[r].s.pts||e.j[r].s.bu-e.j[o].s.bu||r-o),n={};for(let[r,o,a,l]of mp){let c=un.filter(u=>!n[u]).sort((u,f)=>e.j[f].s[r]-e.j[u].s[r]);c.length&&e.j[c[0]].s[r]>=o&&(n[c[0]]=[a,l])}let s=Un(gp);for(let r of un)n[r]||(n[r]=e.j[r].soft&&!Object.values(n).includes(fh)?fh:s.pop());e.pod={o:t,t:un.map(r=>n[r])},this.va("podium",9999),e.ev(["podium"]),this.dit("podium",{a:t[0]})}action(e,t){let n=this.S,s=n.j[e];if(!(!t||typeof t!="object")){if(t.k==="soft"){s.soft=t.v?1:0;return}if(t.k==="pret"){n.ph===t.ph&&(s.pret=1);return}if(n.ph==="jeu")return ft[n.jeu].action?.(n,e,t);if(n.ph==="cadeau"&&t.k==="offre"&&n.cad.q===e&&n.cad.n>0){let r=t.n|0;if(r<0||r>3||r===e)return;n.cad.n--,n.cad.d[r]++,n.du[r]++,s.s.donne++,n.ev(["offre",e,r]),this.dit("donne",{a:e,b:r},"rire"),n.cad.n||(n.left=Math.min(n.left,3.6));return}if(n.ph==="cadeau"&&t.k==="rien"&&n.cad.q===e){n.cad.n=0,n.left=Math.min(n.left,2.6),this.dit("radin",{a:e});return}if(n.ph==="boire"&&!n.fait[e]&&n.du[e]&&!n.or.length){let r=n.pf[e];if(t.k==="qd"&&!r&&!s.qd){s.qd=1,n.pf[e]={c:t.c?1:0,r:Math.random()<.5?1:0,v:Math.random()<.5?1:0,e:"tourne",t:Th},n.att=0,this.dit("quitte",{a:e},"choc");return}if(t.k==="donne"&&r&&r.e==="donne"){let o=t.n|0,a=n.du[e];if(o<0||o>3||o===e)return;n.fait[o]&&(n.fait[o]=0,n.du[o]=0,n.pf[o]=0),n.du[o]=Math.min(Ho,n.du[o]+a),n.du[e]=0,r.e="fini",r.n=o,n.att=0,s.s.donne+=a,n.ev(["offre",e,o]),this.dit("donne",{a:e,b:o},"rire");return}if(r&&(r.e==="tourne"||r.e==="donne"&&t.k==="bu"))return}if(n.ph==="boire"&&(t.k==="bu"||t.k==="passe")&&!n.fait[e]&&(n.du[e]||n.or.includes(e))){n.fait[e]=t.k==="bu"?1:2,t.k==="bu"?(n.or.includes(e)?s.s.or=1:s.s.bu+=n.du[e],n.ev(["bu",e])):(s.s.passe++,this.dit("passe",{a:e}));return}if(n.ph==="boire"&&t.k==="saute"&&n.att>=Eh){let r=this.assoiffes();r.includes(e)||r.forEach(o=>{n.fait[o]=2})}}}entree(e,t){let n=this.S;n.ph==="jeu"&&Array.isArray(t)&&t[3]===n.r&&!(ft[n.jeu].vitesse&&t[0]===null)&&ft[n.jeu].entree?.(n,e,t)}tick(e){let t=this.S;if(t.clock+=e,t.ph==="podium"){t.left>9e3&&t.left-e*1<9992?(this.dit("aurevoir"),t.left=8e3):t.left>9e3&&(t.left-=e);return}t.left-=e;for(let n of un)this.humain(n)||this.robot(n,e);if(t.ph==="jeu"){(ft[t.jeu].tick(t,e)||t.left<=0)&&this.bilan();return}if(t.ph==="boire")for(let n of un){let s=t.pf[n];!s||s.e!=="tourne"||(s.t-=e)>0||(t.att=0,s.c===s.r?(s.e="donne",this.dit("quittegagne",{a:n,g:t.du[n]})):(s.e="perdu",t.du[n]=Math.min(Ho,t.du[n]*2),this.dit("quitteperd",{a:n,g:t.du[n]},"rire")),t.ev(["piece",n,s.c===s.r?1:0]))}if(t.ph==="boire"){if(this.assoiffes().length){t.left=Gs.boire,t.att+=e;return}t.left=Math.min(t.left,t.fait.includes(1)?4.6+.7*Math.max(0,...t.du.map((n,s)=>t.fait[s]===1?n-3:0)):1.6),t.left<=0&&(t.or.length?this.podium():t.plus?(t.plus=0,this.tourne()):this.manche());return}t.ph==="regle"&&this.tousPrets()&&(t.left=Math.min(t.left,.3)),!(t.left>0)&&(t.ph==="bienvenue"?this.manche():t.ph==="roue"?t.plus?(t.du=[t.plus,t.plus,t.plus,t.plus],this.boire()):this.regle():t.ph==="regle"?(this.va("compte"),ft[t.jeu].init(t),t.ev(["compte"])):t.ph==="compte"?(this.va("jeu",ft[t.jeu].duree),t.ev(["go"])):t.ph==="bilan"?t.cad?(this.va("cadeau"),this.dit("cadeau",{a:t.cad.q,g:t.cad.n})):this.boire():t.ph==="cadeau"&&this.boire())}robot(e,t){let n=this.S,s=n.j[e];if(n.ph==="jeu")return ft[n.jeu].bot(n,e,t);this.rt||(this.rt=[]);let r=n.ph+n.r+n.plus;this.rk!==r&&(this.rk=r,this.rt=un.map(()=>Me(1.5,4))),!((this.rt[e]-=t)>0)&&(this.rt[e]=Me(1,1.6),n.ph==="cadeau"&&n.cad.q===e&&n.cad.n&&this.action(e,{k:"offre",n:An(un.filter(o=>o!==e))}),n.ph==="boire"&&!n.fait[e]&&!s.parti&&n.pf[e]?.e==="donne"?this.action(e,{k:"donne",n:An(un.filter(o=>o!==e))}):n.ph==="boire"&&!n.fait[e]&&!s.parti&&!s.qd&&n.du[e]&&!n.or.length&&Math.random()<.15?this.action(e,{k:"qd",c:Math.random()<.5?1:0}):n.ph==="boire"&&this.action(e,{k:!s.parti&&Math.random()<.93?"bu":"passe"}))}};var ps=new ct,Rr=new bn,Wi=new z,Pr=new z,Ws=new Ne,Ah=new Mn,at=Math.PI,Bn=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n)),x_=i=>{let e=Math.sin(i*127.1)*43758.5;return e-Math.floor(e)},Fn=1.5,Cr=["pistolets","aveugle","videur","sumo"],v_=.94,Cp=["#ff4b8b","#ffcb2e","#5fe0ff","#7dff8a","#b98bff","#ff8a1f"],Ip={chope:{r:.22,h:.52,c:"#ffab1a",mousse:1,g:.55},soft:{r:.18,h:.5,c:"#ff5db1",paille:1,g:.55},shot:{r:.12,h:.26,c:"#ffd34d",g:.42}},Ci=(i,e,t)=>(i=Math.max(0,Math.min(1,(i-e)/(t-e))),i*i*(3-2*i)),Lp=new z(.03,-.36,.15),__=Lp.clone().normalize(),Pp=Lp.length(),wh=class extends Zt{constructor(e,t){super();let n=this.v=Ip[t],{r:s,h:r}=n,o=[["c","#dff4ff",0,-r/2,0,s*2.05,.06,s*2.05]];n.mousse&&o.push(["o","#eaf7ff",s+.07,-.02,0,r*.62,r*.72,.4]),this.add(new Le(e.cuit("socle"+t,()=>Kt(o,.03)),e.peau)),this.liq=new Le(e.cuit("liq"+t,()=>{let c=new ii(s*.9,s*.86,r*.86,18);return c.translate(0,r*.43,0),c}),new pr({color:n.c,emissive:n.c,emissiveIntensity:.25})),this.liq.position.y=-r/2+.03,this.add(this.liq),n.mousse&&(this.mou=new Le(e.cuit("mousse",()=>Kt([["s","#fff",0,.02,0,s*2.05,.15,s*2.05],["s","#fff",-.09,.09,.05,.19,.15,.19],["s","#fff",.08,.1,-.03,.22,.17,.22],["s","#fff7e0",.02,.08,.1,.17,.13,.17]],.025)),e.peau),this.add(this.mou)),n.paille&&this.add(new Le(e.cuit("paille",()=>Kt([["c","#fff",.06,.16,0,.05,.62,.05,0,0,-.25]],.02)),e.peau));let a=new Le(e.cuit("verre"+t,()=>new ii(s*1.02,s*.98,r,20,1,!0)),e.vitre),l=new Le(e.cuit("bord"+t,()=>{let c=new Ls(s*1.02,.018,6,22);return c.rotateX(Math.PI/2),c.translate(0,r/2,0),c}),e.blanc);a.renderOrder=2,this.add(a,l),this.niveau(1)}niveau(e){this.n=e,this.liq.visible=e>.03,this.liq.scale.y=Math.max(.03,e),this.mou&&(this.mou.position.y=-this.v.h/2+.03+this.v.h*.86*e,this.mou.scale.set(1,.35+e*.65,1),this.mou.visible=e>.03)}},lc=class{constructor(e,t){this.g=new Zt,this.p={};for(let n in t){let s=this.p[n]=new Le(t[n].geo,e.peau);s.position.set(...t[n].p),this.g.add(s)}this.R=e,e.scene.add(this.g),this.o=new Le(e.geo("ombre"),e.ombre),this.o.rotation.x=-at/2,e.scene.add(this.o),this.t=Math.random()*9,this.x=this.z=this.y=0,this.a=0,this.saut=0,this.ivre=0,this.pose="",this.neuf=!0,this.e=1}tient(e){this.quoi!==e&&(this.quoi=e,this.objet&&this.p.armR.remove(this.objet),this.objet=null,this.verre&&(this.g.remove(this.verre),this.verre.liq.material.dispose(),this.verre=null,this.p.armR.position.set(...this.epaule),this.p.armR.scale.setScalar(1)),this.mst&&(this.mst.visible=!1),this.bt=null,Ip[e]?(this.epaule||(this.epaule=this.p.armR.position.toArray()),this.g.add(this.verre=new wh(this.R,e))):e&&(this.objet=new Le(this.R.geo(e),this.R.mat),this.objet.position.set(.04,-.3,.4),this.p.armR.add(this.objet)))}masque(e){if(this.mk!==e){if(this.mk=e,e){let t=this.R.geo(e);this.cr||(this.cr=new Le(t,this.R.mat),this.p.body.add(this.cr)),this.cr.geometry=t}this.cr&&(this.cr.visible=!!e)}}libere(){this.R.scene.remove(this.g,this.o)}anime(e,t){this.neuf&&(this.x=t.x,this.z=t.z,this.y=t.y||0,this.a=t.a||0,this.neuf=!1);let n=this.x,s=this.z,r=t.direct?40:t.vite?20:t.suivi?16:11;this.x=Bn(this.x,t.x,r,e),this.z=Bn(this.z,t.z,r,e),this.y=Bn(this.y,t.y||0,10,e);let o=Math.hypot(this.x-n,this.z-s)/Math.max(e,.001);this.v=Bn(this.v||0,o,14,e);let a=this.v>.5,l=t.a||0;a&&!t.fixe&&(l=Math.atan2(this.x-n,this.z-s)),this.a+=Math.atan2(Math.sin(l-this.a),Math.cos(l-this.a))*(1-Math.exp(-12*e)),this.t+=e;let c=this.t,u=this.p,f=u.armL.rotation,d=u.armR.rotation,p=u.body,v=u.legL.rotation,b=u.legR.rotation,m=[0,0,.18],x=[0,0,-.18],y=[0,0,0],C=0,w=0,P=0,_=1+Math.sin(c*3.2)*.018,h=t.pose;if(a){let R=Math.sin(c*15)*Math.min(1,this.v/2.5);C=R,w=-R,m[0]=-R*1.1,x[0]=R*1.1,y[0]=.14,P=Math.abs(Math.cos(c*15))*.1}else if(h==="joie"){let R=Math.abs(Math.sin(c*6.5));P=R*.55,m=[-2.9+R*.3,0,.4],x=[-2.9+R*.3,0,-.4],_=1+(R-.4)*.13,C=-R*.4,w=R*.3}else h==="triste"&&(y[0]=.34+Math.sin(c*2)*.03,m[0]=x[0]=.1,_=.94);let g=null,S=0;if(this.verre)if(g={x:.62,y:.86+Math.sin(c*3)*.015,z:.52,i:0,p:0},h==="boit"){let R=Math.max(1,t.gorgees||1),N=this.verre.v.g,B=1.05,H=B+R*N,O=this.bt===null||this.bt===void 0?0:this.bt;!O&&this.bt!==0&&(this.gl=0),this.bt=O+e;let W=this.bt,X=Ci(W,.1,.42)*(1-Ci(W,.66,B)),Q=Ci(W,.66,B)*(1-Ci(W,H,H+.32)),fe=Math.max(0,Math.min(R,(W-B)/N)),be=W>B&&W<H?Math.sin(fe%1*at):0,Pe=Ci(W,H+.75,H+1)*(1-Ci(W,H+1.7,H+2));g.x+=X*.1-Q*.62,g.y+=X*.95+Q*.22,g.z+=-X*.12+Q*.3,S=Q*1.02,g.i=-X*.2,g.p=-Q*(.72+.62*(fe/R)),this.verre.niveau(1-fe/R*.98),y[0]=-Q*(.13+.17*(fe/R))-be*.035,m=[-X*.4,0,.18+X*.5],_=1+X*.07+be*.05-Ci(W,0,.1)*(1-Ci(W,.1,.3))*.1,Math.floor(fe+.5)>this.gl&&W<H&&(this.gl=Math.floor(fe+.5),this.R.glou?.(this,this.gl===1&&R===1?"Glou !":["Glou","Glou glou","GLOU !"][Math.min(2,this.gl-1)]));let J=Ci(W,H+.25,H+.42)*(1-Ci(W,H+.72,H+.92));J>.01&&(m=[-2.05*J,.75*J,.2+Math.sin(W*26)*.13*J]),this.verre.v.mousse&&(this.mst||(this.mst=new Le(this.R.cuit("moustache",()=>Kt([["s","#fff",-.13,1.29,.55,.3,.13,.13,0,0,.25],["s","#fff",.13,1.29,.55,.3,.13,.13,0,0,-.25],["s","#fff",0,1.31,.57,.2,.14,.13]],.02)),this.R.peau),u.body.add(this.mst)),this.mst.visible=W>B+.3&&W<H+.62),Pe>0?(P=Math.abs(Math.sin((W-H-.75)*6))*.34*Pe,g.y+=Pe*.8,g.x+=Pe*.14,m=[-2.7*Pe,0,.4],_=1+Pe*.05,this.aah||(this.aah=1,this.R.glou?.(this,"Aaaah !",1))):W<H&&(this.aah=0),this.quoi==="shot"&&W>H+.1&&W<H+.7&&(y[2]=Math.sin(W*48)*.07),t.boucle&&W>H+3.4&&(this.bt=null,this.verre.niveau(1))}else{this.bt=null;let R=t.niveau??1;this.verre.n!==R&&this.verre.niveau(R);let N=this.lv=Bn(this.lv||0,t.leve||0,18,e);y[2]=Math.sin(c*2)*.05*(1-N),N>.01&&(g.x-=N*.52,g.y+=N*.3,g.z+=N*.24,S=N*1.02,g.p=-N*(.72+.62*(1-R)),y[0]=-N*(.13+.17*(1-R))-Math.abs(Math.sin(c*7))*.035*N)}else if(h==="boit")x=[-1.1,0,0];else if(h==="tient")x=[-1.15+Math.sin(c*3)*.06,0,0],y[2]=Math.sin(c*2)*.05;else if(h==="parle")m=[-.9-Math.sin(c*7.3)*.5,0,.5+Math.sin(c*5.1)*.35],x=[-1.75,.5,.35+Math.sin(c*9)*.05],y=[Math.sin(c*8)*.05,Math.sin(c*3.1)*.22,Math.sin(c*4.7)*.08],P=Math.abs(Math.sin(c*7.3))*.08;else if(h==="pret")y[0]=.2,m[0]=x[0]=-.9,m[2]=.3,x[2]=-.3,_=.95+Math.sin(c*9)*.02;else if(h==="tire"){let R=Math.sin(c*13);m=x=[-1.5,0,0],y[0]=-.42+R*.09,C=.55,w=-.25+R*.15}else h==="pense"?(x=[-2.1,.4,.5],y[2]=Math.sin(c*1.7)*.09):h==="vise"?(x=[-2.4,0,-.1],m=[-1.1,0,.1],y[1]=-.25):h==="assis"&&(C=w=-1.45,P=-.05,m[0]=x[0]=-.45);t.bras==="arme"?x=[-1.5,0,0]:t.bras==="porte"?m=x=[-2.95,0,0]:t.bras==="avant"&&(m=[-1.45+Math.sin(c*5)*.15,0,.1],x=[-1.45-Math.sin(c*5)*.15,0,-.1]),t.sonne&&(y[2]=Math.sin(c*22)*.16,m=x=[-.3,0,0]),this.geste>0&&(this.geste-=e,x=[-2.6+(1-this.geste/.32)*2.4,0,0],y[0]=.25),this.saut>0&&(this.saut-=e,P+=Math.sin(Math.max(0,this.saut)/.4*at)*.8),this.ivre&&!a&&(y[2]+=Math.sin(c*1.3)*this.ivre,y[0]+=Math.sin(c*.9)*this.ivre*.5);let M=1-Math.exp(-(a?30:16)*e),A=(R,N)=>{R.x+=(N[0]-R.x)*M,R.y+=(N[1]-R.y)*M,R.z+=(N[2]-R.z)*M};if(A(f,m),A(p.rotation,y),g){let R=this.verre,N=1-Math.exp(-22*e),B=this.sv||(this.sv={...g});for(let Q in g)B[Q]+=(g[Q]-B[Q])*N;R.position.set(B.x,B.y,B.z).applyEuler(p.rotation),R.rotation.set(B.p+p.rotation.x,0,B.i);let H=this.epaule,O=Wi.set(this.verre.v.r+.06,-.03,0).applyEuler(R.rotation).add(R.position).sub(Pr.set(...H)),W=O.length(),X=Math.min(1.25,Math.max(1,W/Pp));O.divideScalar(W||1),u.armR.quaternion.setFromUnitVectors(__,O),u.armR.scale.setScalar(X),u.armR.position.set(H[0],H[1],H[2]).addScaledVector(O,Math.max(-.12,W-Pp*X))}else this.sv=null,A(d,x);v.x+=(C-v.x)*M,b.x+=(w-b.x)*M,this.cligne===void 0&&(this.cligne=1),this.sq=Bn(this.sq||1,_,20,e),this.e=Bn(this.e,t.e||1,9,e),this.g.position.set(this.x,this.y+P*this.e,this.z),this.tour=Bn(this.tour||0,S,14,e),this.g.rotation.set(t.couche?-1.4:0,this.a+this.tour,0);let L=this.e;this.g.scale.set(L/Math.sqrt(this.sq),L*this.sq,L/Math.sqrt(this.sq)),this.g.visible=!t.cache,this.o.visible=!t.cache,this.o.position.set(this.x,(this.y||0)+(t.sol||.025),this.z),this.o.scale.setScalar(L*(1.25-Math.min(.6,P*.5)))}},cc=class{constructor(e){let t=this.r=new jl({canvas:e,antialias:!0,powerPreference:"high-performance"});this.scene=new fr,this.scene.background=new Ne("#2b1250"),this.scene.fog=new eo("#2b1250",22,48),this.cam=new on(38,.5,1,70),this.scene.add(new mr("#ffffff","#a07fd0",2.35));let n=new gr("#fff1d0",1.7);n.position.set(-4,9,7),this.scene.add(n),this.mat=new pr({vertexColors:!0}),this.peau=new Ds({vertexColors:!0,shininess:38,specular:"#4a4658"}),this.peau.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`float lis = pow(1. - clamp(dot(normalize(vNormal), normalize(vViewPosition)), 0., 1.), 2.6); outgoingLight += (diffuseColor.rgb * .75 + .12 * step(.12, max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)))) * lis * smoothstep(-.35, .7, vNormal.y);
#include <opaque_fragment>`)},this.vitre=new Ds({color:"#dff4ff",transparent:!0,opacity:.3,shininess:90,specular:"#ffffff",side:_n,depthWrite:!1}),this.blanc=new Gt({color:"#f4fbff"}),this.ombre=new Gt({color:"#160a30",transparent:!0,opacity:.34,depthWrite:!1}),this.geos=new Map,this.max=Math.min(devicePixelRatio||1,2.6),this.pr=this.max,this.ft=16,this.lent=0,this.j=[],this.cle=[],this.time=0,this.fx=[],this.pies=new Map,this.vue={x:0,y:2.6,z:0,w:5.6,h:6,a:.16},this.cv=null,this.secousse=0,this.plateau(),this.arenes(),this.effets(),this.kader=new lc(this,Io("kader")),this.fermee=this.kader.p.body.geometry,this.ouverte=Io("kaderO").body.geo,this.taille(),addEventListener("resize",()=>this.taille())}cuit(e,t){let n=this.geos.get(e);return n||this.geos.set(e,n=t()),n}geo(e){let t=this.geos.get(e);return t||this.geos.set(e,t=e==="ombre"?new es(.5,20):Kt(fp[e](),.035)),t}taille(){let e=this.r.domElement;this.w=e.clientWidth||innerWidth,this.h=e.clientHeight||innerHeight,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),this.cam.aspect=this.w/this.h,this.cam.updateProjectionMatrix()}rythme(e){if(this.ft+=(e*1e3-this.ft)*.05,this.time<4||this.fige)return;this.lent=this.ft>22?this.lent+e:0;let t=Math.min(this.max,1.6);if(this.essai){if((this.essai.t-=e)>0)return;this.ft>this.essai.ft*.88&&(this.pr=this.essai.pr,this.fige=!0,this.taille()),this.essai=null,this.lent=0;return}this.lent>1.5&&this.pr>t&&(this.essai={t:2.5,ft:this.ft,pr:this.pr},this.pr=Math.max(t,this.pr-.5),this.taille())}plateau(){let e=this.scene,t=(_,h=1,g)=>new Gt({color:_,transparent:h<1||g,opacity:h,depthWrite:!(h<1||g),blending:g?go:os,side:_n}),n=document.createElement("canvas");n.width=n.height=1024;let s=n.getContext("2d");s.scale(2,2);for(let _=0;_<24;_++)s.fillStyle=_%2?"#7a3cf0":"#6a2fdc",s.beginPath(),s.moveTo(256,256),s.arc(256,256,256,_*at/12,(_+1)*at/12),s.fill();for(let[_,h,g]of[[246,18,"#ffcb2e"],[150,8,"#ff5db1"],[60,60,"#5a22c4"]])s.strokeStyle=g,s.lineWidth=h,s.beginPath(),s.arc(256,256,_,0,7),s.stroke();s.fillStyle="#ffcb2e",s.beginPath();for(let _=0;_<10;_++){let h=_%2?26:62,g=_*at/5-at/2;s.lineTo(256+Math.cos(g)*h,256+Math.sin(g)*h)}s.fill();let r=new Is(n);r.colorSpace=jt,r.anisotropy=4;let o=new Le(new es(7.2,48),new Gt({map:r}));o.rotation.x=-at/2,e.add(o);let a=new Le(new es(40,24),t("#3a1a6e"));a.rotation.x=-at/2,a.position.y=-.5,e.add(a);let l=[["c","#ffcb2e",0,-.27,0,14.7,.5,14.7,0,0,0,1]];l.push(["c","#ff5db1",0,.35,-5,3.6,.7,3.2],["c","#ffe27a",0,.72,-5,3.3,.08,2.9,0,0,0,1]);for(let _ of[-1,1]){for(let h=0;h<4;h++)l.push(["b",h%2?"#ff4b8b":"#ffcb2e",_*(3.1+h*1.05),2.6+h*.15,-7.2+h*.75,1,6.4,.5,0,-_*.5]);l.push(["c","#5fe0ff",_*2.35,2.2,-6.4,.3,4.4,.3],["s","#fff",_*2.35,4.6,-6.4,.75])}l.push(["b","#4a1f96",0,3.6,-7.8,7,8,.4,0,0,0,1]),e.add(new Le(Kt(l,.06),this.mat));let c=26,u=this.ampoules=new Bi(new xn(.13,8,6),new Gt,c);for(let _=0;_<c;_++){let h=at*_/(c-1);u.setMatrixAt(_,ps.makeTranslation(Math.cos(h)*2.9,1.8+Math.sin(h)*4.3,-6.9)),u.setColorAt(_,Ws.set("#ffe27a"))}e.add(u);let f=[];for(let _=0;_<12;_++){let h=_*at/6;f.push(["b","#8a4bff",Math.sin(h)*1.6,3.9+Math.cos(h)*1.6,-7.5,.3,2.6,.1,0,0,-h,1])}this.soleil=new Le(Kt(f.map(_=>(_=[..._],_[3]-=3.9,_[4]=0,_)),0),this.mat),this.soleil.position.set(0,3.9,-7.5),e.add(this.soleil);let d=document.createElement("canvas");d.width=1024,d.height=288;{let _=d.getContext("2d");_.scale(2,2),_.fillStyle="#160a30",_.beginPath(),_.roundRect?_.roundRect(4,4,504,136,34):_.rect(4,4,504,136),_.fill(),_.lineWidth=7,_.strokeStyle="#ff5db1",_.shadowColor="#ff5db1",_.shadowBlur=16,_.stroke(),_.font="86px Lilita, sans-serif",_.textAlign="center",_.textBaseline="middle",_.shadowColor="#5fe0ff",_.shadowBlur=24,_.fillStyle="#8ff0ff",_.fillText(ch,256,76),_.shadowBlur=0,_.fillStyle="#fff",_.globalAlpha=.55,_.fillText(ch,256,76)}let p=new Is(d);p.colorSpace=jt;let v=new Gt({map:p,transparent:!0});for(let[_,h,g,S]of[[2.5,.36,-3.32,0],[4.2,6.35,-6.6,.06]]){let M=new Le(new yi(_,_*144/512),v);M.position.set(0,h,g),M.rotation.x=S,e.add(M),this.neon=M}this.public=[];let b=[...Array(3)].map(()=>[]),m=0;for(let _=0;_<3;_++)for(let h=0;h<15;h++){let g=-at*.06+(h+_%2*.5)/14*at*1.12,S=9.4+_*1.5,M=Math.cos(g)*S,A=-Math.sin(g)*S+1;Math.abs(M)<5.2&&A<0||b[m++%3].push([M,.1+_*.85,A,x_(m),Math.atan2(-M,-A+1)])}b.forEach((_,h)=>{let g=["#ff8ac0","#7fd0ff","#ffd76b"][h],S=new Bi(Kt([["l",g,0,.3,0,.9,1,.7],["l",["#ffc79a","#8d5a3a","#c98a5b"][h],0,1.05,0,.74,.72,.7],["l",["#5a2c14","#2a1a30","#ffb12f"][h],0,1.28,-.08,.8,.5,.74],["l","#1b1330",-.14,1.08,.34,.1,.13,.06,0,0,0,1],["l","#1b1330",.14,1.08,.34,.1,.13,.06,0,0,0,1],["l","#ffc79a",-.5,.95,.1,.24],["l","#ffc79a",.5,.95,.1,.24]],.04),this.mat,_.length);S.frustumCulled=!1,e.add(S),this.public.push([S,_])}),this.spots=[];let x=new ii(.12,1.5,11,14,1,!0);x.translate(0,-5.5,0);for(let _=0;_<6;_++){let h=new Le(x,t(["#ff5db1","#5fe0ff","#ffe27a"][_%3],.13,1));h.position.set((_-2.5)*2,9.5,-6.6+_%2*.5),e.add(h),this.spots.push(h)}let y=new Zt,C=(_,h,g,S,M,A=.012)=>{let L=new Le(new yi(h,g),t(_));return L.rotation.x=-at/2,L.position.set(S,A,M),y.add(L),L};C("#fff",Dn*2+1.5,On-ci+1.3,0,(ci+On)/2);for(let _=0;_<5;_++)for(let h=0;h<5;h++)C((_+h)%2?"#46c6e8":"#5fd8f4",(Dn*2+1.3)/5+.002,(On-ci+1.1)/5+.002,(_-2)*(Dn*2+1.3)/5,(ci+On)/2+(h-2)*(On-ci+1.1)/5,.02);y.visible=!1,this.piste=y,e.add(y),this.coffres=[-1,0,1].map(_=>{let h=new Zt,g=new Le(this.geo("coffreBas"),this.mat),S=new Le(this.geo("coffreHaut"),this.mat);return S.position.set(0,.74,-.43),h.add(g,S),h.position.set(_*1.75,0,.6),h.visible=!1,h.h=S,e.add(h),h}),this.bombe=new Le(this.geo("bombe"),this.mat),this.bombe.visible=!1,e.add(this.bombe),this.comptoir=new Le(Kt([["b","#8a5228",0,.55,.1,6.1,1.1,.7],...[-2,-1,0,1,2].map(_=>["b","#6e3f1c",_*1.2,.55,.47,.9,.75,.06]),["b","#ffcb2e",0,1.14,.12,6.4,.14,.95],["b","#e3269a",0,.1,.5,6.1,.12,.1],...[-1,0,1].map(_=>["c","#ff5db1",_*1.95,1.23,.12,.62,.04,.62])],.04),this.mat),this.comptoir.visible=!1,e.add(this.comptoir),this.corde=new Zt;let w=new Le(Kt(Array.from({length:24},(_,h)=>["s",h%2?"#e8c27a":"#c9984e",(h-11.5)*.29,0,0,.36,.16,.16,0,0,.3]),.025),this.mat),P=new Le(this.geo("noeud"),this.mat);this.corde.add(w,P),this.corde.visible=!1,e.add(this.corde),this.fosse=new Le(Kt([["c","#fff",0,.02,0,1.5,.05,2.4,0,0,0,1],["c","#ffb21f",0,.05,0,1.25,.05,2.1,0,0,0,1],["s","#ffe27a",-.2,.07,.4,.3,.05,.3,0,0,0,1],["s","#ffe27a",.25,.07,-.3,.22,.05,.22,0,0,0,1]],0),this.mat),this.fosse.visible=!1,e.add(this.fosse),this.marches=[0,1,2,3].map(_=>{let h=[1.5,1,.6,.25][_],g=new Le(Kt([["b",["#ffcb2e","#dfe7f5","#e59a5a","#b98bff"][_],0,h/2,0,1.42,h,1.3],["b","#fff",0,h-.06,.02,1.46,.1,1.32,0,0,0,1]],.05),this.mat);return g.position.set([-.7,.75,-2.1,2.15][_],0,.8),g.visible=!1,g.ht=h,e.add(g),g}),this.anneaux=[0,1,2,3].map(()=>{let _=new Le(new ts(.52,.74,28),t("#fff",.95));return _.rotation.x=-at/2,_.visible=!1,e.add(_),_}),this.fleche=new Le(Kt([["p","#fff",0,0,0,.42,.4,.3,3.14]],.05),this.mat),this.fleche.visible=!1,e.add(this.fleche)}arenes(){let e=wi*2+1.1,t=Vi-.55,n=Nn+.55,s=n-t,r=(t+n)/2,o=(_,h=1)=>new Gt({color:_,transparent:h<1,opacity:h,depthWrite:h===1,side:_n}),a=(_,h,g=5,S=6,M="#fff")=>{let A=[["b",M,0,.01,r,e+.3,.05,s+.3,0,0,0,1]];for(let L=0;L<g;L++)for(let R=0;R<S;R++)A.push(["b",(L+R)%2?_:h,(L-(g-1)/2)*e/g,.035,t+(R+.5)*s/S,e/g,.04,s/S,0,0,0,1]);return A},l=([_,h],g)=>[["c",g,_,.5,h,.86,1,.86],["s",g,_,.5,h,1,.86,1],["c","#fff",_,.24,h,.96,.1,.96],["c","#fff",_,.76,h,.96,.1,.96],["c","#2b2540",_,1.02,h,.7,.04,.7,0,0,0,1]],c={};c.pistolets=[...a("#f2c27c","#e8b066"),...Hs.pistolets.flatMap((_,h)=>l(_,h===4?"#5fe0ff":h%3?"#2f8dff":"#ff4b4b"))];let[u,f,d]=Hs.aveugle;c.aveugle=[["b","#6b3a1c",0,.01,r,e+.3,.05,s+.3,0,0,0,1],...Array.from({length:9},(_,h)=>["b",h%2?"#b8743f":"#a8653a",(h-4)*e/9,.035,r,e/9-.02,.04,s,0,0,0,1]),["c","#e3269a",.1,.06,-.6,2.6,.02,2.6,0,0,0,1],["c","#ffb2dc",.1,.07,-.6,2.1,.02,2.1,0,0,0,1],["b","#7a4a9a",0,.45,t-.1,e+.5,.9,.2],["b","#7a4a9a",-e/2-.12,.3,r,.2,.6,s],["b","#7a4a9a",e/2+.12,.3,r,.2,.6,s],["c","#ffcb2e",u[0],.62,u[1],1.12,.12,1.12],["c","#8a5228",u[0],.3,u[1],.2,.6,.2],["c","#8ff0ff",u[0]+.2,.8,u[1],.16,.28,.16],["c","#ff5db1",u[0]-.15,.8,u[1]+.15,.16,.28,.16],["t","#ff8a1f",f[0],.26,f[1],.8,.5,.8,3.14],...[0,1,2,3,4,5].map(_=>["s",_%2?"#2fc95a":"#1f9a44",f[0]+Math.sin(_*1.05)*.28,.86+_%2*.18,f[1]+Math.cos(_*1.05)*.28,.5,.64,.5]),["s","#5a22c4",d[0],.3,d[1],1.08,.62,1.08],["s","#ffcb2e",d[0],.61,d[1],.2,.1,.2]];let[[p,v]]=Hs.videur,b=t+.3;c.videur=[...a("#57527c","#625c8a",5,6,"#2b2540"),["b","#b9b4d6",0,.05,n-.5,e,.06,1,0,0,0,1],...[-2,-1,0,1,2].map(_=>["b","#fff",_*1.25,.06,n-1.25,.6,.03,.14,0,0,0,1]),...Ri.flatMap(_=>[["b","#e3269a",_,.065,b+1.15,1.1,.03,2.1,0,0,0,1],["b","#ffcb2e",_-.52,.07,b+1.15,.07,.04,2.1,0,0,0,1],["b","#ffcb2e",_+.52,.07,b+1.15,.07,.04,2.1,0,0,0,1],["b","#ffe27a",_,.75,b-.08,1.05,1.5,.1,0,0,0,1],["b","#ffcb2e",_-.62,.8,b,.18,1.7,.4],["b","#ffcb2e",_+.62,.8,b,.18,1.7,.4],["b","#ffcb2e",_,1.72,b,1.5,.2,.44]]),["b","#4a1f96",0,.7,b,2*Ri[1]-1.4,1.4,.3],...[-1,1].map(_=>["b","#4a1f96",_*(Ri[1]+4.05)/2,.7,b,2.65-Ri[1],1.4,.3]),["c","#ff8a1f",p,.25,v,.84,.5,.84],["s","#2fc95a",p,.72,v,.9,.7,.9],["q","#ff5db1",p-.2,.98,v+.22,.2],["q","#ffe27a",p+.22,.9,v+.26,.18],["q","#fff",p,1.08,v,.18]],c.sumo=[["c","#1f6fe0",0,.03,Xt,6.9,.05,6.9,0,0,0,1],["c","#46a6ff",0,.05,Xt,6.5,.05,6.5,0,0,0,1],["t","#8a5228",0,.4,Xt,.9,.8,.9]],this.decor={};for(let _ of Cr){let h=this.decor[_]=new Zt;h.add(new Le(Kt(c[_],.04),this.mat)),h.position.z=Fn,h.visible=!1,this.scene.add(h)}let m=document.createElement("canvas");m.width=512,m.height=128;let x=m.getContext("2d");x.scale(2,2),x.fillStyle="#160a30",x.fillRect(0,0,256,64),x.font="46px Lilita, sans-serif",x.textAlign="center",x.textBaseline="middle",x.fillStyle="#8ff0ff",x.fillText("ENTR\xC9E",128,35);let y=new Is(m);y.colorSpace=jt;let C=new Gt({map:y});for(let _ of Ri){let h=new Le(new yi(1.4,.35),C);h.position.set(_,2,b+.24),h.rotation.x=-.6,this.decor.videur.add(h)}this.table=new Le(Kt([["c","#c47a34",0,.8,0,2,.18,2],["c","#ffcb2e",0,.9,0,1.96,.02,1.96,0,0,0,1],["c","#e2a35c",0,.91,0,1.8,.02,1.8,0,0,0,1],["c","#ffcb2e",0,.92,0,.7,.02,.7,0,0,0,1],["c","#d08c44",0,.93,0,.56,.02,.56,0,0,0,1]],.04),this.mat),this.table.position.z=Xt,this.decor.sumo.add(this.table),this.zone=new Zt;let w=new Le(new ts(1,6,48),o("#ff2f4f",.42)),P=new Le(new ts(.97,1.03,48),o("#ffe27a"));w.rotation.x=P.rotation.x=-at/2,P.position.y=.01,this.zone.add(w,P),this.zone.position.set(0,.075,Xt),this.decor.pistolets.add(this.zone),this.balles=new Bi(new xn(.17,10,8),new Gt,48),this.balles.frustumCulled=!1,this.balles.setColorAt(0,Ws.set("#fff")),this.decor.pistolets.add(this.balles),this.bl=new Map,this.caisses=[0,1,2].map(()=>{let _=new Le(this.geo("caisse0"),this.mat),h=new Le(this.geo("ombre"),this.ombre);return h.rotation.x=-at/2,_.o=h,this.decor.pistolets.add(_,h),_}),this.bulles=[0,1,2,3].map(()=>{let _=new Le(new xn(.85,16,12),new Ds({color:"#8ff0ff",transparent:!0,opacity:.32,shininess:90,depthWrite:!1}));return this.decor.pistolets.add(_),_})}arene(e,t,n,s,r){for(let o of Cr)this.decor[o].visible=o===t;if(t==="sumo"?(this.tr=Bn(this.tr||n.r,n.r,8,s),this.table.scale.set(this.tr,1,this.tr)):this.tr=0,t==="pistolets"){this.zone.visible=n.r<9,this.zone.visible?(this.zr=Bn(this.zr||6,n.r,6,s),this.zone.scale.set(this.zr,1,this.zr)):this.zr=0;let o=new Set,a=0;for(let[l,c,u,f,d]of n.p){let p=this.bl.get(l);p||this.bl.set(l,p={x:c,z:u,sx:c,sz:u}),p.x+=Math.sin(f)*zo*s,p.z+=Math.cos(f)*zo*s,(p.sx!==c||p.sz!==u)&&(p.sx=c,p.sz=u,p.x+=(c-p.x)*.3,p.z+=(u-p.z)*.3),o.add(l),a<48&&(this.balles.setMatrixAt(a,ps.compose(Wi.set(p.x,.85,p.z),Rr.setFromEuler(Ah.set(0,f,0)),Pr.set(1,1,1.7))),this.balles.setColorAt(a++,Ws.set(It[d])))}for(let l of this.bl.keys())o.has(l)||this.bl.delete(l);this.balles.count=a,this.balles.instanceMatrix.needsUpdate=!0,this.balles.instanceColor.needsUpdate=!0,this.caisses.forEach((l,c)=>{let u=n.c[c];l.visible=l.o.visible=!!u,u&&(l.geometry=this.geo("caisse"+u[1]),l.no!==u[0]&&(l.no=u[0],l.h=9),l.h=Math.max(0,Math.min(l.h,u[4]*10)-s*2),l.position.set(u[2],.06+l.h+(l.h?0:Math.abs(Math.sin(r*3+c))*.12),u[3]),l.rotation.y=r*1.2+c,l.scale.setScalar(.82),l.o.position.set(u[2],.08,u[3]))}),this.bulles.forEach((l,c)=>{let u=this.j[c];l.visible=n.v[c]>0&&n.bo[c][2]>0,l.visible&&u&&l.position.set(u.x,.85,u.z-Fn)})}else this.bl.size&&this.bl.clear()}effets(){let t=this.conf=new Bi(new yi(.17,.26),new Gt({side:_n}),170);t.frustumCulled=!1,this.cf=Array.from({length:170},()=>({y:-9}));for(let s=0;s<170;s++)t.setMatrixAt(s,ps.makeScale(0,0,0)),t.setColorAt(s,Ws.set(Cp[s%6]));this.ci=0,this.scene.add(t);let n=this.gout=new Bi(new xn(.5,8,6),new Gt,90);n.frustumCulled=!1,this.gt=Array.from({length:90},()=>({v:0}));for(let s=0;s<90;s++)n.setMatrixAt(s,ps.makeScale(0,0,0)),n.setColorAt(s,Ws.set("#fff"));this.gi=0,this.scene.add(n),this.cibles=Array.from({length:6},()=>{let s=new Zt,r=new Le(new ts(ko-.13,ko,32),new Gt({color:"#ff2f4f"})),o=new Le(new es(ko-.13,28),new Gt({color:"#ff2f4f",transparent:!0,opacity:.38,depthWrite:!1})),a=new Le(this.geo("tarte"),this.mat);return r.rotation.x=o.rotation.x=-at/2,r.position.y=.05,o.position.y=.045,s.add(r,o),s.d=o,s.t=a,s.visible=a.visible=!1,this.scene.add(s,a),s}),this.flaques=Array.from({length:8},()=>{let s=new Le(this.geo("ombre"),new Gt({color:"#fffaf0",transparent:!0,depthWrite:!1}));return s.rotation.x=-at/2,s.visible=!1,s.v=0,this.scene.add(s),s}),this.fi=0}confettis(e=90){for(let t=0;t<e;t++)Object.assign(this.cf[this.ci++%170],{x:(Math.random()-.5)*9,y:7+Math.random()*5,z:-3+Math.random()*6,v:1.6+Math.random()*1.6,r:Math.random()*7,w:2+Math.random()*6})}gerbe(e,t,n,s,r=16,o=4,a=.3){for(let l=0;l<r;l++){let c=this.gi++%90,u=Math.random()*7,f=Math.random();this.gt[c]={x:e,y:t,z:n,vx:Math.cos(u)*o*f,vz:Math.sin(u)*o*f,vy:o*(.5+Math.random()*.7),t:a*(.5+Math.random()),v:1},this.gout.setColorAt(c,Ws.set(s[l%s.length]))}this.gout.instanceColor.needsUpdate=!0}evenement(e,t){let[,n,s,r,o]=e,a=l=>this.j[l];if(n==="lance"){let l=a(s);l&&(l.geste=.32)}else if(n==="creme"||n==="splat"){let l=n==="creme"?r:s,c=n==="creme"?o:r;this.gerbe(l,.4,c,["#fff","#fff6dc","#ff3b4e"],18,3.4,.32);let u=this.flaques[this.fi++%8];u.position.set(l,.03+this.fi%8*.001,c),u.v=1,u.visible=!0,u.scale.setScalar(1.5),n==="creme"&&(this.secousse=.25,a(s).saut=.4)}else if(n==="saut"||n==="urne"||n==="tir"||n==="faux")a(s)&&(a(s).saut=.4);else if(n==="deborde"){let l=a(s);l&&(this.gerbe(l.x+.5,1.3,l.z+.6,["#fff","#ffb21f"],20,3.6,.3),l.saut=.4)}else if(n==="boum"){let l=(s-1)*1.75;this.gerbe(l,1,.6,["#ff8a1f","#ffe27a","#ff3b4e","#4a4266"],45,7,.55),this.secousse=.7}else if(n==="fin"||n==="vide")this.confettis(n==="vide"?40:70);else if(n==="chope"){let l=a(s);l&&(this.gerbe(l.x,1.9,l.z+.5,["#fff","#ffb21f","#ff3b4e"],24,4,.3),l.saut=.4),this.secousse=.3}else if(Cr.includes(t.jeu)&&a(s)){let l=a(s),c=(f,d,p,v,b=.9)=>this.gerbe(l.x,l.y+b,l.z,f,d,p,v),u=["#ffe27a","#ff8a1f","#fff"];n==="feu"?this.gerbe(l.x+Math.sin(l.a)*.7,.9,l.z+Math.cos(l.a)*.7,u,4,2,.16):n==="balle"?(c(["#ff3b4e","#fff"],9,3.4,.2),l.saut=.2):n==="pare"?c(["#8ff0ff","#fff"],14,4,.2):n==="bonus"?(c(Cp,14,4,.2,1.4),l.saut=.4):n==="ko"||n==="pris"||n==="chute"?(c(n==="ko"?u:["#5fe0ff","#fff","#ff5db1"],26,5,.4),l.saut=.4,this.secousse=.3):n==="refoule"?(c(["#fff","#ff5db1"],16,4.5,.28),this.secousse=.15):n==="entre"?this.confettis(35):n==="charge"?c(["#fff","#e8d8ff"],7,2.4,.26,.15):n==="choc"&&this.gerbe(r,1.7,o+Fn,u,12,4.5,.24)}else if(n==="podium")this.confettis(170);else if(n==="offre"){let l=a(r);l&&this.gerbe(l.x,2.6,l.z,["#ffb21f","#fff"],14,3,.22)}else n==="or"?(this.confettis(120),this.secousse=.4):n==="accord"&&this.j.forEach((l,c)=>{arguments[0][2+(t.eq?.[c]||0)]&&this.gerbe(l.x,2.4,l.z,["#ff5db1","#ffe27a"],10,3,.22)})}places(e,t,n){let s=[],r=e.mg,o=e.jeu,a=r&&(e.ph==="jeu"||e.ph==="compte"),l=e.res;for(let c=0;c<4;c++){let u=a&&r.x?this.vu?.[c]||{x:r.x[c],z:r.z[c]}:null,f={x:(c-1.5)*1.36,z:1.1+(c===0||c===3?.35:0),a:0,pose:""},d=l&&l.perd[c];if(e.ph==="podium"){let p=e.pod.o.indexOf(c),v=this.marches[p];f={x:v.position.x,z:.85,y:v.ht,a:0,pose:p===0?"joie":p===3?"triste":"tient"},f.objet=p?"chope":""}else if(e.ph==="bilan")f.pose=d?"triste":"joie";else if(e.ph==="boire"){let p=e.du[c]||e.or.includes(c);if(f.gorgees=e.or.includes(c)?1:e.du[c],f.objet=e.or.includes(c)?"shot":e.j[c].soft?"soft":"chope",f.pose=p?e.fait[c]===1?"boit":e.fait[c]===2?"joie":"tient":"tient",e.or.length){let v=e.or.includes(c),b=v?e.or:[0,1,2,3].filter(y=>!e.or.includes(y)),m=b.indexOf(c),x=b.length;f.x=(m-(x-1)/2)*(v?1.55:x>2?1.85:4.5),f.z=v?2:0,v?f.e=x===1?1.25:x>2?.95:1.1:x===3&&m===1&&(f.x=-.75,f.z=-.4)}e.fait[c]===2&&(f.objet="")}else if(e.ph==="cadeau")f.pose=e.cad.q===c?"joie":"pret";else if((e.ph==="regle"||e.ph==="compte")&&e.eq&&o!=="corde"){let p=[0,1,2,3].filter(v=>e.eq[v]===e.eq[c]).indexOf(c);f.x=(e.eq[c]?1:-1)*(2.05-p*1.3)}else if(e.ph==="regle"&&e.seul>=0){let p=[0,1,2,3].filter(v=>v!==e.seul).indexOf(c);f=c===e.seul?{x:0,z:2.2,a:0,pose:"pret",e:1.12}:{x:(p-1)*1.75,z:p===1?-.6:.1,a:0,pose:"pret"}}if(a){if(o==="tartes"){let p=c===e.seul,v=c===t&&n;f={suivi:1,x:v?n.x:u.x,z:v?n.z:u.z,a:p?at:0,pose:p?"vise":"pret",direct:v,objet:p?"tarte":"",creme:!p&&r.v[c]<2,e:p?1:.82},!p&&!r.v[c]&&(f={x:(b=>(b-1)*2.35||1.55)([0,1,2,3].filter(b=>b!==e.seul).indexOf(c)),z:2.7,a:at*.9,pose:"triste",creme:1,e:.82})}else if(Cr.includes(o)){let p=c===t&&n,v=c===e.seul,b=[0,1,2,3].filter(m=>m!==e.seul).indexOf(c);if(f={suivi:1,x:p?n.x:u.x,z:(p?n.z:u.z)+Fn,a:0,pose:"pret",direct:p,e:.64,sol:.085},o==="pistolets")f.a=r.a[c],f.objet="blaster",f.bras="arme",r.v[c]<=0&&(f={x:(r.o[c]-2)*1.5,z:Nn+Fn+1.15,a:at,pose:"triste",e:.58});else if(o==="aveugle")f.a=v?0:at,v?(f.masque="bandeau",f.bras="avant"):r.v[c]||(f={x:(b-1)*1.5,z:Nn+Fn+1.15,a:at,pose:"triste",e:.58}),t===e.seul&&!v&&(f.cache=r.v[c]&&Math.hypot(r.x[c]-(n?.x??r.x[t]),r.z[c]-(n?.z??r.z[t]))>1.25);else if(o==="videur")f.a=v?0:at,v?(f.masque="lunettes",f.bras="avant"):r.v[c]?f.sonne=r.et[c]>0:f={x:Ri[r.x[c]<0?0:1]+(b-1)*.5,z:Vi+Fn-.9,a:0,pose:"joie",e:.74};else if(o==="sumo"){let m=Pr.set(r.x[c],0,r.z[c]-Xt);f.a=Math.atan2(-m.x,-m.z),f.y=v_,f.sol=.025,f.vite=1,f.bras=r.ch[c]>1?"avant":"",r.v[c]?r.x[c]*r.x[c]+m.z*m.z>r.r*r.r*.7&&(f.sonne=1):f={x:(r.o[c]-2)*1.7,z:Xt+Fn+3.7,a:at,pose:"triste",e:.62}}}else if(o==="coffre"){let p=[0,1,2,3].filter(v=>v!==e.seul).indexOf(c);if(c===e.seul)f={x:0,z:-2,y:0,a:0,pose:r.e==="boum"?r.c.filter(v=>v===r.b).length?"joie":"triste":"parle"};else if(r.c[c]<0)f={x:(p-1)*1.45,z:3,a:at,pose:"pense"};else{let v=[0,1,2,3].filter(x=>r.c[x]===r.c[c]),b=v.indexOf(c),m=r.e==="boum";f={x:(r.c[c]-1)*1.75+(v.length>1?(b-(v.length-1)/2)*.62:0),z:m?2.3:.72+b*.02,y:m?0:1.02,a:0,pose:m?r.c[c]===r.b?"triste":"joie":"assis",fixe:1,e:.86,couche:m&&r.c[c]===r.b}}}else if(o==="soleil"){let p=[0,1,2,3].filter(b=>b!==e.seul).indexOf(c),v=t!==e.seul||r.b==="regarde";this.nv||(this.nv=[1,1,1,1]),(v||e.ph==="compte")&&(this.nv[c]=1-r.d[c]),c===e.seul?f={x:0,z:2.75,a:r.b==="regarde"?at:r.b==="dos"?0:at*.42,pose:r.b==="regarde"?"pret":r.b==="dos"?"":"pense",fixe:1,e:.8}:f={x:(p-1)*1.95,z:-.75,y:.5,a:0,objet:r.v[c]?e.j[c].soft?"soft":"chope":"",niveau:this.nv[c],leve:v&&r.v[c]&&r.d[c]<1?r.l[c]:0,pose:r.v[c]?v&&r.d[c]>=1?"joie":"tient":"triste",fixe:1,e:.92}}else if(o==="corde"){let p=[0,1,2,3].filter(b=>e.eq[b]===e.eq[c]).indexOf(c),v=e.eq[c]?1:-1;f={x:v*(1.2+p*.98)+r.p*.85,z:.75,a:-v*at/2*.8,pose:e.ph==="compte"?"pret":"tire",fixe:1,e:.9}}else if(o==="pinte"){f.objet=e.j[c].soft?"soft":"chope";let p=r.v[c];f.niveau=p||0,f.pose=r.e==="bilan"&&r.der[0]===c?"joie":p>=1?"triste":"tient"}else if(o==="chrono")f.pose=r.e==="bilan"?r.der[0]===c?"joie":r.der[3]===c?"triste":"":"pense";else if(o==="differences")f.pose=r.e==="bilan"?r.pts[c]===Math.max(...r.pts)?"joie":r.pts[c]===Math.min(...r.pts)?"triste":"":"pense";else if(o==="coupe")f.pose=r.e==="bilan"?r.der[0]===c?"joie":r.der[3]===c?"triste":"":r.k[c]===null?"pense":"tient";else if(o==="degaine")f.pose=r.e==="bilan"?r.der?.[0]===c?"joie":r.r[c]<0||r.r[c]>9998?"triste":"":r.r[c]===-1?"triste":"pret";else if(o==="vote")f.pose=r.e==="vote"?r.v[c]<0?"pense":"tient":r.top?.includes(c)?"triste":"joie";else if(o==="telepathie"){let p=[0,1,2,3].filter(v=>e.eq[v]===e.eq[c]).indexOf(c);f.x=(e.eq[c]?1:-1)*(2.05-p*1.3),f.pose=r.e==="choix"?"pense":r.ok?.[e.eq[c]]?"joie":"triste"}}s.push(f)}return s}regard(e){let t=this.cadre(e);if(this.w<this.h*1.15)return t;let n=e?.mg&&(e.ph==="jeu"||e.ph==="compte")?e.jeu:"";return n==="tartes"?{...t,z:.1,h:8.4,a:1.05,dy:0}:n==="sumo"?{...t,h:9,a:1,dy:-.02}:Cr.includes(n)?{...t,z:Fn-.95,h:8.7,a:1.15,dy:0}:{...t,dx:e?.ph==="accueil"?.24:.17,dy:n==="soleil"?-.1:n==="corde"?.03:Math.min(t.dy||0,.03)}}cadre(e){let t=e?.jeu,n=e?.mg&&(e.ph==="jeu"||e.ph==="compte");return e?.ph==="accueil"?{x:0,y:2.3,z:-3,w:5.2,h:6,a:.1}:n&&t==="tartes"?{x:0,y:0,z:-.1,w:6.5,h:12.6,a:.85,dy:-.045}:n&&t==="sumo"?{x:0,y:.6,z:Xt+Fn+.3,w:6.3,h:12.6,a:.82,dy:-.05}:n&&Cr.includes(t)?{x:0,y:0,z:Fn-.85,w:6.5,h:13.4,a:.95,dy:-.035}:n&&t==="soleil"?{x:0,y:1.05,z:.5,w:6.5,h:8.4,a:.44,dy:.1}:n&&t==="coffre"?{x:0,y:.9,z:.3,w:6.3,h:8,a:.42,dy:.07}:n&&t==="corde"?{x:0,y:1,z:.6,w:7.7,h:7,a:.24,dy:.1}:e?.ph==="podium"?{x:0,y:1.9,z:.5,w:7,h:7,a:.12,dy:.16}:{x:0,y:1.6,z:.4,w:e?.ph==="boire"?7.6:7.1,h:7,a:.17,dy:e?.ph==="bienvenue"?.02:.11}}image(e,t,n,s,r){this.time+=n;let o=this.time;this.rythme(n);{let g=this.r.domElement;g.clientWidth&&(g.clientWidth!==this.w||g.clientHeight!==this.h)&&this.taille()}let a=e&&e.mg&&(e.ph==="jeu"||e.ph==="compte")?e.jeu:"",l=e?.mg;if(e?.j){e.j.forEach((M,A)=>{let L=M.perso+It[A];this.cle[A]!==L&&(this.j[A]?.libere(),this.j[A]=new lc(this,Io(M.perso,It[A])),this.cle[A]=L)}),this.places(e,t,s).forEach((M,A)=>{let L=this.j[A];L.ivre=e.j[A].soft?0:Math.min(.2,e.j[A].s.bu*.013),L.tient(M.objet||""),L.masque(M.masque||(M.creme?"creme":"")),L.anime(n,M);let R=this.anneaux[A];R.visible=!!e.eq&&!!e.jeu&&["regle","compte","jeu","bilan"].includes(e.ph),R.visible&&(R.position.set(L.x,L.y+.04,L.z),R.material.color.set(ac[e.eq[A]]))});let S=this.j[t];this.fleche.visible=!!S&&!!a&&!(a==="coffre"&&t===e.seul),S&&(this.fleche.position.set(S.x,S.y+3*S.e+Math.sin(o*5)*.1,S.z),this.fleche.rotation.y=o*2)}else this.j.forEach(g=>g?.libere()),this.j=[],this.cle=[],this.anneaux.forEach(g=>{g.visible=!1}),this.fleche.visible=!1;this.neon.position.y=e?.ph==="accueil"?5.75:6.35;let c=this.kader,u=e?.ph==="accueil"||!e?.j;c.anime(n,{x:0,z:-4.8,y:.72,a:Math.sin(o*.5)*.25,pose:r?"parle":e?.ph==="bilan"||e?.ph==="podium"?"joie":"",e:u?1.5:1.62});let f=r&&Math.sin(o*21)+Math.sin(o*13.7)>-.2?this.ouverte:this.fermee;if(c.p.body.geometry!==f&&(c.p.body.geometry=f),this.piste.visible=a==="tartes",this.coffres.forEach((g,S)=>{g.visible=a==="coffre";let M=l?.e==="boum"||t===e?.seul&&l?.e==="cache";if(g.visible){g.h.rotation.x=Bn(g.h.rotation.x,M?-1.5:0,9,n);let A=l.e==="suspense"?.05:0;g.position.x=(S-1)*1.75+Math.sin(o*47+S)*A,g.scale.setScalar(l.e==="suspense"?1+Math.sin(o*30+S*2)*.03:1)}}),this.bombe.visible=a==="coffre"&&(l.e==="boum"||t===e.seul&&l.b>=0),this.bombe.visible){let g=l.e==="boum"?1.25:.8;this.bombe.scale.setScalar(g*(1+Math.sin(o*9)*.05)),this.bombe.position.set((l.b-1)*1.75,l.e==="boum"?.8:1.7,l.e==="boum"?.6:-.5)}this.corde.visible=this.fosse.visible=a==="corde",a==="corde"&&(this.cp=Bn(this.cp||0,l.p,11,n),this.corde.position.set(this.cp*.85,.92+Math.sin(o*40)*.012,.98),this.fosse.position.set(0,0,.75)),this.marches.forEach(g=>{g.visible=e?.ph==="podium"}),this.comptoir.visible=a==="soleil",this.arene(e,a,l,n,o);let d=a==="tartes"?l.p:[],p=e?.seul>=0?this.j[e.seul]:null;this.cibles.forEach((g,S)=>{let M=d[S];if(g.visible=g.t.visible=!!M,!M)return;(g.no!==M[0]||Math.abs(g.tt-M[3])>.25)&&(g.no=M[0],g.tt=M[3]),g.tt=Math.max(0,g.tt-n);let A=1-g.tt/bh;g.position.set(M[1],0,M[2]),g.d.scale.setScalar(Math.max(.05,A));let L=p?p.x:0,R=p?p.z:3.6;g.t.position.set(L+(M[1]-L)*A,1.8*(1-A)+Math.sin(A*at)*2.4+.15,R+(M[2]-R)*A),g.t.rotation.set(-1-A*6,0,o*4)});for(let g of this.flaques)g.visible&&(g.v-=n*.4,g.material.opacity=Math.min(.9,g.v*1.5),g.visible=g.v>0&&a==="tartes");let v=e?.ph==="bilan"||e?.ph==="podium"||e?.ph==="cadeau"?1:.35;if(this.pf=(this.pf||0)+1,this.pf%2)for(let[g,S]of this.public)S.forEach(([M,A,L,R,N],B)=>{let H=Math.abs(Math.sin(o*(3.5+R*2.5)+R*9))*v;Rr.setFromEuler(Ah.set(0,N,Math.sin(o*2+R*9)*.1)),g.setMatrixAt(B,ps.compose(Wi.set(M,A+H*.6,L),Rr,Pr.setScalar(1.05)))}),g.instanceMatrix.needsUpdate=!0;this.spots.forEach((g,S)=>g.rotation.set(-.1+Math.sin(o*.7+S)*.2,0,Math.sin(o*.55+S*1.7)*.5)),this.soleil.rotation.z=o*.2;let b=o*7|0;if(b!==this.aph){this.aph=b;for(let g=0;g<26;g++)this.ampoules.setColorAt(g,Ws.set((g+b)%3?"#a8641a":"#fff3b0"));this.ampoules.instanceColor.needsUpdate=!0}e?.ph==="podium"&&Math.random()<n*14&&this.confettis(3);let m=!1;this.cf.forEach((g,S)=>{g.y<-8||(m=!0,g.y-=g.v*n,g.r+=g.w*n,g.y<0?(g.y=-9,this.conf.setMatrixAt(S,ps.makeScale(0,0,0))):(Rr.setFromEuler(Ah.set(g.r,g.r*.7,g.r*.3)),this.conf.setMatrixAt(S,ps.compose(Wi.set(g.x+Math.sin(g.r)*.3,g.y,g.z),Rr,Pr.setScalar(1)))))}),m&&(this.conf.instanceMatrix.needsUpdate=!0),this.conf.visible=m;let x=!1;this.gt.forEach((g,S)=>{if(g.v<=0)return;x=!0,g.v-=n*1.6,g.vy-=14*n,g.x+=g.vx*n,g.y=Math.max(.05,g.y+g.vy*n),g.z+=g.vz*n;let M=Math.max(0,g.v)*g.t;this.gout.setMatrixAt(S,ps.compose(Wi.set(g.x,g.y,g.z),Rr.identity(),Pr.setScalar(M)))}),x&&(this.gout.instanceMatrix.needsUpdate=!0),this.gout.visible=x;let y=this.regard(e),C=this.vue,w=this.cv===null?99:4.5;this.cv=1;for(let g of["x","y","z","w","h","a","dx","dy"])C[g]=Bn(C[g]||0,y[g]||0,w,n);let P=Math.tan(this.cam.fov*at/360),_=Math.max(C.w/2/(P*this.cam.aspect),C.h/2/P);this.secousse=Math.max(0,this.secousse-n);let h=this.secousse*.35;this.cam.position.set(C.x+Math.sin(o*.4)*.2+(Math.random()-.5)*h,C.y+Math.sin(C.a)*_+(Math.random()-.5)*h,C.z+Math.cos(C.a)*_),this.cam.lookAt(C.x,C.y,C.z),this.cam.setViewOffset(this.w,this.h,C.dx*this.w,C.dy*this.h,this.w,this.h),this.scene.fog.near=_+9,this.scene.fog.far=_+34,this.r.render(this.scene,this.cam)}sol(e,t){let n=Wi.set(e/this.w*2-1,1-t/this.h*2,.5).unproject(this.cam).sub(this.cam.position),s=-this.cam.position.y/n.y;return{x:this.cam.position.x+n.x*s,z:this.cam.position.z+n.z*s}}pixel(e,t){let n=Wi.set(e,0,t+Fn).project(this.cam),s=(n.x+1)/2*this.w,r=(1-n.y)/2*this.h;return[s,r,Math.abs((Wi.set(e+1,0,t+Fn).project(this.cam).x+1)/2*this.w-s)]}ecran(e,t=2.75){let n=typeof e=="number"?this.j[e]:e;if(!n)return null;let s=Wi.set(n.x,n.y+t*n.e,n.z).project(this.cam);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h]}portrait(e,t=""){this.pc||(this.pc=new Map);let n=e+t,s=this.pc.get(n);if(s)return s;if(!this.pr2){this.pr2={s:new fr,c:new on(28,1,.1,20),t:new gn(192,192,{samples:4,colorSpace:jt})};let{s:v,c:b}=this.pr2;v.add(new mr("#fff","#a07fd0",2.4));let m=new gr("#fff1d0",1.7);m.position.set(-3,5,6),v.add(m),b.position.set(.7,1.9,4.2),b.lookAt(0,1.52,0)}let{s:r,c:o,t:a}=this.pr2,l=new Zt,c=Io(e,t);for(let v in c){let b=new Le(c[v].geo,this.peau);b.position.set(...c[v].p),l.add(b)}r.add(l),r.background=new Ne(e==="kader"||e==="kaderO"?"#ffcb2e":t).lerp(new Ne("#fff"),.45),this.r.setRenderTarget(a),this.r.render(r,o);let u=new Uint8Array(36864*4);this.r.readRenderTargetPixels(a,0,0,192,192,u),this.r.setRenderTarget(null),r.remove(l);let f=document.createElement("canvas");f.width=f.height=192;let d=f.getContext("2d"),p=d.createImageData(192,192);for(let v=0;v<192;v++)p.data.set(u.subarray((191-v)*768,(192-v)*768),v*768);return d.putImageData(p,0,0),this.pc.set(n,s=f.toDataURL()),s}};var y_=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://mqtt.eclipseprojects.io:443/mqtt"],b_=["localhost","127.0.0.1"].includes(location.hostname),Dp=b_&&new URLSearchParams(location.search).get("relay"),Np=new TextEncoder,M_=new TextDecoder,uc=i=>{let e=Np.encode(i);return[e.length>>8,e.length&255,...e]};function hc(i,e){let t=[],n=e.length;do{let r=n%128;n=n>>7,n&&(r|=128),t.push(r)}while(n);let s=new Uint8Array(1+t.length+e.length);return s[0]=i,s.set(t,1),s.set(e,1+t.length),s}var Rh=class{constructor(e,t,n,s){Object.assign(this,{url:e,topic:t,onText:n,onState:s,ready:!1,wait:500,closed:!1}),this.open()}open(){if(this.closed)return;this.buf=new Uint8Array(0),this.lastIn=Date.now();let e;try{e=this.ws=new WebSocket(this.url,"mqtt")}catch{return this.retry()}e.binaryType="arraybuffer",e.onopen=()=>e.send(hc(16,[...uc("MQTT"),4,2,0,30,...uc("tg"+Math.random().toString(36).slice(2,14))])),e.onmessage=t=>{this.ws===e&&this.read(new Uint8Array(t.data))},e.onclose=()=>{this.ws===e&&this.retry()},clearInterval(this.beat),this.beat=setInterval(()=>{if(Date.now()-this.lastIn>16e3)return this.kick();this.ready&&e.readyState===1&&e.send(hc(192,[]))},5e3)}retry(){clearInterval(this.beat),clearTimeout(this.timer),this.ready=!1,this.onState(),!this.closed&&(this.timer=setTimeout(()=>this.open(),this.wait),this.wait=Math.min(this.wait*1.7,8e3))}kick(){let e=this.ws;this.ws=null;try{e?.close()}catch{}this.wait=500,clearTimeout(this.timer),clearInterval(this.beat),this.ready=!1,this.onState(),this.open()}read(e){this.lastIn=Date.now();let t=new Uint8Array(this.buf.length+e.length);t.set(this.buf),t.set(e,this.buf.length);let n=0;for(;n+2<=t.length;){let s=n+1,r=0,o=1,a;do{if(s>=t.length){this.buf=t.slice(n);return}a=t[s++],r+=(a&127)*o,o*=128}while(a&128&&o<3e8);if(s+r>t.length)break;let l=t[n]>>4,c=t.subarray(s,s+r);if(l===2){if(c[1]!==0){this.ws.close();return}this.ws.send(hc(130,[0,1,...uc(this.topic),0]))}else if(l===9)this.ready=!0,this.wait=500,this.onState();else if(l===3){let u=c[0]<<8|c[1];this.onText(M_.decode(c.subarray(2+u)))}n=s+r}this.buf=t.slice(n)}send(e){this.ready&&this.ws?.readyState===1&&this.ws.bufferedAmount<6e4&&this.ws.send(hc(48,[...uc(this.topic),...Np.encode(e)]))}close(){this.closed=!0,clearInterval(this.beat),clearTimeout(this.timer);try{this.ws?.close()}catch{}}},fc=class{constructor(e,t,n,s){this.me=t,this.seq=0,this.run=Math.random().toString(36).slice(2,6),this.seen=new Set;let r=a=>{let l;try{l=JSON.parse(a)}catch{return}if(!l||typeof l!="object"||typeof l.f!="string"||l.f===t||l.f.length>20)return;let c=l.f+l.r+l.q;this.seen.has(c)||(this.seen.add(c),this.seen.size>1500&&(this.seen=new Set([...this.seen].slice(-500))),n(l))},o=()=>s(this.connected);this.relays=[],this.relays=(Dp?Dp.split(","):y_).map(a=>new Rh(a,"tournee-generale/v1/"+e,r,o)),this.wake=()=>{document.hidden||this.relays.forEach(a=>{(!a.ready||Date.now()-a.lastIn>7e3)&&a.kick()})},document.addEventListener("visibilitychange",this.wake),addEventListener("online",this.wake)}get connected(){return this.relays.some(e=>e.ready)}send(e){let t=JSON.stringify({...e,f:this.me,r:this.run,q:this.seq++});this.relays.forEach(n=>n.send(t))}close(){document.removeEventListener("visibilitychange",this.wake),removeEventListener("online",this.wake),this.relays.forEach(e=>e.close())}},S_={iceServers:[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}]},dc=class{constructor(e,t,n,s){Object.assign(this,{id:e,host:t,signal:n,onMessage:s,tries:0,last:0}),t&&this.offer()}get open(){return this.dc?.readyState==="open"&&performance.now()-this.last<2200}fresh(){this.close();let e=this.pc=new RTCPeerConnection(S_);return e.ondatachannel=t=>this.use(t.channel),e}use(e){this.dc=e,e.onopen=()=>{this.last=performance.now()},e.readyState==="open"&&e.onopen(),e.onmessage=t=>{this.last=performance.now();try{this.onMessage(JSON.parse(t.data))}catch{}}}async full(e){return e.iceGatheringState!=="complete"&&await new Promise(t=>{let n=setTimeout(t,1500);e.onicegatheringstatechange=()=>{e.iceGatheringState==="complete"&&(clearTimeout(n),t())}}),e.localDescription.sdp}async offer(){if(!(typeof RTCPeerConnection>"u")){this.tries++;try{let e=this.fresh();this.use(e.createDataChannel("g",{ordered:!1,maxRetransmits:0})),await e.setLocalDescription(await e.createOffer());let t=await this.full(e);this.pc===e&&this.signal({k:"o",sdp:t})}catch{}this.veille()}}veille(){if(clearTimeout(this.timer),this.ended)return this.close();this.open&&(this.tries=0),this.timer=setTimeout(()=>this.open?this.veille():this.offer(),this.open?3e3:Math.min(6e4,7e3*1.5**this.tries))}async got(e){try{if(e.k==="o"&&!this.host){let t=this.fresh();await t.setRemoteDescription({type:"offer",sdp:String(e.sdp)}),await t.setLocalDescription(await t.createAnswer());let n=await this.full(t);this.pc===t&&this.signal({k:"a",sdp:n})}else e.k==="a"&&this.host&&this.pc?.signalingState==="have-local-offer"&&await this.pc.setRemoteDescription({type:"answer",sdp:String(e.sdp)})}catch{}}send(e){if(!this.open){let t=performance.now();if(this.dc?.readyState==="open"&&t-(this.essai||0)>1e3){this.essai=t;try{this.dc.send("0")}catch{}}return!1}if(this.dc.bufferedAmount>6e4)return!1;try{return this.dc.send(e),!0}catch{return!1}}close(){try{this.dc?.close(),this.pc?.close()}catch{}this.dc=this.pc=null}end(){this.ended=!0,clearTimeout(this.timer),this.close()}};var Ir=function(i,e){let s=i,r=Go[e],o=null,a=0,l=null,c=[],u={},f=function(h,g){a=s*4+17,o=(function(S){let M=new Array(S);for(let A=0;A<S;A+=1){M[A]=new Array(S);for(let L=0;L<S;L+=1)M[A][L]=null}return M})(a),d(0,0),d(a-7,0),d(0,a-7),b(),v(),x(h,g),s>=7&&m(h),l==null&&(l=w(s,r,c)),y(l,g)},d=function(h,g){for(let S=-1;S<=7;S+=1)if(!(h+S<=-1||a<=h+S))for(let M=-1;M<=7;M+=1)g+M<=-1||a<=g+M||(0<=S&&S<=6&&(M==0||M==6)||0<=M&&M<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=M&&M<=4?o[h+S][g+M]=!0:o[h+S][g+M]=!1)},p=function(){let h=0,g=0;for(let S=0;S<8;S+=1){f(!0,S);let M=gs.getLostPoint(u);(S==0||h>M)&&(h=M,g=S)}return g},v=function(){for(let h=8;h<a-8;h+=1)o[h][6]==null&&(o[h][6]=h%2==0);for(let h=8;h<a-8;h+=1)o[6][h]==null&&(o[6][h]=h%2==0)},b=function(){let h=gs.getPatternPosition(s);for(let g=0;g<h.length;g+=1)for(let S=0;S<h.length;S+=1){let M=h[g],A=h[S];if(o[M][A]==null)for(let L=-2;L<=2;L+=1)for(let R=-2;R<=2;R+=1)L==-2||L==2||R==-2||R==2||L==0&&R==0?o[M+L][A+R]=!0:o[M+L][A+R]=!1}},m=function(h){let g=gs.getBCHTypeNumber(s);for(let S=0;S<18;S+=1){let M=!h&&(g>>S&1)==1;o[Math.floor(S/3)][S%3+a-8-3]=M}for(let S=0;S<18;S+=1){let M=!h&&(g>>S&1)==1;o[S%3+a-8-3][Math.floor(S/3)]=M}},x=function(h,g){let S=r<<3|g,M=gs.getBCHTypeInfo(S);for(let A=0;A<15;A+=1){let L=!h&&(M>>A&1)==1;A<6?o[A][8]=L:A<8?o[A+1][8]=L:o[a-15+A][8]=L}for(let A=0;A<15;A+=1){let L=!h&&(M>>A&1)==1;A<8?o[8][a-A-1]=L:A<9?o[8][15-A-1+1]=L:o[8][15-A-1]=L}o[a-8][8]=!h},y=function(h,g){let S=-1,M=a-1,A=7,L=0,R=gs.getMaskFunction(g);for(let N=a-1;N>0;N-=2)for(N==6&&(N-=1);;){for(let B=0;B<2;B+=1)if(o[M][N-B]==null){let H=!1;L<h.length&&(H=(h[L]>>>A&1)==1),R(M,N-B)&&(H=!H),o[M][N-B]=H,A-=1,A==-1&&(L+=1,A=7)}if(M+=S,M<0||a<=M){M-=S,S=-S;break}}},C=function(h,g){let S=0,M=0,A=0,L=new Array(g.length),R=new Array(g.length);for(let O=0;O<g.length;O+=1){let W=g[O].dataCount,X=g[O].totalCount-W;M=Math.max(M,W),A=Math.max(A,X),L[O]=new Array(W);for(let Pe=0;Pe<L[O].length;Pe+=1)L[O][Pe]=255&h.getBuffer()[Pe+S];S+=W;let Q=gs.getErrorCorrectPolynomial(X),be=Vo(L[O],Q.getLength()-1).mod(Q);R[O]=new Array(Q.getLength()-1);for(let Pe=0;Pe<R[O].length;Pe+=1){let J=Pe+be.getLength()-R[O].length;R[O][Pe]=J>=0?be.getAt(J):0}}let N=0;for(let O=0;O<g.length;O+=1)N+=g[O].totalCount;let B=new Array(N),H=0;for(let O=0;O<M;O+=1)for(let W=0;W<g.length;W+=1)O<L[W].length&&(B[H]=L[W][O],H+=1);for(let O=0;O<A;O+=1)for(let W=0;W<g.length;W+=1)O<R[W].length&&(B[H]=R[W][O],H+=1);return B},w=function(h,g,S){let M=Up.getRSBlocks(h,g),A=Op();for(let R=0;R<S.length;R+=1){let N=S[R];A.put(N.getMode(),4),A.put(N.getLength(),gs.getLengthInBits(N.getMode(),h)),N.write(A)}let L=0;for(let R=0;R<M.length;R+=1)L+=M[R].dataCount;if(A.getLengthInBits()>L*8)throw"code length overflow. ("+A.getLengthInBits()+">"+L*8+")";for(A.getLengthInBits()+4<=L*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=L*8||(A.put(236,8),A.getLengthInBits()>=L*8));)A.put(17,8);return C(A,M)};u.addData=function(h,g){g=g||"Byte";let S=null;switch(g){case"Numeric":S=E_(h);break;case"Alphanumeric":S=T_(h);break;case"Byte":S=A_(h);break;case"Kanji":S=w_(h);break;default:throw"mode:"+g}c.push(S),l=null},u.isDark=function(h,g){if(h<0||a<=h||g<0||a<=g)throw h+","+g;return o[h][g]},u.getModuleCount=function(){return a},u.make=function(){if(s<1){let h=1;for(;h<40;h++){let g=Up.getRSBlocks(h,r),S=Op();for(let A=0;A<c.length;A++){let L=c[A];S.put(L.getMode(),4),S.put(L.getLength(),gs.getLengthInBits(L.getMode(),h)),L.write(S)}let M=0;for(let A=0;A<g.length;A++)M+=g[A].dataCount;if(S.getLengthInBits()<=M*8)break}s=h}f(!1,p())},u.createTableTag=function(h,g){h=h||2,g=typeof g>"u"?h*4:g;let S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+g+"px;",S+='">',S+="<tbody>";for(let M=0;M<u.getModuleCount();M+=1){S+="<tr>";for(let A=0;A<u.getModuleCount();A+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+h+"px;",S+=" height: "+h+"px;",S+=" background-color: ",S+=u.isDark(M,A)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},u.createSvgTag=function(h,g,S,M){let A={};typeof arguments[0]=="object"&&(A=arguments[0],h=A.cellSize,g=A.margin,S=A.alt,M=A.title),h=h||2,g=typeof g>"u"?h*4:g,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-title":null;let L=u.getModuleCount()*h+g*2,R,N,B,H,O="",W;for(W="l"+h+",0 0,"+h+" -"+h+",0 0,-"+h+"z ",O+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',O+=A.scalable?"":' width="'+L+'px" height="'+L+'px"',O+=' viewBox="0 0 '+L+" "+L+'" ',O+=' preserveAspectRatio="xMinYMin meet"',O+=M.text||S.text?' role="img" aria-labelledby="'+P([M.id,S.id].join(" ").trim())+'"':"",O+=">",O+=M.text?'<title id="'+P(M.id)+'">'+P(M.text)+"</title>":"",O+=S.text?'<description id="'+P(S.id)+'">'+P(S.text)+"</description>":"",O+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',O+='<path d="',B=0;B<u.getModuleCount();B+=1)for(H=B*h+g,R=0;R<u.getModuleCount();R+=1)u.isDark(B,R)&&(N=R*h+g,O+="M"+N+","+H+W);return O+='" stroke="transparent" fill="black"/>',O+="</svg>",O},u.createDataURL=function(h,g){h=h||2,g=typeof g>"u"?h*4:g;let S=u.getModuleCount()*h+g*2,M=g,A=S-g;return I_(S,S,function(L,R){if(M<=L&&L<A&&M<=R&&R<A){let N=Math.floor((L-M)/h),B=Math.floor((R-M)/h);return u.isDark(B,N)?0:1}else return 1})},u.createImgTag=function(h,g,S){h=h||2,g=typeof g>"u"?h*4:g;let M=u.getModuleCount()*h+g*2,A="";return A+="<img",A+=' src="',A+=u.createDataURL(h,g),A+='"',A+=' width="',A+=M,A+='"',A+=' height="',A+=M,A+='"',S&&(A+=' alt="',A+=P(S),A+='"'),A+="/>",A};let P=function(h){let g="";for(let S=0;S<h.length;S+=1){let M=h.charAt(S);switch(M){case"<":g+="&lt;";break;case">":g+="&gt;";break;case"&":g+="&amp;";break;case'"':g+="&quot;";break;default:g+=M;break}}return g},_=function(h){h=typeof h>"u"?2:h;let S=u.getModuleCount()*1+h*2,M=h,A=S-h,L,R,N,B,H,O={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},W={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},X="";for(L=0;L<S;L+=2){for(N=Math.floor((L-M)/1),B=Math.floor((L+1-M)/1),R=0;R<S;R+=1)H="\u2588",M<=R&&R<A&&M<=L&&L<A&&u.isDark(N,Math.floor((R-M)/1))&&(H=" "),M<=R&&R<A&&M<=L+1&&L+1<A&&u.isDark(B,Math.floor((R-M)/1))?H+=" ":H+="\u2588",X+=h<1&&L+1>=A?W[H]:O[H];X+=`
`}return S%2&&h>0?X.substring(0,X.length-S-1)+Array(S+1).join("\u2580"):X.substring(0,X.length-1)};return u.createASCII=function(h,g){if(h=h||1,h<2)return _(g);h-=1,g=typeof g>"u"?h*2:g;let S=u.getModuleCount()*h+g*2,M=g,A=S-g,L,R,N,B,H=Array(h+1).join("\u2588\u2588"),O=Array(h+1).join("  "),W="",X="";for(L=0;L<S;L+=1){for(N=Math.floor((L-M)/h),X="",R=0;R<S;R+=1)B=1,M<=R&&R<A&&M<=L&&L<A&&u.isDark(N,Math.floor((R-M)/h))&&(B=0),X+=B?H:O;for(N=0;N<h;N+=1)W+=X+`
`}return W.substring(0,W.length-1)},u.renderTo2dContext=function(h,g){g=g||2;let S=u.getModuleCount();for(let M=0;M<S;M++)for(let A=0;A<S;A++)h.fillStyle=u.isDark(M,A)?"black":"white",h.fillRect(A*g,M*g,g,g)},u};Ir.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};Ir.createStringToBytes=function(i,e){let t=(function(){let s=C_(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},o=0,a={};for(;;){let l=s.read();if(l==-1)break;let c=r(),u=r(),f=r(),d=String.fromCharCode(l<<8|c),p=u<<8|f;a[d]=p,o+=1}if(o!=e)throw o+" != "+e;return a})(),n=63;return function(s){let r=[];for(let o=0;o<s.length;o+=1){let a=s.charCodeAt(o);if(a<128)r.push(a);else{let l=t[s.charAt(o)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var hn={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Go={L:1,M:0,Q:3,H:2},ms={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},gs=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(o){let a=0;for(;o!=0;)a+=1,o>>>=1;return a};return s.getBCHTypeInfo=function(o){let a=o<<10;for(;r(a)-r(e)>=0;)a^=e<<r(a)-r(e);return(o<<10|a)^n},s.getBCHTypeNumber=function(o){let a=o<<12;for(;r(a)-r(t)>=0;)a^=t<<r(a)-r(t);return o<<12|a},s.getPatternPosition=function(o){return i[o-1]},s.getMaskFunction=function(o){switch(o){case ms.PATTERN000:return function(a,l){return(a+l)%2==0};case ms.PATTERN001:return function(a,l){return a%2==0};case ms.PATTERN010:return function(a,l){return l%3==0};case ms.PATTERN011:return function(a,l){return(a+l)%3==0};case ms.PATTERN100:return function(a,l){return(Math.floor(a/2)+Math.floor(l/3))%2==0};case ms.PATTERN101:return function(a,l){return a*l%2+a*l%3==0};case ms.PATTERN110:return function(a,l){return(a*l%2+a*l%3)%2==0};case ms.PATTERN111:return function(a,l){return(a*l%3+(a+l)%2)%2==0};default:throw"bad maskPattern:"+o}},s.getErrorCorrectPolynomial=function(o){let a=Vo([1],0);for(let l=0;l<o;l+=1)a=a.multiply(Vo([1,xs.gexp(l)],0));return a},s.getLengthInBits=function(o,a){if(1<=a&&a<10)switch(o){case hn.MODE_NUMBER:return 10;case hn.MODE_ALPHA_NUM:return 9;case hn.MODE_8BIT_BYTE:return 8;case hn.MODE_KANJI:return 8;default:throw"mode:"+o}else if(a<27)switch(o){case hn.MODE_NUMBER:return 12;case hn.MODE_ALPHA_NUM:return 11;case hn.MODE_8BIT_BYTE:return 16;case hn.MODE_KANJI:return 10;default:throw"mode:"+o}else if(a<41)switch(o){case hn.MODE_NUMBER:return 14;case hn.MODE_ALPHA_NUM:return 13;case hn.MODE_8BIT_BYTE:return 16;case hn.MODE_KANJI:return 12;default:throw"mode:"+o}else throw"type:"+a},s.getLostPoint=function(o){let a=o.getModuleCount(),l=0;for(let f=0;f<a;f+=1)for(let d=0;d<a;d+=1){let p=0,v=o.isDark(f,d);for(let b=-1;b<=1;b+=1)if(!(f+b<0||a<=f+b))for(let m=-1;m<=1;m+=1)d+m<0||a<=d+m||b==0&&m==0||v==o.isDark(f+b,d+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let f=0;f<a-1;f+=1)for(let d=0;d<a-1;d+=1){let p=0;o.isDark(f,d)&&(p+=1),o.isDark(f+1,d)&&(p+=1),o.isDark(f,d+1)&&(p+=1),o.isDark(f+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let f=0;f<a;f+=1)for(let d=0;d<a-6;d+=1)o.isDark(f,d)&&!o.isDark(f,d+1)&&o.isDark(f,d+2)&&o.isDark(f,d+3)&&o.isDark(f,d+4)&&!o.isDark(f,d+5)&&o.isDark(f,d+6)&&(l+=40);for(let f=0;f<a;f+=1)for(let d=0;d<a-6;d+=1)o.isDark(d,f)&&!o.isDark(d+1,f)&&o.isDark(d+2,f)&&o.isDark(d+3,f)&&o.isDark(d+4,f)&&!o.isDark(d+5,f)&&o.isDark(d+6,f)&&(l+=40);let c=0;for(let f=0;f<a;f+=1)for(let d=0;d<a;d+=1)o.isDark(d,f)&&(c+=1);let u=Math.abs(100*c/a/a-50)/5;return l+=u*10,l},s})(),xs=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),Vo=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let o=0;o<i.length-s;o+=1)r[o]=i[o+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let o=0;o<n.getLength();o+=1)for(let a=0;a<s.getLength();a+=1)r[o+a]^=xs.gexp(xs.glog(n.getAt(o))+xs.glog(s.getAt(a)));return Vo(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=xs.glog(n.getAt(0))-xs.glog(s.getAt(0)),o=new Array(n.getLength());for(let a=0;a<n.getLength();a+=1)o[a]=n.getAt(a);for(let a=0;a<s.getLength();a+=1)o[a]^=xs.gexp(xs.glog(s.getAt(a))+r);return Vo(o,0).mod(s)},n},Up=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let o={};return o.totalCount=s,o.dataCount=r,o},t={},n=function(s,r){switch(r){case Go.L:return i[(s-1)*4+0];case Go.M:return i[(s-1)*4+1];case Go.Q:return i[(s-1)*4+2];case Go.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let o=n(s,r);if(typeof o>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let a=o.length/3,l=[];for(let c=0;c<a;c+=1){let u=o[c*3+0],f=o[c*3+1],d=o[c*3+2];for(let p=0;p<u;p+=1)l.push(e(f,d))}return l},t})(),Op=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},E_=function(i){let e=hn.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(o){return t.length},n.write=function(o){let a=t,l=0;for(;l+2<a.length;)o.put(s(a.substring(l,l+3)),10),l+=3;l<a.length&&(a.length-l==1?o.put(s(a.substring(l,l+1)),4):a.length-l==2&&o.put(s(a.substring(l,l+2)),7))};let s=function(o){let a=0;for(let l=0;l<o.length;l+=1)a=a*10+r(o.charAt(l));return a},r=function(o){if("0"<=o&&o<="9")return o.charCodeAt(0)-48;throw"illegal char :"+o};return n},T_=function(i){let e=hn.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let o=t,a=0;for(;a+1<o.length;)r.put(s(o.charAt(a))*45+s(o.charAt(a+1)),11),a+=2;a<o.length&&r.put(s(o.charAt(a)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},A_=function(i){let e=hn.MODE_8BIT_BYTE,t=i,n=Ir.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let o=0;o<n.length;o+=1)r.put(n[o],8)},s},w_=function(i){let e=hn.MODE_KANJI,t=i,n=Ir.stringToBytes;(function(o,a){let l=n(o);if(l.length!=2||(l[0]<<8|l[1])!=a)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(o){return~~(s.length/2)},r.write=function(o){let a=s,l=0;for(;l+1<a.length;){let c=(255&a[l])<<8|255&a[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),o.put(c,13),l+=2}if(l<a.length)throw"illegal char at "+(l+1)},r},Fp=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},R_=function(){let i=0,e=0,t=0,n="",s={},r=function(a){n+=String.fromCharCode(o(a&63))},o=function(a){if(a<0)throw"n:"+a;if(a<26)return 65+a;if(a<52)return 97+(a-26);if(a<62)return 48+(a-52);if(a==62)return 43;if(a==63)return 47;throw"n:"+a};return s.writeByte=function(a){for(i=i<<8|a&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let a=3-t%3;for(let l=0;l<a;l+=1)n+="="}},s.toString=function(){return n},s},C_=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|o(l.charCodeAt(0)),s+=6}let a=n>>>s-8&255;return s-=8,a};let o=function(a){if(65<=a&&a<=90)return a-65;if(97<=a&&a<=122)return a-97+26;if(48<=a&&a<=57)return a-48+52;if(a==43)return 62;if(a==47)return 63;throw"c:"+a};return r},P_=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,u,f){s[u*t+c]=f},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let u=2,f=a(u);c.writeByte(u);let d=0;for(;f.length-d>255;)c.writeByte(255),c.writeBytes(f,d,255),d+=255;c.writeByte(f.length-d),c.writeBytes(f,d,f.length-d),c.writeByte(0),c.writeString(";")};let o=function(c){let u=c,f=0,d=0,p={};return p.write=function(v,b){if(v>>>b)throw"length over";for(;f+b>=8;)u.writeByte(255&(v<<f|d)),b-=8-f,v>>>=8-f,d=0,f=0;d=v<<f|d,f=f+b},p.flush=function(){f>0&&u.writeByte(d)},p},a=function(c){let u=1<<c,f=(1<<c)+1,d=c+1,p=l();for(let y=0;y<u;y+=1)p.add(String.fromCharCode(y));p.add(String.fromCharCode(u)),p.add(String.fromCharCode(f));let v=Fp(),b=o(v);b.write(u,d);let m=0,x=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let y=String.fromCharCode(s[m]);m+=1,p.contains(x+y)?x=x+y:(b.write(p.indexOf(x),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(x+y)),x=y)}return b.write(p.indexOf(x),d),b.write(f,d),b.flush(),v.toByteArray()},l=function(){let c={},u=0,f={};return f.add=function(d){if(f.contains(d))throw"dup key:"+d;c[d]=u,u+=1},f.size=function(){return u},f.indexOf=function(d){return c[d]},f.contains=function(d){return typeof c[d]<"u"},f};return r},I_=function(i,e,t){let n=P_(i,e);for(let a=0;a<e;a+=1)for(let l=0;l<i;l+=1)n.setPixel(l,a,t(l,a));let s=Fp();n.write(s);let r=R_(),o=s.toByteArray();for(let a=0;a<o.length;a+=1)r.writeByte(o[a]);return r.flush(),"data:image/gif;base64,"+r},Bp=Ir,YS=Ir.stringToBytes;var yt="#1b1330",Nr=Math.PI*2,Dr=264,zp={solo:[["#ff7fb0","#f0287f"],["#f75fa6","#c4137a"]],ffa:[["#ffd45c","#ff9d14"],["#ffb950","#f5761a"]],duo:[["#6fc0ff","#1f72ea"],["#6fc0ff","#1f72ea"]],"+2":[["#6ff09a","#16a34a"]],"+5":[["#57408f","#150c2b"]]},Xp=[["#f0287f","1 contre 3"],["#ff9d14","Chacun pour soi"],["#1f72ea","2 contre 2"]],Ph=i=>oc.filter(e=>ft[e].mode===i),kp=Ph("ffa"),Lr=Ph("solo"),Ch=Ph("duo"),Hp=[Lr[0],"+2",Lr[1],Ch[0],Lr[2],"+5",Lr[3],Ch[1],Lr[4],...Lr.slice(5),...Ch.slice(2)].filter(Boolean),Or=Array.from({length:Math.max(kp.length,Hp.length)},(i,e)=>[kp[e],Hp[e]]).flat().filter(Boolean),se,Ur=(i,e=3.5)=>{i&&(se.fillStyle=i,se.fill()),e&&(se.lineWidth=e,se.strokeStyle=yt,se.stroke())},Tt=(i,e,t,n,s)=>{se.beginPath(),se.arc(e,t,n,0,Nr),Ur(i,s)},vs=(i,e,t)=>{se.beginPath(),e.forEach(([n,s],r)=>r?se.lineTo(n,s):se.moveTo(n,s)),se.closePath(),Ur(i,t)},qi=(i,e,t,n,s,r)=>vs(i,[[e,t],[e+n,t],[e+n,t+s],[e,t+s]],r),yn=(i,e,...t)=>{se.beginPath(),t.forEach(([n,s],r)=>r?se.lineTo(n,s):se.moveTo(n,s)),se.lineWidth=e,se.strokeStyle=i,se.stroke()},Gp=()=>{se.beginPath(),se.arc(9,3,7,-1.5,1.5),se.lineWidth=9,se.strokeStyle=yt,se.stroke(),se.lineWidth=3,se.strokeStyle="#fff",se.stroke(),qi("#ffb21f",-12,-9,20,25),yn("#ffe08a",3,[-6,-2],[-6,10]),yn("#ffe08a",3,[1,-2],[1,10]);for(let[i,e,t]of[[-10,-10,6],[6,-10,6],[-2,-13,7]])Tt("#fff",i,e,t);Tt("#fff",-2,-9,6,0)},Vp={tartes(){vs("#d98a3a",[[-17,2],[17,2],[11,15],[-11,15]]);for(let[i,e,t]of[[-10,-1,7],[10,-1,7],[0,-5,9]])Tt("#fff",i,e,t);qi("#fff",-11,-3,22,5,0),Tt("#ff3b4e",0,-14,4.5)},coffre(){se.beginPath(),se.moveTo(-16,-2),se.quadraticCurveTo(-16,-15,0,-15),se.quadraticCurveTo(16,-15,16,-2),se.closePath(),Ur("#b8703a"),qi("#8f4f24",-16,-2,32,16),qi("#ffcb2e",-5,-6,10,11),Tt(yt,0,0,2,0)},aveugle(){se.beginPath(),se.arc(-1,0,16,.9,5.1),se.quadraticCurveTo(-8,2,9,12.5),se.closePath(),Ur("#ffe066"),Tt("#8a4bff",10,-7,3,2.5)},videur(){yn(yt,5,[-17,-6],[17,-6]);for(let i of[-9,9])se.beginPath(),se.moveTo(i-8,-7),se.lineTo(i+8,-7),se.quadraticCurveTo(i+8,8,i,8),se.quadraticCurveTo(i-8,8,i-8,-7),Ur("#2b2250"),yn("#fff",2.5,[i-4,-3],[i-1,-3])},soleil(){se.beginPath(),se.moveTo(-18,0),se.quadraticCurveTo(0,-20,18,0),se.quadraticCurveTo(0,20,-18,0),Ur("#fff"),Tt("#2f8dff",0,0,7.5),Tt(yt,0,0,3.2,0),Tt("#fff",2.5,-2.5,1.8,0)},degaine(){vs("#ffe03b",[[4,-18],[-12,3],[-2,3],[-5,18],[12,-5],[2,-5]])},pinte:Gp,coupe(){vs("#ffcb2e",[[-17,4],[14,-13],[17,4]]),qi("#ffb21f",-17,4,34,11),Tt("#e08a00",-6,10,3,0),Tt("#e08a00",8,9,2.5,0),Tt("#e08a00",7,-2,3,0)},chrono(){qi("#ff3b4e",-4,-19,8,6),Tt("#ff3b4e",0,2,15),Tt("#fff",0,2,10,2.5),yn(yt,3,[0,2],[0,-4]),yn(yt,3,[0,2],[4,4])},differences(){yn(yt,10,[5,5],[14,14]),yn("#ff8a1f",4.5,[6,6],[14,14]),Tt("#a8e6ff",-3,-3,11.5,4),yn("#fff",3,[-9,-4],[-5,-9])},vote(){qi("#fff",-7,-18,14,16),yn("#ff3b4e",3,[-3,-14],[3,-8]),yn("#ff3b4e",3,[3,-14],[-3,-8]),qi("#8a4bff",-16,-3,32,18),yn(yt,3.5,[-9,2],[9,2])},pistolets(){vs("#2fc95a",[[-15,-10],[12,-10],[12,-1],[1,-1],[-3,13],[-13,13],[-10,-1],[-15,-1]]),qi("#ffcb2e",-8,-16,11,6),Tt("#3fb4ff",17,-6,3.5,2.5)},sumo(){Tt("#ff4b4b",-9,4,9.5),Tt("#2f8dff",9,4,9.5),vs("#ffe03b",[[0,-19],[3,-12],[10,-12],[4,-7],[0,-2],[-4,-7],[-10,-12],[-3,-12]],2.5);for(let[i,e]of[[-9,1],[9,-1]])Tt(yt,i+e*4,2,1.8,0)},corde(){yn(yt,11,[-18,3],[18,3]),yn("#e8c38a",5.5,[-18,3],[18,3]);for(let i of[-12,-6,6,12])yn("#a87a3c",2,[i-1.5,5.5],[i+1.5,.5]);vs("#ff3b4e",[[-5,-2],[5,-2],[5,16],[0,11],[-5,16]],3)},telepathie(){for(let i of[3.5,0])for(let[e,t,n]of[[-9,-3,8],[9,-3,8],[0,-8,9],[0,1,8]])Tt("#fff",e,t,n,i);Tt("#fff",-8,13,3.5,2.5);for(let i of[-7,0,7])Tt("#8a4bff",i,-4,2.3,0)},"+2":Gp,"+5"(){vs("#ffcb2e",[[-16,12],[-18,-10],[-8,-1],[0,-15],[8,-1],[18,-10],[16,12]]),Tt("#ff3b4e",0,5,3,2),Tt("#3fb4ff",-9,6,2.2,1.5),Tt("#3fb4ff",9,6,2.2,1.5)}};function Ih(i,e=-1){let t=Or.length,n=Math.PI/t,s={};if(se=i.getContext("2d"),se.setTransform(i.width/600,0,0,i.width/600,i.width/2,i.width/2),se.clearRect(-300,-300,600,600),se.lineJoin=se.lineCap="round",Or.forEach((r,o)=>{let a=ft[r],l=a?a.mode:r,c=a?a.court:r+" GORG\xC9ES",u=o*Nr/t-Math.PI/2;s[l]=(s[l]||0)+1;let[f,d]=zp[l][s[l]%zp[l].length],p=se.createRadialGradient(0,0,50,0,0,Dr);p.addColorStop(0,d),p.addColorStop(1,f);let v=()=>{se.beginPath(),se.moveTo(0,0),se.arc(0,0,Dr,u-n,u+n),se.closePath()};v(),se.fillStyle=p,se.fill(),se.lineWidth=5,se.strokeStyle=yt,se.stroke(),se.save(),se.rotate(u),se.beginPath(),se.moveTo(70,-70*Math.tan(n)+4.5),se.lineTo(Dr-4,-(Dr-4)*Math.tan(n)*.985+5),se.lineWidth=2.5,se.strokeStyle="#ffffff66",se.stroke();let b=36;se.font=b+"px Lilita";let m=se.measureText(c).width;m>128&&(se.font=(b=b*128/m)+"px Lilita"),se.textAlign="right",se.textBaseline="middle",se.lineWidth=8,se.strokeStyle=yt,se.strokeText(c,197,2),se.fillStyle=r==="+5"?"#ffcb2e":"#fff",se.fillText(c,197,1),se.translate(231,0),se.rotate(Math.PI/2),se.beginPath(),se.arc(0,3,27,0,Nr),se.fillStyle=yt,se.fill(),se.beginPath(),se.arc(0,0,26,0,Nr),se.fillStyle=r==="+5"?"#8a4bff":"#fff6e0",se.fill(),se.lineWidth=4,se.strokeStyle=yt,se.stroke(),Vp[r]&&Vp[r](),se.restore(),e>=0&&e!==o&&(v(),se.fillStyle="#1b133088",se.fill())}),e>=0){let r=e*Nr/t-Math.PI/2;se.beginPath(),se.moveTo(0,0),se.arc(0,0,Dr-3,r-n,r+n),se.closePath(),se.lineWidth=9,se.strokeStyle="#fff",se.stroke()}}var Wp=20,pc=282,qp=`<path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="${yt}" stroke-width="11"/><path d="M-13-8H-20Q-25-8-25-3V7Q-25 12-20 12H-13" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M-14-16H14L12 22Q12 25 8 25H-8Q-12 25-12 22Z" fill="#ffb21f" stroke="${yt}" stroke-width="4" stroke-linejoin="round"/><path d="M-6-4V16M1-4V16M8-4V16" stroke="#ffe08a" stroke-width="3.500" stroke-linecap="round"/><path d="M-17-13Q-22-22-13-25Q-9-33 0-29Q9-34 13-25Q22-22 17-13Q13-8 9-12Q7-3 2-6Q0-10-3-11Q-12-7-17-13Z" fill="#fff" stroke="${yt}" stroke-width="4" stroke-linejoin="round"/>`,L_=[[-34,-34,5],[-15,-50,6.5],[6,-56,5],[22,-46,7],[38,-28,4.5],[0,-40,4]],$p=()=>`<svg viewBox="-300 -300 600 600" aria-hidden="true"><defs><linearGradient id="orR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".35" stop-color="#ffc21f"/><stop offset=".7" stop-color="#e58a00"/><stop offset="1" stop-color="#ffd452"/></linearGradient><linearGradient id="lui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="omb"><stop offset=".86" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></radialGradient></defs>
<circle r="${Dr}" fill="url(#omb)"/><path d="M-225-92A243 243 0 0 1 225-92Q0-190-225-92Z" fill="url(#lui)"/><circle r="${pc}" fill="none" stroke="${yt}" stroke-width="36"/><circle r="${pc}" fill="none" stroke="url(#orR)" stroke-width="27"/>${Array.from({length:Wp},(i,e)=>{let t=(e+.5)*Nr/Wp,n=`cx="${(Math.cos(t)*pc).toFixed(1)}" cy="${(Math.sin(t)*pc).toFixed(1)}"`;return`<circle ${n} r="8.500" fill="#b4560a" stroke="${yt}" stroke-width="2.500"/><g class="amp${e%2?" b":""}"><circle ${n} r="14" fill="#fff6c0" opacity=".45"/><circle ${n} r="7.500" fill="#fffbe0"/></g>`}).join("")}
<circle r="60" cy="4" fill="${yt}"/><circle r="58" fill="url(#orR)" stroke="${yt}" stroke-width="5"/><circle r="47" fill="#5b2aa8" stroke="${yt}" stroke-width="4"/><g transform="translate(0 5)"><g transform="translate(-20 0)"><g class="pinteR">${qp}</g></g><g transform="translate(20 0) scale(-1 1)"><g class="pinteR">${qp}</g></g>${L_.map(([i,e,t])=>`<circle class="goutte" style="--x:${i}px;--y:${e}px" cy="-20" r="${t}" fill="#fff" stroke="${yt}" stroke-width="2.500"/>`).join("")}</g></svg><b class="fleche"><svg viewBox="0 0 60 74"><path d="M30 70L6 26A25 25 0 1 1 54 26Z" fill="#ff2f7d" stroke="${yt}" stroke-width="6" stroke-linejoin="round"/><circle cx="30" cy="25" r="11" fill="#fff" stroke="${yt}" stroke-width="5"/><path d="M14 18A19 19 0 0 1 25 8" stroke="#ffb3d0" stroke-width="4" fill="none" stroke-linecap="round"/></svg></b>`;var Ke,mc,Jp={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},ui={sons:Jp.get("tgSons")!=="0"};function yc(){try{Ke||(Ke=new(window.AudioContext||window.webkitAudioContext)),Ke.state!=="running"&&Ke.resume()}catch{}}addEventListener("pointerdown",yc,!0);addEventListener("click",yc,!0);function rt(i,e=.15,t="triangle",n=.1,s=i,r=0){if(!ui.sons||Ke?.state!=="running")return;let o=Ke.currentTime+r,a=Ke.createOscillator(),l=Ke.createGain();a.type=t,a.frequency.setValueAtTime(i,o),a.frequency.exponentialRampToValueAtTime(Math.max(30,s),o+e),l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(8e-4,o+e),a.connect(l).connect(Ke.destination),a.start(o),a.stop(o+e)}function wn(i=1,e=.1,t=1200,n=0,s=0){if(!ui.sons||Ke?.state!=="running")return;if(!mc){mc=Ke.createBuffer(1,Ke.sampleRate,Ke.sampleRate);let c=mc.getChannelData(0);for(let u=0;u<c.length;u++)c[u]=Math.random()*2-1}let r=Ke.currentTime+n,o=Ke.createBufferSource(),a=Ke.createBiquadFilter(),l=Ke.createGain();o.buffer=mc,o.loop=!0,a.type="bandpass",a.frequency.value=t,a.Q.value=.8,l.gain.setValueAtTime(s?.001:e,r),s&&l.gain.exponentialRampToValueAtTime(e,r+s),l.gain.exponentialRampToValueAtTime(8e-4,r+i),o.connect(a).connect(l).connect(Ke.destination),o.start(r),o.stop(r+i)}var gc=(i,e=.1,t="triangle",n=.12)=>i.forEach((s,r)=>s&&rt(s,e*2.2,t,n,s,r*e)),dt=i=>({tic:()=>rt(1100,.04,"square",.035,700),bouton:()=>rt(520,.08,"triangle",.1,780),roue:()=>{let e=0;for(let t=0;t<40;t++)e+=.035+(t/40)**3*.3,e<4.3&&rt(900,.035,"square",.04,500,e)},tchin:()=>{for(let e of[.27,.72])rt(2350,.4,"sine",.07,2300,e),rt(3120,.3,"triangle",.035,3060,e)},piece:()=>{let e=.1,t=0;for(;e<4.4;)rt(1250-t*8,.035,"square",.035,700,e),e+=.06+(e/4.4)**3*.42,t++;[4.75,5,5.25,5.5,5.7,5.88].forEach((n,s)=>rt(95+s*9,.13,"sine",.16,60,n)),rt(1500,.25,"triangle",.09,1100,6.25)},choisi:()=>{gc([523,659,784,1046],.08),wn(1.4,.07,1500,.2,.3)},gorgee:()=>rt(250+Math.random()*50,.12,"sine",.16,430),tranche:()=>{rt(1800,.07,"triangle",.1,500),wn(.12,.2,2600),rt(150,.1,"sine",.3,70,.06)},lance:()=>wn(.25,.1,700),splat:()=>{rt(180,.16,"sine",.22,60),wn(.2,.18,500)},creme:()=>{rt(160,.22,"sine",.3,50),wn(.35,.25,600),dt("rires")},rires:()=>{for(let e=0;e<5;e++)rt(420+Math.random()*160,.1,"sawtooth",.018,300,.15+e*.12)},foule:()=>{wn(2.2,.1,1300,0,.4);for(let e=0;e<12;e++)wn(.05,.1,2200,.1+Math.random()*1.6)},boo:()=>{rt(180,.9,"sawtooth",.05,120),rt(186,.9,"sawtooth",.05,116)},trombone:()=>[[311,0],[294,.28],[277,.56],[262,.84]].forEach(([e,t],n)=>rt(e,n===3?.8:.26,"sawtooth",.06,n===3?235:e,t)),tambour:()=>{for(let e=0;e<44;e++)rt(120,.05,"triangle",.07+e*.003,80,e*.05)},boum:()=>{rt(120,.9,"sine",.45,30),wn(.9,.4,300)},feu:()=>{rt(620,.09,"square",.035,160),wn(.07,.06,1800)},balle:()=>rt(240,.12,"sine",.2,90),pare:()=>{rt(1250,.2,"triangle",.1,1500)},coule:()=>wn(.16,.05,700+Math.random()*500),ko:()=>{rt(300,.5,"sawtooth",.07,60),wn(.4,.25,500)},chute:()=>{rt(900,.7,"triangle",.12,120),wn(.3,.22,400,.65)},atchoum:()=>{wn(.12,.06,2500),wn(.3,.25,1500,.14),rt(420,.2,"sawtooth",.04,200,.14)},faux:()=>rt(140,.4,"sawtooth",.1,90),compte:()=>[0,1,2].forEach(e=>rt(440,.15,"square",.06,440,e)),go:()=>rt(880,.4,"square",.08,880),glou:()=>{for(let e=0;e<3;e++)rt(260+e*40,.11,"sine",.22,420+e*50,e*.17)},or:()=>{for(let e=0;e<4;e++)rt(660,.22,"square",.06,990,e*.4),rt(990,.2,"square",.06,660,e*.4+.2)},victoire:()=>{gc([523,523,523,659,784,0,659,784,1046],.13,"square",.06),dt("foule")},offre:()=>gc([660,880],.08),arrive:()=>gc([520,780],.08),seconde:()=>rt(700,.06,"square",.05),tape:()=>rt(300,.04,"square",.025,200)})[i]?.(),Nh=0,Uh=()=>performance.now()<Nh,Zp=i=>{Nh=performance.now()+Math.min(5e3,500+i.length*45)},Oh=()=>{Nh=0},Kp=i=>{ui.sons=i,Jp.set("tgSons",i?"1":"0")},D_=[[0,3,7,10],[5,9,12,15],[10,14,17,21],[3,7,10,14],[8,12,15,19],[5,8,12,15],[7,11,14,17],[7,11,14,17]],N_=[0,null,null,0,null,null,12,null,0,null,7,null,10,null,7,12],U_=[0,0,1,0,0,1,0,0,0,0,1,0,0,1,0,0],O_=[[12,0,15,0,0,17,0,15,0,0,12,0,10,0,0,0],[9,0,12,0,0,15,0,17,0,0,15,0,0,0,0,0],[14,0,17,0,0,22,0,21,0,0,17,0,14,0,0,0],[15,0,14,0,0,10,0,7,0,0,0,0,10,0,12,0],[12,0,15,0,0,19,0,20,0,0,19,0,15,0,0,0],[17,0,15,0,0,12,0,8,0,0,0,0,12,0,15,0],[14,0,0,14,0,0,17,0,19,0,17,0,14,0,11,0],[19,0,17,0,14,0,11,0,7,0,0,0,0,0,0,0]],_c={calme:{t:104,v:.5},normal:{t:112,v:.6},vif:{t:134,v:.72},fete:{t:122,v:.85}},_s=null,vc=0,Fr=0,qo=_c.calme,Wo=0,xc,Lh=i=>130.81*2**(i/12);function Dh(i,e,t,n,s,r){let o=Ke.createOscillator(),a=Ke.createGain(),l=Ke.createBiquadFilter();o.type=n,o.frequency.value=i,l.type="lowpass",l.frequency.setValueAtTime(r,e),l.frequency.exponentialRampToValueAtTime(r*.3,e+t),a.gain.setValueAtTime(8e-4,e),a.gain.exponentialRampToValueAtTime(s,e+.008),a.gain.exponentialRampToValueAtTime(8e-4,e+t),o.connect(l).connect(a).connect(_s),o.start(e),o.stop(e+t+.02)}function jp(i,e,t,n,s="highpass"){if(!xc){xc=Ke.createBuffer(1,Ke.sampleRate/2,Ke.sampleRate);let l=xc.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1}let r=Ke.createBufferSource(),o=Ke.createBiquadFilter(),a=Ke.createGain();r.buffer=xc,o.type=s,o.frequency.value=n,a.gain.setValueAtTime(t,i),a.gain.exponentialRampToValueAtTime(8e-4,i+e),r.connect(o).connect(a).connect(_s),r.start(i),r.stop(i+e)}function F_(i){let e=Ke.createOscillator(),t=Ke.createGain();e.frequency.setValueAtTime(140,i),e.frequency.exponentialRampToValueAtTime(45,i+.12),t.gain.setValueAtTime(.34,i),t.gain.exponentialRampToValueAtTime(8e-4,i+.2),e.connect(t).connect(_s),e.start(i),e.stop(i+.22)}function B_(i,e){let t=vc%16,n=(vc/16|0)%32,s=D_[n%8],r=qo===_c.calme,o=N_[t];if(t%4===0&&(!r||t%8===0)&&F_(i),(t===4||t===12)&&jp(i,.13,r?.06:.12,1500,"bandpass"),(t%2===0||qo===_c.vif)&&jp(i,t%4===2?.09:.035,.045,7500),o!==null&&Dh(Lh(s[0]-12-(s[0]>7?12:0)+o),i,e*1.7,"sawtooth",.2,620),U_[t])for(let l of s.slice(1))Dh(Lh(l+(l>14?0:12)),i,.13,"square",.026,2400);let a=O_[n%8][t];a&&(n>>3)%2&&Dh(Lh(a+12),i,e*2.6,"triangle",.11,3600),vc++}function Yp(){if(Ke?.state!=="running")return;let i=Ke.currentTime+.45;for(Fr<Ke.currentTime&&(Fr=Ke.currentTime+.06);Fr<i;){let e=15/qo.t;B_(Fr+(vc%2?e*.16:0),e),Fr+=e}}function Qp(i,e="normal"){if(i=i&&ui.sons&&Ke?.state==="running",qo=_c[e],!_s){if(!i)return;_s=Ke.createGain(),_s.gain.value=0,_s.connect(Ke.destination)}_s.gain.setTargetAtTime(i?qo.v*.55:0,Ke.currentTime,i?.35:.05),i&&!Wo?(Fr=0,Wo=setInterval(Yp,120),Yp()):!i&&Wo&&(clearInterval(Wo),Wo=0)}window.__tg=1;var Y=i=>document.getElementById(i),Ue=()=>performance.now()/1e3,Cc=i=>Array.from({length:i},()=>"abcdefghijkmnpqrstuvwxyz23456789"[Math.random()*32|0]).join(""),hm=i=>({get(e){try{return i().getItem(e)}catch{return null}},set(e,t){try{i().setItem(e,t)}catch{}}}),hi=hm(()=>localStorage),fm=hm(()=>sessionStorage),Pc=i=>String(i??"").replace(/[<>&"'{}]/g,"").trim().slice(0,12)||"Joueur",zt=[0,1,2,3],zh=i=>i.replace(/ ([!?:»])/g,"\xA0$1").replace(/« /g,"\xAB\xA0"),$n=(i,e,t)=>Math.max(e,Math.min(t,i)),Ce={id:fm.get("tgId")||Cc(8),nom:Pc(hi.get("tgNom")||"Joueur "+(Math.random()*90+10|0)),perso:Math.min(7,Math.max(0,+(hi.get("tgPerso")??Math.random()*8)|0)),soft:hi.get("tgSoft")==="1"?1:0,j:null};fm.set("tgId",Ce.id);var Lt,Ut=null,Ic="",en=new Map,k=null,kr="accueil",dm=0,nm=0,qs=null,Lc="",Tc={verre:'<svg viewBox="0 0 24 24"><path d="M4 7h12v14H4z" fill="#ffb21f" stroke="#1b1330" stroke-width="2"/><path d="M16 10h3a2 2 0 012 2v3a2 2 0 01-2 2h-3" fill="none" stroke="#fff" stroke-width="2.500"/><path d="M3 4h14v5H3z" fill="#fff" stroke="#1b1330" stroke-width="2"/></svg>',soft:'<svg viewBox="0 0 24 24"><path d="M5 7h13l-2 15H7z" fill="#5fe0ff" stroke="#1b1330" stroke-width="2"/><path d="M12 14L15 1" stroke="#ff5db1" stroke-width="3"/></svg>',son:'<svg viewBox="0 0 24 24"><path class="p" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9a4 4 0 010 6M19 6a8 8 0 010 12"/></svg>',muet:'<svg viewBox="0 0 24 24"><path class="p" d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 9l6 6M22 9l-6 6"/></svg>'},zr=(()=>{try{let i=JSON.parse(hi.get("tgVu"));if(i&&typeof i=="object")return i}catch{}return{}})(),kh=class{constructor(e){Object.assign(this,{id:e.id,hote:e.hote,hoteId:e.hoteId,ep:e.ep||1,solo:!!e.solo,jeu:e.jeu||null,S:e.jeu?.S||null,liens:new Map,attente:[],aid:Date.now(),envT:0,pleinT:0,inT:0,entendu:Ue(),a:Ue(),ev:-1,dire:-1,loc:null,tapes:0,k:""}),this.relie()}get moi(){return this.S?this.S.j.findIndex(e=>e.pid===Ce.id):-1}relie(){if(!this.solo){for(let e of this.liens.values())e.end();if(this.liens.clear(),this.hote)for(let e of this.S.j)!e.bot&&e.pid!==Ce.id&&this.lien(e.pid);else this.lien(this.hoteId)}}lien(e){this.liens.has(e)||this.liens.set(e,new dc(e,this.hote,t=>Ut?.send({t:"rtc",to:e,g:this.id,...t}),t=>this.recu(t,e)))}recu(e,t){if(e.g!==this.id)return;if(e.t==="i"&&this.hote){let s=this.S.j.findIndex(o=>o.pid===t),r=this.S.j[s];if(!r)return;e.n>(this.vn?.[t]||0)&&((this.vn||(this.vn={}))[t]=e.n,Array.isArray(e.c)&&typeof e.c[0]=="number"&&((this.heures||(this.heures=[]))[s]=+e.c[7]||0,this.suit(s,e.c[0],e.c[1],this.heures[s])),this.jeu.entree(s,e.c));for(let o of Array.isArray(e.a)?e.a.slice(0,12):[])Array.isArray(o)&&o[0]>r.ack&&(r.ack=o[0],this.jeu.action(s,o[1]),this.vite=!0);return}if(e.t!=="s"||(this.hote?!(e.ep>this.ep):e.ep<this.ep||e.ep===this.ep&&t!==this.hoteId))return;(e.ep>this.ep||t!==this.hoteId)&&(this.ep=e.ep,this.hoteId=t,this.hote=!1,this.jeu=null,this.relie()),this.entendu=Ue();let n=e.s;if(!(this.S&&n.n<=this.S.n&&e.ep===this.sep)){if(e.l){if(!this.S||n.r!==this.S.r||!this.S.mg)return;n.ack.forEach((s,r)=>{this.S.j[r].ack=s}),delete n.ack,Object.assign(this.S,n)}else{if(!Array.isArray(n.j)||n.j.length!==4)return;n.j.forEach(s=>{s.nom=Pc(s.nom),s.perso=$n(s.perso|0,0,7)}),this.S=n}this.sep=e.ep,this.a=Ue(),this.S.mg?.x&&zt.forEach(s=>this.suit(s,this.S.mg.x[s],this.S.mg.z[s],Array.isArray(e.h)?+e.h[s]||0:this.S.clock))}}ordre(e){let t=++this.aid;this.hote?(this.jeu.action(this.moi,e),this.vite=!0):(this.attente.push([t,e]),this.inT=0)}entree(){let e=this.loc;return[e?+e.x.toFixed(2):null,e?+e.z.toFixed(2):null,this.tapes,this.S?.r??-1,+bt.x.toFixed(2),+bt.y.toFixed(2),this.S?.mg?.tp?.[this.moi]??0,+Ue().toFixed(3)]}suit(e,t,n,s){let r=(this.traces||(this.traces=[]))[e],o=Ue()-s,a=this.traces[e]={x:t,z:n,t:s,vx:0,vz:0,e:r&&Math.abs(o-r.e)<.6?r.e+(o-r.e)*.08:o};if(!r)return;let l=s-r.t;if(l<=0){l>-1&&(this.traces[e]=r);return}if(l>.6)return;let c=(t-r.x)/l,u=(n-r.z)/l;Math.hypot(c,u)>7||(a.vx=c*.75+r.vx*.25,a.vz=u*.75+r.vz*.25)}vues(){let e=this.S,t=e.mg;return!t?.x||e.ph!=="jeu"?null:zt.map(n=>{let s=this.traces?.[n],r={x:t.x[n],z:t.z[n]};if(!s||this.hote&&(!this.jeu.humain(n)||n===this.moi))return r;let o=$n(Ue()-s.e-s.t,0,.15);return r.x+=s.vx*o,r.z+=s.vz*o,ft[e.jeu].vitesse?ks(e.jeu,r):r})}tick(e){let t=Ue();if(this.hote){let n=this.moi;for(n>=0&&this.jeu.entree(n,this.entree()),this.reste=(this.reste||0)+Math.min(e,.25);this.reste>1/30;)this.reste-=1/30,this.jeu.tick(1/30);this.a=t;let s=this.S.mg,r=this.S.ph+(ft[this.S.jeu]?.vif||!s?"":s.e+"|"+s.n+"|"+s.k);if(this.S.ph!==this.mPh&&(this.mPh=this.S.ph,hi.set("tgVu",JSON.stringify(zr))),this.solo)return;let o=this.S,a=o.ph==="jeu"&&ft[o.jeu].vif,l=o.j.some(v=>!v.bot&&!v.parti&&v.pid!==Ce.id&&!this.liens.get(v.pid)?.open);if(r!==this.pPh&&(this.pPh=r,this.vite=!0),t-this.envT<(this.vite?.06:a?l?.1:.066:.25))return;let c=this.vite||!a||t-this.pleinT>.6;this.envT=t,this.vite=!1,o.n++;let u=o.mg?.x?zt.map(v=>v!==this.moi&&this.jeu.humain(v)&&this.heures?.[v]||t):void 0,f=c?{t:"s",h:u,g:this.id,ep:this.ep,s:o}:{t:"s",h:u,l:1,g:this.id,ep:this.ep,s:{n:o.n,ph:o.ph,r:o.r,left:+o.left.toFixed(2),clock:o.clock,mg:o.mg,evs:o.evs,evn:o.evn,dire:o.dire,ack:o.j.map(v=>v.ack)}},d=JSON.stringify(f,(v,b)=>typeof b=="number"&&b%1?Math.round(b*1e3)/1e3:b),p=t-(this.relT||0)>1&&c;for(let v of o.j)!v.bot&&!v.parti&&v.pid!==Ce.id&&!this.liens.get(v.pid)?.send(d)&&(p=!0);p&&(this.relT=t,Ut?.send(JSON.parse(d))),c&&(this.pleinT=t)}else{let n=this.moi;this.S&&n>=0&&(this.attente=this.attente.filter(o=>o[0]>this.S.j[n].ack));let s=this.liens.get(this.hoteId),r=this.S?.ph==="jeu"&&ft[this.S.jeu].vif;if(t-this.inT>(r?s?.open?.05:.09:this.attente.length?.15:.7)){this.inT=t;let o={t:"i",g:this.id,n:this.nn=Math.max((this.nn||0)+1,Date.now()%1e10),c:this.entree(),a:this.attente.slice(0,12)};(!s?.send(JSON.stringify(o))||this.attente.length>3)&&Ut?.send(o)}t-this.entendu>4.5&&this.S&&this.releve(t)}}releve(e){let t=this.S;if(t.ph==="podium"&&e-this.entendu<9||[Ce,...en.values()].filter(r=>r.id!==this.hoteId&&t.j.some(o=>o.pid===r.id&&!o.bot)&&(r===Ce||e-r.vu<3.2)).sort((r,o)=>r.j-o.j)[0]!==Ce||!Ut?.connected)return;this.hote=!0,this.hoteId=Ce.id,this.ep++,this.sep=this.ep,t.left=this.left(),zr.vu=t.vu,this.jeu=Vs.reprend(t,zr);let s=t.j.find(r=>!en.has(r.pid)&&r.pid!==Ce.id&&!r.bot);s&&(s.parti=1),this.relie(),this.vite=!0,Ms()}presence(){let e=this.S;if(!(!this.hote||this.solo)){for(let t of e.j)if(!t.bot&&t.pid!==Ce.id){let n=en.has(t.pid)?0:1;n!==t.parti&&(t.parti=n,this.vite=!0,n||(this.liens.get(t.pid)?.end(),this.liens.delete(t.pid),this.lien(t.pid)))}for(let t of en.values())if(!e.j.some(n=>n.pid===t.id)){let n=e.j.find(s=>s.bot)||e.j.find(s=>s.parti);if(!n)break;this.liens.get(n.pid)?.end(),this.liens.delete(n.pid),Object.assign(n,{pid:t.id,nom:t.nom,bot:0,parti:0,soft:t.soft,ack:0}),e.j.some(s=>s!==n&&s.perso===t.perso)||(n.perso=t.perso),this.lien(t.id),this.vite=!0}}}left(){return Math.max(0,this.S.left-(Ue()-this.a))}fin(){for(let e of this.liens.values())e.end()}},jo=i=>{kr=i,Y("accueil").hidden=i!=="accueil",Y("salon").hidden=i!=="salon",Y("haut").hidden=Y("cartes").hidden=i!=="jeu",Y("menu").hidden=!0,i!=="jeu"&&(Y("zone").replaceChildren(),Y("noms").replaceChildren(),Y("stick").style.display="none",Y("annonce").replaceChildren(),Y("ondes").replaceChildren(),Y("nuit").hidden=!0,Y("reseau").textContent="",Oh(),wc="",Rc="")},k_=i=>Lt.portrait(k.S.j[i].perso,It[i]),fn=i=>k.S.j[i].nom,Pi=i=>`<img src="${k_(i)}" alt="">`;function Ac(i=ui.sons){Kp(i);let e=Y("bSon");e.innerHTML=i?Tc.son:Tc.muet,e.classList.toggle("non",!i),e.setAttribute("aria-label",i?"Couper le son":"Remettre le son")}Y("bSon").onclick=()=>Ac(!ui.sons);Y("bMenu").onclick=Ec;var Sc=()=>{let i=hi.get("tgZik");return i==="1"||i!=="0"&&(k?k.hote:kr==="accueil"||Ce.j!==null&&Yh())};function Ec(){let i=Y("menu"),e=k?.S?.j[k.moi];e&&(i.innerHTML=`<div class="boite"><h2>Pause pipi ?</h2><button class="bascule ${e.soft?"oui":""}" data-a="soft">${e.soft?"Je joue sans alcool \u2713":"Passer en mode sans alcool"}</button><button class="bascule ${Sc()?"oui":""}" data-a="zik">Musique sur ce t\xE9l\xE9phone : ${Sc()?"oui":"non"}</button><button class="bascule ${ui.sons?"oui":""}" data-a="sons">Tous les sons : ${ui.sons?"oui":"non"}</button>${k.solo?`<small>Essayer un mini-jeu</small><div class="grille trois jeux">${oc.map(t=>`<button data-jeu="${t}">${ft[t].court}</button>`).join("")}</div>`:""}<small>${k.solo?"Partie contre des bots":"Code de la partie : "+Ic}</small><button data-a="x">Retour au jeu</button><button class="lien" data-a="q">Quitter la partie</button></div>`,i.hidden=!1,i.onclick=t=>{let n=t.target.dataset?.a,s=t.target.dataset?.jeu;if(s)k.jeu.choisit(s),dt("bouton"),i.hidden=!0;else if(n==="soft")Ce.soft=e.soft?0:1,e.soft=Ce.soft,hi.set("tgSoft",String(Ce.soft)),k.ordre({k:"soft",v:Ce.soft}),Ec();else if(n==="zik"){let r=Sc()?"0":"1";hi.set("tgZik",r),r==="1"&&!ui.sons&&Ac(!0),Ec()}else n==="sons"?(Ac(!ui.sons),Ec()):n==="x"||t.target===i?i.hidden=!0:n==="q"&&$h()})}var $h=()=>{Lc=k?.id||"",Dc(),vm(),jo("accueil")},wc="",Rc="",im=null,Fh=i=>i==="videur"?"rest\xE9 dehors":"\xE9limin\xE9",H_=i=>`<span class="puce">${yh[i.mode]}</span>`,sm=i=>zt.filter(e=>k.S.eq[e]===i),G_=i=>`<figure style="--c:${It[i]}">${Pi(i)}<span></span></figure>`,pm=i=>i.seul>=0?[[i.seul],zt.filter(e=>e!==i.seul)]:i.eq?[sm(0),sm(1)]:[zt],V_=i=>`<div class="vs">${pm(i).map(e=>`<div>${e.map(G_).join("")}</div>`).join("VS")}</div>`,W_=(i,e)=>i.querySelectorAll("figure span").forEach((t,n)=>{t.textContent=fn(pm(e).flat()[n])}),q_='<svg viewBox="0 0 24 24"><path fill="#ffcb2e" stroke="#1b1330" stroke-width="2.5" stroke-linejoin="round" d="M12 2l3 6.6 7 .8-5.200 4.900 1.400 7.100L12 17.900 5.800 21.400l1.400-7.100L2 9.400l7-.8z"/></svg>',Hh=(i,e,t=()=>"")=>i.map(n=>`<button data-n="${n}" style="--c:${It[n]}" ${e(n)}>${Pi(n)}<span></span>${t(n)}</button>`).join(""),Gh=i=>i.querySelectorAll(".tetes button").forEach(e=>{e.querySelector("span").textContent=fn(+e.dataset.n)}),ys=(i,e)=>i.querySelectorAll("button[data-n]").forEach(t=>{t.onclick=()=>{dt("bouton"),e(+t.dataset.n,t)}}),Vh=i=>i+(Math.abs(i)>1?" pts":" pt"),Xo="";function X_(i,e){let t=i.mg,n=ft[i.jeu],s=i.ph,r=i.j[e];if(s==="roue")return{k:"roue"+i.r+"+"+i.plus,plein:1,h:`<div id="roueB"><canvas id="roue" width="1000" height="1000"></canvas>${$p()}</div><div class="astuce" id="roueT">${Xp.map(([o,a])=>`<span style="--c:${o}">${a}</span>`).join("")}</div>`,f:o=>{let a=Y("roue"),l=Or.indexOf(i.plus?"+"+i.plus:i.jeu),c=360*6-l*360/Or.length+(Math.random()-.5)*220/Or.length,u=Gs.roue-k.left()>3.5;Ih(a),u?a.style.transition="none":(dt("roue"),o.querySelector(".fleche").classList.add("bat2")),requestAnimationFrame(()=>requestAnimationFrame(()=>{a.style.transform=`rotate(${c}deg)`})),clearTimeout(im),im=setTimeout(()=>{let f=Y("roueT");f&&(f.innerHTML=i.plus?`Tourn\xE9e g\xE9n\xE9rale : <b style="color:#ffcb2e">${li(i.plus)} !</b>`:`${yh[n.mode]} : <b style="color:#ffcb2e">${n.nom}</b>`,f.style.fontSize="min(22px,5.4vw)",Ih(a,l),Y("roueB").classList.add("gagne"),dt("choisi"),dt("tchin"),Lt.confettis(30))},u?50:4350)}};if(s==="regle"){let o=n.mode==="solo"?e===i.seul?"Toi contre tous les autres !":"Tous contre @":n.mode==="duo"?"Tu joues avec @ !":"Chacun pour soi !",a=n.mode==="solo"?i.seul:i.eq?zt.find(l=>l!==e&&i.eq[l]===i.eq[e]):0;return{k:"regle"+i.r,h:`<div class="boite">${H_(n)}<h2>${n.nom}</h2>${V_(i)}<p class="role"></p><p>${n.regle(i,e)}</p>${n.mode==="solo"?`<small>${e===i.seul?"Tu bois 3 gorg\xE9es, moins une par joueur ":"Tu bois 3 gorg\xE9es si tu es "}${Fh(i.jeu)}.</small>`:""}<button class="gros" id="ok">Pr\xEAt !</button></div>`,f:l=>{W_(l,i),l.querySelector(".role").textContent=o.replace("@",fn(a)),Y("ok").onclick=()=>{k.ordre({k:"pret",ph:"regle"}),dt("bouton"),Y("ok").disabled=!0,Y("ok").textContent="On attend les autres\u2026"}}}}if(s==="compte")return{k:"compte"+i.r,h:""};if(s==="jeu")return{...$_[i.jeu](i,t,e),jeu:1};if(s==="bilan"){let o=i.res.perd,a=o[e];return{k:"bilan"+i.r,h:`<div class="boite"><h2>${i.res.egal?"\xC9galit\xE9 !":i.res.gagne.includes(e)?"Gagn\xE9 !":a?"Perdu !":"Tranquille !"}</h2><p>${a?"\xC7a te co\xFBte "+li(a)+".":"Rien \xE0 boire pour toi."}${i.res.gagne.includes(e)?` <b style="color:var(--or)">+${Vh(n.mode==="solo"&&e===i.seul?2:1)}</b>`:""}</p>${n.mode==="solo"?`<small>${e===i.seul?`${i.res.el} joueur${i.res.el>1?"s":""} ${Fh(i.jeu).replace(/é( |$)/,i.res.el>1?"\xE9s$1":"\xE9$1")} sur 3 : 3 \u2212 ${i.res.el} = ${3-i.res.el}`:a?`Tu es ${Fh(i.jeu)}`:"Tu es pass\xE9 entre les gouttes !"}</small>`:""}${i.res.rg?`<div class="clst">${[...zt].sort((l,c)=>i.res.rg[l]-i.res.rg[c]).map(l=>`<div style="--c:${It[l]}"${l===e?' class="moi"':""}><i>${i.res.rg[l]}${i.res.rg[l]>1?"e":"er"}</i>${Pi(l)}<b data-q="${l}"></b><small>${i.res.lb?.[l]||""}</small><u>${o[l]?o[l]+" gorg.":"au sec"}</u></div>`).join("")}</div>`:""}</div>`,f:l=>{l.querySelectorAll("[data-q]").forEach(c=>{c.textContent=fn(+c.dataset.q)}),dt(i.res.gagne.includes(e)?"victoire":a?"trombone":"foule")}}}if(s==="cadeau"){let o=i.cad;if(o.q!==e)return{k:"cad"+i.r+o.d,h:`<div class="boite"><h2>Distribution</h2><p><b></b> ${o.n?"choisit ses victimes\u2026":"a tout donn\xE9 !"}</p><p>${o.d[e]?"Tu re\xE7ois "+li(o.d[e])+" !":"Fais un joli sourire."}</p></div>`,f:l=>{l.querySelector("b").textContent=fn(o.q)}};let a=zt.filter(l=>l!==e);return{k:"cad"+i.r+o.d+o.n,h:`<div class="boite"><h2>${o.n?"Offre "+li(o.n):"Merci pour eux !"}</h2>${o.n?`<div class="grille trois tetes">${Hh(a,()=>"",l=>`<small>${i.du[l]?"boit d\xE9j\xE0 "+i.du[l]:"au sec"}</small>`)}</div><button class="lien" id="rien">Ne rien offrir</button>`:""}</div>`,f:l=>{Gh(l),ys(l,c=>k.ordre({k:"offre",n:c})),Y("rien")&&(Y("rien").onclick=()=>k.ordre({k:"rien"}))}}}if(s==="boire"){let o=i.pf?.[e],a=y=>y?"Face":"Pile",l=o?.e==="tourne"?e:(i.du[e]||i.or.includes(e))&&!i.fait[e]?-1:zt.findIndex(y=>i.pf?.[y]?.e==="tourne");if(l>=0){let y=i.pf[l],C=l===e,w=i.du[l],P=Math.max(0,Th-y.t);return{k:"pf"+i.r+i.plus+l,h:`<div class="boite"><small>${C?"Tu as choisi":'<b class="q"></b> a choisi'}</small><h2>${a(y.c)} !</h2><div class="piece"><i class="${y.r?"face":""}${y.v?" feinte":""}" style="animation-delay:-${P.toFixed(2)}s"><u>PILE</u><u>FACE</u></i></div><small>${C?`Gagn\xE9 : tu offres ${li(w)}. Perdu : tu en bois ${Math.min(Ho,w*2)}.`:`${li(w)} en jeu\u2026`}</small></div>`,f:_=>{_.querySelectorAll(".q").forEach(h=>{h.textContent=fn(l)}),P<1&&dt("piece")}}}if(o&&o.e==="donne"&&!i.fait[e])return{k:"pfd"+i.r+i.plus+i.du,h:`<div class="boite"><small>${a(o.r)}, gagn\xE9 !</small><h2>Offre ${li(i.du[e])}</h2><div class="grille trois tetes">${Hh(zt.filter(y=>y!==e),()=>"")}</div></div>`,f:y=>{Gh(y),ys(y,C=>{k.ordre({k:"donne",n:C}),y.querySelectorAll("button").forEach(w=>{w.disabled=!0})})}};let c=i.du[e],u=i.or.includes(e),f=zt.filter(y=>(i.du[y]||i.or.includes(y))&&!i.fait[y]),d=f.length&&i.att>=Eh,p=`<small>${f.length?"On attend "+f.map(y=>`<b class="q" data-q="${y}"></b>`).join(", "):"Tout le monde est servi !"}</small>${d?'<button id="saute" class="alt">Continuer sans attendre</button>':""}`,v=y=>{y.querySelectorAll(".q").forEach(C=>{C.textContent=fn(+C.dataset.q)});for(let C of["bu","passe"])Y(C)&&(Y(C).onclick=()=>{dt(C==="bu"?"glou":"bouton"),k.ordre({k:C}),Y("bu").disabled=Y("passe").disabled=!0});Y("saute")&&(Y("saute").onclick=()=>{dt("bouton"),k.ordre({k:"saute"}),Y("saute").disabled=!0}),Y("qd")&&(Y("qd").onclick=()=>{dt("bouton"),Xo=b}),Y("qdNon")&&(Y("qdNon").onclick=()=>{dt("bouton"),Xo=""}),ys(y,C=>{k.ordre({k:"qd",c:C}),Xo="",y.querySelectorAll("button").forEach(w=>{w.disabled=!0})})},b=k.id+i.r+"+"+i.plus,m="boire"+b+i.fait+i.du+r.soft+i.or+r.qd+(Xo===b)+i.pf?.map(y=>y.e||""),x=m+d;return c&&!u&&!i.fait[e]&&!r.qd&&Xo===b?{k:m,h:`<div class="boite"><small>Quitte ou double, une seule fois par partie</small><h2>Pile ou face ?</h2><p>Gagn\xE9, tu offres ${c>1?`tes ${c} gorg\xE9es`:"ta gorg\xE9e"}. Perdu, tu en bois ${Math.min(Ho,c*2)}.</p><div class="grille"><button class="b3" data-n="0">Pile</button><button class="b1" data-n="1">Face</button></div><button class="lien" id="qdNon">Finalement, non</button></div>`,f:v}:(c||u)&&!i.fait[e]?{k:m,h:u?`<div class="boite or"><h2>Cul sec dor\xE9 !</h2><p>Le moins de points : ${r.s.pts}. ${r.soft?"Un petit verre de soft, d'un trait.":"Un petit verre seulement. Jamais d'alcool fort."}</p><button class="gros" id="bu" style="background:#e3269a">C'est fait !</button><button id="passe" class="alt">Je passe, sans souci</button></div>`:`<div class="boite"><small>${o&&o.e==="perdu"?`${a(o.r)}, perdu : c'est doubl\xE9`:i.plus?"Tourn\xE9e g\xE9n\xE9rale":r.soft?"Sans alcool":"\xC0 toi de boire"}</small><h2>${li(c)}${r.soft?" de soft":""} !</h2><button class="gros" id="bu">C'est fait !</button>${r.qd?"<small>Pile ou face d\xE9j\xE0 utilis\xE9 dans cette partie</small>":'<button id="qd" class="b1 pf"><i></i><span>Pile ou face<small>Quitte ou double, une fois par partie</small></span></button>'}<button id="passe" class="alt">Je passe mon tour</button></div>`,f:v}:{k:x,h:`<div class="boite"><h2>${o&&o.e==="fini"&&!i.fait[e]?"Bien jou\xE9 !":i.fait[e]===1?"Sant\xE9 !":i.fait[e]===2?"Pas de souci !":i.or.length?"Cul sec dor\xE9 !":"Tu es au sec !"}</h2>${i.or.length&&!u?`<p>Pour ${i.or.map(y=>`<b class="q" data-q="${y}"></b>`).join(" et ")}, avec le moins de points. On applaudit !</p>`:""}${p}</div>`,f:v}}return s==="podium"?{k:"podium"+k.id+k.hote,h:`<div class="titres">${i.pod.o.map((o,a)=>`<div style="--c:${It[o]}"><i>${a+1}</i>${Pi(o)}<span><b></b><small></small></span><u>${Vh(i.j[o].s.pts)}<br>${i.j[o].s.bu} gorg.</u></div>`).join("")}</div>${k.hote?'<button class="gros" id="encore">Encore une partie !</button>':'<div class="astuce">Le cr\xE9ateur peut relancer une partie</div>'}<button class="lien" id="fin">Quitter</button>`,f:o=>{o.querySelectorAll(".titres div").forEach((a,l)=>{let c=i.pod.o[l];a.querySelector("b").textContent=fn(c)+", "+i.pod.t[c][0],a.querySelector("small").textContent=i.pod.t[c][1]}),Y("encore")&&(Y("encore").onclick=()=>iy()),Y("fin").onclick=$h}}:{k:s+i.r,h:""}}var bc=(i,e,t,n,s="")=>({k:i,h:s+(e?`<div class="pas" id="courir"></div><div class="astuce txt">${t}</div>`:`<div class="astuce txt">${n}</div>`),f:()=>{e?mm(Y("courir")):(bt.x=bt.y=0,Y("stick").style.display="none")}}),$_={pistolets:(i,e,t)=>bc("pi"+(e.v[t]>0),e.v[t]>0,"Glisse pour courir, rel\xE2che pour tirer","K.-O. ! Admire la suite."),aveugle:(i,e,t)=>bc("av"+i.seul+e.v[t],e.v[t],t===i.seul?"Suis les atchoum et touche-les !":"Apr\xE8s chaque atchoum, change vite de place !","Tu t'es fait attraper !"),videur:(i,e,t)=>bc("vi"+i.seul+e.v[t],e.v[t],t===i.seul?"Touche-les avant les portes !":"Atteins une porte sans te faire toucher","Tu es \xE0 l'int\xE9rieur, bien jou\xE9 !"),sumo:(i,e,t)=>bc("su"+e.v[t],e.v[t],"Glisse pour avancer, rel\xE2che pour charger","Tomb\xE9 de la table !"),tartes:(i,e,t)=>t===i.seul?{k:"tv",h:'<div class="pas" id="viser"></div><div class="astuce txt">Touche l\xE0 o\xF9 la tarte doit tomber</div>',f:()=>{Y("viser").onpointerdown=n=>{let s=Lt.sol(n.clientX,n.clientY);s.z>On+1.2||Ue()-(k.tirT||0)<.4||k.S.ph!=="jeu"||k.S.mg.cd-(Ue()-k.a)>.04||(k.tirT=Ue(),k.ordre({k:"t",x:+s.x.toFixed(2),z:+s.z.toFixed(2)}))}}}:{k:"te"+(e.v[t]?1:0),h:e.v[t]?'<div class="pas" id="courir"></div><div class="astuce txt">Cours, et bloque les autres !</div>':'<div class="astuce txt">Tu es hors jeu, plein de cr\xE8me !</div>',f:()=>{Y("courir")?mm(Y("courir")):(bt.x=bt.y=0,Y("stick").style.display="none")}},coffre:(i,e,t)=>{let n=["Gauche","Milieu","Droite"],s=(r,o)=>`<div class="grille trois">${n.map((a,l)=>`<button data-n="${l}" class="b${l===1?3:l*1?1:0} ${l===r?"oui":""} ${o||""}">${a}</button>`).join("")}</div>`;if(e.e==="boum"){let r=zt.filter(o=>o!==i.seul&&e.c[o]===e.b);return{k:"cb",h:`<div class="boite"><h2>${r.length?"BOUM !":"Rat\xE9 !"}</h2><p>${r.length?r.length+(r.length>1?" victimes":" victime"):"La bombe explose toute seule."}</p></div>`}}return e.e==="suspense"?{k:"cs",h:'<div class="astuce txt">Ouverture des coffres\u2026</div>'}:t===i.seul?e.e==="cache"?{k:"cc",h:`<div class="boite"><p>O\xF9 caches-tu la bombe ? <small>(secret)</small></p>${s(-1)}</div>`,f:r=>ys(r,o=>k.ordre({k:"b",n:o}))}:{k:"cd"+e.dit,h:`<div class="boite"><small>La bombe est ${Mh[e.b]}. Chut !</small><p>Annonce officielle : \xAB La bombe est\u2026 \xBB</p>${s(e.dit)}</div>`,f:r=>ys(r,o=>k.ordre({k:"dit",n:o}))}:e.e==="cache"?{k:"ca",h:'<div class="astuce txt"><b></b> cache la bombe\u2026</div>',f:r=>{r.querySelector("b").textContent=fn(i.seul)}}:{k:"ce"+e.c[t],h:`<div class="boite"><p>Sur quel coffre t'assieds-tu ?</p>${s(e.c[t])}</div>`,f:r=>ys(r,(o,a)=>{r.querySelectorAll("button").forEach(l=>l.classList.toggle("oui",l===a)),k.ordre({k:"c",n:o})})}},degaine:(i,e,t)=>e.e==="bilan"?{k:"dr"+e.n,h:`<div class="boite"><h2>Duel ${e.n+1} sur 3</h2><div class="titres">${[...zt].sort((n,s)=>(e.r[n]<0?1e5:e.r[n])-(e.r[s]<0?1e5:e.r[s])).map((n,s)=>`<div style="--c:${It[n]}" data-q="${n}"><i>${s+1}</i>${Pi(n)}<b></b><u>${e.r[n]<0?"Faux d\xE9part":e.r[n]>9998?"Trop tard":e.r[n]+" ms"}<br>${Vh(e.pts[n])}</u></div>`).join("")}</div></div>`,f:n=>n.querySelectorAll("[data-q]").forEach(s=>{s.querySelector("b").textContent=fn(+s.dataset.q)})}:{k:"dj"+e.n,h:'<div class="panneau"><span class="mot"></span></div><button class="feu" id="feu">D\xE9gaine&nbsp;!</button>',f:()=>{k.t0=0,k.motK="",Y("feu").onpointerdown=()=>{let n=k.S.mg;if(k.tir===i.r+"-"+n.n||n.e==="bilan")return;k.tir=i.r+"-"+n.n;let s=k.t0?Math.round(performance.now()-k.t0):-1;s<0&&dt("faux"),Y("feu").disabled=!0,Y("feu").textContent=s<0?"Trop t\xF4t !":s+" ms",k.ordre({k:"d",n:n.n,ms:s})}}},pinte:(i,e,t)=>e.e==="bilan"?{k:"pr"+e.n,h:`<div class="boite"><h2>Pinte ${e.n+1} sur 3</h2><div class="titres">${e.der.map((n,s)=>{let r=e.v[n],o=(r-e.c)*100;return`<div style="--c:${It[n]}" data-q="${n}"><i>${s+1}</i>${Pi(n)}<b></b><u>${r>=1?"\xC7a d\xE9borde !":r?Math.abs(o)<1.2?"Parfaite !":(o>0?"+":"\u2212")+Math.abs(o).toFixed(0)+" %":"Verre vide"}<br>Total ${e.ec[n].toFixed(1).replace(".",",")} %</u></div>`}).join("")}</div></div>`,f:n=>n.querySelectorAll("[data-q]").forEach(s=>{s.querySelector("b").textContent=fn(+s.dataset.q)})}:{k:"pj"+i.r+e.n,h:`<div class="astuce txt" id="pinteT">${["Garde appuy\xE9, l\xE2che sur le trait","Attention, \xE7a coule plus vite !","Chope opaque : devine quand l\xE2cher !"][e.n]}</div><div class="bar"><div class="pinte ${e.o?"opaque":""}"><u></u><div class="jus ${i.j[t].soft?"soft":""}"></div>${e.o?"<s></s>":""}<em style="bottom:${e.c*100}%"></em></div><button class="feu" id="verse">Verse !</button></div>`,f:()=>{let n=k.pinte={n:e.n,d:e.d,v:e.v[t]??0,t0:0,fini:e.v[t]!==null,son:0},s=Y("verse");n.fini&&(s.disabled=!0),n.stop=()=>{!n.t0||n.fini||(n.v=Math.min(1,(performance.now()-n.t0)/1e3/n.d),n.fini=!0,s.disabled=!0,s.textContent=n.v>=1?"Oups !":"Servi !",Y("pinteT").textContent=n.v>=1?"\xC7a d\xE9borde ! Une gorg\xE9e pour toi.":"On attend les autres\u2026",dt(n.v>=1?"splat":"bouton"),k.ordre({k:"p",n:n.n,v:+n.v.toFixed(4)}))},s.onpointerdown=r=>{if(r.preventDefault(),!(n.fini||n.t0)){n.t0=performance.now();try{s.setPointerCapture(r.pointerId)}catch{}s.textContent="L\xE2che !"}},s.onpointerup=s.onpointercancel=s.onlostpointercapture=()=>n.stop()}},coupe:(i,e,t)=>{let n=fs[e.f],s=o=>o.toFixed(1).replace(".",","),r='<canvas id="planche"></canvas>';return e.e==="bilan"?{k:"cr"+i.r+e.n,h:`<div class="boite"><small>Planche ${e.n+1} sur 3</small><h2>Il fallait ${e.c} %</h2><div class="titres">${e.der.map((o,a)=>`<div style="--c:${It[o]}" data-q="${o}"><i>${a+1}</i>${Pi(o)}<b></b><u>${e.v[o]===null?"Pas coup\xE9":s(e.v[o])+" %"}<br>\xC9carts : ${s(e.ec[o])} %</u></div>`).join("")}</div></div>`,f:o=>o.querySelectorAll("[data-q]").forEach(a=>{a.querySelector("b").textContent=fn(+a.dataset.q)})}:{k:"cj"+i.r+e.n,h:`<div class="boite coupe"><small>Planche ${e.n+1} sur 3. La part de gauche doit faire :</small><h2><b>${e.c} %</b> ${n.nom}</h2>${r}<button class="gros" id="tranche">Coupe !</button></div>`,f:()=>{let o=Y("planche"),a=Y("tranche"),l=Math.min(2,devicePixelRatio||1);o.width=640*l,o.height=330*l;let c=o.getContext("2d");c.scale(l,l);let u=k.coupe={n:e.n,p:No(e.f,e.a),cv:o,x:c,k:e.k[t]??60,t0:e.k[t]===null?0:-9e9,fini:e.k[t]!==null,net:null},f=null,d=0;u.coupe=()=>{u.fini||(u.fini=!0,u.t0=performance.now(),a.disabled=!0,a.textContent="On attend les autres\u2026",dt("tranche"),navigator.vibrate?.(40),k.ordre({k:"c",n:u.n,x:+u.k.toFixed(1)}))},u.fini&&(a.disabled=!0,a.textContent="On attend les autres\u2026");let p=v=>{let b=o.getBoundingClientRect();return(v.clientX-b.left)/b.width*640};o.onpointerdown=v=>{if(v.preventDefault(),!u.fini){f=v.pointerId;try{o.setPointerCapture(f)}catch{}d=p(v),Math.abs(d-u.k)>45&&(u.k=$n(d,14,626))}},o.onpointermove=v=>{if(v.pointerId!==f||u.fini)return;let b=p(v);u.k=$n(u.k+b-d,14,626),d=b},o.onpointerup=o.onpointercancel=()=>{f=null},a.onpointerdown=v=>{v.preventDefault(),u.coupe()}}}},chrono:(i,e,t)=>{let n=(r,o)=>r.toFixed(o).replace(".",",")+" s",s=`${String(e.c).replace(".",",")} secondes`;return e.e==="bilan"?{k:"chr"+e.n,h:`<div class="boite"><small>Manche ${e.n+1} sur 3</small><h2>Il fallait ${s}</h2><div class="titres">${e.der.map((r,o)=>{let a=e.k[r]-e.c;return`<div style="--c:${It[r]}" data-q="${r}"><i>${o+1}</i>${Pi(r)}<b></b><u>${n(e.k[r],2)}<br>${Math.abs(a)<.005?"Parfait !":(a>0?"+":"\u2212")+n(Math.abs(a),2)}</u></div>`}).join("")}</div></div>`,f:r=>r.querySelectorAll("[data-q]").forEach(o=>{o.querySelector("b").textContent=fn(+o.dataset.q)})}:e.e==="annonce"?{k:"cha"+i.r+e.n,h:`<div class="boite"><small>Manche ${e.n+1} sur 3 : temps \xE0 deviner</small><h2 class="but">${s}</h2><div class="mini" id="rebours"></div></div>`}:{k:"chj"+i.r+e.n,h:`<div class="mini" id="mini">0,0</div><div class="astuce txt" id="chT">Appuie \xE0 ${s}</div><button class="stop" id="stop">STOP !</button>`,f:()=>{let r=Y("stop"),o=e.n,a=e.c+ft.chrono.MAX-e.t+Ue()-k.a,l=performance.now()-(a>1?a*1e3:0),c=()=>{r.disabled=!0,r.textContent="?",Y("chT").textContent="C'est not\xE9 ! Ne dis rien aux autres\u2026"};if(e.k[t]!==null)return c();k.chr=l,a<1&&dt("go"),r.onpointerdown=u=>{if(u.preventDefault(),r.disabled)return;let f=(performance.now()-l)/1e3;f<.4||(k.ordre({k:"t",n:o,v:+f.toFixed(2)}),c())}}}},differences:(i,e,t)=>({k:"df"+i.r,cl:"affi",h:`<div class="astuce txt" id="difT"></div><canvas class="affiche"></canvas><canvas class="affiche"></canvas><div class="compte txt">${zt.map(n=>`<b style="--c:${It[n]}">0</b>`).join("")}</div>`,f:n=>{let s=Math.min(2,devicePixelRatio||1),r=[...n.querySelectorAll("canvas")],o=k.dif={cv:r,x:r.map(a=>{a.width=400*s,a.height=220*s;let l=a.getContext("2d");return l.scale(s,s),l}),cle:"",croix:null,bloc:0,mien:[]};r.forEach((a,l)=>{a.onpointerdown=c=>{c.preventDefault();let u=k?.S?.mg;if(k?.S?.jeu!=="differences"||u?.e!=="cherche"||Ue()<o.bloc)return;let f=a.getBoundingClientRect(),d=(c.clientX-f.left)/f.width*400,p=(c.clientY-f.top)/f.height*220,v=_h(u.s,u.d.filter((b,m)=>u.q[m]===null&&!o.mien.includes(u.d[m])),d,p);if(v>=0){o.mien.push(v),dt("bouton"),k.ordre({k:"d",n:v});return}_h(u.s,u.d,d,p)>=0||(o.croix=[l,d,p],o.bloc=Ue()+1,dt("faux"),navigator.vibrate?.(60))}})}}),vote:(i,e,t)=>{let n=zt.filter(r=>r!==t),s=e.v[t];return e.e==="vote"?{k:"v"+e.n,h:`<div class="boite"><small>Question ${e.n+1} sur 2 : qui est le plus capable de\u2026</small><p style="font-size:22px"></p><div class="grille trois tetes">${Hh(n,r=>r===s?'class="oui"':"")}</div><small id="votes"></small></div>`,f:r=>{r.querySelector("p").textContent=zh(e.q+" ?"),Gh(r),ys(r,(o,a)=>{r.querySelectorAll(".tetes button").forEach(l=>l.classList.toggle("oui",l===a)),k.ordre({k:"v",n:o})})}}:{k:"vr"+e.n,h:`<div class="boite"><small></small><div class="titres">${[...zt].sort((r,o)=>e.c[o]-e.c[r]).map(r=>`<div style="--c:${It[r]}" data-q="${r}"><i>${e.c[r]}</i>${Pi(r)}<b></b><u>voix</u></div>`).join("")}</div></div>`,f:r=>{r.querySelector("small").textContent="\u2026 "+e.q+" ?",r.querySelectorAll("[data-q]").forEach(o=>{o.querySelector("b").textContent=fn(+o.dataset.q)})}}},soleil:(i,e,t)=>t===i.seul?{k:"sb"+i.r,h:'<div class="astuce txt" id="solT"></div><div class="grille" id="solB"><button class="b0" id="retour">Retourne-toi !</button><button class="b1" id="feinte">Feinte</button></div>',f:()=>{for(let[n,s]of[["retour",0],["feinte",1]])Y(n).onpointerdown=r=>{r.preventDefault(),!Y(n).disabled&&(k.ordre({k:"r",f:s}),s||(Y("retour").disabled=Y("feinte").disabled=!0,k.solA=Ue()))}}}:{k:"sc"+i.r+e.v[t]+(e.d[t]>=1),h:e.v[t]?e.d[t]>=1?'<div class="astuce txt">Pinte finie, bien jou\xE9 ! Reste discret\u2026</div>':`<div class="astuce txt" id="solT"></div><div class="bar"><div class="pinte" id="solP"><div class="jus ${i.j[t].soft?"soft":""}"></div></div><button class="feu" id="boit">Bois !</button></div>`:'<div class="astuce txt">Pris en flagrant d\xE9lit ! Tu es \xE9limin\xE9.</div>',f:()=>{k.tapes=0;let n=Y("boit");if(!n)return;let s=()=>{k.tapes=0,k.inT=0,n.classList.remove("tenu")};n.onpointerdown=r=>{r.preventDefault();try{n.setPointerCapture(r.pointerId)}catch{}k.tapes=1,k.inT=0,n.classList.add("tenu")},n.onpointerup=n.onpointercancel=n.onlostpointercapture=s}},corde:(i,e,t)=>({k:"co"+i.r,h:`<div class="force txt"><i></i></div><div class="pouces" style="--c:${ac[i.eq[t]]}"><button id="tire">TIRE !</button></div>`,f:()=>{k.tapes=e.n[t];let n=Y("tire");n.onpointerdown=s=>{s.preventDefault(),k.tapes++,dt("tape"),n.classList.add("bas"),clearTimeout(n.t),n.t=setTimeout(()=>n.classList.remove("bas"),60)}}}),telepathie:(i,e,t)=>{let[,...n]=e.q,s=zt.find(a=>a!==t&&i.eq[a]===i.eq[t]),r=e.e==="bilan",o=`<small>Question ${e.n+1} sur 4. Ton \xE9quipe ${e.pts[i.eq[t]]}, en face ${e.pts[1-i.eq[t]]}</small>`;return{k:"t"+e.n+e.e,h:`<div class="boite">${o}<p style="font-size:22px"></p><div class="grille">${n.map((a,l)=>`<button data-n="${l}" class="b${l} ${r?l===e.r[t]&&l===e.r[s]?"bon":l===e.r[t]?"oui":"":""}" ${r&&l!==e.r[t]&&l!==e.r[s]?"disabled":""}>${a}${r&&(l===e.r[t]||l===e.r[s])?"<br><small></small>":""}</button>`).join("")}</div><p class="role"></p></div>`,f:a=>{a.querySelector("p").textContent=zh(e.q[0]);let l=a.querySelector(".role");r?(a.querySelectorAll(".grille button").forEach((c,u)=>{let f=c.querySelector("small");f&&(f.textContent=[u===e.r[t]?"toi":"",u===e.r[s]?fn(s):""].filter(Boolean).join(" et "))}),l.textContent=e.ok[i.eq[t]]?"Un seul cerveau !":"Pas de r\xE9seau\u2026",dt(e.ok[i.eq[t]]?"choisi":"faux")):(l.textContent="Pense comme "+fn(s)+" !",ys(a,(c,u)=>{a.dit!=="t"+i.r+e.n&&(a.dit="t"+i.r+e.n,u.classList.add("oui"),a.querySelectorAll(".grille button").forEach(f=>{f.disabled=f!==u}),k.ordre({k:"r",n:c}))}))}}}};function j_(i,e,t){let n=i.mg;if(i.ph==="jeu"){if(i.jeu==="soleil"){let s=Y("solT"),r=e===i.seul,o=n.c-(Ue()-k.a),a=n.b==="dos"||n.b==="feinte",l=a&&o<=0;if(s){let f=r?n.b==="regarde"?"Qui boit ?!":n.b==="feinte"?"Tu feintes\u2026":n.b!=="dos"?"Tu te retournes\u2026":l?n.n<3?`Retournements sans attente : ${3-n.n}`:"Tends l'oreille, et surprends-les !":"Feinte en attendant !":n.b==="dos"?"Il a le dos tourn\xE9 : bois !":n.b==="regarde"?"IL REGARDE ! Ne touche plus \xE0 rien":"Attention\u2026";s.textContent!==f&&(s.textContent=f,s.style.background=n.b==="regarde"?"#ff3b4e":n.b==="dos"?"":"#ff8a1f")}if(r&&Y("retour")){let f=Y("retour"),d=a&&o>0?`Encore ${Math.max(.1,o).toFixed(1).replace(".",",")} s`:"Retourne-toi !";f.textContent!==d&&(f.textContent=d),Ue()-(k.solA||0)>.5&&(f.disabled=!l,Y("feinte").disabled=!a)}let c=document.querySelector("#solP .jus");c&&(c.style.height=(1-n.d[e])*100+"%"),n.l.filter((f,d)=>d!==i.seul&&f>=1).length&&Ue()-(k.glouA||0)>(r?1.1:.55)&&(r||k.tapes)&&(k.glouA=Ue(),dt("gorgee"))}if(i.jeu==="chrono"){let s=Y("rebours"),r=Y("mini");if(s){let o=n.t-(Ue()-k.a),a=o>3.05?"":String($n(Math.ceil(o),1,3));s.textContent!==a&&(s.textContent=a,s.classList.remove("bat"),s.offsetWidth,s.classList.add("bat"),a&&dt("seconde"))}if(r&&n.k[e]===null){let o=(performance.now()-k.chr)/1e3,a=o<1?o.toFixed(1).replace(".",","):o<1.25?"1,0":"?";r.textContent!==a&&(r.textContent=a,r.classList.toggle("cache",a==="?"))}else r&&r.textContent!=="?"&&(r.textContent="?",r.classList.add("cache"))}if(i.jeu==="corde"){let s=document.querySelector(".force i");s&&(s.style.left=50+$n(n.p,-1,1)*46+"%")}if(i.jeu==="degaine"&&n.e!=="bilan"){let s=n.n+"|"+n.k;if(k.motK!==s){k.motK=s;let r=document.querySelector(".mot");r&&(r.style.animation="none",r.offsetWidth,r.style.animation="",r.textContent=n.txt,r.parentNode.style.background=n.txt?["#e3269a","#1f8fd0","#ff8a1f","#2fa050"][n.c]:"#4a2a86",k.t0=0,n.txt===Lo&&requestAnimationFrame(()=>{k.t0=performance.now()}))}}if(i.jeu==="differences"&&k.dif?.cv[0].isConnected){let s=k.dif,r=n.e==="bilan",o=Ue()<s.bloc,a=n.q+"|"+n.e+o+s.mien;if(a!==s.cle){s.cle=a;let l=n.q.filter(c=>c===null).length;s.x.forEach((c,u)=>{Ep(c,n.s,u?n.d:[]),n.d.forEach((f,d)=>{n.q[d]!==null?nc(c,n.s,f,It[n.q[d]]):r?nc(c,n.s,f,"#fff"):s.mien.includes(f)&&nc(c,n.s,f,It[e],.8)}),o&&s.croix?.[0]===u&&(c.font="40px Lilita, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=8,c.strokeStyle="#1b1330",c.fillStyle="#ff3b4e",c.strokeText("\u2715",s.croix[1],s.croix[2]),c.fillText("\u2715",s.croix[1],s.croix[2]))}),Y("difT").textContent=r?l?`Temps \xE9coul\xE9 ! ${l>1?`Il en restait ${l}`:"Il en restait une"}, en blanc`:"Toutes trouv\xE9es !":o?"Rat\xE9 ! Une seconde de pause":`${7-l} sur 7 trouv\xE9e${7-l>1?"s":""}`,document.querySelectorAll(".compte b").forEach((c,u)=>{c.textContent=n.pts[u],c.className=u===e?"moi":""})}}if(i.jeu==="coupe"&&n.e==="coupe"&&k.coupe?.n===n.n&&k.coupe.cv.isConnected){let s=k.coupe;s.fini||(bt.x&&(s.k=$n(s.k+bt.x*2.5,14,626)),n.t-(Ue()-k.a)<.4&&s.coupe());let r=s.fini?$n((performance.now()-s.t0)/380,.01,1):0,o=s.k+" "+r;if(o!==s.net){s.net=o;let a=s.fini?Uo(s.p,s.k):0,l=c=>c.toFixed(1).replace(".",",")+" %";Sp(s.x,s.p,s.k,r,r>.5?[[l(a),Math.max(90,(s.p.x0+s.k)/2-17),292,"#ffcb2e"],[l(100-a),Math.min(550,(s.p.x1+s.k)/2+17),292,"#fff"]]:[])}}if(i.jeu==="pinte"&&n.e==="verse"&&k.pinte?.n===n.n){let s=k.pinte,r=document.querySelector(".pinte");s.t0&&!s.fini&&(s.v=Math.min(1,(performance.now()-s.t0)/1e3/s.d),(s.v>=1||n.t-(Ue()-k.a)<.5)&&s.stop(),Ue()-s.son>.09&&(s.son=Ue(),dt("coule"))),r&&(r.querySelector(".jus").style.height=s.v*100+"%",r.classList.toggle("coule",!!s.t0&&!s.fini),r.classList.toggle("deborde",s.v>=1))}if(i.jeu==="vote"&&n.e==="vote"){let s=Y("votes");if(s){let r=n.v.filter(a=>a>=0).length,o=r+(r>1?" votes sur 4":" vote sur 4");s.textContent!==o&&(s.textContent=o)}}}}var bt={x:0,y:0};function mm(i){let e=null,t,n,s=Y("stick"),r=s.firstElementChild;bt.x=bt.y=0,i.onpointerdown=o=>{if(e===null){e=o.pointerId;try{i.setPointerCapture(e)}catch{}t=o.clientX,n=o.clientY,s.style.display="block",s.style.left=t+"px",s.style.top=n+"px",r.style.transform=""}},i.onpointermove=o=>{if(o.pointerId!==e)return;let a=o.clientX-t,l=o.clientY-n,c=Math.hypot(a,l),u=44;c>u&&(a*=u/c,l*=u/c,c>74&&(t+=(o.clientX-t)*(1-74/c),n+=(o.clientY-n)*(1-74/c),s.style.left=t+"px",s.style.top=n+"px")),r.style.transform=`translate(${a}px,${l}px)`;let f=Math.min(1,c/30),d=Math.max(c,.01);c<5?(bt.x=k?.S?.jeu==="sumo"?.12:0,bt.y=0):(bt.x=(o.clientX-t)/d*f,bt.y=(o.clientY-n)/d*f)},i.onpointerup=i.onpointercancel=o=>{o.pointerId===e&&(e=null,bt.x=bt.y=0,s.style.display="none")}}addEventListener("keydown",i=>{let e={ArrowLeft:["x",-1],ArrowRight:["x",1],ArrowUp:["y",-1],ArrowDown:["y",1]}[i.key];e&&k&&(bt[e[0]]=e[1]);let t=Y("feu")||Y("tire")||Y("verse")||Y("tranche")||Y("boit")||Y("retour");i.code==="Space"&&t&&!i.repeat&&(i.preventDefault(),t.dispatchEvent(new Event("pointerdown",{cancelable:!0})))});addEventListener("keyup",i=>{i.code==="Space"&&(Y("verse")||Y("boit"))?.dispatchEvent(new Event("pointerup")),/Arrow(L|R)/.test(i.key)&&(bt.x=0),/Arrow(U|D)/.test(i.key)&&(bt.y=0)});for(let i of["contextmenu","gesturestart","dblclick"])document.addEventListener(i,e=>e.preventDefault());var Y_={regle:1,cadeau:1};function J_(i,e){let t=i.mg;if(i.ph==="jeu"){if(i.jeu==="degaine")return null;if(t.t!==void 0&&i.jeu!=="soleil"){let n=t.e==="cache"?5:t.e==="choix"?i.jeu==="coffre"?10:8:t.e==="vote"?14:t.e==="verse"?10:t.e==="coupe"?t.T:t.e==="cherche"?20:0;return n?[Math.max(0,t.t-(Ue()-k.a)),n]:null}return[e,ft[i.jeu].duree]}return Y_[i.ph]?[e,Gs[i.ph]]:null}var rm=-1,Mc=0,$o=[];function Z_(i){let e=k.S,t=k.moi;if(!e)return;if(t<0){!k.hote&&Ue()-k.a<1&&$h();return}let n=k.left();if(e.dire.n!==k.dire){let m=k.dire>=0||Ue()-k.ne<3;k.dire=e.dire.n;let x=Y("bulle");x.firstElementChild.textContent=zh(e.dire.t),x.className=e.dire.m,x.offsetWidth,x.classList.add("pop"),Mc=Ue()+3.2+e.dire.t.length*.055,m&&Zp(e.dire.t)}Mc&&Ue()>Mc&&(Mc=0,Y("bulle").classList.add("fini"));let s=Uh();Y("kader").classList.toggle("parle",s);let r=s&&(Ue()*7|0)%2?"kaderO":"kader";k.im!==r&&(k.im=r,Y("tete").src=Lt.portrait(r)),k.ev<0&&(k.ev=e.evn-(e.clock<1?e.evn:0));for(let m of e.evs)if(m[0]>k.ev){k.ev=m[0],Lt.evenement(m,e);let x=m[1];x==="atchoum"&&ey(m[3],m[4]);let y={deborde:m[2]===t?"":"splat",pose:"",tournee:"choisi",tranche:m[2]===t?"":"bouton",trouve:m[2]===t?"choisi":"offre",tourne:"lance",regarde:"pare",chope:"faux",vide:"choisi",feu:"feu",balle:"balle",pare:"pare",ko:"ko",bonus:"choisi",zone:"boo",pris:"creme",refoule:"faux",entre:"offre",charge:"lance",choc:"splat",chute:"chute",atchoum:"atchoum",lance:"lance",splat:"splat",creme:"creme",saut:"bouton",tambour:"tambour",boum:"boum",compte:"compte",go:"go",offre:"offre",bu:"glou",or:"or",podium:"victoire",piece:m[3]?"victoire":"trombone",verdict:"rires"}[x];y&&!(x==="atchoum"&&Ue()-(k.atchA||0)<.5)&&dt(y),x==="atchoum"&&(k.atchA=Ue()),x==="compte"&&[3,2,1].forEach((C,w)=>setTimeout(()=>om(C),w*1e3)),x==="go"&&(om("GO !"),navigator.vibrate?.(60)),["creme","balle","ko","pris","refoule","chute","lache"].includes(x)&&m[2]===t&&navigator.vibrate?.(200),x==="offre"&&m[3]===t&&navigator.vibrate?.(120)}let o=X_(e,t),a=Y("zone");o.k!==wc&&(wc=o.k,(e.ph!=="jeu"||!(ft[e.jeu].vitesse||ft[e.jeu].pousse))&&(Y("stick").style.display="none",bt.x=bt.y=0),a.innerHTML=o.h,a.className=o.cl||(o.plein?"plein":e.ph==="podium"?"fin":""),o.f?.(a),e.ph==="boire"&&(e.du[t]||e.or.includes(t))&&!e.fait[t]&&navigator.vibrate?.([80,60,80])),j_(e,t,n);let l=Y("manche"),c=e.r>=e.nb?"Fin":e.r<0?ec:e.plus&&e.ph==="boire"?"Hors manche":`Manche ${e.r+1}/${e.nb}`;l.textContent!==c&&(l.textContent=c);let u=J_(e,n),f=Y("temps");if(f.style.visibility=u?"visible":"hidden",u){f.firstElementChild.style.transform=`scaleX(${$n(u[0]/u[1],0,1)})`;let m=u[0]<5&&e.ph==="jeu";f.classList.toggle("vite",m);let x=Math.ceil(u[0]);m&&x!==rm&&x>0&&dt("seconde"),rm=x}let d=e.j.map((m,x)=>[m.nom,m.perso,m.s.bu,m.s.pts,m.soft,m.parti,m.cul,e.du[x],e.fait[x],e.or.includes(x)].join()).join("|")+e.ph;if(d!==Rc){Rc=d,Y("cartes").hidden=e.ph==="podium";let m=["bilan","cadeau","boire"].includes(e.ph);Y("cartes").innerHTML=e.j.map((x,y)=>`<div class="${y===t?"moi":""} ${x.parti?"off":""}" style="--c:${It[y]}">${Pi(y)}<span></span><b><u>${q_}${x.s.pts}</u>${x.soft?Tc.soft:Tc.verre}${x.s.bu}</b>${e.ph==="boire"&&e.or.includes(y)?`<em>${e.fait[y]?"\u2713":"CUL SEC"}</em>`:m&&e.du[y]?`<em class="${e.fait[y]?"v":""}">${e.fait[y]?"\u2713":"+"+e.du[y]}</em>`:""}</div>`).join(""),Y("cartes").querySelectorAll("span").forEach((x,y)=>{x.textContent=e.j[y].nom})}Q_(e,t);let p=Y("noms");($o.length!==4||!$o[0].isConnected)&&($o=zt.map(()=>document.createElement("span")),p.replaceChildren(...$o));let v=[];$o.forEach((m,x)=>{let y=o.plein||e.ph==="regle"||!Lt.j[x]?.g.visible?null:Lt.ecran(x);if(m.style.display=y?"":"none",y){let C=e.j[x].nom+(e.mg?.bo&&e.mg.v[x]>0&&e.ph==="jeu"?" \u2665"+e.mg.v[x]:"");m.textContent!==C&&(m.textContent=C),m.style.background=It[x];for(let w of v)Math.abs(w[0]-y[0])<74&&Math.abs(w[1]-y[1])<21&&(y[1]=w[1]-22);v.push(y),m.style.transform=`translate(${$n(y[0],34,Lt.w-34).toFixed(1)}px,${y[1].toFixed(1)}px) translate(-50%,-50%)`}});let b=k.solo?"":!Ut?.connected&&!k.hote&&Ue()-k.entendu>2?"Connexion perdue\u2026":!k.hote&&Ue()-k.entendu>2.2?"On cherche l'h\xF4te\u2026":"";Y("reseau").textContent!==b&&(Y("reseau").textContent=b)}var K_=(i,e,t)=>{let n=Lt.ecran(i,2.1);if(!n||kr!=="jeu")return;let s=document.createElement("em");s.textContent=e,s.className=t?"fort":"",s.style.left=$n(n[0]-34,46,Lt.w-46)+"px",s.style.top=n[1]+"px",Y("noms").append(s),setTimeout(()=>s.remove(),1e3)};function Q_(i,e){let t=i.jeu==="aveugle"&&i.mg&&e===i.seul&&(i.ph==="jeu"||i.ph==="compte"),n=Y("nuit");if(n.hidden===t&&(n.hidden=!t),!t||!Lt.j[e])return;let[r,o,a]=Lt.pixel(k.loc?.x??i.mg.x[e],k.loc?.z??i.mg.z[e]);n.style.background=`radial-gradient(circle at ${r.toFixed(0)}px ${(o-a*.5).toFixed(0)}px,#0000 ${(a*.85).toFixed(0)}px,#0b0618f2 ${(a*1.35).toFixed(0)}px,#0b0618 ${(a*1.9).toFixed(0)}px)`}function ey(i,e){let[t,n,s]=Lt.pixel(i,e),r=document.createElement("i"),o=s*2.6;r.style.cssText=`left:${t}px;top:${n}px;width:${o}px;height:${o}px;margin:${-o/2}px`,r.innerHTML="<b>Atchoum&nbsp;!</b>",Y("ondes").append(r),setTimeout(()=>r.remove(),1500)}var om=i=>{let e=document.createElement("b");e.textContent=i,Y("annonce").replaceChildren(e),setTimeout(()=>e.remove(),900)};function ty(i){let e=k.S,t=k.moi,n=e?.mg,s=n&&t>=0&&(e.ph==="jeu"||e.ph==="compte")&&ft[e.jeu].vitesse?.(e,t)||0,r=e?.r+"-"+(n?.tp?.[t]??0);if((!s||r!==k.tp)&&(k.loc=null),k.tp=r,!s||(k.loc||(k.loc={x:n.x[t],z:n.z[t]}),e.ph!=="jeu"))return;let o=Math.max(1,Math.hypot(bt.x,bt.y));k.loc.x+=bt.x/o*s*i,k.loc.z+=bt.y/o*s*i,e.jeu==="tartes"&&Sh(e,t,k.loc,i),ks(e.jeu,k.loc)}var jh=()=>[...Ce.j===null?[]:[Ce],...en.values()].sort((i,e)=>i.j-e.j||(i.id<e.id?-1:1)),Yh=()=>jh()[0]===Ce;function gm(){let i=new Set;return jh().slice(0,4).map(e=>{let t=e.perso;for(;i.has(t);)t=(t+1)%us.length;return i.add(t),{pid:e.id,nom:e.nom,perso:t,soft:e.soft}})}function xm(i,e){Dc(),Ic=i,qh=!1,en=new Map,Ce.j=e?0:null,nm=Ue();let t=()=>{if(qs=null,!(!Ut||Ce.j!==null)){if(!Ut.connected)return void(qs=setTimeout(t,800));if(!en.size&&Ue()-nm<6)return Ut.send({t:"q"}),void(qs=setTimeout(t,1e3));qh=!en.size,Ce.j=Math.max(-1,...[...en.values()].map(s=>s.j))+1,Ms(),bs()}};Ut=new fc(i,Ce.id,ny,s=>{s&&(Ut.send({t:"q"}),Ce.j!==null?Ms():qs||(qs=setTimeout(t,1300))),bs()});try{history.replaceState(null,"","#"+i)}catch{}Y("codeG").textContent=i;let n=Bp(0,"M");n.addData(Wh()),n.make(),Y("qr").innerHTML=n.createSvgTag({cellSize:4,margin:8,scalable:!0}),jo("salon"),bs()}var Wh=()=>location.href.split("#")[0].split("?")[0]+"#"+Ic,vm=()=>{try{history.replaceState(null,"",location.pathname+location.search)}catch{}};function Dc(){if(clearTimeout(qs),qs=null,Ut){Ut.send({t:"bye"});let i=Ut;setTimeout(()=>i.close(),200),Ut=null}k?.fin(),k=null,en=new Map,Ce.j=null}function Ms(){!Ut||Ce.j===null||(dm=Ue(),Ut.send({t:"p",n:Ce.nom,j:Ce.j,c:Ce.perso,s:Ce.soft}))}function ny(i){let e=i.f;if(i.t==="q"){Ms(),k?.hote&&(k.vite=!0);return}if(i.t==="pause"){k&&!k.hote&&k.hoteId===e&&(k.entendu=Math.min(k.entendu,Ue()-4));return}if(i.t==="bye")return en.delete(e),k&&k.hoteId===e&&!k.hote&&(k.entendu=Math.min(k.entendu,Ue()-9)),bs();let t=en.get(e);if(t&&i.t!=="rtc"&&(t.vu=Ue()),i.t==="p")return!t&&en.size>8?void 0:(en.set(e,{id:e,nom:Pc(i.n),j:Math.max(0,+i.j||0),perso:$n(i.c|0,0,us.length-1),soft:i.s?1:0,vu:Ue()}),t||(Ms(),kr==="salon"&&dt("arrive")),bs());if(i.t==="rtc"){i.to===Ce.id&&k&&i.g===k.id&&!(k.hote&&!k.liens.has(e))&&k.liens.get(e)?.got(i);return}if(i.t==="s"&&(!k||k.id!==i.g&&!k.hote&&(e===k.hoteId||k.S?.ph==="podium"))){if(i.l||i.g===Lc||!Array.isArray(i.s?.j)||!i.s.j.some(n=>n.pid===Ce.id))return;Nc({id:i.g,hote:!1,hoteId:e,ep:i.ep})}k?.recu(i,e)}function Nc(i){k?.fin(),k=new kh(i),k.ne=Ue(),wc=Rc="",jo("jeu"),ym()}function Jh(){let i=gm(),e=xp.slice().sort(()=>Math.random()-.5),t=new Set(i.map(n=>n.perso));for(;i.length<4;){let n;do n=Math.random()*us.length|0;while(t.has(n));t.add(n),i.push({pid:"bot"+i.length,nom:e.pop(),perso:n,bot:1})}return i}function iy(){if(k?.solo)return _m();let i=Jh();k.fin(),Nc({id:Cc(6),hote:!0,hoteId:Ce.id,jeu:new Vs(i,zr)}),k.vite=!0}function _m(){Dc(),Ce.j=0;let i=Jh();Ce.j=null,Nc({id:Cc(6),hote:!0,hoteId:Ce.id,solo:!0,jeu:new Vs(i,zr)})}var sy;async function ym(){try{sy=await navigator.wakeLock?.request("screen")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(Oh(),Xh(),k?.hote&&!k.solo&&Ut?.send({t:"pause"})):(k&&ym(),yc(),Xh(),k&&(k.entendu=Ue(),k.hote&&(k.vite=!0)))});var qh=!1,am="";function bs(){if(kr!=="salon")return;let i=gm(),e=jh(),t=JSON.stringify([i,e.length,Ce.j,Ut?.connected,Ce.perso,Ce.soft]);if(t===am&&Y("liste").children.length)return;am=t,Y("liste").innerHTML=zt.map(a=>i[a]?`<li style="--c:${It[a]}"><img src="${Lt.portrait(i[a].perso,It[a])}" alt=""><div><span></span><small>${i[a].pid===Ce.id?"toi, ":""}${us[i[a].perso][0]}${i[a].soft?", sans alcool":""}</small></div></li>`:'<li class="vide">Place libre<br>(sinon un bot)</li>').join(""),Y("liste").querySelectorAll("li span").forEach((a,l)=>{a.textContent=i[l].nom});let n=i.findIndex(a=>a.pid===Ce.id),s=It[Math.max(0,n)],r=new Set(i.filter(a=>a.pid!==Ce.id).map(a=>a.perso));Y("persos").innerHTML=us.map((a,l)=>`<button data-n="${l}" class="${n>=0&&i[n].perso===l?"oui":r.has(l)?"pris":""}" ${r.has(l)?"disabled":""}><img src="${Lt.portrait(l,s)}" alt="${a[0]}"></button>`).join(""),Y("persos").querySelectorAll("button").forEach(a=>{a.onclick=()=>{Ce.perso=+a.dataset.n,hi.set("tgPerso",String(Ce.perso)),dt("bouton"),Ms(),bs()}}),Y("soft").className="bascule"+(Ce.soft?" oui":""),Y("soft").textContent=Ce.soft?"Je joue sans alcool \u2713":"Je veux jouer sans alcool";let o=Ce.j!==null&&Yh();Y("lancer").hidden=!o,Y("etat").textContent=Ut?.connected?Ce.j===null?"Recherche de la partie\u2026":n<0?"La partie est compl\xE8te, attends une place.":o&&qh&&i.length<2?`Personne avec le code ${Ic} pour l'instant. V\xE9rifie les 4 lettres.`:o?i.length<4?`${i.length} joueur${i.length>1?"s":""} sur 4. Des bots compl\xE8tent.`:"Tout le monde est l\xE0 !":"Le cr\xE9ateur lance l'\xE9mission.":"Connexion\u2026"}var Zh=()=>{Ce.nom=Pc(Y("nom").value),Y("nom").value=Ce.nom,hi.set("tgNom",Ce.nom)};Y("creer").onclick=()=>{Zh(),Lc="",xm(Array.from({length:4},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.random()*23|0]).join(""),!0)};Y("rejoindre").onclick=()=>{Zh(),Lc="";let i=Y("code").value.toUpperCase().replace(/[^A-Z]/g,"");if(i.length!==4)return void(Y("msg").textContent="Le code a 4 lettres.");Y("msg").textContent="",xm(i,!1)};Y("seul").onclick=()=>{Zh(),_m()};Y("quitter").onclick=()=>{Dc(),vm(),jo("accueil")};Y("lancer").onclick=()=>{if(Ut&&Yh()){let i=Jh();Nc({id:Cc(6),hote:!0,hoteId:Ce.id,jeu:new Vs(i,zr)}),k.vite=!0}};Y("soft").onclick=()=>{Ce.soft=Ce.soft?0:1,hi.set("tgSoft",String(Ce.soft)),Ms(),bs()};Y("partage").onclick=async()=>{try{navigator.share?await navigator.share({title:ec,url:Wh()}):(await navigator.clipboard.writeText(Wh()),Y("partage").textContent="Lien copi\xE9")}catch{}};var Xh=()=>{let i=k?.S;Qp(!document.hidden&&Sc(),i?i.ph==="jeu"&&ft[i.jeu].vif?"vif":i.ph==="podium"?"fete":i.ph==="jeu"?"calme":"normal":"calme")},lm=Ue(),Bh=0,ry={ph:"accueil"};function bm(i){if(Bh+=i,Bh>.2){if(Bh=0,Xh(),Ut){let e=Ue();e-dm>1&&Ms();for(let[t,n]of en)e-n.vu>8&&(en.delete(t),bs())}k?.S&&k.presence()}k&&(ty(i),k.tick(i))}function Mm(){requestAnimationFrame(Mm);let i=Ue(),e=Math.min(.25,i-lm);if(lm=i,bm(e),k?.S){if(Z_(e),!k)return;Lt.vu=k.vues(),Lt.image(k.S,k.moi,Math.min(e,.1),k.loc,Uh())}else kr==="accueil"&&Lt.image(ry,-1,Math.min(e,.1),null,Math.sin(i*.8)>.2)}(async()=>{document.body.append(Object.assign(document.createElement("div"),{id:"stick",innerHTML:"<i></i>"}));try{await Promise.race([document.fonts?.load("20px Lilita"),new Promise(n=>setTimeout(n,3e3))])}catch{}try{Lt=new cc(Y("c")),Lt.glou=K_,Lt.portrait("kaderO"),Y("tete").src=Lt.portrait("kader")}catch(n){Y("charge").textContent="Ton navigateur ne peut pas afficher la 3D. Essaie avec Chrome ou Safari \xE0 jour.",console.error(n);return}let i=ec.split(" "),e=document.querySelector("#accueil h1");e.textContent=i[0],e.append(Object.assign(document.createElement("em"),{textContent:i.slice(1).join(" ")})),Y("nom").value=Ce.nom,Ac();let t=location.hash.slice(1).toUpperCase().replace(/[^A-Z]/g,"");t.length===4&&(Y("code").value=t,Y("rejoindre").className="gros",Y("creer").hidden=!0,Y("msg").textContent="\xC9cris ton pseudo, puis \xAB Rejoindre \xBB."),window.TG_SOLO&&(Y("creer").hidden=Y("rejoindreR").hidden=!0,Y("seul").className="gros",Y("seul").textContent="Jouer contre des bots"),Y("charge").remove(),jo("accueil"),Mm(),["localhost","127.0.0.1"].includes(location.hostname)&&(window.__g={get G(){return k},R:Lt,moi:Ce,pad:bt,pas:bm,get pairs(){return en}})})();var Sm=/game\.js\?v=(\w+)/,cm=document.documentElement.innerHTML.match(Sm)?.[1],um=-99;async function Em(){if(!(!cm||k||document.hidden||Ue()-um<20)){um=Ue();try{let i=(await(await fetch("./?f="+Date.now(),{cache:"no-store"})).text()).match(Sm)?.[1];i&&i!==cm&&!k&&sessionStorage.maj!==i&&(sessionStorage.maj=i,location.reload())}catch{}}}Em();document.addEventListener("visibilitychange",Em);})();
