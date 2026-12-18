var TravelWorld=(()=>{var Kc=Object.defineProperty;var mm=Object.getOwnPropertyDescriptor;var gm=Object.getOwnPropertyNames;var xm=Object.prototype.hasOwnProperty;var _m=(i,e)=>{for(var t in e)Kc(i,t,{get:e[t],enumerable:!0})},ym=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of gm(e))!xm.call(i,s)&&s!==t&&Kc(i,s,{get:()=>e[s],enumerable:!(n=mm(e,s))||n.enumerable});return i};var vm=i=>ym(Kc({},"__esModule",{value:!0}),i);var _v={};_m(_v,{createTravelWorld:()=>xv,maps:()=>zc,plan:()=>Ta,vehicles:()=>cf});var sd=0,zu=1,rd=2;var Vu=1,Dl=2,Li=3,fi=0,bn=1,Et=2,ji=0,Ws=1,Gu=2,Hu=3,Wu=4,od=5,_s=100,ad=101,ld=102,cd=103,ud=104,hd=200,fd=201,dd=202,pd=203,ul=204,hl=205,md=206,gd=207,xd=208,_d=209,yd=210,vd=211,Md=212,bd=213,Sd=214,Ul=0,Nl=1,Fl=2,Xs=3,Ol=4,Bl=5,kl=6,zl=7,la=0,Td=1,wd=2,Qi=0,Ed=1,Ad=2,Rd=3,Vl=4,Cd=5,Id=6,Pd=7,Eu="attached",Ld="detached",Xu=300,or=301,ar=302,Gl=303,Hl=304,ca=306,Jt=1e3,Vn=1001,kr=1002,vn=1003,Wl=1004;var lr=1005;var qt=1006,Jr=1007;var ii=1008;var _i=1009,qu=1010,Yu=1011,jr=1012,Xl=1013,ws=1014,Dn=1015,yi=1016,ql=1017,Yl=1018,Qr=1020,Zu=35902,Ku=35899,$u=1021,Ju=1022,On=1023,zr=1026,eo=1027,Zl=1028,Kl=1029,ju=1030,$l=1031;var Jl=1033,ua=33776,ha=33777,fa=33778,da=33779,jl=35840,Ql=35841,ec=35842,tc=35843,nc=36196,ic=37492,sc=37496,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,uc=37813,hc=37814,fc=37815,dc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,yc=36492,vc=36494,Mc=36495,bc=36283,Sc=36284,Tc=36285,wc=36286;var qs=2300,Ys=2301,cl=2302,Au=2400,Ru=2401,Cu=2402,Dd=2500;var Qu=0,pa=1,to=2,Ud=3200,Nd=3201;var ma=0,Fd=1,es="",It="srgb",jt="srgb-linear",Ao="linear",Ot="srgb";var Hs=7680;var Iu=519,Od=512,Bd=513,kd=514,eh=515,zd=516,Vd=517,Gd=518,Hd=519,fl=35044,ts=35048;var th="300 es",hi=2e3,Ro=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_f=1234567,So=Math.PI/180,Zs=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function Mm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bm(i,e,t){return i!==e?(t-i)/(e-i):0}function To(i,e,t){return(1-t)*i+t*e}function Sm(i,e,t,n){return To(i,e,1-Math.exp(-t*n))}function Tm(i,e=1){return e-Math.abs(nh(i,e*2)-e)}function wm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Em(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Am(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Rm(i,e){return i+Math.random()*(e-i)}function Cm(i){return i*(.5-Math.random())}function Im(i){i!==void 0&&(_f=i);let e=_f+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(i){return i*So}function Lm(i){return i*Zs}function Dm(i){return(i&i-1)===0&&i!==0}function Um(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t={DEG2RAD:So,RAD2DEG:Zs,generateUUID:ei,clamp:_t,euclideanModulo:nh,mapLinear:Mm,inverseLerp:bm,lerp:To,damp:Sm,pingpong:Tm,smoothstep:wm,smootherstep:Em,randInt:Am,randFloat:Rm,randFloatSpread:Cm,seededRandom:Im,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Dm,ceilPowerOfTwo:Um,floorPowerOfTwo:Nm,setQuaternionFromProperEuler:Fm,normalize:Ft,denormalize:ui},Ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==m){let g=1-a,p=c*d+l*f+u*m+h*x,E=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let U=Math.sqrt(y),O=Math.atan2(U,p*E);g=Math.sin(g*O)/U,a=Math.sin(a*O)/U}let v=a*E;if(c=c*g+d*v,l=l*g+f*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let U=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=U,l*=U,u*=U,h*=U}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+c*f-l*d,e[t+1]=c*m+u*d+l*h-a*f,e[t+2]=l*m+u*f+a*d-c*h,e[t+3]=u*m-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $c.copy(this).projectOnVector(e),this.sub($c)}reflect(e){return this.sub($c.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new q,yf=new In,pt=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],E=s[1],y=s[4],v=s[7],U=s[2],O=s[5],R=s[8];return r[0]=o*x+a*E+c*U,r[3]=o*g+a*y+c*O,r[6]=o*p+a*v+c*R,r[1]=l*x+u*E+h*U,r[4]=l*g+u*y+h*O,r[7]=l*p+u*v+h*R,r[2]=d*x+f*E+m*U,r[5]=d*g+f*y+m*O,r[8]=d*p+f*v+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Jc.makeScale(e,t)),this}rotate(e){return this.premultiply(Jc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jc=new pt;function ih(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=Vr("canvas");return i.style.display="block",i}var vf={};function Gr(i){i in vf||(vf[i]=!0,console.warn(i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Mf=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bf=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Om(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ot&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ot&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:Ao,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:Mf,fromXYZ:bf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var wt=Om();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Tr,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Tr===void 0&&(Tr=Vr("canvas")),Tr.width=e.width,Tr.height=e.height;let s=Tr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bm=0,Hr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jc(s[o].image)):r.push(jc(s[o]))}else r=jc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?dl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var km=0,Qc=new q,Wt=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=qt,o=ii,a=On,c=_i,l=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=ei(),this.name="",this.source=new Hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Qc).x}get height(){return this.source.getSize(Qc).y}get depth(){return this.source.getSize(Qc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jt:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case kr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jt:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case kr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=Xu;Wt.DEFAULT_ANISOTROPY=1;var Pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,U=(p+1)/2,O=(u+d)/4,R=(h+x)/4,L=(m+g)/4;return y>v&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=O/n,r=R/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=O/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=R/r,s=L/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(h-x)/E,this.z=(d-u)/E,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Wt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends pl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Co=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Wt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fa.copy(n.boundingBox)),Fa.applyMatrix4(e.matrixWorld),this.union(Fa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(po),Oa.subVectors(this.max,po),wr.subVectors(e.a,po),Er.subVectors(e.b,po),Ar.subVectors(e.c,po),hs.subVectors(Er,wr),fs.subVectors(Ar,Er),ks.subVectors(wr,Ar);let t=[0,-hs.z,hs.y,0,-fs.z,fs.y,0,-ks.z,ks.y,hs.z,0,-hs.x,fs.z,0,-fs.x,ks.z,0,-ks.x,-hs.y,hs.x,0,-fs.y,fs.x,0,-ks.y,ks.x,0];return!eu(t,wr,Er,Ar,Oa)||(t=[1,0,0,0,1,0,0,0,1],!eu(t,wr,Er,Ar,Oa))?!1:(Ba.crossVectors(hs,fs),t=[Ba.x,Ba.y,Ba.z],eu(t,wr,Er,Ar,Oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new q,new q,new q,new q,new q,new q,new q,new q],ai=new q,Fa=new Mn,wr=new q,Er=new q,Ar=new q,hs=new q,fs=new q,ks=new q,po=new q,Oa=new q,Ba=new q,zs=new q;function eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=e.dot(zs),l=t.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var zm=new Mn,mo=new q,tu=new q,Pn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mo.subVectors(e,this.center);let t=mo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mo.copy(e.center).add(tu)),this.expandByPoint(mo.copy(e.center).sub(tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bi=new q,nu=new q,ka=new q,ds=new q,iu=new q,za=new q,su=new q,Ks=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nu.copy(e).add(t).multiplyScalar(.5),ka.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ka),a=ds.dot(this.direction),c=-ds.dot(ka),l=ds.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*c-a,d=o*a-c,m=r*u,h>=0)if(d>=-m)if(d<=m){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(nu).addScaledVector(ka,d),f}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,s,r){iu.subVectors(t,e),za.subVectors(n,e),su.crossVectors(iu,za);let o=this.direction.dot(su),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let c=a*this.direction.dot(za.crossVectors(ds,za));if(c<0)return null;let l=a*this.direction.dot(iu.cross(ds));if(l<0||c+l>o)return null;let u=-a*ds.dot(su);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,m=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,x=a*h;t[0]=c*u,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+m,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vm,e,Gm)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ps.crossVectors(n,qn),ps.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ps.crossVectors(n,qn)),ps.normalize(),Va.crossVectors(qn,ps),s[0]=ps.x,s[4]=Va.x,s[8]=qn.x,s[1]=ps.y,s[5]=Va.y,s[9]=qn.y,s[2]=ps.z,s[6]=Va.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],y=n[7],v=n[11],U=n[15],O=s[0],R=s[4],L=s[8],_=s[12],S=s[1],T=s[5],z=s[9],A=s[13],I=s[2],D=s[6],N=s[10],w=s[14],M=s[3],H=s[7],F=s[11],C=s[15];return r[0]=o*O+a*S+c*I+l*M,r[4]=o*R+a*T+c*D+l*H,r[8]=o*L+a*z+c*N+l*F,r[12]=o*_+a*A+c*w+l*C,r[1]=u*O+h*S+d*I+f*M,r[5]=u*R+h*T+d*D+f*H,r[9]=u*L+h*z+d*N+f*F,r[13]=u*_+h*A+d*w+f*C,r[2]=m*O+x*S+g*I+p*M,r[6]=m*R+x*T+g*D+p*H,r[10]=m*L+x*z+g*N+p*F,r[14]=m*_+x*A+g*w+p*C,r[3]=E*O+y*S+v*I+U*M,r[7]=E*R+y*T+v*D+U*H,r[11]=E*L+y*z+v*N+U*F,r[15]=E*_+y*A+v*w+U*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=h*g*l-x*d*l+x*c*f-a*g*f-h*c*p+a*d*p,y=m*d*l-u*g*l-m*c*f+o*g*f+u*c*p-o*d*p,v=u*x*l-m*h*l+m*a*f-o*x*f-u*a*p+o*h*p,U=m*h*c-u*x*c-m*a*d+o*x*d+u*a*g-o*h*g,O=t*E+n*y+s*v+r*U;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/O;return e[0]=E*R,e[1]=(x*d*r-h*g*r-x*s*f+n*g*f+h*s*p-n*d*p)*R,e[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*R,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=y*R,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=v*R,e[9]=(m*h*r-u*x*r-m*n*f+t*x*f+u*n*p-t*h*p)*R,e[10]=(o*x*r-m*a*r+m*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*R,e[12]=U*R,e[13]=(u*x*s-m*h*s+m*n*d-t*x*d-u*n*g+t*h*g)*R,e[14]=(m*a*s-o*x*s-m*n*c+t*x*c+o*n*g-t*a*g)*R,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,m=r*h,x=o*u,g=o*h,p=a*h,E=c*l,y=c*u,v=c*h,U=n.x,O=n.y,R=n.z;return s[0]=(1-(x+p))*U,s[1]=(f+v)*U,s[2]=(m-y)*U,s[3]=0,s[4]=(f-v)*O,s[5]=(1-(d+p))*O,s[6]=(g+E)*O,s[7]=0,s[8]=(m+y)*R,s[9]=(g-E)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),a=Rr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let l=1/r,u=1/o,h=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=hi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===hi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ro)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=hi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===hi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ro)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new q,li=new ht,Vm=new q(0,0,0),Gm=new q(1,1,1),ps=new q,Va=new q,qn=new q,Sf=new ht,Tf=new In,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(_t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tf.setFromEuler(this),this.setFromQuaternion(Tf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hm=0,wf=new q,Cr=new In,ki=new ht,Ga=new q,go=new q,Wm=new q,Xm=new In,Ef=new q(1,0,0),Af=new q(0,1,0),Rf=new q(0,0,1),Cf={type:"added"},qm={type:"removed"},Ir={type:"childadded",child:null},ru={type:"childremoved",child:null},Yt=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Zn,n=new In,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new pt}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Ef,e)}rotateY(e){return this.rotateOnAxis(Af,e)}rotateZ(e){return this.rotateOnAxis(Rf,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ef,e)}translateY(e){return this.translateOnAxis(Af,e)}translateZ(e){return this.translateOnAxis(Rf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ga.copy(e):Ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(go,Ga,this.up):ki.lookAt(Ga,go,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(ki),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qm),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cf),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,e,Wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Xm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new q(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new q,zi=new q,ou=new q,Vi=new q,Pr=new q,Lr=new q,If=new q,au=new q,lu=new q,cu=new q,uu=new Pt,hu=new Pt,fu=new Pt,xs=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),zi.subVectors(n,t),ou.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(zi),c=ci.dot(ou),l=zi.dot(zi),u=zi.dot(ou),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,m=(o*u-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(o,Vi.y),c.addScaledVector(a,Vi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return uu.setScalar(0),hu.setScalar(0),fu.setScalar(0),uu.fromBufferAttribute(e,t),hu.fromBufferAttribute(e,n),fu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(uu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(fu,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),zi.subVectors(e,t),ci.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),au.subVectors(e,n);let c=Pr.dot(au),l=Lr.dot(au);if(c<=0&&l<=0)return t.copy(n);lu.subVectors(e,s);let u=Pr.dot(lu),h=Lr.dot(lu);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Pr,o);cu.subVectors(e,r);let f=Pr.dot(cu),m=Lr.dot(cu);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Lr,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return If.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(If,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Ha={h:0,s:0,l:0};function du(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=nh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=du(o,r,e+1/3),this.g=du(o,r,e),this.b=du(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return wt.workingToColorSpace(Cn.copy(this),e),Math.round(_t(Cn.r*255,0,255))*65536+Math.round(_t(Cn.g*255,0,255))*256+Math.round(_t(Cn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=It){wt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,s=Cn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Ha);let n=To(ms.h,Ha.h,t),s=To(ms.s,Ha.s,t),r=To(ms.l,Ha.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new He;He.NAMES=qd;var Ym=0,Ln=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Ws,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=hl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hi=Zm();function Zm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Km(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),Hi.floatView[0]=i;let e=Hi.uint32View[0],t=e>>23&511;return Hi.baseTable[t]+((e&8388607)>>Hi.shiftTable[t])}function $m(i){let e=i>>10;return Hi.uint32View[0]=Hi.mantissaTable[Hi.offsetTable[e]+(i&1023)]+Hi.exponentTable[e],Hi.floatView[0]}var ys=class{static toHalfFloat(e){return Km(e)}static fromHalfFloat(e){return $m(e)}},tn=new q,Wa=new Ge,Jm=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wa.fromBufferAttribute(this,t),Wa.applyMatrix3(e),this.setXY(t,Wa.x,Wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fl&&(e.usage=this.usage),e}};var Po=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lo=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},jm=0,Qn=new ht,pu=new Yt,Dr=new q,Yn=new Mn,xo=new Mn,dn=new q,bt=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ih(e)?Lo:Po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return pu.lookAt(e),pu.updateMatrix(),this.applyMatrix4(pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Yn.min,xo.min),Yn.expandByPoint(dn),dn.addVectors(Yn.max,xo.max),Yn.expandByPoint(dn)):(Yn.expandByPoint(xo.min),Yn.expandByPoint(xo.max))}Yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(e,l),dn.add(Dr)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new q,c[L]=new q;let l=new q,u=new q,h=new q,d=new Ge,f=new Ge,m=new Ge,x=new q,g=new q;function p(L,_,S){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(T),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(T),a[L].add(x),a[_].add(x),a[S].add(x),c[L].add(g),c[_].add(g),c[S].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let L=0,_=E.length;L<_;++L){let S=E[L],T=S.start,z=S.count;for(let A=T,I=T+z;A<I;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new q,v=new q,U=new q,O=new q;function R(L){U.fromBufferAttribute(s,L),O.copy(U);let _=a[L];y.copy(_),y.sub(U.multiplyScalar(U.dot(_))).normalize(),v.crossVectors(O,_);let T=v.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,T)}for(let L=0,_=E.length;L<_;++L){let S=E[L],T=S.start,z=S.count;for(let A=T,I=T+z;A<I;A+=3)R(e.getX(A+0)),R(e.getX(A+1)),R(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,o=new q,a=new q,c=new q,l=new q,u=new q,h=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new Ht(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pf=new ht,Vs=new Ks,Xa=new Pn,Lf=new q,qa=new q,Ya=new q,Za=new q,mu=new q,Ka=new q,Df=new q,$a=new q,Xt=class extends Yt{constructor(e=new bt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ka.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(mu.fromBufferAttribute(h,e),o?Ka.addScaledVector(mu,u):Ka.addScaledVector(mu.sub(t),u))}t.add(Ka)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),Vs.copy(e.ray).recast(e.near),!(Xa.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(Xa,Lf)===null||Vs.origin.distanceToSquared(Lf)>(e.far-e.near)**2))&&(Pf.copy(r).invert(),Vs.copy(e.ray).applyMatrix4(Pf),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=E,U=y;v<U;v+=3){let O=a.getX(v),R=a.getX(v+1),L=a.getX(v+2);s=Ja(this,p,e,n,l,u,h,O,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Ja(this,o,e,n,l,u,h,E,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],E=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=E,U=y;v<U;v+=3){let O=v,R=v+1,L=v+2;s=Ja(this,p,e,n,l,u,h,O,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let E=g,y=g+1,v=g+2;s=Ja(this,o,e,n,l,u,h,E,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Qm(i,e,t,n,s,r,o,a){let c;if(e.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===fi,a),c===null)return null;$a.copy(a),$a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo($a);return l<t.near||l>t.far?null:{distance:l,point:$a.clone(),object:i}}function Ja(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,qa),i.getVertexPosition(c,Ya),i.getVertexPosition(l,Za);let u=Qm(i,e,t,n,qa,Ya,Za,Df);if(u){let h=new q;xs.getBarycoord(Df,qa,Ya,Za,h),s&&(u.uv=xs.getInterpolatedAttribute(s,a,c,l,h,new Ge)),r&&(u.uv1=xs.getInterpolatedAttribute(r,a,c,l,h,new Ge)),o&&(u.normal=xs.getInterpolatedAttribute(o,a,c,l,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new q,materialIndex:0};xs.getNormal(qa,Ya,Za,d.normal),u.face=d,u.barycoord=h}return u}var Gn=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(h,2));function m(x,g,p,E,y,v,U,O,R,L,_){let S=v/R,T=U/L,z=v/2,A=U/2,I=O/2,D=R+1,N=L+1,w=0,M=0,H=new q;for(let F=0;F<N;F++){let C=F*T-A;for(let B=0;B<D;B++){let W=B*S-z;H[x]=W*E,H[g]=C*y,H[p]=I,l.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[p]=O>0?1:-1,u.push(H.x,H.y,H.z),h.push(B/R),h.push(1-F/L),w+=1}}for(let F=0;F<L;F++)for(let C=0;C<R;C++){let B=d+C+D*F,W=d+C+D*(F+1),$=d+(C+1)+D*(F+1),he=d+(C+1)+D*F;c.push(B,W,he),c.push(W,$,he),M+=6}a.addGroup(f,M,_),f+=M,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Un(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function e0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Yd={clone:cr,merge:Un},t0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t0,this.fragmentShader=n0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=e0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Do=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new q,Uf=new Ge,Nf=new Ge,nn=class extends Do{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Uf,Nf),t.subVectors(Nf,Uf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(So*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ur=-90,Nr=1,gl=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ur,Nr,e,t);s.layers=this.layers,this.add(s);let r=new nn(Ur,Nr,e,t);r.layers=this.layers,this.add(r);let o=new nn(Ur,Nr,e,t);o.layers=this.layers,this.add(o);let a=new nn(Ur,Nr,e,t);a.layers=this.layers,this.add(a);let c=new nn(Ur,Nr,e,t);c.layers=this.layers,this.add(c);let l=new nn(Ur,Nr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Uo=class extends Wt{constructor(e=[],t=or,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xl=class extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gn(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:ji});r.uniforms.tEquirect.value=t;let o=new Xt(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=qt),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},yt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},i0={type:"move"},Wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},No=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Fo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Oo=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new q,qr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ft(t,this.array),n=Ft(n,this.array),s=Ft(s,this.array),r=Ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ff=new q,Of=new Pt,Bf=new Pt,s0=new q,kf=new ht,ja=new q,gu=new Pn,zf=new ht,xu=new Ks,Bo=class extends Xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Eu,this.bindMatrix=new ht,this.bindMatrixInverse=new ht,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingBox.expandByPoint(ja)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ja),this.boundingSphere.expandByPoint(ja)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gu.copy(this.boundingSphere),gu.applyMatrix4(s),e.ray.intersectsSphere(gu)!==!1&&(zf.copy(s).invert(),xu.copy(e.ray).applyMatrix4(zf),!(this.boundingBox!==null&&xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Eu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ld?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Of.fromBufferAttribute(s.attributes.skinIndex,e),Bf.fromBufferAttribute(s.attributes.skinWeight,e),Ff.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Bf.getComponent(r);if(o!==0){let a=Of.getComponent(r);kf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(s0.copy(Ff).applyMatrix4(kf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends Yt{constructor(){super(),this.isBone=!0,this.type="Bone"}},vs=class extends Wt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=vn,u=vn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vf=new ht,r0=new ht,ko=class i{constructor(e=[],t=[]){this.uuid=ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ht)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ht;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:r0;Vf.multiplyMatrices(a,t[r]),Vf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vs(t,e,e,On,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yr),this.bones.push(o),this.boneInverses.push(new ht().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},$n=class extends Ht{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fr=new ht,Gf=new ht,Qa=[],Hf=new Mn,o0=new ht,_o=new Xt,yo=new Pn,Ai=class extends Xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $n(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,o0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),Hf.copy(e.boundingBox).applyMatrix4(Fr),this.boundingBox.union(Hf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fr),yo.copy(e.boundingSphere).applyMatrix4(Fr),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_o.geometry=this.geometry,_o.material=this.material,_o.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fr),Gf.multiplyMatrices(n,Fr),_o.matrixWorld=Gf,_o.raycast(e,Qa);for(let o=0,a=Qa.length;o<a;o++){let c=Qa[o];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vs(new Float32Array(s*this.count),s,this.count,Zl,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},_u=new q,a0=new q,l0=new pt,Si=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_u.subVectors(n,t).cross(a0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(_u),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||l0.getNormalMatrix(e),s=this.coplanarPoint(_u).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gs=new Pn,c0=new Ge(.5,.5),el=new q,Ms=class{constructor(e=new Si,t=new Si,n=new Si,s=new Si,r=new Si,o=new Si){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],E=r[12],y=r[13],v=r[14],U=r[15];if(s[0].setComponents(l-o,f-u,p-m,U-E).normalize(),s[1].setComponents(l+o,f+u,p+m,U+E).normalize(),s[2].setComponents(l+a,f+h,p+x,U+y).normalize(),s[3].setComponents(l-a,f-h,p-x,U-y).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,p-g,U-v).normalize();else if(s[4].setComponents(l-c,f-d,p-g,U-v).normalize(),t===hi)s[5].setComponents(l+c,f+d,p+g,U+v).normalize();else if(t===Ro)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);let t=c0.distanceTo(e.center);return Gs.radius=.7071067811865476+t,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(el.x=s.normal.x>0?e.max.x:e.min.x,el.y=s.normal.y>0?e.max.y:e.min.y,el.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(el)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bs=class extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_l=new q,yl=new q,Wf=new ht,vo=new Ks,tl=new Pn,yu=new q,Xf=new q,$s=class extends Yt{constructor(e=new bt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_l.fromBufferAttribute(t,s-1),yl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_l.distanceTo(yl);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tl.copy(n.boundingSphere),tl.applyMatrix4(s),tl.radius+=r,e.ray.intersectsSphere(tl)===!1)return;Wf.copy(s).invert(),vo.copy(e.ray).applyMatrix4(Wf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=u.getX(x),E=u.getX(x+1),y=nl(this,e,vo,c,p,E,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(f),p=nl(this,e,vo,c,x,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,g=m-1;x<g;x+=l){let p=nl(this,e,vo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=nl(this,e,vo,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function nl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(_l.fromBufferAttribute(a,s),yl.fromBufferAttribute(a,r),t.distanceSqToSegment(_l,yl,yu,Xf)>n)return;yu.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yu);if(!(l<e.near||l>e.far))return{distance:l,point:Xf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qf=new q,Yf=new q,Js=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)qf.fromBufferAttribute(t,s),Yf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo(Yf);e.setAttribute("lineDistance",new it(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zo=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zr=class extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zf=new ht,Pu=new Ks,il=new Pn,sl=new q,Vo=class extends Yt{constructor(e=new bt,t=new Zr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),il.radius+=r,e.ray.intersectsSphere(il)===!1)return;Zf.copy(s).invert(),Pu.copy(e.ray).applyMatrix4(Zf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);sl.fromBufferAttribute(h,g),Kf(sl,g,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,x=f;m<x;m++)sl.fromBufferAttribute(h,m),Kf(sl,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Kf(i,e,t,n,s,r,o){let a=Pu.distanceSqToPoint(i);if(a<t){let c=new q;Pu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var js=class extends Wt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Go=class extends Wt{constructor(e,t,n=ws,s,r,o,a=vn,c=vn,l,u=zr,h=1){if(u!==zr&&u!==eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ho=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wo=class i extends bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new q,u=new Ge;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,x=[],g=n/2,p=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function E(){let v=new q,U=new q,O=0,R=(t-e)/n;for(let L=0;L<=r;L++){let _=[],S=L/r,T=S*(t-e)+e;for(let z=0;z<=s;z++){let A=z/s,I=A*c+a,D=Math.sin(I),N=Math.cos(I);U.x=T*D,U.y=-S*n+g,U.z=T*N,h.push(U.x,U.y,U.z),v.set(D,R,N).normalize(),d.push(v.x,v.y,v.z),f.push(A,1-S),_.push(m++)}x.push(_)}for(let L=0;L<s;L++)for(let _=0;_<r;_++){let S=x[_][L],T=x[_+1][L],z=x[_+1][L+1],A=x[_][L+1];(e>0||_!==0)&&(u.push(S,T,A),O+=3),(t>0||_!==r-1)&&(u.push(T,z,A),O+=3)}l.addGroup(p,O,0),p+=O}function y(v){let U=m,O=new Ge,R=new q,L=0,_=v===!0?e:t,S=v===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let T=m;for(let z=0;z<=s;z++){let I=z/s*c+a,D=Math.cos(I),N=Math.sin(I);R.x=_*N,R.y=g*S,R.z=_*D,h.push(R.x,R.y,R.z),d.push(0,S,0),O.x=D*.5+.5,O.y=N*.5*S+.5,f.push(O.x,O.y),m++}for(let z=0;z<s;z++){let A=U+z,I=T+z;v===!0?u.push(I,I+1,A):u.push(I+1,I,A),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qs=class i extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ge:new q);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,c=new ht;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new q)}r[0]=new q,o[0]=new q;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(_t(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(_t(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Kr=class extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vl=class extends Kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var rl=new q,vu=new rh,Mu=new rh,bu=new rh,Ri=class extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(rl.subVectors(s[0],s[1]).add(s[0]),l=rl);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(rl.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),vu.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,x,g),Mu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,x,g),bu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(vu.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Mu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),bu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(vu.calc(c),Mu.calc(c),bu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $f(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function u0(i,e){let t=1-i;return t*t*e}function h0(i,e){return 2*(1-i)*i*e}function f0(i,e){return i*i*e}function wo(i,e,t,n){return u0(i,e)+h0(i,t)+f0(i,n)}function d0(i,e){let t=1-i;return t*t*t*e}function p0(i,e){let t=1-i;return 3*t*t*i*e}function m0(i,e){return 3*(1-i)*i*i*e}function g0(i,e){return i*i*i*e}function Eo(i,e,t,n,s){return d0(i,e)+p0(i,t)+m0(i,n)+g0(i,s)}var Xo=class extends Jn{constructor(e=new Ge,t=new Ge,n=new Ge,s=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends Jn{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,s.x,r.x,o.x,a.x),Eo(e,s.y,r.y,o.y,a.y),Eo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qo=class extends Jn{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Jn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends Jn{constructor(e=new Ge,t=new Ge,n=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(e,s.x,r.x,o.x),wo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Jn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(wo(e,s.x,r.x,o.x),wo(e,s.y,r.y,o.y),wo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set($f(a,c.x,l.x,u.x,h.x),$f(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ge().fromArray(s))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:vl,CatmullRomCurve3:Ri,CubicBezierCurve:Xo,CubicBezierCurve3:Ml,EllipseCurve:Kr,LineCurve:qo,LineCurve3:bl,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:Zo,SplineCurve:Ko}),Tl=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sl[s.type]().fromJSON(s))}return this}},er=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qo(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yo(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Xo(this.currentPoint.clone(),new Ge(e,t),new Ge(n,s),new Ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Kr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends er{constructor(e){super(e),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new er().fromJSON(s))}return this}};function x0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Zd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=b0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>h&&(h=m)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return $o(r,o,t,a,c,l,0),o}function Zd(i,e,t,n,s){let r;if(s===D0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&$r(r,r.next)&&(jo(r),r=r.next),r}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($r(t,t.next)||Kt(t.prev,t,t.next)===0)){if(jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $o(i,e,t,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?y0(i,n,s,r):_0(i)){e.push(c.i,i.i,l.i),jo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=v0(tr(i),e),$o(i,e,t,n,s,r,2)):o===2&&M0(i,e,t,n,s,r):$o(tr(i),e,t,n,s,r,1);break}}}function _0(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&bo(s,a,r,c,o,l,m.x,m.y)&&Kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function y0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(u,h,d),x=Math.max(a,c,l),g=Math.max(u,h,d),p=Lu(f,m,e,t,n),E=Lu(x,g,e,t,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=p&&v&&v.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&bo(a,u,c,h,l,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&bo(a,u,c,h,l,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&bo(a,u,c,h,l,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=E;){if(v.x>=f&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&bo(a,u,c,h,l,d,v.x,v.y)&&Kt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function v0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$r(n,s)&&$d(n,t,t.next,s)&&Jo(n,s)&&Jo(s,n)&&(e.push(n.i,t.i,s.i),jo(t),jo(t.next),t=i=s),t=t.next}while(t!==i);return tr(t)}function M0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let c=Jd(o,a);o=tr(o,o.next),c=tr(c,c.next),$o(o,e,t,n,s,r,0),$o(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function b0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Zd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(C0(l))}s.sort(S0);for(let r=0;r<s.length;r++)t=T0(s[r],t);return t}function S0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function T0(i,e){let t=w0(i,e);if(!t)return e;let n=Jd(t,i);return tr(n,n.next),tr(t,t.next)}function w0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if($r(i,t))return t;do{if($r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Kd(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Jo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&E0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function E0(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function A0(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function C0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Kd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function bo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Kd(i,e,t,n,s,r,o,a)}function I0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!P0(i,e)&&(Jo(i,e)&&Jo(e,i)&&L0(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||$r(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $r(i,e){return i.x===e.x&&i.y===e.y}function $d(i,e,t,n){let s=al(Kt(i,e,t)),r=al(Kt(i,e,n)),o=al(Kt(t,n,i)),a=al(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&ol(i,t,e)||r===0&&ol(i,n,e)||o===0&&ol(t,i,n)||a===0&&ol(t,e,n))}function ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function al(i){return i>0?1:i<0?-1:0}function P0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&$d(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Jo(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function L0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Jd(i,e){let t=Du(i.i,i.x,i.y),n=Du(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Jf(i,e,t,n){let s=Du(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Du(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uu=class{static triangulate(e,t,n=2){return x0(e,t,n)}},Ti=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];jf(e),Qf(n,e);let o=e.length;t.forEach(jf);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Qf(n,t[c]);let a=Uu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function jf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Qf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Qo=class i extends bt{constructor(e=new di([new Ge(.5,.5),new Ge(-.5,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new it(s,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:U0,y,v=!1,U,O,R,L;p&&(y=p.getSpacedPoints(u),v=!0,d=!1,U=p.computeFrenetFrames(u,!1),O=new q,R=new q,L=new q),d||(g=0,f=0,m=0,x=0);let _=a.extractPoints(l),S=_.shape,T=_.holes;if(!Ti.isClockWise(S)){S=S.reverse();for(let Ie=0,Me=T.length;Ie<Me;Ie++){let Ae=T[Ie];Ti.isClockWise(Ae)&&(T[Ie]=Ae.reverse())}}function A(Ie){let Ae=10000000000000001e-36,Re=Ie[0];for(let We=1;We<=Ie.length;We++){let De=We%Ie.length,ie=Ie[De],Le=ie.x-Re.x,me=ie.y-Re.y,V=Le*Le+me*me,P=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(Re.x),Math.abs(Re.y)),te=Ae*P*P;if(V<=te){Ie.splice(De,1),We--;continue}Re=ie}}A(S),T.forEach(A);let I=T.length,D=S;for(let Ie=0;Ie<I;Ie++){let Me=T[Ie];S=S.concat(Me)}function N(Ie,Me,Ae){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),Ie.clone().addScaledVector(Me,Ae)}let w=S.length;function M(Ie,Me,Ae){let Re,We,De,ie=Ie.x-Me.x,Le=Ie.y-Me.y,me=Ae.x-Ie.x,V=Ae.y-Ie.y,P=ie*ie+Le*Le,te=ie*V-Le*me;if(Math.abs(te)>Number.EPSILON){let le=Math.sqrt(P),J=Math.sqrt(me*me+V*V),ee=Me.x-Le/le,fe=Me.y+ie/le,se=Ae.x-V/J,be=Ae.y+me/J,Te=((se-ee)*V-(be-fe)*me)/(ie*V-Le*me);Re=ee+ie*Te-Ie.x,We=fe+Le*Te-Ie.y;let ye=Re*Re+We*We;if(ye<=2)return new Ge(Re,We);De=Math.sqrt(ye/2)}else{let le=!1;ie>Number.EPSILON?me>Number.EPSILON&&(le=!0):ie<-Number.EPSILON?me<-Number.EPSILON&&(le=!0):Math.sign(Le)===Math.sign(V)&&(le=!0),le?(Re=-Le,We=ie,De=Math.sqrt(P)):(Re=ie,We=Le,De=Math.sqrt(P/2))}return new Ge(Re/De,We/De)}let H=[];for(let Ie=0,Me=D.length,Ae=Me-1,Re=Ie+1;Ie<Me;Ie++,Ae++,Re++)Ae===Me&&(Ae=0),Re===Me&&(Re=0),H[Ie]=M(D[Ie],D[Ae],D[Re]);let F=[],C,B=H.concat();for(let Ie=0,Me=I;Ie<Me;Ie++){let Ae=T[Ie];C=[];for(let Re=0,We=Ae.length,De=We-1,ie=Re+1;Re<We;Re++,De++,ie++)De===We&&(De=0),ie===We&&(ie=0),C[Re]=M(Ae[Re],Ae[De],Ae[ie]);F.push(C),B=B.concat(C)}let W;if(g===0)W=Ti.triangulateShape(D,T);else{let Ie=[],Me=[];for(let Ae=0;Ae<g;Ae++){let Re=Ae/g,We=f*Math.cos(Re*Math.PI/2),De=m*Math.sin(Re*Math.PI/2)+x;for(let ie=0,Le=D.length;ie<Le;ie++){let me=N(D[ie],H[ie],De);Fe(me.x,me.y,-We),Re===0&&Ie.push(me)}for(let ie=0,Le=I;ie<Le;ie++){let me=T[ie];C=F[ie];let V=[];for(let P=0,te=me.length;P<te;P++){let le=N(me[P],C[P],De);Fe(le.x,le.y,-We),Re===0&&V.push(le)}Re===0&&Me.push(V)}}W=Ti.triangulateShape(Ie,Me)}let $=W.length,he=m+x;for(let Ie=0;Ie<w;Ie++){let Me=d?N(S[Ie],B[Ie],he):S[Ie];v?(R.copy(U.normals[0]).multiplyScalar(Me.x),O.copy(U.binormals[0]).multiplyScalar(Me.y),L.copy(y[0]).add(R).add(O),Fe(L.x,L.y,L.z)):Fe(Me.x,Me.y,0)}for(let Ie=1;Ie<=u;Ie++)for(let Me=0;Me<w;Me++){let Ae=d?N(S[Me],B[Me],he):S[Me];v?(R.copy(U.normals[Ie]).multiplyScalar(Ae.x),O.copy(U.binormals[Ie]).multiplyScalar(Ae.y),L.copy(y[Ie]).add(R).add(O),Fe(L.x,L.y,L.z)):Fe(Ae.x,Ae.y,h/u*Ie)}for(let Ie=g-1;Ie>=0;Ie--){let Me=Ie/g,Ae=f*Math.cos(Me*Math.PI/2),Re=m*Math.sin(Me*Math.PI/2)+x;for(let We=0,De=D.length;We<De;We++){let ie=N(D[We],H[We],Re);Fe(ie.x,ie.y,h+Ae)}for(let We=0,De=T.length;We<De;We++){let ie=T[We];C=F[We];for(let Le=0,me=ie.length;Le<me;Le++){let V=N(ie[Le],C[Le],Re);v?Fe(V.x,V.y+y[u-1].y,y[u-1].x+Ae):Fe(V.x,V.y,h+Ae)}}}Q(),de();function Q(){let Ie=s.length/3;if(d){let Me=0,Ae=w*Me;for(let Re=0;Re<$;Re++){let We=W[Re];Se(We[2]+Ae,We[1]+Ae,We[0]+Ae)}Me=u+g*2,Ae=w*Me;for(let Re=0;Re<$;Re++){let We=W[Re];Se(We[0]+Ae,We[1]+Ae,We[2]+Ae)}}else{for(let Me=0;Me<$;Me++){let Ae=W[Me];Se(Ae[2],Ae[1],Ae[0])}for(let Me=0;Me<$;Me++){let Ae=W[Me];Se(Ae[0]+w*u,Ae[1]+w*u,Ae[2]+w*u)}}n.addGroup(Ie,s.length/3-Ie,0)}function de(){let Ie=s.length/3,Me=0;we(D,Me),Me+=D.length;for(let Ae=0,Re=T.length;Ae<Re;Ae++){let We=T[Ae];we(We,Me),Me+=We.length}n.addGroup(Ie,s.length/3-Ie,1)}function we(Ie,Me){let Ae=Ie.length;for(;--Ae>=0;){let Re=Ae,We=Ae-1;We<0&&(We=Ie.length-1);for(let De=0,ie=u+g*2;De<ie;De++){let Le=w*De,me=w*(De+1),V=Me+Re+Le,P=Me+We+Le,te=Me+We+me,le=Me+Re+me;tt(V,P,te,le)}}}function Fe(Ie,Me,Ae){c.push(Ie),c.push(Me),c.push(Ae)}function Se(Ie,Me,Ae){ct(Ie),ct(Me),ct(Ae);let Re=s.length/3,We=E.generateTopUV(n,s,Re-3,Re-2,Re-1);K(We[0]),K(We[1]),K(We[2])}function tt(Ie,Me,Ae,Re){ct(Ie),ct(Me),ct(Re),ct(Me),ct(Ae),ct(Re);let We=s.length/3,De=E.generateSideWallUV(n,s,We-6,We-3,We-2,We-1);K(De[0]),K(De[1]),K(De[3]),K(De[1]),K(De[2]),K(De[3])}function ct(Ie){s.push(c[Ie*3+0]),s.push(c[Ie*3+1]),s.push(c[Ie*3+2])}function K(Ie){r.push(Ie.x),r.push(Ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return N0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sl[s.type]().fromJSON(s)),new i(n,e.options)}},U0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ge(r,o),new Ge(a,c),new Ge(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ge(o,1-c),new Ge(l,1-h),new Ge(d,1-m),new Ge(x,1-p)]:[new Ge(a,1-c),new Ge(u,1-h),new Ge(f,1-m),new Ge(g,1-p)]}};function N0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dt=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let E=p*d-o;for(let y=0;y<l;y++){let v=y*h-r;m.push(v,-E,0),x.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let y=E+l*p,v=E+l*(p+1),U=E+1+l*(p+1),O=E+1+l*p;f.push(y,v,O),f.push(v,U,O)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ea=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new q,m=new Ge;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let E=p+g,y=E,v=E+n+1,U=E+n+2,O=E+1;a.push(y,v,O),a.push(v,U,O)}}this.setIndex(a),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ss=class i extends bt{constructor(e=new di([new Ge(0,.5),new Ge(-.5,-.5),new Ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new it(s,3)),this.setAttribute("normal",new it(r,3)),this.setAttribute("uv",new it(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Ti.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let E=m[g];Ti.isClockWise(E)===!0&&(m[g]=E.reverse())}let x=Ti.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let E=m[g];f=f.concat(E)}for(let g=0,p=f.length;g<p;g++){let E=f[g];s.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=x.length;g<p;g++){let E=x[g],y=E[0]+h,v=E[1]+h,U=E[2]+h;n.push(y,v,U),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return F0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function F0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var pi=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new q,d=new q,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let E=[],y=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let U=0;U<=t;U++){let O=U/t;h.x=-e*Math.cos(s+O*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+O*r)*Math.sin(o+y*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(O+v,1-y),E.push(l++)}u.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let y=u[p][E+1],v=u[p][E],U=u[p+1][E],O=u[p+1][E+1];(p!==0||o>0)&&f.push(y,v,O),(p!==n-1||c<Math.PI)&&f.push(v,U,O)}this.setIndex(f),this.setAttribute("position",new it(m,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ti=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new q,h=new q,d=new q;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,E=(s+1)*f+m;o.push(x,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qi=class i extends bt{constructor(e=new Zo(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,c=new q,l=new Ge,u=new q,h=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new it(h,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function x(){for(let y=0;y<t;y++)g(y);g(r===!1?t:0),E(),p()}function g(y){u=e.getPointAt(y/t,u);let v=o.normals[y],U=o.binormals[y];for(let O=0;O<=s;O++){let R=O/s*Math.PI*2,L=Math.sin(R),_=-Math.cos(R);c.x=_*v.x+L*U.x,c.y=_*v.y+L*U.y,c.z=_*v.z+L*U.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=s;v++){let U=(s+1)*(y-1)+(v-1),O=(s+1)*y+(v-1),R=(s+1)*y+v,L=(s+1)*(y-1)+v;m.push(U,O,L),m.push(O,R,L)}}function E(){for(let y=0;y<=t;y++)for(let v=0;v<=s;v++)l.x=y/t,l.y=v/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var mi=class extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Yi=class extends Ln{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pn=class extends Ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wl=class extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},El=class extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function B0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function ed(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function jd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends Zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Au,endingEnd:Au}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ru:r=e,a=2*t-n;break;case Cu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ru:o=e,c=2*n-t;break;case Cu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,E=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*x+.5*m,v=f*g-f*x;for(let U=0;U!==a;++U)r[U]=p*o[u+U]+E*o[l+U]+y*o[c+U]+v*o[h+U];return r}},Rl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},Cl=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case Ys:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return Ys;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&O0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===cl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[d+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Ys;var Ki=class extends Wn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=qs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};ta.prototype.ValueTypeName="color";var Ci=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Ci.prototype.ValueTypeName="number";var Il=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ii=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Ii.prototype.ValueTypeName="quaternion";Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Wn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=qs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="vector";var na=class{constructor(e="",t=-1,n=[],s=Dd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(z0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=B0(c);c=ed(c,1,u),l=ed(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ci(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,x){if(f.length!==0){let g=[],p=[];jd(f,g,p,m),g.length!==0&&x.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let x=0;x<d[m].morphTargets.length;x++)f[d[m].morphTargets[x]]=-1;for(let x in f){let g=[],p=[];for(let E=0;E!==d[m].morphTargets.length;++E){let y=d[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ci(".morphTargetInfluence["+x+"]",g,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Pi,f+".position",d,"pos",s),n(Ii,f+".quaternion",d,"rot",s),n(Pi,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function k0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ci;case"vector":case"vector2":case"vector3":case"vector4":return Pi;case"color":return ta;case"quaternion":return Ii;case"bool":case"boolean":return Ki;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function z0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=k0(i.type);if(i.times===void 0){let t=[],n=[];jd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ts=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Qd=new Ts,gi=class{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};gi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},Nu=class extends Error{constructor(e,t){super(e),this.response=t}},nr=class extends gi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:n,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Gi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,x=0,g=new ReadableStream({start(p){E();function E(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{x+=v.byteLength;let U=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let O=0,R=u.length;O<R;O++){let L=u[O];L.onProgress&&L.onProgress(U)}p.enqueue(v),E()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Nu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{wi.add(`file:${e}`,l);let u=Gi[e];delete Gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Gi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Or=new WeakMap,Pl=class extends gi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Or.get(o);h===void 0&&(h=[],Or.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Vr("img");function c(){u(),t&&t(this);let h=Or.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Or.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),wi.remove(`image:${e}`);let d=Or.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Or.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ia=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new vs,a=new nr(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Vn,o.wrapT=l.wrapT!==void 0?l.wrapT:Vn,o.magFilter=l.magFilter!==void 0?l.magFilter:qt,o.minFilter=l.minFilter!==void 0?l.minFilter:qt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=ii),l.mipmapCount===1&&(o.minFilter=qt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},ni=class extends gi{constructor(e){super(e)}load(e,t,n,s){let r=new Wt,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ir=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},sr=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Su=new ht,td=new q,nd=new q,sa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),Su.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Su,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Su)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fu=class extends sa{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Zs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends ir{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},id=new ht,Mo=new q,Tu=new q,Ou=class extends sa{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ge(4,2),this._viewportCount=6,this._viewports=[new Pt(2,1,1,1),new Pt(0,1,1,1),new Pt(3,1,1,1),new Pt(1,1,1,1),new Pt(3,0,1,1),new Pt(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mo),Tu.copy(n.position),Tu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tu),n.updateMatrixWorld(),s.makeTranslation(-Mo.x,-Mo.y,-Mo.z),id.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id,n.coordinateSystem,n.reversedDepth)}},oa=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},rr=class extends Do{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bu=class extends sa{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xi=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Bu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var wu=new WeakMap,aa=class extends gi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(wu.has(o)===!0)s&&s(wu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return wi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),wu.set(c,l),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ll=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var oh="\\[\\]\\.:\\/",V0=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",G0="[^"+oh.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",ah),W0=/(WCOD+)?/.source.replace("WCOD",G0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Y0=new RegExp("^"+H0+W0+X0+q0+"$"),Z0=["material","materials","bones","map"],ku=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V0,"")}static parseTrackName(e){let t=Y0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=ku;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);function lh(i,e,t,n){let s=K0(n);switch(t){case $u:return i*e;case Zl:return i*e/s.components*s.byteLength;case Kl:return i*e/s.components*s.byteLength;case ju:return i*e*2/s.components*s.byteLength;case $l:return i*e*2/s.components*s.byteLength;case Ju:return i*e*3/s.components*s.byteLength;case On:return i*e*4/s.components*s.byteLength;case Jl:return i*e*4/s.components*s.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:case tc:return Math.max(i,16)*Math.max(e,8)/4;case jl:case ec:return Math.max(i,8)*Math.max(e,8)/2;case nc:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yc:case vc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bc:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tc:case wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function K0(i){switch(i){case _i:case qu:return{byteLength:1,components:1};case jr:case Yu:case yi:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case ws:case Xl:case Dn:return{byteLength:4,components:1};case Zu:case Ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Sp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function J0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],x=h[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var j0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,eg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ng=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,og=`#ifdef USE_BATCHING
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
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ug=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hg=`#ifdef USE_IRIDESCENCE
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
#endif`,fg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_g=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,bg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hg=`uniform bool receiveShadow;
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
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,$g=`struct PhysicalMaterial {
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
}`,Jg=`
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ax=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ex=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Px=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fx=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,r_=`#define DISTANCE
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
}`,o_=`#define DISTANCE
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
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,f_=`uniform vec3 diffuse;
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
}`,d_=`#define LAMBERT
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define MATCAP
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
}`,g_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,__=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,v_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,b_=`#define STANDARD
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
}`,S_=`#define TOON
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
}`,T_=`#define TOON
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
}`,w_=`uniform float size;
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
}`,E_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 color;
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
}`,C_=`uniform float rotation;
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
}`,I_=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:j0,alphahash_pars_fragment:Q0,alphamap_fragment:eg,alphamap_pars_fragment:tg,alphatest_fragment:ng,alphatest_pars_fragment:ig,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:og,batching_vertex:ag,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:ug,iridescence_fragment:hg,bumpmap_pars_fragment:fg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:_g,color_pars_vertex:yg,color_vertex:vg,common:Mg,cube_uv_reflection_fragment:bg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Tg,displacementmap_vertex:wg,emissivemap_fragment:Eg,emissivemap_pars_fragment:Ag,colorspace_fragment:Rg,colorspace_pars_fragment:Cg,envmap_fragment:Ig,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Lg,envmap_pars_vertex:Dg,envmap_physical_pars_fragment:Wg,envmap_vertex:Ug,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Og,fog_pars_fragment:Bg,gradientmap_pars_fragment:kg,lightmap_pars_fragment:zg,lights_lambert_fragment:Vg,lights_lambert_pars_fragment:Gg,lights_pars_begin:Hg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Kg,lights_physical_pars_fragment:$g,lights_fragment_begin:Jg,lights_fragment_maps:jg,lights_fragment_end:Qg,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:tx,logdepthbuf_pars_vertex:nx,logdepthbuf_vertex:ix,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ox,map_particle_pars_fragment:ax,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:ux,morphcolor_vertex:hx,morphnormal_vertex:fx,morphtarget_pars_vertex:dx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:_x,normal_vertex:yx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:bx,clearcoat_pars_fragment:Sx,iridescence_pars_fragment:Tx,opaque_fragment:wx,packing:Ex,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Ix,roughnessmap_fragment:Px,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Ux,shadowmap_vertex:Nx,shadowmask_pars_fragment:Fx,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:kx,skinnormal_vertex:zx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:Zx,uv_vertex:Kx,worldpos_vertex:$x,background_vert:Jx,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:e_,cube_vert:t_,cube_frag:n_,depth_vert:i_,depth_frag:s_,distanceRGBA_vert:r_,distanceRGBA_frag:o_,equirect_vert:a_,equirect_frag:l_,linedashed_vert:c_,linedashed_frag:u_,meshbasic_vert:h_,meshbasic_frag:f_,meshlambert_vert:d_,meshlambert_frag:p_,meshmatcap_vert:m_,meshmatcap_frag:g_,meshnormal_vert:x_,meshnormal_frag:__,meshphong_vert:y_,meshphong_frag:v_,meshphysical_vert:M_,meshphysical_frag:b_,meshtoon_vert:S_,meshtoon_frag:T_,points_vert:w_,points_frag:E_,shadow_vert:A_,shadow_frag:R_,sprite_vert:C_,sprite_frag:I_},Ke={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Di={basic:{uniforms:Un([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Un([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Un([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Un([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Un([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new He(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Un([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Un([Ke.points,Ke.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Un([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Un([Ke.common,Ke.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Un([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Un([Ke.sprite,Ke.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:Un([Ke.common,Ke.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:Un([Ke.lights,Ke.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Di.physical={uniforms:Un([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var Ec={r:0,b:0,g:0},ur=new Zn,P_=new ht;function L_(i,e,t,n,s,r,o){let a=new He(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,U=m(y);U===null?p(a,c):U&&U.isColor&&(p(U,1),v=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let U=m(v);U&&(U.isCubeTexture||U.mapping===ca)?(u===void 0&&(u=new Xt(new Gn(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:cr(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(O,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ur.copy(v.backgroundRotation),ur.x*=-1,ur.y*=-1,ur.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(ur)),u.material.toneMapped=wt.getTransfer(U.colorSpace)!==Ot,(h!==U||d!==U.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=U,d=U.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(l===void 0&&(l=new Xt(new dt(2,2),new Kn({name:"BackgroundMaterial",uniforms:cr(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=U,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=wt.getTransfer(U.colorSpace)!==Ot,U.matrixAutoUpdate===!0&&U.updateMatrix(),l.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||d!==U.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=U,d=U.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ec,sh(i)),n.buffers.color.setClear(Ec.r,Ec.g,Ec.b,v,o)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:g,dispose:E}}function D_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,T,z,A,I){let D=!1,N=h(A,z,T);r!==N&&(r=N,l(r.object)),D=f(S,A,z,I),D&&m(S,A,z,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(S,T,z,A),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,T,z){let A=z.wireframe===!0,I=n[S.id];I===void 0&&(I={},n[S.id]=I);let D=I[T.id];D===void 0&&(D={},I[T.id]=D);let N=D[A];return N===void 0&&(N=d(c()),D[A]=N),N}function d(S){let T=[],z=[],A=[];for(let I=0;I<t;I++)T[I]=0,z[I]=0,A[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:A,object:S,attributes:{},index:null}}function f(S,T,z,A){let I=r.attributes,D=T.attributes,N=0,w=z.getAttributes();for(let M in w)if(w[M].location>=0){let F=I[M],C=D[M];if(C===void 0&&(M==="instanceMatrix"&&S.instanceMatrix&&(C=S.instanceMatrix),M==="instanceColor"&&S.instanceColor&&(C=S.instanceColor)),F===void 0||F.attribute!==C||C&&F.data!==C.data)return!0;N++}return r.attributesNum!==N||r.index!==A}function m(S,T,z,A){let I={},D=T.attributes,N=0,w=z.getAttributes();for(let M in w)if(w[M].location>=0){let F=D[M];F===void 0&&(M==="instanceMatrix"&&S.instanceMatrix&&(F=S.instanceMatrix),M==="instanceColor"&&S.instanceColor&&(F=S.instanceColor));let C={};C.attribute=F,F&&F.data&&(C.data=F.data),I[M]=C,N++}r.attributes=I,r.attributesNum=N,r.index=A}function x(){let S=r.newAttributes;for(let T=0,z=S.length;T<z;T++)S[T]=0}function g(S){p(S,0)}function p(S,T){let z=r.newAttributes,A=r.enabledAttributes,I=r.attributeDivisors;z[S]=1,A[S]===0&&(i.enableVertexAttribArray(S),A[S]=1),I[S]!==T&&(i.vertexAttribDivisor(S,T),I[S]=T)}function E(){let S=r.newAttributes,T=r.enabledAttributes;for(let z=0,A=T.length;z<A;z++)T[z]!==S[z]&&(i.disableVertexAttribArray(z),T[z]=0)}function y(S,T,z,A,I,D,N){N===!0?i.vertexAttribIPointer(S,T,z,I,D):i.vertexAttribPointer(S,T,z,A,I,D)}function v(S,T,z,A){x();let I=A.attributes,D=z.getAttributes(),N=T.defaultAttributeValues;for(let w in D){let M=D[w];if(M.location>=0){let H=I[w];if(H===void 0&&(w==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),w==="instanceColor"&&S.instanceColor&&(H=S.instanceColor)),H!==void 0){let F=H.normalized,C=H.itemSize,B=e.get(H);if(B===void 0)continue;let W=B.buffer,$=B.type,he=B.bytesPerElement,Q=$===i.INT||$===i.UNSIGNED_INT||H.gpuType===Xl;if(H.isInterleavedBufferAttribute){let de=H.data,we=de.stride,Fe=H.offset;if(de.isInstancedInterleavedBuffer){for(let Se=0;Se<M.locationSize;Se++)p(M.location+Se,de.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Se=0;Se<M.locationSize;Se++)g(M.location+Se);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Se=0;Se<M.locationSize;Se++)y(M.location+Se,C/M.locationSize,$,F,we*he,(Fe+C/M.locationSize*Se)*he,Q)}else{if(H.isInstancedBufferAttribute){for(let de=0;de<M.locationSize;de++)p(M.location+de,H.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let de=0;de<M.locationSize;de++)g(M.location+de);i.bindBuffer(i.ARRAY_BUFFER,W);for(let de=0;de<M.locationSize;de++)y(M.location+de,C/M.locationSize,$,F,C*he,C/M.locationSize*de*he,Q)}}else if(N!==void 0){let F=N[w];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv(M.location,F);break;case 3:i.vertexAttrib3fv(M.location,F);break;case 4:i.vertexAttrib4fv(M.location,F);break;default:i.vertexAttrib1fv(M.location,F)}}}}E()}function U(){L();for(let S in n){let T=n[S];for(let z in T){let A=T[z];for(let I in A)u(A[I].object),delete A[I];delete T[z]}delete n[S]}}function O(S){if(n[S.id]===void 0)return;let T=n[S.id];for(let z in T){let A=T[z];for(let I in A)u(A[I].object),delete A[I];delete T[z]}delete n[S.id]}function R(S){for(let T in n){let z=n[T];if(z[S.id]===void 0)continue;let A=z[S.id];for(let I in A)u(A[I].object),delete A[I];delete z[S.id]}}function L(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:_,dispose:U,releaseStatesOfGeometry:O,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function U_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*d[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function N_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==On&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==_i&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Dn&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,O=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:U,maxSamples:O}}function F_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Si,a=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let E=r?0:n,y=E*4,v=p.clippingState||null;c.value=v,v=u(m,d,y,f);for(let U=0;U!==y;++U)v[U]=t[U];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==x;++y,v+=4)o.copy(h[y]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function O_(i){let e=new WeakMap;function t(o,a){return a===Gl?o.mapping=or:a===Hl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Gl||a===Hl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var io=4,ep=[.125,.215,.35,.446,.526,.582],dr=20,ch=new rr,tp=new He,uh=null,hh=0,fh=0,dh=!1,fr=(1+Math.sqrt(5))/2,no=1/fr,np=[new q(-fr,no,0),new q(fr,no,0),new q(-no,0,fr),new q(no,0,fr),new q(0,fr,-no),new q(0,fr,no),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],B_=new q,ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=B_}=r;uh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,hh,fh),this._renderer.xr.enabled=dh,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),hh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:yi,format:On,colorSpace:jt,depthBuffer:!1},s=ip(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ip(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k_(r)),this._blurMaterial=z_(r,e,t)}return s}_compileMaterial(e){let t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,ch)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(tp),h.toneMapping=Qi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new kt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new Xt(new Gn,x),p=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,p=!0):(x.color.copy(tp),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let U=this._cubeSize;Ac(s,v*U,y>2?U:0,U,U),h.setRenderTarget(s),p&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===or||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=sp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ac(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ch)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=np[(s-r-1)%np.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*dr-1),x=r/m,g=isFinite(r)?1+Math.floor(u*x):dr;g>dr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${dr}`);let p=[],E=0;for(let R=0;R<dr;++R){let L=R/x,_=Math.exp(-L*L/2);p.push(_),R===0?E+=_:R<g&&(E+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/E;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;let v=this._sizeLods[s],U=3*v*(s>y-io?s-y+io:0),O=4*(this._cubeSize-v);Ac(t,U,O,3*v,2*v),c.setRenderTarget(t),c.render(h,ch)}};function k_(i){let e=[],t=[],n=[],s=i,r=i-io+1+ep.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-io?c=ep[o-i+io-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let O=0;O<f;O++){let R=O%3*2/3-1,L=O>2?0:-1,_=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];E.set(_,x*m*O),y.set(d,g*m*O);let S=[O,O,O,O,O,O];v.set(S,p*m*O)}let U=new bt;U.setAttribute("position",new Ht(E,x)),U.setAttribute("uv",new Ht(y,g)),U.setAttribute("faceIndex",new Ht(v,p)),e.push(U),s>io&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ip(i,e,t){let n=new Ei(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ac(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function z_(i,e,t){let n=new Float32Array(dr),s=new q(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function sp(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function rp(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function V_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Gl||c===Hl,u=c===or||c===ar;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ro(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ro(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function G_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,m=h.attributes.position,x=0;if(f!==null){let E=f.array;x=f.version;for(let y=0,v=E.length;y<v;y+=3){let U=E[y+0],O=E[y+1],R=E[y+2];d.push(U,O,O,R,R,U)}}else if(m!==void 0){let E=m.array;x=m.version;for(let y=0,v=E.length/3-1;y<v;y+=3){let U=y+0,O=y+1,R=y+2;d.push(U,O,O,R,R,U)}}else return;let g=new(ih(d)?Lo:Po)(d,1);g.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function W_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=f[E]*x[E];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function X_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function q_(i,e,t){let n=new WeakMap,s=new Pt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,U=1;v>e.maxTextureSize&&(U=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let O=new Float32Array(v*U*4*h),R=new Co(O,v,U,h);R.type=Dn,R.needsUpdate=!0;let L=y*4;for(let S=0;S<h;S++){let T=g[S],z=p[S],A=E[S],I=v*U*4*S;for(let D=0;D<T.count;D++){let N=D*L;f===!0&&(s.fromBufferAttribute(T,D),O[I+N+0]=s.x,O[I+N+1]=s.y,O[I+N+2]=s.z,O[I+N+3]=0),m===!0&&(s.fromBufferAttribute(z,D),O[I+N+4]=s.x,O[I+N+5]=s.y,O[I+N+6]=s.z,O[I+N+7]=0),x===!0&&(s.fromBufferAttribute(A,D),O[I+N+8]=s.x,O[I+N+9]=s.y,O[I+N+10]=s.z,O[I+N+11]=A.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Ge(v,U)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Y_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Tp=new Wt,op=new Go(1,1),wp=new Co,Ep=new ml,Ap=new Uo,ap=[],lp=[],cp=new Float32Array(16),up=new Float32Array(9),hp=new Float32Array(4);function oo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ic(i,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function j_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;hp.set(n),i.uniformMatrix2fv(this.addr,!1,hp),ln(t,n)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;up.set(n),i.uniformMatrix3fv(this.addr,!1,up),ln(t,n)}}function e1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;cp.set(n),i.uniformMatrix4fv(this.addr,!1,cp),ln(t,n)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function r1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function l1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(op.compareFunction=eh,r=op):r=Tp,t.setTexture2D(e||r,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ep,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ap,s)}function f1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function d1(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return $_;case 35666:return J_;case 35674:return j_;case 35675:return Q_;case 35676:return e1;case 5124:case 35670:return t1;case 35667:case 35671:return n1;case 35668:case 35672:return i1;case 35669:case 35673:return s1;case 5125:return r1;case 36294:return o1;case 36295:return a1;case 36296:return l1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return f1}}function p1(i,e){i.uniform1fv(this.addr,e)}function m1(i,e){let t=oo(e,this.size,2);i.uniform2fv(this.addr,t)}function g1(i,e){let t=oo(e,this.size,3);i.uniform3fv(this.addr,t)}function x1(i,e){let t=oo(e,this.size,4);i.uniform4fv(this.addr,t)}function _1(i,e){let t=oo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function y1(i,e){let t=oo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v1(i,e){let t=oo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function M1(i,e){i.uniform1iv(this.addr,e)}function b1(i,e){i.uniform2iv(this.addr,e)}function S1(i,e){i.uniform3iv(this.addr,e)}function T1(i,e){i.uniform4iv(this.addr,e)}function w1(i,e){i.uniform1uiv(this.addr,e)}function E1(i,e){i.uniform2uiv(this.addr,e)}function A1(i,e){i.uniform3uiv(this.addr,e)}function R1(i,e){i.uniform4uiv(this.addr,e)}function C1(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Tp,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ep,r[o])}function P1(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ap,r[o])}function L1(i,e,t){let n=this.cache,s=e.length,r=Ic(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wp,r[o])}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return x1;case 35674:return _1;case 35675:return y1;case 35676:return v1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return T1;case 5125:return w1;case 36294:return E1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}var mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=D1(t.type)}},xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function fp(i,e){i.seq.push(e),i.map[e.id]=e}function U1(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fp(t,l===void 0?new mh(a,i,e):new gh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new xh(a),fp(t,h)),t=h}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);U1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function dp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N1=37297,F1=0;function O1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var pp=new pt;function B1(i){wt._getMatrix(pp,wt.workingColorSpace,i);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Ao:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+O1(i.getShaderSource(e),a)}else return r}function k1(i,e){let t=B1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z1(i,e){let t;switch(e){case Ed:t="Linear";break;case Ad:t="Reinhard";break;case Rd:t="Cineon";break;case Vl:t="ACESFilmic";break;case Id:t="AgX";break;case Pd:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Rc=new q;function V1(){wt.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),e=Rc.y.toFixed(4),t=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ga(i){return i!==""}function gp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _h(i){return i.replace(X1,Y1)}var q1=new Map;function Y1(i,e){let t=vt[e];if(t===void 0){let n=q1.get(e);if(n!==void 0)t=vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return _h(t)}var Z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(Z1,K1)}function K1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function $1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function j1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ar&&(e="ENVMAP_MODE_REFRACTION"),e}function Q1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case la:e="ENVMAP_BLENDING_MULTIPLY";break;case Td:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function ey(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ty(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=$1(t),l=J1(t),u=j1(t),h=Q1(t),d=ey(t),f=G1(t),m=H1(r),x=s.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),p.length>0&&(p+=`
`)):(g=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),p=[yp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?vt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,k1("linearToOutputTexel",t.outputColorSpace),V1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),o=_h(o),o=gp(o,t),o=xp(o,t),a=_h(a),a=gp(a,t),a=xp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=E+g+o,v=E+p+a,U=dp(s,s.VERTEX_SHADER,y),O=dp(s,s.FRAGMENT_SHADER,v);s.attachShader(x,U),s.attachShader(x,O),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(U)||"",I=s.getShaderInfoLog(O)||"",D=z.trim(),N=A.trim(),w=I.trim(),M=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(M=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,O);else{let F=mp(s,U,"vertex"),C=mp(s,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+F+`
`+C)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||w==="")&&(H=!1);H&&(T.diagnostics={runnable:M,programLog:D,vertexShader:{log:N,prefix:g},fragmentShader:{log:w,prefix:p}})}s.deleteShader(U),s.deleteShader(O),L=new so(s,x),_=W1(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,N1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=O,this}var ny=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}};function iy(i,e,t,n,s,r,o){let a=new Io,c=new yh,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,T,z,A){let I=z.fog,D=A.geometry,N=_.isMeshStandardMaterial?z.environment:null,w=(_.isMeshStandardMaterial?t:e).get(_.envMap||N),M=w&&w.mapping===ca?w.image.height:null,H=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let F=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,C=F!==void 0?F.length:0,B=0;D.morphAttributes.position!==void 0&&(B=1),D.morphAttributes.normal!==void 0&&(B=2),D.morphAttributes.color!==void 0&&(B=3);let W,$,he,Q;if(H){let Mt=Di[H];W=Mt.vertexShader,$=Mt.fragmentShader}else W=_.vertexShader,$=_.fragmentShader,c.update(_),he=c.getVertexShaderID(_),Q=c.getFragmentShaderID(_);let de=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Fe=A.isInstancedMesh===!0,Se=A.isBatchedMesh===!0,tt=!!_.map,ct=!!_.matcap,K=!!w,Ie=!!_.aoMap,Me=!!_.lightMap,Ae=!!_.bumpMap,Re=!!_.normalMap,We=!!_.displacementMap,De=!!_.emissiveMap,ie=!!_.metalnessMap,Le=!!_.roughnessMap,me=_.anisotropy>0,V=_.clearcoat>0,P=_.dispersion>0,te=_.iridescence>0,le=_.sheen>0,J=_.transmission>0,ee=me&&!!_.anisotropyMap,fe=V&&!!_.clearcoatMap,se=V&&!!_.clearcoatNormalMap,be=V&&!!_.clearcoatRoughnessMap,Te=te&&!!_.iridescenceMap,ye=te&&!!_.iridescenceThicknessMap,Ce=le&&!!_.sheenColorMap,Oe=le&&!!_.sheenRoughnessMap,Je=!!_.specularMap,Ve=!!_.specularColorMap,at=!!_.specularIntensityMap,ne=J&&!!_.transmissionMap,Ne=J&&!!_.thicknessMap,Ee=!!_.gradientMap,Ye=!!_.alphaMap,Ue=_.alphaTest>0,Pe=!!_.alphaHash,et=!!_.extensions,Ze=Qi;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let mt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:W,fragmentShader:$,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:Q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Se,batchingColor:Se&&A._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&A.instanceColor!==null,instancingMorph:Fe&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:jt,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:ct,envMap:K,envMapMode:K&&w.mapping,envMapCubeUVHeight:M,aoMap:Ie,lightMap:Me,bumpMap:Ae,normalMap:Re,displacementMap:d&&We,emissiveMap:De,normalMapObjectSpace:Re&&_.normalMapType===Fd,normalMapTangentSpace:Re&&_.normalMapType===ma,metalnessMap:ie,roughnessMap:Le,anisotropy:me,anisotropyMap:ee,clearcoat:V,clearcoatMap:fe,clearcoatNormalMap:se,clearcoatRoughnessMap:be,dispersion:P,iridescence:te,iridescenceMap:Te,iridescenceThicknessMap:ye,sheen:le,sheenColorMap:Ce,sheenRoughnessMap:Oe,specularMap:Je,specularColorMap:Ve,specularIntensityMap:at,transmission:J,transmissionMap:ne,thicknessMap:Ne,gradientMap:Ee,opaque:_.transparent===!1&&_.blending===Ws&&_.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Ue,alphaHash:Pe,combine:_.combine,mapUv:tt&&x(_.map.channel),aoMapUv:Ie&&x(_.aoMap.channel),lightMapUv:Me&&x(_.lightMap.channel),bumpMapUv:Ae&&x(_.bumpMap.channel),normalMapUv:Re&&x(_.normalMap.channel),displacementMapUv:We&&x(_.displacementMap.channel),emissiveMapUv:De&&x(_.emissiveMap.channel),metalnessMapUv:ie&&x(_.metalnessMap.channel),roughnessMapUv:Le&&x(_.roughnessMap.channel),anisotropyMapUv:ee&&x(_.anisotropyMap.channel),clearcoatMapUv:fe&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(_.sheenRoughnessMap.channel),specularMapUv:Je&&x(_.specularMap.channel),specularColorMapUv:Ve&&x(_.specularColorMap.channel),specularIntensityMapUv:at&&x(_.specularIntensityMap.channel),transmissionMapUv:ne&&x(_.transmissionMap.channel),thicknessMapUv:Ne&&x(_.thicknessMap.channel),alphaMapUv:Ye&&x(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||me),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(tt||Ye),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:we,skinning:A.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:B,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Ot,decodeVideoTextureEmissive:De&&_.emissiveMap.isVideoTexture===!0&&wt.getTransfer(_.emissiveMap.colorSpace)===Ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Et,flipSided:_.side===bn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:et&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&_.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return mt.vertexUv1s=l.has(1),mt.vertexUv2s=l.has(2),mt.vertexUv3s=l.has(3),l.clear(),mt}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)S.push(T),S.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(E(S,_),y(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function E(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function y(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let S=m[_.type],T;if(S){let z=Di[S];T=Yd.clone(z.uniforms)}else T=_.uniforms;return T}function U(_,S){let T;for(let z=0,A=u.length;z<A;z++){let I=u[z];if(I.cacheKey===S){T=I,++T.usedTimes;break}}return T===void 0&&(T=new ty(i,S,_,r),u.push(T)),T}function O(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function R(_){c.remove(_)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:U,releaseProgram:O,releaseShaderCache:R,programs:u,dispose:L}}function sy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ry(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,m,x,g){let p=o(h,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||ry),n.length>1&&n.sort(d||vp),s.length>1&&s.sort(d||vp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function oy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Mp,i.set(n,[o])):s>=r.length?(o=new Mp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ay(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new He};break;case"SpotLight":t={position:new q,direction:new q,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function ly(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var cy=0;function uy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hy(i){let e=new ay,t=ly(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new q);let s=new q,r=new ht,o=new ht;function a(l){let u=0,h=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,E=0,y=0,v=0,U=0,O=0,R=0;l.sort(uy);for(let _=0,S=l.length;_<S;_++){let T=l[_],z=T.color,A=T.intensity,I=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=z.r*A,h+=z.g*A,d+=z.b*A;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],A);R++}else if(T.isDirectionalLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let w=T.shadow,M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,n.directionalShadow[f]=M,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=T.shadow.matrix,E++}n.directional[f]=N,f++}else if(T.isSpotLight){let N=e.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(z).multiplyScalar(A),N.distance=I,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[x]=N;let w=T.shadow;if(T.map&&(n.spotLightMap[U]=T.map,U++,w.updateMatrices(T),T.castShadow&&O++),n.spotLightMatrix[x]=w.matrix,T.castShadow){let M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,n.spotShadow[x]=M,n.spotShadowMap[x]=D,v++}x++}else if(T.isRectAreaLight){let N=e.get(T);N.color.copy(z).multiplyScalar(A),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=N,g++}else if(T.isPointLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let w=T.shadow,M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,M.shadowCameraNear=w.camera.near,M.shadowCameraFar=w.camera.far,n.pointShadow[m]=M,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=T.shadow.matrix,y++}n.point[m]=N,m++}else if(T.isHemisphereLight){let N=e.get(T);N.skyColor.copy(T.color).multiplyScalar(A),N.groundColor.copy(T.groundColor).multiplyScalar(A),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==x||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==E||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==U||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+U-O,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=O,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=x,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=E,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=U,L.numLightProbes=R,n.version=cy++)}function c(l,u){let h=0,d=0,f=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let y=l[p];if(y.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function bp(i){let e=new hy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fy(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bp(i),e.set(s,[a])):r>=o.length?(a=new bp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var dy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,py=`uniform sampler2D shadow_pass;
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
}`;function my(i,e,t){let n=new Ms,s=new Ge,r=new Ge,o=new Pt,a=new wl({depthPacking:Nd}),c=new El,l={},u=t.maxTextureSize,h={[fi]:bn,[bn]:fi,[Et]:Et},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:dy,fragmentShader:py}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new bt;m.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vu;let p=this.type;this.render=function(O,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||O.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ji),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let A=p!==Li&&this.type===Li,I=p===Li&&this.type!==Li;for(let D=0,N=O.length;D<N;D++){let w=O[D],M=w.shadow;if(M===void 0){console.warn("THREE.WebGLShadowMap:",w,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let H=M.getFrameExtents();if(s.multiply(H),r.copy(M.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/H.x),s.x=r.x*H.x,M.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/H.y),s.y=r.y*H.y,M.mapSize.y=r.y)),M.map===null||A===!0||I===!0){let C=this.type!==Li?{minFilter:vn,magFilter:vn}:{};M.map!==null&&M.map.dispose(),M.map=new Ei(s.x,s.y,C),M.map.texture.name=w.name+".shadowMap",M.camera.updateProjectionMatrix()}i.setRenderTarget(M.map),i.clear();let F=M.getViewportCount();for(let C=0;C<F;C++){let B=M.getViewport(C);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),z.viewport(o),M.updateMatrices(w,C),n=M.getFrustum(),v(R,L,M.camera,w,this.type)}M.isPointLightShadow!==!0&&this.type===Li&&E(M,L),M.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,S,T)};function E(O,R){let L=e.update(x);d.defines.VSM_SAMPLES!==O.blurSamples&&(d.defines.VSM_SAMPLES=O.blurSamples,f.defines.VSM_SAMPLES=O.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Ei(s.x,s.y)),d.uniforms.shadow_pass.value=O.map.texture,d.uniforms.resolution.value=O.mapSize,d.uniforms.radius.value=O.radius,i.setRenderTarget(O.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=O.mapPass.texture,f.uniforms.resolution.value=O.mapSize,f.uniforms.radius.value=O.radius,i.setRenderTarget(O.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function y(O,R,L,_){let S=null,T=L.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(T!==void 0)S=T;else if(S=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=S.uuid,A=R.uuid,I=l[z];I===void 0&&(I={},l[z]=I);let D=I[A];D===void 0&&(D=S.clone(),I[A]=D,R.addEventListener("dispose",U)),S=D}if(S.visible=R.visible,S.wireframe=R.wireframe,_===Li?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=L}return S}function v(O,R,L,_,S){if(O.visible===!1)return;if(O.layers.test(R.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&S===Li)&&(!O.frustumCulled||n.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,O.matrixWorld);let A=e.update(O),I=O.material;if(Array.isArray(I)){let D=A.groups;for(let N=0,w=D.length;N<w;N++){let M=D[N],H=I[M.materialIndex];if(H&&H.visible){let F=y(O,H,_,S);O.onBeforeShadow(i,O,R,L,A,F,M),i.renderBufferDirect(L,null,A,F,O,M),O.onAfterShadow(i,O,R,L,A,F,M)}}}else if(I.visible){let D=y(O,I,_,S);O.onBeforeShadow(i,O,R,L,A,D,null),i.renderBufferDirect(L,null,A,D,O,null),O.onAfterShadow(i,O,R,L,A,D,null)}}let z=O.children;for(let A=0,I=z.length;A<I;A++)v(z[A],R,L,_,S)}function U(O){O.target.removeEventListener("dispose",U);for(let L in l){let _=l[L],S=O.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var gy={[Ul]:Nl,[Fl]:kl,[Ol]:zl,[Xs]:Bl,[Nl]:Ul,[kl]:Fl,[zl]:Ol,[Bl]:Xs};function xy(i,e){function t(){let ne=!1,Ne=new Pt,Ee=null,Ye=new Pt(0,0,0,0);return{setMask:function(Ue){Ee!==Ue&&!ne&&(i.colorMask(Ue,Ue,Ue,Ue),Ee=Ue)},setLocked:function(Ue){ne=Ue},setClear:function(Ue,Pe,et,Ze,mt){mt===!0&&(Ue*=Ze,Pe*=Ze,et*=Ze),Ne.set(Ue,Pe,et,Ze),Ye.equals(Ne)===!1&&(i.clearColor(Ue,Pe,et,Ze),Ye.copy(Ne))},reset:function(){ne=!1,Ee=null,Ye.set(-1,0,0,0)}}}function n(){let ne=!1,Ne=!1,Ee=null,Ye=null,Ue=null;return{setReversed:function(Pe){if(Ne!==Pe){let et=e.get("EXT_clip_control");Pe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Ne=Pe;let Ze=Ue;Ue=null,this.setClear(Ze)}},getReversed:function(){return Ne},setTest:function(Pe){Pe?de(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Pe){Ee!==Pe&&!ne&&(i.depthMask(Pe),Ee=Pe)},setFunc:function(Pe){if(Ne&&(Pe=gy[Pe]),Ye!==Pe){switch(Pe){case Ul:i.depthFunc(i.NEVER);break;case Nl:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case kl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ye=Pe}},setLocked:function(Pe){ne=Pe},setClear:function(Pe){Ue!==Pe&&(Ne&&(Pe=1-Pe),i.clearDepth(Pe),Ue=Pe)},reset:function(){ne=!1,Ee=null,Ye=null,Ue=null,Ne=!1}}}function s(){let ne=!1,Ne=null,Ee=null,Ye=null,Ue=null,Pe=null,et=null,Ze=null,mt=null;return{setTest:function(Mt){ne||(Mt?de(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Mt){Ne!==Mt&&!ne&&(i.stencilMask(Mt),Ne=Mt)},setFunc:function(Mt,gn,xn){(Ee!==Mt||Ye!==gn||Ue!==xn)&&(i.stencilFunc(Mt,gn,xn),Ee=Mt,Ye=gn,Ue=xn)},setOp:function(Mt,gn,xn){(Pe!==Mt||et!==gn||Ze!==xn)&&(i.stencilOp(Mt,gn,xn),Pe=Mt,et=gn,Ze=xn)},setLocked:function(Mt){ne=Mt},setClear:function(Mt){mt!==Mt&&(i.clearStencil(Mt),mt=Mt)},reset:function(){ne=!1,Ne=null,Ee=null,Ye=null,Ue=null,Pe=null,et=null,Ze=null,mt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,y=null,v=null,U=null,O=null,R=new He(0,0,0),L=0,_=!1,S=null,T=null,z=null,A=null,I=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,w=0,M=i.getParameter(i.VERSION);M.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(M)[1]),N=w>=1):M.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),N=w>=2);let H=null,F={},C=i.getParameter(i.SCISSOR_BOX),B=i.getParameter(i.VIEWPORT),W=new Pt().fromArray(C),$=new Pt().fromArray(B);function he(ne,Ne,Ee,Ye){let Ue=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(ne,Pe),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Ee;et++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Ye,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(Ne+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Pe}let Q={};Q[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(i.DEPTH_TEST),o.setFunc(Xs),Ae(!1),Re(zu),de(i.CULL_FACE),Ie(ji);function de(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function we(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function Fe(ne,Ne){return h[ne]!==Ne?(i.bindFramebuffer(ne,Ne),h[ne]=Ne,ne===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ne),ne===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Se(ne,Ne){let Ee=f,Ye=!1;if(ne){Ee=d.get(Ne),Ee===void 0&&(Ee=[],d.set(Ne,Ee));let Ue=ne.textures;if(Ee.length!==Ue.length||Ee[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,et=Ue.length;Pe<et;Pe++)Ee[Pe]=i.COLOR_ATTACHMENT0+Pe;Ee.length=Ue.length,Ye=!0}}else Ee[0]!==i.BACK&&(Ee[0]=i.BACK,Ye=!0);Ye&&i.drawBuffers(Ee)}function tt(ne){return m!==ne?(i.useProgram(ne),m=ne,!0):!1}let ct={[_s]:i.FUNC_ADD,[ad]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};ct[cd]=i.MIN,ct[ud]=i.MAX;let K={[hd]:i.ZERO,[fd]:i.ONE,[dd]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[hl]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[bd]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(ne,Ne,Ee,Ye,Ue,Pe,et,Ze,mt,Mt){if(ne===ji){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(de(i.BLEND),x=!0),ne!==od){if(ne!==g||Mt!==_){if((p!==_s||v!==_s)&&(i.blendEquation(i.FUNC_ADD),p=_s,v=_s),Mt)switch(ne){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gu:i.blendFunc(i.ONE,i.ONE);break;case Hu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}E=null,y=null,U=null,O=null,R.set(0,0,0),L=0,g=ne,_=Mt}return}Ue=Ue||Ne,Pe=Pe||Ee,et=et||Ye,(Ne!==p||Ue!==v)&&(i.blendEquationSeparate(ct[Ne],ct[Ue]),p=Ne,v=Ue),(Ee!==E||Ye!==y||Pe!==U||et!==O)&&(i.blendFuncSeparate(K[Ee],K[Ye],K[Pe],K[et]),E=Ee,y=Ye,U=Pe,O=et),(Ze.equals(R)===!1||mt!==L)&&(i.blendColor(Ze.r,Ze.g,Ze.b,mt),R.copy(Ze),L=mt),g=ne,_=!1}function Me(ne,Ne){ne.side===Et?we(i.CULL_FACE):de(i.CULL_FACE);let Ee=ne.side===bn;Ne&&(Ee=!Ee),Ae(Ee),ne.blending===Ws&&ne.transparent===!1?Ie(ji):Ie(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let Ye=ne.stencilWrite;a.setTest(Ye),Ye&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),De(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(ne){S!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),S=ne)}function Re(ne){ne!==sd?(de(i.CULL_FACE),ne!==T&&(ne===zu?i.cullFace(i.BACK):ne===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),T=ne}function We(ne){ne!==z&&(N&&i.lineWidth(ne),z=ne)}function De(ne,Ne,Ee){ne?(de(i.POLYGON_OFFSET_FILL),(A!==Ne||I!==Ee)&&(i.polygonOffset(Ne,Ee),A=Ne,I=Ee)):we(i.POLYGON_OFFSET_FILL)}function ie(ne){ne?de(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function Le(ne){ne===void 0&&(ne=i.TEXTURE0+D-1),H!==ne&&(i.activeTexture(ne),H=ne)}function me(ne,Ne,Ee){Ee===void 0&&(H===null?Ee=i.TEXTURE0+D-1:Ee=H);let Ye=F[Ee];Ye===void 0&&(Ye={type:void 0,texture:void 0},F[Ee]=Ye),(Ye.type!==ne||Ye.texture!==Ne)&&(H!==Ee&&(i.activeTexture(Ee),H=Ee),i.bindTexture(ne,Ne||Q[ne]),Ye.type=ne,Ye.texture=Ne)}function V(){let ne=F[H];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function te(){try{i.compressedTexImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function le(){try{i.texSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function J(){try{i.texSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function se(){try{i.texStorage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function be(){try{i.texStorage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Te(){try{i.texImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function ye(){try{i.texImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ce(ne){W.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),W.copy(ne))}function Oe(ne){$.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),$.copy(ne))}function Je(ne,Ne){let Ee=l.get(Ne);Ee===void 0&&(Ee=new WeakMap,l.set(Ne,Ee));let Ye=Ee.get(ne);Ye===void 0&&(Ye=i.getUniformBlockIndex(Ne,ne.name),Ee.set(ne,Ye))}function Ve(ne,Ne){let Ye=l.get(Ne).get(ne);c.get(Ne)!==Ye&&(i.uniformBlockBinding(Ne,Ye,ne.__bindingPointIndex),c.set(Ne,Ye))}function at(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},H=null,F={},h={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,E=null,y=null,v=null,U=null,O=null,R=new He(0,0,0),L=0,_=!1,S=null,T=null,z=null,A=null,I=null,W.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:de,disable:we,bindFramebuffer:Fe,drawBuffers:Se,useProgram:tt,setBlending:Ie,setMaterial:Me,setFlipSided:Ae,setCullFace:Re,setLineWidth:We,setPolygonOffset:De,setScissorTest:ie,activeTexture:Le,bindTexture:me,unbindTexture:V,compressedTexImage2D:P,compressedTexImage3D:te,texImage2D:Te,texImage3D:ye,updateUBOMapping:Je,uniformBlockBinding:Ve,texStorage2D:se,texStorage3D:be,texSubImage2D:le,texSubImage3D:J,compressedTexSubImage2D:ee,compressedTexSubImage3D:fe,scissor:Ce,viewport:Oe,reset:at}}function _y(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(V,P){return f?new OffscreenCanvas(V,P):Vr("canvas")}function x(V,P,te){let le=1,J=me(V);if((J.width>te||J.height>te)&&(le=te/Math.max(J.width,J.height)),le<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let ee=Math.floor(le*J.width),fe=Math.floor(le*J.height);h===void 0&&(h=m(ee,fe));let se=P?m(ee,fe):h;return se.width=ee,se.height=fe,se.getContext("2d").drawImage(V,0,0,ee,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ee+"x"+fe+")."),se}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),V;return V}function g(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function E(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(V,P,te,le,J=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let ee=P;if(P===i.RED&&(te===i.FLOAT&&(ee=i.R32F),te===i.HALF_FLOAT&&(ee=i.R16F),te===i.UNSIGNED_BYTE&&(ee=i.R8)),P===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(ee=i.R8UI),te===i.UNSIGNED_SHORT&&(ee=i.R16UI),te===i.UNSIGNED_INT&&(ee=i.R32UI),te===i.BYTE&&(ee=i.R8I),te===i.SHORT&&(ee=i.R16I),te===i.INT&&(ee=i.R32I)),P===i.RG&&(te===i.FLOAT&&(ee=i.RG32F),te===i.HALF_FLOAT&&(ee=i.RG16F),te===i.UNSIGNED_BYTE&&(ee=i.RG8)),P===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(ee=i.RG8UI),te===i.UNSIGNED_SHORT&&(ee=i.RG16UI),te===i.UNSIGNED_INT&&(ee=i.RG32UI),te===i.BYTE&&(ee=i.RG8I),te===i.SHORT&&(ee=i.RG16I),te===i.INT&&(ee=i.RG32I)),P===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),te===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),te===i.UNSIGNED_INT&&(ee=i.RGB32UI),te===i.BYTE&&(ee=i.RGB8I),te===i.SHORT&&(ee=i.RGB16I),te===i.INT&&(ee=i.RGB32I)),P===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),te===i.UNSIGNED_INT&&(ee=i.RGBA32UI),te===i.BYTE&&(ee=i.RGBA8I),te===i.SHORT&&(ee=i.RGBA16I),te===i.INT&&(ee=i.RGBA32I)),P===i.RGB&&(te===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),te===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),P===i.RGBA){let fe=J?Ao:wt.getTransfer(le);te===i.FLOAT&&(ee=i.RGBA32F),te===i.HALF_FLOAT&&(ee=i.RGBA16F),te===i.UNSIGNED_BYTE&&(ee=fe===Ot?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(V,P){let te;return V?P===null||P===ws||P===Qr?te=i.DEPTH24_STENCIL8:P===Dn?te=i.DEPTH32F_STENCIL8:P===jr&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===ws||P===Qr?te=i.DEPTH_COMPONENT24:P===Dn?te=i.DEPTH_COMPONENT32F:P===jr&&(te=i.DEPTH_COMPONENT16),te}function U(V,P){return g(V)===!0||V.isFramebufferTexture&&V.minFilter!==vn&&V.minFilter!==qt?Math.log2(Math.max(P.width,P.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?P.mipmaps.length:1}function O(V){let P=V.target;P.removeEventListener("dispose",O),L(P),P.isVideoTexture&&u.delete(P)}function R(V){let P=V.target;P.removeEventListener("dispose",R),S(P)}function L(V){let P=n.get(V);if(P.__webglInit===void 0)return;let te=V.source,le=d.get(te);if(le){let J=le[P.__cacheKey];J.usedTimes--,J.usedTimes===0&&_(V),Object.keys(le).length===0&&d.delete(te)}n.remove(V)}function _(V){let P=n.get(V);i.deleteTexture(P.__webglTexture);let te=V.source,le=d.get(te);delete le[P.__cacheKey],o.memory.textures--}function S(V){let P=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let J=0;J<P.__webglFramebuffer[le].length;J++)i.deleteFramebuffer(P.__webglFramebuffer[le][J]);else i.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)i.deleteFramebuffer(P.__webglFramebuffer[le]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let te=V.textures;for(let le=0,J=te.length;le<J;le++){let ee=n.get(te[le]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(te[le])}n.remove(V)}let T=0;function z(){T=0}function A(){let V=T;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),T+=1,V}function I(V){let P=[];return P.push(V.wrapS),P.push(V.wrapT),P.push(V.wrapR||0),P.push(V.magFilter),P.push(V.minFilter),P.push(V.anisotropy),P.push(V.internalFormat),P.push(V.format),P.push(V.type),P.push(V.generateMipmaps),P.push(V.premultiplyAlpha),P.push(V.flipY),P.push(V.unpackAlignment),P.push(V.colorSpace),P.join()}function D(V,P){let te=n.get(V);if(V.isVideoTexture&&ie(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&te.__version!==V.version){let le=V.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(te,V,P);return}}else V.isExternalTexture&&(te.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+P)}function N(V,P){let te=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&te.__version!==V.version){Q(te,V,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+P)}function w(V,P){let te=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&te.__version!==V.version){Q(te,V,P);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+P)}function M(V,P){let te=n.get(V);if(V.version>0&&te.__version!==V.version){de(te,V,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+P)}let H={[Jt]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[kr]:i.MIRRORED_REPEAT},F={[vn]:i.NEAREST,[Wl]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Jr]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},C={[Od]:i.NEVER,[Hd]:i.ALWAYS,[Bd]:i.LESS,[eh]:i.LEQUAL,[kd]:i.EQUAL,[Gd]:i.GEQUAL,[zd]:i.GREATER,[Vd]:i.NOTEQUAL};function B(V,P){if(P.type===Dn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===qt||P.magFilter===Jr||P.magFilter===lr||P.magFilter===ii||P.minFilter===qt||P.minFilter===Jr||P.minFilter===lr||P.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,H[P.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,H[P.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,H[P.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,F[P.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,F[P.minFilter]),P.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,C[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===vn||P.minFilter!==lr&&P.minFilter!==ii||P.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function W(V,P){let te=!1;V.__webglInit===void 0&&(V.__webglInit=!0,P.addEventListener("dispose",O));let le=P.source,J=d.get(le);J===void 0&&(J={},d.set(le,J));let ee=I(P);if(ee!==V.__cacheKey){J[ee]===void 0&&(J[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),J[ee].usedTimes++;let fe=J[V.__cacheKey];fe!==void 0&&(J[V.__cacheKey].usedTimes--,fe.usedTimes===0&&_(P)),V.__cacheKey=ee,V.__webglTexture=J[ee].texture}return te}function $(V,P,te){return Math.floor(Math.floor(V/te)/P)}function he(V,P,te,le){let ee=V.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,te,le,P.data);else{ee.sort((ye,Ce)=>ye.start-Ce.start);let fe=0;for(let ye=1;ye<ee.length;ye++){let Ce=ee[fe],Oe=ee[ye],Je=Ce.start+Ce.count,Ve=$(Oe.start,P.width,4),at=$(Ce.start,P.width,4);Oe.start<=Je+1&&Ve===at&&$(Oe.start+Oe.count-1,P.width,4)===Ve?Ce.count=Math.max(Ce.count,Oe.start+Oe.count-Ce.start):(++fe,ee[fe]=Oe)}ee.length=fe+1;let se=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),Te=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let ye=0,Ce=ee.length;ye<Ce;ye++){let Oe=ee[ye],Je=Math.floor(Oe.start/4),Ve=Math.ceil(Oe.count/4),at=Je%P.width,ne=Math.floor(Je/P.width),Ne=Ve,Ee=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,at),i.pixelStorei(i.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(i.TEXTURE_2D,0,at,ne,Ne,Ee,te,le,P.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,se),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function Q(V,P,te){let le=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(le=i.TEXTURE_3D);let J=W(V,P),ee=P.source;t.bindTexture(le,V.__webglTexture,i.TEXTURE0+te);let fe=n.get(ee);if(ee.version!==fe.__version||J===!0){t.activeTexture(i.TEXTURE0+te);let se=wt.getPrimaries(wt.workingColorSpace),be=P.colorSpace===es?null:wt.getPrimaries(P.colorSpace),Te=P.colorSpace===es||se===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let ye=x(P.image,!1,s.maxTextureSize);ye=Le(P,ye);let Ce=r.convert(P.format,P.colorSpace),Oe=r.convert(P.type),Je=y(P.internalFormat,Ce,Oe,P.colorSpace,P.isVideoTexture);B(le,P);let Ve,at=P.mipmaps,ne=P.isVideoTexture!==!0,Ne=fe.__version===void 0||J===!0,Ee=ee.dataReady,Ye=U(P,ye);if(P.isDepthTexture)Je=v(P.format===eo,P.type),Ne&&(ne?t.texStorage2D(i.TEXTURE_2D,1,Je,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Je,ye.width,ye.height,0,Ce,Oe,null));else if(P.isDataTexture)if(at.length>0){ne&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ye,Je,at[0].width,at[0].height);for(let Ue=0,Pe=at.length;Ue<Pe;Ue++)Ve=at[Ue],ne?Ee&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ve.width,Ve.height,Ce,Oe,Ve.data):t.texImage2D(i.TEXTURE_2D,Ue,Je,Ve.width,Ve.height,0,Ce,Oe,Ve.data);P.generateMipmaps=!1}else ne?(Ne&&t.texStorage2D(i.TEXTURE_2D,Ye,Je,ye.width,ye.height),Ee&&he(P,ye,Ce,Oe)):t.texImage2D(i.TEXTURE_2D,0,Je,ye.width,ye.height,0,Ce,Oe,ye.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ne&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Je,at[0].width,at[0].height,ye.depth);for(let Ue=0,Pe=at.length;Ue<Pe;Ue++)if(Ve=at[Ue],P.format!==On)if(Ce!==null)if(ne){if(Ee)if(P.layerUpdates.size>0){let et=lh(Ve.width,Ve.height,P.format,P.type);for(let Ze of P.layerUpdates){let mt=Ve.data.subarray(Ze*et/Ve.data.BYTES_PER_ELEMENT,(Ze+1)*et/Ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,Ze,Ve.width,Ve.height,1,Ce,mt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Ve.width,Ve.height,ye.depth,Ce,Ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ue,Je,Ve.width,Ve.height,ye.depth,0,Ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?Ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ue,0,0,0,Ve.width,Ve.height,ye.depth,Ce,Oe,Ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ue,Je,Ve.width,Ve.height,ye.depth,0,Ce,Oe,Ve.data)}else{ne&&Ne&&t.texStorage2D(i.TEXTURE_2D,Ye,Je,at[0].width,at[0].height);for(let Ue=0,Pe=at.length;Ue<Pe;Ue++)Ve=at[Ue],P.format!==On?Ce!==null?ne?Ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ue,0,0,Ve.width,Ve.height,Ce,Ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Ue,Je,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?Ee&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ve.width,Ve.height,Ce,Oe,Ve.data):t.texImage2D(i.TEXTURE_2D,Ue,Je,Ve.width,Ve.height,0,Ce,Oe,Ve.data)}else if(P.isDataArrayTexture)if(ne){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Je,ye.width,ye.height,ye.depth),Ee)if(P.layerUpdates.size>0){let Ue=lh(ye.width,ye.height,P.format,P.type);for(let Pe of P.layerUpdates){let et=ye.data.subarray(Pe*Ue/ye.data.BYTES_PER_ELEMENT,(Pe+1)*Ue/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pe,ye.width,ye.height,1,Ce,Oe,et)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ce,Oe,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,ye.width,ye.height,ye.depth,0,Ce,Oe,ye.data);else if(P.isData3DTexture)ne?(Ne&&t.texStorage3D(i.TEXTURE_3D,Ye,Je,ye.width,ye.height,ye.depth),Ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ce,Oe,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Je,ye.width,ye.height,ye.depth,0,Ce,Oe,ye.data);else if(P.isFramebufferTexture){if(Ne)if(ne)t.texStorage2D(i.TEXTURE_2D,Ye,Je,ye.width,ye.height);else{let Ue=ye.width,Pe=ye.height;for(let et=0;et<Ye;et++)t.texImage2D(i.TEXTURE_2D,et,Je,Ue,Pe,0,Ce,Oe,null),Ue>>=1,Pe>>=1}}else if(at.length>0){if(ne&&Ne){let Ue=me(at[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Je,Ue.width,Ue.height)}for(let Ue=0,Pe=at.length;Ue<Pe;Ue++)Ve=at[Ue],ne?Ee&&t.texSubImage2D(i.TEXTURE_2D,Ue,0,0,Ce,Oe,Ve):t.texImage2D(i.TEXTURE_2D,Ue,Je,Ce,Oe,Ve);P.generateMipmaps=!1}else if(ne){if(Ne){let Ue=me(ye);t.texStorage2D(i.TEXTURE_2D,Ye,Je,Ue.width,Ue.height)}Ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Oe,ye)}else t.texImage2D(i.TEXTURE_2D,0,Je,Ce,Oe,ye);g(P)&&p(le),fe.__version=ee.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function de(V,P,te){if(P.image.length!==6)return;let le=W(V,P),J=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+te);let ee=n.get(J);if(J.version!==ee.__version||le===!0){t.activeTexture(i.TEXTURE0+te);let fe=wt.getPrimaries(wt.workingColorSpace),se=P.colorSpace===es?null:wt.getPrimaries(P.colorSpace),be=P.colorSpace===es||fe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Te=P.isCompressedTexture||P.image[0].isCompressedTexture,ye=P.image[0]&&P.image[0].isDataTexture,Ce=[];for(let Pe=0;Pe<6;Pe++)!Te&&!ye?Ce[Pe]=x(P.image[Pe],!0,s.maxCubemapSize):Ce[Pe]=ye?P.image[Pe].image:P.image[Pe],Ce[Pe]=Le(P,Ce[Pe]);let Oe=Ce[0],Je=r.convert(P.format,P.colorSpace),Ve=r.convert(P.type),at=y(P.internalFormat,Je,Ve,P.colorSpace),ne=P.isVideoTexture!==!0,Ne=ee.__version===void 0||le===!0,Ee=J.dataReady,Ye=U(P,Oe);B(i.TEXTURE_CUBE_MAP,P);let Ue;if(Te){ne&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,at,Oe.width,Oe.height);for(let Pe=0;Pe<6;Pe++){Ue=Ce[Pe].mipmaps;for(let et=0;et<Ue.length;et++){let Ze=Ue[et];P.format!==On?Je!==null?ne?Ee&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,0,0,Ze.width,Ze.height,Je,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,at,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,0,0,Ze.width,Ze.height,Je,Ve,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et,at,Ze.width,Ze.height,0,Je,Ve,Ze.data)}}}else{if(Ue=P.mipmaps,ne&&Ne){Ue.length>0&&Ye++;let Pe=me(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,at,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(ye){ne?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ce[Pe].width,Ce[Pe].height,Je,Ve,Ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,at,Ce[Pe].width,Ce[Pe].height,0,Je,Ve,Ce[Pe].data);for(let et=0;et<Ue.length;et++){let mt=Ue[et].image[Pe].image;ne?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,0,0,mt.width,mt.height,Je,Ve,mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,at,mt.width,mt.height,0,Je,Ve,mt.data)}}else{ne?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Je,Ve,Ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,at,Je,Ve,Ce[Pe]);for(let et=0;et<Ue.length;et++){let Ze=Ue[et];ne?Ee&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,0,0,Je,Ve,Ze.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,et+1,at,Je,Ve,Ze.image[Pe])}}}g(P)&&p(i.TEXTURE_CUBE_MAP),ee.__version=J.version,P.onUpdate&&P.onUpdate(P)}V.__version=P.version}function we(V,P,te,le,J,ee){let fe=r.convert(te.format,te.colorSpace),se=r.convert(te.type),be=y(te.internalFormat,fe,se,te.colorSpace),Te=n.get(P),ye=n.get(te);if(ye.__renderTarget=P,!Te.__hasExternalTextures){let Ce=Math.max(1,P.width>>ee),Oe=Math.max(1,P.height>>ee);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,ee,be,Ce,Oe,P.depth,0,fe,se,null):t.texImage2D(J,ee,be,Ce,Oe,0,fe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),De(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,J,ye.__webglTexture,0,We(P)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,J,ye.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(V,P,te){if(i.bindRenderbuffer(i.RENDERBUFFER,V),P.depthBuffer){let le=P.depthTexture,J=le&&le.isDepthTexture?le.type:null,ee=v(P.stencilBuffer,J),fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=We(P);De(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,ee,P.width,P.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,ee,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ee,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,V)}else{let le=P.textures;for(let J=0;J<le.length;J++){let ee=le[J],fe=r.convert(ee.format,ee.colorSpace),se=r.convert(ee.type),be=y(ee.internalFormat,fe,se,ee.colorSpace),Te=We(P);te&&De(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,be,P.width,P.height):De(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te,be,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,be,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(V,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let le=n.get(P.depthTexture);le.__renderTarget=P,(!le.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),D(P.depthTexture,0);let J=le.__webglTexture,ee=We(P);if(P.depthTexture.format===zr)De(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(P.depthTexture.format===eo)De(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function tt(V){let P=n.get(V),te=V.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==V.depthTexture){let le=V.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),le){let J=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,le.removeEventListener("dispose",J)};le.addEventListener("dispose",J),P.__depthDisposeCallback=J}P.__boundDepthTexture=le}if(V.depthTexture&&!P.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");let le=V.texture.mipmaps;le&&le.length>0?Se(P.__webglFramebuffer[0],V):Se(P.__webglFramebuffer,V)}else if(te){P.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[le]),P.__webglDepthbuffer[le]===void 0)P.__webglDepthbuffer[le]=i.createRenderbuffer(),Fe(P.__webglDepthbuffer[le],V,!1);else{let J=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=P.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}}else{let le=V.texture.mipmaps;if(le&&le.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),Fe(P.__webglDepthbuffer,V,!1);else{let J=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(V,P,te){let le=n.get(V);P!==void 0&&we(le.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&tt(V)}function K(V){let P=V.texture,te=n.get(V),le=n.get(P);V.addEventListener("dispose",R);let J=V.textures,ee=V.isWebGLCubeRenderTarget===!0,fe=J.length>1;if(fe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=P.version,o.memory.textures++),ee){te.__webglFramebuffer=[];for(let se=0;se<6;se++)if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer[se]=[];for(let be=0;be<P.mipmaps.length;be++)te.__webglFramebuffer[se][be]=i.createFramebuffer()}else te.__webglFramebuffer[se]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){te.__webglFramebuffer=[];for(let se=0;se<P.mipmaps.length;se++)te.__webglFramebuffer[se]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(fe)for(let se=0,be=J.length;se<be;se++){let Te=n.get(J[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&De(V)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let se=0;se<J.length;se++){let be=J[se];te.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[se]);let Te=r.convert(be.format,be.colorSpace),ye=r.convert(be.type),Ce=y(be.internalFormat,Te,ye,be.colorSpace,V.isXRRenderTarget===!0),Oe=We(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ce,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,te.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(te.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),B(i.TEXTURE_CUBE_MAP,P);for(let se=0;se<6;se++)if(P.mipmaps&&P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)we(te.__webglFramebuffer[se][be],V,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,be);else we(te.__webglFramebuffer[se],V,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);g(P)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let se=0,be=J.length;se<be;se++){let Te=J[se],ye=n.get(Te),Ce=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ce=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ce,ye.__webglTexture),B(Ce,Te),we(te.__webglFramebuffer,V,Te,i.COLOR_ATTACHMENT0+se,Ce,0),g(Te)&&p(Ce)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(se=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,le.__webglTexture),B(se,P),P.mipmaps&&P.mipmaps.length>0)for(let be=0;be<P.mipmaps.length;be++)we(te.__webglFramebuffer[be],V,P,i.COLOR_ATTACHMENT0,se,be);else we(te.__webglFramebuffer,V,P,i.COLOR_ATTACHMENT0,se,0);g(P)&&p(se),t.unbindTexture()}V.depthBuffer&&tt(V)}function Ie(V){let P=V.textures;for(let te=0,le=P.length;te<le;te++){let J=P[te];if(g(J)){let ee=E(V),fe=n.get(J).__webglTexture;t.bindTexture(ee,fe),p(ee),t.unbindTexture()}}}let Me=[],Ae=[];function Re(V){if(V.samples>0){if(De(V)===!1){let P=V.textures,te=V.width,le=V.height,J=i.COLOR_BUFFER_BIT,ee=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(V),se=P.length>1;if(se)for(let Te=0;Te<P.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let be=V.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Te=0;Te<P.length;Te++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Te]);let ye=n.get(P[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ye,0)}i.blitFramebuffer(0,0,te,le,0,0,te,le,J,i.NEAREST),c===!0&&(Me.length=0,Ae.length=0,Me.push(i.COLOR_ATTACHMENT0+Te),V.depthBuffer&&V.resolveDepthBuffer===!1&&(Me.push(ee),Ae.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ae)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<P.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Te]);let ye=n.get(P[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let P=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function We(V){return Math.min(s.maxSamples,V.samples)}function De(V){let P=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ie(V){let P=o.render.frame;u.get(V)!==P&&(u.set(V,P),V.update())}function Le(V,P){let te=V.colorSpace,le=V.format,J=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||te!==jt&&te!==es&&(wt.getTransfer(te)===Ot?(le!==On||J!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),P}function me(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=z,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=w,this.setTextureCube=M,this.rebindTextures=ct,this.setupRenderTarget=K,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=De}function yy(i,e){function t(n,s=es){let r,o=wt.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qu)return i.BYTE;if(n===Yu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===yi)return i.HALF_FLOAT;if(n===$u)return i.ALPHA;if(n===Ju)return i.RGB;if(n===On)return i.RGBA;if(n===zr)return i.DEPTH_COMPONENT;if(n===eo)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===Kl)return i.RED_INTEGER;if(n===ju)return i.RG;if(n===$l)return i.RG_INTEGER;if(n===Jl)return i.RGBA_INTEGER;if(n===ua||n===ha||n===fa||n===da)if(o===Ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jl||n===Ql||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ec)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nc||n===ic)return o===Ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc||n===_c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xc)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===Ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===vc||n===Mc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yc)return o===Ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bc||n===Sc||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,My=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ho(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:vy,fragmentShader:My,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new Mh,p={},E=t.getContextAttributes(),y=null,v=null,U=[],O=[],R=new Ge,L=null,_=new nn;_.viewport=new Pt;let S=new nn;S.viewport=new Pt;let T=[_,S],z=new Ll,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=U[Q];return de===void 0&&(de=new Wr,U[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=U[Q];return de===void 0&&(de=new Wr,U[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=U[Q];return de===void 0&&(de=new Wr,U[Q]=de),de.getHandSpace()};function D(Q){let de=O.indexOf(Q.inputSource);if(de===-1)return;let we=U[de];we!==void 0&&(we.update(Q.inputSource,Q.frame,l||o),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",w);for(let Q=0;Q<U.length;Q++){let de=O[Q];de!==null&&(O[Q]=null,U[Q].disconnect(de))}A=null,I=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),f=null,d=null,h=null,s=null,v=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",w),E.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Fe=null,Se=null;E.depth&&(Se=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=E.stencil?eo:zr,Fe=E.stencil?Qr:ws);let tt={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(tt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ei(d.textureWidth,d.textureHeight,{format:On,type:_i,depthTexture:new Go(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let we={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Ei(f.framebufferWidth,f.framebufferHeight,{format:On,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function w(Q){for(let de=0;de<Q.removed.length;de++){let we=Q.removed[de],Fe=O.indexOf(we);Fe>=0&&(O[Fe]=null,U[Fe].disconnect(we))}for(let de=0;de<Q.added.length;de++){let we=Q.added[de],Fe=O.indexOf(we);if(Fe===-1){for(let tt=0;tt<U.length;tt++)if(tt>=O.length){O.push(we),Fe=tt;break}else if(O[tt]===null){O[tt]=we,Fe=tt;break}if(Fe===-1)break}let Se=U[Fe];Se&&Se.connect(we)}}let M=new q,H=new q;function F(Q,de,we){M.setFromMatrixPosition(de.matrixWorld),H.setFromMatrixPosition(we.matrixWorld);let Fe=M.distanceTo(H),Se=de.projectionMatrix.elements,tt=we.projectionMatrix.elements,ct=Se[14]/(Se[10]-1),K=Se[14]/(Se[10]+1),Ie=(Se[9]+1)/Se[5],Me=(Se[9]-1)/Se[5],Ae=(Se[8]-1)/Se[0],Re=(tt[8]+1)/tt[0],We=ct*Ae,De=ct*Re,ie=Fe/(-Ae+Re),Le=ie*-Ae;if(de.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Le),Q.translateZ(ie),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Se[10]===-1)Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{let me=ct+ie,V=K+ie,P=We-Le,te=De+(Fe-Le),le=Ie*K/V*me,J=Me*K/V*me;Q.projectionMatrix.makePerspective(P,te,le,J,me,V),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function C(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,we=Q.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(we=g.depthFar)),z.near=S.near=_.near=de,z.far=S.far=_.far=we,(A!==z.near||I!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),A=z.near,I=z.far),z.layers.mask=Q.layers.mask|6,_.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Fe=Q.parent,Se=z.cameras;C(z,Fe);for(let tt=0;tt<Se.length;tt++)C(Se[tt],Fe);Se.length===2?F(z,_,S):z.projectionMatrix.copy(_.projectionMatrix),B(Q,z,Fe)};function B(Q,de,we){we===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Zs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(Q){return p[Q]};let W=null;function $(Q,de){if(u=de.getViewerPose(l||o),m=de,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Fe=!1;we.length!==z.cameras.length&&(z.cameras.length=0,Fe=!0);for(let K=0;K<we.length;K++){let Ie=we[K],Me=null;if(f!==null)Me=f.getViewport(Ie);else{let Re=h.getViewSubImage(d,Ie);Me=Re.viewport,K===0&&(e.setRenderTargetTextures(v,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(v))}let Ae=T[K];Ae===void 0&&(Ae=new nn,Ae.layers.enable(K),Ae.viewport=new Pt,T[K]=Ae),Ae.matrix.fromArray(Ie.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Ie.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Me.x,Me.y,Me.width,Me.height),K===0&&(z.matrix.copy(Ae.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Fe===!0&&z.cameras.push(Ae)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let K=h.getDepthInformation(we[0]);K&&K.isValid&&K.texture&&g.init(K,s.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let K=0;K<we.length;K++){let Ie=we[K].camera;if(Ie){let Me=p[Ie];Me||(Me=new Ho,p[Ie]=Me);let Ae=h.getCameraImage(Ie);Me.sourceTexture=Ae}}}}for(let we=0;we<U.length;we++){let Fe=O[we],Se=U[we];Fe!==null&&Se!==void 0&&Se.update(Fe,de,l||o)}W&&W(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let he=new Sp;he.setAnimationLoop($),this.setAnimationLoop=function(Q){W=Q},this.dispose=function(){}}},hr=new Zn,by=new ht;function Sy(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,sh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,E,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),y=E.envMap,v=E.envMapRotation;y&&(g.envMap.value=y,hr.copy(v),hr.x*=-1,hr.y*=-1,hr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),g.envMapRotation.value.setFromMatrix4(by.makeRotationFromEuler(hr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ty(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,y){let v=y.program;n.uniformBlockBinding(E,v)}function l(E,y){let v=s[E.id];v===void 0&&(m(E),v=u(E),s[E.id]=v,E.addEventListener("dispose",g));let U=y.program;n.updateUBOMapping(E,U);let O=e.render.frame;r[E.id]!==O&&(d(E),r[E.id]=O)}function u(E){let y=h();E.__bindingPointIndex=y;let v=i.createBuffer(),U=E.__size,O=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,O),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let y=s[E.id],v=E.uniforms,U=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let O=0,R=v.length;O<R;O++){let L=Array.isArray(v[O])?v[O]:[v[O]];for(let _=0,S=L.length;_<S;_++){let T=L[_];if(f(T,O,_,U)===!0){let z=T.__offset,A=Array.isArray(T.value)?T.value:[T.value],I=0;for(let D=0;D<A.length;D++){let N=A[D],w=x(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,z+I,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,I),I+=w.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(E,y,v,U){let O=E.value,R=y+"_"+v;if(U[R]===void 0)return typeof O=="number"||typeof O=="boolean"?U[R]=O:U[R]=O.clone(),!0;{let L=U[R];if(typeof O=="number"||typeof O=="boolean"){if(L!==O)return U[R]=O,!0}else if(L.equals(O)===!1)return L.copy(O),!0}return!1}function m(E){let y=E.uniforms,v=0,U=16;for(let R=0,L=y.length;R<L;R++){let _=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,T=_.length;S<T;S++){let z=_[S],A=Array.isArray(z.value)?z.value:[z.value];for(let I=0,D=A.length;I<D;I++){let N=A[I],w=x(N),M=v%U,H=M%w.boundary,F=M+H;v+=H,F!==0&&U-F<w.storage&&(v+=U-F),z.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=w.storage}}}let O=v%U;return O>0&&(v+=U-O),E.__size=v,E.__cache={},this}function x(E){let y={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(y.boundary=4,y.storage=4):E.isVector2?(y.boundary=8,y.storage=8):E.isVector3||E.isColor?(y.boundary=16,y.storage=12):E.isVector4?(y.boundary=16,y.storage=16):E.isMatrix3?(y.boundary=48,y.storage=48):E.isMatrix4?(y.boundary=64,y.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),y}function g(E){let y=E.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Cc=class{constructor(e={}){let{canvas:t=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,U=!1;this._outputColorSpace=It;let O=0,R=0,L=null,_=-1,S=null,T=new Pt,z=new Pt,A=null,I=new He(0),D=0,N=t.width,w=t.height,M=1,H=null,F=null,C=new Pt(0,0,N,w),B=new Pt(0,0,N,w),W=!1,$=new Ms,he=!1,Q=!1,de=new ht,we=new q,Fe=new Pt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function ct(){return L===null?M:1}let K=n;function Ie(k,ce){return t.getContext(k,ce)}try{let k={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),K===null){let ce="webgl2";if(K=Ie(ce,k),K===null)throw Ie(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let Me,Ae,Re,We,De,ie,Le,me,V,P,te,le,J,ee,fe,se,be,Te,ye,Ce,Oe,Je,Ve,at;function ne(){Me=new G_(K),Me.init(),Je=new yy(K,Me),Ae=new N_(K,Me,e,Je),Re=new xy(K,Me),Ae.reversedDepthBuffer&&d&&Re.buffers.depth.setReversed(!0),We=new X_(K),De=new sy,ie=new _y(K,Me,Re,De,Ae,Je,We),Le=new O_(v),me=new V_(v),V=new J0(K),Ve=new D_(K,V),P=new H_(K,V,We,Ve),te=new Y_(K,P,V,We),ye=new q_(K,Ae,ie),se=new F_(De),le=new iy(v,Le,me,Me,Ae,Ve,se),J=new Sy(v,De),ee=new oy,fe=new fy(Me),Te=new L_(v,Le,me,Re,te,f,c),be=new my(v,te,Ae),at=new Ty(K,We,Ae,Re),Ce=new U_(K,Me,We),Oe=new W_(K,Me,We),We.programs=le.programs,v.capabilities=Ae,v.extensions=Me,v.properties=De,v.renderLists=ee,v.shadowMap=be,v.state=Re,v.info=We}ne();let Ne=new bh(v,K);this.xr=Ne,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let k=Me.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=Me.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(k){k!==void 0&&(M=k,this.setSize(N,w,!1))},this.getSize=function(k){return k.set(N,w)},this.setSize=function(k,ce,xe=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=k,w=ce,t.width=Math.floor(k*M),t.height=Math.floor(ce*M),xe===!0&&(t.style.width=k+"px",t.style.height=ce+"px"),this.setViewport(0,0,k,ce)},this.getDrawingBufferSize=function(k){return k.set(N*M,w*M).floor()},this.setDrawingBufferSize=function(k,ce,xe){N=k,w=ce,M=xe,t.width=Math.floor(k*xe),t.height=Math.floor(ce*xe),this.setViewport(0,0,k,ce)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(C)},this.setViewport=function(k,ce,xe,_e){k.isVector4?C.set(k.x,k.y,k.z,k.w):C.set(k,ce,xe,_e),Re.viewport(T.copy(C).multiplyScalar(M).round())},this.getScissor=function(k){return k.copy(B)},this.setScissor=function(k,ce,xe,_e){k.isVector4?B.set(k.x,k.y,k.z,k.w):B.set(k,ce,xe,_e),Re.scissor(z.copy(B).multiplyScalar(M).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(k){Re.setScissorTest(W=k)},this.setOpaqueSort=function(k){H=k},this.setTransparentSort=function(k){F=k},this.getClearColor=function(k){return k.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(k=!0,ce=!0,xe=!0){let _e=0;if(k){let ue=!1;if(L!==null){let Be=L.texture.format;ue=Be===Jl||Be===$l||Be===Kl}if(ue){let Be=L.texture.type,$e=Be===_i||Be===ws||Be===jr||Be===Qr||Be===ql||Be===Yl,Qe=Te.getClearColor(),qe=Te.getClearAlpha(),ke=Qe.r,st=Qe.g,je=Qe.b;$e?(m[0]=ke,m[1]=st,m[2]=je,m[3]=qe,K.clearBufferuiv(K.COLOR,0,m)):(x[0]=ke,x[1]=st,x[2]=je,x[3]=qe,K.clearBufferiv(K.COLOR,0,x))}else _e|=K.COLOR_BUFFER_BIT}ce&&(_e|=K.DEPTH_BUFFER_BIT),xe&&(_e|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Te.dispose(),ee.dispose(),fe.dispose(),De.dispose(),Le.dispose(),me.dispose(),te.dispose(),Ve.dispose(),at.dispose(),le.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",xn),Ne.removeEventListener("sessionend",yr),sn.stop()};function Ee(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let k=We.autoReset,ce=be.enabled,xe=be.autoUpdate,_e=be.needsUpdate,ue=be.type;ne(),We.autoReset=k,be.enabled=ce,be.autoUpdate=xe,be.needsUpdate=_e,be.type=ue}function Ue(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Pe(k){let ce=k.target;ce.removeEventListener("dispose",Pe),et(ce)}function et(k){Ze(k),De.remove(k)}function Ze(k){let ce=De.get(k).programs;ce!==void 0&&(ce.forEach(function(xe){le.releaseProgram(xe)}),k.isShaderMaterial&&le.releaseShaderCache(k))}this.renderBufferDirect=function(k,ce,xe,_e,ue,Be){ce===null&&(ce=Se);let $e=ue.isMesh&&ue.matrixWorld.determinant()<0,Qe=rs(k,ce,xe,_e,ue);Re.setMaterial(_e,$e);let qe=xe.index,ke=1;if(_e.wireframe===!0){if(qe=P.getWireframeAttribute(xe),qe===void 0)return;ke=2}let st=xe.drawRange,je=xe.attributes.position,xt=st.start*ke,Dt=(st.start+st.count)*ke;Be!==null&&(xt=Math.max(xt,Be.start*ke),Dt=Math.min(Dt,(Be.start+Be.count)*ke)),qe!==null?(xt=Math.max(xt,0),Dt=Math.min(Dt,qe.count)):je!=null&&(xt=Math.max(xt,0),Dt=Math.min(Dt,je.count));let lt=Dt-xt;if(lt<0||lt===1/0)return;Ve.setup(ue,_e,Qe,xe,qe);let At,Ct=Ce;if(qe!==null&&(At=V.get(qe),Ct=Oe,Ct.setIndex(At)),ue.isMesh)_e.wireframe===!0?(Re.setLineWidth(_e.wireframeLinewidth*ct()),Ct.setMode(K.LINES)):Ct.setMode(K.TRIANGLES);else if(ue.isLine){let ot=_e.linewidth;ot===void 0&&(ot=1),Re.setLineWidth(ot*ct()),ue.isLineSegments?Ct.setMode(K.LINES):ue.isLineLoop?Ct.setMode(K.LINE_LOOP):Ct.setMode(K.LINE_STRIP)}else ue.isPoints?Ct.setMode(K.POINTS):ue.isSprite&&Ct.setMode(K.TRIANGLES);if(ue.isBatchedMesh)if(ue._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount,ue._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let ot=ue._multiDrawStarts,Lt=ue._multiDrawCounts,Rt=ue._multiDrawCount,un=qe?V.get(qe).bytesPerElement:1,_n=De.get(_e).currentProgram.getUniforms();for(let rn=0;rn<Rt;rn++)_n.setValue(K,"_gl_DrawID",rn),Ct.render(ot[rn]/un,Lt[rn])}else if(ue.isInstancedMesh)Ct.renderInstances(xt,lt,ue.count);else if(xe.isInstancedBufferGeometry){let ot=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,Lt=Math.min(xe.instanceCount,ot);Ct.renderInstances(xt,lt,Lt)}else Ct.render(xt,lt)};function mt(k,ce,xe){k.transparent===!0&&k.side===Et&&k.forceSinglePass===!1?(k.side=bn,k.needsUpdate=!0,ss(k,ce,xe),k.side=fi,k.needsUpdate=!0,ss(k,ce,xe),k.side=Et):ss(k,ce,xe)}this.compile=function(k,ce,xe=null){xe===null&&(xe=k),p=fe.get(xe),p.init(ce),y.push(p),xe.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ce.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),k!==xe&&k.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ce.layers)&&(p.pushLight(ue),ue.castShadow&&p.pushShadow(ue))}),p.setupLights();let _e=new Set;return k.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Be=ue.material;if(Be)if(Array.isArray(Be))for(let $e=0;$e<Be.length;$e++){let Qe=Be[$e];mt(Qe,xe,ue),_e.add(Qe)}else mt(Be,xe,ue),_e.add(Be)}),p=y.pop(),_e},this.compileAsync=function(k,ce,xe=null){let _e=this.compile(k,ce,xe);return new Promise(ue=>{function Be(){if(_e.forEach(function($e){De.get($e).currentProgram.isReady()&&_e.delete($e)}),_e.size===0){ue(k);return}setTimeout(Be,10)}Me.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let Mt=null;function gn(k){Mt&&Mt(k)}function xn(){sn.stop()}function yr(){sn.start()}let sn=new Sp;sn.setAnimationLoop(gn),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(k){Mt=k,Ne.setAnimationLoop(k),k===null?sn.stop():sn.start()},Ne.addEventListener("sessionstart",xn),Ne.addEventListener("sessionend",yr),this.render=function(k,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(ce),ce=Ne.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,ce,L),p=fe.get(k,y.length),p.init(ce),y.push(p),de.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),$.setFromProjectionMatrix(de,hi,ce.reversedDepth),Q=this.localClippingEnabled,he=se.init(this.clippingPlanes,Q),g=ee.get(k,E.length),g.init(),E.push(g),Ne.enabled===!0&&Ne.isPresenting===!0){let Be=v.xr.getDepthSensingMesh();Be!==null&&vi(Be,ce,-1/0,v.sortObjects)}vi(k,ce,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,F),tt=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,tt&&Te.addToRenderList(g,k),this.info.render.frame++,he===!0&&se.beginShadows();let xe=p.state.shadowsArray;be.render(xe,k,ce),he===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=g.opaque,ue=g.transmissive;if(p.setupLights(),ce.isArrayCamera){let Be=ce.cameras;if(ue.length>0)for(let $e=0,Qe=Be.length;$e<Qe;$e++){let qe=Be[$e];Ds(_e,ue,k,qe)}tt&&Te.render(k);for(let $e=0,Qe=Be.length;$e<Qe;$e++){let qe=Be[$e];Ls(g,k,qe,qe.viewport)}}else ue.length>0&&Ds(_e,ue,k,ce),tt&&Te.render(k),Ls(g,k,ce);L!==null&&R===0&&(ie.updateMultisampleRenderTarget(L),ie.updateRenderTargetMipmap(L)),k.isScene===!0&&k.onAfterRender(v,k,ce),Ve.resetDefaultState(),_=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],he===!0&&se.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function vi(k,ce,xe,_e){if(k.visible===!1)return;if(k.layers.test(ce.layers)){if(k.isGroup)xe=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(ce);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||$.intersectsSprite(k)){_e&&Fe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(de);let $e=te.update(k),Qe=k.material;Qe.visible&&g.push(k,$e,Qe,xe,Fe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||$.intersectsObject(k))){let $e=te.update(k),Qe=k.material;if(_e&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),Fe.copy(k.boundingSphere.center)):($e.boundingSphere===null&&$e.computeBoundingSphere(),Fe.copy($e.boundingSphere.center)),Fe.applyMatrix4(k.matrixWorld).applyMatrix4(de)),Array.isArray(Qe)){let qe=$e.groups;for(let ke=0,st=qe.length;ke<st;ke++){let je=qe[ke],xt=Qe[je.materialIndex];xt&&xt.visible&&g.push(k,$e,xt,xe,Fe.z,je)}}else Qe.visible&&g.push(k,$e,Qe,xe,Fe.z,null)}}let Be=k.children;for(let $e=0,Qe=Be.length;$e<Qe;$e++)vi(Be[$e],ce,xe,_e)}function Ls(k,ce,xe,_e){let ue=k.opaque,Be=k.transmissive,$e=k.transparent;p.setupLightsView(xe),he===!0&&se.setGlobalState(v.clippingPlanes,xe),_e&&Re.viewport(T.copy(_e)),ue.length>0&&Sn(ue,ce,xe),Be.length>0&&Sn(Be,ce,xe),$e.length>0&&Sn($e,ce,xe),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function Ds(k,ce,xe,_e){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[_e.id]===void 0&&(p.state.transmissionRenderTarget[_e.id]=new Ei(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?yi:_i,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace}));let Be=p.state.transmissionRenderTarget[_e.id],$e=_e.viewport||T;Be.setSize($e.z*v.transmissionResolutionScale,$e.w*v.transmissionResolutionScale);let Qe=v.getRenderTarget(),qe=v.getActiveCubeFace(),ke=v.getActiveMipmapLevel();v.setRenderTarget(Be),v.getClearColor(I),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Te.render(xe);let st=v.toneMapping;v.toneMapping=Qi;let je=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),p.setupLightsView(_e),he===!0&&se.setGlobalState(v.clippingPlanes,_e),Sn(k,xe,_e),ie.updateMultisampleRenderTarget(Be),ie.updateRenderTargetMipmap(Be),Me.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Dt=0,lt=ce.length;Dt<lt;Dt++){let At=ce[Dt],Ct=At.object,ot=At.geometry,Lt=At.material,Rt=At.group;if(Lt.side===Et&&Ct.layers.test(_e.layers)){let un=Lt.side;Lt.side=bn,Lt.needsUpdate=!0,Bn(Ct,xe,_e,ot,Lt,Rt),Lt.side=un,Lt.needsUpdate=!0,xt=!0}}xt===!0&&(ie.updateMultisampleRenderTarget(Be),ie.updateRenderTargetMipmap(Be))}v.setRenderTarget(Qe,qe,ke),v.setClearColor(I,D),je!==void 0&&(_e.viewport=je),v.toneMapping=st}function Sn(k,ce,xe){let _e=ce.isScene===!0?ce.overrideMaterial:null;for(let ue=0,Be=k.length;ue<Be;ue++){let $e=k[ue],Qe=$e.object,qe=$e.geometry,ke=$e.group,st=$e.material;st.allowOverride===!0&&_e!==null&&(st=_e),Qe.layers.test(xe.layers)&&Bn(Qe,ce,xe,qe,st,ke)}}function Bn(k,ce,xe,_e,ue,Be){k.onBeforeRender(v,ce,xe,_e,ue,Be),k.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ue.onBeforeRender(v,ce,xe,_e,k,Be),ue.transparent===!0&&ue.side===Et&&ue.forceSinglePass===!1?(ue.side=bn,ue.needsUpdate=!0,v.renderBufferDirect(xe,ce,_e,ue,k,Be),ue.side=fi,ue.needsUpdate=!0,v.renderBufferDirect(xe,ce,_e,ue,k,Be),ue.side=Et):v.renderBufferDirect(xe,ce,_e,ue,k,Be),k.onAfterRender(v,ce,xe,_e,ue,Be)}function ss(k,ce,xe){ce.isScene!==!0&&(ce=Se);let _e=De.get(k),ue=p.state.lights,Be=p.state.shadowsArray,$e=ue.state.version,Qe=le.getParameters(k,ue.state,Be,ce,xe),qe=le.getProgramCacheKey(Qe),ke=_e.programs;_e.environment=k.isMeshStandardMaterial?ce.environment:null,_e.fog=ce.fog,_e.envMap=(k.isMeshStandardMaterial?me:Le).get(k.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&k.envMap===null?ce.environmentRotation:k.envMapRotation,ke===void 0&&(k.addEventListener("dispose",Pe),ke=new Map,_e.programs=ke);let st=ke.get(qe);if(st!==void 0){if(_e.currentProgram===st&&_e.lightsStateVersion===$e)return cn(k,Qe),st}else Qe.uniforms=le.getUniforms(k),k.onBeforeCompile(Qe,v),st=le.acquireProgram(Qe,qe),ke.set(qe,st),_e.uniforms=Qe.uniforms;let je=_e.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(je.clippingPlanes=se.uniform),cn(k,Qe),_e.needsLights=Us(k),_e.lightsStateVersion=$e,_e.needsLights&&(je.ambientLightColor.value=ue.state.ambient,je.lightProbe.value=ue.state.probe,je.directionalLights.value=ue.state.directional,je.directionalLightShadows.value=ue.state.directionalShadow,je.spotLights.value=ue.state.spot,je.spotLightShadows.value=ue.state.spotShadow,je.rectAreaLights.value=ue.state.rectArea,je.ltc_1.value=ue.state.rectAreaLTC1,je.ltc_2.value=ue.state.rectAreaLTC2,je.pointLights.value=ue.state.point,je.pointLightShadows.value=ue.state.pointShadow,je.hemisphereLights.value=ue.state.hemi,je.directionalShadowMap.value=ue.state.directionalShadowMap,je.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,je.spotShadowMap.value=ue.state.spotShadowMap,je.spotLightMatrix.value=ue.state.spotLightMatrix,je.spotLightMap.value=ue.state.spotLightMap,je.pointShadowMap.value=ue.state.pointShadowMap,je.pointShadowMatrix.value=ue.state.pointShadowMatrix),_e.currentProgram=st,_e.uniformsList=null,st}function oi(k){if(k.uniformsList===null){let ce=k.currentProgram.getUniforms();k.uniformsList=so.seqWithValue(ce.seq,k.uniforms)}return k.uniformsList}function cn(k,ce){let xe=De.get(k);xe.outputColorSpace=ce.outputColorSpace,xe.batching=ce.batching,xe.batchingColor=ce.batchingColor,xe.instancing=ce.instancing,xe.instancingColor=ce.instancingColor,xe.instancingMorph=ce.instancingMorph,xe.skinning=ce.skinning,xe.morphTargets=ce.morphTargets,xe.morphNormals=ce.morphNormals,xe.morphColors=ce.morphColors,xe.morphTargetsCount=ce.morphTargetsCount,xe.numClippingPlanes=ce.numClippingPlanes,xe.numIntersection=ce.numClipIntersection,xe.vertexAlphas=ce.vertexAlphas,xe.vertexTangents=ce.vertexTangents,xe.toneMapping=ce.toneMapping}function rs(k,ce,xe,_e,ue){ce.isScene!==!0&&(ce=Se),ie.resetTextureUnits();let Be=ce.fog,$e=_e.isMeshStandardMaterial?ce.environment:null,Qe=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:jt,qe=(_e.isMeshStandardMaterial?me:Le).get(_e.envMap||$e),ke=_e.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,st=!!xe.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),je=!!xe.morphAttributes.position,xt=!!xe.morphAttributes.normal,Dt=!!xe.morphAttributes.color,lt=Qi;_e.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(lt=v.toneMapping);let At=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Ct=At!==void 0?At.length:0,ot=De.get(_e),Lt=p.state.lights;if(he===!0&&(Q===!0||k!==S)){let on=k===S&&_e.id===_;se.setState(_e,k,on)}let Rt=!1;_e.version===ot.__version?(ot.needsLights&&ot.lightsStateVersion!==Lt.state.version||ot.outputColorSpace!==Qe||ue.isBatchedMesh&&ot.batching===!1||!ue.isBatchedMesh&&ot.batching===!0||ue.isBatchedMesh&&ot.batchingColor===!0&&ue.colorTexture===null||ue.isBatchedMesh&&ot.batchingColor===!1&&ue.colorTexture!==null||ue.isInstancedMesh&&ot.instancing===!1||!ue.isInstancedMesh&&ot.instancing===!0||ue.isSkinnedMesh&&ot.skinning===!1||!ue.isSkinnedMesh&&ot.skinning===!0||ue.isInstancedMesh&&ot.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&ot.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&ot.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&ot.instancingMorph===!1&&ue.morphTexture!==null||ot.envMap!==qe||_e.fog===!0&&ot.fog!==Be||ot.numClippingPlanes!==void 0&&(ot.numClippingPlanes!==se.numPlanes||ot.numIntersection!==se.numIntersection)||ot.vertexAlphas!==ke||ot.vertexTangents!==st||ot.morphTargets!==je||ot.morphNormals!==xt||ot.morphColors!==Dt||ot.toneMapping!==lt||ot.morphTargetsCount!==Ct)&&(Rt=!0):(Rt=!0,ot.__version=_e.version);let un=ot.currentProgram;Rt===!0&&(un=ss(_e,ce,ue));let _n=!1,rn=!1,os=!1,Nt=un.getUniforms(),hn=ot.uniforms;if(Re.useProgram(un.program)&&(_n=!0,rn=!0,os=!0),_e.id!==_&&(_=_e.id,rn=!0),_n||S!==k){Re.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Nt.setValue(K,"projectionMatrix",k.projectionMatrix),Nt.setValue(K,"viewMatrix",k.matrixWorldInverse);let rt=Nt.map.cameraPosition;rt!==void 0&&rt.setValue(K,we.setFromMatrixPosition(k.matrixWorld)),Ae.logarithmicDepthBuffer&&Nt.setValue(K,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Nt.setValue(K,"isOrthographic",k.isOrthographicCamera===!0),S!==k&&(S=k,rn=!0,os=!0)}if(ue.isSkinnedMesh){Nt.setOptional(K,ue,"bindMatrix"),Nt.setOptional(K,ue,"bindMatrixInverse");let on=ue.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Nt.setValue(K,"boneTexture",on.boneTexture,ie))}ue.isBatchedMesh&&(Nt.setOptional(K,ue,"batchingTexture"),Nt.setValue(K,"batchingTexture",ue._matricesTexture,ie),Nt.setOptional(K,ue,"batchingIdTexture"),Nt.setValue(K,"batchingIdTexture",ue._indirectTexture,ie),Nt.setOptional(K,ue,"batchingColorTexture"),ue._colorsTexture!==null&&Nt.setValue(K,"batchingColorTexture",ue._colorsTexture,ie));let fn=xe.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ye.update(ue,xe,un),(rn||ot.receiveShadow!==ue.receiveShadow)&&(ot.receiveShadow=ue.receiveShadow,Nt.setValue(K,"receiveShadow",ue.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(hn.envMap.value=qe,hn.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&ce.environment!==null&&(hn.envMapIntensity.value=ce.environmentIntensity),rn&&(Nt.setValue(K,"toneMappingExposure",v.toneMappingExposure),ot.needsLights&&uo(hn,os),Be&&_e.fog===!0&&J.refreshFogUniforms(hn,Be),J.refreshMaterialUniforms(hn,_e,M,w,p.state.transmissionRenderTarget[k.id]),so.upload(K,oi(ot),hn,ie)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(so.upload(K,oi(ot),hn,ie),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Nt.setValue(K,"center",ue.center),Nt.setValue(K,"modelViewMatrix",ue.modelViewMatrix),Nt.setValue(K,"normalMatrix",ue.normalMatrix),Nt.setValue(K,"modelMatrix",ue.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let on=_e.uniformsGroups;for(let rt=0,as=on.length;rt<as;rt++){let jn=on[rt];at.update(jn,un),at.bind(jn,un)}}return un}function uo(k,ce){k.ambientLightColor.needsUpdate=ce,k.lightProbe.needsUpdate=ce,k.directionalLights.needsUpdate=ce,k.directionalLightShadows.needsUpdate=ce,k.pointLights.needsUpdate=ce,k.pointLightShadows.needsUpdate=ce,k.spotLights.needsUpdate=ce,k.spotLightShadows.needsUpdate=ce,k.rectAreaLights.needsUpdate=ce,k.hemisphereLights.needsUpdate=ce}function Us(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(k,ce,xe){let _e=De.get(k);_e.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),De.get(k.texture).__webglTexture=ce,De.get(k.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:xe,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,ce){let xe=De.get(k);xe.__webglFramebuffer=ce,xe.__useDefaultFramebuffer=ce===void 0};let Aa=K.createFramebuffer();this.setRenderTarget=function(k,ce=0,xe=0){L=k,O=ce,R=xe;let _e=!0,ue=null,Be=!1,$e=!1;if(k){let qe=De.get(k);if(qe.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(K.FRAMEBUFFER,null),_e=!1;else if(qe.__webglFramebuffer===void 0)ie.setupRenderTarget(k);else if(qe.__hasExternalTextures)ie.rebindTextures(k,De.get(k.texture).__webglTexture,De.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let je=k.depthTexture;if(qe.__boundDepthTexture!==je){if(je!==null&&De.has(je)&&(k.width!==je.image.width||k.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(k)}}let ke=k.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&($e=!0);let st=De.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(st[ce])?ue=st[ce][xe]:ue=st[ce],Be=!0):k.samples>0&&ie.useMultisampledRTT(k)===!1?ue=De.get(k).__webglMultisampledFramebuffer:Array.isArray(st)?ue=st[xe]:ue=st,T.copy(k.viewport),z.copy(k.scissor),A=k.scissorTest}else T.copy(C).multiplyScalar(M).floor(),z.copy(B).multiplyScalar(M).floor(),A=W;if(xe!==0&&(ue=Aa),Re.bindFramebuffer(K.FRAMEBUFFER,ue)&&_e&&Re.drawBuffers(k,ue),Re.viewport(T),Re.scissor(z),Re.setScissorTest(A),Be){let qe=De.get(k.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+ce,qe.__webglTexture,xe)}else if($e){let qe=ce;for(let ke=0;ke<k.textures.length;ke++){let st=De.get(k.textures[ke]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+ke,st.__webglTexture,xe,qe)}}else if(k!==null&&xe!==0){let qe=De.get(k.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,qe.__webglTexture,xe)}_=-1},this.readRenderTargetPixels=function(k,ce,xe,_e,ue,Be,$e,Qe=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=De.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e]),qe){Re.bindFramebuffer(K.FRAMEBUFFER,qe);try{let ke=k.textures[Qe],st=ke.format,je=ke.type;if(!Ae.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ae.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=k.width-_e&&xe>=0&&xe<=k.height-ue&&(k.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Qe),K.readPixels(ce,xe,_e,ue,Je.convert(st),Je.convert(je),Be))}finally{let ke=L!==null?De.get(L).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(k,ce,xe,_e,ue,Be,$e,Qe=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=De.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e]),qe)if(ce>=0&&ce<=k.width-_e&&xe>=0&&xe<=k.height-ue){Re.bindFramebuffer(K.FRAMEBUFFER,qe);let ke=k.textures[Qe],st=ke.format,je=ke.type;if(!Ae.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ae.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,xt),K.bufferData(K.PIXEL_PACK_BUFFER,Be.byteLength,K.STREAM_READ),k.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Qe),K.readPixels(ce,xe,_e,ue,Je.convert(st),Je.convert(je),0);let Dt=L!==null?De.get(L).__webglFramebuffer:null;Re.bindFramebuffer(K.FRAMEBUFFER,Dt);let lt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Xd(K,lt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,xt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Be),K.deleteBuffer(xt),K.deleteSync(lt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,ce=null,xe=0){let _e=Math.pow(2,-xe),ue=Math.floor(k.image.width*_e),Be=Math.floor(k.image.height*_e),$e=ce!==null?ce.x:0,Qe=ce!==null?ce.y:0;ie.setTexture2D(k,0),K.copyTexSubImage2D(K.TEXTURE_2D,xe,0,0,$e,Qe,ue,Be),Re.unbindTexture()};let Ra=K.createFramebuffer(),ho=K.createFramebuffer();this.copyTextureToTexture=function(k,ce,xe=null,_e=null,ue=0,Be=null){Be===null&&(ue!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=ue,ue=0):Be=0);let $e,Qe,qe,ke,st,je,xt,Dt,lt,At=k.isCompressedTexture?k.mipmaps[Be]:k.image;if(xe!==null)$e=xe.max.x-xe.min.x,Qe=xe.max.y-xe.min.y,qe=xe.isBox3?xe.max.z-xe.min.z:1,ke=xe.min.x,st=xe.min.y,je=xe.isBox3?xe.min.z:0;else{let fn=Math.pow(2,-ue);$e=Math.floor(At.width*fn),Qe=Math.floor(At.height*fn),k.isDataArrayTexture?qe=At.depth:k.isData3DTexture?qe=Math.floor(At.depth*fn):qe=1,ke=0,st=0,je=0}_e!==null?(xt=_e.x,Dt=_e.y,lt=_e.z):(xt=0,Dt=0,lt=0);let Ct=Je.convert(ce.format),ot=Je.convert(ce.type),Lt;ce.isData3DTexture?(ie.setTexture3D(ce,0),Lt=K.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(ie.setTexture2DArray(ce,0),Lt=K.TEXTURE_2D_ARRAY):(ie.setTexture2D(ce,0),Lt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ce.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ce.unpackAlignment);let Rt=K.getParameter(K.UNPACK_ROW_LENGTH),un=K.getParameter(K.UNPACK_IMAGE_HEIGHT),_n=K.getParameter(K.UNPACK_SKIP_PIXELS),rn=K.getParameter(K.UNPACK_SKIP_ROWS),os=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,At.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,At.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ke),K.pixelStorei(K.UNPACK_SKIP_ROWS,st),K.pixelStorei(K.UNPACK_SKIP_IMAGES,je);let Nt=k.isDataArrayTexture||k.isData3DTexture,hn=ce.isDataArrayTexture||ce.isData3DTexture;if(k.isDepthTexture){let fn=De.get(k),on=De.get(ce),rt=De.get(fn.__renderTarget),as=De.get(on.__renderTarget);Re.bindFramebuffer(K.READ_FRAMEBUFFER,rt.__webglFramebuffer),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,as.__webglFramebuffer);for(let jn=0;jn<qe;jn++)Nt&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,De.get(k).__webglTexture,ue,je+jn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,De.get(ce).__webglTexture,Be,lt+jn)),K.blitFramebuffer(ke,st,$e,Qe,xt,Dt,$e,Qe,K.DEPTH_BUFFER_BIT,K.NEAREST);Re.bindFramebuffer(K.READ_FRAMEBUFFER,null),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ue!==0||k.isRenderTargetTexture||De.has(k)){let fn=De.get(k),on=De.get(ce);Re.bindFramebuffer(K.READ_FRAMEBUFFER,Ra),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,ho);for(let rt=0;rt<qe;rt++)Nt?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,fn.__webglTexture,ue,je+rt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,fn.__webglTexture,ue),hn?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,on.__webglTexture,Be,lt+rt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,on.__webglTexture,Be),ue!==0?K.blitFramebuffer(ke,st,$e,Qe,xt,Dt,$e,Qe,K.COLOR_BUFFER_BIT,K.NEAREST):hn?K.copyTexSubImage3D(Lt,Be,xt,Dt,lt+rt,ke,st,$e,Qe):K.copyTexSubImage2D(Lt,Be,xt,Dt,ke,st,$e,Qe);Re.bindFramebuffer(K.READ_FRAMEBUFFER,null),Re.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else hn?k.isDataTexture||k.isData3DTexture?K.texSubImage3D(Lt,Be,xt,Dt,lt,$e,Qe,qe,Ct,ot,At.data):ce.isCompressedArrayTexture?K.compressedTexSubImage3D(Lt,Be,xt,Dt,lt,$e,Qe,qe,Ct,At.data):K.texSubImage3D(Lt,Be,xt,Dt,lt,$e,Qe,qe,Ct,ot,At):k.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Be,xt,Dt,$e,Qe,Ct,ot,At.data):k.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Be,xt,Dt,At.width,At.height,Ct,At.data):K.texSubImage2D(K.TEXTURE_2D,Be,xt,Dt,$e,Qe,Ct,ot,At);K.pixelStorei(K.UNPACK_ROW_LENGTH,Rt),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,un),K.pixelStorei(K.UNPACK_SKIP_PIXELS,_n),K.pixelStorei(K.UNPACK_SKIP_ROWS,rn),K.pixelStorei(K.UNPACK_SKIP_IMAGES,os),Be===0&&ce.generateMipmaps&&K.generateMipmap(Lt),Re.unbindTexture()},this.initRenderTarget=function(k){De.get(k).__webglFramebuffer===void 0&&ie.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ie.setTextureCube(k,0):k.isData3DTexture?ie.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ie.setTexture2DArray(k,0):ie.setTexture2D(k,0),Re.unbindTexture()},this.resetState=function(){O=0,R=0,L=null,Re.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Vt={asphalt:0,shoulder:1,verge:2,medianGrass:3,medianHard:4,terrain:5,ramp:6,pad:7,deck:8},ao={0:5001301,1:5922145,2:9406328,3:6126140,4:9079430,5:7047749,6:5001301,7:5461851,8:8224121};function Pc(){let i=[],e=[],t=[],n=[],s=[],r=new He;return{pos:i,grid(o,a){let c=i.length/3,l=o[0].length;r.setHex(a);for(let u of o)for(let h of u)i.push(h.x,h.y,h.z),e.push(r.r,r.g,r.b),t.push(h.u,h.s),n.push(h.zone??0,h.inner??0,h.edge??0);for(let u=0;u+1<o.length;u++)for(let h=0;h+1<l;h++){let d=c+u*l+h,f=d+l;s.push(d,d+1,f,d+1,f+1,f)}},box(o,a,c,l,u,h,d,f=0){let m=new Gn(l,u,h).rotateY(f).translate(o,a,c),x=m.attributes.position,g=i.length/3;r.setHex(d);for(let p=0;p<x.count;p++)i.push(x.getX(p),x.getY(p),x.getZ(p)),e.push(r.r,r.g,r.b),t.push(0,0),n.push(4,0,0);for(let p of m.index.array)s.push(g+p);m.dispose()},quad(o,a,c,l,u,h=[0,0,1,0,1,1,0,1],d=!0){r.setHex(u);for(let f of d?[!1,!0]:[!1]){let m=i.length/3;[o,a,c,l].forEach((x,g)=>{i.push(x.x,x.y,x.z),e.push(r.r,r.g,r.b),t.push(h[g*2],h[g*2+1]),n.push(4,0,0)}),f?s.push(m,m+2,m+1,m,m+3,m+2):s.push(m,m+1,m+2,m,m+2,m+3)}},build(){if(!s.length)return null;let o=new bt;return o.setAttribute("position",new it(i,3)),o.setAttribute("color",new it(e,3)),o.setAttribute("uv",new it(t,2)),o.setAttribute("roadInfo",new it(n,3)),o.setIndex(s),o.computeVertexNormals(),o}}}function Th(){return{surface:new pn({vertexColors:!0}),marking:new kt({color:15526367,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),equipment:new pn({vertexColors:!0})}}function wy(){let i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=1024,i.height=1024;let e=i.getContext("2d"),t=new Map,n=0,s=new js(i);s.colorSpace=It,s.anisotropy=4;function r(o,a,c){if(t.has(o))return t.get(o);let l=n++,u=c?0:512+l%4*128,h=Math.floor(l/(c?1:4))%8*128;e.save(),e.translate(u,h),a(e),e.restore(),s.needsUpdate=!0;let d={u0:u/1024,v0:1-(h+128)/1024,u1:(u+(c?512:128))/1024,v1:1-h/1024};return t.set(o,d),d}return{texture:s,direction(o,a,c){return r("d:"+o+a,l=>{l.fillStyle="#0055a4",l.fillRect(0,0,512,128),l.strokeStyle="#fff",l.lineWidth=6,l.strokeRect(5,5,502,118),l.fillStyle="#fff",l.font="bold 56px sans-serif",l.textBaseline="middle",l.fillText(o,c==="rest"?120:26,66),c==="rest"?(l.font="bold 84px sans-serif",l.fillText("P",34,70)):a&&(l.fillStyle="#00843d",l.fillRect(380,30,104,68),l.strokeStyle="#fff",l.lineWidth=4,l.strokeRect(384,34,96,60),l.fillStyle="#fff",l.font="bold 44px sans-serif",l.fillText(a,392,66))},!0)},back(){return r("back",o=>{o.fillStyle="#9aa1a6",o.beginPath(),o.arc(64,64,60,0,7),o.fill()})},speed(o){return r("v:"+o,a=>{a.fillStyle="#fff",a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.lineWidth=15,a.strokeStyle="#d0021b",a.beginPath(),a.arc(64,64,52,0,7),a.stroke(),a.fillStyle="#111",a.font="bold 50px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(o),64,68)})}}}function Rp({layout:i,sample:e,materials:t=Th(),step:n=2,terrain:s=0,profile:r="high",avoid:o=()=>!1}){let a=r==="low";a&&Object.assign(t.equipment,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let c=wy(),l=c?new kt({map:c.texture,side:Et,alphaTest:.5}):null,u=(T,z,A)=>{let I=e(T,z);return{x:I.x,y:I.y,z:I.z,u:z,s:T,...A}},h=(T,z,A=n)=>{let I=[];for(let D=T;D<z-1e-6;D+=A)I.push(D);return I.push(z),I};function d(T){let z=i.section(T),A=i.side(z,-1),I=i.side(z,1),D=(z.dividers.rail||0)>=.5&&z.median>1.6,N=[],w=z.median,M=D?Math.min(.75,w/2):0;return s&&N.push([-Math.max(s,A.outer+4),-A.outer,Vt.terrain]),N.push([-A.outer,-A.paved,Vt.verge],[-A.paved,-A.edge,Vt.shoulder],[-A.edge,-A.inner,Vt.asphalt]),N.push([-w,-w+M,Vt.shoulder],[-w+M,w-M,D?Vt.medianGrass:Vt.medianHard],[w-M,w,Vt.shoulder]),N.push([I.inner,I.edge,Vt.asphalt],[I.edge,I.paved,Vt.shoulder],[I.paved,I.outer,Vt.verge]),s&&N.push([I.outer,Math.max(s,I.outer+4),Vt.terrain]),{sec:z,L:A,R:I,list:N}}function f(T,z,A){let I=A,D=Math.abs(T);return{inner:D-I.inner,edge:D-I.paved}}function m(T,z){let A=Pc(),I=Pc(),D=a?I:Pc(),N=Pc(),w=h(T,z).map(d),M=w[0].list.length;for(let C=0;C<M;C++){let B=w[0].list[C][2]===Vt.terrain?4:1,W=w.map(he=>{let[Q,de,we]=he.list[C],Fe=Q+de<0?he.L:he.R,Se=[];for(let tt=0;tt<=B;tt++){let ct=Q+(de-Q)*tt/B;Se.push(u(he.sec.s,ct,{zone:we,...f(ct,he.sec,Fe)}))}return Se}),$=0;for(let he=1;he<=w.length;he++)if(he===w.length||w[he].list[C][2]!==w[$].list[C][2]){let Q=W.slice($,Math.min(w.length,he+1));Q.length>1&&A.grid(Q,ao[w[$].list[C][2]]),$=he}}p(T,z,D),E(T,z,I);for(let C of i.ramps)y(C,T,z,A,D);for(let C of i.pads||[])v(C,T,z,A,D);for(let C of i.accesses)U(C,T,z,A);for(let C of i.crossings)C.s>=T&&C.s<z&&O(C,A,I,D);c&&L(T,z,N,I);let H=new yt;H.name="multilane:"+T;let F=[[A,t.surface,"surface"],[a?null:D,t.marking,"marking"],[I,t.equipment,"equipment"],[N,l,"signs"]];for(let[C,B,W]of F){if(!C)continue;let $=C.build();if(!$||!B)continue;let he=new Xt($,B);he.name=W,he.matrixAutoUpdate=!1,H.add(he)}return H}function x(T){let z=i.section(T),A=[],I=(D,N,w,M)=>A.push({key:D,u:N,w,dash:M});for(let D of[-1,1]){let N=i.side(z,D),w=N.n,M=Math.floor(w+1e-6),H=w-M;I(D+"edge",D*(N.edge-.1),.15,0),z.median>.3&&I(D+"inner",D*(N.inner+.1),.15,0);for(let F=1;F<M;F++)I(D+"lane"+F,D*(N.regular-F*z.lane),.12,1);H>.2&&I(D+"lane"+M,D*(N.regular-M*z.lane),.12,1),N.aux>.2&&I(D+"aux",D*N.regular,.3,2)}return z.median<=.3&&I("center",0,.12,(z.dividers.line||0)>=.5?1:0),A}function g(T,z){if(!T)return!0;let A=(z%12+12)%12;return T===1?A<3:A%6<3}function p(T,z,A){let I=h(T,z,1).map(D=>({s:D,lines:x(D)}));for(let D=0;D+1<I.length;D++){let N=I[D],w=I[D+1];for(let M of N.lines){let H=w.lines.find(B=>B.key===M.key);if(!H||Math.abs(M.u-H.u)>.5||!g(M.dash,(N.s+w.s)/2))continue;let F=.025,C=(B,W)=>{let $=e(B,W);return new q($.x,$.y+F,$.z)};A.quad(C(N.s,M.u-M.w/2),C(N.s,M.u+M.w/2),C(w.s,H.u+H.w/2),C(w.s,H.u-H.w/2),16777215,void 0,!1)}}}function E(T,z,A){let I=h(T,z,2);for(let D=0;D+1<I.length;D++){let N=I[D],w=I[D+1],M=i.section((N+w)/2),H=M.dividers,F=(B,W,$)=>{let he=e(B,W);return new q(he.x,he.y+$,he.z)},C=(B,W,$,he)=>A.quad(F(N,B,W),F(w,B,W),F(w,B,$),F(N,B,$),he);if((H.concrete||0)>=.5&&M.median>=.35){for(let B of[-1,1])A.quad(F(N,B*.32,0),F(w,B*.32,0),F(w,B*.12,.85),F(N,B*.12,.85),12170925);A.quad(F(N,-.12,.85),F(w,-.12,.85),F(w,.12,.85),F(N,.12,.85),13157820)}else if((H.rail||0)>=.5&&M.median>=.35){if(C(0,.5,.82,11121079),Math.floor(N/4)!==Math.floor(w/4)||N%4===0){let B=e(N,0);A.box(B.x,B.y+.4,B.z,.12,.8,.12,7305085)}}else if((H.cable||0)>=.5&&M.median>=.3){for(let B of[.55,.7,.85])C(0,B-.012,B+.012,10134441);if(Math.floor(N/3)!==Math.floor(w/3)||N%3===0){let B=e(N,0);A.box(B.x,B.y+.5,B.z,.08,1,.08,14277855)}}}}function y(T,z,A,I,D){let N=new Set([T.length]);for(let F=0;F<T.length;F+=2)N.add(F);for(let F of[z,A]){let C=T.pAt(F);C>0&&C<T.length&&N.add(C)}let w=[...N].sort((F,C)=>F-C).map(F=>T.at(F)).filter(F=>F.s>=z-1e-6&&F.s<=A+1e-6).sort((F,C)=>F.s-C.s);if(w.length<2)return;let M=T.lane/2+.5,H=F=>{let C=e(F.s,F.u-M),B=e(F.s,F.u+M),W=F.rise,$={x:C.x,y:C.y+W+.01,z:C.z,u:F.u-M,s:F.s,zone:Vt.ramp},he={x:B.x,y:B.y+W+.01,z:B.z,u:F.u+M,s:F.s,zone:Vt.ramp};return[$,he]};I.grid(w.map(H),ao[Vt.ramp]);for(let F of[-1,1]){let C=w.map(B=>{let W=e(B.s,B.u+F*M),$=e(B.s,B.u+F*(M+.3+1.5*B.rise)),he={x:W.x,y:W.y+B.rise,z:W.z,u:0,s:B.s,zone:Vt.terrain},Q={x:$.x,y:$.y-.05,z:$.z,u:1,s:B.s,zone:Vt.terrain};return F>0?[he,Q]:[Q,he]});w.some(B=>B.rise>.05)&&I.grid(C,ao[Vt.terrain])}for(let F=0;F+1<w.length;F++)for(let C of[-T.lane/2+.15,T.lane/2-.15]){let B=w[F],W=w[F+1],$=(he,Q)=>{let de=e(he.s,he.u+C+Q);return new q(de.x,de.y+he.rise+.035,de.z)};D.quad($(B,-.07),$(B,.07),$(W,.07),$(W,-.07),16777215,void 0,!1)}}function v(T,z,A,I,D){let N=Math.max(z,T.from),w=Math.min(A,T.to);if(w-N<.5)return;let M=12,H=h(N,w,2).map(F=>{let C=i.section(F),B=i.side({...C,auxF:0,auxB:0,rampF:1/0,rampB:1/0},T.dir),W=T.dir*(B.regular+2.5+T.offset);return[W-M/2,W+M/2].map($=>u(F,$,{zone:Vt.pad})).map($=>($.y+=.01,$))});I.grid(H,ao[Vt.pad]);for(let F=Math.ceil(N/3)*3;F<w;F+=3){let C=i.section(F),B=i.side({...C,auxF:0,auxB:0,rampF:1/0,rampB:1/0},T.dir),W=T.dir*(B.regular+2.5+T.offset),$=(de,we)=>{let Fe=e(F+de,we);return new q(Fe.x,Fe.y+.035,Fe.z)},he=W+T.dir*1,Q=W+T.dir*(M/2-.2);D.quad($(-.06,he),$(-.06,Q),$(.06,Q),$(.06,he),16777215,void 0,!1)}}function U(T,z,A,I){let D=T.from-8,N=T.to+8,w=Math.max(z,D),M=Math.min(A,N);if(M-w<.5)return;let H=h(w,M,1).map(F=>{let C=i.section(F),B=i.side(C,T.side),W=12*Math.min(1,Math.max(0,Math.min(F-D,N-F)/8));return[B.edge,B.edge+Math.max(.05,W)].map($=>u(F,T.side*$,{zone:Vt.pad})).map($=>($.y+=.008,$))});I.grid(T.side>0?H:H.map(F=>F.reverse()),ao[Vt.pad])}function O(T,z,A,I){let D=T.width/2,N=[];for(let W=-T.extent;W<=T.extent+1e-6;W+=2)N.push(W);let w=W=>{let $=T.extent-30;return T.rise*(1-Math.min(1,Math.max(0,(Math.abs(W)-$)/30)))},M=[T.s-D,T.s+D].map(W=>N.map($=>{let he=e(W,$);return{x:he.x,y:he.y+w($)+.02,z:he.z,u:$,s:W,zone:Vt.deck}}));z.grid(M,ao[Vt.asphalt]);let H=i.section(T.s),F=Math.max(i.side(H,-1).paved,i.side(H,1).paved)+1,C=(W,$,he)=>{let Q=e(W,$);return new q(Q.x,Q.y+he,Q.z)};A.quad(C(T.s-D,-F-2,T.rise-.9),C(T.s-D,F+2,T.rise-.9),C(T.s+D,F+2,T.rise-.9),C(T.s+D,-F-2,T.rise-.9),10263188);for(let W of[T.s-D,T.s+D]){A.quad(C(W,-F-2,T.rise-.9),C(W,F+2,T.rise-.9),C(W,F+2,T.rise+.02),C(W,-F-2,T.rise+.02),11052445);for(let $=0;$+1<N.length;$++){let he=N[$],Q=N[$+1];A.quad(C(W,he,w(he)),C(W,Q,w(Q)),C(W,Q,w(Q)+.9),C(W,he,w(he)+.9),12763062)}}for(let W of[-D+1.6,D-1.6]){let $=e(T.s+W,0);A.box($.x,$.y+(T.rise-.9)/2,$.z,.9,T.rise-.9,.9,10657687)}let B=F+2;for(let W of[-1,1]){let $=[T.s-D,T.s+D];A.quad(C($[0],W*B,-.4),C($[1],W*B,-.4),C($[1],W*B,T.rise-.9),C($[0],W*B,T.rise-.9),11052445);for(let he of $)for(let Q=0;Q+1<N.length;Q++){let de=N[Q],we=N[Q+1];W*de<B-1e-6||W*we<B-1e-6||A.quad(C(he,de,-.4),C(he,we,-.4),C(he,we,w(we)),C(he,de,w(de)),10263188)}}for(let W=0;W+1<N.length;W++){let $=N[W],he=N[W+1];Math.abs($)%12>=3||I.quad(C(T.s-.06,$,w($)+.05),C(T.s+.06,$,w($)+.05),C(T.s+.06,he,w(he)+.05),C(T.s-.06,he,w(he)+.05),16777215,void 0,!1)}}let R=null;function L(T,z,A,I){R||=_();for(let D of R)D.s>=T&&D.s<z&&S(D,A,I)}function _(){let T=[];for(let A of i.segments){let I=i.section(Math.min(i.length,A.from+60)).speed;T.push({s:A.from+60,dir:1,speed:Math.round(I/10)*10});let D=i.section(Math.max(0,A.to-60)).speed;T.push({s:A.to-60,dir:-1,speed:Math.round(D/10)*10})}for(let A of i.signs||[])T.push(A);let z=[];T.sort((A,I)=>!!A.speed-!!I.speed);for(let A of T)for(let I=0;I<=12;I++){let D=A.s+A.dir*5*I,N=A.dir*(i.side(i.section(Math.min(i.length,Math.max(0,D))),A.dir).paved+1.2);if(D<0||D>i.length)break;if(!o(D,N)&&!z.some(w=>w.dir===A.dir&&Math.abs(w.s-D)<15)){z.push({...A,s:D});break}}return z}function S(T,z,A){{let I=i.section(T.s),D=i.side(I,T.dir),N=T.dir*(D.paved+1.2),w=e(T.s,N),M=!T.speed,H=M?4.4:1.1,F=1.1,C=M?3.6:2.6,B=T.speed?c.speed(T.speed):c.direction(T.text,T.sub,T.kind),W=T.dir*(H/2),$=(Se,tt)=>{let ct=e(T.s,N+Se);return new q(ct.x,w.y+tt,ct.z)},he=$(-W,C-F),Q=$(W,C-F),de=$(W,C),we=$(-W,C);z.quad(he,Q,de,we,16777215,[B.u0,B.v0,B.u1,B.v0,B.u1,B.v1,B.u0,B.v1],!1);let Fe=(Se,tt)=>{let ct=e(T.s+T.dir*.04,N+Se);return new q(ct.x,w.y+tt,ct.z)};if(T.speed){let Se=c.back();z.quad(Fe(W,C-F),Fe(-W,C-F),Fe(-W,C),Fe(W,C),16777215,[Se.u0,Se.v0,Se.u1,Se.v0,Se.u1,Se.v1,Se.u0,Se.v1],!1)}else A.quad(Fe(W,C-F),Fe(-W,C-F),Fe(-W,C),Fe(W,C),10133926,void 0,!1);for(let Se of M?[-H*.35,H*.35]:[0]){let tt=e(T.s+T.dir*.05,N+Se);A.box(tt.x,w.y+(C-F)/2,tt.z,.09,C-F,.09,9147546)}}}return{sector:m,materials:t,signMaterial:l,dispose(){l?.dispose(),c?.texture.dispose()}}}var pr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},Lc={"1x1":{name:"Route 1\xD71",nF:1,nB:1,lane:3.65,median:0,shoulder:.35,verge:2.2,divider:"line",speed:80,density:6},"2+1":{name:"Route 2+1",nF:2,nB:1,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"1+2":{name:"Route 2+1",nF:1,nB:2,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"2x2":{name:"Autoroute 2\xD72",nF:2,nB:2,lane:3.5,median:2.5,shoulder:2.5,verge:1.5,divider:"rail",speed:110,density:12,motorway:!0},"2x3":{name:"Autoroute urbaine 2\xD73",nF:3,nB:3,lane:3.5,median:1,shoulder:2.5,verge:1.5,divider:"concrete",speed:90,density:18,motorway:!0}},Dc={"2+1":"1+2","1+2":"2+1"},Ey=["nF","nB","lane","median","shoulder","verge","speed","density"];function Ay(i){let e=i.length,t=i.offset,n=i.rise||0;return{s:s=>i.kind==="exit"?i.gore+i.dir*s:i.gore-i.dir*(e-s),gap:s=>t*pr(0,1,i.kind==="exit"?s/e:1-s/e),rise:s=>n*pr(.25,1,i.kind==="exit"?s/e:1-s/e)}}function wh(i,{reverse:e=!1}={}){let t=i.length,n=i.taper??90,s=[...i.segments].sort((R,L)=>R.from-L.from);if(!s.length||s[0].from!==0)throw RangeError("La premi\xE8re section commence \xE0 0");for(let R of s)if(!Lc[R.type])throw RangeError("Type de route inconnu : "+R.type);let r=s.slice(1).map((R,L)=>{let _=s[L],S=s[L+2]?.from??t,T=Math.min(n/2,(R.from-_.from)/2,(S-R.from)/2);return{at:R.from,half:T,a:Lc[_.type],b:Lc[R.type],from:_.type,to:R.type}}),o=(i.aux||[]).map(R=>({taper:60,...R})),a=(i.ramps||[]).map(R=>({...R,shape:Ay(R)}));function c(R){let L=0;for(;L+1<s.length&&s[L+1].from<=R;)L++;let _=Lc[s[L].type],S=_,T=0,z=s[L].type,A=z;for(let D of r)Math.abs(R-D.at)<D.half&&(_=D.a,S=D.b,T=pr(D.at-D.half,D.at+D.half,R),z=D.from,A=D.to);let I={s:R,k:T,from:z,to:A,type:T<.5?z:A,name:(T<.5?_:S).name,motorway:!!(T<.5?_:S).motorway};for(let D of Ey)I[D]=_[D]+(S[D]-_[D])*T;I.dividers={},I.dividers[_.divider]=(I.dividers[_.divider]||0)+1-T,I.dividers[S.divider]=(I.dividers[S.divider]||0)+T,I.auxF=0,I.auxB=0,I.rampF=1/0,I.rampB=1/0;for(let D of o){let N=D.dir>0?R-D.from:D.to-R,w=D.to-D.from;if(N<0||N>w)continue;let M=D.kind==="exit"?pr(0,D.taper,N):1-pr(w-D.taper,w,N);D.dir>0?I.auxF=Math.max(I.auxF,M):I.auxB=Math.max(I.auxB,M)}for(let D of a){let N=Math.min(D.shape.s(0),D.shape.s(D.length)),w=Math.max(D.shape.s(0),D.shape.s(D.length));if(R<N||R>w)continue;let M=D.kind==="exit"?(R-D.gore)*D.dir:D.length-(D.gore-R)*D.dir,H=D.shape.gap(Math.min(D.length,Math.max(0,M)));D.dir>0?I.rampF=Math.min(I.rampF,H):I.rampB=Math.min(I.rampB,H)}return I}function l(R){if(!e)return c(R);let L=c(t-R),_={...L,s:R,nF:L.nB,nB:L.nF,auxF:L.auxB,auxB:L.auxF,rampF:L.rampB,rampB:L.rampF};return _.type=Dc[L.type]||L.type,_.from=Dc[L.to]||L.to,_.to=Dc[L.from]||L.from,_.k=1-L.k,_}let u=R=>e?t-R:R,h=R=>e?-R:R;function d(R,L){let _=L>0?R.nF:R.nB,S=L>0?R.auxF:R.auxB,T=L>0?R.rampF:R.rampB,z=R.median,A=z+_*R.lane,I=A+S*R.lane,D=Math.max(0,Math.min(R.shoulder,T-.3)),N=I+D;return{n:_,aux:S,inner:z,regular:A,edge:I,paved:N,outer:N+R.verge}}function f(R,L,_){let S=d(R,L);return _<0?L*(S.regular+S.aux*R.lane/2):L*(S.regular-(_+.5)*R.lane)}function m(R,L){let _=l(R);return Math.floor((L>0?_.nF:_.nB)+1e-6)}function x(R,L){let _=l(R);return L>0?_.auxF:_.auxB}let g=a.map((R,L)=>{let _=R.shape;return{id:L,kind:R.kind,dir:h(R.dir),length:R.length,gore:u(R.gore),cross:R.cross,lane:R.lane??4,pAt(S){let T=u(S);return R.kind==="exit"?(T-R.gore)*R.dir:R.length-(R.gore-T)*R.dir},at(S){let T=u(_.s(S)),z=l(T),A=h(R.dir),I=d({...z,auxF:0,auxB:0,rampF:1/0,rampB:1/0},A);return{s:T,u:A*(I.regular+(R.lane??4)/2+_.gap(S)),rise:_.rise(S)}}}}),p=o.map(R=>({...R,dir:h(R.dir),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),E=(i.crossings||[]).map(R=>({...R,s:u(R.s)})),y=(i.pads||[]).map(R=>({...R,dir:h(R.dir),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),v=(i.signs||[]).map(R=>({...R,s:u(R.s),dir:h(R.dir)})),U=(i.accesses||[]).map(R=>({...R,side:h(R.side||1),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),O=s.map((R,L)=>{let _=R.from,S=s[L+1]?.from??t;return{type:e&&Dc[R.type]||R.type,from:Math.min(u(_),u(S)),to:Math.max(u(_),u(S)),label:R.label}});return e&&O.reverse(),{length:t,reverse:e,segments:O,aux:p,ramps:g,crossings:E,accesses:U,pads:y,signs:v,section:l,side:d,laneU:f,lanes:m,auxAt:x,playerU:R=>f(l(R),1,0),extent(R){let L=l(R);return[d(L,-1).outer,d(L,1).outer]},flip:()=>wh(i,{reverse:!e})}}var Es={length:1500,taper:60,segments:[{from:0,type:"2x3",label:"Stockholm, Essingeleden \u2013 Hjulsta",km:[0,20]},{from:90,type:"2x2",label:"Hjulsta \u2013 Enk\xF6ping \u2013 V\xE4ster\xE5s \u2013 Arboga",km:[20,155]},{from:575,type:"1x1",label:"\xD6rebro \u2013 Karlskoga \u2013 Karlstad \u2013 \xC5rj\xE4ng, tunnel",km:[155,400]},{from:925,type:"2+1",label:"\xC5rj\xE4ng, 2+1",km:[400,425]},{from:1010,type:"1+2",label:"T\xF6cksfors, 2+1 altern\xE9e",km:[425,440]},{from:1080,type:"1x1",label:"Fronti\xE8re Morokulien \u2013 \xD8rje",km:[440,455]},{from:1180,type:"2x2",label:"\xD8rje \u2013 Askim \u2013 Vinterbro (E18 neuve)",km:[455,505]},{from:1460,type:"2x3",label:"Vinterbro \u2013 Oslo, Mosseveien",km:[505,520]}],accesses:[{from:744,to:772,side:1,kind:"stop"},{from:728,to:756,side:-1,kind:"stop"},{from:1119,to:1147,side:1,kind:"stop"},{from:1103,to:1131,side:-1,kind:"stop"}],aux:[{dir:1,from:255,to:345,kind:"exit",taper:40},{dir:1,from:423,to:500,kind:"entry",taper:40},{dir:-1,from:406,to:496,kind:"exit",taper:40},{dir:-1,from:251,to:328,kind:"entry",taper:40},{dir:1,from:1200,to:1285,kind:"exit",taper:40},{dir:1,from:1355,to:1430,kind:"entry",taper:40},{dir:-1,from:1355,to:1440,kind:"exit",taper:40},{dir:-1,from:1210,to:1285,kind:"entry",taper:40}],ramps:[{dir:1,kind:"exit",gore:345,length:25,offset:12},{dir:1,kind:"entry",gore:423,length:25,offset:12},{dir:-1,kind:"exit",gore:406,length:25,offset:12},{dir:-1,kind:"entry",gore:328,length:25,offset:12},{dir:1,kind:"exit",gore:1285,length:30,offset:14,rise:5},{dir:1,kind:"entry",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"exit",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"entry",gore:1285,length:30,offset:14,rise:5}],pads:[{dir:1,from:370,to:398,offset:12,kind:"rest",label:"Rastplats"},{dir:-1,from:353,to:381,offset:12,kind:"rest",label:"Rastplats"}],crossings:[{s:1320,width:9,rise:5,extent:60,label:"Askim"}],stops:[{s:383,reverse:367,handling:"aire de repos de l'autoroute 2\xD72, des deux c\xF4t\xE9s"},{s:758,reverse:742,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1133,reverse:1117,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1508,reverse:1508,handling:"arriv\xE9e"}],tunnel:{from:812,to:884},signs:[{s:150,dir:1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:640,dir:-1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:1190,dir:1,kind:"exit",text:"Askim",sub:"E18"},{s:1450,dir:-1,kind:"exit",text:"Askim",sub:"E18"}]};var Cp={low:{factor:.5,cap:8},high:{factor:1,cap:16},ultra:{factor:1.3,cap:20}},mr=420,gr=160,Ry=.05,Cy=[4.1,4.6,4.8,5.2,5.6,5.4];function Ip(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Pp({layout:i,seed:e=1,profile:t="high"}){let n=Cp[t]||Cp.high,s=Ip(e),r=[],o=1,a={id:0,dir:1,s:0,v:0,len:4.4,lane:0,target:null,state:"road",player:!0},c=null,l=0,u={1:0,"-1":0},h=new Map,d={laneChanges:0,overtakes:0,merges:0,exits:0,spawned:0,despawned:0,clamps:0,pushes:0,rampHolds:0,resets:0},f=(w,M)=>w.state==="road"&&(w.lane===M||w.target===M),m=(w,M)=>(M.s-w.s)*w.dir-(w.len+M.len)/2,x=w=>w/3.6;function g(w,M,H){return w=Math.min(i.length,Math.max(0,w)),H<0?i.auxAt(w,M)>.55:i.lanes(w,M)>=H+1}function p(w,M){for(let H=0;H<=160;H+=8)if(!g(w.s+w.dir*H,w.dir,M))return H;return 1/0}function E(w,M){let H=null,F=1/0;for(let C of[a,...r]){if(C===w||C.dir!==w.dir||!f(C,M))continue;let B=m(w,C);(C.s-w.s)*w.dir>0&&B<F&&(F=B,H=C)}return{b:H,g:F}}function y(w,M){let H=null,F=1/0;for(let C of[a,...r]){if(C===w||C.dir!==w.dir||!f(C,M))continue;let B=m(C,w);(w.s-C.s)*w.dir>0&&B<F&&(F=B,H=C)}return{b:H,g:F}}function v(w,M,H,F){let C=3+Math.max(0,w*1.2+w*F/(2*Math.sqrt(3.5)));return 1.4*(1-(w/Math.max(1,M))**4-(C/Math.max(.1,H))**2)}function U(w,M,H){if(!g(w.s,w.dir,M))return!1;if(M===0&&R(w)&&w.v<a.v*.9){let $=y(w,0).g,he=a.v-w.v;if($<8+he*he/6)return!1}let F=E(w,M),C=y(w,M),B=H?4:Math.max(10,.7*w.v),W=C.b?C.b.player?5+.6*C.b.v+Math.max(0,C.b.v-w.v)*4:H?3+.5*C.b.v:Math.max(10,C.b.v*1.1+(C.b.v-w.v)*2):0;return F.g>=B&&C.g>=W}function O(w,M){let H=y(w,M);!H.b||H.b.player||H.g>=40||R(H.b)||(H.b.yieldT=2,H.b.yieldV=Math.max(8,w.v*.9))}function R(w){return w.dir>0&&w.s>a.s&&w.s-a.s<250}function L(w,M,H){w.target=M,w.x=0,w.dur=H?2.2:3.2,w.cool=2,d.laneChanges++}function _(w,M,H,F={}){let C=Math.floor(s()*6),B=i.section(Math.min(i.length,Math.max(0,M))),W={id:o++,dir:w,s:M,lane:H,target:null,x:0,len:Cy[C],model:C,state:"road",cool:s()*2,u:0,yaw:0,rise:0,...F};if(W.vScale=.88+s()*.24,W.v=F.v??x(B.speed)*W.vScale,W.exitRamp=null,W.state==="road"&&s()<.35){let $=i.ramps.find(he=>he.kind==="exit"&&he.dir===w&&(he.gore-M)*w>120);$&&(W.exitRamp=$.id)}return d.spawned++,W}function S(w,M,H,F=30){for(let C of[a,...r])if(C.dir===w&&f(C,H)&&Math.abs(C.s-M)<F)return!1;return!0}function T(w){let M=0;for(let H=-gr;H<=mr;H+=60)M+=i.section(Math.min(i.length,Math.max(0,a.s+H))).density;return M/=Math.floor((mr+gr)/60)+1,M*((mr+gr)/1e3)*n.factor}function z(w,M){let H=r.filter($=>$.dir===w).length;if(r.length>=n.cap||H>=T(w))return;let F;if(M?F=a.s-gr+20+s()*(mr+gr-40):w<0||s()<.25?F=a.s+mr-10-s()*30:F=a.s-gr+10,F<5||F>i.length-5)return;let C=[];for(let $=0;$<i.lanes(F,w);$++)[40,80,120,160].every(he=>g(F+w*he,w,$))&&C.push($);if(!C.length)return;let B=C[Math.floor(s()*C.length)];if(!S(w,F,B,35))return;let W=_(w,F,B);!M&&w>0&&F<a.s&&(W.v=Math.max(W.v,a.v*1.15+2)),w>0&&B===0&&F>a.s&&(W.v=Math.max(W.v,a.v)),w>0&&B===0&&F<a.s&&(W.v=Math.min(W.v,a.v+Math.sqrt(6*Math.max(0,a.s-F-12)))),r.push(W)}function A(w){for(let M of i.ramps){if(M.kind!=="entry")continue;let H=M.at(0);if(Math.abs(H.s-a.s)>mr)continue;let F=(h.get(M.id)||0)-w;h.set(M.id,F),!(F>0||r.length>=n.cap)&&(h.set(M.id,(5+s()*6)/n.factor),!r.some(C=>C.state==="ramp"&&C.ramp===M.id&&C.p<25)&&r.push(_(M.dir,H.s,-1,{state:"ramp",ramp:M.id,p:0,v:14})))}}function I(w,M){r=[],s=Ip(e+Math.round(w)),a.s=w,a.v=M,d.resets++;for(let H=0;H<60;H++)z(H%2?1:-1,!0);N()}function D(w){l+=w;for(let M of r){if(M.state!=="road")continue;if(M.target!==null){M.x+=w/M.dur,M.x>=1&&(M.lane=M.target,M.target=null,M.x=0);continue}if(M.cool-=w,M.cool>0)continue;M.cool=.5;let H=M.lane,F=x(i.section(M.s).speed)*M.vScale,C=M.exitRamp!==null?i.ramps[M.exitRamp]:null,B=C?(C.gore-M.s)*M.dir:1/0;if(C&&B<0&&(M.exitRamp=null),H===-1&&!(C&&B>0)){U(M,0,!0)?(L(M,0,!0),d.merges++):O(M,0);continue}if(C&&B<400&&B>0){H>0&&U(M,H-1,!0)?L(M,H-1,!0):H===0&&g(M.s,M.dir,-1)&&p(M,-1)>M.v*2.2+6&&U(M,-1,!0)&&L(M,-1,!0),M.target===null&&H>=0&&B<M.v*3+8&&(M.exitRamp=null);continue}if(H>0&&p(M,H)<150){U(M,H-1,!0)?L(M,H-1,!0):O(M,H-1);continue}let W=E(M,H),$=H+1;if(W.b&&W.g<60&&(W.b.player?W.b.v<F-1:W.b.v<F-1.5)&&g(M.s+M.dir*120,M.dir,$)&&p(M,$)>150&&U(M,$,!1)){L(M,$,!1),d.overtakes++;continue}H>0&&p(M,H-1)>150&&E(M,H-1).g>Math.max(70,M.v*3)&&U(M,H-1,!1)&&L(M,H-1,!1)}for(let M of r){let H;if(M.state==="ramp"){let F=i.ramps[M.ramp],C=1/0,B=0;for(let W of r)W!==M&&W.state==="ramp"&&W.ramp===M.ramp&&W.p>M.p&&W.p-M.p-(M.len+W.len)/2<C&&(C=W.p-M.p-(M.len+W.len)/2,B=M.v-W.v);if(F.kind==="entry"&&!S(M.dir,F.gore,-1,12)){let W=F.length-M.p-M.len/2;W<C&&(C=W,B=M.v)}H=v(M.v,F.kind==="exit"?14:22,C,B)}else{let F=x(i.section(Math.min(i.length,Math.max(0,M.s))).speed)*M.vScale,C=M.dir>0?Math.max(F,a.v*(1.05+.5*(M.vScale-.88))):F;M.lane===-1&&M.target===null&&M.exitRamp!==null&&(C=16),M.yieldT>0&&(M.yieldT-=w,C=Math.min(C,M.yieldV)),H=2;for(let B of M.target===null?[M.lane]:[M.lane,M.target]){let W=E(M,B);W.b?H=Math.min(H,v(M.v,C,W.g,M.v-W.b.v)):H=Math.min(H,v(M.v,C,1/0,0));let $=B===-1&&M.exitRamp!==null,he=M.target!==null&&B===M.lane;if(!$&&!he){let Q=p(M,B);Q<160&&(H=Math.min(H,v(M.v,C,Math.max(.1,Q-M.len/2-2),M.v)))}}}M.acc=Math.max(-8,Math.min(2,H))}for(let M of r){if(M.v=Math.max(0,M.v+M.acc*w),M.dir>0&&M.state==="road"&&f(M,0)&&M.s>a.s&&M.v<a.v*1.02){let H=M.s-a.s-(M.len+a.len)/2,F=6+(a.v-M.v)**2/6;if(H<F)M.v=a.v*1.02;else if(R(M)){let C=E(M,0),B=C.b?C.b.v+Math.max(0,C.g-4)/2:1/0;M.v=Math.max(M.v,Math.min(a.v*1.02,M.v+4*w,B))}}M.state==="ramp"?M.p+=M.v*w:M.s+=M.dir*M.v*w}for(let M of r)if(M.state==="road"&&M.exitRamp!==null&&M.lane===-1&&M.target===null){let H=i.ramps[M.exitRamp];(M.s-H.gore)*M.dir>=0&&(Object.assign(M,{state:"ramp",ramp:H.id,p:(M.s-H.gore)*M.dir}),d.exits++)}else if(M.state==="ramp"){let H=i.ramps[M.ramp];H.kind==="entry"&&M.p>=H.length&&(S(M.dir,H.gore,-1,M.len+6)?Object.assign(M,{state:"road",s:H.gore,lane:-1,target:null,cool:.3}):(M.p=H.length-.01,M.v=0))}for(let M of[1,-1]){let H=[a,...r].filter(F=>F.dir===M&&F.state==="road").sort((F,C)=>(C.s-F.s)*M);for(let F of H)if(!F.player){for(let C of H)if(!(C===F||(C.s-F.s)*M<0)){for(let B of F.target===null?[F.lane]:[F.lane,F.target])if(f(C,B)&&m(F,C)<1){if(C.player&&F.dir>0&&F.s<C.s){F.s=C.s-M*((F.len+C.len)/2+1),F.v=Math.min(F.v,C.v),d.clamps++;continue}if(C.player)continue;F.s=C.s-M*((F.len+C.len)/2+1),F.v=Math.min(F.v,C.v),d.clamps++}}}if(M>0){let F=a;for(let C of H.filter(B=>!B.player&&f(B,0)&&B.s>=a.s-.5).reverse()){if(m(F,C)>=1.5)break;C.s=F.s+(C.len+F.len)/2+1.5,C.v=Math.max(C.v,F.v),d.pushes++,F=C}}for(let F of i.ramps){let C=r.filter(B=>B.state==="ramp"&&B.ramp===F.id).sort((B,W)=>W.p-B.p);for(let B=1;B<C.length;B++)C[B-1].p-C[B].p-(C[B-1].len+C[B].len)/2<1&&(C[B].p=C[B-1].p-(C[B-1].len+C[B].len)/2-1,C[B].v=Math.min(C[B].v,C[B-1].v),d.rampHolds++)}}r=r.filter(M=>{let H=M.state==="ramp"?i.ramps[M.ramp].kind==="exit"&&M.p>=i.ramps[M.ramp].length:M.s<a.s-gr-40||M.s>a.s+mr+40||M.s<0||M.s>i.length;return H&&d.despawned++,!H});for(let M of[1,-1])u[M]-=w,u[M]<=0&&(u[M]=.4,z(M,!1));A(w)}function N(){for(let w of r){if(w.state==="ramp"){let C=i.ramps[w.ramp].at(Math.min(w.p,i.ramps[w.ramp].length)),B=i.ramps[w.ramp].at(Math.min(w.p+1,i.ramps[w.ramp].length));w.s=C.s,w.u=C.u,w.rise=C.rise;let W=B.s-C.s,$=B.u-C.u;Math.abs(W)+Math.abs($)>.001?(w.ts=W,w.tu=$):(w.ts=w.dir,w.tu=0);continue}let M=i.section(Math.min(i.length,Math.max(0,w.s))),H=i.laneU(M,w.dir,w.lane);w.u=w.target===null?H:H+(i.laneU(M,w.dir,w.target)-H)*pr(0,1,w.x),w.rise=0;let F=w.target===null?0:(i.laneU(M,w.dir,w.target)-H)*6*w.x*(1-w.x)/w.dur;w.ts=w.dir,w.tu=F/Math.max(3,w.v)}}return{stats:d,get vehicles(){return r},get player(){return a},update(w,M){let H=c===null||M<=0?a.v:Math.max(0,(w-c)/M),F=c!==null&&(Math.abs(w-c)>200||M>5||M<=0&&Math.abs(w-c)>.5||H>400);if(c!==null&&M<=0&&!F)return N(),r;if(c===null||F)return c=w,I(w,H||20),r;let C=c;a.v=H,c=w;let B=Math.min(40,Math.ceil(M/Ry));for(let W=0;W<B;W++)a.s=C+(w-C)*(W+1)/B,D(M/B);return N(),r},reset:I}}function Lp(i,e,t,n,s=9){for(let o=e;o<=t;o+=2){let a=i.section(Math.min(t,o));if(a.type!=="1x1"||a.k>.001&&a.k<.999)return{supported:!1,reason:`profil ${a.type}${a.k>.001&&a.k<.999?" (transition)":""} \xE0 s = ${Math.round(o)}`};if(a.auxF>0||a.auxB>0)return{supported:!1,reason:`voie auxiliaire \xE0 s = ${Math.round(o)}`}}for(let o of i.ramps){let a=Math.min(o.at(0).s,o.at(o.length).s);if(Math.max(o.at(0).s,o.at(o.length).s)>e&&a<t)return{supported:!1,reason:"rampe d'\xE9changeur"}}let r=i.accesses.filter(o=>o.to>e&&o.from<t).map(({from:o,to:a,side:c})=>({from:o,to:a,side:c}));return{supported:!0,start:e,end:t,extent:s,sample:n,accesses:r}}function Iy(i){let e=i.from==="oslo";if(i.pump==null)return Es;let t=e?-1:1,n=e?Es.length-i.pump:i.pump,s=(l,u)=>l<n+50&&u>n-50,r=l=>[l.gore-(l.kind==="exit"?0:l.length),l.gore+(l.kind==="exit"?l.length:0)].map((u,h,d)=>l.dir>0?u:2*l.gore-d[1-h]),o=l=>l.kind==="exit"==l.dir>0?l.to:l.from,a=Es.aux.filter(l=>!(l.dir===t&&s(l.from,l.to))),c=Es.ramps.filter(l=>!(l.dir===t&&s(...r(l))));return c=c.filter(l=>a.some(u=>u.dir===l.dir&&u.kind===l.kind&&o(u)===l.gore)),a=a.filter(l=>c.some(u=>u.dir===l.dir&&u.kind===l.kind&&o(l)===u.gore)),{...Es,aux:a,ramps:c}}function Dp(i,e,t,n){let s=i.from==="oslo",r=wh(Iy(i),{reverse:s});i.pump!=null&&r.accesses.push({from:i.pump-38,to:i.pump+38,side:1}),["peage","parking"].includes(i.game)&&r.accesses.push({from:1496,to:1520,side:1});let o=Pp({layout:r,profile:e,seed:i.seed}),a=Th();a.surface.dispose(),a.surface=t;let c=[Es.tunnel.from,Es.tunnel.to],u=Rp({layout:r,profile:e,materials:a,sample:n,terrain:32,avoid:(m,x)=>Math.abs(m-548)<10||m>c[0]-12&&m<c[1]+12||x>0&&[383,758,1133,1508].some(g=>Math.abs(m-g-8)<22)||x>0&&i.pump!=null&&Math.abs(m-i.pump)<46}),h=(m,x=1)=>r.side(r.section(m),x).paved,d=r.ramps.map(m=>{let x=m.at(0),g=m.at(m.length);return[Math.min(x.s,g.s)-5,Math.max(x.s,g.s)+5]});for(let m of r.pads)d.push([m.from-5,m.to+5]);function f(m,x){if(d.some(([g,p])=>m>=g&&m<=p))return 31;for(let g of r.accesses)if(g.side*x>0&&m>=g.from-8&&m<=g.to+8)return h(m,g.side)+13;return r.extent(m)[x<0?0:1]}return{layout:r,traffic:o,edge:h,reserve:f,blocked(m,x,g=2){return Math.abs(x)<f(m,x)+g||r.crossings.some(p=>Math.abs(m-p.s)<p.width/2+g&&Math.abs(x)<p.extent+g)},mount(m,x,g){let p=Lp(r,x,x+100,n,32);if(p.supported)return g.extent=32,g.accesses=p.accesses,!1;let E=u.sector(x,x+100),y=E.getObjectByName("surface"),v=y.geometry,{uv:U,roadInfo:O}=v.attributes,R=new Float32Array(U.count*4),L,_;for(let T=0;T<U.count;T++){let z=U.getX(T),A=U.getY(T);A!==L&&(_=r.section(A),L=A);let I=r.side(_,z<0?-1:1);R[4*T]=(I.regular-Math.abs(z))/_.lane,R[4*T+1]=_.lane,R[4*T+2]=O.getX(T)===Vt.deck?1:g.shade(A,z),R[4*T+3]=g.shore(A,z)}v.setAttribute("roadMask",new Ht(R,4)),v.deleteAttribute("color"),y.receiveShadow=e!=="low";let S=E.getObjectByName("equipment");return S&&(S.castShadow=e!=="low"),m.add(E),!0},dispose(){u.dispose(),a.marking.dispose(),a.equipment.dispose()}}}function Np(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new bt,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=Up(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let m=Up(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(m)}}return c}function Up(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Ht(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let x=u.getComponent(d,m);a.setComponent(d+h,m,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Eh(i,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===to||e===pa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===to)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Rs=class extends gi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)}),this.register(function(t){return new Hh(t)}),this.register(function(t){return new Wh(t)}),this.register(function(t){return new Xh(t)}),this.register(function(t){return new Fh(t)}),this.register(function(t){return new Oh(t)}),this.register(function(t){return new Bh(t)}),this.register(function(t){return new kh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new zh(t)}),this.register(function(t){return new Nh(t)}),this.register(function(t){return new Gh(t)}),this.register(function(t){return new Vh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new qh(t)}),this.register(function(t){return new Yh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ji.extractUrlBase(e);o=Ji.resolveURL(l,this.path)}else o=Ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new nr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===zp){try{o[Tt.KHR_BINARY_GLTF]=new Zh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:o[h]=new Ph;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Kh(r,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[h]=new $h;break;case Tt.KHR_MESH_QUANTIZATION:o[h]=new Jh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Py(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ih=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new He(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],jt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new oa(u),l.distance=h;break;case"spot":l=new ra(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Ph=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}},Lh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Dh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ge(a,a)}return Promise.all(r)}},Uh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Nh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Fh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Oh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Bh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},kh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},zh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}},Vh=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Gh=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Hn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Hh=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Wh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Xh=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},qh=class{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Yh=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==si.TRIANGLES&&l.mode!==si.TRIANGLE_STRIP&&l.mode!==si.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let m of h){let x=new ht,g=new q,p=new In,E=new q(1,1,1),y=new Ai(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&E.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,x.compose(g,p,E));for(let v in c)if(v==="_COLOR_0"){let U=c[v];y.instanceColor=new $n(U.array,U.itemSize,U.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Yt.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},zp="glTF",xa=12,Fp={JSON:1313821514,BIN:5130562},Zh=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==zp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-xa,r=new DataView(e,xa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Fp.JSON){let l=new Uint8Array(e,xa+o,a);this.content=n.decode(l)}else if(c===Fp.BIN){let l=xa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Kh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Qh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Qh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=lo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let x=f.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}h(f)},a,l,jt,d)})})}},$h=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Jh=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Uc=class extends Zi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*l,x=m-l,g=-2*f+3*d,p=f-d,E=1-g,y=p-d+h;for(let v=0;v!==a;v++){let U=o[x+v+a],O=o[x+v+c]*u,R=o[m+v+a],L=o[m+v]*u;r[v]=E*U+y*O+g*R+p*L}return r}},Ly=new In,jh=class extends Uc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Ly.fromArray(r).normalize().toArray(r),r}},si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},lo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Op={9728:vn,9729:qt,9984:Wl,9985:Jr,9986:lr,9987:ii},Bp={33071:Vn,33648:kr,10497:Jt},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},As={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Dy={CUBICSPLINE:void 0,LINEAR:Ys,STEP:qs},Rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Uy(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new mi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:fi})),i.DefaultMaterial}function xr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Ny(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Fy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Oy(i){let e,t=i.extensions&&i.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=i.indices+":"+Ch(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ch(i.targets[n]);return e}function Ch(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function By(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ky=new ht,tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Py,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new ni(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return xr(r,a,s),Ui(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ji.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Ah[s.type],a=lo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ht(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Ah[s.type],l=lo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(f&&f!==h){let p=Math.floor(d/f),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(E);y||(x=new l(a,p*f,s.count*f/u),y=new Xr(x,f/u),t.cache.add(E,y)),g=new qr(y,c,d%f/u,m)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),g=new Ht(x,c,m);if(s.sparse!==void 0){let p=Ah.SCALAR,E=lo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,U=new E(o[1],y,s.sparse.count*p),O=new l(o[2],v,s.sparse.count*c);a!==null&&(g=new Ht(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,L=U.length;R<L;R++){let _=U[R];if(g.setX(_,O[R*c]),c>=2&&g.setY(_,O[R*c+1]),c>=3&&g.setZ(_,O[R*c+2]),c>=4&&g.setW(_,O[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Op[d.magFilter]||qt,u.minFilter=Op[d.minFilter]||ii,u.wrapS=Bp[d.wrapS]||Jt,u.wrapT=Bp[d.wrapT]||Jt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==vn&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Wt(x);g.needsUpdate=!0,d(g)}),t.load(Ji.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ui(h,o),h.userData.mimeType=o.mimeType||By(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Zr,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bs,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return mi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Tt.KHR_MATERIALS_UNLIT]){let h=s[Tt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,It)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||Rh.OPAQUE;if(u===Rh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Rh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ge(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],jt)}return r.emissiveTexture!==void 0&&o!==kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ui(h,r),t.associations.set(h,{materials:e}),r.extensions&&xr(s,h,r),h})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return kp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Oy(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=kp(new bt,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?Uy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let x=u[f],g=o[f],p,E=l[f];if(g.mode===si.TRIANGLES||g.mode===si.TRIANGLE_STRIP||g.mode===si.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Bo(x,E):new Xt(x,E),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===si.TRIANGLE_STRIP?p.geometry=Eh(p.geometry,pa):g.mode===si.TRIANGLE_FAN&&(p.geometry=Eh(p.geometry,to));else if(g.mode===si.LINES)p=new Js(x,E);else if(g.mode===si.LINE_STRIP)p=new $s(x,E);else if(g.mode===si.LINE_LOOP)p=new zo(x,E);else if(g.mode===si.POINTS)p=new Vo(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Fy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ui(p,r),g.extensions&&xr(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&xr(s,h[0],r),h[0];let d=new yt;r.extensions&&xr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn($t.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new rr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ui(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ht;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],x=f.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,E=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",E)),l.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let y=0,v=d.length;y<v;y++){let U=d[y],O=f[y],R=m[y],L=x[y],_=g[y];if(U===void 0)continue;U.updateMatrix&&U.updateMatrix();let S=n._createAnimationTracks(U,O,R,L,_);if(S)for(let T=0;T<S.length;T++)p.push(S[T])}let E=new na(r,void 0,p);return Ui(E,s),E})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,ky)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Yr:l.length>1?u=new yt:l.length===1?u=l[0]:u=new Yt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ui(u,r),r.extensions&&xr(n,u,r),r.matrix!==void 0){let h=new ht;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new yt;n.name&&(r.name=s.createUniqueName(n.name)),Ui(r,n),n.extensions&&xr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Ln||d instanceof Wt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];As[r.path]===As.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(As[r.path]){case As.weights:l=Ci;break;case As.rotation:l=Ii;break;case As.translation:case As.scale:l=Pi;break;default:n.itemSize===1?l=Ci:l=Pi;break}let u=s.interpolation!==void 0?Dy[s.interpolation]:Ys,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let m=new l(c[d]+"."+As[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ef(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ii?jh:Uc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zy(i,e,t){let n=e.attributes,s=new Mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new q(c[0],c[1],c[2]),new q(l[0],l[1],l[2])),a.normalized){let u=ef(lo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,c=new q;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let x=ef(lo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Pn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function kp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Qh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return wt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),Ui(i,e),zy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Ny(i,e.targets,t):i})}var Vy=new URL("models/",document.currentScript?.src||document.baseURI),Gy=new Set(["citadine","course","poidslourd"]);function nf(i){let e=new Set;i?.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))}),i?.removeFromParent(),e.forEach(t=>t.dispose())}function Hy(i,e){let t=i.name,n=["Steel","Paint","Glass"].includes(t),s=new Yi({name:t,side:i.side,color:t==="Paint"?e:i.color,specular:n?7829367:1513239,shininess:n?58:14,emissive:t==="Tail"?12651016:t==="Light"?1579547:0});return n&&(s.onBeforeCompile=r=>{r.uniforms.coat={value:t==="Glass"?.29:t==="Steel"?.32:.135},r.fragmentShader=`uniform float coat;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 r=reflect(-normalize(vViewPosition),normal);
     float skyline=smoothstep(-.09,.22,r.y);
     float panel=smoothstep(.88,.97,cos(11.*r.x+2.*r.y))*smoothstep(.2,.48,r.y);
     vec3 sky=mix(vec3(.015,.021,.033),vec3(.29,.44,.62),skyline);
     float edge=1.-abs(dot(normalize(vViewPosition),normal));
     outgoingLight=mix(outgoingLight,sky+vec3(panel)*.43,coat*(.42+.5*edge));
     #include <opaque_fragment>
   `)}),s}function Vp(){let i,e,t=[],n,s;function r(){e?.abort(),e=null,nf(i),i=null,t=[],s=null}async function o(a,c,l){if(r(),!Gy.has(a))return;let u=e=new AbortController;n=performance.now();let h;try{let d=await fetch(new URL(a+".glb",Vy),{signal:u.signal});if(!d.ok)throw Error(d.status);let f=await d.arrayBuffer();if(u.signal.aborted)return;if(h=(await new Rs().parseAsync(f,"")).scene,u.signal.aborted){nf(h);return}let m=h.children.filter(g=>g.name.startsWith("Wheel"));if(m.length!==(a==="poidslourd"?6:4))throw Error("Essieux incomplets");let x=new Map;h.traverse(g=>{if(!g.isMesh)return;let p=g.material;x.has(p)||x.set(p,Hy(p,c)),g.material=x.get(p)}),x.forEach((g,p)=>p.dispose()),i=h,t=m,s=performance.now()-n,l(h)}catch(d){if(u.signal.aborted)return;nf(h),i=null,t=[],console.warn("Mod\xE8le de repli",a,d)}}return{select:o,spin(a){for(let c of t)c.rotation.x=-a/c.position.y},stats:()=>({format:i?"glb":"procedural",loadMs:s,wheels:t.length,rotation:t[0]?.rotation.x}),dispose(){r()}}}function Gp({garage:i,scene:e,car:t,mesh:n,tex:s,basic:r,lit:o,batch:a}){let c=new yt,l=new yt;e.add(l,c);let u=new yt;c.add(u),u.add(t);let h=(m,x,g,p,E)=>{let y=n(new dt(g,p),x,m,0,E,0);return y.rotation.x=-Math.PI/2,y},d=r(16777215,s(256,256,m=>{let x=m.createRadialGradient(128,128,34,128,128,128);for(let[g,p]of[[0,"#020611fa"],[.58,"#020611ba"],[1,"#02061100"]])x.addColorStop(g,p);m.fillStyle=x,m.fillRect(0,0,256,256)}));d.transparent=!0,d.depthWrite=!1,h(c,d,3.55,6.35,.014);let f=r(16777215,s(768,768,m=>{m.fillStyle=i?"#37495b":"#676969",m.fillRect(0,0,768,768);let x=29,g=()=>(x=x*16807%2147483647)/2147483647;for(let p=0;p<85e3;p++)m.fillStyle=p%2?"#ffffff1c":"#00000023",m.fillRect(g()*768,g()*768,2,1.4);if(!i){for(let E of[256,504])m.fillStyle="#ece7cf",m.fillRect(E,141,8,486),m.fillStyle="#edb948",m.fillRect(E-16,141,40,9);let p=m.createRadialGradient(384,384,220,384,384,380);p.addColorStop(0,"#000"),p.addColorStop(1,"#0000"),m.globalCompositeOperation="destination-in",m.fillStyle=p,m.fillRect(0,0,768,768)}}));if(!i)f.transparent=!0,h(c,f,10,10,0).renderOrder=-3;else{let m=r(12972031),x=r(16761667),g=o(1978438);e.background=new He(1385268),h(l,g,28,28,-.19);let p=r(16777215,s(512,512,y=>{let v=y.createLinearGradient(0,0,0,512);for(let[U,O]of[[0,"#07152b"],[.32,"#456285"],[.9,"#15263b"],[1,"#657f96"]])v.addColorStop(U,O);y.fillStyle=v,y.fillRect(0,0,512,512);for(let U=0;U<512;U+=64)y.fillStyle="#081623",y.fillRect(U,0,3,512);y.fillStyle="#fff",y.fillRect(0,453,512,3),y.fillStyle="#d2edff",y.fillRect(10,45,5,337)}));p.map.repeat.x=8,n(new Qt(10,10,6,64,1,!0),p,l,0,2.8),n(new Qt(3.43,3.51,.18,80),g,c,0,-.1),n(new Wo(3.42,80),f,c).rotation.x=-Math.PI/2;for(let[y,v,U]of[[3.46,-.07,m],[3.22,.005,x],[3.1,.005,m],[4.4,-.18,m],[6,-.18,m]])n(new ea(y-.026,y,100),U,y>4?l:c,0,v).rotation.x=-Math.PI/2;for(let y=0;y<48;y++){let v=y*Math.PI/24;n(new Gn(.035,.01,.12),y%4?m:x,c,3.3*Math.sin(v),0,3.3*Math.cos(v)).rotation.y=v}a(l);let E=new xi(12444671,1.6);E.position.set(-4,3,-4),e.add(E)}return{turn:c,mount:u}}function Hp(i,{mesh:e,lit:t,shade:n,batch:s}){let r=new yt,o=new yt,a=new yt,c=t(2241355),l=t(2649270),u=t(13207902),h=t(15220290),d=t(16774879),f=t(16760376),m=t(12175058),x=(O,R,L,_,S,T,z,A)=>{let I=e(new pi(1,16,12),R,O,L,_,S);return I.scale.set(T,z,A),I},g=(O,R,L)=>new q(O,R,L),p=g(0,1,0);function E(O,R,L){O.position.lerpVectors(R,L,.5),O.scale.y=R.distanceTo(L),O.quaternion.setFromUnitVectors(p,L.clone().sub(R).normalize())}function y(O,R,L,_,S){let T=e(new Qt(L*.88,L,1,10),R,O);return _&&E(T,g(..._),g(...S)),T}if(i){for(let S of[-.57,.57]){e(new ti(.322,.029,9,36),c,o,0,.35,S).rotation.y=Math.PI/2;for(let T=0;T<8;T++){let z=T*Math.PI/4;y(o,m,.006,[0,.35,S],[0,.35+Math.sin(z)*.32,S+Math.cos(z)*.32])}}let O=[0,.35,.57],R=[0,.88,.13],L=[0,.34,0],_=[0,.85,-.44];for(let[S,T]of[[O,R],[O,L],[R,L],[R,_],[L,_],[_,[0,.35,-.57]],[_,[0,1.02,-.48]]])y(o,h,.028,S,T);y(o,c,.027,[-.34,1.02,-.48],[.34,1.02,-.48]),x(o,c,0,.89,.13,.14,.05,.17),x(o,h,0,.78,.42,.06,.045,.04)}e(new dt(2.4,i?3.8:2.1),n,o,.07,.057,.16).rotation.x=-Math.PI/2,s(o),r.add(o),x(a,l,0,.26,0,.207,.335,.15),x(a,u,0,.6,0,.08,.105,.08),x(a,u,0,.74,0,.148,.173,.155),x(a,c,0,.783,.045,.154,.147,.14),x(a,i?f:h,0,.86,0,.176,.107,.194),x(a,i?f:h,0,.83,-.129,.161,.025,.128),x(a,h,0,.285,.148,.175,.229,.095),x(a,f,0,.219,.204,.145,.116,.058),x(a,d,0,.245,.262,.074,.013,.008);for(let O of[-.137,.137])x(a,c,O,.34,.102,.018,.196,.042);s(a),r.add(a);let v=[-1,1].map(O=>({side:O,thigh:y(r,c,.094),shin:y(r,l,.068),foot:x(r,d,0,0,0,.081,.061,.14),sleeve:y(r,l,.072),arm:y(r,u,.049),hand:x(r,u,0,0,0,.056,.06,.057)}));function U(O){let R=O*(i?1.42:4.65),L=(i?.98:.89)+.024*Math.sin(2*R);a.position.set(0,L,i?.13:0),a.rotation.x=i?-.49:-.04,a.rotation.y=.07*Math.cos(R);for(let _ of v){let S=_.side,T=R+(S<0?Math.PI:0),z=S*.116,A=i?g(z,.416+.17*Math.sin(T),.17*Math.cos(T)):g(z,.091+.16*Math.max(0,Math.sin(T)),.3*Math.cos(T)),I=g(z,L,i?.13:0),D=I.clone().lerp(A,.5),N=Math.sqrt(Math.max(.003,.438**2-I.distanceToSquared(A)/4));D.addScaledVector(g(0,I.z-A.z,A.y-L).normalize(),N),E(_.thigh,I,D),E(_.shin,D,A),_.foot.position.copy(A),_.foot.position.z-=.055;let w=g(S*.18,L+.416,i?-.09:0),M=g(S*.269,L+.175,i?-.23:-.16*Math.cos(T)),H=i?g(S*.291,1.02,-.48):g(S*.236,L-.041,-.11-.27*Math.cos(T));E(_.sleeve,w,M),E(_.arm,M,H),_.hand.position.copy(H)}}return{root:r,pose:U,bike:i,local:!0}}var _a=new q;function ri(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;_a.copy(e),_a[n]=0,_a.normalize();let l=.5*o/(o+a),u=1-_a.angleTo(i)/c;return Math.sign(_a[t])===1?u*l:a/(o+a)+l+l*(1-u)}var Cs=class i extends Gn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new q,l=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,x=new q,g=.5/o;for(let p=0,E=0;p<h.length;p+=3,E+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:x.set(1,0,0),f[E+0]=ri(x,l,"z","y",r,n),f[E+1]=1-ri(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[E+0]=1-ri(x,l,"z","y",r,n),f[E+1]=1-ri(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[E+0]=1-ri(x,l,"x","z",r,e),f[E+1]=ri(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[E+0]=1-ri(x,l,"x","z",r,e),f[E+1]=1-ri(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[E+0]=1-ri(x,l,"x","y",r,e),f[E+1]=1-ri(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[E+0]=ri(x,l,"x","y",r,e),f[E+1]=1-ri(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var co=new Ts,rf=!1,Wp=[];co.onStart=()=>rf=!0;co.onLoad=()=>{rf=!1,Wp.splice(0).forEach(i=>i())};var va=()=>new Promise(i=>rf?Wp.push(i):i()),Wy=new URL("../../assets/vegetation/",document.currentScript?.src||document.baseURI),Ma={pine:{file:"veg_sapin_01",ratio:327/512,alpha:.5},birch:{file:"veg_bouleau_01",ratio:292/512,alpha:.45},flowers:{file:"veg_fleurs_sauvages_01",ratio:256/130,alpha:.4}},Is=i=>!!i&&i.map==="europe"&&(i.from==="stockholm"&&i.to==="oslo"||i.from==="oslo"&&i.to==="stockholm"),ya=null;function of(i,e=4){if(ya)return ya;let t=new ni(co);ya={};for(let[n,s]of Object.entries(Ma)){let r=new kt({color:16777215,side:Et,alphaTest:s.alpha,visible:!1});t.load(new URL(s.file+".webp",Wy).href,o=>{o.colorSpace=It,o.anisotropy=e,r.map=o,r.visible=!0,r.needsUpdate=!0},void 0,()=>{let o=i[n];o&&o.map&&(r.map=o.map,r.alphaTest=o.alphaTest||.5,r.visible=!0,r.needsUpdate=!0)}),ya[n]=r}return ya}function _r(i,e,t){let n=Math.sin(i*.017+e*1.9+t%97),s=Math.sin(i*.0061+e*.7+t%13);return Math.min(1,Math.max(0,.5+.38*n+.3*s))}var Xy=new URL("../../assets/terrain/",document.currentScript?.src||document.baseURI),Nc=null;function Ni(i=4){if(Nc)return Nc;let e=new ni(co),t=new Map;function n(o,a){if(!t.has(o)){let l=[];t.set(o,l),e.load(new URL(o+".webp",Xy).href,u=>{u.colorSpace=It,u.wrapS=u.wrapT=Jt,u.anisotropy=i,t.set(o,u),l.forEach(h=>h(u))},void 0,()=>l.forEach(u=>u(null)))}let c=t.get(o);Array.isArray(c)?c.push(a):a(c)}function s(o,a,c,l=!1){let u=new(l?pn:kt)({color:c,side:Et});return n(o,h=>{h&&(u.map=h,u.color.setHex(a),u.needsUpdate=!0)}),u}function r(o,a,c=!0,l=16777215){let u=new kt({color:l,side:Et,alphaTest:a,visible:!1,polygonOffset:c,polygonOffsetFactor:-1,polygonOffsetUnits:-4});return n(o,h=>{h&&(u.map=h,u.visible=!0,u.needsUpdate=!0)}),u}return Nc={meadow:s("herbe",16777215,6261300),gravel:s("gravier",11643028,9077363),concrete:s("beton",16777215,9276810,!0),concreteDark:s("beton",9211024,6184544,!0),rock:s("roche",16777215,8222833,!0),edgeGravel:r("bord",.35,!0,11643028),edgeGrass:r("lisiere",.35),tufts:r("touffes",.4,!1)},Nc}var is={from:812,to:884,top:10};function Xp(i){let e=i<is.from?is.from-i:i>is.to?i-is.to:0;if(e>=44)return 0;let t=1-e/44;return t*t*(3-2*t)}function ba(i,e,t,n,s=4){let r=i.geometry.attributes.uv,o=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let a=0;a<6;a++)for(let c=0;c<4;c++){let l=a*4+c;r.setXY(l,r.getX(l)*o[a][0]/s,r.getY(l)*o[a][1]/s)}return i}var qy=new URL("../../assets/architecture/",document.currentScript?.src||document.baseURI),Fc=null;function qp(i=2){if(Fc)return Fc;let e=new ni(co);function t(s,r,o=16777215){let a=new pn({color:r});return e.load(new URL(s+".webp",qy).href,c=>{c.colorSpace=It,c.wrapS=c.wrapT=Jt,c.anisotropy=i,a.map=c,a.color.setHex(o),a.needsUpdate=!0}),a}let n=s=>new pn({color:s});return Fc={walls:[{m:t("falun",8666159),size:2.6},{m:t("blanc",14144712),size:2.2},{m:t("ocre",13278034),size:2.6},{m:t("naturel",7823949),size:2.4}],roofs:[{m:t("toit_noir",4342596),size:2.4},{m:t("toit_rouge",8999485),size:2.4}],stone:{m:t("pierre",8683639),size:2.2},render:{m:t("enduit",15131611),size:3},trim:n(15921126),glass:n(2832968)},Fc}function Yp(i,e){let t=i.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,t.getX(n)/e,t.getY(n)/e);return i}var Yy=new URL("../../assets/water/",document.currentScript?.src||document.baseURI),ns=null,Zy=new He(16777215),sf={day:new He(15003377),night:new He(2306634),rain:new He(11187384)};function Oc(i=4){if(ns)return ns;let e=new ni(co);function t(r,o,a,c=!0){return e.load(new URL(r+".webp",Yy).href,l=>{l.colorSpace=It,c&&(l.wrapS=l.wrapT=Jt),l.anisotropy=i,o.map=l,a!=null&&o.color.setHex(a),o.visible=!0,o.needsUpdate=!0},void 0,void 0),o}let n=(r,o,a)=>t(r,new kt({color:o,side:Et,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-a}),16777215),s=t("eau_lac",new kt({color:6125184,transparent:!0,opacity:.9,side:Et}),null);return ns={water:s,wetSand:n("sable_humide",10391934,2),gravel:n("berge_gravier",5985872,4),rock:n("berge_roche",7040100,6),reeds:t("roseaux",new kt({color:14212296,side:Et,alphaTest:.45,visible:!1}),null,!1),update(r,o={}){let a=o.darkness||0,c=o.cloud||0,l=o.rain||0;s.map&&s.map.offset.set(r*.006%1,r*(.018+.02*l)%1),s.color.copy(sf.day).lerp(sf.rain,Math.max(l,c*.5)).lerp(sf.night,a*.85);let u=1-.5*a-.18*c;for(let h of[ns.wetSand,ns.gravel,ns.rock,ns.reeds])h.color.copy(h.map?Zy:h.userData.average||=h.color.clone()).multiplyScalar(h===ns.reeds?.85*u:u)}},ns}var Ky=new URL("models/trafic/",document.currentScript?.src||document.baseURI),$y=["fourgon","citadine","monospace","berline","pickup","camionnette"],Jy=null;function jy(i){let e=new Map,t=new Rs,n=s=>{if(s.map)return new pn({map:s.map,side:Et});let r=s.color.getHex();return e.has(r)||e.set(r,new pn({color:s.color,side:Et})),e.get(r)};return Promise.all($y.map(s=>t.loadAsync(new URL(s+".glb",Ky).href).then(r=>{let o=r.scene;return o.traverse(a=>{if(!a.isMesh)return;let c=a.material,l=c.map?.image;if(i&&l?.width>i){let u=document.createElement("canvas");u.width=u.height=i;let h=u.getContext("2d");h&&(h.drawImage(l,0,0,i,i),c.map.image=u,c.map.needsUpdate=!0)}a.material=n(c),(a.material.map!==c.map||!c.map)&&c.dispose()}),o}).catch(r=>(console.warn("Trafic : mod\xE8le de repli",s,r),null))))}function Zp({textureLimit:i,visibleCars:e=()=>1/0,contact:t=()=>null,scene:n,mesh:s,box:r,batch:o,lit:a,basic:c,X:l,Y:u,yaw:h,shade:d}){let f=a(1647409),m=c(3491928),x=c(16774847),g=c(16724521),p=[13884127,2315929,16760118,11870776,2774099,15066843].map((R,L)=>{let _=new yt,S=a(R),T=L===5||L===0,z=(A,I,D,N,w,M,H)=>s(new Cs(N,w,M,1,H),A,_,0,I,D);z(S,.66,0,1.88,.82,4.2,.19),z(m,1.19,.18,1.72,T?1.06:.68,T?3.62:2.81,.29),z(S,T?1.8:1.52,.23,1.67,.18,T?3.4:2.23,.09),T&&z(S,1.38,.88,1.8,1.13,2.4,.11);for(let A of[-1,1]){for(let I of[-1.34,1.34])s(new Qt(.34,.34,.23,12),f,_,A*.87,.34,I).rotation.z=Math.PI/2;r(_,x,A*.61,.75,-2.1,.48,.14,.05),r(_,g,A*.61,.75,2.1,.48,.17,.05)}return r(_,f,0,.49,-2.11,.94,.18,.04),s(new dt(5,8),d,_,0,.09,0).rotation.x=-Math.PI/2,o(_),n.add(_),_}),E=p.map(R=>R.children.filter(L=>L.material!==d)),y=p.map(R=>R.children.find(L=>L.material===d)),v=null;function U(R){R.forEach((L,_)=>{if(!L)return;if(L.userData.lights)return p[_].add(L),void(p[_].userData.model=L);let S=new Mn().setFromObject(L),T=S.max.x-S.min.x,z=S.max.y-S.min.y,A=[],I=S.min.y+z*.42,D=S.min.y+z*.54,N=new q,w=S.max.z,M=S.min.z;L.updateMatrixWorld(!0),L.traverse(H=>{if(!H.isMesh)return;let F=H.geometry.attributes.position;for(let C=0;C<F.count;C++)N.fromBufferAttribute(F,C).applyMatrix4(H.matrixWorld),!(N.y<I||N.y>D||Math.abs(N.x)<T*.12||Math.abs(N.x)>T*.3)&&(w=Math.min(w,N.z),M=Math.max(M,N.z))});for(let[H,F,C]of[[x,w-.015,Math.PI],[g,M+.015,0]])for(let B of[-1,1]){let W=s(new dt(.24,.08),H,L,B*T*.22,(I+D)/2,F);W.rotation.y=C,W.visible=!1,A.push(W)}L.userData.lights=A,L.visible=!1,p[_].add(L),p[_].userData.model=L})}let O=p.map(()=>null);return(R,L,_={},S)=>{if(S){let A=S.filter(I=>I.s>R-12&&I.s<R+235&&I.s<1490).sort((I,D)=>Math.abs(I.s-R)-Math.abs(D.s-R)).slice(0,Math.min(p.length,e()));for(let I=0;I<O.length;I++)A.includes(O[I])||(O[I]=null);for(let I of A)O.includes(I)||(O[O.indexOf(null)]=I)}else O.fill(null);let T=Is(L),z=t()||d;for(let A of y)A&&A.material!==z&&(A.material=z);T&&!v&&(v=new Promise(A=>setTimeout(A)).then(va).then(()=>Jy||=jy(i?.())).then(U)),p.forEach((A,I)=>{let D=A.userData.model,N=!!(T&&D);if(D&&D.visible!==N){D.visible=N;for(let H of E[I])H.visible=!N}if(N)for(let H of D.userData.lights)H.visible=!!(_.night||_.tunnel);if(S){let H=O[I];if(A.visible=!!H,!H)return;let F=H.s,C=(l(F+1)-l(F-1))/2;A.position.set(l(F)+H.u,u(F)+H.rise+.05,-F),A.rotation.set((u(F+1)-u(F-1))*.5*H.ts,Math.atan2(-C*H.ts-H.tu,H.ts),0,"YXZ");return}let w=I<4,M=w?R+((I*104+L.seed%83+52-1.83*R)%416+416)%416-20:R+58+(I-4)*105+19*Math.sin(R/115+I);A.visible=L.map!=="alsace"&&M-R<235&&M<1490,A.visible&&(A.position.set(l(M)+(w?-1.84:1.82),u(M)+.05,-M),A.rotation.set((u(M+1)-u(M-1))*(w?-.5:.5),h(M)+(w?Math.PI:0),0,"YXZ"))})}}function Kp({mesh:i,box:e,basic:t,lit:n,tex:s,signs:r,X:o,Y:a,ground:c,waterLevel:l,yaw:u,pilotInfra:h=()=>null,lanes:d=()=>null,tunnelStart:f=()=>812,paved:m=()=>!1}){let x=n(8556956),g=n(12236200),p=n(3622231),E=t(16774588),y=n(1397635),v=n(13055271),U=t(16446167),O=n(6842726);function R(_,S,T,z,A,I,D,N){let w=t(16777215,s(512,128,M=>{M.fillStyle=N,M.fillRect(0,0,512,128),M.strokeStyle="#fff",M.lineWidth=7,M.strokeRect(7,7,498,114),M.fillStyle="#fff",M.font="bold 80px sans-serif",M.textAlign="center",M.fillText(S,256,92,470)}));r.add(w),i(new dt(I,D),w,_,T,z,A)}function L(_,S,T,z,A=!1){let I=new yt;_.add(I);let D=d(),N=D?S===383&&!A?14:D.edge(S)-4:0;I.position.set(o(S)+N,a(S),-S),I.rotation.y=A?0:u(S),I.rotation.x=(a(S+2)-a(S-2))/4;let w=T==="station",M=T==="peage",H=w?"STATION":M?"P\xC9AGE":"P   PARKING",F=A?38:12;if(!m()){let C=[],B=[],W=[];for(let he=-F;he<=F;he+=2){let Q=C.length/3;for(let de of[4,16])C.push(o(S+he)+de,a(S+he)+.052,-S-he),W.push(de,he);Q&&B.push(Q-2,Q-1,Q,Q-1,Q+1,Q)}let $=new bt;$.setAttribute("position",new it(C,3)),$.setAttribute("uv",new it(W,2)),$.setIndex(B),$.computeVertexNormals(),i($,O,_)}for(let C=0;C<6;C++)e(I,U,12,.07,10-C*4,6,.02,.1);if(w||M){let C=M?D?10:0:10,B=M?11:10;e(I,w?v:y,C,5.95,0,B,.64,9),e(I,U,C,5.67,0,B+.03,.09,9.04);for(let W of[-1,1]){let $=M?C+W*4.85:10;e(I,g,$,2.8,W*3,.38,5.6,.38),e(I,E,C+W*2,5.6,0,1.3,.07,5),e(I,w?v:y,$,1,W*3,M?1.32:1.1,2,1.5),e(I,p,$,1.54,W*3,M?1.35:1.14,.63,1.52),e(I,U,$,1.56,W*3+.78,.77,.34,.05)}R(I,H,C,6.3,4.55,5,1.16,w?"#b32c20":"#11558b")}else for(let C of[-1,1]){e(I,y,12,.69,C*6,4,.83,1.94),e(I,p,12,1.3,C*6,2.61,.62,1.81);for(let B of[10.7,13.3])i(new Qt(.38,.38,2,12),p,I,B,.4,C*6).rotation.x=Math.PI/2}if(A){e(I,x,13.8,1.55,10,.12,3.1,.12),R(I,H,13.8,3.2,10,3.2,.9,"#12548c");return}e(I,x,5.6,1.55,8,.12,3.1,.12),R(I,z?"ARRIV\xC9E":H,5.6,3.2,8,2.85,.85,"#12548c")}return function(S,T,z,A){let I=A.map==="alsace";A.pump!=null&&T===Math.floor(A.pump/100)*100&&L(S,A.pump,"station",!1,!0);for(let w of[375,750,1125,1500])T===Math.floor((w+8)/100)*100&&(!I&&["peage","parking"].includes(A.game)?L(S,w+8,A.game,w===1500):w===1500&&R(S,A.b.name,o(w+8)+(d()?.edge(w+8)??3.6),a(w+8)+2.5,-w-8,3.8,1,"#117057"));if(!d()&&(T===100||T===1e3)){let w=T+56,M=new yt;S.add(M),M.position.set(o(w),a(w),-w),M.rotation.y=u(w),m()||e(M,O,-12,.014,0,16,.05,5.8);for(let H=0;H<4;H++)e(M,U,-5.7,.055,H*1.3-2,.35,.03,.69);e(M,x,-5,1.48,5,.12,3,.12),R(M,I?"\u2190 Parc":"\u2190 Centre",-5,3,5,2.76,.81,"#155185")}let D=h(A),N=(w,M,H,F,C,B,W,$)=>{let he=e(w,D?M===p?D.concreteDark:D.concrete:M,H,F,C,B,W,$);return D&&D.tile(he,B,W,$,3),he};if(T===500){let w=T+48,M=a(w);for(let H of[-1,1]){N(S,g,o(w)+H*(d()?d().edge(w,H)+3:7),M+2,-w,2.5,10,7),e(S,x,o(w),M+9,-w+H*4.4,108,.18,.19);for(let F=-43;F<44;F+=3)e(S,x,o(w)+F,M+8.37,-w+H*4.4,.13,1.29,.13)}N(S,g,o(w),M+7,-w,108,1.5,9),N(S,p,o(w),M+6.32,-w,95,.5,6),R(S,A.road||"\u2191",o(w),M+7,-w+4.54,5.7,1.37,"#12684f")}if(T===Math.floor(f()/100)*100&&!I)for(let w=f();w<f()+72;w+=4){let M=new yt;S.add(M),M.position.set(o(w),a(w),-w),M.rotation.order="YXZ",M.rotation.y=u(w),M.rotation.x=(a(w+2)-a(w-2))/4;for(let H of[-1,1])N(M,g,H*5.61,1.45,0,1,6,5.6),e(M,U,H*5.08,1.26,0,.08,.19,5.6),N(M,p,H*4.46,5.45,0,1.4,4,5.6).rotation.z=H*.72,w%12===0&&e(M,E,H*3.22,5.57,0,.26,.23,2.4);N(M,g,0,7.24,0,8.5,1.88,5.6)}if(z.kind==="coast")for(let w=0;w<3;w++){let M=T+18+w*28,H=o(M)+A.side*(38+w*22),F=l?.(M)??c(M,A.side*40);e(S,y,H,F+.48,-M,5,1,1.6),e(S,x,H,F+4,-M,.08,8,.08);let C=new di;C.moveTo(0,1),C.lineTo(0,8),C.lineTo(3,1),i(new Ss(C),U,S,H,F,-M)}}}function $p({scene:i,sky:e,sun:t,ambient:n,road:s,terrain:r,rnd:o}){let a=[];for(let E=0;E<460;E++){let y=o()*26-13,v=o()*26,U=3-o()*28;a.push(y,v,U,y+.034,v-.42,U+.05)}let c=new bt;c.setAttribute("position",new it(a,3));let l=new Js(c,new bs({color:14806271,transparent:!0,opacity:.46,depthWrite:!1}));i.add(l);let u=new He(16756605),h=new He(2702696),d=new He(16777215),f=new He(8690075),m=new He(9478055),x={value:0};s.onBeforeCompile=E=>{E.uniforms.beam=x,E.fragmentShader=`uniform float beam;
`+E.fragmentShader.replace("#include <opaque_fragment>",`
      float cone = smoothstep(0.06,0.22,vMapUv.x)*(1.0-smoothstep(0.9,1.0,vMapUv.x));
      outgoingLight += vec3(.105,.092,.066)*cone*beam*(1.0-smoothstep(6.0,45.0,gl_FragCoord.z/gl_FragCoord.w));
      #include <opaque_fragment>
    `)};let g={darkness:0,cloud:0,rain:0},p=(E,y,v,U=0)=>{let O=E/1500,R=y.map==="alsace",L=Math.cos(O*Math.PI*2),_=$t.smoothstep(-L,.06,.93),S=1-$t.smoothstep(Math.abs(L+.15),.01,.57),T=y.parts[Math.min(14,Math.floor(E/100))].zone,z=(y.seed%4+Math.floor((E+85)/475))%4,A=Math.min(1,Math.abs((E+85)%475-237.5)<157?1:(237.5-Math.abs((E+85)%475-237.5))/80),I=z?A:0,D=!R&&E-U>=810&&E-U<883,N=z===3?A:0;l.visible=z===2&&!D&&A>.02,l.material.opacity=.45*A,l.position.copy(v.position),l.position.y-=8+E*.64%8;let w=D?.73:0;t.intensity=2.1*(1-.83*_)*(1-.66*I)*(1-w),t.color.setHex(16772548).lerp(u,S),t.position.x=-6+O*12,n.intensity=1.94-.84*_-.22*I,n.color.copy(d).lerp(h,_*.56),e.material.color.copy(d).lerp(u,S*.69).lerp(m,I*.65).lerp(h,_),i.fog.color.copy(f).lerp(u,S*.38).lerp(m,I).lerp(h,_),i.fog.density=.0044+.0016*I+.005*N+(T==="alpes"?7e-4:0);for(let M of r)M.color.copy(M.userData.dayColor||=M.color.clone()).multiplyScalar(1-.55*_-.2*I);return s.color.copy(d).multiplyScalar(1-.58*_-.31*I),x.value=Math.max(_,w),g.darkness=_,g.cloud=I,g.dusk=S,g.fog=N,g.shelter=R?0:$t.smoothstep(E-U,805,814)*(1-$t.smoothstep(E-U,878,888)),g.rain=z===2?A:0,{weather:["soleil","nuages","pluie","brouillard"][z],night:_>.5,tunnel:D}};return p.light=g,p}var Qy={course:{body:[[-2.25,.68,.44,.49],[-2.08,.91,.59,.56],[-1.42,1.02,.81,.65],[-.9,.97,.72,.72],[.18,.92,.72,.75],[.86,1.01,.8,.82],[1.44,1.06,.92,.83],[2.06,1,.85,.82],[2.22,.91,.76,.76]],roof:[[-1.14,.83,.68],[-.37,.7,1.17],[-.12,.69,1.23],[.52,.68,1.22],[1.34,.74,.85]],belt:.71},porsche:{body:[[-2.24,.68,.45,.48],[-2.04,.91,.71,.56],[-1.52,1,.88,.62],[-.95,.94,.79,.78],[.25,.93,.8,.79],[1.38,1.04,.93,.87],[1.85,.99,.86,.85],[2.2,.83,.72,.76]],roof:[[-1.05,.82,.74],[-.45,.73,1.19],[.04,.7,1.34],[.49,.71,1.33],[.91,.73,1.24],[1.69,.79,.83]],belt:.77},police:{body:[[-2.17,.82,.83,.86],[-1.98,.96,.93,.92],[-1.18,.99,1,.99],[.65,.98,1.03,1.02],[1.61,1,1.13,1.1],[2.16,.9,1.02,1.01]],roof:[[-1.24,.86,.98],[-.42,.77,1.53],[-.17,.76,1.56],[1.25,.77,1.54],[1.86,.88,1.05]],belt:1},taxi:{body:[[-2.23,.81,.76,.83],[-1.97,.94,.91,.91],[-1,.97,.98,.98],[1.07,.97,1,1],[1.68,.97,1.02,1.02],[2.22,.86,.94,.96]],roof:[[-1.17,.85,.98],[-.43,.74,1.49],[.01,.73,1.54],[.87,.74,1.51],[1.63,.85,1]],belt:.97},quatrequatre:{body:[[-2.1,.94,1.12,1.12],[-1.9,1,1.16,1.2],[-.81,1,1.18,1.19],[1.84,1,1.18,1.19],[2.05,.95,1.18,1.17]],roof:[[-.93,.89,1.18],[-.54,.87,1.83],[1.8,.87,1.83],[2,.89,1.18]],belt:1.16}};function Jp(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,mesh:a,root:c,piece:l,tube:u,color:h,blue:d,amber:f,ivory:m,label:x,plate:g,shade:p,basic:E,tex:y}=e,v=i==="course",U=i==="porsche",O=v||U,R=i==="quatrequatre",L=i==="police",_=i==="taxi",S=E(16776160),T=h(3159875),z=(C,B,...W)=>a(new qi(new Ri(W.map($=>new q(...$))),Math.max(4,W.length*3),B,5),C,c),A=(C,B,W,$,he,Q,de)=>{let we=a(new pi(1,16,10),C,c,B,W,$);return we.scale.set(he,Q,de),we},{body:I,roof:D,belt:N}=Qy[i]||{belt:1.05},w=I?.[0][0]??-2.2,M=I?.at(-1)[0]??2.23;function H(C,B){let W=new bt,$=[],he=[],Q=[],de=C[0].length;C.forEach((we,Fe)=>we.forEach(([Se,tt,ct],K)=>{$.push(Se,tt,ct),Q.push(Fe/(C.length-1),(tt-N)/.65);let Ie=Fe*de+K,Me=Fe*de+(K+1)%de;Fe&&he.push(Ie-de,Ie,Me,Me,Me-de,Ie-de)}));for(let we=1;we<de-1;we++){let Fe=$.length/3-de;he.push(0,we,we+1,Fe,Fe+we+1,Fe+we)}W.setAttribute("position",new it($,3)),W.setAttribute("uv",new it(Q,2)),W.setIndex(he),W.computeVertexNormals(),a(W,B,c)}if(I){H(I.map(([B,W,$,he])=>{let Q=[[0,he],[W*.67,he],[W*.88,$],[W*.98,$-.045],[W,$-.14],[W*.978,.35],[W*.91,.2],[0,.2]];return Q.concat(Q.slice(1,-1).reverse().map(([de,we])=>[-de,we])).map(([de,we])=>[de,we,B])}),t),H(D.map(([B,W,$])=>[[-.882,N-.08,B],[-W,$-.05,B],[0,$,B],[W,$-.05,B],[.882,N-.08,B]]),n);let C=D.slice(1,-1);H(C.map(([B,W,$])=>[[-W-.02,$-.065,B],[-W,$+.006,B],[0,$+.045,B],[W,$+.006,B],[W+.02,$-.065,B],[0,$-.045,B]]),t),a(new dt(5,8),p,c,0,.035,0).rotation.x=-Math.PI/2,a(new dt(.56,.13),g,c,0,.43,M+.014),l(s,0,.245,M,1.75,.12,.1);for(let B of[-1,1]){let W=D.map(([$,he,Q])=>[B*he,Q-.045,$]);z(t,.046,...W),z(t,O?.06:.095,W.at(-2),[B*.87,N+.04,D.at(-1)[0]]),l(o,B*.64,N-.135,M,.43,.105,.065),z(s,.032,[B*.84,N+.08,-.64],[B*1.1,N+.14,-.59]),A(t,B*1.11,N+.16,-.59,.145,.075,.096)}}let F=v?.33:U?.36:R?.86:L?.62:_?.63:.65;if(l(s,0,.235,w,1.77,.092,.13),l(s,0,F,w,v?1.18:U?.84:R?1.06:L?1.23:_?.86:.99,O?.18:.39,.085),R){for(let C=-3;C<=3;C++)l(t,C*.145,.86,w-.05,.055,.39,.026);u(s,0,1.03,2.2,.45,.32).rotation.x=Math.PI/2,u(r,0,1.03,2.37,.27,.04).rotation.x=Math.PI/2;for(let C of[-.35,.61,1.58])l(s,0,1.92,C,1.87,.075,.085)}else{for(let C=-1;C<=1;C++)l(O?T:r,0,F+C*(O?.04:.088),w-.048,O?.72:.81,.015,.017);O||(l(r,0,F,w-.075,.151,.151,.049).rotation.z=_?0:Math.PI/4)}if(v){l(s,0,.64,2.23,1.81,.22,.05);for(let C=0;C<6;C++)l(s,0,.85,1.43+C*.085,.99,.055,.04);l(t,0,.85,2.1,1.97,.052,.17)}if(U&&l(o,0,.69,2.22,1.62,.052,.035),_&&(l(f,0,1.69,.12,.68,.22,.28),x("TAXI",0,1.69,.265,.61,.17,"#a56508"),x("TAXI",0,1.69,-.025,.61,.17,"#a56508").rotation.y=Math.PI),L){l(s,0,1.64,.11,1.45,.06,.26);for(let B of[-1,1])l(d,B*.47,1.725,.11,.48,.14,.24);x("POLICE",0,.83,2.2,1.1,.23,"#133877"),l(d,0,.976,-1.62,1.26,.017,.61).rotation.x=-.082;let C=x("POLICE",0,1.006,-1.62,1.08,.32,"#133877");C.rotation.order="YXZ",C.rotation.y=Math.PI,C.rotation.x=-1.49}for(let C of[-1,1]){if(U||R){let $=U?-2.045:w;U&&(A(t,C*.723,.687,$+.235,.211,.139,.318).rotation.x=.29),A(s,C*.73,.85-(U?.114:0),$,.174,.154,.086).rotation.x=U?.62:0,A(S,C*.73,.85-(U?.091:0),$-.043,.141,.129,.072).rotation.x=U?.62:0}else if(v){A(s,C*.75,.59,-1.95,.122,.07,.35).rotation.x=-.32,z(S,.026,[C*.66,.55,-2.16],[C*.79,.645,-1.94],[C*.84,.71,-1.74]);for(let $ of[.58,.83])A(o,C*$,.665,2.264,.098,.094,.035);A(s,C*.963,.595,.72,.066,.148,.315).rotation.x=-.39,z(t,.032,[C*.965,.395,.38],[C*1.011,.545,.77],[C*1.025,.755,.992])}else if(z(s,.086,[C*.39,.79,w-.042],[C*.768,.806,w+.012],[C*.945,.87,w+.244]),z(S,.038,[C*.398,.79,w-.124],[C*.758,.815,w-.062],[C*.93,.898,w+.157]),L)for(let $=0;$<3;$++)l(S,C*(.63+$*.075),.653,w-.063,.031,.27,.027).rotation.z=-C*.19,l(o,C*(.59+$*.096),.912,M+.047,.058,.176,.039).rotation.z=-C*.2;l(s,C*.718,.394,w+.016,.322,.194,.11),O&&A(s,C*.72,.305,M+.053,.143,.078,.073);let B=I?R?1.008:v?.946:U?.95:.987:1.002;l(s,C*B,.287,0,.088,.093,2.12);let W=O?.54:.17;z(s,.035,[C*.89,N,W],[C*(R?.88:.747),R?1.82:O?1.205:1.5,W-.095]);for(let $ of O?[.53]:[.16,1])l(r,C*B,N-.16,$-.17,.057,.046,.2),z(T,.009,[C*B,N-.094,$],[C*B,.598,$],[C*(B-.02),.34,$-.09]);if(L||_){let $=E(16777215,y(512,96,he=>{he.fillStyle=L?"#123776":"#f5bb18",he.fillRect(0,0,512,96),he.fillStyle=L?"white":"#15191f",he.font="900 italic 71px sans-serif",he.textAlign="center",he.fillText(L?"POLICE":"TAXI",256,74);for(let Q=0;Q<4;Q++)he.fillStyle=L?["#0c69b6","white","#ea2538","#0c69b6"][Q]:"#15191f",he.fillRect(10+Q*22,0,21,96),he.fillRect(411+Q*22,0,21,96)}));a(new dt(2.07,.367),$,c,C*1.004,.692,0).rotation.y=C*Math.PI/2}}}var af=4.7,Bc="#73d700",ev="#5aa800";var kc="#ff6900";function jp(i,e,t){let{paint:n,glass:s,black:r,chrome:o,led:a,plate:c,shade:l,mesh:u,basic:h,tex:d}=i,f=af,m=2.46,x=m/2,g=-f,p=f,E=.5,y=.62,v=[g+2.05,p-2.35,p-1.2],U=.42,O=1.12,R=2.02,L=3.14,_=3.45,S=h(16777215,d(256,64,(ie,Le,me)=>{let V=ie.createLinearGradient(0,0,0,me);V.addColorStop(0,"#2a3540"),V.addColorStop(.35,"#0d1319"),V.addColorStop(1,"#06090c"),ie.fillStyle=V,ie.fillRect(0,0,Le,me),ie.fillStyle="rgba(255,255,255,0.06)";for(let P=20;P<Le;P+=90)ie.beginPath(),ie.moveTo(P,0),ie.lineTo(P+30,0),ie.lineTo(P+10,me),ie.lineTo(P-20,me),ie.closePath(),ie.fill()})),T=n,z=t(8839199),A=t(791064),I=t(1118999),D=t(13094097),N=t(6120813),w=t(16738560),M=h(16054527),H=h(16753178),F=(ie,Le,me,V,P,te,le,J=.04,ee=e)=>u(new Cs(P,te,le,2,J),ie,ee,Le,me,V),C=(ie,Le,me,V,P,te,le=0)=>{let J=u(new dt(P,te),ie,e,Le,me,V);return J.rotation.y=le,J},B=(ie,Le,me,V,P,te,le=32)=>{let J=u(new Qt(P,P,te,le),ie,e,Le,me,V);return J.rotation.z=Math.PI/2,J};F(T,0,(O+_)/2,0,m,_-O,2*f,.3);let W=O-U+.04,$=(O+U)/2-.02,he=[[g,v[0]-y],[v[0]+y,v[1]-y],[v[2]+y,p]];for(let[ie,Le]of he)F(T,0,$,(ie+Le)/2,m-.02,W,Le-ie,.12);F(r,0,.78,0,m-.3,.72,2*f-.4,.05),F(z,0,_+.1,.35,2.04,.26,2*f-2.2,.12),F(z,0,_-.02,g+.55,2.2,.16,.9,.08);let Q=4.45,de=U,we=R,Fe=1e3/(2*Q),Se=Math.round((we-de)*Fe);function tt(ie,Le){return d(1e3,Se,(me,V,P)=>{let te=Te=>(ie?Q-Te:Te+Q)*Fe,le=Te=>(we-Te)*Fe;me.fillStyle=Bc,me.fillRect(0,0,V,P),me.fillStyle=ev,me.fillRect(0,le(U+.09),V,P),me.strokeStyle="rgba(20,60,0,0.55)",me.lineWidth=3;let J=3,ee=v[0]+y+.25,fe=v[1]-y-.25,se=(fe-ee)/J;for(let Te=0;Te<J;Te++){let ye=ee+Te*se+.06,Ce=ee+(Te+1)*se-.06,Oe=Math.min(te(ye),te(Ce));me.beginPath(),me.roundRect(Oe,le(1.32),Math.abs(te(Ce)-te(ye)),le(U+.14)-le(1.32),10),me.stroke(),me.fillStyle="rgba(20,60,0,0.5)",me.fillRect(Oe+Math.abs(te(Ce)-te(ye))/2-14,le(.78),28,6)}me.fillStyle=kc,me.beginPath(),me.moveTo(te(g+.1),le(1.3)),me.quadraticCurveTo(te(g+1.3),le(1.05),te(v[0]-y-.05),le(.5)),me.lineTo(te(v[0]-y-.05),le(U)),me.lineTo(te(g+.1),le(U)),me.closePath(),me.fill();let be=(Te,ye)=>{let Ce=(Je,Ve)=>[te(Te+Je),le(Ve)],Oe=[Ce(-.6*ye,2),Ce(-.05*ye,2),Ce(.42*ye,1.3),Ce(.66*ye,1.5),Ce(.7*ye,.84),Ce(.04*ye,.9),Ce(.22*ye,1.1),Ce(-.28*ye,1.72)];me.beginPath(),Oe.forEach(([Je,Ve],at)=>at?me.lineTo(Je,Ve):me.moveTo(Je,Ve)),me.closePath(),me.fill()};if(be(v[1]-.15,-1),be(v[1]+.75,-1),me.strokeStyle="#ffffff",me.lineWidth=6,me.beginPath(),me.moveTo(te(v[0]+y+.35),le(U+.12)),me.quadraticCurveTo(te(v[0]+.1),le(1.62),te(g+1.42),le(1.96)),me.stroke(),Le){let Te=g+.32,ye=g+1.27,Ce=Math.min(te(Te),te(ye)),Oe=Math.abs(te(ye)-te(Te));me.fillStyle=Bc,me.fillRect(Ce,le(1.45),Oe,le(U+.12)-le(1.45)),me.fillStyle=kc,me.beginPath(),me.moveTo(Ce,le(U+.12)),me.lineTo(Ce+Oe,le(U+.12)),me.lineTo(Ce+Oe,le(.8)),me.quadraticCurveTo(Ce+Oe*.5,le(.92),Ce,le(1.22)),me.closePath(),me.fill(),me.strokeStyle="rgba(10,25,0,0.8)",me.lineWidth=4,me.strokeRect(Ce,2,Oe,le(U+.12)-2),me.beginPath(),me.moveTo(Ce+Oe/2,2),me.lineTo(Ce+Oe/2,le(U+.12)),me.stroke()}me.fillStyle="#ffffff",me.font="900 92px Arial, Helvetica, sans-serif",me.textBaseline="alphabetic",me.textAlign="center",me.fillText("FLIXBUS",te(-.65),le(1.36),440),me.globalCompositeOperation="destination-out";for(let Te of v)me.beginPath(),me.arc(te(Te),le(E),y*Fe,0,Math.PI*2),me.fill();v[2]-v[1]<2*y+.4&&me.fillRect(te(v[1])<te(v[2])?te(v[1]):te(v[2]),le(E),Math.abs(te(v[2])-te(v[1])),P),me.globalCompositeOperation="source-over"})}let ct=(ie,Le)=>{let me=h(16777215,tt(ie,Le));return me.transparent=!1,me.alphaTest=.5,me},K=we-de,Ie=(we+de)/2;C(ct(!0,!0),x+.012,Ie,0,2*Q,K,Math.PI/2),C(ct(!1,!1),-x-.012,Ie,0,2*Q,K,-Math.PI/2);for(let ie of[-1,1]){let Le=ie*(x+.014);C(S,Le,(R+L)/2,.02,2*Q-.12,L-R,ie*Math.PI/2),F(D,ie*(x+.012),R-.015,.02,.012,.03,2*Q-.12,.005)}C(A,x+.016,(1.45+R)/2,g+.795,.9,R-1.45,Math.PI/2);let Me=g-.012,Ae=C(s,0,2.38,Me-.05,m-.16,1.66,Math.PI);Ae.rotation.x=.05,F(r,0,1.53,Me+.01,m-.1,.06,.06,.02);let Re=h(16777215,d(512,96,ie=>{ie.fillStyle="#06090d",ie.fillRect(0,0,512,96),ie.fillStyle="#ff8a1c",ie.font="bold 70px 'Courier New', monospace",ie.textAlign="center",ie.fillText("PARIS",256,74,480)}));C(Re,0,3.04,Me-.075,1.25,.24,Math.PI);let We=h(16777215,d(512,256,(ie,Le,me)=>{ie.fillStyle=Bc,ie.fillRect(0,0,Le,me),ie.fillStyle=kc;for(let V of[0,1]){ie.beginPath();let P=V?Le:0,te=V?-1:1;ie.moveTo(P,me*.25),ie.quadraticCurveTo(P+te*Le*.08,me*.8,P+te*Le*.26,me),ie.lineTo(P,me),ie.closePath(),ie.fill()}ie.fillStyle="#ffffff",ie.font="900 54px Arial, Helvetica, sans-serif",ie.textAlign="center",ie.fillText("FLIXBUS",Le/2,me*.3,300),ie.fillStyle="#141a20",ie.beginPath(),ie.roundRect(Le*.3,me*.6,Le*.4,me*.16,14),ie.fill(),ie.fillStyle="#2b333b";for(let V=0;V<3;V++)ie.fillRect(Le*.32,me*(.63+V*.04),Le*.36,4)}));C(We,0,(1.5+U)/2,Me,m-.22,1.5-U,Math.PI);for(let ie of[-1,1])F(r,ie*.86,.93,Me-.02,.56,.2,.06,.07),F(M,ie*.88,.95,Me-.05,.42,.07,.02,.02),F(M,ie*.7,.9,Me-.05,.12,.09,.02,.03),F(H,ie*1.07,.92,Me-.05,.08,.12,.02,.02);F(r,0,.52,Me-.03,m-.12,.2,.1,.06),u(new dt(.6,.13),c,e,0,.66,Me-.04).rotation.y=Math.PI;for(let ie of[-1,1]){let Le=new Ri([new q(ie*(x-.05),3.08,g+.25),new q(ie*(x+.14),3.2,g-.12),new q(ie*(x+.2),3.02,g-.42),new q(ie*(x+.2),2.78,g-.5)]);u(new qi(Le,24,.045,10,!1),z,e),F(z,ie*(x+.2),2.52,g-.5,.2,.52,.16,.07),F(r,ie*(x+.2),2.52,g-.585,.16,.44,.012,.02)}let De=h(16777215,d(512,512,(ie,Le,me)=>{ie.fillStyle=Bc,ie.fillRect(0,0,Le,me),ie.fillStyle="#0c1218",ie.beginPath(),ie.roundRect(Le*.08,me*.06,Le*.84,me*.3,24),ie.fill(),ie.fillStyle=kc,ie.beginPath(),ie.moveTo(0,me*.62),ie.quadraticCurveTo(Le*.5,me*.78,Le,me*.62),ie.lineTo(Le,me),ie.lineTo(0,me),ie.closePath(),ie.fill(),ie.fillStyle="#ffffff",ie.font="900 64px Arial, Helvetica, sans-serif",ie.textAlign="center",ie.fillText("FLIXBUS",Le/2,me*.52,340),ie.fillStyle="#1d252d";for(let V=0;V<6;V++)ie.fillRect(Le*.22,me*(.8+V*.025),Le*.56,5)}));C(De,0,(_-.1+U)/2,p+.012,m-.24,_-.1-U,0);for(let ie of[-1,1])F(a,ie*1,1.25,p+.03,.16,.62,.05,.04),F(H,ie*1,.86,p+.03,.14,.12,.04,.03);F(r,0,.5,p+.04,m-.12,.18,.1,.06),u(new dt(.6,.13),c,e,0,.66,p+.1);for(let ie of v)for(let Le of[-1,1]){let me=Le*(x-.17);B(I,me,E,ie,E,.34,40),B(D,Le*(x-.002),E,ie,E*.66,.02,40),B(N,Le*(x+.004),E,ie,E*.24,.02,24);for(let V=0;V<10;V++){let P=V*Math.PI/5;B(N,Le*(x+.003),E+Math.cos(P)*E*.45,ie+Math.sin(P)*E*.45,.04,.02,12)}B(o,Le*(x+.006),E,ie,.06,.02,16)}return u(new dt(3.4,2*f+1.2),l,e,0,.02,0).rotation.x=-Math.PI/2,{half:f}}function Qp(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,plate:a,shade:c,mesh:l,batch:u,basic:h,tex:d}=e,f=new yt,m=new Map;function x(A){return m.has(A)||m.set(A,new Yi({color:A})),m.get(A)}let g=x(16184554),p=x(16756496),E=x(481207),y=(A,I,D,N,w,M,H,F=.045)=>l(new Cs(w,M,H,1,F),A,f,I,D,N),v=(A,I,D,N,w,M)=>l(new Qt(w,w,M,24),A,f,I,D,N);function U(A,I,D,N,w,M,H="#16304f"){let F=h(16777215,d(512,96,C=>{C.fillStyle=H,C.fillRect(0,0,512,96),C.fillStyle="white",C.textAlign="center",C.font="bold 72px sans-serif",C.fillText(A,256,74,485)}));return l(new dt(w,M),F,f,I,D,N)}function O(A,I,D,N){y(s,0,A,I,D,.06,.24);for(let w of[-1,1])y(N,w*D*.34,A+.085,I,D*.3,.14,.21)}function R(A,I,D){_||(D=S?1.128:1.074);for(let N of[-1,1]){v(s,N*D,I,A,I,.32).rotation.z=Math.PI/2,v(r,N*(D+.17),I,A,I*.57,.04).rotation.z=Math.PI/2;for(let w=0;w<8;w++){let M=w*Math.PI/4;v(s,N*(D+.196),I+I*.434*Math.cos(M),A+I*.434*Math.sin(M),.029,.026).rotation.z=Math.PI/2}v(t,N*(D+.2),I,A,I*.3,.04).rotation.z=Math.PI/2}}let L=["pompiers","depanneuse","bus","citerne","poidslourd","ambulance","campingcar","tracteur","livraison","chasseneige"].includes(i),_=i==="tracteur",S=i==="bus",T=i==="chasseneige",z=S?af:_?1.95:T?2.45:i==="poidslourd"?4.15:3.1;if(!L)Jp(i,{...e,root:f,piece:y,tube:v,color:x,blue:E,amber:p,ivory:g,label:U});else if(S)jp(e,f,x);else{let A=z,I=1-z;if(y(s,0,.63,0,1.99,.41,2*A,.11),R(.98-A,.43,.98),R(A-.95,_?.83:.49,1),(A>3.5||i==="citerne")&&R(A-2.03,.49,1),l(new dt(6,2*A+5),c,f,.14,.088,.36).rotation.x=-Math.PI/2,S){y(t,0,1.91,0,2.46,2.86,2*A,.27),y(n,0,2.27,0,2.49,1.38,2*A+.02,.21);for(let B=-4;B<=4;B++)y(s,0,2.3,B,2.51,1.4,.063);y(g,0,3.38,-1,1.7,.25,3,.1),U("EURO EXPRESS",0,2.7,A+.03,1.82,.31);for(let B=0;B<4;B++)y(s,0,1.11+B*.09,A,1.45,.035,.04)}else if(_){y(t,0,1.13,-.86,1.43,.93,2.12,.14),y(n,0,1.99,.69,1.46,1.64,1.64,.12),y(t,0,2.83,.69,1.76,.17,1.88);for(let B of[-1,1]){y(t,B*.69,1.94,1.48,.1,1.64,.1),y(t,B,1.71,1,.65,.14,1.68);for(let W=0;W<16;W++){let $=Math.PI*W/8;y(s,B,.83+.825*Math.cos($),1+.825*Math.sin($),.41,.065,.11).rotation.x=$}}v(p,.58,3,.82,.1,.2),y(s,0,1.12,1.59,.48,.71,.35)}else{y(t,0,1.53,I,2.26,2.14,2,.19),y(n,0,2.06,I-.1,2.28,.77,1.88,.14);for(let $ of[-1,1])y(s,1.26*$,2,I-.65,.24,.43,.17);let B=2*A-2.1,W=1.05;if(i==="citerne"){v(r,0,1.96,W,1.12,B).rotation.x=Math.PI/2;for(let $=0;$<4;$++)v(t,0,1.96,A-.13-$*1.22,1.14,.08).rotation.x=Math.PI/2;y(t,0,1.89,A,2.1,.33,.06),U("EAU",0,1.89,A+.05,.78,.26)}else if(i==="depanneuse"||T)if(O(2.64,I,1.42,p),y(t,0,.98,W,2.32,.27,B),T){y(r,0,1.53,W,2,1.03,B-.3,.2),y(p,0,.58,-A-.42,3.14,.96,.29).rotation.y=.26;for(let $ of[-1,1])y(p,$*1.45,1.33,-A-.42,.07,1.6,.07)}else y(s,0,1.21,.26,.88,.33,1.2),y(t,0,1.77,1.2,.32,.32,2.6).rotation.x=-.49,v(s,0,1.97,2.3,.032,.77),l(new ti(.12,.04,8,18),r,f,0,1.54,2.3);else{let $=i==="pompiers",he=i==="ambulance",Q=i==="campingcar",de=$?2.78:i==="poidslourd"?3.57:3.04;if(y(Q?g:t,0,(de+.78)/2,W,2.38,de-.78,B,.115),y(r,0,1.93,A,.047,2.1,.05),$){y(r,0,1.85,A,1.8,1.57,.05);for(let we=0;we<13;we++)y(s,0,1.15+we*.114,A+.026,1.77,.013,.012);for(let we of[-1,1])y(r,we*.37,2.92,0,.095,.16,2*A-.3);for(let we=-6;we<=6;we++)y(r,0,2.92,we*.41,.74,.06,.08);U("POMPIERS",0,1.57,A+.06,1.5,.28,"#af1414")}else if(he||Q){for(let we of[-1,1])y(n,we*.54,2.22,A,.88,.74,.093);y(Q?t:E,0,1.44,W,2.4,.3,B+.07),Q?y(g,0,2.69,I,2.37,.78,2.42,.27):U("\u271A  AMBULANCE",0,1.45,A+.06,1.86,.26,"#0757b7")}else{for(let we of[-1,1])y(r,we*.73,1.94,A,.05,2,.05),y(s,we*.6,1.3,A+.045,.31,.06,.06);U(i==="livraison"?"EXPRESS":"EURO ROUTE",0,2.46,A+.06,1.36,.26)}($||he)&&O(de+.04,A-.24,2.14,E)}}let D=_?-1.92:-A,N=_?.64:1.04,w=h(16775132),M=x(4608606),H=S?.96:_?.83:i==="poidslourd"?1.63:1.31;y(s,0,1.08,D,H,.65,.085);for(let B=0;B<5;B++)y(M,0,.84+B*.119,D-.055,H*.94,.038,.03);if(y(r,0,.57,D,2*N,.18,.18),S){let B=h(16777215,d(512,80,W=>{W.fillStyle="#151d2b",W.fillRect(0,0,512,80),W.fillStyle="#ffc341",W.font="bold 60px sans-serif",W.fillText("EURO EXPRESS",12,62,490)}));l(new dt(1.95,.31),B,f,0,2.77,D-.03).rotation.y=Math.PI}if(_&&(v(s,.56,1.98,-.7,.076,1.35),v(r,.56,1.8,-.7,.09,.63)),i==="poidslourd"&&(y(t,0,2.8,I+.24,2.15,.85,1.57,.25).rotation.x=-.38),i==="citerne")for(let B of[-.4,.84,2.1])v(M,0,3.11,B,.24,.14);T&&(y(s,0,.14,-A-.59,3.19,.13,.097).rotation.y=.26),i==="depanneuse"&&(v(r,.33,1.48,.76,.081,1.38).rotation.x=.94);let F=i==="pompiers",C=i==="ambulance";(F||C)&&O(2.64,I,1.59,E);for(let B of[-1,1]){let W=_?.755:S?1.26:1.15,$=_?.57:I;if(y(s,B*N*.834,1,D-.049,.32,.294,.13),y(w,B*N*.834,1.044,D-.124,.277,.108,.022),y(p,B*N*.834,.923,D-.124,.241,.049,.022),y(s,B*W,1.56,$+.42,.045,.086,.261),y(M,B*W,1.448,$+.73,.026,1.82,.044),y(s,B*W,2.061,$-.677,.048,_?1.4:S?1.7:.77,.08),y(s,B*(W+.105),2.02,$-.67,.251,.068,.107),y(s,B*(W+.24),2.05,$-.67,.154,.426,.16),y(r,B*(W+.25),2.05,$-.588,.127,.37,.025),!_){if(S||y(r,B*1.142,.59,I+.754,.14,.088,.54),F){for(let he of[-.18,1.09,2.36]){y(r,B*1.199,1.79,he,.035,1.35,1.14);for(let Q=0;Q<7;Q++)y(M,B*1.22,1.22+Q*.18,he,.018,.02,1.13)}y(p,B*1.198,.974,1.07,.04,.113,3.88)}if(C||i==="campingcar"){for(let he of[.04,1.89])y(n,B*1.198,2.178,he,.05,.69,1.42,.09);if(C)for(let he of[!0,!1])y(E,B*1.222,2.09,1,.04,he?.69:.213,he?.22:.68);else y(r,B*1.218,2.802,1.07,.12,.143,3.84)}if(i==="livraison"||i==="poidslourd"){let he=i==="poidslourd";if(y(he?g:p,B*1.194,1.45,1.05,.029,.21,2*A-2.27),he)for(let Q=0;Q<13;Q++)y(t,B*1.2,2.38,Q*.46-1.77,.04,1.55,.048);else for(let Q=0;Q<3;Q++)y(E,B*1.213,2.11,Q*.48+.48,.039,.86,.27).rotation.x=.45}if(i==="depanneuse"||T)for(let he=0;he<5;he++)y(s,B*1.172,.992,.13+he*.45,.025,.25,.18).rotation.x=.48;if(S){y(g,B*1.24,1.37,0,.035,.15,8.85);for(let he of[-3.02,1.1])y(n,B*1.262,1.54,he,.027,2.15,.84)}}}y(r,0,.49,A,2.31,.2,.16);for(let B of[-1,1])y(o,B*.89,.79,A+.06,.4,.15,.08),y(p,B*.91,.94,A+.05,.33,.09,.07);l(new dt(.69,.15),a,f,0,.535,A+.09)}return u(f),{root:f,long:L,half:z}}var Sa={maps:{alsace:{travel:"local",cities:{"sxb-centre":{name:"Strasbourg Centre",lon:7.7509,lat:48.5818,code:"FR"},"sxb-gare":{name:"Strasbourg Gare",lon:7.7345,lat:48.5848,code:"FR"},orangerie:{name:"Parc de l\u2019Orangerie",lon:7.777,lat:48.5935,code:"FR"},illkirch:{name:"Illkirch",lon:7.715,lat:48.53,code:"FR"},molsheim:{name:"Molsheim",lon:7.492,lat:48.542,code:"FR"},obernai:{name:"Obernai",lon:7.482,lat:48.462,code:"FR"},saverne:{name:"Saverne",lon:7.362,lat:48.741,code:"FR"},haguenau:{name:"Haguenau",lon:7.79,lat:48.815,code:"FR"},selestat:{name:"S\xE9lestat",lon:7.454,lat:48.26,code:"FR"},colmar:{name:"Colmar",lon:7.358,lat:48.079,code:"FR"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"sxb-centre",b:"sxb-gare",km:1.3,road:"Rue du Maire-Kuss"},{a:"sxb-centre",b:"orangerie",km:2.2,road:"All\xE9e de la Robertsau"},{a:"sxb-gare",b:"orangerie",km:3.3,road:"Boulevard Clemenceau"},{a:"sxb-centre",b:"illkirch",km:7,road:"Le long du tram A"},{a:"orangerie",b:"kehl",km:4,road:"Passerelle des Deux Rives"},{a:"sxb-centre",b:"kehl",km:4.5,road:"Pont de l\u2019Europe (tram D)"},{a:"sxb-gare",b:"illkirch",km:7,road:"Berges de l\u2019Ill"},{a:"sxb-gare",b:"molsheim",km:25,road:"Piste du canal de la Bruche"},{a:"orangerie",b:"saverne",km:45,road:"Canal de la Marne au Rhin"},{a:"orangerie",b:"haguenau",km:30,road:"Route de Bischwiller"},{a:"haguenau",b:"saverne",km:40,road:"Route du Pays de Hanau"},{a:"saverne",b:"molsheim",km:30,road:"Route de Wasselonne"},{a:"molsheim",b:"obernai",km:12,road:"Route des Vins d\u2019Alsace"},{a:"obernai",b:"selestat",km:27,road:"Route des Vins d\u2019Alsace"},{a:"selestat",b:"colmar",km:23,road:"Route des Vins d\u2019Alsace"},{a:"colmar",b:"illkirch",km:70,road:"V\xE9loroute du Rhin (EV15)"}]},france:{travel:"road",cities:{strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},lille:{name:"Lille",lon:3.06,lat:50.63,code:"FR"},rennes:{name:"Rennes",lon:-1.68,lat:48.11,code:"FR"},nantes:{name:"Nantes",lon:-1.55,lat:47.22,code:"FR"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},toulouse:{name:"Toulouse",lon:1.44,lat:43.6,code:"FR"},montpellier:{name:"Montpellier",lon:3.88,lat:43.61,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},dijon:{name:"Dijon",lon:5.04,lat:47.32,code:"FR"},clermont:{name:"Clermont-Ferrand",lon:3.08,lat:45.78,code:"FR"},reims:{name:"Reims",lon:4.03,lat:49.26,code:"FR"},metz:{name:"Metz",lon:6.18,lat:49.12,code:"FR"},nancy:{name:"Nancy",lon:6.18,lat:48.69,code:"FR"},besancon:{name:"Besan\xE7on",lon:6.02,lat:47.24,code:"FR"},grenoble:{name:"Grenoble",lon:5.72,lat:45.19,code:"FR"},annecy:{name:"Annecy",lon:6.13,lat:45.9,code:"FR"},rouen:{name:"Rouen",lon:1.1,lat:49.44,code:"FR"},caen:{name:"Caen",lon:-.37,lat:49.18,code:"FR"},brest:{name:"Brest",lon:-4.49,lat:48.39,code:"FR"},orleans:{name:"Orl\xE9ans",lon:1.91,lat:47.9,code:"FR"},tours:{name:"Tours",lon:.69,lat:47.39,code:"FR"},limoges:{name:"Limoges",lon:1.26,lat:45.83,code:"FR"},biarritz:{name:"Biarritz",lon:-1.56,lat:43.48,code:"FR"},perpignan:{name:"Perpignan",lon:2.9,lat:42.7,code:"FR"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"lille",km:225,road:"A1 \xB7 E19"},{a:"paris",b:"reims",km:145,road:"A4 \xB7 E50"},{a:"reims",b:"metz",km:190,road:"A4 \xB7 E50"},{a:"metz",b:"strasbourg",km:160,road:"A4 \xB7 E25"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"lille",b:"reims",km:200,road:"A26 \xB7 E17"},{a:"luxembourg",b:"metz",km:65,road:"A31 \xB7 E25"},{a:"metz",b:"nancy",km:55,road:"A31 \xB7 E21"},{a:"nancy",b:"dijon",km:215,road:"A31 \xB7 E21"},{a:"strasbourg",b:"besancon",km:245,road:"A35 \xB7 A36 \xB7 E25 \xB7 E60"},{a:"besancon",b:"dijon",km:95,road:"A36 \xB7 E60"},{a:"paris",b:"rouen",km:135,road:"A13 \xB7 E5"},{a:"rouen",b:"caen",km:130,road:"A13 \xB7 E46"},{a:"caen",b:"rennes",km:185,road:"A84 \xB7 E3"},{a:"rennes",b:"brest",km:245,road:"N12 \xB7 E50"},{a:"brest",b:"nantes",km:300,road:"N165 \xB7 E60"},{a:"rennes",b:"nantes",km:110,road:"N137 \xB7 E3"},{a:"nantes",b:"bordeaux",km:345,road:"A83 \xB7 A10 \xB7 E3 \xB7 E5"},{a:"tours",b:"nantes",km:210,road:"A85 \xB7 A11 \xB7 E60"},{a:"paris",b:"orleans",km:130,road:"A10 \xB7 E5"},{a:"orleans",b:"tours",km:115,road:"A10 \xB7 E5 \xB7 E60"},{a:"tours",b:"bordeaux",km:345,road:"A10 \xB7 E5"},{a:"orleans",b:"clermont",km:300,road:"A71 \xB7 E11"},{a:"orleans",b:"limoges",km:270,road:"A71 \xB7 A20 \xB7 E9"},{a:"limoges",b:"toulouse",km:290,road:"A20 \xB7 E9"},{a:"limoges",b:"clermont",km:180,road:"A89 \xB7 E70"},{a:"bordeaux",b:"toulouse",km:245,road:"A62 \xB7 E72"},{a:"bordeaux",b:"biarritz",km:190,road:"A63 \xB7 E5 \xB7 E70"},{a:"biarritz",b:"toulouse",km:300,road:"A64 \xB7 E80"},{a:"toulouse",b:"perpignan",km:205,road:"A61 \xB7 A9 \xB7 E80 \xB7 E15"},{a:"montpellier",b:"perpignan",km:155,road:"A9 \xB7 E15"},{a:"montpellier",b:"marseille",km:170,road:"A9 \xB7 A54 \xB7 A7 \xB7 E80"},{a:"montpellier",b:"clermont",km:330,road:"A75 \xB7 A9 \xB7 E11"},{a:"marseille",b:"nice",km:200,road:"A7 \xB7 A8 \xB7 E80"},{a:"marseille",b:"lyon",km:315,road:"A7 \xB7 E15"},{a:"nice",b:"lyon",km:470,road:"A8 \xB7 A7 \xB7 E80 \xB7 E15"},{a:"lyon",b:"dijon",km:195,road:"A6 \xB7 A31 \xB7 E15 \xB7 E21"},{a:"lyon",b:"clermont",km:165,road:"A89 \xB7 E70"},{a:"lyon",b:"grenoble",km:110,road:"A43 \xB7 A48 \xB7 E711"},{a:"grenoble",b:"annecy",km:105,road:"A41 \xB7 E712"},{a:"annecy",b:"dijon",km:270,road:"A41 \xB7 A40 \xB7 A39 \xB7 E21"}]},europe:{travel:"road",cities:{paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},bruxelles:{name:"Bruxelles",lon:4.35,lat:50.85,code:"BE"},amsterdam:{name:"Amsterdam",lon:4.9,lat:52.37,code:"NL"},strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},berlin:{name:"Berlin",lon:13.4,lat:52.52,code:"DE"},prague:{name:"Prague",lon:14.42,lat:50.08,code:"CZ"},vienne:{name:"Vienne",lon:16.37,lat:48.21,code:"AT"},zurich:{name:"Zurich",lon:8.54,lat:47.37,code:"CH"},milan:{name:"Milan",lon:9.19,lat:45.46,code:"IT"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},barcelone:{name:"Barcelone",lon:2.17,lat:41.39,code:"ES"},madrid:{name:"Madrid",lon:-3.7,lat:40.42,code:"ES"},londres:{name:"Londres",lon:-.13,lat:51.51,code:"GB"},lisbonne:{name:"Lisbonne",lon:-9.14,lat:38.72,code:"PT"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},geneve:{name:"Gen\xE8ve",lon:6.14,lat:46.2,code:"CH"},rome:{name:"Rome",lon:12.5,lat:41.9,code:"IT"},naples:{name:"Naples",lon:14.27,lat:40.85,code:"IT"},munich:{name:"Munich",lon:11.58,lat:48.14,code:"DE"},francfort:{name:"Francfort",lon:8.68,lat:50.11,code:"DE"},hambourg:{name:"Hambourg",lon:9.99,lat:53.55,code:"DE"},copenhague:{name:"Copenhague",lon:12.57,lat:55.68,code:"DK"},varsovie:{name:"Varsovie",lon:21.01,lat:52.23,code:"PL"},budapest:{name:"Budapest",lon:19.04,lat:47.5,code:"HU"},athenes:{name:"Ath\xE8nes",lon:23.73,lat:37.98,code:"GR"},oslo:{name:"Oslo",lon:10.75,lat:59.91,code:"NO"},stockholm:{name:"Stockholm",lon:18.07,lat:59.33,code:"SE"},dublin:{name:"Dublin",lon:-6.26,lat:53.35,code:"IE"},edimbourg:{name:"\xC9dimbourg",lon:-3.19,lat:55.95,code:"GB"},porto:{name:"Porto",lon:-8.61,lat:41.15,code:"PT"},seville:{name:"S\xE9ville",lon:-5.98,lat:37.39,code:"ES"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},palerme:{name:"Palerme",lon:13.36,lat:38.12,code:"IT"},zagreb:{name:"Zagreb",lon:15.98,lat:45.81,code:"HR"},belgrade:{name:"Belgrade",lon:20.46,lat:44.79,code:"RS"},bucarest:{name:"Bucarest",lon:26.1,lat:44.43,code:"RO"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"bruxelles",km:310,road:"A1 \xB7 E15 \xB7 E19"},{a:"bruxelles",b:"amsterdam",km:210,road:"A12 \xB7 E19"},{a:"bruxelles",b:"luxembourg",km:215,road:"A4 \xB7 A6 \xB7 E411 \xB7 E25"},{a:"luxembourg",b:"strasbourg",km:225,road:"A31 \xB7 A4 \xB7 E25"},{a:"luxembourg",b:"francfort",km:250,road:"A1 \xB7 A64 \xB7 E44"},{a:"paris",b:"lyon",km:465,road:"A6 \xB7 E15"},{a:"strasbourg",b:"zurich",km:220,road:"A35 \xB7 A3 \xB7 E25"},{a:"berlin",b:"prague",km:350,road:"A13 \xB7 D8 \xB7 E55"},{a:"prague",b:"vienne",km:335,road:"D1 \xB7 E50 \xB7 E461"},{a:"zurich",b:"milan",km:280,road:"A2 \xB7 E35"},{a:"barcelone",b:"madrid",km:620,road:"A-2 \xB7 E90"},{a:"paris",b:"londres",km:460,road:"A16 \xB7 M20 \xB7 E15"},{a:"bruxelles",b:"londres",km:370,road:"A10 \xB7 M20 \xB7 E40"},{a:"paris",b:"bordeaux",km:585,road:"A10 \xB7 E5"},{a:"bordeaux",b:"madrid",km:690,road:"A63 \xB7 A-1 \xB7 E5"},{a:"bordeaux",b:"lyon",km:550,road:"A89 \xB7 E70"},{a:"lyon",b:"marseille",km:315,road:"A7 \xB7 E15"},{a:"marseille",b:"barcelone",km:510,road:"A9 \xB7 AP-7 \xB7 E15"},{a:"lyon",b:"geneve",km:150,road:"A42 \xB7 A40 \xB7 E62"},{a:"geneve",b:"milan",km:330,road:"A40 \xB7 A5 \xB7 E25"},{a:"geneve",b:"zurich",km:280,road:"A1 \xB7 E62 \xB7 E25"},{a:"strasbourg",b:"francfort",km:220,road:"A5 \xB7 E35"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"kehl",b:"munich",km:355,road:"A5 \xB7 A8 \xB7 E52"},{a:"amsterdam",b:"francfort",km:440,road:"A12 \xB7 A3 \xB7 E35"},{a:"amsterdam",b:"hambourg",km:460,road:"A1 \xB7 E22"},{a:"francfort",b:"hambourg",km:490,road:"A7 \xB7 E45"},{a:"francfort",b:"munich",km:390,road:"A3 \xB7 A9 \xB7 E45"},{a:"hambourg",b:"copenhague",km:470,road:"A7 \xB7 E20 \xB7 E45"},{a:"hambourg",b:"berlin",km:290,road:"A24 \xB7 E26"},{a:"berlin",b:"varsovie",km:575,road:"A12 \xB7 A2 \xB7 E30"},{a:"prague",b:"varsovie",km:630,road:"D11 \xB7 S8 \xB7 E67"},{a:"zurich",b:"munich",km:310,road:"A96 \xB7 E54"},{a:"munich",b:"vienne",km:435,road:"A8 \xB7 A1 \xB7 E60"},{a:"vienne",b:"budapest",km:245,road:"M1 \xB7 E60"},{a:"varsovie",b:"budapest",km:850,road:"S7 \xB7 M3 \xB7 E77"},{a:"milan",b:"rome",km:575,road:"A1 \xB7 E35"},{a:"rome",b:"naples",km:225,road:"A1 \xB7 E45"},{a:"lisbonne",b:"porto",km:315,road:"A1 \xB7 E1"},{a:"porto",b:"madrid",km:560,road:"A4 \xB7 A-6 \xB7 E82"},{a:"lisbonne",b:"seville",km:460,road:"A2 \xB7 A-49 \xB7 E1"},{a:"seville",b:"madrid",km:530,road:"A-4 \xB7 E5"},{a:"marseille",b:"nice",km:200,road:"A8 \xB7 E80"},{a:"nice",b:"milan",km:315,road:"A10 \xB7 A7 \xB7 E80 \xB7 E62"},{a:"naples",b:"palerme",km:720,road:"A2 \xB7 A20 \xB7 E45 \xB7 E90"},{a:"rome",b:"palerme",km:480,road:"A12 \xB7 E80"},{a:"naples",b:"athenes",km:900,road:"A16 \xB7 A8 \xB7 E842 \xB7 E55"},{a:"vienne",b:"zagreb",km:370,road:"A2 \xB7 A9 \xB7 E59"},{a:"budapest",b:"zagreb",km:350,road:"M7 \xB7 A4 \xB7 E71"},{a:"zagreb",b:"belgrade",km:390,road:"A3 \xB7 E70"},{a:"budapest",b:"belgrade",km:380,road:"M5 \xB7 A1 \xB7 E75"},{a:"belgrade",b:"athenes",km:1080,road:"A1 \xB7 E75"},{a:"belgrade",b:"bucarest",km:600,road:"DN6 \xB7 E70"},{a:"bucarest",b:"athenes",km:1190,road:"DN5 \xB7 A1 \xB7 E85 \xB7 E79 \xB7 E75"},{a:"londres",b:"edimbourg",km:650,road:"A1 \xB7 E15"},{a:"londres",b:"dublin",km:520,road:"M1 \xB7 A55 \xB7 E13 \xB7 E22"},{a:"dublin",b:"edimbourg",km:400,road:"M1 \xB7 M74 \xB7 E1 \xB7 E18"},{a:"copenhague",b:"oslo",km:600,road:"E20 \xB7 E6"},{a:"copenhague",b:"stockholm",km:650,road:"E20 \xB7 E4"},{a:"oslo",b:"stockholm",km:520,road:"E18"}]}},vehicles:["citadine","course","police","pompiers","depanneuse","bus","citerne","poidslourd","ambulance","taxi","campingcar","quatrequatre","tracteur","livraison","chasseneige","porsche"],colors:{citadine:"#f4c20d",course:"#d40000",police:"#ffffff",pompiers:"#d62828",depanneuse:"#f77f00",bus:"#73d700",citerne:"#1d3557",poidslourd:"#c1121f",ambulance:"#ffffff",taxi:"#1f1f1f",campingcar:"#e85d3f",quatrequatre:"#3d6b45",tracteur:"#367c2b",livraison:"#e9ecef",chasseneige:"#ff9f1c",porsche:"#5bc0eb"}};var{maps:zc,vehicles:cf}=Sa,nv={country:{name:"Campagne",height:1,trees:32,fields:[0,1,3,4,5]},vines:{name:"Vignobles",height:1.2,trees:18,fields:[0,2,3]},forest:{name:"For\xEAt",height:1.15,trees:72,fields:[2,5]},mountain:{name:"Montagnes",height:2.1,trees:42,fields:[2,5]},plain:{name:"Plaine",height:.23,trees:11,fields:[1,3,4]},coast:{name:"Littoral",height:.34,trees:12,fields:[0,1,4]},village:{name:"Village",height:.68,trees:21,fields:[0,1,5]},urban:{name:"Ville",height:.15,trees:9,fields:[5]}},lf=new Set("nice marseille barcelone naples palerme athenes biarritz brest porto lisbonne copenhague oslo stockholm dublin edimbourg montpellier perpignan".split(" ")),iv=new Set("kehl colmar orleans annecy nancy caen metz reims dijon saverne molsheim".split(" "));function sv(i,e){return e>=55?"nord":i>14&&e<46?"balkans":e<44.1?"sud":i>5.3&&i<14.8&&e<47.7?"alpes":i>6.7&&i<8.5&&e<49.2?"rhin":i<.5||e>51&&i<1?"ouest":"centre"}function rv(i,e,t){return t==="alpes"||e<43.4&&e>42.1&&i>-1.9&&i<2.8||i>2&&i<3.6&&e>44&&e<46.2?"mountain":t==="rhin"||i>3.7&&i<5.4&&e>45&&e<49.4||i>-1.3&&i<.3&&e>44.5&&e<45.6||e<44&&i<-6?"vines":t==="nord"||i>5.5&&i<10&&e<51||i>12&&e>48&&e<51||i<0&&e<44.5&&e>43.6?"forest":e>49.8||i>15&&e>44||e<42&&i<1||i>1&&i<3&&e>47?"plain":"country"}function Ta({map:i="europe",mode:e="car",from:t="strasbourg",to:n="zurich"}={}){let s=Object.hasOwn(zc,i)&&zc[i],r=s?.routes?.find(h=>h.a===t&&h.b===n||h.b===t&&h.a===n);if(!r||(s.travel==="local"?!["walk","bike"].includes(e):e!=="car"))throw RangeError("Invalid route or travel mode");let o=s.cities[t],a=s.cities[n],c=1;for(let h of[i,t,n].join("/"))c=(c*131+h.charCodeAt(0))%2147483647;let l=Array.from({length:15},(h,d)=>{let f=(d+.5)/15,m=o.lon+(a.lon-o.lon)*f,x=o.lat+(a.lat-o.lat)*f,g=sv(m,x),p=d<7?t:n,E=rv(m,x,g);lf.has(p)&&(lf.has(t)&&lf.has(n)&&g!=="nord"&&g!=="ouest"||d<3||d>11)?E="coast":d===14||d===0&&!["rhin","alpes","nord"].includes(g)?E=iv.has(p)?"village":"urban":(d===4||d===10)&&(E="village"),i==="alsace"&&(E=["sxb-gare","sxb-centre","kehl"].includes(p)?"urban":p==="orangerie"?"forest":["obernai","molsheim"].includes(p)?"vines":d%5===0?"village":"country");let y=f<.5?o.code:a.code;return{...nv[E],kind:E,zone:g,code:y}}),u=(o.lat>a.lat?1:-1)*(o.lon<0&&a.lon<0?1:-1);return{map:i,mode:e,from:t,to:n,a:o,b:a,km:r.km,road:r.road,parts:l,seed:c,side:u}}var Vc=class extends ia{constructor(e){super(e),this.type=yi}parse(e){let o=function(L,_){switch(L){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(_||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(_||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(_||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(_||""))}},h=function(L,_,S){_=_||1024;let z=L.pos,A=-1,I=0,D="",N=String.fromCharCode.apply(null,new Uint16Array(L.subarray(z,z+128)));for(;0>(A=N.indexOf(`
`))&&I<_&&z<L.byteLength;)D+=N,I+=N.length,z+=128,N+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(z,z+128)));return-1<A?(S!==!1&&(L.pos+=I+A+1),D+N.slice(0,A)):!1},d=function(L){let _=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*FORMAT=(\S+)\s*$/,A=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,I={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},D,N;for((L.pos>=L.byteLength||!(D=h(L)))&&o(1,"no header found"),(N=D.match(_))||o(3,"bad initial token"),I.valid|=1,I.programtype=N[1],I.string+=D+`
`;D=h(L),D!==!1;){if(I.string+=D+`
`,D.charAt(0)==="#"){I.comments+=D+`
`;continue}if((N=D.match(S))&&(I.gamma=parseFloat(N[1])),(N=D.match(T))&&(I.exposure=parseFloat(N[1])),(N=D.match(z))&&(I.valid|=2,I.format=N[1]),(N=D.match(A))&&(I.valid|=4,I.height=parseInt(N[1],10),I.width=parseInt(N[2],10)),I.valid&2&&I.valid&4)break}return I.valid&2||o(3,"missing format specifier"),I.valid&4||o(3,"missing image size specifier"),I},f=function(L,_,S){let T=_;if(T<8||T>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);T!==(L[2]<<8|L[3])&&o(3,"wrong scanline width");let z=new Uint8Array(4*_*S);z.length||o(4,"unable to allocate buffer space");let A=0,I=0,D=4*T,N=new Uint8Array(4),w=new Uint8Array(D),M=S;for(;M>0&&I<L.byteLength;){I+4>L.byteLength&&o(1),N[0]=L[I++],N[1]=L[I++],N[2]=L[I++],N[3]=L[I++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=T)&&o(3,"bad rgbe scanline format");let H=0,F;for(;H<D&&I<L.byteLength;){F=L[I++];let B=F>128;if(B&&(F-=128),(F===0||H+F>D)&&o(3,"bad scanline data"),B){let W=L[I++];for(let $=0;$<F;$++)w[H++]=W}else w.set(L.subarray(I,I+F),H),H+=F,I+=F}let C=T;for(let B=0;B<C;B++){let W=0;z[A]=w[B+W],W+=T,z[A+1]=w[B+W],W+=T,z[A+2]=w[B+W],W+=T,z[A+3]=w[B+W],A+=4}M--}return z},m=function(L,_,S,T){let z=L[_+3],A=Math.pow(2,z-128)/255;S[T+0]=L[_+0]*A,S[T+1]=L[_+1]*A,S[T+2]=L[_+2]*A,S[T+3]=1},x=function(L,_,S,T){let z=L[_+3],A=Math.pow(2,z-128)/255;S[T+0]=ys.toHalfFloat(Math.min(L[_+0]*A,65504)),S[T+1]=ys.toHalfFloat(Math.min(L[_+1]*A,65504)),S[T+2]=ys.toHalfFloat(Math.min(L[_+2]*A,65504)),S[T+3]=ys.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),E=p.width,y=p.height,v=f(g.subarray(g.pos),E,y),U,O,R;switch(this.type){case Dn:R=v.length/4;let L=new Float32Array(R*4);for(let S=0;S<R;S++)m(v,S*4,L,S*4);U=L,O=Dn;break;case yi:R=v.length/4;let _=new Uint16Array(R*4);for(let S=0;S<R;S++)x(v,S*4,_,S*4);U=_,O=yi;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:E,height:y,data:U,header:p.string,gamma:p.gamma,exposure:p.exposure,type:O}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case Dn:case yi:o.colorSpace=jt,o.minFilter=qt,o.magFilter=qt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var uf={day:{id:"rural_asphalt_road",row:31,sh:[2.983,2.626,2.455],top:4423095,mist:12835563,sun:16773592,power:2.45,haze:.19,ibl:.19},sunset:{id:"grasslands_sunset",row:61,sh:[2.376,2.459,2.805],top:6514846,mist:16757120,sun:16751186,power:3.2,haze:.12,ibl:.32},overcast:{id:"kloofendal_38d_partly_cloudy",row:37,sh:[1.779,1.756,1.722],top:7635859,mist:12634576,sun:15199999,power:.36,haze:.06,ibl:.38}},em={low:{width:512,shadow:0,range:290},high:{width:1024,shadow:1024,range:390},ultra:{width:2048,shadow:1536,range:490}};function ov(i,e,t,n){let s=new Kn({side:bn,depthWrite:!1,toneMapped:!1,uniforms:{zenith:{value:new He(i.top)},mist:{value:t},sun:{value:e},clouds:{value:null},night:{value:0},sunset:{value:0},loaded:{value:0},grey:{value:Number(n)}},vertexShader:`
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.)).xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 zenith, mist, sun;
      uniform float loaded, grey, night, sunset;
      uniform sampler2D clouds;
      void main(){
        vec3 d = normalize(ray);
        float h = max(0.,d.y);
        vec3 sky = mix(mist,zenith,sqrt(h));
        if(loaded > .5){
          vec2 uv = vec2(fract(atan(d.z,d.x)*0.15915494+.5),asin(d.y)*0.245+.569);
          vec3 photo = texture2D(clouds,uv).rgb;
          photo = mix(photo, vec3(dot(photo,vec3(.21,.72,.07))),grey*.85);
          sky = mix(sky,photo*mix(zenith,vec3(1.),.65),smoothstep(.025,.22,h)*.83);
        }
        sky=mix(sky,vec3(.69,.75,.83)*sky,grey*.55);
        sky=mix(sky,sky*vec3(1.,.52,.38)+vec3(.52,.12,.02)*exp(-h*5.),sunset*.82);
        sky=mix(sky,sky*vec3(.045,.07,.17),night);
        float r = length(d-sun);
        sky += (1.-grey)*(1.-night)*(vec3(1.,.63,.32)*exp(-9.*r)*.72 + 1.-smoothstep(.008,.012,r));
        // Contre-jour de deux cr\xEAtes lointaines. La rive converge vers le brouillard.
        float a=atan(d.z,d.x);
        float crest=.063+.026*sin(8.*a)+.013*sin(23.*a)+.008*sin(41.*a)+.003*sin(145.*a);
        float ridge=.037+.014*sin(12.*a)+.012*sin(29.*a)+.005*sin(79.*a);
        sky=mix(sky,mist*vec3(.69,.78,.85),1.-smoothstep(crest-.003,crest+.003,h));
        sky=mix(sky,mist*vec3(.46,.61,.66),1.-smoothstep(ridge-.002,ridge+.002,h));
        gl_FragColor=vec4(mix(mist,sky,smoothstep(0.,.031,h)),1.);
        #include <colorspace_fragment>
      }`}),r=new Xt(new pi(1,32,16),s);return r.frustumCulled=!1,r.renderOrder=1e4,r}function tm(i,e,{profile:t="low",mood:n="day",azimuth:s=-2.02,horizon:r,baseURL:o,maxBytes:a=1/0}={}){let c=em[t]??em.low,l=uf[n]??uf.day,u=n==="overcast",h=Math.min(r??c.range,c.range),d={fog:i.fog,environment:i.environment,intensity:i.environmentIntensity,rotation:i.environmentRotation.clone(),shadows:e.shadowMap.enabled,type:e.shadowMap.type,tone:e.toneMapping,exposure:e.toneMappingExposure};e.toneMapping=Vl,e.toneMappingExposure=n==="sunset"?1.08:1,i.environment=null,i.fog=new Fo(l.mist,h*l.haze,h*(u?.69:.98));let f=(153.5/256-.5)*2*Math.PI-s,m=new q().setFromSphericalCoords(1,(l.row+.5)*Math.PI/128,Math.PI/2-s),x=ov(l,m.clone().applyAxisAngle(new q(0,1,0),-f),i.fog.color,u);x.rotation.y=f;let g=new He().fromArray(l.sh).multiplyScalar(1/l.sh[1]),p=new sr(g.lerp(new He(l.top),.48),n==="sunset"?11763560:11249048,u?2:n==="sunset"?.92:1.47),E=new xi(l.sun,l.power);i.add(x,p,E,E.target);let y=e.capabilities.maxTextureSize>=c.shadow?c.shadow:0;if(e.shadowMap.enabled=E.castShadow=!!y,y){e.shadowMap.type=Dl;let F=E.shadow;F.mapSize.set(y,y),F.bias=-22e-5,F.normalBias=.035,F.intensity=u?.32:.88,Object.assign(F.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:145}),F.camera.updateProjectionMatrix()}let v=new q(m.z,0,-m.x).normalize(),U=new q().crossVectors(m,v),O=new q(0,1,0),R=p.color.clone(),L=Object.fromEntries(Object.entries(uf).map(([F,C])=>[F,{top:new He(C.top),mist:new He(C.mist),sun:new He(C.sun)}])),_=new He(2373208);function S(F,C=F.position,B,W=h){if(B){let{darkness:he,cloud:Q,dusk:de,fog:we,shelter:Fe}=B,Se=de*(1-.68*Q),tt=x.material.uniforms;tt.grey.value=Q,tt.night.value=he,tt.sunset.value=Se,tt.zenith.value.copy(L.day.top).lerp(L.sunset.top,Se).lerp(L.overcast.top,Q),i.fog.color.copy(L.day.mist).lerp(L.sunset.mist,Se).lerp(L.overcast.mist,Q).lerp(_,he),i.fog.near=Math.min(h,W)*(.13-.1*Q),i.fog.far=Math.min(h,W)*(.94-.16*Q-.38*we),m.setFromSphericalCoords(1,.77+.69*Math.max(de,he),Math.PI/2-s),tt.sun.value.copy(m).applyAxisAngle(O,-f),v.set(m.z,0,-m.x).normalize(),U.crossVectors(m,v),E.color.copy(L.day.sun).lerp(L.sunset.sun,Se).lerp(L.overcast.sun,Q),E.intensity=(2.24+.32*Se)*(1-.87*Q)*(1-.84*he)*(1-.8*Fe),p.color.copy(R).lerp(L.sunset.mist,Se*.4).lerp(_,he*.62),p.intensity=(1.76+.33*Q-.36*Se)*(1-.38*he)*(I?.86:1),i.environmentIntensity=l.ibl*(1-.82*he)*(1-.54*Q)*(1-.8*Fe),E.shadow.intensity=.84*(1-.7*Q)*(1-.85*he)}F.getWorldPosition(x.position);let $=E.target.position.copy(C);if(y){let he=48/y;for(let Q of[v,U]){let de=$.dot(Q);$.addScaledVector(Q,Math.round(de/he)*he-de)}}E.position.copy($).addScaledVector(m,72)}E.position.copy(m).multiplyScalar(72);let T=new AbortController,{signal:z}=T,A,I,D,N=a;async function w(F,C){if(N<C||z.aborted)return;N-=C;let B=await fetch(new URL(l.id+"/"+F,o),{signal:z});if(!B.ok||+B.headers.get("Content-Length")>C)return;let W=await B.arrayBuffer();if(!z.aborted&&W.byteLength<=C)return W}async function M(){let F=Math.min(c.width,e.capabilities.maxTextureSize);if(z.aborted)return"disposed";if(!o||F<512)return"gradient";try{let C=await w("bg_"+F+".webp",F===512?23e3:F===1024?8e4:277e3);if(C&&!z.aborted){let B=await createImageBitmap(new Blob([C]),{imageOrientation:"flipY"});z.aborted||B.width!==F||B.height!==F/2?B.close():(A=new Wt(B),A.colorSpace=It,A.wrapS=Jt,A.generateMipmaps=!1,A.minFilter=qt,A.needsUpdate=!0,x.material.uniforms.clouds.value=A,x.material.uniforms.loaded.value=1)}}catch{}if(!z.aborted&&y&&e.extensions.has("EXT_color_buffer_float")){let C,B;try{let W=await w("env_512.hdr",416e3);if(W&&!z.aborted){let $=new Vc().parse(W);if($.width!==512||$.height!==256)throw Error("HDR V7");C=new vs($.data,$.width,$.height,On,$.type),C.colorSpace=jt,C.flipY=!0,C.minFilter=C.magFilter=qt,C.needsUpdate=!0,B=new ro(e),I=B.fromEquirectangular(C),i.environmentRotation.set(0,f,0),i.environmentIntensity=l.ibl,i.environment=I.texture,p.intensity*=.8}}catch{}finally{C?.dispose(),B?.dispose()}}return z.aborted?"disposed":I?"hdr":A?"webp":"gradient"}function H(){z.aborted||(T.abort(),i.remove(x,p,E,E.target),i.fog=d.fog,i.environment=d.environment,i.environmentRotation.copy(d.rotation),i.environmentIntensity=d.intensity,e.shadowMap.enabled=d.shadows,e.shadowMap.type=d.type,e.toneMapping=d.tone,e.toneMappingExposure=d.exposure,E.dispose(),x.geometry.dispose(),x.material.dispose(),A?.image.close(),A?.dispose(),I?.dispose())}return{update:S,get gpuBytes(){return(A?A.image.width*A.image.height*4:0)+(I?I.width*I.height*8:0)+y*y*8},load:()=>D??=M(),dispose:H}}function hf([i,e,t,n,s,r,o],a){e.repeat.set(.25,.25);let c=new mi({map:i,normalMap:e,roughnessMap:t});a&&(c.defines.MULTILANE=1),c.normalScale.set(.48,.48),o&&(c.defines.ROAD_DETAIL=1);let l=c.userData.beam=a?.userData.beam??{value:0},u=c.userData.rain=a?.userData.rain??{value:0};return c.onBeforeCompile=h=>{h.uniforms.beam=l,h.uniforms.wetRoad=u;for(let[d,f]of Object.entries({stone:n,soil:s,grass:r,cracks:o}))f&&(h.uniforms[d]={value:f});h.vertexShader=(a?`attribute vec3 roadInfo; varying vec3 vInfo;
`:"")+`attribute vec4 roadMask; varying vec4 vRoad;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vRoad=roadMask;`+(a?"vInfo=roadInfo;":"")),h.fragmentShader=(a?`varying vec3 vInfo;
`:"")+av+h.fragmentShader.replace("#include <map_fragment>",lv).replace("#include <opaque_fragment>",`
          float cone = smoothstep(-3.52,-2.24,p.x)*(1.-smoothstep(3.2,4.,p.x));
          outgoingLight += vec3(.082,.074,.055)*mix(.36,1.,diffuseColor.r*2.)*cone*beam*(1.-smoothstep(6.,45.,gl_FragCoord.z/gl_FragCoord.w));
          #include <opaque_fragment>
        `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.94,clamp(.54+.44*orm.g-.17*wetRoad-.08*tracks+.09*paint,.38,1.),paved);`).replace("#include <normal_fragment_maps>",`
        vec3 detail=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        detail.xy*=normalScale*mix(.28,1.,paved);
        normal=normalize(tbn*detail);`)},c}var av=`
varying vec4 vRoad;
uniform float beam, wetRoad;
uniform sampler2D stone, soil, grass;
#ifdef ROAD_DETAIL
uniform sampler2D cracks;
#endif
// Couverture filtr\xE9e, y compris pour un trait plus fin qu'un pixel.
float band(float x,float radius,float pixel){
  float w=max(.003,pixel*.55);
  return (1.-smoothstep(max(0.,radius-w),radius+w,abs(x)))*min(1.,radius/w);
}
`,lv=`
  vec2 p=vMapUv;
  float x=abs(p.x), s=p.y;
  vec3 grain=texture2D(map,p*.25).rgb;
  vec3 orm=texture2D(roughnessMap,p*.25).rgb;
  vec3 gravel=texture2D(stone,p*.42).rgb;
  vec3 earth=texture2D(soil,p*.31).rgb;
  vec3 lawn=texture2D(grass,p/3.2).rgb;
  // Deux \xE9chelles non synchronis\xE9es cassent le pavage et font varier les rives.
  float patchiness=texture2D(stone,mat2(.041,.032,-.032,.041)*p).r-.15;
  float fine=gravel.g-.15;
  float wave=sin(.59*s+p.x)*.09+sin(1.43*s-p.x)*.045+patchiness*.9;
  #ifdef MULTILANE
  float zone=floor(vInfo.x+.5);
  float dist=vInfo.z+.38*wave+.46*fine;
  if(zone==3.) dist=2.;
  if(zone==4. || zone>=6. || (zone==1. && vInfo.y<0.)) dist=-1.;
  float paved=1.-smoothstep(-.045,.085,dist);
  #else
  float verge=x-4.+.38*wave+.46*fine;
  // Union de la route et de l'acc\xE8s avec cong\xE9 arrondi de 2,8 m.
  float branch=max(vRoad.x,x-(p.x>0.?16.:19.));
  vec2 q=vec2(verge,branch)-2.8;
  float dist=2.8-length(min(q,vec2(0.)));
  float paved=mix(1.-smoothstep(-.045,.085,dist),1.,vRoad.y);
  #endif
  float vergeNoise=dist+wave+fine*.8;
  vec3 shoulder=mix(gravel*vec3(1.36,1.22,1.04),earth*1.35,smoothstep(.15,.83,vergeNoise));
  shoulder=mix(shoulder,lawn*vec3(1.23,1.19,1.03),smoothstep(.72,1.46,vergeNoise+2.*(lawn.g-.15)));

  // Rive int\xE9gr\xE9e au relief : pas de calque coplanaire traversant les acc\xE8s.
  float bank=smoothstep(-3.,.2,vRoad.w+wave+fine);
  shoulder=mix(shoulder,mix(gravel*.71,earth*vec3(2.4,2.4,2.1),smoothstep(.2,2.8,vRoad.w+fine)),bank);

  float drift=.035*sin(.53*s)+.06*sin(.19*s);
  #ifdef MULTILANE
  float wheel=abs(abs((fract(vRoad.x)-.5)*vRoad.y-drift)-.89);
  float tracks=zone==0. ? 1.-smoothstep(.04,.44,wheel) : 0.;
  float paint=0.;
  #else
  float wheel=abs(abs(x-1.91-drift)-.89);
  float tracks=(1.-smoothstep(.04,.44,wheel))*(1.-smoothstep(3.2,3.8,x));
  #endif
  vec3 asphalt=grain*.355;
  #ifdef ROAD_DETAIL
    vec2 other=mat2(.14,.08,-.08,.14)*p;
    vec3 second=texture2D(cracks,other+vec2(.09*wave,0.)).rgb;
    asphalt=mix(asphalt,second*.9,clamp(.35+patchiness*2.,.12,.7));
  #endif
  asphalt*=clamp(1.+patchiness*.94-.23*tracks+.1*wave,.58,1.35)*mix(.83,1.,orm.r);
  #ifndef MULTILANE
  asphalt+=vec3(.034,.026,.015)*smoothstep(-.48,.06,dist)*(1.-vRoad.y);

  float px=fwidth(p.x), py=fwidth(s);
  float dash=band(mod(s+6.,12.)-6.,2.,py);
  float edge=band(x-3.68,.065,px)*smoothstep(1.4,1.55,branch);
  float entry=band(x-4.17,.105,px)*band(mod(s+.5,1.)-.5,.24,py)*(1.-smoothstep(-.15,.0,branch));
  float paint=max(max(edge,entry),band(x,.078,px)*dash);
  float chips=clamp(.76+1.6*(grain.r-.25)+fine*.45,.22,.97);
  asphalt=mix(asphalt,vec3(.91,.875,.73),paint*chips);
  #endif
  diffuseColor.rgb=mix(shoulder,asphalt*(1.-.24*wetRoad),paved)*vRoad.z;
`;var nm={low:[256,256,1,2],high:[512,512,4,1],ultra:[1024,512,8,.5]},cv={Asphalt001:{256:[17742,3906,8158],512:[87362,67838,51826],1024:[345382,390914,213640]},Gravel018:{256:[18300],512:[65268]},brown_mud_leaves_01:{256:[18208],512:[80662]},Grass004:{256:[18654],512:[85026]},asphalt_02:{512:[70968]}};function uv(i="low"){let[e,t,n,s]=nm[i]??nm.low,r=[];function o(a,c,l=0){let u=a+"/"+c+"/"+["diff","nor","orm"][l]+".webp";r.push({path:u,size:c,bytes:cv[a][c][l],color:l===0})}for(let a=0;a<3;a++)o("Asphalt001",e,a);for(let a of["Gravel018","brown_mud_leaves_01","Grass004"])o(a,t);return e>256&&o("asphalt_02",512),{files:r,anisotropy:n,step:s,bytes:r.reduce((a,c)=>a+c.bytes,0)}}function hv({start:i,end:e,sample:t,extent:n=9,step:s=2,accesses:r=[],deck:o=!1,shade:a=()=>1,shore:c=()=>-100}){if(!(e>i&&s>0&&n>4))throw RangeError("Dimensions de route");let l=new Set([i,e]);for(let v=i+s;v<e;v+=s)l.add(v);for(let{from:v,to:U}of r){if(!(U>v))throw RangeError("Acc\xE8s invers\xE9");for(let O of[v-4,v,(v+U)/2,U,U+4])O>i&&O<e&&l.add(O)}let u=[0,2,4];for(let v=4.5;v<n;v+=v<7?1:2)u.push(v);u.push(n);let h=u.slice(1).reverse().map(v=>-v).concat(u),d=[],f=[],m=[],x=[],g=[],p=new q,E=new q;for(let v of[...l].sort((U,O)=>U-O))for(let U of h){let O=d.length/3,R=t(v,U);d.push(R.x,R.y,R.z),p.subVectors(t(v,U+.05),t(v,U-.05)),E.subVectors(t(v+.05,U),t(v-.05,U)),p.cross(E).normalize(),f.push(p.x,p.y,p.z),m.push(U,v);let L=1e4;if(!o)for(let{from:_,to:S,side:T=1}of r)U*T>0&&(L=Math.min(L,Math.max(_-v,v-S)));if(x.push(L,o?1:0,a(v,U),c(v,U)),O>=h.length&&U!==-n){let _=O-h.length-1;g.push(_,_+1,O,_,O,O-1)}}let y=new bt;for(let[v,U,O]of[["position",d,3],["normal",f,3],["uv",m,2],["roadMask",x,4]])y.setAttribute(v,new it(U,O));return y.setIndex(g),y}function im({baseURL:i,profile:e="low",meadow:t,maxBytes:n=1572864}){let s=uv(e),r=new AbortController,o=[],a=new Map,c,l,u;function h(){for(let m of o)m.userData.sharedMeadow||(m.dispose(),m.image.close());o.length=0}async function d(){let{signal:m}=r;if(!i||s.bytes>n||m.aborted)return!1;try{for(let x of s.files){if(t&&x.path.startsWith("Grass004/")){let v=await t();if(m.aborted)return!1;o.push(v);continue}let g=await fetch(new URL(x.path,i),{signal:m});if(!g.ok)throw Error(x.path);let p=await g.blob();if(p.size!==x.bytes)throw Error(x.path);let E=await createImageBitmap(p,{imageOrientation:"flipY",colorSpaceConversion:"none"});if(m.aborted||E.width!==x.size||E.height!==x.size)throw E.close(),Error(x.path);let y=new Wt(E);o.push(y),x.color&&(y.colorSpace=It),y.wrapS=y.wrapT=Jt,y.anisotropy=s.anisotropy,y.needsUpdate=!0}return c=hf(o),!0}catch{return h(),!1}}function f(m){let x=a.get(m);if(x){m.removeFromParent(),m.geometry.dispose();for(let[g,p]of x)g.visible=p;a.delete(m)}}return{get gpuBytes(){return o.reduce((m,x)=>m+(x.userData.sharedMeadow?0:x.image.width**2*16/3),0)},get multi(){return l??=hf(o,c)},get material(){return c},load:()=>u??=d(),mount(m,x,g=[]){if(!c||r.signal.aborted)return null;let p=new Xt(hv({step:s.step,...x}),c);p.receiveShadow=!0,m.add(p),a.set(p,g.map(E=>[E,E.visible]));for(let E of g)E.visible=!1;return p},remove:f,dispose(){if(!r.signal.aborted){r.abort();for(let m of a.keys())f(m);l?.dispose(),c?.dispose(),h()}}}}var wa=new URL("../library/v7/",document.currentScript?.src||document.baseURI),fv=["low","high","ultra"];function rm(){let i=new URLSearchParams(location.search).get("v7");if(i==="off"||i==="0")return null;if(fv.includes(i))return i;let e=navigator.hardwareConcurrency||4,t=navigator.deviceMemory;return e<=4||t&&t<=4?"low":"high"}var ff={pine:{glb:"pine_tree_01/pine_tree_01_a",h:20.35,imp:{file:"pine_tree_01_a",w:9.109,h:21.371,cy:10.097}},fir:{glb:"fir_sapling_medium/fir_sapling_medium_a",h:8.82,imp:{file:"fir_sapling_medium_a",w:5.548,h:9.262,cy:4.327}},leaf:{glb:"tree_small_02/tree_small_02",h:4.55,imp:{file:"tree_small_02",w:5.936,h:4.783,cy:2.253}}},sm={boulder:{id:"boulder_01",size:1.8,lods:[100,25],imp:{r:1.126,c:[-.119,.43,-.034]}},cliff:{id:"rock_face_01",size:4.9,lods:[150,50,15],imp:null},fern:{id:"fern_02",size:.9,lods:[80,15],imp:null,variants:["fern_02_a","fern_02_b","fern_02_c","fern_02_d"]}},Gc={Grass004:{low:[512,0,0],high:[1024,512,0],ultra:[1024,1024,0],tile:3.2,relief:.9},mossy_rock:{low:[256,256,0],high:[512,512,256],ultra:[1024,512,512],tile:3}},dv=[[/_cards_diff_512\.webp$/,"_cards_diff_1024.webp"],[/_cards_nor_256\.webp$/,"_cards_nor_512.webp"],[/_cross_diff_256\.webp$/,"_cross_diff_512.webp"],[/_cross_nor_128\.webp$/,"_cross_nor_256.webp"],[/tex\/(pine_tree_01|fir_sapling_medium|tree_small_02)\/256\//,"tex/$1/512/"],[/tex\/(boulder_01|rock_face_01)\/512\/(diff|nor)\.webp$/,"tex/$1/1024/$2.webp"],[/tex\/(boulder_01|rock_face_01|fern_02)\/256\/orm\.webp$/,"tex/$1/512/orm.webp"]];function om({renderer:i,scene:e,camera:t,profile:n,sky:s,ambient:r,sun:o}){let a=new Ts;n==="ultra"&&a.setURLModifier(J=>dv.reduce((ee,[fe,se])=>ee.replace(fe,se),J));let c=new Rs(a),l=new ni(a),u=new Map;a.addHandler(/\.webp$/i,{load(J,ee,fe,se){let be=a.resolveURL(new URL(J,wa).href);u.has(be)||u.set(be,l.loadAsync(J)),u.get(be).then(Te=>ee(Te.clone()),se)}});let h={textures:new Set,materials:new Set,geometries:new Set,meshes:[]},d={profile:n,ready:!1,failed:null,bytes:0,files:0,gpuTextures:0,instances:{},frame:[]},f=null,m=!1,x=!1,g=null,p=!1,E=!1,y={},v={on:{value:0},color:{value:new He(1,1,1)}},U=null;function O(J){let ee=J.onBeforeCompile;J.onBeforeCompile=(se,be)=>{ee?.call(J,se,be),se.uniforms.v7VeilOn=v.on,se.uniforms.v7Veil=v.color,se.fragmentShader=`uniform float v7VeilOn;
uniform vec3 v7Veil;
`+se.fragmentShader.replace("#include <fog_fragment>",`#ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
          #else
            float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
          #endif
          gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * mix( vec3( 1.0 ), v7Veil, v7VeilOn ), fogFactor );
        #endif`)};let fe=J.customProgramCacheKey?.call(J);J.customProgramCacheKey=()=>(fe??"")+"-veil"}let R=new Map;function L(J,ee){if(R.has(J))return R.get(J);let fe=J;if((n==="low"||ee&&n!=="ultra")&&fe.isMeshStandardMaterial){let se=new pn({map:fe.map,normalMap:fe.normalMap,alphaTest:fe.alphaTest,side:fe.side,color:fe.color,vertexColors:fe.vertexColors});h.materials.add(se),fe.dispose(),fe=se}fe.fog=!0,fe.alphaTest>0&&(fe.alphaTest=.22,fe.color.multiplyScalar(1.34),fe.toneMapped=!1,O(fe)),fe.map&&(fe.map.anisotropy=n==="low"?2:4),h.materials.add(fe);for(let se of["map","normalMap","roughnessMap","metalnessMap","aoMap"])fe[se]&&h.textures.add(fe[se]);return R.set(J,fe),fe}function _(J,ee,fe){let se=new Ai(J,ee,fe);return se.count=0,se.frustumCulled=!1,se.instanceMatrix.setUsage(ts),e.add(se),h.meshes.push(se),se}function S(J,ee,fe=!1){let se=[];return x||(J.updateMatrixWorld(!0),J.traverse(be=>{if(be.isMesh){if(ee){let Te=be,ye=!1;for(;Te;)ye||=Te.name===ee,Te=Te.parent;if(!ye)return}h.geometries.add(be.geometry),se.push({geometry:be.geometry,material:L(be.material,fe),local:be.matrixWorld.clone()})}})),se}function T(J,ee,fe=null){if(x)return;let se={name:J,levels:ee.map(be=>({px:be.px,parts:be.parts.map(Te=>({...Te,mesh:_(Te.geometry,Te.material,64)}))})),imp:fe,list:[]};if(fe){let be=new dt(1,1);be.setAttribute("cell",new $n(new Float32Array(64),1).setUsage(ts)),h.geometries.add(be),fe.mesh=_(be,fe.material,64)}y[J]=se,d.instances[J]=[0,0,0,0]}function z(J){h.textures.add(J);let ee=new kt({map:J,toneMapped:!1,alphaTest:.3,side:Et});return ee.onBeforeCompile=fe=>{fe.vertexShader=`attribute float cell;
`+fe.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = vec2((mod(cell, 4.0) + vMapUv.x) / 4.0, 1.0 - (floor(cell / 4.0) + 1.0 - vMapUv.y) / 2.0);`)},ee.customProgramCacheKey=()=>"v7-impostor",O(ee),h.materials.add(ee),ee}let A=(J,ee=!0)=>new Promise((fe,se)=>l.load(new URL(J,wa).href,be=>{if(x){be.dispose(),se(new Error("disposed"));return}ee&&(be.colorSpace=It),h.textures.add(be),fe(be)},void 0,se)),I=new Map;function D(J,ee=!0){return I.has(J)||I.set(J,A(J,ee)),I.get(J)}let N=J=>new Promise((ee,fe)=>c.load(new URL(J,wa).href,ee,void 0,fe));async function w(){let J=n==="low",ee=[];for(let[fe,se]of Object.entries(ff))ee.push((async()=>{let[be,Te,ye]=await Promise.all([J?null:N("models/"+se.glb+"_lod0.glb"),N("models/"+se.glb+"_lod1.glb"),D("impostors/"+se.imp.file+(n==="ultra"?"_imp_512.webp":"_imp_256.webp"))]);if(x)return;let Ce=[];be&&Ce.push({px:100,parts:S(be.scene)}),Ce.push({px:25,parts:S(Te.scene,null,!0)}),T(fe,Ce,{...se.imp,material:z(ye)}),y[fe].height=se.h,y[fe].tree=!0})());for(let[fe,se]of Object.entries(sm))ee.push((async()=>{let be=se.lods.map((Ce,Oe)=>"models/"+se.id+"/"+se.id+"_lod"+Oe+".glb"),Te=await Promise.all(be.map((Ce,Oe)=>J&&Oe===0?null:N(Ce))),ye=se.imp?await D("impostors/"+se.id+"_imp_512.webp"):null;if(!x)for(let Ce of se.variants||[null]){let Oe=[];Te.forEach((Je,Ve)=>Je&&Oe.push({px:se.lods[Ve],parts:S(Je.scene,Ce,Ve>0)})),T(Ce?fe+":"+Ce:fe,Oe,ye?{r:se.imp.r,c:se.imp.c,w:2*se.imp.r,h:2*se.imp.r,cy:se.imp.c[1],material:z(ye),prop:!0}:null),y[Ce?fe+":"+Ce:fe].height=se.size}})());await Promise.all(ee)}let M=null;function H(J,ee,fe,se){let be=Gc[J],[Te,ye,Ce]=be[n],Oe=se?n==="low"?new pn({color:ee,side:Et}):new mi({color:ee,side:Et,roughness:1,metalness:0}):new kt({color:ee,side:Et});h.materials.add(Oe);let Je={value:null};se||(Oe.toneMapped=!1,Oe.onBeforeCompile=at=>{at.uniforms.v7Nor=Je,at.uniforms.v7Relief={value:be.relief},at.fragmentShader=`uniform sampler2D v7Nor;
uniform float v7Relief;
`+at.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          #ifdef USE_MAP
          vec3 v7n = texture2D(v7Nor, vMapUv).xyz * 2.0 - 1.0;
          const vec3 v7L = vec3(-0.35, 0.45, 0.82);
          diffuseColor.rgb *= clamp(1.0 + v7Relief * (dot(normalize(v7n), normalize(v7L)) - normalize(v7L).z), 0.55, 1.35);
          #endif`)},Oe.customProgramCacheKey=()=>"v7-ground-"+(ye?"relief":"flat"));let Ve=(at,ne,Ne)=>ne?D(`surfaces/${J}/${ne}/${at}.webp`,Ne).then(Ee=>(Ee.wrapS=Ee.wrapT=Jt,Ee.anisotropy=n==="low"?2:4,Ee)):null;return va().then(()=>Promise.all([Ve("diff",Te,!0),Ve("nor",ye,!1),Ve("orm",Ce,!1)])).then(([at,ne,Ne])=>{x||(Oe.map=at,se?(Oe.normalMap=ne,Ne&&(Oe.roughnessMap=Ne,Oe.aoMap=Ne,Oe.aoMapIntensity=.6)):ne?Je.value=ne:Oe.onBeforeCompile=()=>{},Oe.color.setHex(fe.tint??16777215),Oe.needsUpdate=!0,C(Oe))}).catch(()=>{fe.map&&!x&&(Oe.map=fe.map,Oe.color.copy(fe.color),Oe.needsUpdate=!0)}),Oe}let F=new Map;function C(J){let ee=F.get(J)||1;for(let fe of["map","normalMap","roughnessMap","aoMap"])J[fe]&&J[fe].repeat.set(ee,ee)}function B(J){return!E||!m?J:(M||(M={...J,meadow:H("Grass004",6261300,J.meadow,!1),rock:H("mossy_rock",8222833,J.rock,!0)},F.set(M.meadow,9/Gc.Grass004.tile),F.set(M.rock,6/Gc.mossy_rock.tile)),M)}let W=im({baseURL:new URL("surfaces/",wa),profile:n,async meadow(){let J=await D("surfaces/Grass004/"+Gc.Grass004[n][0]+"/diff.webp");return J.wrapS=J.wrapT=Jt,J.anisotropy=n==="low"?2:4,J.userData.sharedMeadow=!0,J}}),$=new Map,he=new q;function Q(J){if(!!f===J)return;if(!J){f.dispose(),f=null,e.add(s,r,o),s.material.map.needsUpdate=!0;return}e.remove(s,r,o),s.material.map.dispose(),f=tm(e,i,{profile:n,baseURL:new URL("sky/",wa),azimuth:-1.84});let ee=f;d.sky="gradient",ee.load().then(fe=>{ee===f&&(d.sky=fe)})}function de(J,ee,fe){let se=W.mount(J,{start:ee,end:ee+100,extent:20,...fe});se&&$.set(ee,se)}function we(J,ee,fe,se,be,Te,ye){let Ce=y[J];return Ce?(Ce.list.push({x:ee,y:fe,z:se,rot:be,scale:Te,sector:ye,level:-1}),!0):!1}function Fe(J,ee,fe,se,be,Te,ye){if(!m)return!1;let Ce=J==="birch"?"leaf":be<14?"fir":"pine";return we(Ce,ee,fe,se,Te,be/ff[Ce].h,ye)}function Se(J,ee,fe,se,be,Te,ye,Ce=0){if(!m)return!1;let Oe=sm[J];return we(Oe.variants?J+":"+Oe.variants[Ce%Oe.variants.length]:J,ee,fe,se,be,Te,ye)}function tt(J){W.remove($.get(J)),$.delete(J);for(let ee of Object.values(y))ee.list=ee.list.filter(fe=>fe.sector!==J)}function ct(){for(let J of $.values())W.remove(J);$.clear();for(let J of h.meshes)J.count=0;for(let J of Object.values(y))J.list.length=0}let K=new ht,Ie=new ht,Me=new In,Ae=new q,Re=new q,We=new q(0,1,0),De=new Ms,ie=new Pn,Le=new Ge;function me(J,ee){if(J.instanceMatrix.count>=ee)return J;let fe=2**Math.ceil(Math.log2(ee)),se=new Ai(J.geometry,J.material,fe);return se.frustumCulled=!1,se.instanceMatrix.setUsage(ts),J.geometry.attributes.cell&&J.geometry.attributes.cell.count<fe&&J.geometry.setAttribute("cell",new $n(new Float32Array(fe),1).setUsage(ts)),e.remove(J),J.dispose(),e.add(se),h.meshes[h.meshes.indexOf(J)]=se,se}function V(J,ee,fe,se){let be=ee.length;for(let Te=se?1:0;Te<ee.length;Te++)if(J>=ee[Te].px){be=Te;break}return fe<0||be===fe||se&&fe===0?be:be<fe?J>=ee[fe-1].px*1.15?be:fe:J<ee[fe].px*.85?be:fe}let P=0;function te(J,ee,fe,se,be,Te){if(!E||!m)return;f.update(t,he.set(se,be,Te),ee,fe),W.material&&(W.material.userData.beam.value=Math.max(ee.darkness,ee.shelter),W.material.userData.rain.value=ee.rain*(1-ee.shelter)),M?.meadow.map&&M.meadow.color.setScalar(U?U.brightness(ee):1-.66*ee.darkness-.17*ee.cloud);let ye=performance.now();P&&(d.frame.push(ye-P),d.frame.length>240&&d.frame.shift()),P=ye,i.getDrawingBufferSize(Le);let Ce=Le.y/(2*Math.tan(t.fov*Math.PI/360));t.updateMatrixWorld(),De.setFromProjectionMatrix(K.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let Oe=t.position,Je=n==="low"||J<.7,Ve=ee.darkness||0,at=ee.cloud||0,ne=U?U.brightness(ee):1-.55*Ve-.2*at,Ne=U&&e.fog?.far?e.fog.far*1.02:1/0;for(let Ee of Object.values(y)){let Ye=Ee.levels.map(()=>0),Ue=0,Pe=Ee.list.length;for(let Ze of Ee.levels)for(let mt of Ze.parts)mt.mesh=me(mt.mesh,Pe);Ee.imp&&(Ee.imp.mesh=me(Ee.imp.mesh,Pe));let et=Ee.imp?.mesh.geometry.attributes.cell;for(let Ze of Ee.list){let mt=Ee.height*Ze.scale;if(ie.center.set(Ze.x,Ze.y+mt*.5,Ze.z),ie.radius=mt*.75,!De.intersectsSphere(ie)||Ne<1/0&&Oe.distanceTo(ie.center)-ie.radius>Ne)continue;let Mt=mt*Ce/Math.max(1,Oe.distanceTo(ie.center)),gn=V(Mt,Ee.levels,Ze.level,Je&&Ee.tree&&Ee.levels.length>1);if(Ze.level=gn,gn<Ee.levels.length){K.compose(Ae.set(Ze.x,Ze.y,Ze.z),Me.setFromAxisAngle(We,Ze.rot),Re.setScalar(Ze.scale));for(let xn of Ee.levels[gn].parts)xn.mesh.setMatrixAt(Ye[gn],Ie.multiplyMatrices(K,xn.local));Ye[gn]++}else if(Ee.imp){let xn=Oe.x-Ze.x,yr=Oe.z-Ze.z,sn=Math.atan2(xn,yr),vi=Math.round((sn-Ze.rot)/(Math.PI/4))%8;vi<0&&(vi+=8);let Ls=Ee.imp.c?Ee.imp.c[0]:0,Ds=Ee.imp.c?Ee.imp.c[2]:0,Sn=Math.cos(Ze.rot),Bn=Math.sin(Ze.rot);K.compose(Ae.set(Ze.x+(Ls*Sn+Ds*Bn)*Ze.scale,Ze.y+Ee.imp.cy*Ze.scale,Ze.z+(-Ls*Bn+Ds*Sn)*Ze.scale),Me.setFromAxisAngle(We,sn),Re.set(Ee.imp.w*Ze.scale,Ee.imp.h*Ze.scale,1)),Ee.imp.mesh.setMatrixAt(Ue,K),et.setX(Ue,vi),Ue++}}Ee.levels.forEach((Ze,mt)=>{for(let Mt of Ze.parts)Mt.mesh.count=Ye[mt],Mt.mesh.instanceMatrix.needsUpdate=!0,Mt.mesh.castShadow=n!=="low"&&Ee.tree&&mt===0&&Ye[mt]>0}),Ee.imp&&(Ee.imp.mesh.count=Ue,Ee.imp.mesh.instanceMatrix.needsUpdate=!0,et.needsUpdate=!0,Ee.imp.material.color.setScalar(ne)),d.instances[Ee.name]=[...Ye,Ue]}}function le(){let J=performance.getEntriesByType("resource").filter(be=>be.name.includes("/library/v7/"));d.files=J.length,d.bytes=J.reduce((be,Te)=>be+(Te.transferSize||Te.encodedBodySize||0),0);let ee=0,fe=new Set;for(let be of h.textures){if(fe.has(be.source))continue;fe.add(be.source);let Te=be.image;Te?.width&&(ee+=Te.width*Te.height*4*(4/3))}d.gpuTextures=ee+W.gpuBytes+(f?.gpuBytes||0);let se=[...d.frame].sort((be,Te)=>be-Te);d.frameP50=se.length?se[Math.floor(se.length*.5)]:null,d.frameP95=se.length?se[Math.floor(se.length*.95)]:null}return{get active(){return E},get ready(){return m},journey(J,ee){E=!!J&&!x,Q(E&&m),ct(),!(!E||p)&&(p=!0,g=ee,va().then(async()=>{x||(await w(),x||(d.road=await W.load()))}).then(()=>{x||(m=d.ready=!0,E&&(Q(!0),g?.()))}).catch(fe=>{if(!x){d.failed=String(fe?.message||fe),m=d.ready=!1,Q(!1),ct();for(let se of Object.values(y))se.list.length=0}}))},get multiMaterial(){return W.multi},get roadMaterials(){return[W.material,W.multi].filter(Boolean)},surfaceTexture(J,ee){return D(`surfaces/${J}/${ee}/diff.webp`).then(fe=>(fe.wrapS=fe.wrapT=Jt,fe.anisotropy=n==="low"?2:4,fe))},landscape(J){U=J,v.on.value=J?1:0,J&&v.color.value.copy(J.veil)},bush(J,ee,fe,se,be,Te,ye){return m?we(J,ee,fe,se,Te,be/ff[J].h,ye):!1},get paved(){return E&&m&&!!W.material},terrain:B,road:de,tree:Fe,prop:Se,drop:tt,clear:ct,update:te,snapshot(){return le(),{...d,frame:void 0,active:E,instances:JSON.parse(JSON.stringify(d.instances))}},dispose(){Q(!1),W.dispose(),x=!0,E=!1;for(let J of h.meshes)e.remove(J),J.dispose();for(let J of h.geometries)J.dispose();for(let J of h.materials)J.dispose();for(let J of h.textures)J.dispose();I.clear(),u.clear()}}}var pv=Object.freeze({id:"scandinavia",ground:{layers:{grass:"Grass004",dry:"grass_ground",soil:"brown_mud_leaves_01",rock:"mossy_rock"},sizes:{low:{dry:256,soil:256,rock:256},high:{dry:512,soil:512,rock:512},ultra:{dry:512,soil:512,rock:1024}},scale:{grass2:7.7,dry:4.6,soil:3.4,rock:4.2},palette:{lush:[.8,.96,.7],sun:[1.14,1.06,.78],dry:[1.05,1,.8],soil:[.78,.74,.66],rock:[.98,.98,.94]},mix:{dry:.7,soil:.9,rockSlope:[.5,.85],outcrop:[.66,.76],wet:.3}},grass:{low:null,high:{perCell:16,behind:6,ahead:34,band:[.6,12],height:[.42,.85],width:[1.3,1.9],tone:.62},ultra:{perCell:36,behind:8,ahead:48,band:[.4,18],height:[.42,.95],width:[1.3,2],tone:.62}},species:{bush:[{asset:"fir",height:[.9,2.2]},{asset:"leaf",height:[1,2.4]}],fern:{scale:[.8,1.9]},stone:{scale:[.22,.6]}},edges:{low:{bushes:6,stones:4,ferns:0},high:{bushes:12,stones:9,ferns:14},ultra:{bushes:18,stones:14,ferns:22}},shore:{bays:[[5,71],[3.6,23],[2.2,9.7],[1,4.3]],max:34,reedDepth:.7},relief:{terrace:1.6,crease:1.1,from:16,to:46},veil:[.6,.71,.77],night:{darkness:.8,cloud:.17,shelter:.35}}),mv={scandinavia:pv};function am(i,e){return e?mv.scandinavia:null}function Ea(i,e={}){let t=i.night;return(1-t.darkness*(e.darkness||0))*(1-t.cloud*(e.cloud||0))*(1-t.shelter*(e.shelter||0))}var Ps=i=>`vec3(${i.map(e=>e.toFixed(3)).join(",")})`;function lm(i,{maps:e,biome:t,profile:n,wet:s}){let r=t.ground,o=r.palette,a=r.mix,c=r.scale,l=i.onBeforeCompile,u={landDry:{value:e.dry},landSoil:{value:e.soil},landRock:{value:e.rock},landWet:s};i.onBeforeCompile=(d,f)=>{l?.call(i,d,f),Object.assign(d.uniforms,u),d.vertexShader=`attribute vec3 land;
varying vec3 vLandWorld;
varying vec3 vLand;
`+d.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
 vLandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
 vLand = land;`),d.fragmentShader=`uniform sampler2D landDry, landSoil, landRock;
uniform float landWet;
varying vec3 vLandWorld;
varying vec3 vLand;
float landHash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float landNoise(vec2 q){
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(landHash(i), landHash(i + vec2(1, 0)), f.x), mix(landHash(i + vec2(0, 1)), landHash(i + 1.0), f.x), f.y);
}
`+d.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        #ifdef USE_MAP
        {
          vec2 w = vLandWorld.xz;
          float macro = landNoise(w * 0.031) * 0.6 + landNoise(w * 0.083 + 3.1) * 0.4;
          float meso = landNoise(w * 0.19 + 7.3);
          // Herbe : seconde lecture tourn\xE9e \xE0 une autre \xE9chelle, m\xEAl\xE9e par plaques (r\xE9p\xE9tition cass\xE9e).
          vec3 second = texture2D(map, mat2(0.8, -0.6, 0.6, 0.8) * w / ${c.grass2.toFixed(2)}).rgb;
          vec3 col = mix(sampledDiffuseColor.rgb, second, 0.3 + 0.4 * smoothstep(0.3, 0.7, meso));
          col *= mix(${Ps(o.lush)}, ${Ps(o.sun)}, smoothstep(0.25, 0.8, macro));
          col *= 0.9 + 0.2 * landNoise(w * 0.73 + 1.7);
          // Herbe s\xE8che en plaques claires.
          vec3 dry = texture2D(landDry, w / ${c.dry.toFixed(2)}).rgb * ${Ps(o.dry)};
          col = mix(col, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * ${a.dry.toFixed(2)});
          // Sous-bois : sous les arbres et par plaques dans la for\xEAt dense, bord irr\xE9gulier.
          vec3 soil = texture2D(landSoil, w / ${c.soil.toFixed(2)}).rgb * ${Ps(o.soil)};
          float under = 1.0 - smoothstep(0.5, 0.97, vLand.x + (meso - 0.5) * 0.18);
          float forest = smoothstep(0.55, 0.95, vLand.y) * smoothstep(0.32, 0.7, meso + macro * 0.3);
          col = mix(col, soil, clamp(under * 1.25 + forest * 0.6, 0.0, 1.0) * ${a.soil.toFixed(2)});
          // Roche : pentes raides et affleurements sur pente moyenne.
          float slope = vLand.z + (meso - 0.5) * 0.2;
          float rocky = smoothstep(${a.rockSlope[0].toFixed(2)}, ${a.rockSlope[1].toFixed(2)}, slope);
          rocky = max(rocky, smoothstep(${a.outcrop[0].toFixed(2)}, ${a.outcrop[1].toFixed(2)}, landNoise(w * 0.085 + 11.0)) * smoothstep(0.16, 0.36, slope));
          vec3 rock = texture2D(landRock, w / ${c.rock.toFixed(2)}).rgb * ${Ps(o.rock)};
          col = mix(col, rock, rocky);
          // Pluie : sol plus sombre et plus satur\xE9.
          col *= 1.0 - ${a.wet.toFixed(2)} * landWet;
          diffuseColor.rgb = diffuse * col;
        }
        #endif`)};let h=i.customProgramCacheKey?.()??"";return i.customProgramCacheKey=()=>h+"-land-"+n,i.needsUpdate=!0,u}function cm(i,{dry:e,biome:t,profile:n}){if(!i||i.userData.v73Lawn)return;i.userData.v73Lawn=!0;let s=t.ground,r=s.palette,o=s.scale,a=i.onBeforeCompile;i.onBeforeCompile=(l,u)=>{a?.call(i,l,u),l.fragmentShader.includes("lawn*vec3(1.23,1.19,1.03)")&&(l.uniforms.landDry={value:e},l.fragmentShader=l.fragmentShader.replace("void main()",`uniform sampler2D landDry;
float landHash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float landNoise(vec2 q){
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(landHash(i), landHash(i + vec2(1, 0)), f.x), mix(landHash(i + vec2(0, 1)), landHash(i + 1.0), f.x), f.y);
}
vec3 landLawn(vec3 lawn, vec2 q){
  float macro = landNoise(q * 0.031) * 0.6 + landNoise(q * 0.083 + 3.1) * 0.4;
  float meso = landNoise(q * 0.19 + 7.3);
  vec3 second = texture2D(grass, mat2(0.8, -0.6, 0.6, 0.8) * q / ${o.grass2.toFixed(2)}).rgb;
  vec3 c = mix(lawn, second, 0.3 + 0.4 * smoothstep(0.3, 0.7, meso));
  c *= mix(${Ps(r.lush)}, ${Ps(r.sun)}, smoothstep(0.25, 0.8, macro)) * (0.9 + 0.2 * landNoise(q * 0.73 + 1.7));
  vec3 dry = texture2D(landDry, q / ${o.dry.toFixed(2)}).rgb * ${Ps(r.dry)};
  return mix(c, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * ${s.mix.dry.toFixed(2)});
}
void main()`).replace("lawn*vec3(1.23,1.19,1.03)","landLawn(lawn,p)*vec3(1.23,1.19,1.03)"))};let c=i.customProgramCacheKey?.()??"";i.customProgramCacheKey=()=>c+"-lawn-"+n,i.needsUpdate=!0}var Hc=2;function gv(){let i=new bt,e=[],t=[],n=[];for(let s=0;s<3;s++){let r=s*Math.PI/3,o=Math.cos(r)*.5,a=Math.sin(r)*.5,c=e.length/3;e.push(-o,0,-a,o,0,a,o,1,a,-o,1,-a),t.push(0,0,1,0,1,1,0,1),n.push(c,c+1,c+2,c,c+2,c+3)}return i.setAttribute("position",new it(e,3)),i.setAttribute("uv",new it(t,2)),i.setIndex(n),i}function um({scene:i,spec:e,palette:t,place:n,seed:s}){let r=gv(),o=Math.ceil((e.behind+e.ahead)/Hc)+1,a=o*e.perCell,c=new Float32Array(a);r.setAttribute("tuft",new $n(c,1));let l={value:0},u=new kt({color:16777215,side:Et,alphaTest:.42,visible:!1});u.onBeforeCompile=L=>{L.uniforms.grassTime=l,L.vertexShader=`attribute float tuft;
uniform float grassTime;
`+L.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv.x = tuft + vMapUv.x * 0.4;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vec3 base = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
          transformed.x += uv.y * uv.y * 0.07 * sin(grassTime * 1.6 + base.x * 0.31 + base.z * 0.23);`)},u.customProgramCacheKey=()=>"v73-grass";let h=new Ai(r,u,a);h.count=0,h.frustumCulled=!1,h.instanceMatrix.setUsage(ts),h.setColorAt(0,new He),h.instanceColor.setUsage(ts),i.add(h);let d=new Map,f=new ht,m=new In,x=new q,g=new q,p=new q(0,1,0),E=new He,y=new He().setRGB(...t.lush),v=new He().setRGB(...t.sun);function U(L){let _=(s*9973+L*7919)%2147483646+1,S=()=>(_=_*48271%2147483647)/2147483647,T={n:0,matrices:new Float32Array(e.perCell*16),colors:new Float32Array(e.perCell*3),windows:new Float32Array(e.perCell)};for(let z=0;z<e.perCell;z++){let A=L*Hc+S()*Hc,I=S()<.5?-1:1,D=e.band[0]+(e.band[1]-e.band[0])*S()**1.7,N=e.height[0]+(e.height[1]-e.height[0])*S(),w=e.width[0]+(e.width[1]-e.width[0])*S(),M=S()*Math.PI,H=S(),F=S()*.6,C=n(A,I,D);C&&(f.compose(x.set(C.x,C.y-.05,C.z),m.setFromAxisAngle(p,M),g.set(w*N,N,w*N)),f.toArray(T.matrices,T.n*16),E.copy(y).lerp(v,H).multiplyScalar(e.tone*(.85+.3*S())),E.toArray(T.colors,T.n*3),T.windows[T.n]=F,T.n++)}return T}let O=null,R=!0;return{mesh:h,get count(){return h.count},ready(L){u.map!==L&&(u.map=L,u.visible=!!L,u.needsUpdate=!0)},update(L,_,S){l.value=S,u.color.setScalar(_);let T=Math.floor((L-e.behind)/Hc),z=T+o-1;if(T===O&&!R)return;O=T,R=!1;for(let I of d.keys())(I<T||I>z)&&d.delete(I);let A=0;for(let I=T;I<=z;I++){d.has(I)||d.set(I,U(I));let D=d.get(I);h.instanceMatrix.array.set(D.matrices.subarray(0,D.n*16),A*16),h.instanceColor.array.set(D.colors.subarray(0,D.n*3),A*3),c.set(D.windows.subarray(0,D.n),A),A+=D.n}h.count=A,h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0,r.attributes.tuft.needsUpdate=!0},reset(){d.clear(),R=!0,h.count=0},dispose(){i.remove(h),h.dispose(),r.dispose(),u.dispose()}}}function hm(){return new URLSearchParams(location.search).get("landscape")!=="off"}function fm({scene:i,profile:e,v7:t,redraw:n=()=>{}}){let s=null,r=null,o=1,a=new WeakSet,c={value:0},l=new He,u={active:!1,grass:0,ground:!1},h=new Set,d=new Set;return{get active(){return!!s},get biome(){return s},journey(f,m,x){s=t?.paved?am(f,m):null,o=(f.seed*31+7)%2147483646+1,u.active=!!s,t?.landscape(s?{veil:l.setRGB(...s.veil),brightness:p=>Ea(s,p)}:null),r?.dispose(),r=null;let g=s?.grass[e];g&&(r=um({scene:i,spec:g,palette:s.ground.palette,place:x,seed:o}))},ground(f){if(!s||a.has(f))return;if(!f.map)return void d.add(f);a.add(f);let m=s.ground,x=m.sizes[e]??m.sizes.low;Promise.all(["dry","soil","rock"].map(g=>t.surfaceTexture(m.layers[g],x[g]))).then(([g,p,E])=>{if(s){lm(f,{maps:{dry:g,soil:p,rock:E},biome:s,profile:e,wet:c});for(let y of t.roadMaterials)cm(y,{dry:g,biome:s,profile:e});u.ground=!0,n()}}).catch(()=>a.delete(f))},dim(...f){for(let m of f)m&&h.add(m)},update(f,m,x,g){if(!s)return;let p=Ea(s,m);c.value=m.rain*(1-m.shelter);for(let E of d)E.map&&(d.delete(E),this.ground(E));for(let E of h)E.color.copy(E.userData.v73Day||=E.color.clone()).multiplyScalar(p);r&&(r.ready(g),r.update(f,p,x),u.grass=r.count)},reset(){r?.reset()},clear(){for(let f of h)f.userData.v73Day&&f.color.copy(f.userData.v73Day);h.clear(),d.clear(),r?.dispose(),r=null,s=null,u.active=!1,t?.landscape(null)},snapshot(){return{...u}},dispose(){this.clear()}}}function xv(i,e=!1){let t=i.getContext("webgl2",{antialias:!0,alpha:!!e});if(!t)throw Error("WebGL 2");let n=new Cc({canvas:i,context:t}),s=new Oo,r=new nn(51,1,.12,1150),{sin:o,cos:a,PI:c,atan:l,abs:u}=Math,h=q,d=247;function f(){return d=d*16807%2147483647,d/2147483647}function m(b,G,Y){if(e&&b>=1024)return new Wt;let j=document.createElement("canvas");j.width=b,j.height=G,Y(j.getContext("2d"),b,G);let Z=new js(j);return Z.colorSpace=It,Z.wrapS=Z.wrapT=Jt,Z.anisotropy=4,Z}let x=new Set;function g(b){return x.add(b),b}let p=(b,G=null)=>g(new kt({color:b,map:G,side:Et})),E=(b,G=null)=>g(new pn({color:b,map:G,side:Et}));function y(b,G,Y=s,j=0,Z=0,X=0){let re=new Xt(b,G);return Y.add(re),re.position.set(j,Z,X),re}function v(b,G,Y,j,Z,X,re,oe){return y(new Gn(X,re,oe),G,b,Y,j,Z)}s.fog=new No(11254448,.0056);let U=new sr(16775935,11182491,1.94);s.add(U);let O=new xi(16772548,2.1);O.position.set(-5,7,-4),s.add(O);let R=m(4096,1024,(b,G,Y)=>{let j=b.createLinearGradient(0,0,0,550);for(let[X,re]of[[0,"#2c78bd"],[.56,"#72b7e5"],[.91,"#ffecc7"],[1,"#eeddb9"]])j.addColorStop(X,re);b.fillStyle=j,b.fillRect(0,0,G,Y);for(let X=0;X<100;X++){let re=f()*G,oe=220+f()*245,pe=10+f()*45;for(let ae=0;ae<90;ae++){let ge=f()-.5;b.fillStyle="rgba(255,253,241,.12)",b.beginPath(),b.ellipse(re+ge*pe*5,oe-pe*f()*(1-u(ge)*2),pe*(.2+f()*.6),pe*.24,0,0,7),b.fill()}}for(let X=0;X<4;X++){b.fillStyle=["#a8b7c1","#90a7ae","#728e94","#617d76"][X];for(let re=0;re<G;re++){let oe=re*2*c/G,pe=432+X*17+24*o(9*oe+X*5)+11*o(26*oe+X*7)+4*o(71*oe)+3*f();b.fillRect(re,pe,1,600)}}let Z=b.createLinearGradient(0,414,0,505);Z.addColorStop(0,"#84999b00"),Z.addColorStop(1,"#84999b"),b.fillStyle=Z,b.fillRect(0,414,G,610)}),L=y(new Qt(600,600,942,100,1,!0),p(16777215,R));L.material.fog=!1,e||(L.material.onBeforeCompile=b=>{b.uniforms.hazeTint={value:s.fog.color},b.fragmentShader=`uniform vec3 hazeTint;
`+b.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
       diffuseColor.rgb = mix(hazeTint, diffuseColor.rgb, smoothstep(.50, .618, vMapUv.y));`)}),L.material.depthWrite=!1,L.renderOrder=-2;let _=Ta(),S=_.seed%628/100,T=b=>_.parts[Math.max(0,Math.min(14,b))];function z(b){let G=b/100-.5,Y=Math.floor(G),j=G-Y;return T(Y).height+(T(Y+1).height-T(Y).height)*j*j*(3-2*j)}let A=b=>_.map==="alsace"?5*o(b/22+S):27*o(b/85+S)+10*o(b/48-S),I=b=>_.map==="alsace"?.47*o(b/23+S):(3*a(b/81+S)+1.2*o(b/44))*z(b),D=b=>-l((A(b+1)-A(b-1))/2),N=null,w=0,M=is,H=b=>Xp(b-w),F=new URLSearchParams(location.search).get("multilane")!=="off";function C(b=!1){if(N?.dispose(),N=null,b&&F&&ke?.paved&&B())try{N=Dp(_,qe,ke.multiMaterial,(G,Y)=>new h(A(G)+Y,Se(G,Y),-G))}catch(G){console.warn("Repli E18",G)}w=0,M={...is,from:is.from+w,to:is.to+w}}let B=()=>Is(_),W=b=>_.pump!=null&&u(b-_.pump)<52,$=b=>W(b)||_.map!=="alsace"&&["station","parking","peage"].includes(_.game)&&[383,758,1133,1508].some(G=>u(G-b)<15);function he(b,G){let Y=pe=>{let ae=T(pe).kind;return ae==="coast"?G?0:pe%3===1?.3:1:ae==="village"||ae==="urban"?.3:1},j=Math.floor(b/100),Z=b-j*100;if(Z>=30&&Z<=70)return Y(j);let[X,re,oe]=Z<30?[Y(j-1),Y(j),(Z+30)/60]:[Y(j),Y(j+1),(Z-70)/60];return X+(re-X)*oe*oe*(3-2*oe)}function Q(b){let G=Math.floor(b/100),Y=b-G*100,j=X=>T(X).kind==="coast",Z=X=>X>=1?1:X*X*(3-2*X);return j(G)?(j(G-1)?1:Z(Y/30))*(j(G+1)?1:Z((100-Y)/30)):0}let de=b=>{let G=20+3.2*o(b/23+1.3)+2.1*o(b/9.7+4)+(1-Q(b))*35;if(!ke?.paved)return G;let Y=_.side>0&&_.pump!=null?1-$t.smoothstep(u(b-_.pump),40,66):0;if(je()){let j=st.biome.shore,Z=Math.max(16+(1-Q(b))*35,26*Y,N?N.reserve(b,_.side)+7:0),X=0;for(let[re,oe]of j.bays)X+=re*(.5+.5*o(b/oe+oe));return Z>=j.max?Z:Math.min(j.max,Z+X)}return Math.max(G,26*Y,N?N.reserve(b,_.side)+8:0)},we=b=>I(b)-.5,Fe=(b,G)=>G*_.side>=8&&[Math.floor(b/100),Math.floor((b+3)/100),Math.floor((b-3)/100)].some(Y=>T(Y).kind==="coast");function Se(b,G){if(!N)return tt(b,G);let Y=N.reserve(b,G);return u(G)<=Y?I(b):$t.lerp(I(b),tt(b,G),$t.smoothstep(u(G),Y,Y+4))}function tt(b,G){if($(b)&&G>0&&G<18)return I(b);let Y=z(b),j=0,Z=0;if(B()&&G*_.side>=8){let re=Q(b);if(re>0){Z=re;let oe=Math.min(1,Math.max(0,(u(G)-de(b)+9)/13)),pe=Math.min(1,(u(G)-8)/4);j=re*pe*pe*1.9*oe*oe*(3-2*oe)}}else if(G*_.side>=9){let re=Math.floor(b/100),oe=pe=>T(pe).kind==="coast";if(oe(re)||b%100===0&&oe(re-1))return I(b)-.55}let X=0;if(B()){let re=u(G),oe=H(b),pe=Math.min(1,Math.max(0,(re-11)/35));if(X=pe*(1-oe)*he(b,G*_.side>0)*(6*o(b/173+G/97+S)*o(b/61-S)+4*o(b/89-G/53)+4),je()&&pe>0){let ae=st.biome.relief,ge=$t.smoothstep(re,ae.from,ae.to)*(1-oe)*he(b,G*_.side>0)*Math.min(1,u(b-548)/45),ve=3.2,Xe=X/ve,nt=(Math.floor(Xe)+$t.smoothstep(Math.floor(Xe)+.62,Math.floor(Xe)+1,Xe)-Xe)*ve,ze=1-u(o(b/37+G/29+S));X+=ge*(nt*ae.terrace/ve+ze*ze*ae.crease)}if(oe>0&&re>6.6){let ae=1-Math.min(1,Math.max(0,(re-25)/55)),ge=b>=M.from&&b<=M.to,ve=Math.min(1,(re-6.6)/(ge?1:4+22*(1-oe)));X+=oe*M.top*ve*ve*(3-2*ve)*ae*ae*(3-2*ae)}}return X+I(b)-j+Math.max(0,u(G)-6)*(1-Z)*Y*(.081+.075*o(b/59+G/53+S)+.045*a(G/15)+(Y>1.3?.105*(Y-1.3):0))}function ct(b,G,Y,j){for(let Z=0;Z<j;Z++)b.fillStyle=f()>.5?"#ffffff20":"#00000026",b.fillRect(f()*G,f()*Y,1+f()*2,1+f()*2)}let K=m(512,1024,(b,G,Y)=>{b.fillStyle="#575858",b.fillRect(0,0,G,Y);for(let j of[65,187,325,447]){let Z=b.createLinearGradient(j-45,0,j+45,0);Z.addColorStop(0,"#16161700"),Z.addColorStop(.5,"#16161730"),Z.addColorStop(1,"#16161700"),b.fillStyle=Z,b.fillRect(j-45,0,90,Y)}b.fillStyle="#fffcde";for(let j of[15,489])b.fillRect(j,0,8,Y);b.fillRect(251,0,10,340);for(let j=0;j<23;j++){b.beginPath(),b.strokeStyle=j%3?"#171f232b":"#ffffff12";let Z=f()*G,X=f()*Y;b.moveTo(Z,X);for(let re=0;re<12;re++)b.lineTo(Z+=f()*10-4,X+=f()*14);b.stroke()}ct(b,G,Y,19e4)}),Ie=["#9ca849","#d2ad54","#809142","#b5bb52","#a99351","#759447"].map(b=>p(16777215,m(256,256,(G,Y,j)=>{G.fillStyle=b,G.fillRect(0,0,Y,j);for(let Z=0;Z<256;Z+=8)G.fillStyle="#30270925",G.fillRect(Z,0,3,j);for(let Z=0;Z<550;Z++)G.fillStyle=Z%2?"#24351f12":"#f4df831c",G.fillRect(f()*Y,f()*j,2+f()*6,3+f()*18);ct(G,Y,j,3e4)}))),Me=p(16777215,m(256,256,(b,G,Y)=>{b.fillStyle="#837868",b.fillRect(0,0,G,Y);for(let j=0;j<16;j++)for(let Z=-1;Z<8;Z++)b.fillStyle=["#c8b296","#c2ad92","#d1bc9f","#bda98f"][Math.floor(f()*4)],b.fillRect(Z*32+j%2*16,16*j,31,15);ct(b,G,Y,13e3)})),Ae=p(16777215,K),Re=p(12168334),We=Ie[0],De,ie;function Le(b,G,Y,j,Z,X,re=1,oe=0,pe=Se,ae=[1,1,1]){let ge=[],ve=[],Xe=[],nt=[],ze=typeof Y=="function"?Y:()=>Y,gt=typeof j=="function"?j:()=>j,ut=ke?.paved&&pe===we?4:Math.ceil(u(gt(b)-ze(b))/(u(ze(b))<12?1.6:6))||2,Zt=B();for(let St=b,en=0;St<=G;St+=2,en++){let Nn=0,Bt=0,yn=ze(St),Os=gt(St);for(let Xn=0;Xn<=ut;Xn++){let bi=yn+(Os-yn)*Xn/ut,br=pe(St,bi);Xn&&(Nn+=Math.hypot((Os-yn)/ut,br-Bt)),Bt=br,ge.push(A(St)+bi,br+oe,-St),ve.push(Zt?u(Os-yn)>.001?re*Nn/u(Os-yn):0:re*Xn/ut,St/X);let cs=pe===Se&&_.map!=="alsace"&&St>810+w&&St<883+w&&u(bi)<6?.43:1;for(let[ft,wn,En]of ie){if(u(ft-St)>En)continue;let An=((ft-St)**2+(bi-wn)**2)/(En*En);An<1&&(cs=Math.min(cs,.42+.58*An*An))}let Sr=typeof ae=="function"?ae(St,bi):ae;nt.push(cs*Sr[0],cs*Sr[1],cs*Sr[2]);let Fi=en*(ut+1)+Xn;en&&Xn&&Xe.push(Fi-ut-2,Fi-ut-1,Fi,Fi-ut-2,Fi,Fi-1)}}let Gt=new bt;Gt.setAttribute("position",new it(ge,3)),Gt.setAttribute("uv",new it(ve,2)),Gt.setAttribute("color",new it(nt,3)),je()&&Z===me&&Gt.setAttribute("land",V(ge,nt,ut,b,ze,gt,ae)),Gt.setIndex(Xe),Z.vertexColors=!0,ke&&!Z.isMeshBasicMaterial&&Gt.computeVertexNormals(),y(Gt,Z,De)}let me=null;function V(b,G,Y,j,Z,X,re){let oe=b.length/3,pe=oe/(Y+1),ae=new Float32Array(oe*3),ge=(ve,Xe)=>3*(Math.min(pe-1,Math.max(0,ve))*(Y+1)+Math.min(Y,Math.max(0,Xe)));for(let ve=0;ve<pe;ve++)for(let Xe=0;Xe<=Y;Xe++){let nt=ve*(Y+1)+Xe,ze=j+2*ve,gt=Z(ze),ut=gt+(X(ze)-gt)*Xe/Y,Zt=typeof re=="function"?re(ze,ut):re,Gt=ge(ve,Xe-1),St=ge(ve,Xe+1),en=ge(ve-1,Xe),Nn=ge(ve+1,Xe),Bt=(b[St+1]-b[Gt+1])/Math.max(.001,Math.hypot(b[St]-b[Gt],b[St+2]-b[Gt+2])),yn=(b[Nn+1]-b[en+1])/Math.max(.001,Math.hypot(b[Nn]-b[en],b[Nn+2]-b[en+2]));ae[3*nt]=G[3*nt]/Math.max(.01,Zt[0]),ae[3*nt+1]=_r(ze,ut<0?-1:1,_.seed),ae[3*nt+2]=Math.min(2,Math.hypot(Bt,yn))}return new it(ae,3)}let P=m(384,512,(b,G,Y)=>{b.fillStyle="#544130",b.beginPath(),b.moveTo(180,512),b.lineTo(193,100),b.lineTo(202,512),b.fill();for(let j=0;j<85;j++){let Z=f()*6.28,X=Math.sqrt(f()),re=192+138*a(Z)*X,oe=211+140*o(Z)*X;b.strokeStyle="#4c412a",b.lineWidth=4,b.beginPath(),b.moveTo(192,390),b.lineTo(re,oe),b.stroke();for(let pe=0;pe<230;pe++){let ae=f()*6.28,ge=f()*45;b.fillStyle=["#263d23","#3b5727","#56722c","#829738","#acb842"][Math.max(0,Math.min(4,Math.floor(1.7+(190-re-oe+200)/145-o(ae)*ge/31+f())))],b.beginPath(),b.arc(re+a(ae)*ge,oe+o(ae)*ge,2+f()*8,0,7),b.fill()}}}),te=p(16777215,P);te.alphaTest=.43;let le=p(16777215,m(128,128,b=>{let G=b.createRadialGradient(64,64,5,64,64,64);G.addColorStop(0,"#201707a0"),G.addColorStop(1,"#20170700"),b.fillStyle=G,b.fillRect(0,0,128,128)}));le.transparent=!0,le.depthWrite=!1;let J=e?null:(()=>{let b=p(16777215,m(160,256,(G,Y,j)=>{let Z=G.createImageData(Y,j),X=(re,oe,pe,ae,ge)=>{let ve=Math.max(Math.abs(re)-pe+ge,0),Xe=Math.max(Math.abs(oe)-ae+ge,0);return Math.hypot(ve,Xe)-ge};for(let re=0;re<j;re++)for(let oe=0;oe<Y;oe++){let pe=(oe+.5)/Y-.5,ae=(re+.5)/j-.5,ge=X(pe*5,ae*8,.98,2.2,.45),ve=.5*(1-$t.smoothstep(ge,-.25,.75)),Xe=.16*(1-$t.smoothstep(ge,0,1.6)),nt=0;for(let gt of[-.82,.82])for(let ut of[-1.34,1.34])nt=Math.max(nt,.42*(1-$t.smoothstep(Math.hypot((pe*5-gt)/.7,(ae*8-ut)/1.1),.2,1)));let ze=Math.min(.8,Math.max(ve,Xe)+nt*(1-ve));Z.data.set([18,14,8,Math.round(ze*255)],4*(re*Y+oe))}G.putImageData(Z,0,0)}));return b.transparent=!0,b.depthWrite=!1,b.map.wrapS=b.map.wrapT=Vn,b})(),ee=p(16777215,m(256,64,b=>{for(let G=0;G<900;G++){let Y=f()*256;b.strokeStyle=["#7b8324","#abb13a","#c1ac48","#727527"][G%4],b.lineWidth=1.6,b.beginPath(),b.moveTo(Y,64),b.lineTo(Y+f()*14-7,18+46*f()),b.stroke(),G%30===0&&(b.fillStyle=G%60?"#f8eaca":"#c4451a",b.fillRect(Y,f()*36+6,3,4))}}));ee.alphaTest=.42;let fe=p(16777215,m(256,128,b=>{for(let G=0;G<256;G+=4){b.fillStyle="#594425",b.fillRect(G,32,4,96);for(let Y=0;Y<20;Y++)b.fillStyle=["#486120","#78962b","#8f9e32","#384b17"][Y%4],b.fillRect(G,16+63*f(),6,13)}}));fe.alphaTest=.5;let se=E(5847594),be=E(11880485),Te=E(16770741),ye=E(16777215),Ce=["#ffe2ac","#e9a160","#edc6a9","#d9e5d6"].map(b=>E(16777215,m(256,256,G=>{G.fillStyle=b,G.fillRect(0,0,256,256);for(let Y=0;Y<2;Y++)for(let j=0;j<3;j++){let Z=j*85,X=Y*128;G.fillStyle="#573425",G.fillRect(Z,X,7,128),G.fillRect(Z,X,86,9),G.fillStyle="#375349",G.fillRect(Z+16,X+34,60,55),G.fillStyle="#fff8e0",G.fillRect(Z+28,X+30,36,64),G.fillStyle="#375058";for(let re=0;re<4;re++)G.fillRect(Z+31+re%2*16,X+34+Math.floor(re/2)*28,13,25);G.fillStyle="#792c20",G.fillRect(Z+26,X+93,40,9)}ct(G,256,256,4e3)})));function Oe(b,G,Y,j,Z,X){let re=new yt;b.add(re),re.position.set(G,Y,j),re.rotation.y=f()*.6-.3;let oe=["sud","balkans"].includes(X.zone);if(X.kind==="urban"){let ae=2+Math.floor(f()*5);for(let ge=0;ge<ae;ge++)v(re,uo[(ae+(oe?0:1))%3],0,2+ge*4,0,10,4.05,10);v(re,rs,0,4*ae+.2,0,10.5,.4,10.5),v(re,Te,2,4*ae+1,0,3,1.5,2);return}if(X.zone!=="rhin"){if(v(re,oe?uo[0]:uo[1],0,2.4,0,7,7.2,9),oe){v(re,be,0,6,0,7.8,.4,9.7),v(re,Te,1,6.6,0,2,1.2,3);return}}else v(re,Ce[Math.floor(f()*4)],0,2.75,0,7,6.5,9);v(re,se,0,1.32,4.55,1.22,2.77,.16);for(let ae of[-1,1])v(re,se,2.2*ae,3.54,4.61,1.7,.16,.41),v(re,be,2.2*ae,3.72,4.69,1.13,.21,.23),v(re,rs,ae*3.54,2.7,.4,.15,5.6,.15);if(X.zone==="alpes"){v(re,se,0,3.34,4.91,7,.2,1.13);for(let ae=-8;ae<=8;ae++)v(re,se,ae*.4,3.85,5.37,.19,1,.12)}let pe=new di;pe.moveTo(-3.5,6),pe.lineTo(0,10),pe.lineTo(3.5,6),y(new Qo(pe,{depth:9,bevelEnabled:!1}),Te,re,0,0,-4.5);for(let ae of[-1,1])v(re,X.zone==="ouest"||X.zone==="nord"?rs:be,ae*1.95,7.85,0,6,.28,10).rotation.z=-ae*.85,v(re,se,ae*1.3,7,4.52,.17,2.1,.12);v(re,se,0,7.9,4.53,.22,4,.1),v(re,se,0,7,4.52,5.5,.18,.1),v(re,Te,2,8,-2,.67,3,.78),Z&&(v(re,Te,0,9,3,4,19,4),v(re,se,0,16,5.02,1.4,2.4,.15),y(new Qs(3.4,12,8),rs,re,0,24,3))}function Je(b,G,Y,j,Z=[0,1,2,3]){let X=qp(2),re=ft=>ft[Math.floor(f()*ft.length)],oe=j==="church",pe=j==="barn",ae=oe?8.5:pe?9+f()*3:5.6+f()*3.4,ge=oe?15:pe?13+f()*5:7+f()*3.5,ve=oe||pe?1:f()<.4?2:1,Xe=oe?6.4:pe?4.6+f():ve===2?5.7:3.1+f()*.4,nt=pe?.62:.68+f()*.12,ze=oe?X.render:pe?X.walls[f()<.7?0:3]:X.walls[re(Z)],gt=oe||pe?X.roofs[0]:X.roofs[Z.roof||0],ut=D(G)+(oe?0:f()<.45?c/2:0)+(f()-.5)*.5,Zt=Math.cos(ut),Gt=Math.sin(ut),St=1/0,en=-1/0;for(let ft of[-1,-.33,.33,1])for(let wn of[-1,-.33,.33,1]){let En=ft*(ae+.6)/2,An=wn*(ge+.6+(oe?9:0))/2-(oe?2.2:0),zn=Se(G-(-En*Gt+An*Zt),Y+(En*Zt+An*Gt));St=Math.min(St,zn),en=Math.max(en,zn)}let Nn=en+.35,Bt=new yt;b.add(Bt),Bt.position.set(A(G)+Y,Nn,-G),Bt.rotation.y=ut;let yn=(ft,wn,En,An,zn,Bs,us)=>ba(v(Bt,ft.m,wn,En,An,zn,Bs,us),zn,Bs,us,ft.size),Os=Nn-St+.4;yn(X.stone,0,-Os/2+.05,0,ae+.3,Os,ge+.3),yn(ze,0,Xe/2,0,ae,Xe,ge);let Xn=ae/2*Math.tan(nt),bi=new di;bi.moveTo(-ae/2,0),bi.lineTo(ae/2,0),bi.lineTo(0,Xn);for(let ft of[-1,1]){let wn=y(Yp(new Ss(bi),ze.size),ze.m,Bt,0,Xe,ft*ge/2);ft<0&&(wn.rotation.y=c);let En=ae/2/Math.cos(nt)+.55,An=yn(gt,ft*ae/4+ft*.05,Xe+Xn/2+.12,0,En,.18,ge+.9);An.rotation.z=-ft*nt;for(let zn of[-1,1]){let Bs=v(Bt,X.trim,ft*ae/4,Xe+Xn/2+.05,zn*(ge/2+.47),En,.22,.06);Bs.rotation.z=-ft*nt,v(Bt,X.trim,ft*ae/2,Xe/2,zn*ge/2,.2,Xe,.2)}}let br=(ft,wn,En,An,zn,Bs)=>{let us=new yt;Bt.add(us),us.position.set(ft,wn,En),us.rotation.y=An,v(us,X.trim,0,0,.03,zn+.24,Bs+.24,.08),v(us,X.glass,0,0,.06,zn,Bs,.05)},cs=oe?[3.2]:pe?[]:ve===2?[1.6,4.2]:[1.65],Sr=oe?[1.1,2.6]:[.95,1.15],Fi=(f()-.5)*(ge-3);for(let ft of[-1,1]){let wn=Math.max(1,Math.floor((ge-1.5)/2.6));for(let En of cs)for(let An=0;An<wn;An++){let zn=-ge/2+ge/wn*(An+.5);ft>0&&En===cs[0]&&Math.abs(zn-Fi)<1.4||br(ft*ae/2,En,zn,ft*c/2,Sr[0],Sr[1])}!oe&&!pe&&br(0,ve===2?4.2:Xe+Xn*.35,ft*ge/2,ft>0?0:c,.8,.9)}if(pe){let ft=new yt;Bt.add(ft),ft.position.set(ae/2,1.6,0),ft.rotation.y=c/2,v(ft,X.trim,0,0,.03,3.8,3.4,.08),yn({m:ze.m,size:ze.size},0,0,.06,3.4,3.1,.05);for(let wn of[-1,1])v(ft,X.trim,0,0,.1,4.4,.16,.04).rotation.z=wn*.74}else{let ft=new yt;Bt.add(ft),ft.position.set(ae/2,oe?1.3:1.12,oe?ge/2-1.6:Fi),ft.rotation.y=c/2,v(ft,X.trim,0,0,.03,oe?1.9:1.3,oe?2.8:2.35,.08),v(ft,X.glass,0,-.06,.06,oe?1.5:1,oe?2.6:2.15,.05),f()<.5&&!oe&&v(Bt,X.stone.m,ae*.18,Xe+Xn*.7,-ge*.2,.6,1.6,.6)}if(oe){let ft=-ge/2-2.1;yn(X.render,0,6.5,ft,4.2,13,4.2),v(Bt,X.glass,0,11.3,ft,4.26,1.4,1.2),v(Bt,X.glass,0,11.3,ft,1.2,1.4,4.26);let wn=y(new Qs(3.2,9,4),X.roofs[0].m,Bt,0,17.5,ft);wn.rotation.y=c/4,v(Bt,X.trim,0,22.4,ft,.12,1.4,.12),v(Bt,X.trim,0,22.6,ft,.7,.12,.12)}return vi(b,A(G)+Y,G,Y,Math.max(ae,ge)+3),Math.max(ae,ge)/2+(oe?6:2)}function Ve(b,G){let Y=re=>{let oe=Math.sin(re)*43758.5453;return oe-Math.floor(oe)},j=Y(b*12.9898+G*78.233+_.seed);if(j>.38)return null;let Z=b+22+Y(j*91.7)*56,X=G*(30+Y(j*37.1)*24);return W(Z)&&X>0&&X<40||G>0&&$(Z)||[383,758,1133,1508,156,1056,548].some(re=>u(re-Z)<30)||Fe(Z,X)||sn(Z,X,30)||H(Z)>0?null:[Z,X]}function at(b,G,Y,j,Z,X,re=[]){let oe=of({pine:Us,birch:te,flowers:null},4),pe=(ge,ve)=>N?.blocked(ge,ve,4)||W(ge)&&ve>0&&ve<21||X&&u(ve)<64||Y>0&&$(ge)&&u(ve)<26||u(ve)<21&&[383,758,1133,1508,156,1056,548].some(Xe=>u(Xe-ge)<19)||Y===1&&G%300===0&&u(ge-G-42)<11&&u(ve)<13||re.some(([Xe,nt,ze])=>(Xe-ge)**2+(nt-ve)**2<ze*ze),ae=Math.round(j.trees*1.15);for(let ge=0;ge<ae;ge++){let ve=G+f()*100,Xe=_r(ve,Y,_.seed);if(f()>.12+.88*Xe)continue;let ze=f()<(Xe<.45?.55:.22),gt=ze?Ma.birch:Ma.pine,ut=(ze?7:8.5)+f()*(ze?6:9)*(.7+.5*Xe),Zt=ut*gt.ratio,Gt=6.2+Zt/2,St=Y*(Gt+(Xe>.6&&ge%3?f()*14:f()*120)),en=A(ve)+St,Nn=Se(ve,St);if(pe(ve,St)||Z==="coast"&&u(St)>90||Fe(ve,St)||sn(ve,St,Zt))continue;ie.push([ve-1,St+2,ut*.4]),u(St)<48&&vi(b,en,ve,St,Zt*.75);let Bt=f()*c;if(je()&&Ye(G,ve,St,.9),!ke?.tree(ze?"birch":"pine",en,Nn-.15,-ve,ut,Bt,G))for(let yn of[0,1.57])y(new dt(Zt,ut),ze?oe.birch:oe.pine,b,en,Nn+ut*.5-.15,-ve).rotation.y=yn+Bt}ke?.ready&&ne(G,Y,Z,pe),je()&&Ne(G,Y,Z,pe);for(let ge=0;ge<14;ge++){let ve=G+f()*100;if(_r(ve,Y,_.seed)>.55&&f()>.25)continue;let nt=1.4+f()*1.6,ze=nt/Ma.flowers.ratio,gt=Y*(6.8+nt/2+f()*(ge<5?4:40)),ut=A(ve)+gt;pe(ve,gt)||Fe(ve,gt)||sn(ve,gt,nt)||(y(new dt(nt,ze),oe.flowers,b,ut,Se(ve,gt)+ze*.5-.05,-ve).rotation.y=f()*c)}}function ne(b,G,Y,j){let Z=(_.seed*7919+b*131+(G>0?17:0))%2147483646+1,X=()=>(Z=Z*48271%2147483647)/2147483647,re=(oe,pe,ae)=>!j(oe,pe)&&!Fe(oe,pe)&&!sn(oe,pe,ae)&&!(Y==="coast"&&u(pe)>90);for(let oe=0;oe<34;oe++){let pe=b+X()*100,ae=_r(pe,G,_.seed),ge=G*(7.2+X()*(oe<12?6:40)),ve=.9+X()*1.1,Xe=X()*c*2,nt=Math.floor(X()*4);ae<.35||X()>ae||!re(pe,ge,1.2)||ke.prop("fern",A(pe)+ge,Se(pe,ge)-.04,-pe,Xe,ve,b,nt)}for(let oe=0;oe<4;oe++){let pe=b+X()*100,ae=.5+X()*1.3,ge=G*(7.6+ae+X()*70),ve=X()*c*2;X()<.35||!re(pe,ge,2*ae)||ke.prop("boulder",A(pe)+ge,Se(pe,ge)-.25*ae,-pe,ve,ae,b)}if(Y!=="coast"&&X()<.55){let oe=b+10+X()*80,pe=1.3+X()*1.4,ae=G*(26+X()*80),ge=(G>0?-c/2:c/2)+(X()-.5)*1.2;re(oe,ae,6*pe)&&ke.prop("cliff",A(oe)+ae,Se(oe,ae)-1.1*pe,-oe,ge,pe,b)}}function Ne(b,G,Y,j){let Z=st.biome.edges[qe]??st.biome.edges.low,X=st.biome.species,re=(_.seed*6007+b*211+(G>0?29:0))%2147483646+1,oe=()=>(re=re*48271%2147483647)/2147483647,pe=ge=>(N?N.reserve(ge,G):6.2)+1.2,ae=(ge,ve,Xe)=>!j(ge,ve)&&!N?.blocked(ge,ve,Xe)&&!Fe(ge,ve)&&!sn(ge,ve,Xe)&&!Ue(b,ge,ve,Xe)&&!(Y==="coast"&&G===_.side&&u(ve)>de(ge)-6);for(let ge=0;ge<Z.bushes;ge++){let ve=b+oe()*100,Xe=_r(ve,G,_.seed),nt=G*(pe(ve)+2+oe()*(5+20*Xe)),ze=X.bush[oe()<.55?0:1],gt=ze.height[0]+(ze.height[1]-ze.height[0])*oe(),ut=oe()*c*2;oe()>.35+.65*Xe||!ae(ve,nt,1.2)||ke.bush(ze.asset,A(ve)+nt,Se(ve,nt)-.1,-ve,gt,ut,b)&&(Ye(b,ve,nt,.9),ie.push([ve,nt,gt*.6]))}for(let ge=0;ge<Z.ferns;ge++){let ve=b+oe()*100,Xe=_r(ve,G,_.seed),nt=G*(pe(ve)+1+oe()*9),ze=X.fern.scale[0]+(X.fern.scale[1]-X.fern.scale[0])*oe(),gt=oe()*c*2,ut=Math.floor(oe()*4);oe()>.25+.75*Xe||!ae(ve,nt,1)||ke.prop("fern",A(ve)+nt,Se(ve,nt)-.04,-ve,gt,ze,b,ut)}for(let ge=0;ge<Z.stones;ge++){let ve=b+oe()*100,Xe=X.stone.scale[0]+(X.stone.scale[1]-X.stone.scale[0])*oe(),nt=G*(pe(ve)+.6+oe()*16),ze=oe()*c*2;ae(ve,nt,1.2*Xe)&&ke.prop("boulder",A(ve)+nt,Se(ve,nt)-.3*Xe,-ve,ze,Xe,b)&&Ye(b,ve,nt,1.1*Xe)}}let Ee=new Map;function Ye(b,G,Y,j){Ee.has(b)||Ee.set(b,[]),Ee.get(b).push([G,Y,j])}let Ue=(b,G,Y,j=0)=>[b-100,b,b+100].some(Z=>Ee.get(Z)?.some(([X,re,oe])=>(X-G)**2+(re-Y)**2<(oe+j)**2));function Pe(b,G,Y){if(b<3||b>cn-3||!je())return null;let j,Z=N?.layout.section(b);if(Z&&Z.median>1.6&&(Z.dividers?.rail||0)>=.5&&u(o(b*12.9898+Y*78.233))<.16)j=G*(.5+Y/18*(Z.median-1.3));else if(j=G*((N?N.reserve(b,G):6.2)+.3+Y),N?.blocked(b,j,.3))return null;let re=Math.floor(b/100)*100;return(T(Math.floor(b/100)).kind==="coast"&&G===_.side?u(j)>de(b)-6.5:Fe(b,j))||sn(b,j,1)||$(b)&&u(j)<26||u(b-548)<8||[156,1056].some(pe=>u(b-pe)<5&&j<0)||Ue(re,b,j,.4)?null:new h(A(b)+j,Se(b,j),-b)}let et=()=>[..._.pump!=null?[[_.pump-40,_.pump+40]]:[],...["peage","parking"].includes(_.game)?[383,758,1133,1508].map(b=>[b-14,b+14]):[]];function Ze(b,G,Y){let j=[[b,G]];for(let[Z,X]of Y){let re=Math.floor(Z/2)*2,oe=Math.ceil(X/2)*2;j=j.flatMap(([pe,ae])=>oe<=pe||re>=ae?[[pe,ae]]:[[pe,re],[oe,ae]].filter(([ge,ve])=>ve-ge>=2))}return j}let mt=[[1,1,1],[.87,.9,.79],[.79,.83,.68]],Mt=(b,G)=>{let Y=Math.min(1,Math.max(0,.5+.55*o(b/57+G/31+S)*o(G/23-b/91)))*2,j=mt[Math.floor(Y)>1?1:Math.floor(Y)],Z=mt[Math.min(2,Math.floor(Y)+1)],X=Y-Math.floor(Y);return[j[0]+(Z[0]-j[0])*X,j[1]+(Z[1]-j[1])*X,j[2]+(Z[2]-j[2])*X]};function gn(b,G){let Y=[156,1056].map(Z=>({from:Z-2.9,to:Z+2.9,side:-1}));if(_.pump!=null&&Y.push({from:_.pump-38,to:_.pump+38}),["peage","parking"].includes(_.game))for(let Z of[383,758,1133,1508])Y.push({from:Z-12,to:Z+12});let j={accesses:Y,sample(Z,X){let re=Se(Z,X);if(!N&&X<-4&&Y.some(oe=>oe.side===-1&&Z>=oe.from-1&&Z<=oe.to+1)&&(re=$t.lerp(I(Z),re,$t.smoothstep(-X,18,20))),u(X)>=(N?32:20)){let oe=Math.floor(Z/2)*2;re=$t.lerp(Se(oe,X),Se(oe+2,X),(Z-oe)/2)}return new h(A(Z)+X,re,-Z)},shore(Z,X){return X*_.side-de(Z)+4.3},shade(Z,X){let re=Z>810+w&&Z<883+w&&u(X)<6.6?.73:1;for(let[oe,pe,ae]of ie){if(u(Z-oe)>ae)continue;let ge=((Z-oe)**2+(X-pe)**2)/(ae*ae);ge<1&&(re=Math.min(re,.42+.58*ge*ge))}return re}};N?.mount(b,G,j)||ke.road(b,G,j)}function xn(b,G,Y){let j=ke?ke.terrain(Ni(2)):Ni(2);me=je()?j.meadow:null,me&&st.ground(me),G===Math.floor(M.from/100)*100&&Ds(b);for(let Z of[-1,1]){if(!ke?.paved){Le(G,G+100,Z*4,Z*6.2,j.gravel,3,2.2/3);for(let[X,re]of Z>0?Ze(G,G+100,et()):[[G,G+100]])Le(X,re,Z*3.92,Z*4.9,j.edgeGravel,3,1,.012);Le(G,G+100,Z*6.2,Z*9,j.meadow,8,2.8/8);for(let[X,re]of Z>0?Ze(G,G+100,et()):[[G,G+100]])Le(X,re,Z*5.1,Z*7.6,j.edgeGrass,4,1,.02)}if(Y==="coast"&&Z===_.side){yr(b,G,Z,j);continue}Le(G,G+100,Z*(N?32:ke?.paved?20:9),Z*209,j.meadow,9,(ke?.paved?189:200)/9,0,Se,Mt)}}function yr(b,G,Y,j){let Z=Oc(2),X=Q,re=ae=>de(ae)-4.3,oe=(ae,ge)=>.6*o(ae/7.3+ge)+.4*o(ae/3.1+2*ge),pe=ae=>Math.max(0,Math.min(1,(o(ae/31+S)-.15)/.45))*X(ae);Le(G,G+100,Y*(N?32:ke?.paved?20:9),Y*209,j.meadow,9,(ke?.paved?189:200)/9,0,Se,Mt),ke?.paved||(Le(G,G+100,ae=>Y*(re(ae)-(2+.7*oe(ae,1))*X(ae)),ae=>Y*(re(ae)+3.5*X(ae)),Z.wetSand,4,1.2),Le(G,G+100,ae=>Y*(re(ae)-(5.2+1.6*oe(ae,2))*X(ae)),ae=>Y*(re(ae)-(.7-.4*oe(ae,3))*X(ae)),Z.gravel,3,1.6),Le(G,G+100,ae=>Y*(re(ae)-(6.4+1.4*oe(ae,4))*pe(ae)),ae=>Y*(re(ae)+(1.2+.6*oe(ae,5))*pe(ae)),Z.rock,5,1.4)),Le(G,G+100,Y*9,Y*209,Z.water,14,200/14,0,we,(ae,ge)=>{let ve=.9+.18*Math.min(1,u(ge)/160);return[ve,ve,ve]});for(let ae=0,ge=3+Math.floor(f()*2);ae<ge;ae++){let ve=G+12+f()*76;if(!(X(ve)<.8))for(let Xe=0,nt=4+Math.floor(f()*4);Xe<nt;Xe++){let ze=ve+(f()-.5)*5,gt=Y*(re(ze)+.3+f()*1.8),ut=1.3+f()*.9,Zt=ut*(287/320),Gt=Math.max(Se(ze,gt),we(ze))-.12,St=f()*c;if(!(ke?.paved&&Y>0&&$(ze)&&gt<18)){if(je()){let en=Se(ze,gt),Nn=we(ze)-en;if(Nn>st.biome.shore.reedDepth)continue;let Bt=ut+Math.max(0,Nn);for(let yn of[St,St+c/2])y(new dt(Bt*(287/320),Bt),Z.reeds,b,A(ze)+gt,en-.08+Bt/2,-ze).rotation.y=yn;continue}for(let en of[St,St+c/2])y(new dt(Zt,ut),Z.reeds,b,A(ze)+gt,Gt+ut/2,-ze).rotation.y=en}}}}function sn(b,G,Y=0){let j=u(G)-Y/2;return b>M.from-6&&b<M.to+6&&j<9?!0:[M.from,M.to].some(Z=>u(b-Z)<5+Y/2)&&u(G)<34}function vi(b,G,Y,j,Z){let X=u(Se(Y,j+1)-Se(Y,j-1))+u(Se(Y+1,j)-Se(Y-1,j));y(new dt(Z,Z),le,b,G,Se(Y,j)+.06+X*Z/4,-Y).rotation.x=-c/2}function Ls(b,G,Y){let j=Ni(2);for(let Z=0;Z<70;Z++){let X=G+f()*100,re=Z<50,oe=.7+f()*(re?1.1:1.6),pe=Y*(re?6.7+f()*2.4:9+f()*22),ae=oe*(.26+f()*.14),ge=re?D(X)+(f()-.5)*.5:f()*c;f()<.28||N?.blocked(X,pe,1)||Fe(X,pe)||sn(X,pe,oe)||$(X)&&u(pe)<26||(y(new dt(oe,ae),j.tufts,b,A(X)+pe,Se(X,pe)+ae/2-.06,-X).rotation.y=ge)}}function Ds(b){let G=ke?ke.terrain(Ni(2)):Ni(2);me=je()?G.meadow:null,Le(M.from,M.to,-7.6,7.6,G.meadow,8,2,0,(Y,j)=>tt(Y,7.6*Math.sign(j||1))+.1,mt[1]);for(let Y of[M.from,M.to]){let j=new di;j.moveTo(-34,-1.5),j.lineTo(34,-1.5),j.lineTo(34,M.top+1.2),j.lineTo(-34,M.top+1.2);let Z=new er;Z.moveTo(-5.05,-.2),Z.lineTo(5.05,-.2),Z.lineTo(5.05,5),Z.quadraticCurveTo(5.05,6.9,0,6.9),Z.quadraticCurveTo(-5.05,6.9,-5.05,5),j.holes.push(Z);let X=new Ss(j,8),re=X.attributes.uv;for(let pe=0;pe<re.count;pe++)re.setXY(pe,re.getX(pe)/6,re.getY(pe)/6);let oe=new yt;b.add(oe),oe.position.set(A(Y),I(Y),-Y),oe.rotation.y=D(Y),y(X,G.rock,oe),ba(v(oe,G.concrete,0,7.55,.25,13.4,1.3,.7),13.4,1.3,.7,3);for(let pe of[-1,1])ba(v(oe,G.concrete,pe*6.1,3.2,.25,1.3,7.4,.7),1.3,7.4,.7,3)}}let Sn=[],Bn=E(1514274),ss=new Map;function oi(b,G=!1){let Y=new Map;b.updateMatrixWorld(),b.traverse(j=>{if(!j.isMesh)return;let Z=j.geometry.index?j.geometry.toNonIndexed():j.geometry.clone();Z.applyMatrix4(j.matrixWorld);let X=j.material;if(G&&x.has(X)&&!X.map&&!X.vertexColors&&!X.transparent&&!X.alphaTest&&!X.polygonOffset&&X.side===Et&&(X.isMeshBasicMaterial||X.isMeshLambertMaterial)&&!X.emissive?.getHex()&&Z.attributes.uv&&Z.attributes.normal&&!Z.attributes.color){let re=new Float32Array(Z.attributes.position.count*3);for(let oe=0;oe<re.length;oe+=3)X.color.toArray(re,oe);if(Z.setAttribute("color",new Ht(re,3)),!ss.has(X.type)){let oe=g(X.clone());oe.color.set(16777215),oe.vertexColors=!0,ss.set(X.type,oe)}X=ss.get(X.type)}Y.has(X)||Y.set(X,[]),Y.get(X).push(Z)}),b.clear();for(let[j,Z]of Y){let X=Np(Z);j.isMeshBasicMaterial&&X.deleteAttribute("normal"),y(X,j,b)}}let cn=1500,rs=E(4608353),uo=["#f5c087","#ebdfce","#a0b7bc"].map(b=>E(16777215,m(256,128,G=>{G.fillStyle=b,G.fillRect(0,0,256,128);for(let Y=14;Y<256;Y+=61)G.fillStyle="#fffbec",G.fillRect(Y,18,38,77),G.fillStyle="#394e5b",G.fillRect(Y+4,22,30,67),G.fillStyle="#b8d0d5",G.fillRect(Y+6,25,25,25),G.fillStyle="#634f44",G.fillRect(Y-4,94,46,6)}))),Us=p(16777215,m(256,512,b=>{b.fillStyle="#594432",b.fillRect(122,156,12,356);for(let G=450;G>=12;G-=7){let Y=G*.24;for(let j of[-1,1]){b.fillStyle=["#203f38","#2d5342","#356148","#4b754b"][Math.floor(f()*4)],b.beginPath(),b.moveTo(128,G-64);for(let Z=12;Z>=0;Z--)b.lineTo(128+j*Z*Y/12,G-30+Z*3+f()*14);b.fill()}}}));Us.alphaTest=.45;let Aa=p(16777215,m(256,256,b=>{b.fillStyle="#409eaf",b.fillRect(0,0,256,256);for(let G=0;G<460;G++)b.fillStyle=G%2?"#ffffff36":"#133f5c22",b.fillRect(f()*256,f()*256,f()*26,1)})),Ra=p(14993286),ho=p(10920344),k=p(16777215);function ce(b,G){let Y=[],j=[],Z=[];for(let re=0;re<=20;re++){let oe=b+5*re,pe=z(oe),ae=o(oe/32+G+S)*21+o(oe/11)*6+o(oe*3)*2,ge=35+Math.max(0,pe-1)*(73+ae),ve=Math.max(0,ge-105);[[115,-18,6388595],[166,ge*.58,6518918],[195,ge-ve*.88,10267317],[202,ge-ve*.8,14936045],[209,ge,16776436]].forEach(([nt,ze,gt],ut)=>{let Zt=new He(gt).multiplyScalar(.88+.12*o(oe/10+ut));Y.push(A(oe)*.18+nt*G,ze,-oe),j.push(Zt.r,Zt.g,Zt.b);let Gt=5*re+ut;re&&ut&&Z.push(Gt-6,Gt-5,Gt,Gt-6,Gt,Gt-1)})}let X=new bt;X.setAttribute("position",new it(Y,3)),X.setAttribute("color",new it(j,3)),X.setAttribute("uv",new it(new Float32Array(Y.length/3*2),2)),X.setIndex(Z),k.vertexColors=!0,y(X,k,De)}let xe=new Set;function _e(b,G,Y){let j=p(16777215,m(512,192,re=>{re.fillStyle="white",re.fillRect(0,0,512,192),re.fillStyle=["CH","IT","PT","SE"].includes(Y.code)?"#00664b":"#124998",re.fillRect(6,6,500,180),re.fillStyle="white",re.textAlign="center",re.font="bold 54px sans-serif",re.fillText("\u2191  "+_.b.name,256,83,468),re.font="bold 35px sans-serif",re.fillStyle="#ffe697",re.fillText(Y.code+"   "+(_.road||"")+"   "+(_.map==="alsace"?G>cn?"Arriv\xE9e":Math.round(_.km*1e3*(1-G/cn))+" m":Math.ceil(_.km*(1-G/cn))+" km"),256,150,470)}));xe.add(j);let Z=A(G)+(_.map==="alsace"?4.6:7),X=Se(G,7);for(let re of[-1,1])v(b,ye,Z+re*1.35,X+1.35,-G,.09,2.8,.1);y(new dt(4.5,1.69),j,b,Z,X+2.7,-G).rotation.y=D(G)}function ue(){ke?.clear(),Ee.clear(),st?.reset();for(let[b]of Sn)s.remove(b),b.traverse(G=>G.geometry?.dispose());Sn.length=0;for(let b of xe)x.delete(b),b.map.dispose(),b.dispose();xe.clear()}let Be=Kp({mesh:y,box:v,basic:p,lit:E,tex:m,signs:xe,X:A,Y:I,ground:Se,waterLevel:b=>B()?we(b):null,yaw:D,lanes:()=>N,tunnelStart:()=>M.from,paved:()=>!!ke?.paved,pilotInfra:b=>Is(b)?{...Ni(2),tile:ba}:null}),$e=Zp({textureLimit:()=>qe==="low"?512:qe==="high"?768:0,visibleCars:()=>qe==="low"?4:1/0,contact:()=>je()?J:null,scene:s,mesh:y,box:v,batch:oi,lit:E,basic:p,X:A,Y:I,yaw:D,shade:le}),Qe=$p({scene:s,sky:L,sun:O,ambient:U,road:Ae,terrain:[...Ie,Me,Aa,Re,ho,Ra,k,te,Us],rnd:f}),qe=e?null:rm(),ke=qe?om({renderer:n,scene:s,camera:r,profile:qe,sky:L,ambient:U,sun:O}):null,st=ke&&hm()?fm({scene:s,profile:qe,v7:ke,redraw:()=>kn!=="disposed"&&!Ut&&vr()}):null,je=()=>!!st?.active,xt={};function Dt(b){let G=_.map==="alsace",Y=T(G?Math.floor((b+30)*15/cn):b/100),j=Y.kind;d=(_.seed+b*337+50001)%2147483646+1;let Z=new yt;if(s.add(Z),Sn.push([Z,b]),De=new yt,Z.add(De),ie=[],Ee.delete(b),Be(Z,b,Y,_),b===500)for(let X=-5;X<=5;X+=2)ie.push([548,X,7]);if(G){b===0&&_e(Z,18,Y),b===Math.floor((cn+5)/100)*100&&_e(Z,cn+5,Y);for(let X=b+6;X<b+100;X+=18)for(let re of[-1,1]){let oe=A(X)+re*3.23;v(Z,se,oe,I(X)+.51,-X,.13,1.14,.13),v(Z,Te,oe,I(X)+1.08,-X,.15,.11,.15),re===1&&(v(Z,rs,oe,I(X)+2,-X,.09,4,.09),v(Z,ye,oe,I(X)+4,-X,.38,.53,.38),y(new Qs(.38,.47,4),rs,Z,oe,I(X)+4.49,-X))}}else!N&&b>=0&&b<cn&&b%300===0&&_e(Z,b+42,Y);for(let X of[-1,1]){(j==="mountain"||T(b/100+1).kind==="mountain"||T(b/100-1).kind==="mountain")&&ce(b,X),B()&&Ls(Z,b,X);for(let pe=0;j!=="urban"&&!B()&&pe<100;pe++){let ae=b+pe,ge=X*(5.1+1.6*u(o(ae*374.37)));X>0&&$(ae)||(y(new dt(.84,.275),ee,Z,A(ae)+ge,Se(ae,ge)+.09,-ae).rotation.y=o(ae*53))}for(let pe=0;!G&&!N&&pe<100;pe+=25){let ae=pe+b+8,ge=A(ae)+X*4.75;X>0&&$(ae)||(v(Z,ye,ge,I(ae)+.46,-ae,.14,.95,.15),v(Z,Bn,ge,I(ae)+.78,-ae,.15,.23,.16))}if(j==="coast"&&X===_.side)continue;let re=j==="urban"||j==="village"||j==="coast"&&b%300===100,oe=[];if(re&&B())for(let pe=0,ae=Math.floor(b/100)*7+(X>0?3:0),ge=Object.assign([ae%4,(ae+1+ae%3)%4],{roof:ae%5<2?1:0});pe<15;pe++){let ve=b+8+pe%5*18+(f()-.5)*6,Xe=X*(20+Math.floor(pe/5)*17+f()*4),nt=pe===8;N?.blocked(ve,Xe,10)||!nt&&f()<.18||W(ve)&&Xe>0&&Xe<26||sn(ve,Xe,12)||(ie.push([ve-1,Xe+2,9]),oe.push([ve,Xe,Je(Z,ve,Xe,nt?"church":"house",ge)]),je()&&Ye(b,ve,Xe,oe.at(-1)[2]+1))}else if(B()&&!G&&j!=="urban"){let pe=Ve(b,X);pe&&!N?.blocked(...pe,12)&&(ie.push([pe[0]-1,pe[1]+2,10]),oe.push([...pe,Je(Z,pe[0],pe[1],"barn")]),je()&&Ye(b,pe[0],pe[1],oe.at(-1)[2]+1))}if(re&&!B())for(let pe=0;pe<15;pe++){let ae=b+8+pe%5*18,ge=X*(19+Math.floor(pe/5)*17+f()*3);W(ae)&&ge>0&&ge<26||(ie.push([ae-1,ge+2,9]),Oe(Z,A(ae)+ge,Se(ae,ge),-ae,pe===8,Y))}if(j==="vines"&&X===(b%200?1:-1))for(let pe=0;pe<12;pe++)for(let ae=0;ae<25;ae++){let ge=b+pe*8+4,ve=X*(10+ae*1.52);if(W(ge)&&ve>0&&ve<21)continue;let Xe=y(new dt(1.6,1.48),fe,Z,A(ge)+ve,Se(ge,ve)+.66,-ge);Xe.rotation.z=l(Se(ge,ve+.5)-Se(ge,ve-.5))}if(Is(_)&&!G){at(Z,b,X,Y,j,re,oe);continue}for(let pe=0;pe<Y.trees;pe++){let ae=b+f()*100,ge=X*(pe<(j==="forest"?17:3)&&!re?7+f()*5:16+f()*124),ve=A(ae)+ge,Xe=Se(ae,ge),nt=5+f()*8;if(W(ae)&&ge>0&&ge<21||re&&u(ge)<64||u(ge)<21&&[383,758,1133,1508,156,1056,548].some(ut=>u(ut-ae)<19)||X===1&&b%300===0&&u(ae-b-42)<11&&u(ge)<13||j==="vines"&&u(ge)<50)continue;nt*=Y.zone==="nord"?1.22:Y.zone==="sud"?.86:1;let ze=j==="mountain"||Y.zone==="nord"||j==="forest"&&pe%3,gt=Y.zone==="sud"&&pe%2;ie.push([ae-1,ge+2,nt*.45]);for(let ut of[0,1.57])y(new dt(nt*(gt?.22:ze?.57:.75),nt),ze?Us:te,Z,ve,Xe+nt*.47,-ae).rotation.y=ut+o(ae)*.67}}if(G){Le(b,b+100,-2.36,2.36,Me,4.72);for(let X of[-1,1])Le(b,b+100,2.36*X,4*X,We,5)}else ke?.paved||Le(b,b+100,-4,4,Ae,12);if(B()&&!G){xn(Z,b,j),oi(Z,ke?.paved),ke?.paved&&gn(Z,b);return}for(let X of[-1,1]){if(Le(b,b+100,X*4,X*4.5,Re,10),Le(b,b+100,X*4.5,X*9,j==="urban"?ho:We,5),j==="coast"&&X===_.side){Le(b,b+100,X*9,X*14,Ra,12),Le(b,b+100,X*14,X*330,Aa,16,14);continue}for(let re of[9,49,89,129,169])Le(b,b+100,X*re,X*(re+40),j==="urban"&&re===9?ho:Ie[Y.fields[Math.floor(f()*Y.fields.length)]],14,3)}oi(Z)}let lt=new yt;s.add(lt);let At=new Yi({color:Sa.colors.citadine,specular:16770764,shininess:34,side:Et}),Ct=E(2434865),ot=E(14475743),Lt=p(16729138),Rt=p(16777215,m(256,256,b=>{let G=b.createLinearGradient(0,0,50,256);G.addColorStop(0,"#87a5bc"),G.addColorStop(.52,"#304052"),G.addColorStop(1,"#101823"),b.fillStyle=G,b.fillRect(0,0,256,256)}));function un(b,G){let Y=new bt,j=[],Z=[],X=[];b.forEach(([re,oe,pe,ae],ge)=>{for(let ve=0;ve<=64;ve++){let Xe=ve*c/32,nt=gt=>Math.sign(gt)*Math.pow(u(gt),.48);j.push(oe*nt(o(Xe)),re,(ae+pe)/2+(ae-pe)/2*nt(a(Xe))),Z.push(ve/64,1-ge/(b.length-1));let ze=ge*65+ve;ge&&ve&&X.push(ze-66,ze-65,ze,ze-66,ze,ze-1)}}),Y.setAttribute("position",new it(j,3)),Y.setAttribute("uv",new it(Z,2)),Y.setIndex(X),Y.computeVertexNormals(),y(Y,G,lt)}un([[.16,.83,-1.96,2],[.24,.94,-2.14,2.14],[.42,.97,-2.14,2.16]],Ct),un([[.31,.94,-2.12,2.15],[.4,.986,-2.17,2.22],[.55,.996,-2.21,2.24],[.61,.987,-2.2,2.22],[.69,.99,-2.18,2.17],[.91,1,-2.15,2.14],[1.02,.97,-2.04,2.13],[1.06,.92,-1.95,2.08],[1.09,.83,-.93,1.74]],At),un([[1.06,.91,-1.26,1.99],[1.32,.81,-.65,1.58],[1.49,.72,-.34,1.23]],Rt),un([[1.47,.74,-.39,1.29],[1.51,.74,-.38,1.31],[1.56,.63,-.24,1.18],[1.58,.001,.3,.31]],At);function _n(b,G,Y){y(new qi(new Ri(b.map(j=>new h(...j))),20,G,8),Y,lt)}let rn=[];for(let b of[-1,1])_n([[b*.59,.84,2.137],[b*.63,.68,2.132],[b*.56,.553,2.203],[0,.54,2.257]],.007,Ct),v(lt,ot,b*.578,.787,2.157,.112,.021,.015);_n([[-.48,1.13,1.91],[0,1.105,1.958],[.23,1.11,1.93]],.013,Bn),_n([[-.85,.558,2.12],[0,.54,2.26],[.85,.558,2.12]],.011,Ct);for(let b of[-1,1]){_n([[b*.68,1.46,1.18],[b*.78,1.29,1.54],[b*.84,1.045,1.87]],.062,At),_n([[b*.88,1.1,-.54],[b*1.07,1.14,-.51]],.033,Bn),y(new pi(1,20,12),At,lt,b*1.11,1.16,-.51).scale.set(.127,.079,.12);for(let Y of[-1.4,1.42]){let j=new yt;lt.add(j),j.position.set(b*.914,.35,Y),rn.push(j),y(new ti(.259,.095,14,36),Bn,j).rotation.y=c/2,y(new Qt(.225,.225,.185,32),Ct,j).rotation.z=c/2,y(new ti(.212,.016,6,32),ot,j,b*.101,0,0).rotation.y=c/2;for(let X=0;X<5;X++)for(let re of[-1,1])v(j,ot,b*.106,0,0,.018,.408,.017).rotation.x=X*c/5+re*.071;y(new Qt(.062,.062,.025,16),Bn,j,b*.117,0,0).rotation.z=c/2;let Z=j.position.clone();j.position.set(0,0,0),oi(j),j.position.copy(Z)}let G=[[b*.31,.89,2.154],[b*.7,.91,2.103],[b*.91,.95,1.924],[b*.984,.985,1.44]];_n(G,.081,Bn),_n(G.map(([Y,j,Z])=>[Y*1.035,j+.018,Z+.063]),.026,Lt),_n([[b*.68,.87,2.18],[b*.81,.883,2.11],[b*.91,.916,2.015]],.015,Lt),v(lt,Lt,b*.76,.45,2.195,.22,.025,.025),y(new Qt(.062,.062,.1,24),Bn,lt,b*.67,.303,2.123).rotation.x=c/2,y(new ti(.061,.014,8,24),ot,lt,b*.67,.303,2.155)}_n([[-.87,1.027,1.938],[0,1.05,2.14],[.87,1.027,1.938]],.023,Ct),_n([[-.68,1.49,1.19],[0,1.5,1.42],[.68,1.49,1.19]],.036,At),v(lt,Lt,0,1.496,1.456,.41,.019,.016),y(new ti(.051,.012,8,4),ot,lt,0,.916,2.157);let os=p(16777215,m(512,112,b=>{b.fillStyle="white",b.fillRect(0,0,512,112),b.fillStyle="#1750a1";for(let G of[0,462])b.fillRect(G,0,50,112);b.fillStyle="white",b.font="bold 34px sans-serif",b.fillText("F",15,91),b.fillText("67",464,91),b.fillStyle="#15202a",b.font="bold 74px sans-serif",b.fillText("ER-067-ZH",62,83)}));v(lt,Ct,0,.694,2.208,.68,.175,.064),y(new dt(.641,.139),os,lt,0,.694,2.242),y(new dt(6.1,9.7),le,lt,.24,.077,.63).rotation.x=-c/2;let Nt=new yt;for(let b of[...lt.children])rn.includes(b)||Nt.add(b);oi(Nt),lt.add(Nt);let hn,fn=navigator.hardwareConcurrency<=4?.8:1;function on(){hn=i.clientWidth/i.clientHeight,r.aspect=hn,r.fov=hn<1?68:50,r.updateProjectionMatrix();let b=fn*Math.min(devicePixelRatio,1.5,Math.sqrt((ke?.active&&qe==="low"?75e4:15e5)/(i.clientWidth*i.clientHeight)));n.setSize(i.clientWidth*b,i.clientHeight*b,!1)}let rt=0,as=0,jn=0,Ca=new Map,Ns=y(new dt(5,8),le,lt,0,.052,0);Ns.rotation.x=-c/2,Ns.visible=!1;let Ia=Vp(),Tn,Wc,fo=e==="garage",df=2.26,ls,Pa,Xc;function pf(){if(!Tn||!i.clientWidth||!i.clientHeight)return;ls||(Pa.rotation.y=0,Xc.scale.setScalar(1),lt.position.set(0,0,0),Pa.updateMatrixWorld(!0),ls=new Mn,lt.updateMatrixWorld(!0),lt.traverseVisible(oe=>{!oe.isMesh||oe.material===le||(oe.geometry.computeBoundingBox(),ls.union(oe.geometry.boundingBox.clone().applyMatrix4(oe.matrixWorld)))}));let b=ls.getSize(new h),G=ls.getCenter(new h),Y=4.5/b.z;Xc.scale.setScalar(Y),lt.position.set(-G.x,-ls.min.y,-G.z),Pa.rotation.y=-df;let j=b.y*Y,Z=b.x*Y,X=Math.max(.56*j+(fo?.48:.39),(fo?.545:.582)*Math.hypot(Z,4.5)/r.aspect),re=fo?8.85:10;r.fov=2*Math.atan(X/re)*180/c,r.updateProjectionMatrix(),r.position.set(0,j*.425+re*(fo?.19:.24),re),r.lookAt(0,j*.425,0),n.render(s,r)}function vr(b=0){if(!N)return qc(b);try{return qc(b)}catch(G){return console.warn("Repli E18",G),ue(),C(),qc(0)}}function qc(b){if(e)return pf();let G=D(rt),Y=(I(rt+2)-I(rt-2))/4,j=Tn?.local,Z=Tn?.bike;Tn?.pose?.(rt),Ia.spin(rt);let X=ze=>_.pump==null?0:1-$t.smoothstep(u(ze-_.pump),6,43),re=ze=>N?A(ze)+$t.lerp(N.layout.playerU(ze),N.edge(ze)+3.06,X(ze)):A(ze)+(j?.34:1.88)+5.18*X(ze),oe=ze=>-l((re(ze+1)-re(ze-1))/2);lt.position.set(re(rt),I(rt)+.015+.075*X(rt),-rt),lt.rotation.set(l(Y*a(G)),oe(rt),(D(rt+5)-D(rt-5))*.23,"YXZ");for(let ze of rn)ze.rotation.x=-rt/.35;let pe=Tn?.long,ae=j?(Z?4.85:4.48)*(hn<1?1.18:1):(hn<1?8.2:6.95)+(pe?Tn.half+1.45:0),ge=oe(rt-4)+jn*.47-X(rt)*.18;r.position.set(lt.position.x+o(ge)*ae,I(rt-ae*a(ge))+(j?2.24:pe?4.65:3.05)+jn*.75,-rt+a(ge)*ae);let ve=oe(rt+3),Xe=_.map!=="alsace"&&_.game==="parking"&&rt>200?1-$t.smoothstep(Math.abs(rt-375*Math.round(rt/375)),0,42):0;r.lookAt(lt.position.x-o(ve)*9+Xe*4.5,I(rt+9)+(j?.24:pe?1.12:-.45),-rt-a(ve)*9),L.position.copy(r.position),L.scale.y=Math.max(.85,.61+z(rt)*.47);let nt=j?190:fn<.7||ke?.active&&qe==="low"?290:390;for(let ze=Math.floor((rt-16)/100)*100;ze<rt+nt;ze+=100)Sn.some(([,gt])=>gt===ze)||Dt(ze);for(let ze=Sn.length-1;ze>=0;ze--){let[gt,ut]=Sn[ze];(ut+100<=rt-16||ut>=rt+nt)&&(s.remove(gt),gt.traverse(Zt=>{Zt.geometry?.dispose(),xe.delete(Zt.material)&&(x.delete(Zt.material),Zt.material.map.dispose(),Zt.material.dispose())}),Sn.splice(ze,1),ke?.drop(ut),Ee.delete(ut))}if($e(rt,_,xt,N?.traffic.update(rt,b)),xt=Qe(rt,_,r,w),B()&&Oc(2).update(performance.now()/1e3,Qe.light),ke?.update(fn,Qe.light,nt,A(rt+10),I(rt+10),-rt-10),je()){st.update(rt,Qe.light,performance.now()/1e3,Ni(2).tufts.map);let ze=Qe.light;Oc(2).reeds.color.multiplyScalar(Ea(st.biome,ze)/Math.max(.05,1-.5*ze.darkness-.18*ze.cloud))}n.info.autoReset=!1,n.info.reset(),n.render(s,r),n.info.autoReset=!0}let kn="idle",Ut=null,Fs=null,Mr=0,La=220,Yc="city",Mi=()=>{if(kn==="disposed")throw Error("TravelWorld disposed")};function dm(){let b=rt/cn;return{state:kn,map:_.map,from:_.from,to:_.to,...xt,speed:Ut&&kn==="driving"?Math.min(1,Ut.elapsed/Ut.seconds/.18,(1-Ut.elapsed/Ut.seconds)/.18):0,site:_.game||"route",landscape:T(Math.floor(rt/100)).name,progress:b,vehicle:Yc,model:{...Ia.stats(),triangles:n.info.render.triangles,calls:n.info.render.calls},pump:_.pump,v7:ke?.snapshot()??null,multilane:N?.layout.section(rt).type??null,natural:st?.snapshot()??null,offset:lt.position.x-A(rt),color:"#"+At.color.getHexString(),remainingMeters:Math.round(La*1e3*(1-b)),remainingKm:Math.ceil(La*(1-b)),fuel:Wc?.(b)??100,turn:D(rt+38)-D(rt)}}function Da(){i.clientWidth&&i.clientHeight&&(on(),vr())}let mf=new ResizeObserver(Da);mf.observe(i);let gf=()=>{Fs=null};document.addEventListener("visibilitychange",gf);function Zc(b){cancelAnimationFrame(Mr),Fs=null,kn=b;let G=Ut;Ut=null,G?.resolve(b==="stopped"||b==="arrived"?"completed":"cancelled")}let Ua=1;function Na(){let b=performance.now();if(!Ut||kn==="paused")return;let G=Fs===null?0:(b-Fs)/1e3;Fs=b,G<=.04?as=Math.max(0,as-1):fn>.65&&++as>32&&(fn*=.8,on(),as=0),Ut.elapsed+=Ut.kind==="arriving"?G:G*Ua;let Y=Math.min(1,Ut.elapsed/Ut.seconds);if(Ut.kind==="arriving")jn=Y*Y*(3-2*Y);else{let Z=Y<.18?Y*Y/.36:Y>.8200000000000001?.8200000000000001-(1-Y)**2/.36:Y-.09;rt=Y===1?Ut.to:Ut.from+(Ut.to-Ut.from)*Z/(1-.18),Lt.color.setHex(Y>1-.18?16749171:16729138)}vr(Ut.kind==="arriving"?0:G*Ua),Y===1?Zc(Ut.kind==="arriving"?"arrived":"stopped"):Mr=requestAnimationFrame(Na)}function xf(b,G,Y){if(Mi(),Ut||!["ready","stopped"].includes(kn))throw Error("TravelWorld unavailable");if(!Number.isFinite(Y)||Y<=0)throw RangeError("seconds");return kn=b,new Promise(j=>{Ut={kind:b,from:rt,to:G,seconds:Y,elapsed:0,resolve:j},Mr=requestAnimationFrame(Na)})}function pm(b,G){if(Mi(),!["city","sport","pieton","velo",...cf].includes(b))throw RangeError("vehicle");let Y=b==="city"?"citadine":b==="sport"?"course":b,j=G||Sa.colors[Y]||(b==="velo"?"#e63946":"#2b6cb0");if(!(Tn&&Yc===b&&"#"+At.color.getHexString()===j)){if(Tn&&(Tn.root.visible=!1),Yc=b,At.color.set(j),!Ca.has(Y)){let Z=["pieton","velo"].includes(Y)?Hp(Y==="velo",{mesh:y,lit:E,shade:le,batch:oi}):Qp(Y,{paint:At,glass:Rt,black:Bn,chrome:ot,led:Lt,plate:os,shade:le,mesh:y,batch:oi,basic:p,tex:m});Ca.set(Y,Z),lt.add(Z.root)}ls=null,Tn=Ca.get(Y),Tn.root.visible=!0,Nt.visible=Y==="citadine";for(let Z of rn){Z.visible=!Tn.long&&!Tn.local,Z.position.x=Math.sign(Z.position.x)*(Y==="citadine"?.939:.965);let X=Y==="quatrequatre"?1.22:1;Z.scale.setScalar(X),Z.position.y=.35*X}Ns.visible=!1,Ia.select(Y,j,Z=>{Ns.visible=!e,Ns.scale.set(Tn.long?1.35:1,Tn.long?1.48:1,1),Tn.root.visible=!1,Nt.visible=!1;for(let X of rn)X.visible=!1;ke&&qe!=="low"&&Z.traverse(X=>{X.isMesh&&!X.material.transparent&&(X.castShadow=!0)}),lt.add(Z),ls=null,vr()}),vr()}}if(e){for(let b of s.children)b.visible=b===lt||!!b.isLight;s.background=s.fog=null,{turn:Pa,mount:Xc}=Gp({garage:fo,scene:s,car:lt,mesh:y,tex:m,basic:p,lit:E,batch:oi}),O.position.set(4,6,2),n.setClearColor(0,0),on()}return{setBackdrop(b){return Mi(),e||!b?.width||b.width!==4*b.height?!1:(R.image.getContext("2d").drawImage(b,0,0,4096,1024),R.needsUpdate=!0,vr(),!0)},studioAngle(b){e&&(df=b,pf())},snapshot:dm,startJourney(b=220){Mi();let G=b?.game||"route",Y=typeof b=="object"?Ta(b):Ta();if(typeof b=="object"&&(b=Y.km),!Number.isFinite(b)||b<=0)throw RangeError("distanceKm");Zc("ready"),Ua=1,Y.game=G,(ke?.active||_.pump!=null||Y.seed!==_.seed||La!==b||Y.game!==_.game||Y.mode!==_.mode)&&ue(),_=Y,st?.clear(),Ns.material=le,ke?.journey(Is(Y),()=>{if(!(kn==="disposed"||!Is(_))){if(ue(),C(!0),st?.journey(_,!0,Pe),je()){let j=Ni(2),Z=of({pine:Us,birch:te,flowers:null},4);st.dim(j.tufts,j.edgeGrass,j.edgeGravel,Z.flowers),J&&(Ns.material=J)}if(ke.paved){let j=Ni(2);for(let Z of[Ae,j.meadow,j.rock,j.gravel,j.edgeGrass,j.edgeGravel])Z.map&&(Z.map.dispose(),Z.map.needsUpdate=!0)}Ut||Da()}}),C(!0),cn=Y.mode==="walk"?64:Y.mode==="bike"?216:1500,_.km=La=b,S=Y.seed%628/100,rt=jn=0,Lt.color.setHex(16729138),Da()},bindFuel(b){Mi(),Wc=b},serviceAt(b){if(Mi(),Ut||_.map==="alsace"||!(b>0&&b<1))throw RangeError("station");let G=Math.round(cn*b);_.pump!==G&&(_.pump=G,C(!0),ue(),Da())},driveToCheckpoint(b,G=10){if(!Number.isFinite(b)||b*cn<=rt||b>1)throw RangeError("fraction");return xf("driving",b*cn,G)},setPace(b){if(Mi(),![1,2,5,10].includes(b))throw RangeError("pace");Ua=b},pause(){Mi(),Ut&&(cancelAnimationFrame(Mr),kn="paused",Fs=null)},resume(){Mi(),kn==="paused"&&(kn=Ut.kind,Mr=requestAnimationFrame(Na))},skip(){Mi(),Ut&&(cancelAnimationFrame(Mr),kn=Ut.kind,Ut.elapsed=Ut.seconds,Fs=null,Na())},setVehicle:pm,arrive(b=1.35){if(rt!==cn)throw Error("Destination not reached");return xf("arriving",cn,b)},dispose(){if(kn==="disposed")return;Zc("disposed"),C(),ke?.dispose(),Ia.dispose(),mf.disconnect(),document.removeEventListener("visibilitychange",gf);let b=new Set(x);for(let G of x)G.map&&b.add(G.map);x.clear(),s.traverse(G=>{(G.isMesh||G.isLineSegments)&&(b.add(G.geometry),b.add(G.material),G.material.map&&b.add(G.material.map))}),b.forEach(G=>G.dispose()),Wc=null,Ca.clear(),xe.clear(),Sn.length=0,s.clear(),n.dispose(),e&&n.forceContextLoss()}}}return vm(_v);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
