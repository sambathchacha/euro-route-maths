var TravelWorld=(()=>{var Fc=Object.defineProperty;var Jp=Object.getOwnPropertyDescriptor;var $p=Object.getOwnPropertyNames;var jp=Object.prototype.hasOwnProperty;var Qp=(i,e)=>{for(var t in e)Fc(i,t,{get:e[t],enumerable:!0})},em=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $p(e))!jp.call(i,s)&&s!==t&&Fc(i,s,{get:()=>e[s],enumerable:!(n=Jp(e,s))||n.enumerable});return i};var tm=i=>em(Fc({},"__esModule",{value:!0}),i);var Jy={};Qp(Jy,{createTravelWorld:()=>Ky,maps:()=>Rc,plan:()=>xa,vehicles:()=>Kh});var Hf=0,Au=1,Wf=2;var Ru=1,Ml=2,Ai=3,ai=0,gn=1,wt=2,qi=0,Ns=1,Cu=2,Iu=3,Pu=4,Xf=5,us=100,qf=101,Yf=102,Zf=103,Kf=104,Jf=200,$f=201,jf=202,Qf=203,ja=204,Qa=205,ed=206,td=207,nd=208,id=209,sd=210,rd=211,od=212,ad=213,ld=214,bl=0,Sl=1,Tl=2,Fs=3,wl=4,El=5,Al=6,Rl=7,ta=0,cd=1,ud=2,Yi=0,hd=1,fd=2,dd=3,Cl=4,pd=5,md=6,gd=7,du="attached",xd="detached",Lu=300,$s=301,js=302,Il=303,Pl=304,na=306,$t=1e3,Yn=1001,Ir=1002,pn=1003,Ll=1004;var Qs=1005;var Wt=1006,Gr=1007;var $n=1008;var pi=1009,Du=1010,Uu=1011,Hr=1012,Dl=1013,_s=1014,wn=1015,mi=1016,Ul=1017,Nl=1018,Wr=1020,Nu=35902,Fu=35899,Ou=1021,Bu=1022,Cn=1023,Pr=1026,Xr=1027,Fl=1028,Ol=1029,ku=1030,Bl=1031;var kl=1033,ia=33776,sa=33777,ra=33778,oa=33779,zl=35840,Vl=35841,Gl=35842,Hl=35843,Wl=36196,Xl=37492,ql=37496,Yl=37808,Zl=37809,Kl=37810,Jl=37811,$l=37812,jl=37813,Ql=37814,ec=37815,tc=37816,nc=37817,ic=37818,sc=37819,rc=37820,oc=37821,ac=36492,lc=36494,cc=36495,uc=36283,hc=36284,fc=36285,dc=36286;var Os=2300,Bs=2301,$a=2302,pu=2400,mu=2401,gu=2402,_d=2500;var zu=0,aa=1,qr=2,yd=3200,vd=3201;var la=0,Md=1,Zi="",Tt="srgb",jt="srgb-linear",vo="linear",Ut="srgb";var Us=7680;var xu=519,bd=512,Sd=513,Td=514,Vu=515,wd=516,Ed=517,Ad=518,Rd=519,el=35044,Yr=35048;var Gu="300 es",oi=2e3,Mo=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=1234567,go=Math.PI/180,ks=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function Hu(i,e){return(i%e+e)%e}function nm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function im(i,e,t){return i!==e?(t-i)/(e-i):0}function xo(i,e,t){return(1-t)*i+t*e}function sm(i,e,t,n){return xo(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(Hu(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cm(i,e){return i+Math.random()*(e-i)}function um(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(nf=i);let e=nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(i){return i*go}function dm(i){return i*ks}function pm(i){return(i&i-1)===0&&i!==0}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fn={DEG2RAD:go,RAD2DEG:ks,generateUUID:Zn,clamp:mt,euclideanModulo:Hu,mapLinear:nm,inverseLerp:im,lerp:xo,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:um,seededRandom:hm,degToRad:fm,radToDeg:dm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:gm,setQuaternionFromProperEuler:xm,normalize:Dt,denormalize:ri},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,A=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let D=Math.sqrt(y),N=Math.atan2(D,p*A);m=Math.sin(m*N)/D,a=Math.sin(a*N)/D}let _=a*A;if(c=c*m+d*_,l=l*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new Y,sf=new Ln,ft=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],A=s[1],y=s[4],_=s[7],D=s[2],N=s[5],R=s[8];return r[0]=o*x+a*A+c*D,r[3]=o*m+a*y+c*N,r[6]=o*p+a*_+c*R,r[1]=l*x+u*A+h*D,r[4]=l*m+u*y+h*N,r[7]=l*p+u*_+h*R,r[2]=d*x+f*A+g*D,r[5]=d*m+f*y+g*N,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new ft;function Wu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=Lr("canvas");return i.style.display="block",i}var rf={};function Dr(i){i in rf||(rf[i]=!0,console.warn(i))}function Id(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var of=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:vo,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var bt=_m();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Lr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(kc(s[o].image)):r.push(kc(s[o]))}else r=kc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,zc=new Y,Gt=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Wt,o=$n,a=Cn,c=pi,l=i.DEFAULT_ANISOTROPY,u=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Zn(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(zc).x}get height(){return this.source.getSize(zc).y}get depth(){return this.source.getSize(zc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Ir:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Ir:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Lu;Gt.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,_=(f+1)/2,D=(p+1)/2,N=(u+d)/4,R=(h+x)/4,L=(g+m)/4;return y>_&&y>D?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=N/n,r=R/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=N/s,r=L/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=L/r),this.set(n,s,r,t),this}let A=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(m-g)/A,this.y=(h-x)/A,this.z=(d-u)/A,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Gt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ta.copy(n.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oo),wa.subVectors(this.max,oo),gr.subVectors(e.a,oo),xr.subVectors(e.b,oo),_r.subVectors(e.c,oo),is.subVectors(xr,gr),ss.subVectors(_r,xr),Is.subVectors(gr,_r);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Is.z,Is.y,is.z,0,-is.x,ss.z,0,-ss.x,Is.z,0,-Is.x,-is.y,is.x,0,-ss.y,ss.x,0,-Is.y,Is.x,0];return!Vc(t,gr,xr,_r,wa)||(t=[1,0,0,0,1,0,0,0,1],!Vc(t,gr,xr,_r,wa))?!1:(Ea.crossVectors(is,ss),t=[Ea.x,Ea.y,Ea.z],Vc(t,gr,xr,_r,wa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],ni=new Y,Ta=new mn,gr=new Y,xr=new Y,_r=new Y,is=new Y,ss=new Y,Is=new Y,oo=new Y,wa=new Y,Ea=new Y,Ps=new Y;function Vc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ps.fromArray(i,r);let a=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),u=n.dot(Ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Mm=new mn,ao=new Y,Gc=new Y,Sn=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Gc)),this.expandByPoint(ao.copy(e.center).sub(Gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Li=new Y,Hc=new Y,Aa=new Y,rs=new Y,Wc=new Y,Ra=new Y,Xc=new Y,zs=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Hc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=rs.dot(this.direction),c=-rs.dot(Aa),l=rs.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hc).addScaledVector(Aa,d),f}intersectSphere(e,t){Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){Wc.subVectors(t,e),Ra.subVectors(n,e),Xc.crossVectors(Wc,Ra);let o=this.direction.dot(Xc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let c=a*this.direction.dot(Ra.crossVectors(rs,Ra));if(c<0)return null;let l=a*this.direction.dot(Wc.cross(rs));if(l<0||c+l>o)return null;let u=-a*rs.dot(Xc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Sm)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),os.crossVectors(n,Vn),os.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),os.crossVectors(n,Vn)),os.normalize(),Ca.crossVectors(Vn,os),s[0]=os.x,s[4]=Ca.x,s[8]=Vn.x,s[1]=os.y,s[5]=Ca.y,s[9]=Vn.y,s[2]=os.z,s[6]=Ca.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],A=n[3],y=n[7],_=n[11],D=n[15],N=s[0],R=s[4],L=s[8],v=s[12],S=s[1],T=s[5],z=s[9],I=s[13],P=s[2],U=s[6],F=s[10],w=s[14],M=s[3],W=s[7],O=s[11],C=s[15];return r[0]=o*N+a*S+c*P+l*M,r[4]=o*R+a*T+c*U+l*W,r[8]=o*L+a*z+c*F+l*O,r[12]=o*v+a*I+c*w+l*C,r[1]=u*N+h*S+d*P+f*M,r[5]=u*R+h*T+d*U+f*W,r[9]=u*L+h*z+d*F+f*O,r[13]=u*v+h*I+d*w+f*C,r[2]=g*N+x*S+m*P+p*M,r[6]=g*R+x*T+m*U+p*W,r[10]=g*L+x*z+m*F+p*O,r[14]=g*v+x*I+m*w+p*C,r[3]=A*N+y*S+_*P+D*M,r[7]=A*R+y*T+_*U+D*W,r[11]=A*L+y*z+_*F+D*O,r[15]=A*v+y*I+_*w+D*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],A=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,y=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,_=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,D=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,N=t*A+n*y+s*_+r*D;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/N;return e[0]=A*R,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*R,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*R,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*R,e[4]=y*R,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*R,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*R,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*R,e[12]=D*R,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*R,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,A=c*l,y=c*u,_=c*h,D=n.x,N=n.y,R=n.z;return s[0]=(1-(x+p))*D,s[1]=(f+_)*D,s[2]=(g-y)*D,s[3]=0,s[4]=(f-_)*N,s[5]=(1-(d+p))*N,s[6]=(m+A)*N,s[7]=0,s[8]=(g+y)*R,s[9]=(m-A)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),a=yr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let l=1/r,u=1/o,h=1/a;return ii.elements[0]*=l,ii.elements[1]*=l,ii.elements[2]*=l,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===oi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Mo)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===oi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Mo)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},yr=new Y,ii=new ct,bm=new Y(0,0,0),Sm=new Y(1,1,1),os=new Y,Ca=new Y,Vn=new Y,lf=new ct,cf=new Ln,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,uf=new Y,vr=new Ln,Di=new ct,Ia=new Y,lo=new Y,wm=new Y,Em=new Ln,hf=new Y(1,0,0),ff=new Y(0,1,0),df=new Y(0,0,1),pf={type:"added"},Am={type:"removed"},Mr={type:"childadded",child:null},qc={type:"childremoved",child:null},Xt=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Hn,n=new Ln,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ft}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ia.copy(e):Ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(lo,Ia,this.up):Di.lookAt(Ia,lo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(Di),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new Y(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new Y,Ui=new Y,Yc=new Y,Ni=new Y,br=new Y,Sr=new Y,mf=new Y,Zc=new Y,Kc=new Y,Jc=new Y,$c=new At,jc=new At,Qc=new At,cs=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ui.subVectors(n,t),Yc.subVectors(e,t);let o=si.dot(si),a=si.dot(Ui),c=si.dot(Yc),l=Ui.dot(Ui),u=Ui.dot(Yc),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $c.setScalar(0),jc.setScalar(0),Qc.setScalar(0),$c.fromBufferAttribute(e,t),jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($c,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ui.subVectors(e,t),si.cross(Ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),si.cross(Ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),Sr.subVectors(r,n),Zc.subVectors(e,n);let c=br.dot(Zc),l=Sr.dot(Zc);if(c<=0&&l<=0)return t.copy(n);Kc.subVectors(e,s);let u=br.dot(Kc),h=Sr.dot(Kc);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(br,o);Jc.subVectors(e,r);let f=br.dot(Jc),g=Sr.dot(Jc);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Sr,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return mf.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(mf,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(br,o).addScaledVector(Sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Hu(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eu(o,r,e+1/3),this.g=eu(o,r,e),this.b=eu(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Pd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return bt.workingToColorSpace(bn.copy(this),e),Math.round(mt(bn.r*255,0,255))*65536+Math.round(mt(bn.g*255,0,255))*256+Math.round(mt(bn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Tt){bt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Pa);let n=xo(as.h,Pa.h,t),s=xo(as.s,Pa.s,t),r=xo(as.l,Pa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ge;Ge.NAMES=Pd;var Rm=0,Tn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Ns,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oi=Cm();function Cm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Im(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=mt(i,-65504,65504),Oi.floatView[0]=i;let e=Oi.uint32View[0],t=e>>23&511;return Oi.baseTable[t]+((e&8388607)>>Oi.shiftTable[t])}function Pm(i){let e=i>>10;return Oi.uint32View[0]=Oi.mantissaTable[Oi.offsetTable[e]+(i&1023)]+Oi.exponentTable[e],Oi.floatView[0]}var hs=class{static toHalfFloat(e){return Im(e)}static fromHalfFloat(e){return Pm(e)}},tn=new Y,La=new Be,Lm=0,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var To=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,qn=new ct,tu=new Xt,Tr=new Y,Gn=new mn,co=new mn,un=new Y,St=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wu(e)?wo:To)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return tu.lookAt(e),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];co.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Gn.min,co.min),Gn.expandByPoint(un),un.addVectors(Gn.max,co.max),Gn.expandByPoint(un)):(Gn.expandByPoint(co.min),Gn.expandByPoint(co.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)un.fromBufferAttribute(a,l),c&&(Tr.fromBufferAttribute(e,l),un.add(Tr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new Y,c[L]=new Y;let l=new Y,u=new Y,h=new Y,d=new Be,f=new Be,g=new Be,x=new Y,m=new Y;function p(L,v,S){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(T),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(T),a[L].add(x),a[v].add(x),a[S].add(x),c[L].add(m),c[v].add(m),c[S].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let L=0,v=A.length;L<v;++L){let S=A[L],T=S.start,z=S.count;for(let I=T,P=T+z;I<P;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new Y,_=new Y,D=new Y,N=new Y;function R(L){D.fromBufferAttribute(s,L),N.copy(D);let v=a[L];y.copy(v),y.sub(D.multiplyScalar(D.dot(v))).normalize(),_.crossVectors(N,v);let T=_.dot(c[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,T)}for(let L=0,v=A.length;L<v;++L){let S=A[L],T=S.start,z=S.count;for(let I=T,P=T+z;I<P;I+=3)R(e.getX(I+0)),R(e.getX(I+1)),R(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new Y,r=new Y,o=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new ct,Ls=new zs,Da=new Sn,xf=new Y,Ua=new Y,Na=new Y,Fa=new Y,nu=new Y,Oa=new Y,_f=new Y,Ba=new Y,Ht=class extends Xt{constructor(e=new St,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(nu.fromBufferAttribute(h,e),o?Oa.addScaledVector(nu,u):Oa.addScaledVector(nu.sub(t),u))}t.add(Oa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(Da.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Da,xf)===null||Ls.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(gf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(gf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=A,D=y;_<D;_+=3){let N=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);s=ka(this,p,e,n,l,u,h,N,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=ka(this,o,e,n,l,u,h,A,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],A=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=A,D=y;_<D;_+=3){let N=_,R=_+1,L=_+2;s=ka(this,p,e,n,l,u,h,N,R,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let A=m,y=m+1,_=m+2;s=ka(this,o,e,n,l,u,h,A,y,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Um(i,e,t,n,s,r,o,a){let c;if(e.side===gn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;Ba.copy(a),Ba.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ba);return l<t.near||l>t.far?null:{distance:l,point:Ba.clone(),object:i}}function ka(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ua),i.getVertexPosition(c,Na),i.getVertexPosition(l,Fa);let u=Um(i,e,t,n,Ua,Na,Fa,_f);if(u){let h=new Y;cs.getBarycoord(_f,Ua,Na,Fa,h),s&&(u.uv=cs.getInterpolatedAttribute(s,a,c,l,h,new Be)),r&&(u.uv1=cs.getInterpolatedAttribute(r,a,c,l,h,new Be)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,c,l,h,new Y),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new Y,materialIndex:0};cs.getNormal(Ua,Na,Fa,d.normal),u.face=d,u.barycoord=h}return u}var Dn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(h,2));function g(x,m,p,A,y,_,D,N,R,L,v){let S=_/R,T=D/L,z=_/2,I=D/2,P=N/2,U=R+1,F=L+1,w=0,M=0,W=new Y;for(let O=0;O<F;O++){let C=O*T-I;for(let k=0;k<U;k++){let X=k*S-z;W[x]=X*A,W[m]=C*y,W[p]=P,l.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=N>0?1:-1,u.push(W.x,W.y,W.z),h.push(k/R),h.push(1-O/L),w+=1}}for(let O=0;O<L;O++)for(let C=0;C<R;C++){let k=d+C+U*O,X=d+C+U*(O+1),J=d+(C+1)+U*(O+1),ae=d+(C+1)+U*O;c.push(k,X,ae),c.push(X,J,ae),M+=6}a.addGroup(f,M,v),f+=M,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Ld={clone:er,merge:En},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Eo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new Y,yf=new Be,vf=new Be,nn=class extends Eo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,yf,vf),t.subVectors(vf,yf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},wr=-90,Er=1,sl=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(wr,Er,e,t);s.layers=this.layers,this.add(s);let r=new nn(wr,Er,e,t);r.layers=this.layers,this.add(r);let o=new nn(wr,Er,e,t);o.layers=this.layers,this.add(o);let a=new nn(wr,Er,e,t);a.layers=this.layers,this.add(a);let c=new nn(wr,Er,e,t);c.layers=this.layers,this.add(c);let l=new nn(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ao=class extends Gt{constructor(e=[],t=$s,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:qi});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Wt),new sl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},gt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ro=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Co=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Io=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new Y,Or=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mf=new Y,bf=new At,Sf=new At,km=new Y,Tf=new ct,za=new Y,iu=new Sn,wf=new ct,su=new zs,Po=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=du,this.bindMatrix=new ct,this.bindMatrixInverse=new ct,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingBox.expandByPoint(za)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,za),this.boundingSphere.expandByPoint(za)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(s),e.ray.intersectsSphere(iu)!==!1&&(wf.copy(s).invert(),su.copy(e.ray).applyMatrix4(wf),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===du?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;bf.fromBufferAttribute(s.attributes.skinIndex,e),Sf.fromBufferAttribute(s.attributes.skinWeight,e),Mf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Sf.getComponent(r);if(o!==0){let a=bf.getComponent(r);Tf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(km.copy(Mf).applyMatrix4(Tf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Br=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=pn,u=pn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ef=new ct,zm=new ct,Lo=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ct)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ct;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zm;Ef.multiplyMatrices(a,t[r]),Ef.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fs(t,e,e,Cn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Br),this.bones.push(o),this.boneInverses.push(new ct().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},li=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new ct,Af=new ct,Va=[],Rf=new mn,Vm=new ct,uo=new Ht,ho=new Sn,ds=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Rf.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),ho.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),Af.multiplyMatrices(n,Ar),uo.matrixWorld=Af,uo.raycast(e,Va);for(let o=0,a=Va.length;o<a;o++){let c=Va[o];c.instanceId=r,c.object=this,t.push(c)}Va.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,Fl,wn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ru=new Y,Gm=new Y,Hm=new ft,yi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ru.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ru),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),s=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ds=new Sn,Wm=new Be(.5,.5),Ga=new Y,ps=class{constructor(e=new yi,t=new yi,n=new yi,s=new yi,r=new yi,o=new yi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],A=r[12],y=r[13],_=r[14],D=r[15];if(s[0].setComponents(l-o,f-u,p-g,D-A).normalize(),s[1].setComponents(l+o,f+u,p+g,D+A).normalize(),s[2].setComponents(l+a,f+h,p+x,D+y).normalize(),s[3].setComponents(l-a,f-h,p-x,D-y).normalize(),n)s[4].setComponents(c,d,m,_).normalize(),s[5].setComponents(l-c,f-d,p-m,D-_).normalize();else if(s[4].setComponents(l-c,f-d,p-m,D-_).normalize(),t===oi)s[5].setComponents(l+c,f+d,p+m,D+_).normalize();else if(t===Mo)s[5].setComponents(c,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Wm.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ga.x=s.normal.x>0?e.max.x:e.min.x,Ga.y=s.normal.y>0?e.max.y:e.min.y,Ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new Y,al=new Y,Cf=new ct,fo=new zs,Ha=new Sn,ou=new Y,If=new Y,Vs=class extends Xt{constructor(e=new St,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ol.fromBufferAttribute(t,s-1),al.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ol.distanceTo(al);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(s),Ha.radius+=r,e.ray.intersectsSphere(Ha)===!1)return;Cf.copy(s).invert(),fo.copy(e.ray).applyMatrix4(Cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),A=u.getX(x+1),y=Wa(this,e,fo,c,p,A,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Wa(this,e,fo,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Wa(this,e,fo,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Wa(this,e,fo,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ol.fromBufferAttribute(a,s),al.fromBufferAttribute(a,r),t.distanceSqToSegment(ol,al,ou,If)>n)return;ou.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ou);if(!(l<e.near||l>e.far))return{distance:l,point:If.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new Y,Lf=new Y,Gs=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pf.fromBufferAttribute(t,s),Lf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(Lf);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Do=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},kr=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new ct,_u=new zs,Xa=new Sn,qa=new Y,Uo=class extends Xt{constructor(e=new St,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Df.copy(s).invert(),_u.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);qa.fromBufferAttribute(h,m),Uf(qa,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)qa.fromBufferAttribute(h,g),Uf(qa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Uf(i,e,t,n,s,r,o){let a=_u.distanceSqToPoint(i);if(a<t){let c=new Y;_u.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Hs=class extends Gt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},No=class extends Gt{constructor(e,t,n=_s,s,r,o,a=pn,c=pn,l,u=Pr,h=1){if(u!==Pr&&u!==Xr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fo=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Oo=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new Y,u=new Be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;A(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function A(){let _=new Y,D=new Y,N=0,R=(t-e)/n;for(let L=0;L<=r;L++){let v=[],S=L/r,T=S*(t-e)+e;for(let z=0;z<=s;z++){let I=z/s,P=I*c+a,U=Math.sin(P),F=Math.cos(P);D.x=T*U,D.y=-S*n+m,D.z=T*F,h.push(D.x,D.y,D.z),_.set(U,R,F).normalize(),d.push(_.x,_.y,_.z),f.push(I,1-S),v.push(g++)}x.push(v)}for(let L=0;L<s;L++)for(let v=0;v<r;v++){let S=x[v][L],T=x[v+1][L],z=x[v+1][L+1],I=x[v][L+1];(e>0||v!==0)&&(u.push(S,T,I),N+=3),(t>0||v!==r-1)&&(u.push(T,z,I),N+=3)}l.addGroup(p,N,0),p+=N}function y(_){let D=g,N=new Be,R=new Y,L=0,v=_===!0?e:t,S=_===!0?1:-1;for(let z=1;z<=s;z++)h.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;let T=g;for(let z=0;z<=s;z++){let P=z/s*c+a,U=Math.cos(P),F=Math.sin(P);R.x=v*F,R.y=m*S,R.z=v*U,h.push(R.x,R.y,R.z),d.push(0,S,0),N.x=U*.5+.5,N.y=F*.5*S+.5,f.push(N.x,N.y),g++}for(let z=0;z<s;z++){let I=D+z,P=T+z;_===!0?u.push(P,P+1,I):u.push(P+1,P,I),L+=3}l.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ws=class i extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Be:new Y);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],o=[],a=new Y,c=new ct;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new Y)}r[0]=new Y,o[0]=new Y;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(mt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(mt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Ya=new Y,au=new qu,lu=new qu,cu=new qu,Si=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ya.subVectors(s[0],s[1]).add(s[0]),l=Ya);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ya),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),au.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,g,x,m),lu.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,g,x,m),cu.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),lu.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),cu.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(au.calc(c),lu.calc(c),cu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Xm(i,e){let t=1-i;return t*t*e}function qm(i,e){return 2*(1-i)*i*e}function Ym(i,e){return i*i*e}function _o(i,e,t,n){return Xm(i,e)+qm(i,t)+Ym(i,n)}function Zm(i,e){let t=1-i;return t*t*t*e}function Km(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function $m(i,e){return i*i*i*e}function yo(i,e,t,n,s){return Zm(i,e)+Km(i,t)+Jm(i,n)+$m(i,s)}var Bo=class extends Xn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Xn{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yo(e,s.x,r.x,o.x,a.x),yo(e,s.y,r.y,o.y,a.y),yo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ko=class extends Xn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Xn{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Xn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,s.x,r.x,o.x),_o(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Xn{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(_o(e,s.x,r.x,o.x),_o(e,s.y,r.y,o.y),_o(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Nf(a,c.x,l.x,u.x,h.x),Nf(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:Si,CubicBezierCurve:Bo,CubicBezierCurve3:cl,EllipseCurve:zr,LineCurve:ko,LineCurve3:ul,QuadraticBezierCurve:zo,QuadraticBezierCurve3:Vo,SplineCurve:Go}),fl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new hl[s.type]().fromJSON(s))}return this}},Xs=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ko(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new zo(this.currentPoint.clone(),new Be(e,t),new Be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Bo(this.currentPoint.clone(),new Be(e,t),new Be(n,s),new Be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Go(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new zr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ci=class extends Xs{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xs().fromJSON(s))}return this}};function jm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=i0(i,e,r,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<a&&(a=f),g<c&&(c=g),f>u&&(u=f),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ho(r,o,t,a,c,l,0),o}function Dd(i,e,t,n,s){let r;if(s===p0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ff(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ff(o/n|0,i[o],i[o+1],r);return r&&Vr(r,r.next)&&(Xo(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Vr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ho(i,e,t,n,s,r,o){if(!i)return;!o&&r&&l0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?e0(i,n,s,r):Qm(i)){e.push(c.i,i.i,l.i),Xo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=t0(qs(i),e),Ho(i,e,t,n,s,r,2)):o===2&&n0(i,e,t,n,s,r):Ho(qs(i),e,t,n,s,r,1);break}}}function Qm(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),d=Math.max(s,r,o),f=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&mo(s,a,r,c,o,l,g.x,g.y)&&Yt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function e0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,c,l),g=Math.min(u,h,d),x=Math.max(a,c,l),m=Math.max(u,h,d),p=yu(f,g,e,t,n),A=yu(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=A;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&mo(a,u,c,h,l,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&mo(a,u,c,h,l,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&mo(a,u,c,h,l,d,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=A;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&mo(a,u,c,h,l,d,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function t0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Vr(n,s)&&Nd(n,t,t.next,s)&&Wo(n,s)&&Wo(s,n)&&(e.push(n.i,t.i,s.i),Xo(t),Xo(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function n0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h0(o,a)){let c=Fd(o,a);o=qs(o,o.next),c=qs(c,c.next),Ho(o,e,t,n,s,r,0),Ho(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function i0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(u0(l))}s.sort(s0);for(let r=0;r<s.length;r++)t=r0(s[r],t);return t}function s0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function r0(i,e){let t=o0(i,e);if(!t)return e;let n=Fd(t,i);return qs(n,n.next),qs(t,t.next)}function o0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Vr(i,t))return t;do{if(Vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Ud(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Wo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&a0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function a0(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function l0(i,e,t,n){let s=i;do s.z===0&&(s.z=yu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c0(s)}function c0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function yu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ud(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function mo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Ud(i,e,t,n,s,r,o,a)}function h0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f0(i,e)&&(Wo(i,e)&&Wo(e,i)&&d0(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||Vr(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Vr(i,e){return i.x===e.x&&i.y===e.y}function Nd(i,e,t,n){let s=Ka(Yt(i,e,t)),r=Ka(Yt(i,e,n)),o=Ka(Yt(t,n,i)),a=Ka(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||o===0&&Za(t,i,n)||a===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ka(i){return i>0?1:i<0?-1:0}function f0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Nd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Wo(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function d0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Fd(i,e){let t=vu(i.i,i.x,i.y),n=vu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ff(i,e,t,n){let s=vu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Mu=class{static triangulate(e,t,n=2){return jm(e,t,n)}},vi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Of(e),Bf(n,e);let o=e.length;t.forEach(Of);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Bf(n,t[c]);let a=Mu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Of(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qo=class i extends St{constructor(e=new ci([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:m0,y,_=!1,D,N,R,L;p&&(y=p.getSpacedPoints(u),_=!0,d=!1,D=p.computeFrenetFrames(u,!1),N=new Y,R=new Y,L=new Y),d||(m=0,f=0,g=0,x=0);let v=a.extractPoints(l),S=v.shape,T=v.holes;if(!vi.isClockWise(S)){S=S.reverse();for(let we=0,ge=T.length;we<ge;we++){let ye=T[we];vi.isClockWise(ye)&&(T[we]=ye.reverse())}}function I(we){let ye=10000000000000001e-36,_e=we[0];for(let ke=1;ke<=we.length;ke++){let Le=ke%we.length,oe=we[Le],Ee=oe.x-_e.x,fe=oe.y-_e.y,V=Ee*Ee+fe*fe,b=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(_e.x),Math.abs(_e.y)),H=ye*b*b;if(V<=H){we.splice(Le,1),ke--;continue}_e=oe}}I(S),T.forEach(I);let P=T.length,U=S;for(let we=0;we<P;we++){let ge=T[we];S=S.concat(ge)}function F(we,ge,ye){return ge||console.error("THREE.ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(ge,ye)}let w=S.length;function M(we,ge,ye){let _e,ke,Le,oe=we.x-ge.x,Ee=we.y-ge.y,fe=ye.x-we.x,V=ye.y-we.y,b=oe*oe+Ee*Ee,H=oe*V-Ee*fe;if(Math.abs(H)>Number.EPSILON){let q=Math.sqrt(b),te=Math.sqrt(fe*fe+V*V),re=ge.x-Ee/q,Ce=ge.y+oe/q,Re=ye.x-V/te,Oe=ye.y+fe/te,Ae=((Re-re)*V-(Oe-Ce)*fe)/(oe*V-Ee*fe);_e=re+oe*Ae-we.x,ke=Ce+Ee*Ae-we.y;let be=_e*_e+ke*ke;if(be<=2)return new Be(_e,ke);Le=Math.sqrt(be/2)}else{let q=!1;oe>Number.EPSILON?fe>Number.EPSILON&&(q=!0):oe<-Number.EPSILON?fe<-Number.EPSILON&&(q=!0):Math.sign(Ee)===Math.sign(V)&&(q=!0),q?(_e=-Ee,ke=oe,Le=Math.sqrt(b)):(_e=oe,ke=Ee,Le=Math.sqrt(b/2))}return new Be(_e/Le,ke/Le)}let W=[];for(let we=0,ge=U.length,ye=ge-1,_e=we+1;we<ge;we++,ye++,_e++)ye===ge&&(ye=0),_e===ge&&(_e=0),W[we]=M(U[we],U[ye],U[_e]);let O=[],C,k=W.concat();for(let we=0,ge=P;we<ge;we++){let ye=T[we];C=[];for(let _e=0,ke=ye.length,Le=ke-1,oe=_e+1;_e<ke;_e++,Le++,oe++)Le===ke&&(Le=0),oe===ke&&(oe=0),C[_e]=M(ye[_e],ye[Le],ye[oe]);O.push(C),k=k.concat(C)}let X;if(m===0)X=vi.triangulateShape(U,T);else{let we=[],ge=[];for(let ye=0;ye<m;ye++){let _e=ye/m,ke=f*Math.cos(_e*Math.PI/2),Le=g*Math.sin(_e*Math.PI/2)+x;for(let oe=0,Ee=U.length;oe<Ee;oe++){let fe=F(U[oe],W[oe],Le);Ue(fe.x,fe.y,-ke),_e===0&&we.push(fe)}for(let oe=0,Ee=P;oe<Ee;oe++){let fe=T[oe];C=O[oe];let V=[];for(let b=0,H=fe.length;b<H;b++){let q=F(fe[b],C[b],Le);Ue(q.x,q.y,-ke),_e===0&&V.push(q)}_e===0&&ge.push(V)}}X=vi.triangulateShape(we,ge)}let J=X.length,ae=g+x;for(let we=0;we<w;we++){let ge=d?F(S[we],k[we],ae):S[we];_?(R.copy(D.normals[0]).multiplyScalar(ge.x),N.copy(D.binormals[0]).multiplyScalar(ge.y),L.copy(y[0]).add(R).add(N),Ue(L.x,L.y,L.z)):Ue(ge.x,ge.y,0)}for(let we=1;we<=u;we++)for(let ge=0;ge<w;ge++){let ye=d?F(S[ge],k[ge],ae):S[ge];_?(R.copy(D.normals[we]).multiplyScalar(ye.x),N.copy(D.binormals[we]).multiplyScalar(ye.y),L.copy(y[we]).add(R).add(N),Ue(L.x,L.y,L.z)):Ue(ye.x,ye.y,h/u*we)}for(let we=m-1;we>=0;we--){let ge=we/m,ye=f*Math.cos(ge*Math.PI/2),_e=g*Math.sin(ge*Math.PI/2)+x;for(let ke=0,Le=U.length;ke<Le;ke++){let oe=F(U[ke],W[ke],_e);Ue(oe.x,oe.y,h+ye)}for(let ke=0,Le=T.length;ke<Le;ke++){let oe=T[ke];C=O[ke];for(let Ee=0,fe=oe.length;Ee<fe;Ee++){let V=F(oe[Ee],C[Ee],_e);_?Ue(V.x,V.y+y[u-1].y,y[u-1].x+ye):Ue(V.x,V.y,h+ye)}}}Q(),ue();function Q(){let we=s.length/3;if(d){let ge=0,ye=w*ge;for(let _e=0;_e<J;_e++){let ke=X[_e];xe(ke[2]+ye,ke[1]+ye,ke[0]+ye)}ge=u+m*2,ye=w*ge;for(let _e=0;_e<J;_e++){let ke=X[_e];xe(ke[0]+ye,ke[1]+ye,ke[2]+ye)}}else{for(let ge=0;ge<J;ge++){let ye=X[ge];xe(ye[2],ye[1],ye[0])}for(let ge=0;ge<J;ge++){let ye=X[ge];xe(ye[0]+w*u,ye[1]+w*u,ye[2]+w*u)}}n.addGroup(we,s.length/3-we,0)}function ue(){let we=s.length/3,ge=0;Me(U,ge),ge+=U.length;for(let ye=0,_e=T.length;ye<_e;ye++){let ke=T[ye];Me(ke,ge),ge+=ke.length}n.addGroup(we,s.length/3-we,1)}function Me(we,ge){let ye=we.length;for(;--ye>=0;){let _e=ye,ke=ye-1;ke<0&&(ke=we.length-1);for(let Le=0,oe=u+m*2;Le<oe;Le++){let Ee=w*Le,fe=w*(Le+1),V=ge+_e+Ee,b=ge+ke+Ee,H=ge+ke+fe,q=ge+_e+fe;$e(V,b,H,q)}}}function Ue(we,ge,ye){c.push(we),c.push(ge),c.push(ye)}function xe(we,ge,ye){ot(we),ot(ge),ot(ye);let _e=s.length/3,ke=A.generateTopUV(n,s,_e-3,_e-2,_e-1);K(ke[0]),K(ke[1]),K(ke[2])}function $e(we,ge,ye,_e){ot(we),ot(ge),ot(_e),ot(ge),ot(ye),ot(_e);let ke=s.length/3,Le=A.generateSideWallUV(n,s,ke-6,ke-3,ke-2,ke-1);K(Le[0]),K(Le[1]),K(Le[3]),K(Le[1]),K(Le[2]),K(Le[3])}function ot(we){s.push(c[we*3+0]),s.push(c[we*3+1]),s.push(c[we*3+2])}function K(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return g0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hl[s.type]().fromJSON(s)),new i(n,e.options)}},m0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Be(r,o),new Be(a,c),new Be(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Be(o,1-c),new Be(l,1-h),new Be(d,1-g),new Be(x,1-p)]:[new Be(a,1-c),new Be(u,1-h),new Be(f,1-g),new Be(m,1-p)]}};function g0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dt=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let A=p*d-o;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-A,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<a;A++){let y=A+l*p,_=A+l*(p+1),D=A+1+l*(p+1),N=A+1+l*p;f.push(y,_,N),f.push(_,D,N)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Yo=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=e,d=(t-e)/s,f=new Y,g=new Be;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let A=p+m,y=A,_=A+n+1,D=A+n+2,N=A+1;a.push(y,_,N),a.push(_,D,N)}}this.setIndex(a),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gs=class i extends St{constructor(e=new ci([new Be(0,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;vi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let A=g[m];vi.isClockWise(A)===!0&&(g[m]=A.reverse())}let x=vi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let A=g[m];f=f.concat(A)}for(let m=0,p=f.length;m<p;m++){let A=f[m];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let m=0,p=x.length;m<p;m++){let A=x[m],y=A[0]+h,_=A[1]+h,D=A[2]+h;n.push(y,_,D),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return x0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function x0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ui=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new Y,d=new Y,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let A=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&c===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){let N=D/t;h.x=-e*Math.cos(s+N*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(s+N*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(N+_,1-y),A.push(l++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<t;A++){let y=u[p][A+1],_=u[p][A],D=u[p+1][A],N=u[p+1][A+1];(p!==0||o>0)&&f.push(y,_,N),(p!==n-1||c<Math.PI)&&f.push(_,D,N)}this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new Y,h=new Y,d=new Y;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,A=(s+1)*f+g;o.push(x,m,A),o.push(m,p,A)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zi=class i extends St{constructor(e=new Vo(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Y,c=new Y,l=new Be,u=new Y,h=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function x(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),A(),p()}function m(y){u=e.getPointAt(y/t,u);let _=o.normals[y],D=o.binormals[y];for(let N=0;N<=s;N++){let R=N/s*Math.PI*2,L=Math.sin(R),v=-Math.cos(R);c.x=v*_.x+L*D.x,c.y=v*_.y+L*D.y,c.z=v*_.z+L*D.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){let D=(s+1)*(y-1)+(_-1),N=(s+1)*y+(_-1),R=(s+1)*y+_,L=(s+1)*(y-1)+_;g.push(D,N,L),g.push(N,R,L)}}function A(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var hi=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vi=class extends Tn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hn=class extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ta,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dl=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pl=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function y0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function kf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Od(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ml=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pu,endingEnd:pu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mu:r=e,a=2*t-n;break;case gu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mu:o=e,c=2*n-t;break;case gu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,A=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let D=0;D!==a;++D)r[D]=p*o[u+D]+A*o[l+D]+y*o[c+D]+_*o[h+D];return r}},gl=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},xl=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ml(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Os:t=this.InterpolantFactoryMethodDiscrete;break;case Bs:t=this.InterpolantFactoryMethodLinear;break;case $a:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Os;case this.InterpolantFactoryMethodLinear:return Bs;case this.InterpolantFactoryMethodSmooth:return $a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&_0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$a,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Bs;var Hi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Os;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="color";var Ti=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ti.prototype.ValueTypeName="number";var _l=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Ln.slerpFlat(r,0,o,l-a,o,l,c);return r}},wi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};wi.prototype.ValueTypeName="quaternion";wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Os;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ei.prototype.ValueTypeName="vector";var Ko=class{constructor(e="",t=-1,n=[],s=_d){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(M0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=y0(c);c=kf(c,1,u),l=kf(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Ti(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];Od(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let A=0;A!==d[g].morphTargets.length;++A){let y=d[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Ti(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ei,f+".position",d,"pos",s),n(wi,f+".quaternion",d,"rot",s),n(Ei,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function v0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ei;case"color":return Zo;case"quaternion":return wi;case"bool":case"boolean":return Hi;case"string":return Wi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function M0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=v0(i.type);if(i.times===void 0){let t=[],n=[];Od(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Mi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xs=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Bd=new xs,fi=class{constructor(e){this.manager=e!==void 0?e:Bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fi={},bu=class extends Error{constructor(e,t){super(e),this.response=t}},Ys=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Fi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){A();function A(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let D=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let N=0,R=u.length;N<R;N++){let L=u[N];L.onProgress&&L.onProgress(D)}p.enqueue(_),A()}},y=>{p.error(y)})}}});return new Response(m)}else throw new bu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Mi.add(`file:${e}`,l);let u=Fi[e];delete Fi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Fi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Fi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rr=new WeakMap,yl=class extends fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Rr.get(o);h===void 0&&(h=[],Rr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Lr("img");function c(){u(),t&&t(this);let h=Rr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Rr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Mi.remove(`image:${e}`);let d=Rr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Rr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Jo=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new fs,a=new Ys(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(c){let l;try{l=r.parse(c)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:Yn,o.wrapT=l.wrapT!==void 0?l.wrapT:Yn,o.magFilter=l.magFilter!==void 0?l.magFilter:Wt,o.minFilter=l.minFilter!==void 0?l.minFilter:Wt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=$n),l.mipmapCount===1&&(o.minFilter=Wt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,s),o}},Jn=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,o=new yl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Zs=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ks=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uu=new ct,zf=new Y,Vf=new Y,$o=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vf),t.updateMatrixWorld(),uu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Su=class extends $o{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},jo=class extends Zs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Su}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gf=new ct,po=new Y,hu=new Y,Tu=class extends $o{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),po.setFromMatrixPosition(e.matrixWorld),n.position.copy(po),hu.copy(n.position),hu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hu),n.updateMatrixWorld(),s.makeTranslation(-po.x,-po.y,-po.z),Gf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,n.coordinateSystem,n.reversedDepth)}},Qo=class extends Zs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Js=class extends Eo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wu=class extends $o{constructor(){super(new Js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},di=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new wu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var fu=new WeakMap,ea=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(fu.has(o)===!0)s&&s(fu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),fu.set(c,l),Mi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vl=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yu="\\[\\]\\.:\\/",b0=new RegExp("["+Yu+"]","g"),Zu="[^"+Yu+"]",S0="[^"+Yu.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Zu),w0=/(WCOD+)?/.source.replace("WCOD",S0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zu),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zu),R0=new RegExp("^"+T0+w0+E0+A0+"$"),C0=["material","materials","bones","map"],Eu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Eu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);function Ku(i,e,t,n){let s=I0(n);switch(t){case Ou:return i*e;case Fl:return i*e/s.components*s.byteLength;case Ol:return i*e/s.components*s.byteLength;case ku:return i*e*2/s.components*s.byteLength;case Bl:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case kl:return i*e*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:case Hl:return Math.max(i,16)*Math.max(e,8)/4;case zl:case Gl:return Math.max(i,8)*Math.max(e,8)/2;case Wl:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ac:case lc:case cc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case pi:case Du:return{byteLength:1,components:1};case Hr:case Uu:case mi:return{byteLength:2,components:1};case Ul:case Nl:return{byteLength:2,components:4};case _s:case Dl:case wn:return{byteLength:4,components:1};case Nu:case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function lp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,N0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,H0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Lg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,_x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,s_=`#define TOON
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
}`,r_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:z0,batching_pars_vertex:V0,batching_vertex:G0,begin_vertex:H0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:wg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Tg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:zg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Kg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:ux,dithering_pars_fragment:hx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:vx,skinnormal_vertex:Mx,specularmap_fragment:bx,specularmap_pars_fragment:Sx,tonemapping_fragment:Tx,tonemapping_pars_fragment:wx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:kx,distanceRGBA_vert:zx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Kx,meshmatcap_vert:Jx,meshmatcap_frag:$x,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:o_,points_frag:a_,shadow_vert:l_,shadow_frag:c_,sprite_vert:u_,sprite_frag:h_},We={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ri={basic:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ge(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:En([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:En([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ge(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:En([We.points,We.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:En([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:En([We.common,We.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:En([We.sprite,We.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distanceRGBA:{uniforms:En([We.common,We.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distanceRGBA_vert,fragmentShader:xt.distanceRGBA_frag},shadow:{uniforms:En([We.lights,We.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ri.physical={uniforms:En([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var pc={r:0,b:0,g:0},tr=new Hn,f_=new ct;function d_(i,e,t,n,s,r,o){let a=new Ge(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,D=g(y);D===null?p(a,c):D&&D.isColor&&(p(D,1),_=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let D=g(_);D&&(D.isCubeTexture||D.mapping===na)?(u===void 0&&(u=new Ht(new Dn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:er(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(N,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),tr.copy(_.backgroundRotation),tr.x*=-1,tr.y*=-1,tr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(tr)),u.material.toneMapped=bt.getTransfer(D.colorSpace)!==Ut,(h!==D||d!==D.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=D,d=D.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new Ht(new dt(2,2),new Wn({name:"BackgroundMaterial",uniforms:er(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=bt.getTransfer(D.colorSpace)!==Ut,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(h!==D||d!==D.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=D,d=D.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(pc,Xu(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,_,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:A}}function p_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,T,z,I,P){let U=!1,F=h(I,z,T);r!==F&&(r=F,l(r.object)),U=f(S,I,z,P),U&&g(S,I,z,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(S,T,z,I),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,T,z){let I=z.wireframe===!0,P=n[S.id];P===void 0&&(P={},n[S.id]=P);let U=P[T.id];U===void 0&&(U={},P[T.id]=U);let F=U[I];return F===void 0&&(F=d(c()),U[I]=F),F}function d(S){let T=[],z=[],I=[];for(let P=0;P<t;P++)T[P]=0,z[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:z,attributeDivisors:I,object:S,attributes:{},index:null}}function f(S,T,z,I){let P=r.attributes,U=T.attributes,F=0,w=z.getAttributes();for(let M in w)if(w[M].location>=0){let O=P[M],C=U[M];if(C===void 0&&(M==="instanceMatrix"&&S.instanceMatrix&&(C=S.instanceMatrix),M==="instanceColor"&&S.instanceColor&&(C=S.instanceColor)),O===void 0||O.attribute!==C||C&&O.data!==C.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function g(S,T,z,I){let P={},U=T.attributes,F=0,w=z.getAttributes();for(let M in w)if(w[M].location>=0){let O=U[M];O===void 0&&(M==="instanceMatrix"&&S.instanceMatrix&&(O=S.instanceMatrix),M==="instanceColor"&&S.instanceColor&&(O=S.instanceColor));let C={};C.attribute=O,O&&O.data&&(C.data=O.data),P[M]=C,F++}r.attributes=P,r.attributesNum=F,r.index=I}function x(){let S=r.newAttributes;for(let T=0,z=S.length;T<z;T++)S[T]=0}function m(S){p(S,0)}function p(S,T){let z=r.newAttributes,I=r.enabledAttributes,P=r.attributeDivisors;z[S]=1,I[S]===0&&(i.enableVertexAttribArray(S),I[S]=1),P[S]!==T&&(i.vertexAttribDivisor(S,T),P[S]=T)}function A(){let S=r.newAttributes,T=r.enabledAttributes;for(let z=0,I=T.length;z<I;z++)T[z]!==S[z]&&(i.disableVertexAttribArray(z),T[z]=0)}function y(S,T,z,I,P,U,F){F===!0?i.vertexAttribIPointer(S,T,z,P,U):i.vertexAttribPointer(S,T,z,I,P,U)}function _(S,T,z,I){x();let P=I.attributes,U=z.getAttributes(),F=T.defaultAttributeValues;for(let w in U){let M=U[w];if(M.location>=0){let W=P[w];if(W===void 0&&(w==="instanceMatrix"&&S.instanceMatrix&&(W=S.instanceMatrix),w==="instanceColor"&&S.instanceColor&&(W=S.instanceColor)),W!==void 0){let O=W.normalized,C=W.itemSize,k=e.get(W);if(k===void 0)continue;let X=k.buffer,J=k.type,ae=k.bytesPerElement,Q=J===i.INT||J===i.UNSIGNED_INT||W.gpuType===Dl;if(W.isInterleavedBufferAttribute){let ue=W.data,Me=ue.stride,Ue=W.offset;if(ue.isInstancedInterleavedBuffer){for(let xe=0;xe<M.locationSize;xe++)p(M.location+xe,ue.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let xe=0;xe<M.locationSize;xe++)m(M.location+xe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let xe=0;xe<M.locationSize;xe++)y(M.location+xe,C/M.locationSize,J,O,Me*ae,(Ue+C/M.locationSize*xe)*ae,Q)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<M.locationSize;ue++)p(M.location+ue,W.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<M.locationSize;ue++)m(M.location+ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ue=0;ue<M.locationSize;ue++)y(M.location+ue,C/M.locationSize,J,O,C*ae,C/M.locationSize*ue*ae,Q)}}else if(F!==void 0){let O=F[w];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(M.location,O);break;case 3:i.vertexAttrib3fv(M.location,O);break;case 4:i.vertexAttrib4fv(M.location,O);break;default:i.vertexAttrib1fv(M.location,O)}}}}A()}function D(){L();for(let S in n){let T=n[S];for(let z in T){let I=T[z];for(let P in I)u(I[P].object),delete I[P];delete T[z]}delete n[S]}}function N(S){if(n[S.id]===void 0)return;let T=n[S.id];for(let z in T){let I=T[z];for(let P in I)u(I[P].object),delete I[P];delete T[z]}delete n[S.id]}function R(S){for(let T in n){let z=n[T];if(z[S.id]===void 0)continue;let I=z[S.id];for(let P in I)u(I[P].object),delete I[P];delete z[S.id]}}function L(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:v,dispose:D,releaseStatesOfGeometry:N,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:A}}function m_(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function g_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==pi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==wn&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:A,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:D,maxSamples:N}}function x_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yi,a=new ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let A=r?0:n,y=A*4,_=p.clippingState||null;c.value=_,_=u(g,d,y,f);for(let D=0;D!==y;++D)_[D]=t[D];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,A=d.matrixWorldInverse;a.getNormalMatrix(A),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(A,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function __(i){let e=new WeakMap;function t(o,a){return a===Il?o.mapping=$s:a===Pl&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Il||a===Pl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new rl(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Kr=4,kd=[.125,.215,.35,.446,.526,.582],sr=20,Ju=new Js,zd=new Ge,$u=null,ju=0,Qu=0,eh=!1,ir=(1+Math.sqrt(5))/2,Zr=1/ir,Vd=[new Y(-ir,Zr,0),new Y(ir,Zr,0),new Y(-Zr,0,ir),new Y(Zr,0,ir),new Y(0,ir,-Zr),new Y(0,ir,Zr),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)],y_=new Y,$r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=y_}=r;$u=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,ju,Qu),this._renderer.xr.enabled=eh,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$s||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:mi,format:Cn,colorSpace:jt,depthBuffer:!1},s=Gd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(r)),this._blurMaterial=M_(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,n,s,r){let c=new nn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(zd),h.toneMapping=Yi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new kt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new Ht(new Dn,x),p=!1,A=e.background;A?A.isColor&&(x.color.copy(A),e.background=null,p=!0):(x.color.copy(zd),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let D=this._cubeSize;mc(s,_*D,y>2?D:0,D,D),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=A}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===$s||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;mc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ju)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Vd[(s-r-1)%Vd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*sr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):sr;m>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${sr}`);let p=[],A=0;for(let R=0;R<sr;++R){let L=R/x,v=Math.exp(-L*L/2);p.push(v),R===0?A+=v:R<m&&(A+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/A;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let _=this._sizeLods[s],D=3*_*(s>y-Kr?s-y+Kr:0),N=4*(this._cubeSize-_);mc(t,D,N,3*_,2*_),c.setRenderTarget(t),c.render(h,Ju)}};function v_(i){let e=[],t=[],n=[],s=i,r=i-Kr+1+kd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Kr?c=kd[o-i+Kr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,A=new Float32Array(x*g*f),y=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let N=0;N<f;N++){let R=N%3*2/3-1,L=N>2?0:-1,v=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];A.set(v,x*g*N),y.set(d,m*g*N);let S=[N,N,N,N,N,N];_.set(S,p*g*N)}let D=new St;D.setAttribute("position",new Vt(A,x)),D.setAttribute("uv",new Vt(y,m)),D.setAttribute("faceIndex",new Vt(_,p)),e.push(D),s>Kr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gd(i,e,t){let n=new bi(i,e,t);return n.texture.mapping=na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M_(i,e,t){let n=new Float32Array(sr),s=new Y(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Hd(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uh(),fragmentShader:`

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
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Wd(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function uh(){return`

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
	`}function b_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Il||c===Pl,u=c===$s||c===js;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $r(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new $r(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let A=f.array;x=f.version;for(let y=0,_=A.length;y<_;y+=3){let D=A[y+0],N=A[y+1],R=A[y+2];d.push(D,N,N,R,R,D)}}else if(g!==void 0){let A=g.array;x=g.version;for(let y=0,_=A.length/3-1;y<_;y+=3){let D=y+0,N=y+1,R=y+2;d.push(D,N,N,R,R,D)}}else return;let m=new(Wu(d)?wo:To)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function w_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let A=0;A<g;A++)p+=f[A]*x[A];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function E_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let v=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let N=new Float32Array(_*D*4*h),R=new bo(N,_,D,h);R.type=wn,R.needsUpdate=!0;let L=y*4;for(let S=0;S<h;S++){let T=m[S],z=p[S],I=A[S],P=_*D*4*S;for(let U=0;U<T.count;U++){let F=U*L;f===!0&&(s.fromBufferAttribute(T,U),N[P+F+0]=s.x,N[P+F+1]=s.y,N[P+F+2]=s.z,N[P+F+3]=0),g===!0&&(s.fromBufferAttribute(z,U),N[P+F+4]=s.x,N[P+F+5]=s.y,N[P+F+6]=s.z,N[P+F+7]=0),x===!0&&(s.fromBufferAttribute(I,U),N[P+F+8]=s.x,N[P+F+9]=s.y,N[P+F+10]=s.z,N[P+F+11]=I.itemSize===4?s.w:1)}}d={count:h,texture:R,size:new Be(_,D)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R_(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var cp=new Gt,Xd=new No(1,1),up=new bo,hp=new il,fp=new Ao,qd=[],Yd=[],Zd=new Float32Array(16),Kd=new Float32Array(9),Jd=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=Yd[e];t===void 0&&(t=new Int32Array(e),Yd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),on(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),on(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),on(t,n)}}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xd.compareFunction=Vu,r=Xd):r=cp,t.setTexture2D(e||r,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||fp,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||up,s)}function Z_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return V_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function K_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function o1(i,e){i.uniform1uiv(this.addr,e)}function a1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||cp,r[o])}function h1(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||hp,r[o])}function f1(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||fp,r[o])}function d1(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||up,r[o])}function p1(i){switch(i){case 5126:return K_;case 35664:return J_;case 35665:return $_;case 35666:return j_;case 35674:return Q_;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}var nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function $d(i,e){i.seq.push(e),i.map[e.id]=e}function m1(i,e,t){let n=i.name,s=n.length;for(th.lastIndex=0;;){let r=th.exec(n),o=th.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){$d(t,l===void 0?new nh(a,i,e):new ih(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new sh(a),$d(t,h)),t=h}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);m1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function jd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g1=37297,x1=0;function _1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Qd=new ft;function y1(i){bt._getMatrix(Qd,bt.workingColorSpace,i);let e=`mat3( ${Qd.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case vo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ep(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_1(i.getShaderSource(e),a)}else return r}function v1(i,e){let t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M1(i,e){let t;switch(e){case hd:t="Linear";break;case fd:t="Reinhard";break;case dd:t="Cineon";break;case Cl:t="ACESFilmic";break;case md:t="AgX";break;case gd:t="Neutral";break;case pd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gc=new Y;function b1(){bt.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function T1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ca(i){return i!==""}function tp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function np(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(i){return i.replace(E1,R1)}var A1=new Map;function R1(i,e){let t=xt[e];if(t===void 0){let n=A1.get(e);if(n!==void 0)t=xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(C1,I1)}function I1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function P1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ml?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(e="SHADOWMAP_TYPE_VSM"),e}function L1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $s:case js:e="ENVMAP_TYPE_CUBE";break;case na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===js&&(e="ENVMAP_MODE_REFRACTION"),e}function U1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ta:e="ENVMAP_BLENDING_MULTIPLY";break;case cd:e="ENVMAP_BLENDING_MIX";break;case ud:e="ENVMAP_BLENDING_ADD";break}return e}function N1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=P1(t),l=L1(t),u=D1(t),h=U1(t),d=N1(t),f=S1(t),g=T1(r),x=s.createProgram(),m,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(m=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[sp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yi?"#define TONE_MAPPING":"",t.toneMapping!==Yi?xt.tonemapping_pars_fragment:"",t.toneMapping!==Yi?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=rh(o),o=tp(o,t),o=np(o,t),a=rh(a),a=tp(a,t),a=np(a,t),o=ip(o),a=ip(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=A+m+o,_=A+p+a,D=jd(s,s.VERTEX_SHADER,y),N=jd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,D),s.attachShader(x,N),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(T){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(D)||"",P=s.getShaderInfoLog(N)||"",U=z.trim(),F=I.trim(),w=P.trim(),M=!0,W=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(M=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,N);else{let O=ep(s,D,"vertex"),C=ep(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+O+`
`+C)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||w==="")&&(W=!1);W&&(T.diagnostics={runnable:M,programLog:U,vertexShader:{log:F,prefix:m},fragmentShader:{log:w,prefix:p}})}s.deleteShader(D),s.deleteShader(N),L=new Jr(s,x),v=w1(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,g1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=N,this}var O1=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ah(e),t.set(e,n)),n}},ah=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function B1(i,e,t,n,s,r,o){let a=new So,c=new oh,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,S,T,z,I){let P=z.fog,U=I.geometry,F=v.isMeshStandardMaterial?z.environment:null,w=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),M=w&&w.mapping===na?w.image.height:null,W=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));let O=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,C=O!==void 0?O.length:0,k=0;U.morphAttributes.position!==void 0&&(k=1),U.morphAttributes.normal!==void 0&&(k=2),U.morphAttributes.color!==void 0&&(k=3);let X,J,ae,Q;if(W){let ut=Ri[W];X=ut.vertexShader,J=ut.fragmentShader}else X=v.vertexShader,J=v.fragmentShader,c.update(v),ae=c.getVertexShaderID(v),Q=c.getFragmentShaderID(v);let ue=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),Ue=I.isInstancedMesh===!0,xe=I.isBatchedMesh===!0,$e=!!v.map,ot=!!v.matcap,K=!!w,we=!!v.aoMap,ge=!!v.lightMap,ye=!!v.bumpMap,_e=!!v.normalMap,ke=!!v.displacementMap,Le=!!v.emissiveMap,oe=!!v.metalnessMap,Ee=!!v.roughnessMap,fe=v.anisotropy>0,V=v.clearcoat>0,b=v.dispersion>0,H=v.iridescence>0,q=v.sheen>0,te=v.transmission>0,re=fe&&!!v.anisotropyMap,Ce=V&&!!v.clearcoatMap,Re=V&&!!v.clearcoatNormalMap,Oe=V&&!!v.clearcoatRoughnessMap,Ae=H&&!!v.iridescenceMap,be=H&&!!v.iridescenceThicknessMap,Ie=q&&!!v.sheenColorMap,Xe=q&&!!v.sheenRoughnessMap,qe=!!v.specularMap,Se=!!v.specularColorMap,tt=!!v.specularIntensityMap,ne=te&&!!v.transmissionMap,Ne=te&&!!v.thicknessMap,ze=!!v.gradientMap,Fe=!!v.alphaMap,Pe=v.alphaTest>0,ve=!!v.alphaHash,Ze=!!v.extensions,rt=Yi;v.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(rt=i.toneMapping);let It={shaderID:W,shaderType:v.type,shaderName:v.name,vertexShader:X,fragmentShader:J,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:Q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:xe,batchingColor:xe&&I._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&I.instanceColor!==null,instancingMorph:Ue&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:jt,alphaToCoverage:!!v.alphaToCoverage,map:$e,matcap:ot,envMap:K,envMapMode:K&&w.mapping,envMapCubeUVHeight:M,aoMap:we,lightMap:ge,bumpMap:ye,normalMap:_e,displacementMap:d&&ke,emissiveMap:Le,normalMapObjectSpace:_e&&v.normalMapType===Md,normalMapTangentSpace:_e&&v.normalMapType===la,metalnessMap:oe,roughnessMap:Ee,anisotropy:fe,anisotropyMap:re,clearcoat:V,clearcoatMap:Ce,clearcoatNormalMap:Re,clearcoatRoughnessMap:Oe,dispersion:b,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:be,sheen:q,sheenColorMap:Ie,sheenRoughnessMap:Xe,specularMap:qe,specularColorMap:Se,specularIntensityMap:tt,transmission:te,transmissionMap:ne,thicknessMap:Ne,gradientMap:ze,opaque:v.transparent===!1&&v.blending===Ns&&v.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Pe,alphaHash:ve,combine:v.combine,mapUv:$e&&x(v.map.channel),aoMapUv:we&&x(v.aoMap.channel),lightMapUv:ge&&x(v.lightMap.channel),bumpMapUv:ye&&x(v.bumpMap.channel),normalMapUv:_e&&x(v.normalMap.channel),displacementMapUv:ke&&x(v.displacementMap.channel),emissiveMapUv:Le&&x(v.emissiveMap.channel),metalnessMapUv:oe&&x(v.metalnessMap.channel),roughnessMapUv:Ee&&x(v.roughnessMap.channel),anisotropyMapUv:re&&x(v.anisotropyMap.channel),clearcoatMapUv:Ce&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:Re&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(v.sheenRoughnessMap.channel),specularMapUv:qe&&x(v.specularMap.channel),specularColorMapUv:Se&&x(v.specularColorMap.channel),specularIntensityMapUv:tt&&x(v.specularIntensityMap.channel),transmissionMapUv:ne&&x(v.transmissionMap.channel),thicknessMapUv:Ne&&x(v.thicknessMap.channel),alphaMapUv:Fe&&x(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(_e||fe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&($e||Fe),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Me,skinning:I.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:C,morphTextureStride:k,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:$e&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===Ut,decodeVideoTextureEmissive:Le&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===Ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===wt,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ze&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&v.extensions.multiDraw===!0||xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)S.push(T),S.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(A(S,v),y(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function A(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function y(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let S=g[v.type],T;if(S){let z=Ri[S];T=Ld.clone(z.uniforms)}else T=v.uniforms;return T}function D(v,S){let T;for(let z=0,I=u.length;z<I;z++){let P=u[z];if(P.cacheKey===S){T=P,++T.usedTimes;break}}return T===void 0&&(T=new F1(i,S,v,r),u.push(T)),T}function N(v){if(--v.usedTimes===0){let S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),v.destroy()}}function R(v){c.remove(v)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:D,releaseProgram:N,releaseShaderCache:R,programs:u,dispose:L}}function k1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function rp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function op(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||z1),n.length>1&&n.sort(d||rp),s.length>1&&s.sort(d||rp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function V1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new op,i.set(n,[o])):s>=r.length?(o=new op,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Y,color:new Ge};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function H1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W1=0;function X1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q1(i){let e=new G1,t=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new Y);let s=new Y,r=new ct,o=new ct;function a(l){let u=0,h=0,d=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,A=0,y=0,_=0,D=0,N=0,R=0;l.sort(X1);for(let v=0,S=l.length;v<S;v++){let T=l[v],z=T.color,I=T.intensity,P=T.distance,U=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=z.r*I,h+=z.g*I,d+=z.b*I;else if(T.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(T.sh.coefficients[F],I);R++}else if(T.isDirectionalLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let w=T.shadow,M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,n.directionalShadow[f]=M,n.directionalShadowMap[f]=U,n.directionalShadowMatrix[f]=T.shadow.matrix,A++}n.directional[f]=F,f++}else if(T.isSpotLight){let F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(z).multiplyScalar(I),F.distance=P,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,n.spot[x]=F;let w=T.shadow;if(T.map&&(n.spotLightMap[D]=T.map,D++,w.updateMatrices(T),T.castShadow&&N++),n.spotLightMatrix[x]=w.matrix,T.castShadow){let M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,n.spotShadow[x]=M,n.spotShadowMap[x]=U,_++}x++}else if(T.isRectAreaLight){let F=e.get(T);F.color.copy(z).multiplyScalar(I),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=F,m++}else if(T.isPointLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let w=T.shadow,M=t.get(T);M.shadowIntensity=w.intensity,M.shadowBias=w.bias,M.shadowNormalBias=w.normalBias,M.shadowRadius=w.radius,M.shadowMapSize=w.mapSize,M.shadowCameraNear=w.camera.near,M.shadowCameraFar=w.camera.far,n.pointShadow[g]=M,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=T.shadow.matrix,y++}n.point[g]=F,g++}else if(T.isHemisphereLight){let F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(I),F.groundColor.copy(T.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==A||L.numPointShadows!==y||L.numSpotShadows!==_||L.numSpotMaps!==D||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+D-N,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=A,L.numPointShadows=y,L.numSpotShadows=_,L.numSpotMaps=D,L.numLightProbes=R,n.version=W1++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,A=l.length;p<A;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function ap(i){let e=new q1(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Y1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new ap(i),e.set(s,[a])):r>=o.length?(a=new ap(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function J1(i,e,t){let n=new ps,s=new Be,r=new Be,o=new At,a=new dl({depthPacking:vd}),c=new pl,l={},u=t.maxTextureSize,h={[ai]:gn,[gn]:ai,[wt]:wt},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Z1,fragmentShader:K1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new St;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ht(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(N,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||N.length===0)return;let v=i.getRenderTarget(),S=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),z=i.state;z.setBlending(qi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let I=p!==Ai&&this.type===Ai,P=p===Ai&&this.type!==Ai;for(let U=0,F=N.length;U<F;U++){let w=N[U],M=w.shadow;if(M===void 0){console.warn("THREE.WebGLShadowMap:",w,"has no shadow.");continue}if(M.autoUpdate===!1&&M.needsUpdate===!1)continue;s.copy(M.mapSize);let W=M.getFrameExtents();if(s.multiply(W),r.copy(M.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,M.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,M.mapSize.y=r.y)),M.map===null||I===!0||P===!0){let C=this.type!==Ai?{minFilter:pn,magFilter:pn}:{};M.map!==null&&M.map.dispose(),M.map=new bi(s.x,s.y,C),M.map.texture.name=w.name+".shadowMap",M.camera.updateProjectionMatrix()}i.setRenderTarget(M.map),i.clear();let O=M.getViewportCount();for(let C=0;C<O;C++){let k=M.getViewport(C);o.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),z.viewport(o),M.updateMatrices(w,C),n=M.getFrustum(),_(R,L,M.camera,w,this.type)}M.isPointLightShadow!==!0&&this.type===Ai&&A(M,L),M.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,S,T)};function A(N,R){let L=e.update(x);d.defines.VSM_SAMPLES!==N.blurSamples&&(d.defines.VSM_SAMPLES=N.blurSamples,f.defines.VSM_SAMPLES=N.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new bi(s.x,s.y)),d.uniforms.shadow_pass.value=N.map.texture,d.uniforms.resolution.value=N.mapSize,d.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=N.mapPass.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(R,null,L,f,x,null)}function y(N,R,L,v){let S=null,T=L.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(T!==void 0)S=T;else if(S=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=S.uuid,I=R.uuid,P=l[z];P===void 0&&(P={},l[z]=P);let U=P[I];U===void 0&&(U=S.clone(),P[I]=U,R.addEventListener("dispose",D)),S=U}if(S.visible=R.visible,S.wireframe=R.wireframe,v===Ai?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,L.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let z=i.properties.get(S);z.light=L}return S}function _(N,R,L,v,S){if(N.visible===!1)return;if(N.layers.test(R.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&S===Ai)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,N.matrixWorld);let I=e.update(N),P=N.material;if(Array.isArray(P)){let U=I.groups;for(let F=0,w=U.length;F<w;F++){let M=U[F],W=P[M.materialIndex];if(W&&W.visible){let O=y(N,W,v,S);N.onBeforeShadow(i,N,R,L,I,O,M),i.renderBufferDirect(L,null,I,O,N,M),N.onAfterShadow(i,N,R,L,I,O,M)}}}else if(P.visible){let U=y(N,P,v,S);N.onBeforeShadow(i,N,R,L,I,U,null),i.renderBufferDirect(L,null,I,U,N,null),N.onAfterShadow(i,N,R,L,I,U,null)}}let z=N.children;for(let I=0,P=z.length;I<P;I++)_(z[I],R,L,v,S)}function D(N){N.target.removeEventListener("dispose",D);for(let L in l){let v=l[L],S=N.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var $1={[bl]:Sl,[Tl]:Al,[wl]:Rl,[Fs]:El,[Sl]:bl,[Al]:Tl,[Rl]:wl,[El]:Fs};function j1(i,e){function t(){let ne=!1,Ne=new At,ze=null,Fe=new At(0,0,0,0);return{setMask:function(Pe){ze!==Pe&&!ne&&(i.colorMask(Pe,Pe,Pe,Pe),ze=Pe)},setLocked:function(Pe){ne=Pe},setClear:function(Pe,ve,Ze,rt,It){It===!0&&(Pe*=rt,ve*=rt,Ze*=rt),Ne.set(Pe,ve,Ze,rt),Fe.equals(Ne)===!1&&(i.clearColor(Pe,ve,Ze,rt),Fe.copy(Ne))},reset:function(){ne=!1,ze=null,Fe.set(-1,0,0,0)}}}function n(){let ne=!1,Ne=!1,ze=null,Fe=null,Pe=null;return{setReversed:function(ve){if(Ne!==ve){let Ze=e.get("EXT_clip_control");ve?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ne=ve;let rt=Pe;Pe=null,this.setClear(rt)}},getReversed:function(){return Ne},setTest:function(ve){ve?ue(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(ve){ze!==ve&&!ne&&(i.depthMask(ve),ze=ve)},setFunc:function(ve){if(Ne&&(ve=$1[ve]),Fe!==ve){switch(ve){case bl:i.depthFunc(i.NEVER);break;case Sl:i.depthFunc(i.ALWAYS);break;case Tl:i.depthFunc(i.LESS);break;case Fs:i.depthFunc(i.LEQUAL);break;case wl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Al:i.depthFunc(i.GREATER);break;case Rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=ve}},setLocked:function(ve){ne=ve},setClear:function(ve){Pe!==ve&&(Ne&&(ve=1-ve),i.clearDepth(ve),Pe=ve)},reset:function(){ne=!1,ze=null,Fe=null,Pe=null,Ne=!1}}}function s(){let ne=!1,Ne=null,ze=null,Fe=null,Pe=null,ve=null,Ze=null,rt=null,It=null;return{setTest:function(ut){ne||(ut?ue(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ut){Ne!==ut&&!ne&&(i.stencilMask(ut),Ne=ut)},setFunc:function(ut,Zt,dn){(ze!==ut||Fe!==Zt||Pe!==dn)&&(i.stencilFunc(ut,Zt,dn),ze=ut,Fe=Zt,Pe=dn)},setOp:function(ut,Zt,dn){(ve!==ut||Ze!==Zt||rt!==dn)&&(i.stencilOp(ut,Zt,dn),ve=ut,Ze=Zt,rt=dn)},setLocked:function(ut){ne=ut},setClear:function(ut){It!==ut&&(i.clearStencil(ut),It=ut)},reset:function(){ne=!1,Ne=null,ze=null,Fe=null,Pe=null,ve=null,Ze=null,rt=null,It=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,y=null,_=null,D=null,N=null,R=new Ge(0,0,0),L=0,v=!1,S=null,T=null,z=null,I=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,w=0,M=i.getParameter(i.VERSION);M.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(M)[1]),F=w>=1):M.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),F=w>=2);let W=null,O={},C=i.getParameter(i.SCISSOR_BOX),k=i.getParameter(i.VIEWPORT),X=new At().fromArray(C),J=new At().fromArray(k);function ae(ne,Ne,ze,Fe){let Pe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(ne,ve),i.texParameteri(ne,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ne,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ze;Ze++)ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Ne+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return ve}let Q={};Q[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Fs),ye(!1),_e(Au),ue(i.CULL_FACE),we(qi);function ue(ne){u[ne]!==!0&&(i.enable(ne),u[ne]=!0)}function Me(ne){u[ne]!==!1&&(i.disable(ne),u[ne]=!1)}function Ue(ne,Ne){return h[ne]!==Ne?(i.bindFramebuffer(ne,Ne),h[ne]=Ne,ne===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ne),ne===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function xe(ne,Ne){let ze=f,Fe=!1;if(ne){ze=d.get(Ne),ze===void 0&&(ze=[],d.set(Ne,ze));let Pe=ne.textures;if(ze.length!==Pe.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ze=Pe.length;ve<Ze;ve++)ze[ve]=i.COLOR_ATTACHMENT0+ve;ze.length=Pe.length,Fe=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(ze)}function $e(ne){return g!==ne?(i.useProgram(ne),g=ne,!0):!1}let ot={[us]:i.FUNC_ADD,[qf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};ot[Zf]=i.MIN,ot[Kf]=i.MAX;let K={[Jf]:i.ZERO,[$f]:i.ONE,[jf]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[sd]:i.SRC_ALPHA_SATURATE,[nd]:i.DST_COLOR,[ed]:i.DST_ALPHA,[Qf]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[id]:i.ONE_MINUS_DST_COLOR,[td]:i.ONE_MINUS_DST_ALPHA,[rd]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[ld]:i.ONE_MINUS_CONSTANT_ALPHA};function we(ne,Ne,ze,Fe,Pe,ve,Ze,rt,It,ut){if(ne===qi){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),ne!==Xf){if(ne!==m||ut!==v){if((p!==us||_!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,_=us),ut)switch(ne){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}else switch(ne){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ne);break}A=null,y=null,D=null,N=null,R.set(0,0,0),L=0,m=ne,v=ut}return}Pe=Pe||Ne,ve=ve||ze,Ze=Ze||Fe,(Ne!==p||Pe!==_)&&(i.blendEquationSeparate(ot[Ne],ot[Pe]),p=Ne,_=Pe),(ze!==A||Fe!==y||ve!==D||Ze!==N)&&(i.blendFuncSeparate(K[ze],K[Fe],K[ve],K[Ze]),A=ze,y=Fe,D=ve,N=Ze),(rt.equals(R)===!1||It!==L)&&(i.blendColor(rt.r,rt.g,rt.b,It),R.copy(rt),L=It),m=ne,v=!1}function ge(ne,Ne){ne.side===wt?Me(i.CULL_FACE):ue(i.CULL_FACE);let ze=ne.side===gn;Ne&&(ze=!ze),ye(ze),ne.blending===Ns&&ne.transparent===!1?we(qi):we(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),o.setFunc(ne.depthFunc),o.setTest(ne.depthTest),o.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let Fe=ne.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(ne.stencilWriteMask),a.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),a.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),Le(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ye(ne){S!==ne&&(ne?i.frontFace(i.CW):i.frontFace(i.CCW),S=ne)}function _e(ne){ne!==Hf?(ue(i.CULL_FACE),ne!==T&&(ne===Au?i.cullFace(i.BACK):ne===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),T=ne}function ke(ne){ne!==z&&(F&&i.lineWidth(ne),z=ne)}function Le(ne,Ne,ze){ne?(ue(i.POLYGON_OFFSET_FILL),(I!==Ne||P!==ze)&&(i.polygonOffset(Ne,ze),I=Ne,P=ze)):Me(i.POLYGON_OFFSET_FILL)}function oe(ne){ne?ue(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Ee(ne){ne===void 0&&(ne=i.TEXTURE0+U-1),W!==ne&&(i.activeTexture(ne),W=ne)}function fe(ne,Ne,ze){ze===void 0&&(W===null?ze=i.TEXTURE0+U-1:ze=W);let Fe=O[ze];Fe===void 0&&(Fe={type:void 0,texture:void 0},O[ze]=Fe),(Fe.type!==ne||Fe.texture!==Ne)&&(W!==ze&&(i.activeTexture(ze),W=ze),i.bindTexture(ne,Ne||Q[ne]),Fe.type=ne,Fe.texture=Ne)}function V(){let ne=O[W];ne!==void 0&&ne.type!==void 0&&(i.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function q(){try{i.texSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function te(){try{i.texSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function re(){try{i.compressedTexSubImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Re(){try{i.texStorage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Oe(){try{i.texStorage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ae(){try{i.texImage2D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function be(){try{i.texImage3D(...arguments)}catch(ne){console.error("THREE.WebGLState:",ne)}}function Ie(ne){X.equals(ne)===!1&&(i.scissor(ne.x,ne.y,ne.z,ne.w),X.copy(ne))}function Xe(ne){J.equals(ne)===!1&&(i.viewport(ne.x,ne.y,ne.z,ne.w),J.copy(ne))}function qe(ne,Ne){let ze=l.get(Ne);ze===void 0&&(ze=new WeakMap,l.set(Ne,ze));let Fe=ze.get(ne);Fe===void 0&&(Fe=i.getUniformBlockIndex(Ne,ne.name),ze.set(ne,Fe))}function Se(ne,Ne){let Fe=l.get(Ne).get(ne);c.get(Ne)!==Fe&&(i.uniformBlockBinding(Ne,Fe,ne.__bindingPointIndex),c.set(Ne,Fe))}function tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},W=null,O={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,A=null,y=null,_=null,D=null,N=null,R=new Ge(0,0,0),L=0,v=!1,S=null,T=null,z=null,I=null,P=null,X.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Me,bindFramebuffer:Ue,drawBuffers:xe,useProgram:$e,setBlending:we,setMaterial:ge,setFlipSided:ye,setCullFace:_e,setLineWidth:ke,setPolygonOffset:Le,setScissorTest:oe,activeTexture:Ee,bindTexture:fe,unbindTexture:V,compressedTexImage2D:b,compressedTexImage3D:H,texImage2D:Ae,texImage3D:be,updateUBOMapping:qe,uniformBlockBinding:Se,texStorage2D:Re,texStorage3D:Oe,texSubImage2D:q,texSubImage3D:te,compressedTexSubImage2D:re,compressedTexSubImage3D:Ce,scissor:Ie,viewport:Xe,reset:tt}}function Q1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(V,b){return f?new OffscreenCanvas(V,b):Lr("canvas")}function x(V,b,H){let q=1,te=fe(V);if((te.width>H||te.height>H)&&(q=H/Math.max(te.width,te.height)),q<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let re=Math.floor(q*te.width),Ce=Math.floor(q*te.height);h===void 0&&(h=g(re,Ce));let Re=b?g(re,Ce):h;return Re.width=re,Re.height=Ce,Re.getContext("2d").drawImage(V,0,0,re,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+re+"x"+Ce+")."),Re}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),V;return V}function m(V){return V.generateMipmaps}function p(V){i.generateMipmap(V)}function A(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(V,b,H,q,te=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let re=b;if(b===i.RED&&(H===i.FLOAT&&(re=i.R32F),H===i.HALF_FLOAT&&(re=i.R16F),H===i.UNSIGNED_BYTE&&(re=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.R8UI),H===i.UNSIGNED_SHORT&&(re=i.R16UI),H===i.UNSIGNED_INT&&(re=i.R32UI),H===i.BYTE&&(re=i.R8I),H===i.SHORT&&(re=i.R16I),H===i.INT&&(re=i.R32I)),b===i.RG&&(H===i.FLOAT&&(re=i.RG32F),H===i.HALF_FLOAT&&(re=i.RG16F),H===i.UNSIGNED_BYTE&&(re=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RG8UI),H===i.UNSIGNED_SHORT&&(re=i.RG16UI),H===i.UNSIGNED_INT&&(re=i.RG32UI),H===i.BYTE&&(re=i.RG8I),H===i.SHORT&&(re=i.RG16I),H===i.INT&&(re=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGB8UI),H===i.UNSIGNED_SHORT&&(re=i.RGB16UI),H===i.UNSIGNED_INT&&(re=i.RGB32UI),H===i.BYTE&&(re=i.RGB8I),H===i.SHORT&&(re=i.RGB16I),H===i.INT&&(re=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),H===i.UNSIGNED_INT&&(re=i.RGBA32UI),H===i.BYTE&&(re=i.RGBA8I),H===i.SHORT&&(re=i.RGBA16I),H===i.INT&&(re=i.RGBA32I)),b===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),b===i.RGBA){let Ce=te?vo:bt.getTransfer(q);H===i.FLOAT&&(re=i.RGBA32F),H===i.HALF_FLOAT&&(re=i.RGBA16F),H===i.UNSIGNED_BYTE&&(re=Ce===Ut?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function _(V,b){let H;return V?b===null||b===_s||b===Wr?H=i.DEPTH24_STENCIL8:b===wn?H=i.DEPTH32F_STENCIL8:b===Hr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_s||b===Wr?H=i.DEPTH_COMPONENT24:b===wn?H=i.DEPTH_COMPONENT32F:b===Hr&&(H=i.DEPTH_COMPONENT16),H}function D(V,b){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==pn&&V.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?b.mipmaps.length:1}function N(V){let b=V.target;b.removeEventListener("dispose",N),L(b),b.isVideoTexture&&u.delete(b)}function R(V){let b=V.target;b.removeEventListener("dispose",R),S(b)}function L(V){let b=n.get(V);if(b.__webglInit===void 0)return;let H=V.source,q=d.get(H);if(q){let te=q[b.__cacheKey];te.usedTimes--,te.usedTimes===0&&v(V),Object.keys(q).length===0&&d.delete(H)}n.remove(V)}function v(V){let b=n.get(V);i.deleteTexture(b.__webglTexture);let H=V.source,q=d.get(H);delete q[b.__cacheKey],o.memory.textures--}function S(V){let b=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let te=0;te<b.__webglFramebuffer[q].length;te++)i.deleteFramebuffer(b.__webglFramebuffer[q][te]);else i.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)i.deleteFramebuffer(b.__webglFramebuffer[q]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let H=V.textures;for(let q=0,te=H.length;q<te;q++){let re=n.get(H[q]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(V)}let T=0;function z(){T=0}function I(){let V=T;return V>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+s.maxTextures),T+=1,V}function P(V){let b=[];return b.push(V.wrapS),b.push(V.wrapT),b.push(V.wrapR||0),b.push(V.magFilter),b.push(V.minFilter),b.push(V.anisotropy),b.push(V.internalFormat),b.push(V.format),b.push(V.type),b.push(V.generateMipmaps),b.push(V.premultiplyAlpha),b.push(V.flipY),b.push(V.unpackAlignment),b.push(V.colorSpace),b.join()}function U(V,b){let H=n.get(V);if(V.isVideoTexture&&oe(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&H.__version!==V.version){let q=V.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,V,b);return}}else V.isExternalTexture&&(H.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function F(V,b){let H=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&H.__version!==V.version){Q(H,V,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function w(V,b){let H=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&H.__version!==V.version){Q(H,V,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function M(V,b){let H=n.get(V);if(V.version>0&&H.__version!==V.version){ue(H,V,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}let W={[$t]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Ir]:i.MIRRORED_REPEAT},O={[pn]:i.NEAREST,[Ll]:i.NEAREST_MIPMAP_NEAREST,[Qs]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Gr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},C={[bd]:i.NEVER,[Rd]:i.ALWAYS,[Sd]:i.LESS,[Vu]:i.LEQUAL,[Td]:i.EQUAL,[Ad]:i.GEQUAL,[wd]:i.GREATER,[Ed]:i.NOTEQUAL};function k(V,b){if(b.type===wn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Wt||b.magFilter===Gr||b.magFilter===Qs||b.magFilter===$n||b.minFilter===Wt||b.minFilter===Gr||b.minFilter===Qs||b.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,W[b.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,W[b.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,W[b.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,O[b.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,O[b.minFilter]),b.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,C[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==Qs&&b.minFilter!==$n||b.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function X(V,b){let H=!1;V.__webglInit===void 0&&(V.__webglInit=!0,b.addEventListener("dispose",N));let q=b.source,te=d.get(q);te===void 0&&(te={},d.set(q,te));let re=P(b);if(re!==V.__cacheKey){te[re]===void 0&&(te[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),te[re].usedTimes++;let Ce=te[V.__cacheKey];Ce!==void 0&&(te[V.__cacheKey].usedTimes--,Ce.usedTimes===0&&v(b)),V.__cacheKey=re,V.__webglTexture=te[re].texture}return H}function J(V,b,H){return Math.floor(Math.floor(V/H)/b)}function ae(V,b,H,q){let re=V.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,H,q,b.data);else{re.sort((be,Ie)=>be.start-Ie.start);let Ce=0;for(let be=1;be<re.length;be++){let Ie=re[Ce],Xe=re[be],qe=Ie.start+Ie.count,Se=J(Xe.start,b.width,4),tt=J(Ie.start,b.width,4);Xe.start<=qe+1&&Se===tt&&J(Xe.start+Xe.count-1,b.width,4)===Se?Ie.count=Math.max(Ie.count,Xe.start+Xe.count-Ie.start):(++Ce,re[Ce]=Xe)}re.length=Ce+1;let Re=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let be=0,Ie=re.length;be<Ie;be++){let Xe=re[be],qe=Math.floor(Xe.start/4),Se=Math.ceil(Xe.count/4),tt=qe%b.width,ne=Math.floor(qe/b.width),Ne=Se,ze=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(i.TEXTURE_2D,0,tt,ne,Ne,ze,H,q,b.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Q(V,b,H){let q=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=i.TEXTURE_3D);let te=X(V,b),re=b.source;t.bindTexture(q,V.__webglTexture,i.TEXTURE0+H);let Ce=n.get(re);if(re.version!==Ce.__version||te===!0){t.activeTexture(i.TEXTURE0+H);let Re=bt.getPrimaries(bt.workingColorSpace),Oe=b.colorSpace===Zi?null:bt.getPrimaries(b.colorSpace),Ae=b.colorSpace===Zi||Re===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let be=x(b.image,!1,s.maxTextureSize);be=Ee(b,be);let Ie=r.convert(b.format,b.colorSpace),Xe=r.convert(b.type),qe=y(b.internalFormat,Ie,Xe,b.colorSpace,b.isVideoTexture);k(q,b);let Se,tt=b.mipmaps,ne=b.isVideoTexture!==!0,Ne=Ce.__version===void 0||te===!0,ze=re.dataReady,Fe=D(b,be);if(b.isDepthTexture)qe=_(b.format===Xr,b.type),Ne&&(ne?t.texStorage2D(i.TEXTURE_2D,1,qe,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,qe,be.width,be.height,0,Ie,Xe,null));else if(b.isDataTexture)if(tt.length>0){ne&&Ne&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,tt[0].width,tt[0].height);for(let Pe=0,ve=tt.length;Pe<ve;Pe++)Se=tt[Pe],ne?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Se.width,Se.height,Ie,Xe,Se.data):t.texImage2D(i.TEXTURE_2D,Pe,qe,Se.width,Se.height,0,Ie,Xe,Se.data);b.generateMipmaps=!1}else ne?(Ne&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,be.width,be.height),ze&&ae(b,be,Ie,Xe)):t.texImage2D(i.TEXTURE_2D,0,qe,be.width,be.height,0,Ie,Xe,be.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ne&&Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,qe,tt[0].width,tt[0].height,be.depth);for(let Pe=0,ve=tt.length;Pe<ve;Pe++)if(Se=tt[Pe],b.format!==Cn)if(Ie!==null)if(ne){if(ze)if(b.layerUpdates.size>0){let Ze=Ku(Se.width,Se.height,b.format,b.type);for(let rt of b.layerUpdates){let It=Se.data.subarray(rt*Ze/Se.data.BYTES_PER_ELEMENT,(rt+1)*Ze/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,rt,Se.width,Se.height,1,Ie,It)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,Se.width,Se.height,be.depth,Ie,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,qe,Se.width,Se.height,be.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,Se.width,Se.height,be.depth,Ie,Xe,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,qe,Se.width,Se.height,be.depth,0,Ie,Xe,Se.data)}else{ne&&Ne&&t.texStorage2D(i.TEXTURE_2D,Fe,qe,tt[0].width,tt[0].height);for(let Pe=0,ve=tt.length;Pe<ve;Pe++)Se=tt[Pe],b.format!==Cn?Ie!==null?ne?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,Se.width,Se.height,Ie,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,qe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Se.width,Se.height,Ie,Xe,Se.data):t.texImage2D(i.TEXTURE_2D,Pe,qe,Se.width,Se.height,0,Ie,Xe,Se.data)}else if(b.isDataArrayTexture)if(ne){if(Ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Fe,qe,be.width,be.height,be.depth),ze)if(b.layerUpdates.size>0){let Pe=Ku(be.width,be.height,b.format,b.type);for(let ve of b.layerUpdates){let Ze=be.data.subarray(ve*Pe/be.data.BYTES_PER_ELEMENT,(ve+1)*Pe/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,be.width,be.height,1,Ie,Xe,Ze)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ie,Xe,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,be.width,be.height,be.depth,0,Ie,Xe,be.data);else if(b.isData3DTexture)ne?(Ne&&t.texStorage3D(i.TEXTURE_3D,Fe,qe,be.width,be.height,be.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ie,Xe,be.data)):t.texImage3D(i.TEXTURE_3D,0,qe,be.width,be.height,be.depth,0,Ie,Xe,be.data);else if(b.isFramebufferTexture){if(Ne)if(ne)t.texStorage2D(i.TEXTURE_2D,Fe,qe,be.width,be.height);else{let Pe=be.width,ve=be.height;for(let Ze=0;Ze<Fe;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,qe,Pe,ve,0,Ie,Xe,null),Pe>>=1,ve>>=1}}else if(tt.length>0){if(ne&&Ne){let Pe=fe(tt[0]);t.texStorage2D(i.TEXTURE_2D,Fe,qe,Pe.width,Pe.height)}for(let Pe=0,ve=tt.length;Pe<ve;Pe++)Se=tt[Pe],ne?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Ie,Xe,Se):t.texImage2D(i.TEXTURE_2D,Pe,qe,Ie,Xe,Se);b.generateMipmaps=!1}else if(ne){if(Ne){let Pe=fe(be);t.texStorage2D(i.TEXTURE_2D,Fe,qe,Pe.width,Pe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Xe,be)}else t.texImage2D(i.TEXTURE_2D,0,qe,Ie,Xe,be);m(b)&&p(q),Ce.__version=re.version,b.onUpdate&&b.onUpdate(b)}V.__version=b.version}function ue(V,b,H){if(b.image.length!==6)return;let q=X(V,b),te=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+H);let re=n.get(te);if(te.version!==re.__version||q===!0){t.activeTexture(i.TEXTURE0+H);let Ce=bt.getPrimaries(bt.workingColorSpace),Re=b.colorSpace===Zi?null:bt.getPrimaries(b.colorSpace),Oe=b.colorSpace===Zi||Ce===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ae=b.isCompressedTexture||b.image[0].isCompressedTexture,be=b.image[0]&&b.image[0].isDataTexture,Ie=[];for(let ve=0;ve<6;ve++)!Ae&&!be?Ie[ve]=x(b.image[ve],!0,s.maxCubemapSize):Ie[ve]=be?b.image[ve].image:b.image[ve],Ie[ve]=Ee(b,Ie[ve]);let Xe=Ie[0],qe=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),tt=y(b.internalFormat,qe,Se,b.colorSpace),ne=b.isVideoTexture!==!0,Ne=re.__version===void 0||q===!0,ze=te.dataReady,Fe=D(b,Xe);k(i.TEXTURE_CUBE_MAP,b);let Pe;if(Ae){ne&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,tt,Xe.width,Xe.height);for(let ve=0;ve<6;ve++){Pe=Ie[ve].mipmaps;for(let Ze=0;Ze<Pe.length;Ze++){let rt=Pe[Ze];b.format!==Cn?qe!==null?ne?ze&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,rt.width,rt.height,qe,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,tt,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,rt.width,rt.height,qe,Se,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,tt,rt.width,rt.height,0,qe,Se,rt.data)}}}else{if(Pe=b.mipmaps,ne&&Ne){Pe.length>0&&Fe++;let ve=fe(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,tt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(be){ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ie[ve].width,Ie[ve].height,qe,Se,Ie[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,tt,Ie[ve].width,Ie[ve].height,0,qe,Se,Ie[ve].data);for(let Ze=0;Ze<Pe.length;Ze++){let It=Pe[Ze].image[ve].image;ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,It.width,It.height,qe,Se,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,tt,It.width,It.height,0,qe,Se,It.data)}}else{ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,qe,Se,Ie[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,tt,qe,Se,Ie[ve]);for(let Ze=0;Ze<Pe.length;Ze++){let rt=Pe[Ze];ne?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,qe,Se,rt.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,tt,qe,Se,rt.image[ve])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),re.__version=te.version,b.onUpdate&&b.onUpdate(b)}V.__version=b.version}function Me(V,b,H,q,te,re){let Ce=r.convert(H.format,H.colorSpace),Re=r.convert(H.type),Oe=y(H.internalFormat,Ce,Re,H.colorSpace),Ae=n.get(b),be=n.get(H);if(be.__renderTarget=b,!Ae.__hasExternalTextures){let Ie=Math.max(1,b.width>>re),Xe=Math.max(1,b.height>>re);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,re,Oe,Ie,Xe,b.depth,0,Ce,Re,null):t.texImage2D(te,re,Oe,Ie,Xe,0,Ce,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,te,be.__webglTexture,0,ke(b)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,te,be.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(V,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,V),b.depthBuffer){let q=b.depthTexture,te=q&&q.isDepthTexture?q.type:null,re=_(b.stencilBuffer,te),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=ke(b);Le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,re,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,V)}else{let q=b.textures;for(let te=0;te<q.length;te++){let re=q[te],Ce=r.convert(re.format,re.colorSpace),Re=r.convert(re.type),Oe=y(re.internalFormat,Ce,Re,re.colorSpace),Ae=ke(b);H&&Le(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Oe,b.width,b.height):Le(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Oe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(V,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(b.depthTexture);q.__renderTarget=b,(!q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),U(b.depthTexture,0);let te=q.__webglTexture,re=ke(b);if(b.depthTexture.format===Pr)Le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(b.depthTexture.format===Xr)Le(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function $e(V){let b=n.get(V),H=V.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==V.depthTexture){let q=V.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let te=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),b.__depthDisposeCallback=te}b.__boundDepthTexture=q}if(V.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let q=V.texture.mipmaps;q&&q.length>0?xe(b.__webglFramebuffer[0],V):xe(b.__webglFramebuffer,V)}else if(H){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=i.createRenderbuffer(),Ue(b.__webglDepthbuffer[q],V,!1);else{let te=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,re)}}else{let q=V.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ue(b.__webglDepthbuffer,V,!1);else{let te=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,re)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(V,b,H){let q=n.get(V);b!==void 0&&Me(q.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&$e(V)}function K(V){let b=V.texture,H=n.get(V),q=n.get(b);V.addEventListener("dispose",R);let te=V.textures,re=V.isWebGLCubeRenderTarget===!0,Ce=te.length>1;if(Ce||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=b.version,o.memory.textures++),re){H.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Re]=[];for(let Oe=0;Oe<b.mipmaps.length;Oe++)H.__webglFramebuffer[Re][Oe]=i.createFramebuffer()}else H.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Re=0;Re<b.mipmaps.length;Re++)H.__webglFramebuffer[Re]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Re=0,Oe=te.length;Re<Oe;Re++){let Ae=n.get(te[Re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Le(V)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Re=0;Re<te.length;Re++){let Oe=te[Re];H.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Re]);let Ae=r.convert(Oe.format,Oe.colorSpace),be=r.convert(Oe.type),Ie=y(Oe.internalFormat,Ae,be,Oe.colorSpace,V.isXRRenderTarget===!0),Xe=ke(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ie,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,H.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Ue(H.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),k(i.TEXTURE_CUBE_MAP,b);for(let Re=0;Re<6;Re++)if(b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)Me(H.__webglFramebuffer[Re][Oe],V,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Oe);else Me(H.__webglFramebuffer[Re],V,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);m(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Re=0,Oe=te.length;Re<Oe;Re++){let Ae=te[Re],be=n.get(Ae),Ie=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Ie=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,be.__webglTexture),k(Ie,Ae),Me(H.__webglFramebuffer,V,Ae,i.COLOR_ATTACHMENT0+Re,Ie,0),m(Ae)&&p(Ie)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Re=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,q.__webglTexture),k(Re,b),b.mipmaps&&b.mipmaps.length>0)for(let Oe=0;Oe<b.mipmaps.length;Oe++)Me(H.__webglFramebuffer[Oe],V,b,i.COLOR_ATTACHMENT0,Re,Oe);else Me(H.__webglFramebuffer,V,b,i.COLOR_ATTACHMENT0,Re,0);m(b)&&p(Re),t.unbindTexture()}V.depthBuffer&&$e(V)}function we(V){let b=V.textures;for(let H=0,q=b.length;H<q;H++){let te=b[H];if(m(te)){let re=A(V),Ce=n.get(te).__webglTexture;t.bindTexture(re,Ce),p(re),t.unbindTexture()}}}let ge=[],ye=[];function _e(V){if(V.samples>0){if(Le(V)===!1){let b=V.textures,H=V.width,q=V.height,te=i.COLOR_BUFFER_BIT,re=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(V),Re=b.length>1;if(Re)for(let Ae=0;Ae<b.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Oe=V.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<b.length;Ae++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let be=n.get(b[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,be,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,te,i.NEAREST),c===!0&&(ge.length=0,ye.length=0,ge.push(i.COLOR_ATTACHMENT0+Ae),V.depthBuffer&&V.resolveDepthBuffer===!1&&(ge.push(re),ye.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ye)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Ae=0;Ae<b.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let be=n.get(b[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&c){let b=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ke(V){return Math.min(s.maxSamples,V.samples)}function Le(V){let b=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function oe(V){let b=o.render.frame;u.get(V)!==b&&(u.set(V,b),V.update())}function Ee(V,b){let H=V.colorSpace,q=V.format,te=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||H!==jt&&H!==Zi&&(bt.getTransfer(H)===Ut?(q!==Cn||te!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function fe(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(l.width=V.naturalWidth||V.width,l.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(l.width=V.displayWidth,l.height=V.displayHeight):(l.width=V.width,l.height=V.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=z,this.setTexture2D=U,this.setTexture2DArray=F,this.setTexture3D=w,this.setTextureCube=M,this.rebindTextures=ot,this.setupRenderTarget=K,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Le}function ey(i,e){function t(n,s=Zi){let r,o=bt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Du)return i.BYTE;if(n===Uu)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Cn)return i.RGBA;if(n===Pr)return i.DEPTH_COMPONENT;if(n===Xr)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===ku)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===Vl||n===Gl||n===Hl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===Xl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ic)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===lc||n===cc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===hc||n===fc||n===dc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new dt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new lh,p={},A=t.getContextAttributes(),y=null,_=null,D=[],N=[],R=new Be,L=null,v=new nn;v.viewport=new At;let S=new nn;S.viewport=new At;let T=[v,S],z=new vl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ue=D[Q];return ue===void 0&&(ue=new Nr,D[Q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(Q){let ue=D[Q];return ue===void 0&&(ue=new Nr,D[Q]=ue),ue.getGripSpace()},this.getHand=function(Q){let ue=D[Q];return ue===void 0&&(ue=new Nr,D[Q]=ue),ue.getHandSpace()};function U(Q){let ue=N.indexOf(Q.inputSource);if(ue===-1)return;let Me=D[ue];Me!==void 0&&(Me.update(Q.inputSource,Q.frame,l||o),Me.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",w);for(let Q=0;Q<D.length;Q++){let ue=N[Q];ue!==null&&(N[Q]=null,D[Q].disconnect(ue))}I=null,P=null,m.reset();for(let Q in p)delete p[Q];e.setRenderTarget(y),f=null,d=null,h=null,s=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",F),s.addEventListener("inputsourceschange",w),A.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Ue=null,xe=null;A.depth&&(xe=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=A.stencil?Xr:Pr,Ue=A.stencil?Wr:_s);let $e={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer($e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new bi(d.textureWidth,d.textureHeight,{format:Cn,type:pi,depthTexture:new No(d.textureWidth,d.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new bi(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function w(Q){for(let ue=0;ue<Q.removed.length;ue++){let Me=Q.removed[ue],Ue=N.indexOf(Me);Ue>=0&&(N[Ue]=null,D[Ue].disconnect(Me))}for(let ue=0;ue<Q.added.length;ue++){let Me=Q.added[ue],Ue=N.indexOf(Me);if(Ue===-1){for(let $e=0;$e<D.length;$e++)if($e>=N.length){N.push(Me),Ue=$e;break}else if(N[$e]===null){N[$e]=Me,Ue=$e;break}if(Ue===-1)break}let xe=D[Ue];xe&&xe.connect(Me)}}let M=new Y,W=new Y;function O(Q,ue,Me){M.setFromMatrixPosition(ue.matrixWorld),W.setFromMatrixPosition(Me.matrixWorld);let Ue=M.distanceTo(W),xe=ue.projectionMatrix.elements,$e=Me.projectionMatrix.elements,ot=xe[14]/(xe[10]-1),K=xe[14]/(xe[10]+1),we=(xe[9]+1)/xe[5],ge=(xe[9]-1)/xe[5],ye=(xe[8]-1)/xe[0],_e=($e[8]+1)/$e[0],ke=ot*ye,Le=ot*_e,oe=Ue/(-ye+_e),Ee=oe*-ye;if(ue.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Ee),Q.translateZ(oe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),xe[10]===-1)Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{let fe=ot+oe,V=K+oe,b=ke-Ee,H=Le+(Ue-Ee),q=we*K/V*fe,te=ge*K/V*fe;Q.projectionMatrix.makePerspective(b,H,q,te,fe,V),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function C(Q,ue){ue===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ue.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ue=Q.near,Me=Q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),z.near=S.near=v.near=ue,z.far=S.far=v.far=Me,(I!==z.near||P!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),I=z.near,P=z.far),z.layers.mask=Q.layers.mask|6,v.layers.mask=z.layers.mask&3,S.layers.mask=z.layers.mask&5;let Ue=Q.parent,xe=z.cameras;C(z,Ue);for(let $e=0;$e<xe.length;$e++)C(xe[$e],Ue);xe.length===2?O(z,v,S):z.projectionMatrix.copy(v.projectionMatrix),k(Q,z,Ue)};function k(Q,ue,Me){Me===null?Q.matrix.copy(ue.matrixWorld):(Q.matrix.copy(Me.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ue.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ue.projectionMatrix),Q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ks*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Q){return p[Q]};let X=null;function J(Q,ue){if(u=ue.getViewerPose(l||o),g=ue,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Ue=!1;Me.length!==z.cameras.length&&(z.cameras.length=0,Ue=!0);for(let K=0;K<Me.length;K++){let we=Me[K],ge=null;if(f!==null)ge=f.getViewport(we);else{let _e=h.getViewSubImage(d,we);ge=_e.viewport,K===0&&(e.setRenderTargetTextures(_,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(_))}let ye=T[K];ye===void 0&&(ye=new nn,ye.layers.enable(K),ye.viewport=new At,T[K]=ye),ye.matrix.fromArray(we.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(we.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(ge.x,ge.y,ge.width,ge.height),K===0&&(z.matrix.copy(ye.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ue===!0&&z.cameras.push(ye)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let K=h.getDepthInformation(Me[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let K=0;K<Me.length;K++){let we=Me[K].camera;if(we){let ge=p[we];ge||(ge=new Fo,p[we]=ge);let ye=h.getCameraImage(we);ge.sourceTexture=ye}}}}for(let Me=0;Me<D.length;Me++){let Ue=N[Me],xe=D[Me];Ue!==null&&xe!==void 0&&xe.update(Ue,ue,l||o)}X&&X(Q,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let ae=new lp;ae.setAnimationLoop(J),this.setAnimationLoop=function(Q){X=Q},this.dispose=function(){}}},nr=new Hn,iy=new ct;function sy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,A,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,A,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let A=e.get(p),y=A.envMap,_=A.envMapRotation;y&&(m.envMap.value=y,nr.copy(_),nr.x*=-1,nr.y*=-1,nr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(nr.y*=-1,nr.z*=-1),m.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(nr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,A,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*A,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,A){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=A.texture,m.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let A=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(A.matrixWorld),m.nearDistance.value=A.shadow.camera.near,m.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,y){let _=y.program;n.uniformBlockBinding(A,_)}function l(A,y){let _=s[A.id];_===void 0&&(g(A),_=u(A),s[A.id]=_,A.addEventListener("dispose",m));let D=y.program;n.updateUBOMapping(A,D);let N=e.render.frame;r[A.id]!==N&&(d(A),r[A.id]=N)}function u(A){let y=h();A.__bindingPointIndex=y;let _=i.createBuffer(),D=A.__size,N=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){let y=s[A.id],_=A.uniforms,D=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let N=0,R=_.length;N<R;N++){let L=Array.isArray(_[N])?_[N]:[_[N]];for(let v=0,S=L.length;v<S;v++){let T=L[v];if(f(T,N,v,D)===!0){let z=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],P=0;for(let U=0;U<I.length;U++){let F=I[U],w=x(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,z+P,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,P),P+=w.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,y,_,D){let N=A.value,R=y+"_"+_;if(D[R]===void 0)return typeof N=="number"||typeof N=="boolean"?D[R]=N:D[R]=N.clone(),!0;{let L=D[R];if(typeof N=="number"||typeof N=="boolean"){if(L!==N)return D[R]=N,!0}else if(L.equals(N)===!1)return L.copy(N),!0}return!1}function g(A){let y=A.uniforms,_=0,D=16;for(let R=0,L=y.length;R<L;R++){let v=Array.isArray(y[R])?y[R]:[y[R]];for(let S=0,T=v.length;S<T;S++){let z=v[S],I=Array.isArray(z.value)?z.value:[z.value];for(let P=0,U=I.length;P<U;P++){let F=I[P],w=x(F),M=_%D,W=M%w.boundary,O=M+W;_+=W,O!==0&&D-O<w.storage&&(_+=D-O),z.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=w.storage}}}let N=_%D;return N>0&&(_+=D-N),A.__size=_,A.__cache={},this}function x(A){let y={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(y.boundary=4,y.storage=4):A.isVector2?(y.boundary=8,y.storage=8):A.isVector3||A.isColor?(y.boundary=16,y.storage=12):A.isVector4?(y.boundary=16,y.storage=16):A.isMatrix3?(y.boundary=48,y.storage=48):A.isMatrix4?(y.boundary=64,y.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),y}function m(A){let y=A.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var xc=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,A=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,D=!1;this._outputColorSpace=Tt;let N=0,R=0,L=null,v=-1,S=null,T=new At,z=new At,I=null,P=new Ge(0),U=0,F=t.width,w=t.height,M=1,W=null,O=null,C=new At(0,0,F,w),k=new At(0,0,F,w),X=!1,J=new ps,ae=!1,Q=!1,ue=new ct,Me=new Y,Ue=new At,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function ot(){return L===null?M:1}let K=n;function we(B,ee){return t.getContext(B,ee)}try{let B={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),K===null){let ee="webgl2";if(K=we(ee,B),K===null)throw we(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(B){throw console.error("THREE.WebGLRenderer: "+B.message),B}let ge,ye,_e,ke,Le,oe,Ee,fe,V,b,H,q,te,re,Ce,Re,Oe,Ae,be,Ie,Xe,qe,Se,tt;function ne(){ge=new S_(K),ge.init(),qe=new ey(K,ge),ye=new g_(K,ge,e,qe),_e=new j1(K,ge),ye.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),ke=new E_(K),Le=new k1,oe=new Q1(K,ge,_e,Le,ye,qe,ke),Ee=new __(_),fe=new b_(_),V=new L0(K),Se=new p_(K,V),b=new T_(K,V,ke,Se),H=new R_(K,b,V,ke),be=new A_(K,ye,oe),Re=new x_(Le),q=new B1(_,Ee,fe,ge,ye,Se,Re),te=new sy(_,Le),re=new V1,Ce=new Y1(ge),Ae=new d_(_,Ee,fe,_e,H,f,c),Oe=new J1(_,H,ye),tt=new ry(K,ke,ye,_e),Ie=new m_(K,ge,ke),Xe=new w_(K,ge,ke),ke.programs=q.programs,_.capabilities=ye,_.extensions=ge,_.properties=Le,_.renderLists=re,_.shadowMap=Oe,_.state=_e,_.info=ke}ne();let Ne=new ch(_,K);this.xr=Ne,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let B=ge.get("WEBGL_lose_context");B&&B.loseContext()},this.forceContextRestore=function(){let B=ge.get("WEBGL_lose_context");B&&B.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(B){B!==void 0&&(M=B,this.setSize(F,w,!1))},this.getSize=function(B){return B.set(F,w)},this.setSize=function(B,ee,de=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=B,w=ee,t.width=Math.floor(B*M),t.height=Math.floor(ee*M),de===!0&&(t.style.width=B+"px",t.style.height=ee+"px"),this.setViewport(0,0,B,ee)},this.getDrawingBufferSize=function(B){return B.set(F*M,w*M).floor()},this.setDrawingBufferSize=function(B,ee,de){F=B,w=ee,M=de,t.width=Math.floor(B*de),t.height=Math.floor(ee*de),this.setViewport(0,0,B,ee)},this.getCurrentViewport=function(B){return B.copy(T)},this.getViewport=function(B){return B.copy(C)},this.setViewport=function(B,ee,de,pe){B.isVector4?C.set(B.x,B.y,B.z,B.w):C.set(B,ee,de,pe),_e.viewport(T.copy(C).multiplyScalar(M).round())},this.getScissor=function(B){return B.copy(k)},this.setScissor=function(B,ee,de,pe){B.isVector4?k.set(B.x,B.y,B.z,B.w):k.set(B,ee,de,pe),_e.scissor(z.copy(k).multiplyScalar(M).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(B){_e.setScissorTest(X=B)},this.setOpaqueSort=function(B){W=B},this.setTransparentSort=function(B){O=B},this.getClearColor=function(B){return B.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(B=!0,ee=!0,de=!0){let pe=0;if(B){let ie=!1;if(L!==null){let De=L.texture.format;ie=De===kl||De===Bl||De===Ol}if(ie){let De=L.texture.type,He=De===pi||De===_s||De===Hr||De===Wr||De===Ul||De===Nl,Je=Ae.getClearColor(),Ye=Ae.getClearAlpha(),it=Je.r,st=Je.g,je=Je.b;He?(g[0]=it,g[1]=st,g[2]=je,g[3]=Ye,K.clearBufferuiv(K.COLOR,0,g)):(x[0]=it,x[1]=st,x[2]=je,x[3]=Ye,K.clearBufferiv(K.COLOR,0,x))}else pe|=K.COLOR_BUFFER_BIT}ee&&(pe|=K.DEPTH_BUFFER_BIT),de&&(pe|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ae.dispose(),re.dispose(),Ce.dispose(),Le.dispose(),Ee.dispose(),fe.dispose(),H.dispose(),Se.dispose(),tt.dispose(),q.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",dn),Ne.removeEventListener("sessionend",In),zt.stop()};function ze(B){B.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let B=ke.autoReset,ee=Oe.enabled,de=Oe.autoUpdate,pe=Oe.needsUpdate,ie=Oe.type;ne(),ke.autoReset=B,Oe.enabled=ee,Oe.autoUpdate=de,Oe.needsUpdate=pe,Oe.type=ie}function Pe(B){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",B.statusMessage)}function ve(B){let ee=B.target;ee.removeEventListener("dispose",ve),Ze(ee)}function Ze(B){rt(B),Le.remove(B)}function rt(B){let ee=Le.get(B).programs;ee!==void 0&&(ee.forEach(function(de){q.releaseProgram(de)}),B.isShaderMaterial&&q.releaseShaderCache(B))}this.renderBufferDirect=function(B,ee,de,pe,ie,De){ee===null&&(ee=xe);let He=ie.isMesh&&ie.matrixWorld.determinant()<0,Je=ji(B,ee,de,pe,ie);_e.setMaterial(pe,He);let Ye=de.index,it=1;if(pe.wireframe===!0){if(Ye=b.getWireframeAttribute(de),Ye===void 0)return;it=2}let st=de.drawRange,je=de.attributes.position,ht=st.start*it,Rt=(st.start+st.count)*it;De!==null&&(ht=Math.max(ht,De.start*it),Rt=Math.min(Rt,(De.start+De.count)*it)),Ye!==null?(ht=Math.max(ht,0),Rt=Math.min(Rt,Ye.count)):je!=null&&(ht=Math.max(ht,0),Rt=Math.min(Rt,je.count));let Nt=Rt-ht;if(Nt<0||Nt===1/0)return;Se.setup(ie,pe,Je,de,Ye);let Ct,Et=Ie;if(Ye!==null&&(Ct=V.get(Ye),Et=Xe,Et.setIndex(Ct)),ie.isMesh)pe.wireframe===!0?(_e.setLineWidth(pe.wireframeLinewidth*ot()),Et.setMode(K.LINES)):Et.setMode(K.TRIANGLES);else if(ie.isLine){let nt=pe.linewidth;nt===void 0&&(nt=1),_e.setLineWidth(nt*ot()),ie.isLineSegments?Et.setMode(K.LINES):ie.isLineLoop?Et.setMode(K.LINE_LOOP):Et.setMode(K.LINE_STRIP)}else ie.isPoints?Et.setMode(K.POINTS):ie.isSprite&&Et.setMode(K.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))Et.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let nt=ie._multiDrawStarts,Ke=ie._multiDrawCounts,_t=ie._multiDrawCount,an=Ye?V.get(Ye).bytesPerElement:1,ei=Le.get(pe).currentProgram.getUniforms();for(let sn=0;sn<_t;sn++)ei.setValue(K,"_gl_DrawID",sn),Et.render(nt[sn]/an,Ke[sn])}else if(ie.isInstancedMesh)Et.renderInstances(ht,Nt,ie.count);else if(de.isInstancedBufferGeometry){let nt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ke=Math.min(de.instanceCount,nt);Et.renderInstances(ht,Nt,Ke)}else Et.render(ht,Nt)};function It(B,ee,de){B.transparent===!0&&B.side===wt&&B.forceSinglePass===!1?(B.side=gn,B.needsUpdate=!0,$i(B,ee,de),B.side=ai,B.needsUpdate=!0,$i(B,ee,de),B.side=wt):$i(B,ee,de)}this.compile=function(B,ee,de=null){de===null&&(de=B),p=Ce.get(de),p.init(ee),y.push(p),de.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),B!==de&&B.traverseVisible(function(ie){ie.isLight&&ie.layers.test(ee.layers)&&(p.pushLight(ie),ie.castShadow&&p.pushShadow(ie))}),p.setupLights();let pe=new Set;return B.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let De=ie.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Je=De[He];It(Je,de,ie),pe.add(Je)}else It(De,de,ie),pe.add(De)}),p=y.pop(),pe},this.compileAsync=function(B,ee,de=null){let pe=this.compile(B,ee,de);return new Promise(ie=>{function De(){if(pe.forEach(function(He){Le.get(He).currentProgram.isReady()&&pe.delete(He)}),pe.size===0){ie(B);return}setTimeout(De,10)}ge.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ut=null;function Zt(B){ut&&ut(B)}function dn(){zt.stop()}function In(){zt.start()}let zt=new lp;zt.setAnimationLoop(Zt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(B){ut=B,Ne.setAnimationLoop(B),B===null?zt.stop():zt.start()},Ne.addEventListener("sessionstart",dn),Ne.addEventListener("sessionend",In),this.render=function(B,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(ee),ee=Ne.getCamera()),B.isScene===!0&&B.onBeforeRender(_,B,ee,L),p=Ce.get(B,y.length),p.init(ee),y.push(p),ue.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),J.setFromProjectionMatrix(ue,oi,ee.reversedDepth),Q=this.localClippingEnabled,ae=Re.init(this.clippingPlanes,Q),m=re.get(B,A.length),m.init(),A.push(m),Ne.enabled===!0&&Ne.isPresenting===!0){let De=_.xr.getDepthSensingMesh();De!==null&&Fn(De,ee,-1/0,_.sortObjects)}Fn(B,ee,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,O),$e=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,$e&&Ae.addToRenderList(m,B),this.info.render.frame++,ae===!0&&Re.beginShadows();let de=p.state.shadowsArray;Oe.render(de,B,ee),ae===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=m.opaque,ie=m.transmissive;if(p.setupLights(),ee.isArrayCamera){let De=ee.cameras;if(ie.length>0)for(let He=0,Je=De.length;He<Je;He++){let Ye=De[He];ws(pe,ie,B,Ye)}$e&&Ae.render(B);for(let He=0,Je=De.length;He<Je;He++){let Ye=De[He];cr(m,B,Ye,Ye.viewport)}}else ie.length>0&&ws(pe,ie,B,ee),$e&&Ae.render(B),cr(m,B,ee);L!==null&&R===0&&(oe.updateMultisampleRenderTarget(L),oe.updateRenderTargetMipmap(L)),B.isScene===!0&&B.onAfterRender(_,B,ee),Se.resetDefaultState(),v=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],ae===!0&&Re.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?m=A[A.length-1]:m=null};function Fn(B,ee,de,pe){if(B.visible===!1)return;if(B.layers.test(ee.layers)){if(B.isGroup)de=B.renderOrder;else if(B.isLOD)B.autoUpdate===!0&&B.update(ee);else if(B.isLight)p.pushLight(B),B.castShadow&&p.pushShadow(B);else if(B.isSprite){if(!B.frustumCulled||J.intersectsSprite(B)){pe&&Ue.setFromMatrixPosition(B.matrixWorld).applyMatrix4(ue);let He=H.update(B),Je=B.material;Je.visible&&m.push(B,He,Je,de,Ue.z,null)}}else if((B.isMesh||B.isLine||B.isPoints)&&(!B.frustumCulled||J.intersectsObject(B))){let He=H.update(B),Je=B.material;if(pe&&(B.boundingSphere!==void 0?(B.boundingSphere===null&&B.computeBoundingSphere(),Ue.copy(B.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Ue.copy(He.boundingSphere.center)),Ue.applyMatrix4(B.matrixWorld).applyMatrix4(ue)),Array.isArray(Je)){let Ye=He.groups;for(let it=0,st=Ye.length;it<st;it++){let je=Ye[it],ht=Je[je.materialIndex];ht&&ht.visible&&m.push(B,He,ht,de,Ue.z,je)}}else Je.visible&&m.push(B,He,Je,de,Ue.z,null)}}let De=B.children;for(let He=0,Je=De.length;He<Je;He++)Fn(De[He],ee,de,pe)}function cr(B,ee,de,pe){let ie=B.opaque,De=B.transmissive,He=B.transparent;p.setupLightsView(de),ae===!0&&Re.setGlobalState(_.clippingPlanes,de),pe&&_e.viewport(T.copy(pe)),ie.length>0&&Es(ie,ee,de),De.length>0&&Es(De,ee,de),He.length>0&&Es(He,ee,de),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ws(B,ee,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new bi(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?mi:pi,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let De=p.state.transmissionRenderTarget[pe.id],He=pe.viewport||T;De.setSize(He.z*_.transmissionResolutionScale,He.w*_.transmissionResolutionScale);let Je=_.getRenderTarget(),Ye=_.getActiveCubeFace(),it=_.getActiveMipmapLevel();_.setRenderTarget(De),_.getClearColor(P),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear(),$e&&Ae.render(de);let st=_.toneMapping;_.toneMapping=Yi;let je=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),ae===!0&&Re.setGlobalState(_.clippingPlanes,pe),Es(B,de,pe),oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Rt=0,Nt=ee.length;Rt<Nt;Rt++){let Ct=ee[Rt],Et=Ct.object,nt=Ct.geometry,Ke=Ct.material,_t=Ct.group;if(Ke.side===wt&&Et.layers.test(pe.layers)){let an=Ke.side;Ke.side=gn,Ke.needsUpdate=!0,no(Et,de,pe,nt,Ke,_t),Ke.side=an,Ke.needsUpdate=!0,ht=!0}}ht===!0&&(oe.updateMultisampleRenderTarget(De),oe.updateRenderTargetMipmap(De))}_.setRenderTarget(Je,Ye,it),_.setClearColor(P,U),je!==void 0&&(pe.viewport=je),_.toneMapping=st}function Es(B,ee,de){let pe=ee.isScene===!0?ee.overrideMaterial:null;for(let ie=0,De=B.length;ie<De;ie++){let He=B[ie],Je=He.object,Ye=He.geometry,it=He.group,st=He.material;st.allowOverride===!0&&pe!==null&&(st=pe),Je.layers.test(de.layers)&&no(Je,ee,de,Ye,st,it)}}function no(B,ee,de,pe,ie,De){B.onBeforeRender(_,ee,de,pe,ie,De),B.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,B.matrixWorld),B.normalMatrix.getNormalMatrix(B.modelViewMatrix),ie.onBeforeRender(_,ee,de,pe,B,De),ie.transparent===!0&&ie.side===wt&&ie.forceSinglePass===!1?(ie.side=gn,ie.needsUpdate=!0,_.renderBufferDirect(de,ee,pe,ie,B,De),ie.side=ai,ie.needsUpdate=!0,_.renderBufferDirect(de,ee,pe,ie,B,De),ie.side=wt):_.renderBufferDirect(de,ee,pe,ie,B,De),B.onAfterRender(_,ee,de,pe,ie,De)}function $i(B,ee,de){ee.isScene!==!0&&(ee=xe);let pe=Le.get(B),ie=p.state.lights,De=p.state.shadowsArray,He=ie.state.version,Je=q.getParameters(B,ie.state,De,ee,de),Ye=q.getProgramCacheKey(Je),it=pe.programs;pe.environment=B.isMeshStandardMaterial?ee.environment:null,pe.fog=ee.fog,pe.envMap=(B.isMeshStandardMaterial?fe:Ee).get(B.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&B.envMap===null?ee.environmentRotation:B.envMapRotation,it===void 0&&(B.addEventListener("dispose",ve),it=new Map,pe.programs=it);let st=it.get(Ye);if(st!==void 0){if(pe.currentProgram===st&&pe.lightsStateVersion===He)return ya(B,Je),st}else Je.uniforms=q.getUniforms(B),B.onBeforeCompile(Je,_),st=q.acquireProgram(Je,Ye),it.set(Ye,st),pe.uniforms=Je.uniforms;let je=pe.uniforms;return(!B.isShaderMaterial&&!B.isRawShaderMaterial||B.clipping===!0)&&(je.clippingPlanes=Re.uniform),ya(B,Je),pe.needsLights=hr(B),pe.lightsStateVersion=He,pe.needsLights&&(je.ambientLightColor.value=ie.state.ambient,je.lightProbe.value=ie.state.probe,je.directionalLights.value=ie.state.directional,je.directionalLightShadows.value=ie.state.directionalShadow,je.spotLights.value=ie.state.spot,je.spotLightShadows.value=ie.state.spotShadow,je.rectAreaLights.value=ie.state.rectArea,je.ltc_1.value=ie.state.rectAreaLTC1,je.ltc_2.value=ie.state.rectAreaLTC2,je.pointLights.value=ie.state.point,je.pointLightShadows.value=ie.state.pointShadow,je.hemisphereLights.value=ie.state.hemi,je.directionalShadowMap.value=ie.state.directionalShadowMap,je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,je.spotShadowMap.value=ie.state.spotShadowMap,je.spotLightMatrix.value=ie.state.spotLightMatrix,je.spotLightMap.value=ie.state.spotLightMap,je.pointShadowMap.value=ie.state.pointShadowMap,je.pointShadowMatrix.value=ie.state.pointShadowMatrix),pe.currentProgram=st,pe.uniformsList=null,st}function ur(B){if(B.uniformsList===null){let ee=B.currentProgram.getUniforms();B.uniformsList=Jr.seqWithValue(ee.seq,B.uniforms)}return B.uniformsList}function ya(B,ee){let de=Le.get(B);de.outputColorSpace=ee.outputColorSpace,de.batching=ee.batching,de.batchingColor=ee.batchingColor,de.instancing=ee.instancing,de.instancingColor=ee.instancingColor,de.instancingMorph=ee.instancingMorph,de.skinning=ee.skinning,de.morphTargets=ee.morphTargets,de.morphNormals=ee.morphNormals,de.morphColors=ee.morphColors,de.morphTargetsCount=ee.morphTargetsCount,de.numClippingPlanes=ee.numClippingPlanes,de.numIntersection=ee.numClipIntersection,de.vertexAlphas=ee.vertexAlphas,de.vertexTangents=ee.vertexTangents,de.toneMapping=ee.toneMapping}function ji(B,ee,de,pe,ie){ee.isScene!==!0&&(ee=xe),oe.resetTextureUnits();let De=ee.fog,He=pe.isMeshStandardMaterial?ee.environment:null,Je=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:jt,Ye=(pe.isMeshStandardMaterial?fe:Ee).get(pe.envMap||He),it=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,st=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),je=!!de.morphAttributes.position,ht=!!de.morphAttributes.normal,Rt=!!de.morphAttributes.color,Nt=Yi;pe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let Ct=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Et=Ct!==void 0?Ct.length:0,nt=Le.get(pe),Ke=p.state.lights;if(ae===!0&&(Q===!0||B!==S)){let cn=B===S&&pe.id===v;Re.setState(pe,B,cn)}let _t=!1;pe.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Ke.state.version||nt.outputColorSpace!==Je||ie.isBatchedMesh&&nt.batching===!1||!ie.isBatchedMesh&&nt.batching===!0||ie.isBatchedMesh&&nt.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&nt.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&nt.instancing===!1||!ie.isInstancedMesh&&nt.instancing===!0||ie.isSkinnedMesh&&nt.skinning===!1||!ie.isSkinnedMesh&&nt.skinning===!0||ie.isInstancedMesh&&nt.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&nt.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&nt.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&nt.instancingMorph===!1&&ie.morphTexture!==null||nt.envMap!==Ye||pe.fog===!0&&nt.fog!==De||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Re.numPlanes||nt.numIntersection!==Re.numIntersection)||nt.vertexAlphas!==it||nt.vertexTangents!==st||nt.morphTargets!==je||nt.morphNormals!==ht||nt.morphColors!==Rt||nt.toneMapping!==Nt||nt.morphTargetsCount!==Et)&&(_t=!0):(_t=!0,nt.__version=pe.version);let an=nt.currentProgram;_t===!0&&(an=$i(pe,ee,ie));let ei=!1,sn=!1,gi=!1,pt=an.getUniforms(),xn=nt.uniforms;if(_e.useProgram(an.program)&&(ei=!0,sn=!0,gi=!0),pe.id!==v&&(v=pe.id,sn=!0),ei||S!==B){_e.buffers.depth.getReversed()&&B.reversedDepth!==!0&&(B._reversedDepth=!0,B.updateProjectionMatrix()),pt.setValue(K,"projectionMatrix",B.projectionMatrix),pt.setValue(K,"viewMatrix",B.matrixWorldInverse);let qt=pt.map.cameraPosition;qt!==void 0&&qt.setValue(K,Me.setFromMatrixPosition(B.matrixWorld)),ye.logarithmicDepthBuffer&&pt.setValue(K,"logDepthBufFC",2/(Math.log(B.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&pt.setValue(K,"isOrthographic",B.isOrthographicCamera===!0),S!==B&&(S=B,sn=!0,gi=!0)}if(ie.isSkinnedMesh){pt.setOptional(K,ie,"bindMatrix"),pt.setOptional(K,ie,"bindMatrixInverse");let cn=ie.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),pt.setValue(K,"boneTexture",cn.boneTexture,oe))}ie.isBatchedMesh&&(pt.setOptional(K,ie,"batchingTexture"),pt.setValue(K,"batchingTexture",ie._matricesTexture,oe),pt.setOptional(K,ie,"batchingIdTexture"),pt.setValue(K,"batchingIdTexture",ie._indirectTexture,oe),pt.setOptional(K,ie,"batchingColorTexture"),ie._colorsTexture!==null&&pt.setValue(K,"batchingColorTexture",ie._colorsTexture,oe));let ln=de.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&be.update(ie,de,an),(sn||nt.receiveShadow!==ie.receiveShadow)&&(nt.receiveShadow=ie.receiveShadow,pt.setValue(K,"receiveShadow",ie.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(xn.envMap.value=Ye,xn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&ee.environment!==null&&(xn.envMapIntensity.value=ee.environmentIntensity),sn&&(pt.setValue(K,"toneMappingExposure",_.toneMappingExposure),nt.needsLights&&io(xn,gi),De&&pe.fog===!0&&te.refreshFogUniforms(xn,De),te.refreshMaterialUniforms(xn,pe,M,w,p.state.transmissionRenderTarget[B.id]),Jr.upload(K,ur(nt),xn,oe)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Jr.upload(K,ur(nt),xn,oe),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&pt.setValue(K,"center",ie.center),pt.setValue(K,"modelViewMatrix",ie.modelViewMatrix),pt.setValue(K,"normalMatrix",ie.normalMatrix),pt.setValue(K,"modelMatrix",ie.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let cn=pe.uniformsGroups;for(let qt=0,Qi=cn.length;qt<Qi;qt++){let ti=cn[qt];tt.update(ti,an),tt.bind(ti,an)}}return an}function io(B,ee){B.ambientLightColor.needsUpdate=ee,B.lightProbe.needsUpdate=ee,B.directionalLights.needsUpdate=ee,B.directionalLightShadows.needsUpdate=ee,B.pointLights.needsUpdate=ee,B.pointLightShadows.needsUpdate=ee,B.spotLights.needsUpdate=ee,B.spotLightShadows.needsUpdate=ee,B.rectAreaLights.needsUpdate=ee,B.hemisphereLights.needsUpdate=ee}function hr(B){return B.isMeshLambertMaterial||B.isMeshToonMaterial||B.isMeshPhongMaterial||B.isMeshStandardMaterial||B.isShadowMaterial||B.isShaderMaterial&&B.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(B,ee,de){let pe=Le.get(B);pe.__autoAllocateDepthBuffer=B.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),Le.get(B.texture).__webglTexture=ee,Le.get(B.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:de,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(B,ee){let de=Le.get(B);de.__webglFramebuffer=ee,de.__useDefaultFramebuffer=ee===void 0};let Pc=K.createFramebuffer();this.setRenderTarget=function(B,ee=0,de=0){L=B,N=ee,R=de;let pe=!0,ie=null,De=!1,He=!1;if(B){let Ye=Le.get(B);if(Ye.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(K.FRAMEBUFFER,null),pe=!1;else if(Ye.__webglFramebuffer===void 0)oe.setupRenderTarget(B);else if(Ye.__hasExternalTextures)oe.rebindTextures(B,Le.get(B.texture).__webglTexture,Le.get(B.depthTexture).__webglTexture);else if(B.depthBuffer){let je=B.depthTexture;if(Ye.__boundDepthTexture!==je){if(je!==null&&Le.has(je)&&(B.width!==je.image.width||B.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(B)}}let it=B.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(He=!0);let st=Le.get(B).__webglFramebuffer;B.isWebGLCubeRenderTarget?(Array.isArray(st[ee])?ie=st[ee][de]:ie=st[ee],De=!0):B.samples>0&&oe.useMultisampledRTT(B)===!1?ie=Le.get(B).__webglMultisampledFramebuffer:Array.isArray(st)?ie=st[de]:ie=st,T.copy(B.viewport),z.copy(B.scissor),I=B.scissorTest}else T.copy(C).multiplyScalar(M).floor(),z.copy(k).multiplyScalar(M).floor(),I=X;if(de!==0&&(ie=Pc),_e.bindFramebuffer(K.FRAMEBUFFER,ie)&&pe&&_e.drawBuffers(B,ie),_e.viewport(T),_e.scissor(z),_e.setScissorTest(I),De){let Ye=Le.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ye.__webglTexture,de)}else if(He){let Ye=ee;for(let it=0;it<B.textures.length;it++){let st=Le.get(B.textures[it]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+it,st.__webglTexture,de,Ye)}}else if(B!==null&&de!==0){let Ye=Le.get(B.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ye.__webglTexture,de)}v=-1},this.readRenderTargetPixels=function(B,ee,de,pe,ie,De,He,Je=0){if(!(B&&B.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Le.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye){_e.bindFramebuffer(K.FRAMEBUFFER,Ye);try{let it=B.textures[Je],st=it.format,je=it.type;if(!ye.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ye.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=B.width-pe&&de>=0&&de<=B.height-ie&&(B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je),K.readPixels(ee,de,pe,ie,qe.convert(st),qe.convert(je),De))}finally{let it=L!==null?Le.get(L).__webglFramebuffer:null;_e.bindFramebuffer(K.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(B,ee,de,pe,ie,De,He,Je=0){if(!(B&&B.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Le.get(B).__webglFramebuffer;if(B.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye)if(ee>=0&&ee<=B.width-pe&&de>=0&&de<=B.height-ie){_e.bindFramebuffer(K.FRAMEBUFFER,Ye);let it=B.textures[Je],st=it.format,je=it.type;if(!ye.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ye.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,ht),K.bufferData(K.PIXEL_PACK_BUFFER,De.byteLength,K.STREAM_READ),B.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Je),K.readPixels(ee,de,pe,ie,qe.convert(st),qe.convert(je),0);let Rt=L!==null?Le.get(L).__webglFramebuffer:null;_e.bindFramebuffer(K.FRAMEBUFFER,Rt);let Nt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Id(K,Nt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,ht),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,De),K.deleteBuffer(ht),K.deleteSync(Nt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(B,ee=null,de=0){let pe=Math.pow(2,-de),ie=Math.floor(B.image.width*pe),De=Math.floor(B.image.height*pe),He=ee!==null?ee.x:0,Je=ee!==null?ee.y:0;oe.setTexture2D(B,0),K.copyTexSubImage2D(K.TEXTURE_2D,de,0,0,He,Je,ie,De),_e.unbindTexture()};let Lc=K.createFramebuffer(),so=K.createFramebuffer();this.copyTextureToTexture=function(B,ee,de=null,pe=null,ie=0,De=null){De===null&&(ie!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=ie,ie=0):De=0);let He,Je,Ye,it,st,je,ht,Rt,Nt,Ct=B.isCompressedTexture?B.mipmaps[De]:B.image;if(de!==null)He=de.max.x-de.min.x,Je=de.max.y-de.min.y,Ye=de.isBox3?de.max.z-de.min.z:1,it=de.min.x,st=de.min.y,je=de.isBox3?de.min.z:0;else{let ln=Math.pow(2,-ie);He=Math.floor(Ct.width*ln),Je=Math.floor(Ct.height*ln),B.isDataArrayTexture?Ye=Ct.depth:B.isData3DTexture?Ye=Math.floor(Ct.depth*ln):Ye=1,it=0,st=0,je=0}pe!==null?(ht=pe.x,Rt=pe.y,Nt=pe.z):(ht=0,Rt=0,Nt=0);let Et=qe.convert(ee.format),nt=qe.convert(ee.type),Ke;ee.isData3DTexture?(oe.setTexture3D(ee,0),Ke=K.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(oe.setTexture2DArray(ee,0),Ke=K.TEXTURE_2D_ARRAY):(oe.setTexture2D(ee,0),Ke=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ee.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,ee.unpackAlignment);let _t=K.getParameter(K.UNPACK_ROW_LENGTH),an=K.getParameter(K.UNPACK_IMAGE_HEIGHT),ei=K.getParameter(K.UNPACK_SKIP_PIXELS),sn=K.getParameter(K.UNPACK_SKIP_ROWS),gi=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ct.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ct.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,it),K.pixelStorei(K.UNPACK_SKIP_ROWS,st),K.pixelStorei(K.UNPACK_SKIP_IMAGES,je);let pt=B.isDataArrayTexture||B.isData3DTexture,xn=ee.isDataArrayTexture||ee.isData3DTexture;if(B.isDepthTexture){let ln=Le.get(B),cn=Le.get(ee),qt=Le.get(ln.__renderTarget),Qi=Le.get(cn.__renderTarget);_e.bindFramebuffer(K.READ_FRAMEBUFFER,qt.__webglFramebuffer),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let ti=0;ti<Ye;ti++)pt&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Le.get(B).__webglTexture,ie,je+ti),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Le.get(ee).__webglTexture,De,Nt+ti)),K.blitFramebuffer(it,st,He,Je,ht,Rt,He,Je,K.DEPTH_BUFFER_BIT,K.NEAREST);_e.bindFramebuffer(K.READ_FRAMEBUFFER,null),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ie!==0||B.isRenderTargetTexture||Le.has(B)){let ln=Le.get(B),cn=Le.get(ee);_e.bindFramebuffer(K.READ_FRAMEBUFFER,Lc),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,so);for(let qt=0;qt<Ye;qt++)pt?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ln.__webglTexture,ie,je+qt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ln.__webglTexture,ie),xn?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,cn.__webglTexture,De,Nt+qt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,cn.__webglTexture,De),ie!==0?K.blitFramebuffer(it,st,He,Je,ht,Rt,He,Je,K.COLOR_BUFFER_BIT,K.NEAREST):xn?K.copyTexSubImage3D(Ke,De,ht,Rt,Nt+qt,it,st,He,Je):K.copyTexSubImage2D(Ke,De,ht,Rt,it,st,He,Je);_e.bindFramebuffer(K.READ_FRAMEBUFFER,null),_e.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else xn?B.isDataTexture||B.isData3DTexture?K.texSubImage3D(Ke,De,ht,Rt,Nt,He,Je,Ye,Et,nt,Ct.data):ee.isCompressedArrayTexture?K.compressedTexSubImage3D(Ke,De,ht,Rt,Nt,He,Je,Ye,Et,Ct.data):K.texSubImage3D(Ke,De,ht,Rt,Nt,He,Je,Ye,Et,nt,Ct):B.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,De,ht,Rt,He,Je,Et,nt,Ct.data):B.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,De,ht,Rt,Ct.width,Ct.height,Et,Ct.data):K.texSubImage2D(K.TEXTURE_2D,De,ht,Rt,He,Je,Et,nt,Ct);K.pixelStorei(K.UNPACK_ROW_LENGTH,_t),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,an),K.pixelStorei(K.UNPACK_SKIP_PIXELS,ei),K.pixelStorei(K.UNPACK_SKIP_ROWS,sn),K.pixelStorei(K.UNPACK_SKIP_IMAGES,gi),De===0&&ee.generateMipmaps&&K.generateMipmap(Ke),_e.unbindTexture()},this.initRenderTarget=function(B){Le.get(B).__webglFramebuffer===void 0&&oe.setupRenderTarget(B)},this.initTexture=function(B){B.isCubeTexture?oe.setTextureCube(B,0):B.isData3DTexture?oe.setTexture3D(B,0):B.isDataArrayTexture||B.isCompressedArrayTexture?oe.setTexture2DArray(B,0):oe.setTexture2D(B,0),_e.unbindTexture()},this.resetState=function(){N=0,R=0,L=null,_e.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Bt={asphalt:0,shoulder:1,verge:2,medianGrass:3,medianHard:4,terrain:5,ramp:6,pad:7,deck:8},Qr={0:5001301,1:5922145,2:9406328,3:6126140,4:9079430,5:7047749,6:5001301,7:5461851,8:8224121};function yc(){let i=[],e=[],t=[],n=[],s=[],r=new Ge;return{pos:i,grid(o,a){let c=i.length/3,l=o[0].length;r.setHex(a);for(let u of o)for(let h of u)i.push(h.x,h.y,h.z),e.push(r.r,r.g,r.b),t.push(h.u,h.s),n.push(h.zone??0,h.inner??0,h.edge??0);for(let u=0;u+1<o.length;u++)for(let h=0;h+1<l;h++){let d=c+u*l+h,f=d+l;s.push(d,d+1,f,d+1,f+1,f)}},box(o,a,c,l,u,h,d,f=0){let g=new Dn(l,u,h).rotateY(f).translate(o,a,c),x=g.attributes.position,m=i.length/3;r.setHex(d);for(let p=0;p<x.count;p++)i.push(x.getX(p),x.getY(p),x.getZ(p)),e.push(r.r,r.g,r.b),t.push(0,0),n.push(4,0,0);for(let p of g.index.array)s.push(m+p);g.dispose()},quad(o,a,c,l,u,h=[0,0,1,0,1,1,0,1],d=!0){r.setHex(u);for(let f of d?[!1,!0]:[!1]){let g=i.length/3;[o,a,c,l].forEach((x,m)=>{i.push(x.x,x.y,x.z),e.push(r.r,r.g,r.b),t.push(h[m*2],h[m*2+1]),n.push(4,0,0)}),f?s.push(g,g+2,g+1,g,g+3,g+2):s.push(g,g+1,g+2,g,g+2,g+3)}},build(){if(!s.length)return null;let o=new St;return o.setAttribute("position",new et(i,3)),o.setAttribute("color",new et(e,3)),o.setAttribute("uv",new et(t,2)),o.setAttribute("roadInfo",new et(n,3)),o.setIndex(s),o.computeVertexNormals(),o}}}function hh(){return{surface:new hn({vertexColors:!0}),marking:new kt({color:15526367,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),equipment:new hn({vertexColors:!0})}}function oy(){let i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=1024,i.height=1024;let e=i.getContext("2d"),t=new Map,n=0,s=new Hs(i);s.colorSpace=Tt,s.anisotropy=4;function r(o,a,c){if(t.has(o))return t.get(o);let l=n++,u=c?0:512+l%4*128,h=Math.floor(l/(c?1:4))%8*128;e.save(),e.translate(u,h),a(e),e.restore(),s.needsUpdate=!0;let d={u0:u/1024,v0:1-(h+128)/1024,u1:(u+(c?512:128))/1024,v1:1-h/1024};return t.set(o,d),d}return{texture:s,direction(o,a,c){return r("d:"+o+a,l=>{l.fillStyle="#0055a4",l.fillRect(0,0,512,128),l.strokeStyle="#fff",l.lineWidth=6,l.strokeRect(5,5,502,118),l.fillStyle="#fff",l.font="bold 56px sans-serif",l.textBaseline="middle",l.fillText(o,c==="rest"?120:26,66),c==="rest"?(l.font="bold 84px sans-serif",l.fillText("P",34,70)):a&&(l.fillStyle="#00843d",l.fillRect(380,30,104,68),l.strokeStyle="#fff",l.lineWidth=4,l.strokeRect(384,34,96,60),l.fillStyle="#fff",l.font="bold 44px sans-serif",l.fillText(a,392,66))},!0)},back(){return r("back",o=>{o.fillStyle="#9aa1a6",o.beginPath(),o.arc(64,64,60,0,7),o.fill()})},speed(o){return r("v:"+o,a=>{a.fillStyle="#fff",a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.lineWidth=15,a.strokeStyle="#d0021b",a.beginPath(),a.arc(64,64,52,0,7),a.stroke(),a.fillStyle="#111",a.font="bold 50px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(o),64,68)})}}}function dp({layout:i,sample:e,materials:t=hh(),step:n=2,terrain:s=0,profile:r="high",avoid:o=()=>!1}){let a=r==="low";a&&Object.assign(t.equipment,{polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let c=oy(),l=c?new kt({map:c.texture,side:wt,alphaTest:.5}):null,u=(T,z,I)=>{let P=e(T,z);return{x:P.x,y:P.y,z:P.z,u:z,s:T,...I}},h=(T,z,I=n)=>{let P=[];for(let U=T;U<z-1e-6;U+=I)P.push(U);return P.push(z),P};function d(T){let z=i.section(T),I=i.side(z,-1),P=i.side(z,1),U=(z.dividers.rail||0)>=.5&&z.median>1.6,F=[],w=z.median,M=U?Math.min(.75,w/2):0;return s&&F.push([-Math.max(s,I.outer+4),-I.outer,Bt.terrain]),F.push([-I.outer,-I.paved,Bt.verge],[-I.paved,-I.edge,Bt.shoulder],[-I.edge,-I.inner,Bt.asphalt]),F.push([-w,-w+M,Bt.shoulder],[-w+M,w-M,U?Bt.medianGrass:Bt.medianHard],[w-M,w,Bt.shoulder]),F.push([P.inner,P.edge,Bt.asphalt],[P.edge,P.paved,Bt.shoulder],[P.paved,P.outer,Bt.verge]),s&&F.push([P.outer,Math.max(s,P.outer+4),Bt.terrain]),{sec:z,L:I,R:P,list:F}}function f(T,z,I){let P=I,U=Math.abs(T);return{inner:U-P.inner,edge:U-P.paved}}function g(T,z){let I=yc(),P=yc(),U=a?P:yc(),F=yc(),w=h(T,z).map(d),M=w[0].list.length;for(let C=0;C<M;C++){let k=w[0].list[C][2]===Bt.terrain?4:1,X=w.map(ae=>{let[Q,ue,Me]=ae.list[C],Ue=Q+ue<0?ae.L:ae.R,xe=[];for(let $e=0;$e<=k;$e++){let ot=Q+(ue-Q)*$e/k;xe.push(u(ae.sec.s,ot,{zone:Me,...f(ot,ae.sec,Ue)}))}return xe}),J=0;for(let ae=1;ae<=w.length;ae++)if(ae===w.length||w[ae].list[C][2]!==w[J].list[C][2]){let Q=X.slice(J,Math.min(w.length,ae+1));Q.length>1&&I.grid(Q,Qr[w[J].list[C][2]]),J=ae}}p(T,z,U),A(T,z,P);for(let C of i.ramps)y(C,T,z,I,U);for(let C of i.pads||[])_(C,T,z,I,U);for(let C of i.accesses)D(C,T,z,I);for(let C of i.crossings)C.s>=T&&C.s<z&&N(C,I,P,U);c&&L(T,z,F,P);let W=new gt;W.name="multilane:"+T;let O=[[I,t.surface,"surface"],[a?null:U,t.marking,"marking"],[P,t.equipment,"equipment"],[F,l,"signs"]];for(let[C,k,X]of O){if(!C)continue;let J=C.build();if(!J||!k)continue;let ae=new Ht(J,k);ae.name=X,ae.matrixAutoUpdate=!1,W.add(ae)}return W}function x(T){let z=i.section(T),I=[],P=(U,F,w,M)=>I.push({key:U,u:F,w,dash:M});for(let U of[-1,1]){let F=i.side(z,U),w=F.n,M=Math.floor(w+1e-6),W=w-M;P(U+"edge",U*(F.edge-.1),.15,0),z.median>.3&&P(U+"inner",U*(F.inner+.1),.15,0);for(let O=1;O<M;O++)P(U+"lane"+O,U*(F.regular-O*z.lane),.12,1);W>.2&&P(U+"lane"+M,U*(F.regular-M*z.lane),.12,1),F.aux>.2&&P(U+"aux",U*F.regular,.3,2)}return z.median<=.3&&P("center",0,.12,(z.dividers.line||0)>=.5?1:0),I}function m(T,z){if(!T)return!0;let I=(z%12+12)%12;return T===1?I<3:I%6<3}function p(T,z,I){let P=h(T,z,1).map(U=>({s:U,lines:x(U)}));for(let U=0;U+1<P.length;U++){let F=P[U],w=P[U+1];for(let M of F.lines){let W=w.lines.find(k=>k.key===M.key);if(!W||Math.abs(M.u-W.u)>.5||!m(M.dash,(F.s+w.s)/2))continue;let O=.025,C=(k,X)=>{let J=e(k,X);return new Y(J.x,J.y+O,J.z)};I.quad(C(F.s,M.u-M.w/2),C(F.s,M.u+M.w/2),C(w.s,W.u+W.w/2),C(w.s,W.u-W.w/2),16777215,void 0,!1)}}}function A(T,z,I){let P=h(T,z,2);for(let U=0;U+1<P.length;U++){let F=P[U],w=P[U+1],M=i.section((F+w)/2),W=M.dividers,O=(k,X,J)=>{let ae=e(k,X);return new Y(ae.x,ae.y+J,ae.z)},C=(k,X,J,ae)=>I.quad(O(F,k,X),O(w,k,X),O(w,k,J),O(F,k,J),ae);if((W.concrete||0)>=.5&&M.median>=.35){for(let k of[-1,1])I.quad(O(F,k*.32,0),O(w,k*.32,0),O(w,k*.12,.85),O(F,k*.12,.85),12170925);I.quad(O(F,-.12,.85),O(w,-.12,.85),O(w,.12,.85),O(F,.12,.85),13157820)}else if((W.rail||0)>=.5&&M.median>=.35){if(C(0,.5,.82,11121079),Math.floor(F/4)!==Math.floor(w/4)||F%4===0){let k=e(F,0);I.box(k.x,k.y+.4,k.z,.12,.8,.12,7305085)}}else if((W.cable||0)>=.5&&M.median>=.3){for(let k of[.55,.7,.85])C(0,k-.012,k+.012,10134441);if(Math.floor(F/3)!==Math.floor(w/3)||F%3===0){let k=e(F,0);I.box(k.x,k.y+.5,k.z,.08,1,.08,14277855)}}}}function y(T,z,I,P,U){let F=new Set([T.length]);for(let O=0;O<T.length;O+=2)F.add(O);for(let O of[z,I]){let C=T.pAt(O);C>0&&C<T.length&&F.add(C)}let w=[...F].sort((O,C)=>O-C).map(O=>T.at(O)).filter(O=>O.s>=z-1e-6&&O.s<=I+1e-6).sort((O,C)=>O.s-C.s);if(w.length<2)return;let M=T.lane/2+.5,W=O=>{let C=e(O.s,O.u-M),k=e(O.s,O.u+M),X=O.rise,J={x:C.x,y:C.y+X+.01,z:C.z,u:O.u-M,s:O.s,zone:Bt.ramp},ae={x:k.x,y:k.y+X+.01,z:k.z,u:O.u+M,s:O.s,zone:Bt.ramp};return[J,ae]};P.grid(w.map(W),Qr[Bt.ramp]);for(let O of[-1,1]){let C=w.map(k=>{let X=e(k.s,k.u+O*M),J=e(k.s,k.u+O*(M+.3+1.5*k.rise)),ae={x:X.x,y:X.y+k.rise,z:X.z,u:0,s:k.s,zone:Bt.terrain},Q={x:J.x,y:J.y-.05,z:J.z,u:1,s:k.s,zone:Bt.terrain};return O>0?[ae,Q]:[Q,ae]});w.some(k=>k.rise>.05)&&P.grid(C,Qr[Bt.terrain])}for(let O=0;O+1<w.length;O++)for(let C of[-T.lane/2+.15,T.lane/2-.15]){let k=w[O],X=w[O+1],J=(ae,Q)=>{let ue=e(ae.s,ae.u+C+Q);return new Y(ue.x,ue.y+ae.rise+.035,ue.z)};U.quad(J(k,-.07),J(k,.07),J(X,.07),J(X,-.07),16777215,void 0,!1)}}function _(T,z,I,P,U){let F=Math.max(z,T.from),w=Math.min(I,T.to);if(w-F<.5)return;let M=12,W=h(F,w,2).map(O=>{let C=i.section(O),k=i.side({...C,auxF:0,auxB:0,rampF:1/0,rampB:1/0},T.dir),X=T.dir*(k.regular+2.5+T.offset);return[X-M/2,X+M/2].map(J=>u(O,J,{zone:Bt.pad})).map(J=>(J.y+=.01,J))});P.grid(W,Qr[Bt.pad]);for(let O=Math.ceil(F/3)*3;O<w;O+=3){let C=i.section(O),k=i.side({...C,auxF:0,auxB:0,rampF:1/0,rampB:1/0},T.dir),X=T.dir*(k.regular+2.5+T.offset),J=(ue,Me)=>{let Ue=e(O+ue,Me);return new Y(Ue.x,Ue.y+.035,Ue.z)},ae=X+T.dir*1,Q=X+T.dir*(M/2-.2);U.quad(J(-.06,ae),J(-.06,Q),J(.06,Q),J(.06,ae),16777215,void 0,!1)}}function D(T,z,I,P){let U=T.from-8,F=T.to+8,w=Math.max(z,U),M=Math.min(I,F);if(M-w<.5)return;let W=h(w,M,1).map(O=>{let C=i.section(O),k=i.side(C,T.side),X=12*Math.min(1,Math.max(0,Math.min(O-U,F-O)/8));return[k.edge,k.edge+Math.max(.05,X)].map(J=>u(O,T.side*J,{zone:Bt.pad})).map(J=>(J.y+=.008,J))});P.grid(T.side>0?W:W.map(O=>O.reverse()),Qr[Bt.pad])}function N(T,z,I,P){let U=T.width/2,F=[];for(let X=-T.extent;X<=T.extent+1e-6;X+=2)F.push(X);let w=X=>{let J=T.extent-30;return T.rise*(1-Math.min(1,Math.max(0,(Math.abs(X)-J)/30)))},M=[T.s-U,T.s+U].map(X=>F.map(J=>{let ae=e(X,J);return{x:ae.x,y:ae.y+w(J)+.02,z:ae.z,u:J,s:X,zone:Bt.deck}}));z.grid(M,Qr[Bt.asphalt]);let W=i.section(T.s),O=Math.max(i.side(W,-1).paved,i.side(W,1).paved)+1,C=(X,J,ae)=>{let Q=e(X,J);return new Y(Q.x,Q.y+ae,Q.z)};I.quad(C(T.s-U,-O-2,T.rise-.9),C(T.s-U,O+2,T.rise-.9),C(T.s+U,O+2,T.rise-.9),C(T.s+U,-O-2,T.rise-.9),10263188);for(let X of[T.s-U,T.s+U]){I.quad(C(X,-O-2,T.rise-.9),C(X,O+2,T.rise-.9),C(X,O+2,T.rise+.02),C(X,-O-2,T.rise+.02),11052445);for(let J=0;J+1<F.length;J++){let ae=F[J],Q=F[J+1];I.quad(C(X,ae,w(ae)),C(X,Q,w(Q)),C(X,Q,w(Q)+.9),C(X,ae,w(ae)+.9),12763062)}}for(let X of[-U+1.6,U-1.6]){let J=e(T.s+X,0);I.box(J.x,J.y+(T.rise-.9)/2,J.z,.9,T.rise-.9,.9,10657687)}let k=O+2;for(let X of[-1,1]){let J=[T.s-U,T.s+U];I.quad(C(J[0],X*k,-.4),C(J[1],X*k,-.4),C(J[1],X*k,T.rise-.9),C(J[0],X*k,T.rise-.9),11052445);for(let ae of J)for(let Q=0;Q+1<F.length;Q++){let ue=F[Q],Me=F[Q+1];X*ue<k-1e-6||X*Me<k-1e-6||I.quad(C(ae,ue,-.4),C(ae,Me,-.4),C(ae,Me,w(Me)),C(ae,ue,w(ue)),10263188)}}for(let X=0;X+1<F.length;X++){let J=F[X],ae=F[X+1];Math.abs(J)%12>=3||P.quad(C(T.s-.06,J,w(J)+.05),C(T.s+.06,J,w(J)+.05),C(T.s+.06,ae,w(ae)+.05),C(T.s-.06,ae,w(ae)+.05),16777215,void 0,!1)}}let R=null;function L(T,z,I,P){R||=v();for(let U of R)U.s>=T&&U.s<z&&S(U,I,P)}function v(){let T=[];for(let I of i.segments){let P=i.section(Math.min(i.length,I.from+60)).speed;T.push({s:I.from+60,dir:1,speed:Math.round(P/10)*10});let U=i.section(Math.max(0,I.to-60)).speed;T.push({s:I.to-60,dir:-1,speed:Math.round(U/10)*10})}for(let I of i.signs||[])T.push(I);let z=[];T.sort((I,P)=>!!I.speed-!!P.speed);for(let I of T)for(let P=0;P<=12;P++){let U=I.s+I.dir*5*P,F=I.dir*(i.side(i.section(Math.min(i.length,Math.max(0,U))),I.dir).paved+1.2);if(U<0||U>i.length)break;if(!o(U,F)&&!z.some(w=>w.dir===I.dir&&Math.abs(w.s-U)<15)){z.push({...I,s:U});break}}return z}function S(T,z,I){{let P=i.section(T.s),U=i.side(P,T.dir),F=T.dir*(U.paved+1.2),w=e(T.s,F),M=!T.speed,W=M?4.4:1.1,O=1.1,C=M?3.6:2.6,k=T.speed?c.speed(T.speed):c.direction(T.text,T.sub,T.kind),X=T.dir*(W/2),J=(xe,$e)=>{let ot=e(T.s,F+xe);return new Y(ot.x,w.y+$e,ot.z)},ae=J(-X,C-O),Q=J(X,C-O),ue=J(X,C),Me=J(-X,C);z.quad(ae,Q,ue,Me,16777215,[k.u0,k.v0,k.u1,k.v0,k.u1,k.v1,k.u0,k.v1],!1);let Ue=(xe,$e)=>{let ot=e(T.s+T.dir*.04,F+xe);return new Y(ot.x,w.y+$e,ot.z)};if(T.speed){let xe=c.back();z.quad(Ue(X,C-O),Ue(-X,C-O),Ue(-X,C),Ue(X,C),16777215,[xe.u0,xe.v0,xe.u1,xe.v0,xe.u1,xe.v1,xe.u0,xe.v1],!1)}else I.quad(Ue(X,C-O),Ue(-X,C-O),Ue(-X,C),Ue(X,C),10133926,void 0,!1);for(let xe of M?[-W*.35,W*.35]:[0]){let $e=e(T.s+T.dir*.05,F+xe);I.box($e.x,w.y+(C-O)/2,$e.z,.09,C-O,.09,9147546)}}}return{sector:g,materials:t,signMaterial:l,dispose(){l?.dispose(),c?.texture.dispose()}}}var rr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},vc={"1x1":{name:"Route 1\xD71",nF:1,nB:1,lane:3.65,median:0,shoulder:.35,verge:2.2,divider:"line",speed:80,density:6},"2+1":{name:"Route 2+1",nF:2,nB:1,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"1+2":{name:"Route 2+1",nF:1,nB:2,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"2x2":{name:"Autoroute 2\xD72",nF:2,nB:2,lane:3.5,median:2.5,shoulder:2.5,verge:1.5,divider:"rail",speed:110,density:12,motorway:!0},"2x3":{name:"Autoroute urbaine 2\xD73",nF:3,nB:3,lane:3.5,median:1,shoulder:2.5,verge:1.5,divider:"concrete",speed:90,density:18,motorway:!0}},Mc={"2+1":"1+2","1+2":"2+1"},ay=["nF","nB","lane","median","shoulder","verge","speed","density"];function ly(i){let e=i.length,t=i.offset,n=i.rise||0;return{s:s=>i.kind==="exit"?i.gore+i.dir*s:i.gore-i.dir*(e-s),gap:s=>t*rr(0,1,i.kind==="exit"?s/e:1-s/e),rise:s=>n*rr(.25,1,i.kind==="exit"?s/e:1-s/e)}}function fh(i,{reverse:e=!1}={}){let t=i.length,n=i.taper??90,s=[...i.segments].sort((R,L)=>R.from-L.from);if(!s.length||s[0].from!==0)throw RangeError("La premi\xE8re section commence \xE0 0");for(let R of s)if(!vc[R.type])throw RangeError("Type de route inconnu : "+R.type);let r=s.slice(1).map((R,L)=>{let v=s[L],S=s[L+2]?.from??t,T=Math.min(n/2,(R.from-v.from)/2,(S-R.from)/2);return{at:R.from,half:T,a:vc[v.type],b:vc[R.type],from:v.type,to:R.type}}),o=(i.aux||[]).map(R=>({taper:60,...R})),a=(i.ramps||[]).map(R=>({...R,shape:ly(R)}));function c(R){let L=0;for(;L+1<s.length&&s[L+1].from<=R;)L++;let v=vc[s[L].type],S=v,T=0,z=s[L].type,I=z;for(let U of r)Math.abs(R-U.at)<U.half&&(v=U.a,S=U.b,T=rr(U.at-U.half,U.at+U.half,R),z=U.from,I=U.to);let P={s:R,k:T,from:z,to:I,type:T<.5?z:I,name:(T<.5?v:S).name,motorway:!!(T<.5?v:S).motorway};for(let U of ay)P[U]=v[U]+(S[U]-v[U])*T;P.dividers={},P.dividers[v.divider]=(P.dividers[v.divider]||0)+1-T,P.dividers[S.divider]=(P.dividers[S.divider]||0)+T,P.auxF=0,P.auxB=0,P.rampF=1/0,P.rampB=1/0;for(let U of o){let F=U.dir>0?R-U.from:U.to-R,w=U.to-U.from;if(F<0||F>w)continue;let M=U.kind==="exit"?rr(0,U.taper,F):1-rr(w-U.taper,w,F);U.dir>0?P.auxF=Math.max(P.auxF,M):P.auxB=Math.max(P.auxB,M)}for(let U of a){let F=Math.min(U.shape.s(0),U.shape.s(U.length)),w=Math.max(U.shape.s(0),U.shape.s(U.length));if(R<F||R>w)continue;let M=U.kind==="exit"?(R-U.gore)*U.dir:U.length-(U.gore-R)*U.dir,W=U.shape.gap(Math.min(U.length,Math.max(0,M)));U.dir>0?P.rampF=Math.min(P.rampF,W):P.rampB=Math.min(P.rampB,W)}return P}function l(R){if(!e)return c(R);let L=c(t-R),v={...L,s:R,nF:L.nB,nB:L.nF,auxF:L.auxB,auxB:L.auxF,rampF:L.rampB,rampB:L.rampF};return v.type=Mc[L.type]||L.type,v.from=Mc[L.to]||L.to,v.to=Mc[L.from]||L.from,v.k=1-L.k,v}let u=R=>e?t-R:R,h=R=>e?-R:R;function d(R,L){let v=L>0?R.nF:R.nB,S=L>0?R.auxF:R.auxB,T=L>0?R.rampF:R.rampB,z=R.median,I=z+v*R.lane,P=I+S*R.lane,U=Math.max(0,Math.min(R.shoulder,T-.3)),F=P+U;return{n:v,aux:S,inner:z,regular:I,edge:P,paved:F,outer:F+R.verge}}function f(R,L,v){let S=d(R,L);return v<0?L*(S.regular+S.aux*R.lane/2):L*(S.regular-(v+.5)*R.lane)}function g(R,L){let v=l(R);return Math.floor((L>0?v.nF:v.nB)+1e-6)}function x(R,L){let v=l(R);return L>0?v.auxF:v.auxB}let m=a.map((R,L)=>{let v=R.shape;return{id:L,kind:R.kind,dir:h(R.dir),length:R.length,gore:u(R.gore),cross:R.cross,lane:R.lane??4,pAt(S){let T=u(S);return R.kind==="exit"?(T-R.gore)*R.dir:R.length-(R.gore-T)*R.dir},at(S){let T=u(v.s(S)),z=l(T),I=h(R.dir),P=d({...z,auxF:0,auxB:0,rampF:1/0,rampB:1/0},I);return{s:T,u:I*(P.regular+(R.lane??4)/2+v.gap(S)),rise:v.rise(S)}}}}),p=o.map(R=>({...R,dir:h(R.dir),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),A=(i.crossings||[]).map(R=>({...R,s:u(R.s)})),y=(i.pads||[]).map(R=>({...R,dir:h(R.dir),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),_=(i.signs||[]).map(R=>({...R,s:u(R.s),dir:h(R.dir)})),D=(i.accesses||[]).map(R=>({...R,side:h(R.side||1),from:Math.min(u(R.from),u(R.to)),to:Math.max(u(R.from),u(R.to))})),N=s.map((R,L)=>{let v=R.from,S=s[L+1]?.from??t;return{type:e&&Mc[R.type]||R.type,from:Math.min(u(v),u(S)),to:Math.max(u(v),u(S)),label:R.label}});return e&&N.reverse(),{length:t,reverse:e,segments:N,aux:p,ramps:m,crossings:A,accesses:D,pads:y,signs:_,section:l,side:d,laneU:f,lanes:g,auxAt:x,playerU:R=>f(l(R),1,0),extent(R){let L=l(R);return[d(L,-1).outer,d(L,1).outer]},flip:()=>fh(i,{reverse:!e})}}var ys={length:1500,taper:60,segments:[{from:0,type:"2x3",label:"Stockholm, Essingeleden \u2013 Hjulsta",km:[0,20]},{from:90,type:"2x2",label:"Hjulsta \u2013 Enk\xF6ping \u2013 V\xE4ster\xE5s \u2013 Arboga",km:[20,155]},{from:575,type:"1x1",label:"\xD6rebro \u2013 Karlskoga \u2013 Karlstad \u2013 \xC5rj\xE4ng, tunnel",km:[155,400]},{from:925,type:"2+1",label:"\xC5rj\xE4ng, 2+1",km:[400,425]},{from:1010,type:"1+2",label:"T\xF6cksfors, 2+1 altern\xE9e",km:[425,440]},{from:1080,type:"1x1",label:"Fronti\xE8re Morokulien \u2013 \xD8rje",km:[440,455]},{from:1180,type:"2x2",label:"\xD8rje \u2013 Askim \u2013 Vinterbro (E18 neuve)",km:[455,505]},{from:1460,type:"2x3",label:"Vinterbro \u2013 Oslo, Mosseveien",km:[505,520]}],accesses:[{from:744,to:772,side:1,kind:"stop"},{from:728,to:756,side:-1,kind:"stop"},{from:1119,to:1147,side:1,kind:"stop"},{from:1103,to:1131,side:-1,kind:"stop"}],aux:[{dir:1,from:255,to:345,kind:"exit",taper:40},{dir:1,from:423,to:500,kind:"entry",taper:40},{dir:-1,from:406,to:496,kind:"exit",taper:40},{dir:-1,from:251,to:328,kind:"entry",taper:40},{dir:1,from:1200,to:1285,kind:"exit",taper:40},{dir:1,from:1355,to:1430,kind:"entry",taper:40},{dir:-1,from:1355,to:1440,kind:"exit",taper:40},{dir:-1,from:1210,to:1285,kind:"entry",taper:40}],ramps:[{dir:1,kind:"exit",gore:345,length:25,offset:12},{dir:1,kind:"entry",gore:423,length:25,offset:12},{dir:-1,kind:"exit",gore:406,length:25,offset:12},{dir:-1,kind:"entry",gore:328,length:25,offset:12},{dir:1,kind:"exit",gore:1285,length:30,offset:14,rise:5},{dir:1,kind:"entry",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"exit",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"entry",gore:1285,length:30,offset:14,rise:5}],pads:[{dir:1,from:370,to:398,offset:12,kind:"rest",label:"Rastplats"},{dir:-1,from:353,to:381,offset:12,kind:"rest",label:"Rastplats"}],crossings:[{s:1320,width:9,rise:5,extent:60,label:"Askim"}],stops:[{s:383,reverse:367,handling:"aire de repos de l'autoroute 2\xD72, des deux c\xF4t\xE9s"},{s:758,reverse:742,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1133,reverse:1117,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1508,reverse:1508,handling:"arriv\xE9e"}],tunnel:{from:812,to:884},signs:[{s:150,dir:1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:640,dir:-1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:1190,dir:1,kind:"exit",text:"Askim",sub:"E18"},{s:1450,dir:-1,kind:"exit",text:"Askim",sub:"E18"}]};var pp={low:{factor:.5,cap:8},high:{factor:1,cap:16},ultra:{factor:1.3,cap:20}},or=420,ar=160,cy=.05,uy=[4.1,4.6,4.8,5.2,5.6,5.4];function mp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gp({layout:i,seed:e=1,profile:t="high"}){let n=pp[t]||pp.high,s=mp(e),r=[],o=1,a={id:0,dir:1,s:0,v:0,len:4.4,lane:0,target:null,state:"road",player:!0},c=null,l=0,u={1:0,"-1":0},h=new Map,d={laneChanges:0,overtakes:0,merges:0,exits:0,spawned:0,despawned:0,clamps:0,pushes:0,rampHolds:0,resets:0},f=(w,M)=>w.state==="road"&&(w.lane===M||w.target===M),g=(w,M)=>(M.s-w.s)*w.dir-(w.len+M.len)/2,x=w=>w/3.6;function m(w,M,W){return w=Math.min(i.length,Math.max(0,w)),W<0?i.auxAt(w,M)>.55:i.lanes(w,M)>=W+1}function p(w,M){for(let W=0;W<=160;W+=8)if(!m(w.s+w.dir*W,w.dir,M))return W;return 1/0}function A(w,M){let W=null,O=1/0;for(let C of[a,...r]){if(C===w||C.dir!==w.dir||!f(C,M))continue;let k=g(w,C);(C.s-w.s)*w.dir>0&&k<O&&(O=k,W=C)}return{b:W,g:O}}function y(w,M){let W=null,O=1/0;for(let C of[a,...r]){if(C===w||C.dir!==w.dir||!f(C,M))continue;let k=g(C,w);(w.s-C.s)*w.dir>0&&k<O&&(O=k,W=C)}return{b:W,g:O}}function _(w,M,W,O){let C=3+Math.max(0,w*1.2+w*O/(2*Math.sqrt(3.5)));return 1.4*(1-(w/Math.max(1,M))**4-(C/Math.max(.1,W))**2)}function D(w,M,W){if(!m(w.s,w.dir,M))return!1;if(M===0&&R(w)&&w.v<a.v*.9){let J=y(w,0).g,ae=a.v-w.v;if(J<8+ae*ae/6)return!1}let O=A(w,M),C=y(w,M),k=W?4:Math.max(10,.7*w.v),X=C.b?C.b.player?5+.6*C.b.v+Math.max(0,C.b.v-w.v)*4:W?3+.5*C.b.v:Math.max(10,C.b.v*1.1+(C.b.v-w.v)*2):0;return O.g>=k&&C.g>=X}function N(w,M){let W=y(w,M);!W.b||W.b.player||W.g>=40||R(W.b)||(W.b.yieldT=2,W.b.yieldV=Math.max(8,w.v*.9))}function R(w){return w.dir>0&&w.s>a.s&&w.s-a.s<250}function L(w,M,W){w.target=M,w.x=0,w.dur=W?2.2:3.2,w.cool=2,d.laneChanges++}function v(w,M,W,O={}){let C=Math.floor(s()*6),k=i.section(Math.min(i.length,Math.max(0,M))),X={id:o++,dir:w,s:M,lane:W,target:null,x:0,len:uy[C],model:C,state:"road",cool:s()*2,u:0,yaw:0,rise:0,...O};if(X.vScale=.88+s()*.24,X.v=O.v??x(k.speed)*X.vScale,X.exitRamp=null,X.state==="road"&&s()<.35){let J=i.ramps.find(ae=>ae.kind==="exit"&&ae.dir===w&&(ae.gore-M)*w>120);J&&(X.exitRamp=J.id)}return d.spawned++,X}function S(w,M,W,O=30){for(let C of[a,...r])if(C.dir===w&&f(C,W)&&Math.abs(C.s-M)<O)return!1;return!0}function T(w){let M=0;for(let W=-ar;W<=or;W+=60)M+=i.section(Math.min(i.length,Math.max(0,a.s+W))).density;return M/=Math.floor((or+ar)/60)+1,M*((or+ar)/1e3)*n.factor}function z(w,M){let W=r.filter(J=>J.dir===w).length;if(r.length>=n.cap||W>=T(w))return;let O;if(M?O=a.s-ar+20+s()*(or+ar-40):w<0||s()<.25?O=a.s+or-10-s()*30:O=a.s-ar+10,O<5||O>i.length-5)return;let C=[];for(let J=0;J<i.lanes(O,w);J++)[40,80,120,160].every(ae=>m(O+w*ae,w,J))&&C.push(J);if(!C.length)return;let k=C[Math.floor(s()*C.length)];if(!S(w,O,k,35))return;let X=v(w,O,k);!M&&w>0&&O<a.s&&(X.v=Math.max(X.v,a.v*1.15+2)),w>0&&k===0&&O>a.s&&(X.v=Math.max(X.v,a.v)),w>0&&k===0&&O<a.s&&(X.v=Math.min(X.v,a.v+Math.sqrt(6*Math.max(0,a.s-O-12)))),r.push(X)}function I(w){for(let M of i.ramps){if(M.kind!=="entry")continue;let W=M.at(0);if(Math.abs(W.s-a.s)>or)continue;let O=(h.get(M.id)||0)-w;h.set(M.id,O),!(O>0||r.length>=n.cap)&&(h.set(M.id,(5+s()*6)/n.factor),!r.some(C=>C.state==="ramp"&&C.ramp===M.id&&C.p<25)&&r.push(v(M.dir,W.s,-1,{state:"ramp",ramp:M.id,p:0,v:14})))}}function P(w,M){r=[],s=mp(e+Math.round(w)),a.s=w,a.v=M,d.resets++;for(let W=0;W<60;W++)z(W%2?1:-1,!0);F()}function U(w){l+=w;for(let M of r){if(M.state!=="road")continue;if(M.target!==null){M.x+=w/M.dur,M.x>=1&&(M.lane=M.target,M.target=null,M.x=0);continue}if(M.cool-=w,M.cool>0)continue;M.cool=.5;let W=M.lane,O=x(i.section(M.s).speed)*M.vScale,C=M.exitRamp!==null?i.ramps[M.exitRamp]:null,k=C?(C.gore-M.s)*M.dir:1/0;if(C&&k<0&&(M.exitRamp=null),W===-1&&!(C&&k>0)){D(M,0,!0)?(L(M,0,!0),d.merges++):N(M,0);continue}if(C&&k<400&&k>0){W>0&&D(M,W-1,!0)?L(M,W-1,!0):W===0&&m(M.s,M.dir,-1)&&p(M,-1)>M.v*2.2+6&&D(M,-1,!0)&&L(M,-1,!0),M.target===null&&W>=0&&k<M.v*3+8&&(M.exitRamp=null);continue}if(W>0&&p(M,W)<150){D(M,W-1,!0)?L(M,W-1,!0):N(M,W-1);continue}let X=A(M,W),J=W+1;if(X.b&&X.g<60&&(X.b.player?X.b.v<O-1:X.b.v<O-1.5)&&m(M.s+M.dir*120,M.dir,J)&&p(M,J)>150&&D(M,J,!1)){L(M,J,!1),d.overtakes++;continue}W>0&&p(M,W-1)>150&&A(M,W-1).g>Math.max(70,M.v*3)&&D(M,W-1,!1)&&L(M,W-1,!1)}for(let M of r){let W;if(M.state==="ramp"){let O=i.ramps[M.ramp],C=1/0,k=0;for(let X of r)X!==M&&X.state==="ramp"&&X.ramp===M.ramp&&X.p>M.p&&X.p-M.p-(M.len+X.len)/2<C&&(C=X.p-M.p-(M.len+X.len)/2,k=M.v-X.v);if(O.kind==="entry"&&!S(M.dir,O.gore,-1,12)){let X=O.length-M.p-M.len/2;X<C&&(C=X,k=M.v)}W=_(M.v,O.kind==="exit"?14:22,C,k)}else{let O=x(i.section(Math.min(i.length,Math.max(0,M.s))).speed)*M.vScale,C=M.dir>0?Math.max(O,a.v*(1.05+.5*(M.vScale-.88))):O;M.lane===-1&&M.target===null&&M.exitRamp!==null&&(C=16),M.yieldT>0&&(M.yieldT-=w,C=Math.min(C,M.yieldV)),W=2;for(let k of M.target===null?[M.lane]:[M.lane,M.target]){let X=A(M,k);X.b?W=Math.min(W,_(M.v,C,X.g,M.v-X.b.v)):W=Math.min(W,_(M.v,C,1/0,0));let J=k===-1&&M.exitRamp!==null,ae=M.target!==null&&k===M.lane;if(!J&&!ae){let Q=p(M,k);Q<160&&(W=Math.min(W,_(M.v,C,Math.max(.1,Q-M.len/2-2),M.v)))}}}M.acc=Math.max(-8,Math.min(2,W))}for(let M of r){if(M.v=Math.max(0,M.v+M.acc*w),M.dir>0&&M.state==="road"&&f(M,0)&&M.s>a.s&&M.v<a.v*1.02){let W=M.s-a.s-(M.len+a.len)/2,O=6+(a.v-M.v)**2/6;if(W<O)M.v=a.v*1.02;else if(R(M)){let C=A(M,0),k=C.b?C.b.v+Math.max(0,C.g-4)/2:1/0;M.v=Math.max(M.v,Math.min(a.v*1.02,M.v+4*w,k))}}M.state==="ramp"?M.p+=M.v*w:M.s+=M.dir*M.v*w}for(let M of r)if(M.state==="road"&&M.exitRamp!==null&&M.lane===-1&&M.target===null){let W=i.ramps[M.exitRamp];(M.s-W.gore)*M.dir>=0&&(Object.assign(M,{state:"ramp",ramp:W.id,p:(M.s-W.gore)*M.dir}),d.exits++)}else if(M.state==="ramp"){let W=i.ramps[M.ramp];W.kind==="entry"&&M.p>=W.length&&(S(M.dir,W.gore,-1,M.len+6)?Object.assign(M,{state:"road",s:W.gore,lane:-1,target:null,cool:.3}):(M.p=W.length-.01,M.v=0))}for(let M of[1,-1]){let W=[a,...r].filter(O=>O.dir===M&&O.state==="road").sort((O,C)=>(C.s-O.s)*M);for(let O of W)if(!O.player){for(let C of W)if(!(C===O||(C.s-O.s)*M<0)){for(let k of O.target===null?[O.lane]:[O.lane,O.target])if(f(C,k)&&g(O,C)<1){if(C.player&&O.dir>0&&O.s<C.s){O.s=C.s-M*((O.len+C.len)/2+1),O.v=Math.min(O.v,C.v),d.clamps++;continue}if(C.player)continue;O.s=C.s-M*((O.len+C.len)/2+1),O.v=Math.min(O.v,C.v),d.clamps++}}}if(M>0){let O=a;for(let C of W.filter(k=>!k.player&&f(k,0)&&k.s>=a.s-.5).reverse()){if(g(O,C)>=1.5)break;C.s=O.s+(C.len+O.len)/2+1.5,C.v=Math.max(C.v,O.v),d.pushes++,O=C}}for(let O of i.ramps){let C=r.filter(k=>k.state==="ramp"&&k.ramp===O.id).sort((k,X)=>X.p-k.p);for(let k=1;k<C.length;k++)C[k-1].p-C[k].p-(C[k-1].len+C[k].len)/2<1&&(C[k].p=C[k-1].p-(C[k-1].len+C[k].len)/2-1,C[k].v=Math.min(C[k].v,C[k-1].v),d.rampHolds++)}}r=r.filter(M=>{let W=M.state==="ramp"?i.ramps[M.ramp].kind==="exit"&&M.p>=i.ramps[M.ramp].length:M.s<a.s-ar-40||M.s>a.s+or+40||M.s<0||M.s>i.length;return W&&d.despawned++,!W});for(let M of[1,-1])u[M]-=w,u[M]<=0&&(u[M]=.4,z(M,!1));I(w)}function F(){for(let w of r){if(w.state==="ramp"){let C=i.ramps[w.ramp].at(Math.min(w.p,i.ramps[w.ramp].length)),k=i.ramps[w.ramp].at(Math.min(w.p+1,i.ramps[w.ramp].length));w.s=C.s,w.u=C.u,w.rise=C.rise;let X=k.s-C.s,J=k.u-C.u;Math.abs(X)+Math.abs(J)>.001?(w.ts=X,w.tu=J):(w.ts=w.dir,w.tu=0);continue}let M=i.section(Math.min(i.length,Math.max(0,w.s))),W=i.laneU(M,w.dir,w.lane);w.u=w.target===null?W:W+(i.laneU(M,w.dir,w.target)-W)*rr(0,1,w.x),w.rise=0;let O=w.target===null?0:(i.laneU(M,w.dir,w.target)-W)*6*w.x*(1-w.x)/w.dur;w.ts=w.dir,w.tu=O/Math.max(3,w.v)}}return{stats:d,get vehicles(){return r},get player(){return a},update(w,M){let W=c===null||M<=0?a.v:Math.max(0,(w-c)/M),O=c!==null&&(Math.abs(w-c)>200||M>5||M<=0&&Math.abs(w-c)>.5||W>400);if(c!==null&&M<=0&&!O)return F(),r;if(c===null||O)return c=w,P(w,W||20),r;let C=c;a.v=W,c=w;let k=Math.min(40,Math.ceil(M/cy));for(let X=0;X<k;X++)a.s=C+(w-C)*(X+1)/k,U(M/k);return F(),r},reset:P}}function xp(i,e,t,n,s=9){for(let o=e;o<=t;o+=2){let a=i.section(Math.min(t,o));if(a.type!=="1x1"||a.k>.001&&a.k<.999)return{supported:!1,reason:`profil ${a.type}${a.k>.001&&a.k<.999?" (transition)":""} \xE0 s = ${Math.round(o)}`};if(a.auxF>0||a.auxB>0)return{supported:!1,reason:`voie auxiliaire \xE0 s = ${Math.round(o)}`}}for(let o of i.ramps){let a=Math.min(o.at(0).s,o.at(o.length).s);if(Math.max(o.at(0).s,o.at(o.length).s)>e&&a<t)return{supported:!1,reason:"rampe d'\xE9changeur"}}let r=i.accesses.filter(o=>o.to>e&&o.from<t).map(({from:o,to:a,side:c})=>({from:o,to:a,side:c}));return{supported:!0,start:e,end:t,extent:s,sample:n,accesses:r}}function hy(i){let e=i.from==="oslo";if(i.pump==null)return ys;let t=e?-1:1,n=e?ys.length-i.pump:i.pump,s=(l,u)=>l<n+50&&u>n-50,r=l=>[l.gore-(l.kind==="exit"?0:l.length),l.gore+(l.kind==="exit"?l.length:0)].map((u,h,d)=>l.dir>0?u:2*l.gore-d[1-h]),o=l=>l.kind==="exit"==l.dir>0?l.to:l.from,a=ys.aux.filter(l=>!(l.dir===t&&s(l.from,l.to))),c=ys.ramps.filter(l=>!(l.dir===t&&s(...r(l))));return c=c.filter(l=>a.some(u=>u.dir===l.dir&&u.kind===l.kind&&o(u)===l.gore)),a=a.filter(l=>c.some(u=>u.dir===l.dir&&u.kind===l.kind&&o(l)===u.gore)),{...ys,aux:a,ramps:c}}function _p(i,e,t,n){let s=i.from==="oslo",r=fh(hy(i),{reverse:s});i.pump!=null&&r.accesses.push({from:i.pump-38,to:i.pump+38,side:1}),["peage","parking"].includes(i.game)&&r.accesses.push({from:1496,to:1520,side:1});let o=gp({layout:r,profile:e,seed:i.seed}),a=hh();a.surface.dispose(),a.surface=t;let c=[ys.tunnel.from,ys.tunnel.to],u=dp({layout:r,profile:e,materials:a,sample:n,terrain:32,avoid:(g,x)=>Math.abs(g-548)<10||g>c[0]-12&&g<c[1]+12||x>0&&[383,758,1133,1508].some(m=>Math.abs(g-m-8)<22)||x>0&&i.pump!=null&&Math.abs(g-i.pump)<46}),h=(g,x=1)=>r.side(r.section(g),x).paved,d=r.ramps.map(g=>{let x=g.at(0),m=g.at(g.length);return[Math.min(x.s,m.s)-5,Math.max(x.s,m.s)+5]});for(let g of r.pads)d.push([g.from-5,g.to+5]);function f(g,x){if(d.some(([m,p])=>g>=m&&g<=p))return 31;for(let m of r.accesses)if(m.side*x>0&&g>=m.from-8&&g<=m.to+8)return h(g,m.side)+13;return r.extent(g)[x<0?0:1]}return{layout:r,traffic:o,edge:h,reserve:f,blocked(g,x,m=2){return Math.abs(x)<f(g,x)+m||r.crossings.some(p=>Math.abs(g-p.s)<p.width/2+m&&Math.abs(x)<p.extent+m)},mount(g,x,m){let p=xp(r,x,x+100,n,32);if(p.supported)return m.extent=32,m.accesses=p.accesses,!1;let A=u.sector(x,x+100),y=A.getObjectByName("surface"),_=y.geometry,{uv:D,roadInfo:N}=_.attributes,R=new Float32Array(D.count*4),L,v;for(let T=0;T<D.count;T++){let z=D.getX(T),I=D.getY(T);I!==L&&(v=r.section(I),L=I);let P=r.side(v,z<0?-1:1);R[4*T]=(P.regular-Math.abs(z))/v.lane,R[4*T+1]=v.lane,R[4*T+2]=N.getX(T)===Bt.deck?1:m.shade(I,z),R[4*T+3]=m.shore(I,z)}_.setAttribute("roadMask",new Vt(R,4)),_.deleteAttribute("color"),y.receiveShadow=e!=="low";let S=A.getObjectByName("equipment");return S&&(S.castShadow=e!=="low"),g.add(A),!0},dispose(){u.dispose(),a.marking.dispose(),a.equipment.dispose()}}}function vp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new St,l=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}c.setIndex(h)}for(let u in r){let h=yp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let x=0;x<o[u].length;++x)f.push(o[u][x][d]);let g=yp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function yp(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Vt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function dh(i,e){if(e===zu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===qr||e===aa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===qr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ms=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new vh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new Dh(t)}),this.register(function(t){return new Uh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Xi.extractUrlBase(e);o=Xi.resolveURL(l,this.path)}else o=Xi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ys(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===wp){try{o[vt.KHR_BINARY_GLTF]=new Nh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Gh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new _h;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Fh(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new Oh;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new Bh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function fy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xh=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ge(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],jt);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new di(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Qo(u),l.distance=h;break;case"spot":l=new jo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ci(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},_h=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},yh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},vh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},Mh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},Eh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ah=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ih=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ph=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Lh=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Dh=class{constructor(e){this.name=vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Uh=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==jn.TRIANGLES&&l.mode!==jn.TRIANGLE_STRIP&&l.mode!==jn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new ct,m=new Y,p=new Ln,A=new Y(1,1,1),y=new ds(g.geometry,g.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&A.fromBufferAttribute(c.SCALE,_),y.setMatrixAt(_,x.compose(m,p,A));for(let _ in c)if(_==="_COLOR_0"){let D=c[_];y.instanceColor=new li(D.array,D.itemSize,D.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,c[_]);Xt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},wp="glTF",ua=12,Mp={JSON:1313821514,BIN:5130562},Nh=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ua),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ua,r=new DataView(e,ua),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Mp.JSON){let l=new Uint8Array(e,ua+o,a);this.content=n.decode(l)}else if(c===Mp.BIN){let l=ua+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=zh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=zh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=eo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,jt,d)})})}},Oh=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bh=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},bc=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,A=1-m,y=p-d+h;for(let _=0;_!==a;_++){let D=o[x+_+a],N=o[x+_+c]*u,R=o[g+_+a],L=o[g+_]*u;r[_]=A*D+y*N+m*R+p*L}return r}},dy=new Ln,kh=class extends bc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return dy.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},eo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:pn,9729:Wt,9984:Ll,9985:Gr,9986:Qs,9987:$n},Sp={33071:Yn,33648:Ir,10497:$t},ph={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},zh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},vs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},py={CUBICSPLINE:void 0,LINEAR:Bs,STEP:Os},mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function my(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function lr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ci(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function gy(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function xy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _y(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gh(t.attributes):e=i.indices+":"+gh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+gh(i.targets[n]);return e}function gh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Vh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yy(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var vy=new ct,Gh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new fy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Jn(this.options.manager):this.textureLoader=new ea(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return lr(r,a,s),Ci(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Xi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ph[s.type],a=eo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Vt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=ph[s.type],l=eo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),A="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(A);y||(x=new l(a,p*f,s.count*f/u),y=new Fr(x,f/u),t.cache.add(A,y)),m=new Or(y,c,d%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new Vt(x,c,g);if(s.sparse!==void 0){let p=ph.SCALAR,A=eo[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,D=new A(o[1],y,s.sparse.count*p),N=new l(o[2],_,s.sparse.count*c);a!==null&&(m=new Vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,L=D.length;R<L;R++){let v=D[R];if(m.setX(v,N[R*c]),c>=2&&m.setY(v,N[R*c+1]),c>=3&&m.setZ(v,N[R*c+2]),c>=4&&m.setW(v,N[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=bp[d.magFilter]||Wt,u.minFilter=bp[d.minFilter]||$n,u.wrapS=Sp[d.wrapS]||$t,u.wrapT=Sp[d.wrapT]||$t,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==Wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Gt(x);m.needsUpdate=!0,d(m)}),t.load(Xi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Ci(h,o),h.userData.mimeType=o.mimeType||yy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new kr,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new ms,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return hi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let h=s[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let u=r.alphaMode||mh.OPAQUE;if(u===mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===mh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==kt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let h=r.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],jt)}return r.emissiveTexture!==void 0&&o!==kt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ci(h,r),t.associations.set(h,{materials:e}),r.extensions&&lr(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Tp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=_y(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Tp(new St,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?my(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,A=l[f];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Po(x,A):new Ht(x,A),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===jn.TRIANGLE_STRIP?p.geometry=dh(p.geometry,aa):m.mode===jn.TRIANGLE_FAN&&(p.geometry=dh(p.geometry,qr));else if(m.mode===jn.LINES)p=new Gs(x,A);else if(m.mode===jn.LINE_STRIP)p=new Vs(x,A);else if(m.mode===jn.LINE_LOOP)p=new Do(x,A);else if(m.mode===jn.POINTS)p=new Uo(x,A);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&xy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ci(p,r),m.extensions&&lr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&lr(s,h[0],r),h[0];let d=new gt;r.extensions&&lr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(fn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Js(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ci(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ct;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Lo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,A=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",A)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,_=d.length;y<_;y++){let D=d[y],N=f[y],R=g[y],L=x[y],v=m[y];if(D===void 0)continue;D.updateMatrix&&D.updateMatrix();let S=n._createAnimationTracks(D,N,R,L,v);if(S)for(let T=0;T<S.length;T++)p.push(S[T])}let A=new Ko(r,void 0,p);return Ci(A,s),A})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,vy)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Br:l.length>1?u=new gt:l.length===1?u=l[0]:u=new Xt,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ci(u,r),r.extensions&&lr(n,u,r),r.matrix!==void 0){let h=new ct;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new gt;n.name&&(r.name=s.createUniqueName(n.name)),Ci(r,n),n.extensions&&lr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Tn||d instanceof Gt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];vs[r.path]===vs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(vs[r.path]){case vs.weights:l=Ti;break;case vs.rotation:l=wi;break;case vs.translation:case vs.scale:l=Ei;break;default:n.itemSize===1?l=Ti:l=Ei;break}let u=s.interpolation!==void 0?py[s.interpolation]:Bs,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+vs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Vh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof wi?kh:bc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function My(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new Y(c[0],c[1],c[2]),new Y(l[0],l[1],l[2])),a.normalized){let u=Vh(eo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new Y,c=new Y;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Vh(eo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=zh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ci(i,e),My(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?gy(i,e.targets,t):i})}var by=new URL("models/",document.currentScript?.src||document.baseURI),Sy=new Set(["citadine","course","poidslourd"]);function Hh(i){let e=new Set;i?.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))}),i?.removeFromParent(),e.forEach(t=>t.dispose())}function Ty(i,e){let t=i.name,n=["Steel","Paint","Glass"].includes(t),s=new Vi({name:t,side:i.side,color:t==="Paint"?e:i.color,specular:n?7829367:1513239,shininess:n?58:14,emissive:t==="Tail"?12651016:t==="Light"?1579547:0});return n&&(s.onBeforeCompile=r=>{r.uniforms.coat={value:t==="Glass"?.29:t==="Steel"?.32:.135},r.fragmentShader=`uniform float coat;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 r=reflect(-normalize(vViewPosition),normal);
     float skyline=smoothstep(-.09,.22,r.y);
     float panel=smoothstep(.88,.97,cos(11.*r.x+2.*r.y))*smoothstep(.2,.48,r.y);
     vec3 sky=mix(vec3(.015,.021,.033),vec3(.29,.44,.62),skyline);
     float edge=1.-abs(dot(normalize(vViewPosition),normal));
     outgoingLight=mix(outgoingLight,sky+vec3(panel)*.43,coat*(.42+.5*edge));
     #include <opaque_fragment>
   `)}),s}function Ep(){let i,e,t=[],n,s;function r(){e?.abort(),e=null,Hh(i),i=null,t=[],s=null}async function o(a,c,l){if(r(),!Sy.has(a))return;let u=e=new AbortController;n=performance.now();let h;try{let d=await fetch(new URL(a+".glb",by),{signal:u.signal});if(!d.ok)throw Error(d.status);let f=await d.arrayBuffer();if(u.signal.aborted)return;if(h=(await new Ms().parseAsync(f,"")).scene,u.signal.aborted){Hh(h);return}let g=h.children.filter(m=>m.name.startsWith("Wheel"));if(g.length!==(a==="poidslourd"?6:4))throw Error("Essieux incomplets");let x=new Map;h.traverse(m=>{if(!m.isMesh)return;let p=m.material;x.has(p)||x.set(p,Ty(p,c)),m.material=x.get(p)}),x.forEach((m,p)=>p.dispose()),i=h,t=g,s=performance.now()-n,l(h)}catch(d){if(u.signal.aborted)return;Hh(h),i=null,t=[],console.warn("Mod\xE8le de repli",a,d)}}return{select:o,spin(a){for(let c of t)c.rotation.x=-a/c.position.y},stats:()=>({format:i?"glb":"procedural",loadMs:s,wheels:t.length,rotation:t[0]?.rotation.x}),dispose(){r()}}}function Ap({garage:i,scene:e,car:t,mesh:n,tex:s,basic:r,lit:o,batch:a}){let c=new gt,l=new gt;e.add(l,c);let u=new gt;c.add(u),u.add(t);let h=(g,x,m,p,A)=>{let y=n(new dt(m,p),x,g,0,A,0);return y.rotation.x=-Math.PI/2,y},d=r(16777215,s(256,256,g=>{let x=g.createRadialGradient(128,128,34,128,128,128);for(let[m,p]of[[0,"#020611fa"],[.58,"#020611ba"],[1,"#02061100"]])x.addColorStop(m,p);g.fillStyle=x,g.fillRect(0,0,256,256)}));d.transparent=!0,d.depthWrite=!1,h(c,d,3.55,6.35,.014);let f=r(16777215,s(768,768,g=>{g.fillStyle=i?"#37495b":"#676969",g.fillRect(0,0,768,768);let x=29,m=()=>(x=x*16807%2147483647)/2147483647;for(let p=0;p<85e3;p++)g.fillStyle=p%2?"#ffffff1c":"#00000023",g.fillRect(m()*768,m()*768,2,1.4);if(!i){for(let A of[256,504])g.fillStyle="#ece7cf",g.fillRect(A,141,8,486),g.fillStyle="#edb948",g.fillRect(A-16,141,40,9);let p=g.createRadialGradient(384,384,220,384,384,380);p.addColorStop(0,"#000"),p.addColorStop(1,"#0000"),g.globalCompositeOperation="destination-in",g.fillStyle=p,g.fillRect(0,0,768,768)}}));if(!i)f.transparent=!0,h(c,f,10,10,0).renderOrder=-3;else{let g=r(12972031),x=r(16761667),m=o(1978438);e.background=new Ge(1385268),h(l,m,28,28,-.19);let p=r(16777215,s(512,512,y=>{let _=y.createLinearGradient(0,0,0,512);for(let[D,N]of[[0,"#07152b"],[.32,"#456285"],[.9,"#15263b"],[1,"#657f96"]])_.addColorStop(D,N);y.fillStyle=_,y.fillRect(0,0,512,512);for(let D=0;D<512;D+=64)y.fillStyle="#081623",y.fillRect(D,0,3,512);y.fillStyle="#fff",y.fillRect(0,453,512,3),y.fillStyle="#d2edff",y.fillRect(10,45,5,337)}));p.map.repeat.x=8,n(new Qt(10,10,6,64,1,!0),p,l,0,2.8),n(new Qt(3.43,3.51,.18,80),m,c,0,-.1),n(new Oo(3.42,80),f,c).rotation.x=-Math.PI/2;for(let[y,_,D]of[[3.46,-.07,g],[3.22,.005,x],[3.1,.005,g],[4.4,-.18,g],[6,-.18,g]])n(new Yo(y-.026,y,100),D,y>4?l:c,0,_).rotation.x=-Math.PI/2;for(let y=0;y<48;y++){let _=y*Math.PI/24;n(new Dn(.035,.01,.12),y%4?g:x,c,3.3*Math.sin(_),0,3.3*Math.cos(_)).rotation.y=_}a(l);let A=new di(12444671,1.6);A.position.set(-4,3,-4),e.add(A)}return{turn:c,mount:u}}function Rp(i,{mesh:e,lit:t,shade:n,batch:s}){let r=new gt,o=new gt,a=new gt,c=t(2241355),l=t(2649270),u=t(13207902),h=t(15220290),d=t(16774879),f=t(16760376),g=t(12175058),x=(N,R,L,v,S,T,z,I)=>{let P=e(new ui(1,16,12),R,N,L,v,S);return P.scale.set(T,z,I),P},m=(N,R,L)=>new Y(N,R,L),p=m(0,1,0);function A(N,R,L){N.position.lerpVectors(R,L,.5),N.scale.y=R.distanceTo(L),N.quaternion.setFromUnitVectors(p,L.clone().sub(R).normalize())}function y(N,R,L,v,S){let T=e(new Qt(L*.88,L,1,10),R,N);return v&&A(T,m(...v),m(...S)),T}if(i){for(let S of[-.57,.57]){e(new Kn(.322,.029,9,36),c,o,0,.35,S).rotation.y=Math.PI/2;for(let T=0;T<8;T++){let z=T*Math.PI/4;y(o,g,.006,[0,.35,S],[0,.35+Math.sin(z)*.32,S+Math.cos(z)*.32])}}let N=[0,.35,.57],R=[0,.88,.13],L=[0,.34,0],v=[0,.85,-.44];for(let[S,T]of[[N,R],[N,L],[R,L],[R,v],[L,v],[v,[0,.35,-.57]],[v,[0,1.02,-.48]]])y(o,h,.028,S,T);y(o,c,.027,[-.34,1.02,-.48],[.34,1.02,-.48]),x(o,c,0,.89,.13,.14,.05,.17),x(o,h,0,.78,.42,.06,.045,.04)}e(new dt(2.4,i?3.8:2.1),n,o,.07,.057,.16).rotation.x=-Math.PI/2,s(o),r.add(o),x(a,l,0,.26,0,.207,.335,.15),x(a,u,0,.6,0,.08,.105,.08),x(a,u,0,.74,0,.148,.173,.155),x(a,c,0,.783,.045,.154,.147,.14),x(a,i?f:h,0,.86,0,.176,.107,.194),x(a,i?f:h,0,.83,-.129,.161,.025,.128),x(a,h,0,.285,.148,.175,.229,.095),x(a,f,0,.219,.204,.145,.116,.058),x(a,d,0,.245,.262,.074,.013,.008);for(let N of[-.137,.137])x(a,c,N,.34,.102,.018,.196,.042);s(a),r.add(a);let _=[-1,1].map(N=>({side:N,thigh:y(r,c,.094),shin:y(r,l,.068),foot:x(r,d,0,0,0,.081,.061,.14),sleeve:y(r,l,.072),arm:y(r,u,.049),hand:x(r,u,0,0,0,.056,.06,.057)}));function D(N){let R=N*(i?1.42:4.65),L=(i?.98:.89)+.024*Math.sin(2*R);a.position.set(0,L,i?.13:0),a.rotation.x=i?-.49:-.04,a.rotation.y=.07*Math.cos(R);for(let v of _){let S=v.side,T=R+(S<0?Math.PI:0),z=S*.116,I=i?m(z,.416+.17*Math.sin(T),.17*Math.cos(T)):m(z,.091+.16*Math.max(0,Math.sin(T)),.3*Math.cos(T)),P=m(z,L,i?.13:0),U=P.clone().lerp(I,.5),F=Math.sqrt(Math.max(.003,.438**2-P.distanceToSquared(I)/4));U.addScaledVector(m(0,P.z-I.z,I.y-L).normalize(),F),A(v.thigh,P,U),A(v.shin,U,I),v.foot.position.copy(I),v.foot.position.z-=.055;let w=m(S*.18,L+.416,i?-.09:0),M=m(S*.269,L+.175,i?-.23:-.16*Math.cos(T)),W=i?m(S*.291,1.02,-.48):m(S*.236,L-.041,-.11-.27*Math.cos(T));A(v.sleeve,w,M),A(v.arm,M,W),v.hand.position.copy(W)}}return{root:r,pose:D,bike:i,local:!0}}var ha=new Y;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ha.copy(e),ha[n]=0,ha.normalize();let l=.5*o/(o+a),u=1-ha.angleTo(i)/c;return Math.sign(ha[t])===1?u*l:a/(o+a)+l+l*(1-u)}var bs=class i extends Dn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Y,l=new Y,u=new Y(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=h.length/6,x=new Y,m=.5/o;for(let p=0,A=0;p<h.length;p+=3,A+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),f[A+0]=Qn(x,l,"z","y",r,n),f[A+1]=1-Qn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[A+0]=1-Qn(x,l,"z","y",r,n),f[A+1]=1-Qn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[A+0]=1-Qn(x,l,"x","z",r,e),f[A+1]=Qn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[A+0]=1-Qn(x,l,"x","z",r,e),f[A+1]=1-Qn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[A+0]=1-Qn(x,l,"x","y",r,e),f[A+1]=1-Qn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[A+0]=Qn(x,l,"x","y",r,e),f[A+1]=1-Qn(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var to=new xs,Xh=!1,Cp=[];to.onStart=()=>Xh=!0;to.onLoad=()=>{Xh=!1,Cp.splice(0).forEach(i=>i())};var da=()=>new Promise(i=>Xh?Cp.push(i):i()),wy=new URL("../../assets/vegetation/",document.currentScript?.src||document.baseURI),pa={pine:{file:"veg_sapin_01",ratio:327/512,alpha:.5},birch:{file:"veg_bouleau_01",ratio:292/512,alpha:.45},flowers:{file:"veg_fleurs_sauvages_01",ratio:256/130,alpha:.4}},Ss=i=>!!i&&i.map==="europe"&&(i.from==="stockholm"&&i.to==="oslo"||i.from==="oslo"&&i.to==="stockholm"),fa=null;function Ip(i,e=4){if(fa)return fa;let t=new Jn(to);fa={};for(let[n,s]of Object.entries(pa)){let r=new kt({color:16777215,side:wt,alphaTest:s.alpha,visible:!1});t.load(new URL(s.file+".webp",wy).href,o=>{o.colorSpace=Tt,o.anisotropy=e,r.map=o,r.visible=!0,r.needsUpdate=!0},void 0,()=>{let o=i[n];o&&o.map&&(r.map=o.map,r.alphaTest=o.alphaTest||.5,r.visible=!0,r.needsUpdate=!0)}),fa[n]=r}return fa}function wc(i,e,t){let n=Math.sin(i*.017+e*1.9+t%97),s=Math.sin(i*.0061+e*.7+t%13);return Math.min(1,Math.max(0,.5+.38*n+.3*s))}var Ey=new URL("../../assets/terrain/",document.currentScript?.src||document.baseURI),Sc=null;function Ts(i=4){if(Sc)return Sc;let e=new Jn(to),t=new Map;function n(o,a){if(!t.has(o)){let l=[];t.set(o,l),e.load(new URL(o+".webp",Ey).href,u=>{u.colorSpace=Tt,u.wrapS=u.wrapT=$t,u.anisotropy=i,t.set(o,u),l.forEach(h=>h(u))},void 0,()=>l.forEach(u=>u(null)))}let c=t.get(o);Array.isArray(c)?c.push(a):a(c)}function s(o,a,c,l=!1){let u=new(l?hn:kt)({color:c,side:wt});return n(o,h=>{h&&(u.map=h,u.color.setHex(a),u.needsUpdate=!0)}),u}function r(o,a,c=!0,l=16777215){let u=new kt({color:l,side:wt,alphaTest:a,visible:!1,polygonOffset:c,polygonOffsetFactor:-1,polygonOffsetUnits:-4});return n(o,h=>{h&&(u.map=h,u.visible=!0,u.needsUpdate=!0)}),u}return Sc={meadow:s("herbe",16777215,6261300),gravel:s("gravier",11643028,9077363),concrete:s("beton",16777215,9276810,!0),concreteDark:s("beton",9211024,6184544,!0),rock:s("roche",16777215,8222833,!0),edgeGravel:r("bord",.35,!0,11643028),edgeGrass:r("lisiere",.35),tufts:r("touffes",.4,!1)},Sc}var Ji={from:812,to:884,top:10};function Pp(i){let e=i<Ji.from?Ji.from-i:i>Ji.to?i-Ji.to:0;if(e>=44)return 0;let t=1-e/44;return t*t*(3-2*t)}function ma(i,e,t,n,s=4){let r=i.geometry.attributes.uv,o=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let a=0;a<6;a++)for(let c=0;c<4;c++){let l=a*4+c;r.setXY(l,r.getX(l)*o[a][0]/s,r.getY(l)*o[a][1]/s)}return i}var Ay=new URL("../../assets/architecture/",document.currentScript?.src||document.baseURI),Tc=null;function Lp(i=2){if(Tc)return Tc;let e=new Jn(to);function t(s,r,o=16777215){let a=new hn({color:r});return e.load(new URL(s+".webp",Ay).href,c=>{c.colorSpace=Tt,c.wrapS=c.wrapT=$t,c.anisotropy=i,a.map=c,a.color.setHex(o),a.needsUpdate=!0}),a}let n=s=>new hn({color:s});return Tc={walls:[{m:t("falun",8666159),size:2.6},{m:t("blanc",14144712),size:2.2},{m:t("ocre",13278034),size:2.6},{m:t("naturel",7823949),size:2.4}],roofs:[{m:t("toit_noir",4342596),size:2.4},{m:t("toit_rouge",8999485),size:2.4}],stone:{m:t("pierre",8683639),size:2.2},render:{m:t("enduit",15131611),size:3},trim:n(15921126),glass:n(2832968)},Tc}function Dp(i,e){let t=i.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,t.getX(n)/e,t.getY(n)/e);return i}var Ry=new URL("../../assets/water/",document.currentScript?.src||document.baseURI),Ki=null,Cy=new Ge(16777215),Wh={day:new Ge(15003377),night:new Ge(2306634),rain:new Ge(11187384)};function qh(i=4){if(Ki)return Ki;let e=new Jn(to);function t(r,o,a,c=!0){return e.load(new URL(r+".webp",Ry).href,l=>{l.colorSpace=Tt,c&&(l.wrapS=l.wrapT=$t),l.anisotropy=i,o.map=l,a!=null&&o.color.setHex(a),o.visible=!0,o.needsUpdate=!0},void 0,void 0),o}let n=(r,o,a)=>t(r,new kt({color:o,side:wt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-a}),16777215),s=t("eau_lac",new kt({color:6125184,transparent:!0,opacity:.9,side:wt}),null);return Ki={water:s,wetSand:n("sable_humide",10391934,2),gravel:n("berge_gravier",5985872,4),rock:n("berge_roche",7040100,6),reeds:t("roseaux",new kt({color:14212296,side:wt,alphaTest:.45,visible:!1}),null,!1),update(r,o={}){let a=o.darkness||0,c=o.cloud||0,l=o.rain||0;s.map&&s.map.offset.set(r*.006%1,r*(.018+.02*l)%1),s.color.copy(Wh.day).lerp(Wh.rain,Math.max(l,c*.5)).lerp(Wh.night,a*.85);let u=1-.5*a-.18*c;for(let h of[Ki.wetSand,Ki.gravel,Ki.rock,Ki.reeds])h.color.copy(h.map?Cy:h.userData.average||=h.color.clone()).multiplyScalar(h===Ki.reeds?.85*u:u)}},Ki}var Iy=new URL("models/trafic/",document.currentScript?.src||document.baseURI),Py=["fourgon","citadine","monospace","berline","pickup","camionnette"],Ly=null;function Dy(i){let e=new Map,t=new Ms,n=s=>{if(s.map)return new hn({map:s.map,side:wt});let r=s.color.getHex();return e.has(r)||e.set(r,new hn({color:s.color,side:wt})),e.get(r)};return Promise.all(Py.map(s=>t.loadAsync(new URL(s+".glb",Iy).href).then(r=>{let o=r.scene;return o.traverse(a=>{if(!a.isMesh)return;let c=a.material,l=c.map?.image;if(i&&l?.width>i){let u=document.createElement("canvas");u.width=u.height=i;let h=u.getContext("2d");h&&(h.drawImage(l,0,0,i,i),c.map.image=u,c.map.needsUpdate=!0)}a.material=n(c),(a.material.map!==c.map||!c.map)&&c.dispose()}),o}).catch(r=>(console.warn("Trafic : mod\xE8le de repli",s,r),null))))}function Up({textureLimit:i,visibleCars:e=()=>1/0,scene:t,mesh:n,box:s,batch:r,lit:o,basic:a,X:c,Y:l,yaw:u,shade:h}){let d=o(1647409),f=a(3491928),g=a(16774847),x=a(16724521),m=[13884127,2315929,16760118,11870776,2774099,15066843].map((D,N)=>{let R=new gt,L=o(D),v=N===5||N===0,S=(T,z,I,P,U,F,w)=>n(new bs(P,U,F,1,w),T,R,0,z,I);S(L,.66,0,1.88,.82,4.2,.19),S(f,1.19,.18,1.72,v?1.06:.68,v?3.62:2.81,.29),S(L,v?1.8:1.52,.23,1.67,.18,v?3.4:2.23,.09),v&&S(L,1.38,.88,1.8,1.13,2.4,.11);for(let T of[-1,1]){for(let z of[-1.34,1.34])n(new Qt(.34,.34,.23,12),d,R,T*.87,.34,z).rotation.z=Math.PI/2;s(R,g,T*.61,.75,-2.1,.48,.14,.05),s(R,x,T*.61,.75,2.1,.48,.17,.05)}return s(R,d,0,.49,-2.11,.94,.18,.04),n(new dt(5,8),h,R,0,.09,0).rotation.x=-Math.PI/2,r(R),t.add(R),R}),p=m.map(D=>D.children.filter(N=>N.material!==h)),A=null;function y(D){D.forEach((N,R)=>{if(!N)return;if(N.userData.lights)return m[R].add(N),void(m[R].userData.model=N);let L=new mn().setFromObject(N),v=L.max.x-L.min.x,S=L.max.y-L.min.y,T=[],z=L.min.y+S*.42,I=L.min.y+S*.54,P=new Y,U=L.max.z,F=L.min.z;N.updateMatrixWorld(!0),N.traverse(w=>{if(!w.isMesh)return;let M=w.geometry.attributes.position;for(let W=0;W<M.count;W++)P.fromBufferAttribute(M,W).applyMatrix4(w.matrixWorld),!(P.y<z||P.y>I||Math.abs(P.x)<v*.12||Math.abs(P.x)>v*.3)&&(U=Math.min(U,P.z),F=Math.max(F,P.z))});for(let[w,M,W]of[[g,U-.015,Math.PI],[x,F+.015,0]])for(let O of[-1,1]){let C=n(new dt(.24,.08),w,N,O*v*.22,(z+I)/2,M);C.rotation.y=W,C.visible=!1,T.push(C)}N.userData.lights=T,N.visible=!1,m[R].add(N),m[R].userData.model=N})}let _=m.map(()=>null);return(D,N,R={},L)=>{if(L){let S=L.filter(T=>T.s>D-12&&T.s<D+235&&T.s<1490).sort((T,z)=>Math.abs(T.s-D)-Math.abs(z.s-D)).slice(0,Math.min(m.length,e()));for(let T=0;T<_.length;T++)S.includes(_[T])||(_[T]=null);for(let T of S)_.includes(T)||(_[_.indexOf(null)]=T)}else _.fill(null);let v=Ss(N);v&&!A&&(A=new Promise(S=>setTimeout(S)).then(da).then(()=>Ly||=Dy(i?.())).then(y)),m.forEach((S,T)=>{let z=S.userData.model,I=!!(v&&z);if(z&&z.visible!==I){z.visible=I;for(let F of p[T])F.visible=!I}if(I)for(let F of z.userData.lights)F.visible=!!(R.night||R.tunnel);if(L){let F=_[T];if(S.visible=!!F,!F)return;let w=F.s,M=(c(w+1)-c(w-1))/2;S.position.set(c(w)+F.u,l(w)+F.rise+.05,-w),S.rotation.set((l(w+1)-l(w-1))*.5*F.ts,Math.atan2(-M*F.ts-F.tu,F.ts),0,"YXZ");return}let P=T<4,U=P?D+((T*104+N.seed%83+52-1.83*D)%416+416)%416-20:D+58+(T-4)*105+19*Math.sin(D/115+T);S.visible=N.map!=="alsace"&&U-D<235&&U<1490,S.visible&&(S.position.set(c(U)+(P?-1.84:1.82),l(U)+.05,-U),S.rotation.set((l(U+1)-l(U-1))*(P?-.5:.5),u(U)+(P?Math.PI:0),0,"YXZ"))})}}function Np({mesh:i,box:e,basic:t,lit:n,tex:s,signs:r,X:o,Y:a,ground:c,waterLevel:l,yaw:u,pilotInfra:h=()=>null,lanes:d=()=>null,tunnelStart:f=()=>812,paved:g=()=>!1}){let x=n(8556956),m=n(12236200),p=n(3622231),A=t(16774588),y=n(1397635),_=n(13055271),D=t(16446167),N=n(6842726);function R(v,S,T,z,I,P,U,F){let w=t(16777215,s(512,128,M=>{M.fillStyle=F,M.fillRect(0,0,512,128),M.strokeStyle="#fff",M.lineWidth=7,M.strokeRect(7,7,498,114),M.fillStyle="#fff",M.font="bold 80px sans-serif",M.textAlign="center",M.fillText(S,256,92,470)}));r.add(w),i(new dt(P,U),w,v,T,z,I)}function L(v,S,T,z,I=!1){let P=new gt;v.add(P);let U=d(),F=U?S===383&&!I?14:U.edge(S)-4:0;P.position.set(o(S)+F,a(S),-S),P.rotation.y=I?0:u(S),P.rotation.x=(a(S+2)-a(S-2))/4;let w=T==="station",M=T==="peage",W=w?"STATION":M?"P\xC9AGE":"P   PARKING",O=I?38:12;if(!g()){let C=[],k=[],X=[];for(let ae=-O;ae<=O;ae+=2){let Q=C.length/3;for(let ue of[4,16])C.push(o(S+ae)+ue,a(S+ae)+.052,-S-ae),X.push(ue,ae);Q&&k.push(Q-2,Q-1,Q,Q-1,Q+1,Q)}let J=new St;J.setAttribute("position",new et(C,3)),J.setAttribute("uv",new et(X,2)),J.setIndex(k),J.computeVertexNormals(),i(J,N,v)}for(let C=0;C<6;C++)e(P,D,12,.07,10-C*4,6,.02,.1);if(w||M){let C=M?U?10:0:10,k=M?11:10;e(P,w?_:y,C,5.95,0,k,.64,9),e(P,D,C,5.67,0,k+.03,.09,9.04);for(let X of[-1,1]){let J=M?C+X*4.85:10;e(P,m,J,2.8,X*3,.38,5.6,.38),e(P,A,C+X*2,5.6,0,1.3,.07,5),e(P,w?_:y,J,1,X*3,M?1.32:1.1,2,1.5),e(P,p,J,1.54,X*3,M?1.35:1.14,.63,1.52),e(P,D,J,1.56,X*3+.78,.77,.34,.05)}R(P,W,C,6.3,4.55,5,1.16,w?"#b32c20":"#11558b")}else for(let C of[-1,1]){e(P,y,12,.69,C*6,4,.83,1.94),e(P,p,12,1.3,C*6,2.61,.62,1.81);for(let k of[10.7,13.3])i(new Qt(.38,.38,2,12),p,P,k,.4,C*6).rotation.x=Math.PI/2}if(I){e(P,x,13.8,1.55,10,.12,3.1,.12),R(P,W,13.8,3.2,10,3.2,.9,"#12548c");return}e(P,x,5.6,1.55,8,.12,3.1,.12),R(P,z?"ARRIV\xC9E":W,5.6,3.2,8,2.85,.85,"#12548c")}return function(S,T,z,I){let P=I.map==="alsace";I.pump!=null&&T===Math.floor(I.pump/100)*100&&L(S,I.pump,"station",!1,!0);for(let w of[375,750,1125,1500])T===Math.floor((w+8)/100)*100&&(!P&&["peage","parking"].includes(I.game)?L(S,w+8,I.game,w===1500):w===1500&&R(S,I.b.name,o(w+8)+(d()?.edge(w+8)??3.6),a(w+8)+2.5,-w-8,3.8,1,"#117057"));if(!d()&&(T===100||T===1e3)){let w=T+56,M=new gt;S.add(M),M.position.set(o(w),a(w),-w),M.rotation.y=u(w),g()||e(M,N,-12,.014,0,16,.05,5.8);for(let W=0;W<4;W++)e(M,D,-5.7,.055,W*1.3-2,.35,.03,.69);e(M,x,-5,1.48,5,.12,3,.12),R(M,P?"\u2190 Parc":"\u2190 Centre",-5,3,5,2.76,.81,"#155185")}let U=h(I),F=(w,M,W,O,C,k,X,J)=>{let ae=e(w,U?M===p?U.concreteDark:U.concrete:M,W,O,C,k,X,J);return U&&U.tile(ae,k,X,J,3),ae};if(T===500){let w=T+48,M=a(w);for(let W of[-1,1]){F(S,m,o(w)+W*(d()?d().edge(w,W)+3:7),M+2,-w,2.5,10,7),e(S,x,o(w),M+9,-w+W*4.4,108,.18,.19);for(let O=-43;O<44;O+=3)e(S,x,o(w)+O,M+8.37,-w+W*4.4,.13,1.29,.13)}F(S,m,o(w),M+7,-w,108,1.5,9),F(S,p,o(w),M+6.32,-w,95,.5,6),R(S,I.road||"\u2191",o(w),M+7,-w+4.54,5.7,1.37,"#12684f")}if(T===Math.floor(f()/100)*100&&!P)for(let w=f();w<f()+72;w+=4){let M=new gt;S.add(M),M.position.set(o(w),a(w),-w),M.rotation.order="YXZ",M.rotation.y=u(w),M.rotation.x=(a(w+2)-a(w-2))/4;for(let W of[-1,1])F(M,m,W*5.61,1.45,0,1,6,5.6),e(M,D,W*5.08,1.26,0,.08,.19,5.6),F(M,p,W*4.46,5.45,0,1.4,4,5.6).rotation.z=W*.72,w%12===0&&e(M,A,W*3.22,5.57,0,.26,.23,2.4);F(M,m,0,7.24,0,8.5,1.88,5.6)}if(z.kind==="coast")for(let w=0;w<3;w++){let M=T+18+w*28,W=o(M)+I.side*(38+w*22),O=l?.(M)??c(M,I.side*40);e(S,y,W,O+.48,-M,5,1,1.6),e(S,x,W,O+4,-M,.08,8,.08);let C=new ci;C.moveTo(0,1),C.lineTo(0,8),C.lineTo(3,1),i(new gs(C),D,S,W,O,-M)}}}function Fp({scene:i,sky:e,sun:t,ambient:n,road:s,terrain:r,rnd:o}){let a=[];for(let A=0;A<460;A++){let y=o()*26-13,_=o()*26,D=3-o()*28;a.push(y,_,D,y+.034,_-.42,D+.05)}let c=new St;c.setAttribute("position",new et(a,3));let l=new Gs(c,new ms({color:14806271,transparent:!0,opacity:.46,depthWrite:!1}));i.add(l);let u=new Ge(16756605),h=new Ge(2702696),d=new Ge(16777215),f=new Ge(8690075),g=new Ge(9478055),x={value:0};s.onBeforeCompile=A=>{A.uniforms.beam=x,A.fragmentShader=`uniform float beam;
`+A.fragmentShader.replace("#include <opaque_fragment>",`
      float cone = smoothstep(0.06,0.22,vMapUv.x)*(1.0-smoothstep(0.9,1.0,vMapUv.x));
      outgoingLight += vec3(.105,.092,.066)*cone*beam*(1.0-smoothstep(6.0,45.0,gl_FragCoord.z/gl_FragCoord.w));
      #include <opaque_fragment>
    `)};let m={darkness:0,cloud:0,rain:0},p=(A,y,_,D=0)=>{let N=A/1500,R=y.map==="alsace",L=Math.cos(N*Math.PI*2),v=fn.smoothstep(-L,.06,.93),S=1-fn.smoothstep(Math.abs(L+.15),.01,.57),T=y.parts[Math.min(14,Math.floor(A/100))].zone,z=(y.seed%4+Math.floor((A+85)/475))%4,I=Math.min(1,Math.abs((A+85)%475-237.5)<157?1:(237.5-Math.abs((A+85)%475-237.5))/80),P=z?I:0,U=!R&&A-D>=810&&A-D<883,F=z===3?I:0;l.visible=z===2&&!U&&I>.02,l.material.opacity=.45*I,l.position.copy(_.position),l.position.y-=8+A*.64%8;let w=U?.73:0;t.intensity=2.1*(1-.83*v)*(1-.66*P)*(1-w),t.color.setHex(16772548).lerp(u,S),t.position.x=-6+N*12,n.intensity=1.94-.84*v-.22*P,n.color.copy(d).lerp(h,v*.56),e.material.color.copy(d).lerp(u,S*.69).lerp(g,P*.65).lerp(h,v),i.fog.color.copy(f).lerp(u,S*.38).lerp(g,P).lerp(h,v),i.fog.density=.0044+.0016*P+.005*F+(T==="alpes"?7e-4:0);for(let M of r)M.color.copy(M.userData.dayColor||=M.color.clone()).multiplyScalar(1-.55*v-.2*P);return s.color.copy(d).multiplyScalar(1-.58*v-.31*P),x.value=Math.max(v,w),m.darkness=v,m.cloud=P,m.dusk=S,m.fog=F,m.shelter=R?0:fn.smoothstep(A-D,805,814)*(1-fn.smoothstep(A-D,878,888)),m.rain=z===2?I:0,{weather:["soleil","nuages","pluie","brouillard"][z],night:v>.5,tunnel:U}};return p.light=m,p}var Uy={course:{body:[[-2.25,.68,.44,.49],[-2.08,.91,.59,.56],[-1.42,1.02,.81,.65],[-.9,.97,.72,.72],[.18,.92,.72,.75],[.86,1.01,.8,.82],[1.44,1.06,.92,.83],[2.06,1,.85,.82],[2.22,.91,.76,.76]],roof:[[-1.14,.83,.68],[-.37,.7,1.17],[-.12,.69,1.23],[.52,.68,1.22],[1.34,.74,.85]],belt:.71},porsche:{body:[[-2.24,.68,.45,.48],[-2.04,.91,.71,.56],[-1.52,1,.88,.62],[-.95,.94,.79,.78],[.25,.93,.8,.79],[1.38,1.04,.93,.87],[1.85,.99,.86,.85],[2.2,.83,.72,.76]],roof:[[-1.05,.82,.74],[-.45,.73,1.19],[.04,.7,1.34],[.49,.71,1.33],[.91,.73,1.24],[1.69,.79,.83]],belt:.77},police:{body:[[-2.17,.82,.83,.86],[-1.98,.96,.93,.92],[-1.18,.99,1,.99],[.65,.98,1.03,1.02],[1.61,1,1.13,1.1],[2.16,.9,1.02,1.01]],roof:[[-1.24,.86,.98],[-.42,.77,1.53],[-.17,.76,1.56],[1.25,.77,1.54],[1.86,.88,1.05]],belt:1},taxi:{body:[[-2.23,.81,.76,.83],[-1.97,.94,.91,.91],[-1,.97,.98,.98],[1.07,.97,1,1],[1.68,.97,1.02,1.02],[2.22,.86,.94,.96]],roof:[[-1.17,.85,.98],[-.43,.74,1.49],[.01,.73,1.54],[.87,.74,1.51],[1.63,.85,1]],belt:.97},quatrequatre:{body:[[-2.1,.94,1.12,1.12],[-1.9,1,1.16,1.2],[-.81,1,1.18,1.19],[1.84,1,1.18,1.19],[2.05,.95,1.18,1.17]],roof:[[-.93,.89,1.18],[-.54,.87,1.83],[1.8,.87,1.83],[2,.89,1.18]],belt:1.16}};function Op(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,mesh:a,root:c,piece:l,tube:u,color:h,blue:d,amber:f,ivory:g,label:x,plate:m,shade:p,basic:A,tex:y}=e,_=i==="course",D=i==="porsche",N=_||D,R=i==="quatrequatre",L=i==="police",v=i==="taxi",S=A(16776160),T=h(3159875),z=(C,k,...X)=>a(new zi(new Si(X.map(J=>new Y(...J))),Math.max(4,X.length*3),k,5),C,c),I=(C,k,X,J,ae,Q,ue)=>{let Me=a(new ui(1,16,10),C,c,k,X,J);return Me.scale.set(ae,Q,ue),Me},{body:P,roof:U,belt:F}=Uy[i]||{belt:1.05},w=P?.[0][0]??-2.2,M=P?.at(-1)[0]??2.23;function W(C,k){let X=new St,J=[],ae=[],Q=[],ue=C[0].length;C.forEach((Me,Ue)=>Me.forEach(([xe,$e,ot],K)=>{J.push(xe,$e,ot),Q.push(Ue/(C.length-1),($e-F)/.65);let we=Ue*ue+K,ge=Ue*ue+(K+1)%ue;Ue&&ae.push(we-ue,we,ge,ge,ge-ue,we-ue)}));for(let Me=1;Me<ue-1;Me++){let Ue=J.length/3-ue;ae.push(0,Me,Me+1,Ue,Ue+Me+1,Ue+Me)}X.setAttribute("position",new et(J,3)),X.setAttribute("uv",new et(Q,2)),X.setIndex(ae),X.computeVertexNormals(),a(X,k,c)}if(P){W(P.map(([k,X,J,ae])=>{let Q=[[0,ae],[X*.67,ae],[X*.88,J],[X*.98,J-.045],[X,J-.14],[X*.978,.35],[X*.91,.2],[0,.2]];return Q.concat(Q.slice(1,-1).reverse().map(([ue,Me])=>[-ue,Me])).map(([ue,Me])=>[ue,Me,k])}),t),W(U.map(([k,X,J])=>[[-.882,F-.08,k],[-X,J-.05,k],[0,J,k],[X,J-.05,k],[.882,F-.08,k]]),n);let C=U.slice(1,-1);W(C.map(([k,X,J])=>[[-X-.02,J-.065,k],[-X,J+.006,k],[0,J+.045,k],[X,J+.006,k],[X+.02,J-.065,k],[0,J-.045,k]]),t),a(new dt(5,8),p,c,0,.035,0).rotation.x=-Math.PI/2,a(new dt(.56,.13),m,c,0,.43,M+.014),l(s,0,.245,M,1.75,.12,.1);for(let k of[-1,1]){let X=U.map(([J,ae,Q])=>[k*ae,Q-.045,J]);z(t,.046,...X),z(t,N?.06:.095,X.at(-2),[k*.87,F+.04,U.at(-1)[0]]),l(o,k*.64,F-.135,M,.43,.105,.065),z(s,.032,[k*.84,F+.08,-.64],[k*1.1,F+.14,-.59]),I(t,k*1.11,F+.16,-.59,.145,.075,.096)}}let O=_?.33:D?.36:R?.86:L?.62:v?.63:.65;if(l(s,0,.235,w,1.77,.092,.13),l(s,0,O,w,_?1.18:D?.84:R?1.06:L?1.23:v?.86:.99,N?.18:.39,.085),R){for(let C=-3;C<=3;C++)l(t,C*.145,.86,w-.05,.055,.39,.026);u(s,0,1.03,2.2,.45,.32).rotation.x=Math.PI/2,u(r,0,1.03,2.37,.27,.04).rotation.x=Math.PI/2;for(let C of[-.35,.61,1.58])l(s,0,1.92,C,1.87,.075,.085)}else{for(let C=-1;C<=1;C++)l(N?T:r,0,O+C*(N?.04:.088),w-.048,N?.72:.81,.015,.017);N||(l(r,0,O,w-.075,.151,.151,.049).rotation.z=v?0:Math.PI/4)}if(_){l(s,0,.64,2.23,1.81,.22,.05);for(let C=0;C<6;C++)l(s,0,.85,1.43+C*.085,.99,.055,.04);l(t,0,.85,2.1,1.97,.052,.17)}if(D&&l(o,0,.69,2.22,1.62,.052,.035),v&&(l(f,0,1.69,.12,.68,.22,.28),x("TAXI",0,1.69,.265,.61,.17,"#a56508"),x("TAXI",0,1.69,-.025,.61,.17,"#a56508").rotation.y=Math.PI),L){l(s,0,1.64,.11,1.45,.06,.26);for(let k of[-1,1])l(d,k*.47,1.725,.11,.48,.14,.24);x("POLICE",0,.83,2.2,1.1,.23,"#133877"),l(d,0,.976,-1.62,1.26,.017,.61).rotation.x=-.082;let C=x("POLICE",0,1.006,-1.62,1.08,.32,"#133877");C.rotation.order="YXZ",C.rotation.y=Math.PI,C.rotation.x=-1.49}for(let C of[-1,1]){if(D||R){let J=D?-2.045:w;D&&(I(t,C*.723,.687,J+.235,.211,.139,.318).rotation.x=.29),I(s,C*.73,.85-(D?.114:0),J,.174,.154,.086).rotation.x=D?.62:0,I(S,C*.73,.85-(D?.091:0),J-.043,.141,.129,.072).rotation.x=D?.62:0}else if(_){I(s,C*.75,.59,-1.95,.122,.07,.35).rotation.x=-.32,z(S,.026,[C*.66,.55,-2.16],[C*.79,.645,-1.94],[C*.84,.71,-1.74]);for(let J of[.58,.83])I(o,C*J,.665,2.264,.098,.094,.035);I(s,C*.963,.595,.72,.066,.148,.315).rotation.x=-.39,z(t,.032,[C*.965,.395,.38],[C*1.011,.545,.77],[C*1.025,.755,.992])}else if(z(s,.086,[C*.39,.79,w-.042],[C*.768,.806,w+.012],[C*.945,.87,w+.244]),z(S,.038,[C*.398,.79,w-.124],[C*.758,.815,w-.062],[C*.93,.898,w+.157]),L)for(let J=0;J<3;J++)l(S,C*(.63+J*.075),.653,w-.063,.031,.27,.027).rotation.z=-C*.19,l(o,C*(.59+J*.096),.912,M+.047,.058,.176,.039).rotation.z=-C*.2;l(s,C*.718,.394,w+.016,.322,.194,.11),N&&I(s,C*.72,.305,M+.053,.143,.078,.073);let k=P?R?1.008:_?.946:D?.95:.987:1.002;l(s,C*k,.287,0,.088,.093,2.12);let X=N?.54:.17;z(s,.035,[C*.89,F,X],[C*(R?.88:.747),R?1.82:N?1.205:1.5,X-.095]);for(let J of N?[.53]:[.16,1])l(r,C*k,F-.16,J-.17,.057,.046,.2),z(T,.009,[C*k,F-.094,J],[C*k,.598,J],[C*(k-.02),.34,J-.09]);if(L||v){let J=A(16777215,y(512,96,ae=>{ae.fillStyle=L?"#123776":"#f5bb18",ae.fillRect(0,0,512,96),ae.fillStyle=L?"white":"#15191f",ae.font="900 italic 71px sans-serif",ae.textAlign="center",ae.fillText(L?"POLICE":"TAXI",256,74);for(let Q=0;Q<4;Q++)ae.fillStyle=L?["#0c69b6","white","#ea2538","#0c69b6"][Q]:"#15191f",ae.fillRect(10+Q*22,0,21,96),ae.fillRect(411+Q*22,0,21,96)}));a(new dt(2.07,.367),J,c,C*1.004,.692,0).rotation.y=C*Math.PI/2}}}var Yh=4.7,Ec="#73d700",Ny="#5aa800";var Ac="#ff6900";function Bp(i,e,t){let{paint:n,glass:s,black:r,chrome:o,led:a,plate:c,shade:l,mesh:u,basic:h,tex:d}=i,f=Yh,g=2.46,x=g/2,m=-f,p=f,A=.5,y=.62,_=[m+2.05,p-2.35,p-1.2],D=.42,N=1.12,R=2.02,L=3.14,v=3.45,S=h(16777215,d(256,64,(oe,Ee,fe)=>{let V=oe.createLinearGradient(0,0,0,fe);V.addColorStop(0,"#2a3540"),V.addColorStop(.35,"#0d1319"),V.addColorStop(1,"#06090c"),oe.fillStyle=V,oe.fillRect(0,0,Ee,fe),oe.fillStyle="rgba(255,255,255,0.06)";for(let b=20;b<Ee;b+=90)oe.beginPath(),oe.moveTo(b,0),oe.lineTo(b+30,0),oe.lineTo(b+10,fe),oe.lineTo(b-20,fe),oe.closePath(),oe.fill()})),T=n,z=t(8839199),I=t(791064),P=t(1118999),U=t(13094097),F=t(6120813),w=t(16738560),M=h(16054527),W=h(16753178),O=(oe,Ee,fe,V,b,H,q,te=.04,re=e)=>u(new bs(b,H,q,2,te),oe,re,Ee,fe,V),C=(oe,Ee,fe,V,b,H,q=0)=>{let te=u(new dt(b,H),oe,e,Ee,fe,V);return te.rotation.y=q,te},k=(oe,Ee,fe,V,b,H,q=32)=>{let te=u(new Qt(b,b,H,q),oe,e,Ee,fe,V);return te.rotation.z=Math.PI/2,te};O(T,0,(N+v)/2,0,g,v-N,2*f,.3);let X=N-D+.04,J=(N+D)/2-.02,ae=[[m,_[0]-y],[_[0]+y,_[1]-y],[_[2]+y,p]];for(let[oe,Ee]of ae)O(T,0,J,(oe+Ee)/2,g-.02,X,Ee-oe,.12);O(r,0,.78,0,g-.3,.72,2*f-.4,.05),O(z,0,v+.1,.35,2.04,.26,2*f-2.2,.12),O(z,0,v-.02,m+.55,2.2,.16,.9,.08);let Q=4.45,ue=D,Me=R,Ue=1e3/(2*Q),xe=Math.round((Me-ue)*Ue);function $e(oe,Ee){return d(1e3,xe,(fe,V,b)=>{let H=Ae=>(oe?Q-Ae:Ae+Q)*Ue,q=Ae=>(Me-Ae)*Ue;fe.fillStyle=Ec,fe.fillRect(0,0,V,b),fe.fillStyle=Ny,fe.fillRect(0,q(D+.09),V,b),fe.strokeStyle="rgba(20,60,0,0.55)",fe.lineWidth=3;let te=3,re=_[0]+y+.25,Ce=_[1]-y-.25,Re=(Ce-re)/te;for(let Ae=0;Ae<te;Ae++){let be=re+Ae*Re+.06,Ie=re+(Ae+1)*Re-.06,Xe=Math.min(H(be),H(Ie));fe.beginPath(),fe.roundRect(Xe,q(1.32),Math.abs(H(Ie)-H(be)),q(D+.14)-q(1.32),10),fe.stroke(),fe.fillStyle="rgba(20,60,0,0.5)",fe.fillRect(Xe+Math.abs(H(Ie)-H(be))/2-14,q(.78),28,6)}fe.fillStyle=Ac,fe.beginPath(),fe.moveTo(H(m+.1),q(1.3)),fe.quadraticCurveTo(H(m+1.3),q(1.05),H(_[0]-y-.05),q(.5)),fe.lineTo(H(_[0]-y-.05),q(D)),fe.lineTo(H(m+.1),q(D)),fe.closePath(),fe.fill();let Oe=(Ae,be)=>{let Ie=(qe,Se)=>[H(Ae+qe),q(Se)],Xe=[Ie(-.6*be,2),Ie(-.05*be,2),Ie(.42*be,1.3),Ie(.66*be,1.5),Ie(.7*be,.84),Ie(.04*be,.9),Ie(.22*be,1.1),Ie(-.28*be,1.72)];fe.beginPath(),Xe.forEach(([qe,Se],tt)=>tt?fe.lineTo(qe,Se):fe.moveTo(qe,Se)),fe.closePath(),fe.fill()};if(Oe(_[1]-.15,-1),Oe(_[1]+.75,-1),fe.strokeStyle="#ffffff",fe.lineWidth=6,fe.beginPath(),fe.moveTo(H(_[0]+y+.35),q(D+.12)),fe.quadraticCurveTo(H(_[0]+.1),q(1.62),H(m+1.42),q(1.96)),fe.stroke(),Ee){let Ae=m+.32,be=m+1.27,Ie=Math.min(H(Ae),H(be)),Xe=Math.abs(H(be)-H(Ae));fe.fillStyle=Ec,fe.fillRect(Ie,q(1.45),Xe,q(D+.12)-q(1.45)),fe.fillStyle=Ac,fe.beginPath(),fe.moveTo(Ie,q(D+.12)),fe.lineTo(Ie+Xe,q(D+.12)),fe.lineTo(Ie+Xe,q(.8)),fe.quadraticCurveTo(Ie+Xe*.5,q(.92),Ie,q(1.22)),fe.closePath(),fe.fill(),fe.strokeStyle="rgba(10,25,0,0.8)",fe.lineWidth=4,fe.strokeRect(Ie,2,Xe,q(D+.12)-2),fe.beginPath(),fe.moveTo(Ie+Xe/2,2),fe.lineTo(Ie+Xe/2,q(D+.12)),fe.stroke()}fe.fillStyle="#ffffff",fe.font="900 92px Arial, Helvetica, sans-serif",fe.textBaseline="alphabetic",fe.textAlign="center",fe.fillText("FLIXBUS",H(-.65),q(1.36),440),fe.globalCompositeOperation="destination-out";for(let Ae of _)fe.beginPath(),fe.arc(H(Ae),q(A),y*Ue,0,Math.PI*2),fe.fill();_[2]-_[1]<2*y+.4&&fe.fillRect(H(_[1])<H(_[2])?H(_[1]):H(_[2]),q(A),Math.abs(H(_[2])-H(_[1])),b),fe.globalCompositeOperation="source-over"})}let ot=(oe,Ee)=>{let fe=h(16777215,$e(oe,Ee));return fe.transparent=!1,fe.alphaTest=.5,fe},K=Me-ue,we=(Me+ue)/2;C(ot(!0,!0),x+.012,we,0,2*Q,K,Math.PI/2),C(ot(!1,!1),-x-.012,we,0,2*Q,K,-Math.PI/2);for(let oe of[-1,1]){let Ee=oe*(x+.014);C(S,Ee,(R+L)/2,.02,2*Q-.12,L-R,oe*Math.PI/2),O(U,oe*(x+.012),R-.015,.02,.012,.03,2*Q-.12,.005)}C(I,x+.016,(1.45+R)/2,m+.795,.9,R-1.45,Math.PI/2);let ge=m-.012,ye=C(s,0,2.38,ge-.05,g-.16,1.66,Math.PI);ye.rotation.x=.05,O(r,0,1.53,ge+.01,g-.1,.06,.06,.02);let _e=h(16777215,d(512,96,oe=>{oe.fillStyle="#06090d",oe.fillRect(0,0,512,96),oe.fillStyle="#ff8a1c",oe.font="bold 70px 'Courier New', monospace",oe.textAlign="center",oe.fillText("PARIS",256,74,480)}));C(_e,0,3.04,ge-.075,1.25,.24,Math.PI);let ke=h(16777215,d(512,256,(oe,Ee,fe)=>{oe.fillStyle=Ec,oe.fillRect(0,0,Ee,fe),oe.fillStyle=Ac;for(let V of[0,1]){oe.beginPath();let b=V?Ee:0,H=V?-1:1;oe.moveTo(b,fe*.25),oe.quadraticCurveTo(b+H*Ee*.08,fe*.8,b+H*Ee*.26,fe),oe.lineTo(b,fe),oe.closePath(),oe.fill()}oe.fillStyle="#ffffff",oe.font="900 54px Arial, Helvetica, sans-serif",oe.textAlign="center",oe.fillText("FLIXBUS",Ee/2,fe*.3,300),oe.fillStyle="#141a20",oe.beginPath(),oe.roundRect(Ee*.3,fe*.6,Ee*.4,fe*.16,14),oe.fill(),oe.fillStyle="#2b333b";for(let V=0;V<3;V++)oe.fillRect(Ee*.32,fe*(.63+V*.04),Ee*.36,4)}));C(ke,0,(1.5+D)/2,ge,g-.22,1.5-D,Math.PI);for(let oe of[-1,1])O(r,oe*.86,.93,ge-.02,.56,.2,.06,.07),O(M,oe*.88,.95,ge-.05,.42,.07,.02,.02),O(M,oe*.7,.9,ge-.05,.12,.09,.02,.03),O(W,oe*1.07,.92,ge-.05,.08,.12,.02,.02);O(r,0,.52,ge-.03,g-.12,.2,.1,.06),u(new dt(.6,.13),c,e,0,.66,ge-.04).rotation.y=Math.PI;for(let oe of[-1,1]){let Ee=new Si([new Y(oe*(x-.05),3.08,m+.25),new Y(oe*(x+.14),3.2,m-.12),new Y(oe*(x+.2),3.02,m-.42),new Y(oe*(x+.2),2.78,m-.5)]);u(new zi(Ee,24,.045,10,!1),z,e),O(z,oe*(x+.2),2.52,m-.5,.2,.52,.16,.07),O(r,oe*(x+.2),2.52,m-.585,.16,.44,.012,.02)}let Le=h(16777215,d(512,512,(oe,Ee,fe)=>{oe.fillStyle=Ec,oe.fillRect(0,0,Ee,fe),oe.fillStyle="#0c1218",oe.beginPath(),oe.roundRect(Ee*.08,fe*.06,Ee*.84,fe*.3,24),oe.fill(),oe.fillStyle=Ac,oe.beginPath(),oe.moveTo(0,fe*.62),oe.quadraticCurveTo(Ee*.5,fe*.78,Ee,fe*.62),oe.lineTo(Ee,fe),oe.lineTo(0,fe),oe.closePath(),oe.fill(),oe.fillStyle="#ffffff",oe.font="900 64px Arial, Helvetica, sans-serif",oe.textAlign="center",oe.fillText("FLIXBUS",Ee/2,fe*.52,340),oe.fillStyle="#1d252d";for(let V=0;V<6;V++)oe.fillRect(Ee*.22,fe*(.8+V*.025),Ee*.56,5)}));C(Le,0,(v-.1+D)/2,p+.012,g-.24,v-.1-D,0);for(let oe of[-1,1])O(a,oe*1,1.25,p+.03,.16,.62,.05,.04),O(W,oe*1,.86,p+.03,.14,.12,.04,.03);O(r,0,.5,p+.04,g-.12,.18,.1,.06),u(new dt(.6,.13),c,e,0,.66,p+.1);for(let oe of _)for(let Ee of[-1,1]){let fe=Ee*(x-.17);k(P,fe,A,oe,A,.34,40),k(U,Ee*(x-.002),A,oe,A*.66,.02,40),k(F,Ee*(x+.004),A,oe,A*.24,.02,24);for(let V=0;V<10;V++){let b=V*Math.PI/5;k(F,Ee*(x+.003),A+Math.cos(b)*A*.45,oe+Math.sin(b)*A*.45,.04,.02,12)}k(o,Ee*(x+.006),A,oe,.06,.02,16)}return u(new dt(3.4,2*f+1.2),l,e,0,.02,0).rotation.x=-Math.PI/2,{half:f}}function kp(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,plate:a,shade:c,mesh:l,batch:u,basic:h,tex:d}=e,f=new gt,g=new Map;function x(I){return g.has(I)||g.set(I,new Vi({color:I})),g.get(I)}let m=x(16184554),p=x(16756496),A=x(481207),y=(I,P,U,F,w,M,W,O=.045)=>l(new bs(w,M,W,1,O),I,f,P,U,F),_=(I,P,U,F,w,M)=>l(new Qt(w,w,M,24),I,f,P,U,F);function D(I,P,U,F,w,M,W="#16304f"){let O=h(16777215,d(512,96,C=>{C.fillStyle=W,C.fillRect(0,0,512,96),C.fillStyle="white",C.textAlign="center",C.font="bold 72px sans-serif",C.fillText(I,256,74,485)}));return l(new dt(w,M),O,f,P,U,F)}function N(I,P,U,F){y(s,0,I,P,U,.06,.24);for(let w of[-1,1])y(F,w*U*.34,I+.085,P,U*.3,.14,.21)}function R(I,P,U){v||(U=S?1.128:1.074);for(let F of[-1,1]){_(s,F*U,P,I,P,.32).rotation.z=Math.PI/2,_(r,F*(U+.17),P,I,P*.57,.04).rotation.z=Math.PI/2;for(let w=0;w<8;w++){let M=w*Math.PI/4;_(s,F*(U+.196),P+P*.434*Math.cos(M),I+P*.434*Math.sin(M),.029,.026).rotation.z=Math.PI/2}_(t,F*(U+.2),P,I,P*.3,.04).rotation.z=Math.PI/2}}let L=["pompiers","depanneuse","bus","citerne","poidslourd","ambulance","campingcar","tracteur","livraison","chasseneige"].includes(i),v=i==="tracteur",S=i==="bus",T=i==="chasseneige",z=S?Yh:v?1.95:T?2.45:i==="poidslourd"?4.15:3.1;if(!L)Op(i,{...e,root:f,piece:y,tube:_,color:x,blue:A,amber:p,ivory:m,label:D});else if(S)Bp(e,f,x);else{let I=z,P=1-z;if(y(s,0,.63,0,1.99,.41,2*I,.11),R(.98-I,.43,.98),R(I-.95,v?.83:.49,1),(I>3.5||i==="citerne")&&R(I-2.03,.49,1),l(new dt(6,2*I+5),c,f,.14,.088,.36).rotation.x=-Math.PI/2,S){y(t,0,1.91,0,2.46,2.86,2*I,.27),y(n,0,2.27,0,2.49,1.38,2*I+.02,.21);for(let k=-4;k<=4;k++)y(s,0,2.3,k,2.51,1.4,.063);y(m,0,3.38,-1,1.7,.25,3,.1),D("EURO EXPRESS",0,2.7,I+.03,1.82,.31);for(let k=0;k<4;k++)y(s,0,1.11+k*.09,I,1.45,.035,.04)}else if(v){y(t,0,1.13,-.86,1.43,.93,2.12,.14),y(n,0,1.99,.69,1.46,1.64,1.64,.12),y(t,0,2.83,.69,1.76,.17,1.88);for(let k of[-1,1]){y(t,k*.69,1.94,1.48,.1,1.64,.1),y(t,k,1.71,1,.65,.14,1.68);for(let X=0;X<16;X++){let J=Math.PI*X/8;y(s,k,.83+.825*Math.cos(J),1+.825*Math.sin(J),.41,.065,.11).rotation.x=J}}_(p,.58,3,.82,.1,.2),y(s,0,1.12,1.59,.48,.71,.35)}else{y(t,0,1.53,P,2.26,2.14,2,.19),y(n,0,2.06,P-.1,2.28,.77,1.88,.14);for(let J of[-1,1])y(s,1.26*J,2,P-.65,.24,.43,.17);let k=2*I-2.1,X=1.05;if(i==="citerne"){_(r,0,1.96,X,1.12,k).rotation.x=Math.PI/2;for(let J=0;J<4;J++)_(t,0,1.96,I-.13-J*1.22,1.14,.08).rotation.x=Math.PI/2;y(t,0,1.89,I,2.1,.33,.06),D("EAU",0,1.89,I+.05,.78,.26)}else if(i==="depanneuse"||T)if(N(2.64,P,1.42,p),y(t,0,.98,X,2.32,.27,k),T){y(r,0,1.53,X,2,1.03,k-.3,.2),y(p,0,.58,-I-.42,3.14,.96,.29).rotation.y=.26;for(let J of[-1,1])y(p,J*1.45,1.33,-I-.42,.07,1.6,.07)}else y(s,0,1.21,.26,.88,.33,1.2),y(t,0,1.77,1.2,.32,.32,2.6).rotation.x=-.49,_(s,0,1.97,2.3,.032,.77),l(new Kn(.12,.04,8,18),r,f,0,1.54,2.3);else{let J=i==="pompiers",ae=i==="ambulance",Q=i==="campingcar",ue=J?2.78:i==="poidslourd"?3.57:3.04;if(y(Q?m:t,0,(ue+.78)/2,X,2.38,ue-.78,k,.115),y(r,0,1.93,I,.047,2.1,.05),J){y(r,0,1.85,I,1.8,1.57,.05);for(let Me=0;Me<13;Me++)y(s,0,1.15+Me*.114,I+.026,1.77,.013,.012);for(let Me of[-1,1])y(r,Me*.37,2.92,0,.095,.16,2*I-.3);for(let Me=-6;Me<=6;Me++)y(r,0,2.92,Me*.41,.74,.06,.08);D("POMPIERS",0,1.57,I+.06,1.5,.28,"#af1414")}else if(ae||Q){for(let Me of[-1,1])y(n,Me*.54,2.22,I,.88,.74,.093);y(Q?t:A,0,1.44,X,2.4,.3,k+.07),Q?y(m,0,2.69,P,2.37,.78,2.42,.27):D("\u271A  AMBULANCE",0,1.45,I+.06,1.86,.26,"#0757b7")}else{for(let Me of[-1,1])y(r,Me*.73,1.94,I,.05,2,.05),y(s,Me*.6,1.3,I+.045,.31,.06,.06);D(i==="livraison"?"EXPRESS":"EURO ROUTE",0,2.46,I+.06,1.36,.26)}(J||ae)&&N(ue+.04,I-.24,2.14,A)}}let U=v?-1.92:-I,F=v?.64:1.04,w=h(16775132),M=x(4608606),W=S?.96:v?.83:i==="poidslourd"?1.63:1.31;y(s,0,1.08,U,W,.65,.085);for(let k=0;k<5;k++)y(M,0,.84+k*.119,U-.055,W*.94,.038,.03);if(y(r,0,.57,U,2*F,.18,.18),S){let k=h(16777215,d(512,80,X=>{X.fillStyle="#151d2b",X.fillRect(0,0,512,80),X.fillStyle="#ffc341",X.font="bold 60px sans-serif",X.fillText("EURO EXPRESS",12,62,490)}));l(new dt(1.95,.31),k,f,0,2.77,U-.03).rotation.y=Math.PI}if(v&&(_(s,.56,1.98,-.7,.076,1.35),_(r,.56,1.8,-.7,.09,.63)),i==="poidslourd"&&(y(t,0,2.8,P+.24,2.15,.85,1.57,.25).rotation.x=-.38),i==="citerne")for(let k of[-.4,.84,2.1])_(M,0,3.11,k,.24,.14);T&&(y(s,0,.14,-I-.59,3.19,.13,.097).rotation.y=.26),i==="depanneuse"&&(_(r,.33,1.48,.76,.081,1.38).rotation.x=.94);let O=i==="pompiers",C=i==="ambulance";(O||C)&&N(2.64,P,1.59,A);for(let k of[-1,1]){let X=v?.755:S?1.26:1.15,J=v?.57:P;if(y(s,k*F*.834,1,U-.049,.32,.294,.13),y(w,k*F*.834,1.044,U-.124,.277,.108,.022),y(p,k*F*.834,.923,U-.124,.241,.049,.022),y(s,k*X,1.56,J+.42,.045,.086,.261),y(M,k*X,1.448,J+.73,.026,1.82,.044),y(s,k*X,2.061,J-.677,.048,v?1.4:S?1.7:.77,.08),y(s,k*(X+.105),2.02,J-.67,.251,.068,.107),y(s,k*(X+.24),2.05,J-.67,.154,.426,.16),y(r,k*(X+.25),2.05,J-.588,.127,.37,.025),!v){if(S||y(r,k*1.142,.59,P+.754,.14,.088,.54),O){for(let ae of[-.18,1.09,2.36]){y(r,k*1.199,1.79,ae,.035,1.35,1.14);for(let Q=0;Q<7;Q++)y(M,k*1.22,1.22+Q*.18,ae,.018,.02,1.13)}y(p,k*1.198,.974,1.07,.04,.113,3.88)}if(C||i==="campingcar"){for(let ae of[.04,1.89])y(n,k*1.198,2.178,ae,.05,.69,1.42,.09);if(C)for(let ae of[!0,!1])y(A,k*1.222,2.09,1,.04,ae?.69:.213,ae?.22:.68);else y(r,k*1.218,2.802,1.07,.12,.143,3.84)}if(i==="livraison"||i==="poidslourd"){let ae=i==="poidslourd";if(y(ae?m:p,k*1.194,1.45,1.05,.029,.21,2*I-2.27),ae)for(let Q=0;Q<13;Q++)y(t,k*1.2,2.38,Q*.46-1.77,.04,1.55,.048);else for(let Q=0;Q<3;Q++)y(A,k*1.213,2.11,Q*.48+.48,.039,.86,.27).rotation.x=.45}if(i==="depanneuse"||T)for(let ae=0;ae<5;ae++)y(s,k*1.172,.992,.13+ae*.45,.025,.25,.18).rotation.x=.48;if(S){y(m,k*1.24,1.37,0,.035,.15,8.85);for(let ae of[-3.02,1.1])y(n,k*1.262,1.54,ae,.027,2.15,.84)}}}y(r,0,.49,I,2.31,.2,.16);for(let k of[-1,1])y(o,k*.89,.79,I+.06,.4,.15,.08),y(p,k*.91,.94,I+.05,.33,.09,.07);l(new dt(.69,.15),a,f,0,.535,I+.09)}return u(f),{root:f,long:L,half:z}}var ga={maps:{alsace:{travel:"local",cities:{"sxb-centre":{name:"Strasbourg Centre",lon:7.7509,lat:48.5818,code:"FR"},"sxb-gare":{name:"Strasbourg Gare",lon:7.7345,lat:48.5848,code:"FR"},orangerie:{name:"Parc de l\u2019Orangerie",lon:7.777,lat:48.5935,code:"FR"},illkirch:{name:"Illkirch",lon:7.715,lat:48.53,code:"FR"},molsheim:{name:"Molsheim",lon:7.492,lat:48.542,code:"FR"},obernai:{name:"Obernai",lon:7.482,lat:48.462,code:"FR"},saverne:{name:"Saverne",lon:7.362,lat:48.741,code:"FR"},haguenau:{name:"Haguenau",lon:7.79,lat:48.815,code:"FR"},selestat:{name:"S\xE9lestat",lon:7.454,lat:48.26,code:"FR"},colmar:{name:"Colmar",lon:7.358,lat:48.079,code:"FR"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"sxb-centre",b:"sxb-gare",km:1.3,road:"Rue du Maire-Kuss"},{a:"sxb-centre",b:"orangerie",km:2.2,road:"All\xE9e de la Robertsau"},{a:"sxb-gare",b:"orangerie",km:3.3,road:"Boulevard Clemenceau"},{a:"sxb-centre",b:"illkirch",km:7,road:"Le long du tram A"},{a:"orangerie",b:"kehl",km:4,road:"Passerelle des Deux Rives"},{a:"sxb-centre",b:"kehl",km:4.5,road:"Pont de l\u2019Europe (tram D)"},{a:"sxb-gare",b:"illkirch",km:7,road:"Berges de l\u2019Ill"},{a:"sxb-gare",b:"molsheim",km:25,road:"Piste du canal de la Bruche"},{a:"orangerie",b:"saverne",km:45,road:"Canal de la Marne au Rhin"},{a:"orangerie",b:"haguenau",km:30,road:"Route de Bischwiller"},{a:"haguenau",b:"saverne",km:40,road:"Route du Pays de Hanau"},{a:"saverne",b:"molsheim",km:30,road:"Route de Wasselonne"},{a:"molsheim",b:"obernai",km:12,road:"Route des Vins d\u2019Alsace"},{a:"obernai",b:"selestat",km:27,road:"Route des Vins d\u2019Alsace"},{a:"selestat",b:"colmar",km:23,road:"Route des Vins d\u2019Alsace"},{a:"colmar",b:"illkirch",km:70,road:"V\xE9loroute du Rhin (EV15)"}]},france:{travel:"road",cities:{strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},lille:{name:"Lille",lon:3.06,lat:50.63,code:"FR"},rennes:{name:"Rennes",lon:-1.68,lat:48.11,code:"FR"},nantes:{name:"Nantes",lon:-1.55,lat:47.22,code:"FR"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},toulouse:{name:"Toulouse",lon:1.44,lat:43.6,code:"FR"},montpellier:{name:"Montpellier",lon:3.88,lat:43.61,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},dijon:{name:"Dijon",lon:5.04,lat:47.32,code:"FR"},clermont:{name:"Clermont-Ferrand",lon:3.08,lat:45.78,code:"FR"},reims:{name:"Reims",lon:4.03,lat:49.26,code:"FR"},metz:{name:"Metz",lon:6.18,lat:49.12,code:"FR"},nancy:{name:"Nancy",lon:6.18,lat:48.69,code:"FR"},besancon:{name:"Besan\xE7on",lon:6.02,lat:47.24,code:"FR"},grenoble:{name:"Grenoble",lon:5.72,lat:45.19,code:"FR"},annecy:{name:"Annecy",lon:6.13,lat:45.9,code:"FR"},rouen:{name:"Rouen",lon:1.1,lat:49.44,code:"FR"},caen:{name:"Caen",lon:-.37,lat:49.18,code:"FR"},brest:{name:"Brest",lon:-4.49,lat:48.39,code:"FR"},orleans:{name:"Orl\xE9ans",lon:1.91,lat:47.9,code:"FR"},tours:{name:"Tours",lon:.69,lat:47.39,code:"FR"},limoges:{name:"Limoges",lon:1.26,lat:45.83,code:"FR"},biarritz:{name:"Biarritz",lon:-1.56,lat:43.48,code:"FR"},perpignan:{name:"Perpignan",lon:2.9,lat:42.7,code:"FR"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"lille",km:225,road:"A1 \xB7 E19"},{a:"paris",b:"reims",km:145,road:"A4 \xB7 E50"},{a:"reims",b:"metz",km:190,road:"A4 \xB7 E50"},{a:"metz",b:"strasbourg",km:160,road:"A4 \xB7 E25"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"lille",b:"reims",km:200,road:"A26 \xB7 E17"},{a:"luxembourg",b:"metz",km:65,road:"A31 \xB7 E25"},{a:"metz",b:"nancy",km:55,road:"A31 \xB7 E21"},{a:"nancy",b:"dijon",km:215,road:"A31 \xB7 E21"},{a:"strasbourg",b:"besancon",km:245,road:"A35 \xB7 A36 \xB7 E25 \xB7 E60"},{a:"besancon",b:"dijon",km:95,road:"A36 \xB7 E60"},{a:"paris",b:"rouen",km:135,road:"A13 \xB7 E5"},{a:"rouen",b:"caen",km:130,road:"A13 \xB7 E46"},{a:"caen",b:"rennes",km:185,road:"A84 \xB7 E3"},{a:"rennes",b:"brest",km:245,road:"N12 \xB7 E50"},{a:"brest",b:"nantes",km:300,road:"N165 \xB7 E60"},{a:"rennes",b:"nantes",km:110,road:"N137 \xB7 E3"},{a:"nantes",b:"bordeaux",km:345,road:"A83 \xB7 A10 \xB7 E3 \xB7 E5"},{a:"tours",b:"nantes",km:210,road:"A85 \xB7 A11 \xB7 E60"},{a:"paris",b:"orleans",km:130,road:"A10 \xB7 E5"},{a:"orleans",b:"tours",km:115,road:"A10 \xB7 E5 \xB7 E60"},{a:"tours",b:"bordeaux",km:345,road:"A10 \xB7 E5"},{a:"orleans",b:"clermont",km:300,road:"A71 \xB7 E11"},{a:"orleans",b:"limoges",km:270,road:"A71 \xB7 A20 \xB7 E9"},{a:"limoges",b:"toulouse",km:290,road:"A20 \xB7 E9"},{a:"limoges",b:"clermont",km:180,road:"A89 \xB7 E70"},{a:"bordeaux",b:"toulouse",km:245,road:"A62 \xB7 E72"},{a:"bordeaux",b:"biarritz",km:190,road:"A63 \xB7 E5 \xB7 E70"},{a:"biarritz",b:"toulouse",km:300,road:"A64 \xB7 E80"},{a:"toulouse",b:"perpignan",km:205,road:"A61 \xB7 A9 \xB7 E80 \xB7 E15"},{a:"montpellier",b:"perpignan",km:155,road:"A9 \xB7 E15"},{a:"montpellier",b:"marseille",km:170,road:"A9 \xB7 A54 \xB7 A7 \xB7 E80"},{a:"montpellier",b:"clermont",km:330,road:"A75 \xB7 A9 \xB7 E11"},{a:"marseille",b:"nice",km:200,road:"A7 \xB7 A8 \xB7 E80"},{a:"marseille",b:"lyon",km:315,road:"A7 \xB7 E15"},{a:"nice",b:"lyon",km:470,road:"A8 \xB7 A7 \xB7 E80 \xB7 E15"},{a:"lyon",b:"dijon",km:195,road:"A6 \xB7 A31 \xB7 E15 \xB7 E21"},{a:"lyon",b:"clermont",km:165,road:"A89 \xB7 E70"},{a:"lyon",b:"grenoble",km:110,road:"A43 \xB7 A48 \xB7 E711"},{a:"grenoble",b:"annecy",km:105,road:"A41 \xB7 E712"},{a:"annecy",b:"dijon",km:270,road:"A41 \xB7 A40 \xB7 A39 \xB7 E21"}]},europe:{travel:"road",cities:{paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},bruxelles:{name:"Bruxelles",lon:4.35,lat:50.85,code:"BE"},amsterdam:{name:"Amsterdam",lon:4.9,lat:52.37,code:"NL"},strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},berlin:{name:"Berlin",lon:13.4,lat:52.52,code:"DE"},prague:{name:"Prague",lon:14.42,lat:50.08,code:"CZ"},vienne:{name:"Vienne",lon:16.37,lat:48.21,code:"AT"},zurich:{name:"Zurich",lon:8.54,lat:47.37,code:"CH"},milan:{name:"Milan",lon:9.19,lat:45.46,code:"IT"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},barcelone:{name:"Barcelone",lon:2.17,lat:41.39,code:"ES"},madrid:{name:"Madrid",lon:-3.7,lat:40.42,code:"ES"},londres:{name:"Londres",lon:-.13,lat:51.51,code:"GB"},lisbonne:{name:"Lisbonne",lon:-9.14,lat:38.72,code:"PT"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},geneve:{name:"Gen\xE8ve",lon:6.14,lat:46.2,code:"CH"},rome:{name:"Rome",lon:12.5,lat:41.9,code:"IT"},naples:{name:"Naples",lon:14.27,lat:40.85,code:"IT"},munich:{name:"Munich",lon:11.58,lat:48.14,code:"DE"},francfort:{name:"Francfort",lon:8.68,lat:50.11,code:"DE"},hambourg:{name:"Hambourg",lon:9.99,lat:53.55,code:"DE"},copenhague:{name:"Copenhague",lon:12.57,lat:55.68,code:"DK"},varsovie:{name:"Varsovie",lon:21.01,lat:52.23,code:"PL"},budapest:{name:"Budapest",lon:19.04,lat:47.5,code:"HU"},athenes:{name:"Ath\xE8nes",lon:23.73,lat:37.98,code:"GR"},oslo:{name:"Oslo",lon:10.75,lat:59.91,code:"NO"},stockholm:{name:"Stockholm",lon:18.07,lat:59.33,code:"SE"},dublin:{name:"Dublin",lon:-6.26,lat:53.35,code:"IE"},edimbourg:{name:"\xC9dimbourg",lon:-3.19,lat:55.95,code:"GB"},porto:{name:"Porto",lon:-8.61,lat:41.15,code:"PT"},seville:{name:"S\xE9ville",lon:-5.98,lat:37.39,code:"ES"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},palerme:{name:"Palerme",lon:13.36,lat:38.12,code:"IT"},zagreb:{name:"Zagreb",lon:15.98,lat:45.81,code:"HR"},belgrade:{name:"Belgrade",lon:20.46,lat:44.79,code:"RS"},bucarest:{name:"Bucarest",lon:26.1,lat:44.43,code:"RO"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"bruxelles",km:310,road:"A1 \xB7 E15 \xB7 E19"},{a:"bruxelles",b:"amsterdam",km:210,road:"A12 \xB7 E19"},{a:"bruxelles",b:"luxembourg",km:215,road:"A4 \xB7 A6 \xB7 E411 \xB7 E25"},{a:"luxembourg",b:"strasbourg",km:225,road:"A31 \xB7 A4 \xB7 E25"},{a:"luxembourg",b:"francfort",km:250,road:"A1 \xB7 A64 \xB7 E44"},{a:"paris",b:"lyon",km:465,road:"A6 \xB7 E15"},{a:"strasbourg",b:"zurich",km:220,road:"A35 \xB7 A3 \xB7 E25"},{a:"berlin",b:"prague",km:350,road:"A13 \xB7 D8 \xB7 E55"},{a:"prague",b:"vienne",km:335,road:"D1 \xB7 E50 \xB7 E461"},{a:"zurich",b:"milan",km:280,road:"A2 \xB7 E35"},{a:"barcelone",b:"madrid",km:620,road:"A-2 \xB7 E90"},{a:"paris",b:"londres",km:460,road:"A16 \xB7 M20 \xB7 E15"},{a:"bruxelles",b:"londres",km:370,road:"A10 \xB7 M20 \xB7 E40"},{a:"paris",b:"bordeaux",km:585,road:"A10 \xB7 E5"},{a:"bordeaux",b:"madrid",km:690,road:"A63 \xB7 A-1 \xB7 E5"},{a:"bordeaux",b:"lyon",km:550,road:"A89 \xB7 E70"},{a:"lyon",b:"marseille",km:315,road:"A7 \xB7 E15"},{a:"marseille",b:"barcelone",km:510,road:"A9 \xB7 AP-7 \xB7 E15"},{a:"lyon",b:"geneve",km:150,road:"A42 \xB7 A40 \xB7 E62"},{a:"geneve",b:"milan",km:330,road:"A40 \xB7 A5 \xB7 E25"},{a:"geneve",b:"zurich",km:280,road:"A1 \xB7 E62 \xB7 E25"},{a:"strasbourg",b:"francfort",km:220,road:"A5 \xB7 E35"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"kehl",b:"munich",km:355,road:"A5 \xB7 A8 \xB7 E52"},{a:"amsterdam",b:"francfort",km:440,road:"A12 \xB7 A3 \xB7 E35"},{a:"amsterdam",b:"hambourg",km:460,road:"A1 \xB7 E22"},{a:"francfort",b:"hambourg",km:490,road:"A7 \xB7 E45"},{a:"francfort",b:"munich",km:390,road:"A3 \xB7 A9 \xB7 E45"},{a:"hambourg",b:"copenhague",km:470,road:"A7 \xB7 E20 \xB7 E45"},{a:"hambourg",b:"berlin",km:290,road:"A24 \xB7 E26"},{a:"berlin",b:"varsovie",km:575,road:"A12 \xB7 A2 \xB7 E30"},{a:"prague",b:"varsovie",km:630,road:"D11 \xB7 S8 \xB7 E67"},{a:"zurich",b:"munich",km:310,road:"A96 \xB7 E54"},{a:"munich",b:"vienne",km:435,road:"A8 \xB7 A1 \xB7 E60"},{a:"vienne",b:"budapest",km:245,road:"M1 \xB7 E60"},{a:"varsovie",b:"budapest",km:850,road:"S7 \xB7 M3 \xB7 E77"},{a:"milan",b:"rome",km:575,road:"A1 \xB7 E35"},{a:"rome",b:"naples",km:225,road:"A1 \xB7 E45"},{a:"lisbonne",b:"porto",km:315,road:"A1 \xB7 E1"},{a:"porto",b:"madrid",km:560,road:"A4 \xB7 A-6 \xB7 E82"},{a:"lisbonne",b:"seville",km:460,road:"A2 \xB7 A-49 \xB7 E1"},{a:"seville",b:"madrid",km:530,road:"A-4 \xB7 E5"},{a:"marseille",b:"nice",km:200,road:"A8 \xB7 E80"},{a:"nice",b:"milan",km:315,road:"A10 \xB7 A7 \xB7 E80 \xB7 E62"},{a:"naples",b:"palerme",km:720,road:"A2 \xB7 A20 \xB7 E45 \xB7 E90"},{a:"rome",b:"palerme",km:480,road:"A12 \xB7 E80"},{a:"naples",b:"athenes",km:900,road:"A16 \xB7 A8 \xB7 E842 \xB7 E55"},{a:"vienne",b:"zagreb",km:370,road:"A2 \xB7 A9 \xB7 E59"},{a:"budapest",b:"zagreb",km:350,road:"M7 \xB7 A4 \xB7 E71"},{a:"zagreb",b:"belgrade",km:390,road:"A3 \xB7 E70"},{a:"budapest",b:"belgrade",km:380,road:"M5 \xB7 A1 \xB7 E75"},{a:"belgrade",b:"athenes",km:1080,road:"A1 \xB7 E75"},{a:"belgrade",b:"bucarest",km:600,road:"DN6 \xB7 E70"},{a:"bucarest",b:"athenes",km:1190,road:"DN5 \xB7 A1 \xB7 E85 \xB7 E79 \xB7 E75"},{a:"londres",b:"edimbourg",km:650,road:"A1 \xB7 E15"},{a:"londres",b:"dublin",km:520,road:"M1 \xB7 A55 \xB7 E13 \xB7 E22"},{a:"dublin",b:"edimbourg",km:400,road:"M1 \xB7 M74 \xB7 E1 \xB7 E18"},{a:"copenhague",b:"oslo",km:600,road:"E20 \xB7 E6"},{a:"copenhague",b:"stockholm",km:650,road:"E20 \xB7 E4"},{a:"oslo",b:"stockholm",km:520,road:"E18"}]}},vehicles:["citadine","course","police","pompiers","depanneuse","bus","citerne","poidslourd","ambulance","taxi","campingcar","quatrequatre","tracteur","livraison","chasseneige","porsche"],colors:{citadine:"#f4c20d",course:"#d40000",police:"#ffffff",pompiers:"#d62828",depanneuse:"#f77f00",bus:"#73d700",citerne:"#1d3557",poidslourd:"#c1121f",ambulance:"#ffffff",taxi:"#1f1f1f",campingcar:"#e85d3f",quatrequatre:"#3d6b45",tracteur:"#367c2b",livraison:"#e9ecef",chasseneige:"#ff9f1c",porsche:"#5bc0eb"}};var{maps:Rc,vehicles:Kh}=ga,Oy={country:{name:"Campagne",height:1,trees:32,fields:[0,1,3,4,5]},vines:{name:"Vignobles",height:1.2,trees:18,fields:[0,2,3]},forest:{name:"For\xEAt",height:1.15,trees:72,fields:[2,5]},mountain:{name:"Montagnes",height:2.1,trees:42,fields:[2,5]},plain:{name:"Plaine",height:.23,trees:11,fields:[1,3,4]},coast:{name:"Littoral",height:.34,trees:12,fields:[0,1,4]},village:{name:"Village",height:.68,trees:21,fields:[0,1,5]},urban:{name:"Ville",height:.15,trees:9,fields:[5]}},Zh=new Set("nice marseille barcelone naples palerme athenes biarritz brest porto lisbonne copenhague oslo stockholm dublin edimbourg montpellier perpignan".split(" ")),By=new Set("kehl colmar orleans annecy nancy caen metz reims dijon saverne molsheim".split(" "));function ky(i,e){return e>=55?"nord":i>14&&e<46?"balkans":e<44.1?"sud":i>5.3&&i<14.8&&e<47.7?"alpes":i>6.7&&i<8.5&&e<49.2?"rhin":i<.5||e>51&&i<1?"ouest":"centre"}function zy(i,e,t){return t==="alpes"||e<43.4&&e>42.1&&i>-1.9&&i<2.8||i>2&&i<3.6&&e>44&&e<46.2?"mountain":t==="rhin"||i>3.7&&i<5.4&&e>45&&e<49.4||i>-1.3&&i<.3&&e>44.5&&e<45.6||e<44&&i<-6?"vines":t==="nord"||i>5.5&&i<10&&e<51||i>12&&e>48&&e<51||i<0&&e<44.5&&e>43.6?"forest":e>49.8||i>15&&e>44||e<42&&i<1||i>1&&i<3&&e>47?"plain":"country"}function xa({map:i="europe",mode:e="car",from:t="strasbourg",to:n="zurich"}={}){let s=Object.hasOwn(Rc,i)&&Rc[i],r=s?.routes?.find(h=>h.a===t&&h.b===n||h.b===t&&h.a===n);if(!r||(s.travel==="local"?!["walk","bike"].includes(e):e!=="car"))throw RangeError("Invalid route or travel mode");let o=s.cities[t],a=s.cities[n],c=1;for(let h of[i,t,n].join("/"))c=(c*131+h.charCodeAt(0))%2147483647;let l=Array.from({length:15},(h,d)=>{let f=(d+.5)/15,g=o.lon+(a.lon-o.lon)*f,x=o.lat+(a.lat-o.lat)*f,m=ky(g,x),p=d<7?t:n,A=zy(g,x,m);Zh.has(p)&&(Zh.has(t)&&Zh.has(n)&&m!=="nord"&&m!=="ouest"||d<3||d>11)?A="coast":d===14||d===0&&!["rhin","alpes","nord"].includes(m)?A=By.has(p)?"village":"urban":(d===4||d===10)&&(A="village"),i==="alsace"&&(A=["sxb-gare","sxb-centre","kehl"].includes(p)?"urban":p==="orangerie"?"forest":["obernai","molsheim"].includes(p)?"vines":d%5===0?"village":"country");let y=f<.5?o.code:a.code;return{...Oy[A],kind:A,zone:m,code:y}}),u=(o.lat>a.lat?1:-1)*(o.lon<0&&a.lon<0?1:-1);return{map:i,mode:e,from:t,to:n,a:o,b:a,km:r.km,road:r.road,parts:l,seed:c,side:u}}var Cc=class extends Jo{constructor(e){super(e),this.type=mi}parse(e){let o=function(L,v){switch(L){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(v||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(v||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(v||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(v||""))}},h=function(L,v,S){v=v||1024;let z=L.pos,I=-1,P=0,U="",F=String.fromCharCode.apply(null,new Uint16Array(L.subarray(z,z+128)));for(;0>(I=F.indexOf(`
`))&&P<v&&z<L.byteLength;)U+=F,P+=F.length,z+=128,F+=String.fromCharCode.apply(null,new Uint16Array(L.subarray(z,z+128)));return-1<I?(S!==!1&&(L.pos+=P+I+1),U+F.slice(0,I)):!1},d=function(L){let v=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,z=/^\s*FORMAT=(\S+)\s*$/,I=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,P={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},U,F;for((L.pos>=L.byteLength||!(U=h(L)))&&o(1,"no header found"),(F=U.match(v))||o(3,"bad initial token"),P.valid|=1,P.programtype=F[1],P.string+=U+`
`;U=h(L),U!==!1;){if(P.string+=U+`
`,U.charAt(0)==="#"){P.comments+=U+`
`;continue}if((F=U.match(S))&&(P.gamma=parseFloat(F[1])),(F=U.match(T))&&(P.exposure=parseFloat(F[1])),(F=U.match(z))&&(P.valid|=2,P.format=F[1]),(F=U.match(I))&&(P.valid|=4,P.height=parseInt(F[1],10),P.width=parseInt(F[2],10)),P.valid&2&&P.valid&4)break}return P.valid&2||o(3,"missing format specifier"),P.valid&4||o(3,"missing image size specifier"),P},f=function(L,v,S){let T=v;if(T<8||T>32767||L[0]!==2||L[1]!==2||L[2]&128)return new Uint8Array(L);T!==(L[2]<<8|L[3])&&o(3,"wrong scanline width");let z=new Uint8Array(4*v*S);z.length||o(4,"unable to allocate buffer space");let I=0,P=0,U=4*T,F=new Uint8Array(4),w=new Uint8Array(U),M=S;for(;M>0&&P<L.byteLength;){P+4>L.byteLength&&o(1),F[0]=L[P++],F[1]=L[P++],F[2]=L[P++],F[3]=L[P++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=T)&&o(3,"bad rgbe scanline format");let W=0,O;for(;W<U&&P<L.byteLength;){O=L[P++];let k=O>128;if(k&&(O-=128),(O===0||W+O>U)&&o(3,"bad scanline data"),k){let X=L[P++];for(let J=0;J<O;J++)w[W++]=X}else w.set(L.subarray(P,P+O),W),W+=O,P+=O}let C=T;for(let k=0;k<C;k++){let X=0;z[I]=w[k+X],X+=T,z[I+1]=w[k+X],X+=T,z[I+2]=w[k+X],X+=T,z[I+3]=w[k+X],I+=4}M--}return z},g=function(L,v,S,T){let z=L[v+3],I=Math.pow(2,z-128)/255;S[T+0]=L[v+0]*I,S[T+1]=L[v+1]*I,S[T+2]=L[v+2]*I,S[T+3]=1},x=function(L,v,S,T){let z=L[v+3],I=Math.pow(2,z-128)/255;S[T+0]=hs.toHalfFloat(Math.min(L[v+0]*I,65504)),S[T+1]=hs.toHalfFloat(Math.min(L[v+1]*I,65504)),S[T+2]=hs.toHalfFloat(Math.min(L[v+2]*I,65504)),S[T+3]=hs.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),A=p.width,y=p.height,_=f(m.subarray(m.pos),A,y),D,N,R;switch(this.type){case wn:R=_.length/4;let L=new Float32Array(R*4);for(let S=0;S<R;S++)g(_,S*4,L,S*4);D=L,N=wn;break;case mi:R=_.length/4;let v=new Uint16Array(R*4);for(let S=0;S<R;S++)x(_,S*4,v,S*4);D=v,N=mi;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:A,height:y,data:D,header:p.string,gamma:p.gamma,exposure:p.exposure,type:N}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case wn:case mi:o.colorSpace=jt,o.minFilter=Wt,o.magFilter=Wt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var Jh={day:{id:"rural_asphalt_road",row:31,sh:[2.983,2.626,2.455],top:4423095,mist:12835563,sun:16773592,power:2.45,haze:.19,ibl:.19},sunset:{id:"grasslands_sunset",row:61,sh:[2.376,2.459,2.805],top:6514846,mist:16757120,sun:16751186,power:3.2,haze:.12,ibl:.32},overcast:{id:"kloofendal_38d_partly_cloudy",row:37,sh:[1.779,1.756,1.722],top:7635859,mist:12634576,sun:15199999,power:.36,haze:.06,ibl:.38}},zp={low:{width:512,shadow:0,range:290},high:{width:1024,shadow:1024,range:390},ultra:{width:2048,shadow:1536,range:490}};function Vy(i,e,t,n){let s=new Wn({side:gn,depthWrite:!1,toneMapped:!1,uniforms:{zenith:{value:new Ge(i.top)},mist:{value:t},sun:{value:e},clouds:{value:null},night:{value:0},sunset:{value:0},loaded:{value:0},grey:{value:Number(n)}},vertexShader:`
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
      }`}),r=new Ht(new ui(1,32,16),s);return r.frustumCulled=!1,r.renderOrder=1e4,r}function Vp(i,e,{profile:t="low",mood:n="day",azimuth:s=-2.02,horizon:r,baseURL:o,maxBytes:a=1/0}={}){let c=zp[t]??zp.low,l=Jh[n]??Jh.day,u=n==="overcast",h=Math.min(r??c.range,c.range),d={fog:i.fog,environment:i.environment,intensity:i.environmentIntensity,rotation:i.environmentRotation.clone(),shadows:e.shadowMap.enabled,type:e.shadowMap.type,tone:e.toneMapping,exposure:e.toneMappingExposure};e.toneMapping=Cl,e.toneMappingExposure=n==="sunset"?1.08:1,i.environment=null,i.fog=new Co(l.mist,h*l.haze,h*(u?.69:.98));let f=(153.5/256-.5)*2*Math.PI-s,g=new Y().setFromSphericalCoords(1,(l.row+.5)*Math.PI/128,Math.PI/2-s),x=Vy(l,g.clone().applyAxisAngle(new Y(0,1,0),-f),i.fog.color,u);x.rotation.y=f;let m=new Ge().fromArray(l.sh).multiplyScalar(1/l.sh[1]),p=new Ks(m.lerp(new Ge(l.top),.48),n==="sunset"?11763560:11249048,u?2:n==="sunset"?.92:1.47),A=new di(l.sun,l.power);i.add(x,p,A,A.target);let y=e.capabilities.maxTextureSize>=c.shadow?c.shadow:0;if(e.shadowMap.enabled=A.castShadow=!!y,y){e.shadowMap.type=Ml;let O=A.shadow;O.mapSize.set(y,y),O.bias=-22e-5,O.normalBias=.035,O.intensity=u?.32:.88,Object.assign(O.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:145}),O.camera.updateProjectionMatrix()}let _=new Y(g.z,0,-g.x).normalize(),D=new Y().crossVectors(g,_),N=new Y(0,1,0),R=p.color.clone(),L=Object.fromEntries(Object.entries(Jh).map(([O,C])=>[O,{top:new Ge(C.top),mist:new Ge(C.mist),sun:new Ge(C.sun)}])),v=new Ge(2373208);function S(O,C=O.position,k,X=h){if(k){let{darkness:ae,cloud:Q,dusk:ue,fog:Me,shelter:Ue}=k,xe=ue*(1-.68*Q),$e=x.material.uniforms;$e.grey.value=Q,$e.night.value=ae,$e.sunset.value=xe,$e.zenith.value.copy(L.day.top).lerp(L.sunset.top,xe).lerp(L.overcast.top,Q),i.fog.color.copy(L.day.mist).lerp(L.sunset.mist,xe).lerp(L.overcast.mist,Q).lerp(v,ae),i.fog.near=Math.min(h,X)*(.13-.1*Q),i.fog.far=Math.min(h,X)*(.94-.16*Q-.38*Me),g.setFromSphericalCoords(1,.77+.69*Math.max(ue,ae),Math.PI/2-s),$e.sun.value.copy(g).applyAxisAngle(N,-f),_.set(g.z,0,-g.x).normalize(),D.crossVectors(g,_),A.color.copy(L.day.sun).lerp(L.sunset.sun,xe).lerp(L.overcast.sun,Q),A.intensity=(2.24+.32*xe)*(1-.87*Q)*(1-.84*ae)*(1-.8*Ue),p.color.copy(R).lerp(L.sunset.mist,xe*.4).lerp(v,ae*.62),p.intensity=(1.76+.33*Q-.36*xe)*(1-.38*ae)*(P?.86:1),i.environmentIntensity=l.ibl*(1-.82*ae)*(1-.54*Q)*(1-.8*Ue),A.shadow.intensity=.84*(1-.7*Q)*(1-.85*ae)}O.getWorldPosition(x.position);let J=A.target.position.copy(C);if(y){let ae=48/y;for(let Q of[_,D]){let ue=J.dot(Q);J.addScaledVector(Q,Math.round(ue/ae)*ae-ue)}}A.position.copy(J).addScaledVector(g,72)}A.position.copy(g).multiplyScalar(72);let T=new AbortController,{signal:z}=T,I,P,U,F=a;async function w(O,C){if(F<C||z.aborted)return;F-=C;let k=await fetch(new URL(l.id+"/"+O,o),{signal:z});if(!k.ok||+k.headers.get("Content-Length")>C)return;let X=await k.arrayBuffer();if(!z.aborted&&X.byteLength<=C)return X}async function M(){let O=Math.min(c.width,e.capabilities.maxTextureSize);if(z.aborted)return"disposed";if(!o||O<512)return"gradient";try{let C=await w("bg_"+O+".webp",O===512?23e3:O===1024?8e4:277e3);if(C&&!z.aborted){let k=await createImageBitmap(new Blob([C]),{imageOrientation:"flipY"});z.aborted||k.width!==O||k.height!==O/2?k.close():(I=new Gt(k),I.colorSpace=Tt,I.wrapS=$t,I.generateMipmaps=!1,I.minFilter=Wt,I.needsUpdate=!0,x.material.uniforms.clouds.value=I,x.material.uniforms.loaded.value=1)}}catch{}if(!z.aborted&&y&&e.extensions.has("EXT_color_buffer_float")){let C,k;try{let X=await w("env_512.hdr",416e3);if(X&&!z.aborted){let J=new Cc().parse(X);if(J.width!==512||J.height!==256)throw Error("HDR V7");C=new fs(J.data,J.width,J.height,Cn,J.type),C.colorSpace=jt,C.flipY=!0,C.minFilter=C.magFilter=Wt,C.needsUpdate=!0,k=new $r(e),P=k.fromEquirectangular(C),i.environmentRotation.set(0,f,0),i.environmentIntensity=l.ibl,i.environment=P.texture,p.intensity*=.8}}catch{}finally{C?.dispose(),k?.dispose()}}return z.aborted?"disposed":P?"hdr":I?"webp":"gradient"}function W(){z.aborted||(T.abort(),i.remove(x,p,A,A.target),i.fog=d.fog,i.environment=d.environment,i.environmentRotation.copy(d.rotation),i.environmentIntensity=d.intensity,e.shadowMap.enabled=d.shadows,e.shadowMap.type=d.type,e.toneMapping=d.tone,e.toneMappingExposure=d.exposure,A.dispose(),x.geometry.dispose(),x.material.dispose(),I?.image.close(),I?.dispose(),P?.dispose())}return{update:S,get gpuBytes(){return(I?I.image.width*I.image.height*4:0)+(P?P.width*P.height*8:0)+y*y*8},load:()=>U??=M(),dispose:W}}function $h([i,e,t,n,s,r,o],a){e.repeat.set(.25,.25);let c=new hi({map:i,normalMap:e,roughnessMap:t});a&&(c.defines.MULTILANE=1),c.normalScale.set(.48,.48),o&&(c.defines.ROAD_DETAIL=1);let l=c.userData.beam=a?.userData.beam??{value:0},u=c.userData.rain=a?.userData.rain??{value:0};return c.onBeforeCompile=h=>{h.uniforms.beam=l,h.uniforms.wetRoad=u;for(let[d,f]of Object.entries({stone:n,soil:s,grass:r,cracks:o}))f&&(h.uniforms[d]={value:f});h.vertexShader=(a?`attribute vec3 roadInfo; varying vec3 vInfo;
`:"")+`attribute vec4 roadMask; varying vec4 vRoad;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vRoad=roadMask;`+(a?"vInfo=roadInfo;":"")),h.fragmentShader=(a?`varying vec3 vInfo;
`:"")+Gy+h.fragmentShader.replace("#include <map_fragment>",Hy).replace("#include <opaque_fragment>",`
          float cone = smoothstep(-3.52,-2.24,p.x)*(1.-smoothstep(3.2,4.,p.x));
          outgoingLight += vec3(.082,.074,.055)*mix(.36,1.,diffuseColor.r*2.)*cone*beam*(1.-smoothstep(6.,45.,gl_FragCoord.z/gl_FragCoord.w));
          #include <opaque_fragment>
        `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.94,clamp(.54+.44*orm.g-.17*wetRoad-.08*tracks+.09*paint,.38,1.),paved);`).replace("#include <normal_fragment_maps>",`
        vec3 detail=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        detail.xy*=normalScale*mix(.28,1.,paved);
        normal=normalize(tbn*detail);`)},c}var Gy=`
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
`,Hy=`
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
`;var Gp={low:[256,256,1,2],high:[512,512,4,1],ultra:[1024,512,8,.5]},Wy={Asphalt001:{256:[17742,3906,8158],512:[87362,67838,51826],1024:[345382,390914,213640]},Gravel018:{256:[18300],512:[65268]},brown_mud_leaves_01:{256:[18208],512:[80662]},Grass004:{256:[18654],512:[85026]},asphalt_02:{512:[70968]}};function Xy(i="low"){let[e,t,n,s]=Gp[i]??Gp.low,r=[];function o(a,c,l=0){let u=a+"/"+c+"/"+["diff","nor","orm"][l]+".webp";r.push({path:u,size:c,bytes:Wy[a][c][l],color:l===0})}for(let a=0;a<3;a++)o("Asphalt001",e,a);for(let a of["Gravel018","brown_mud_leaves_01","Grass004"])o(a,t);return e>256&&o("asphalt_02",512),{files:r,anisotropy:n,step:s,bytes:r.reduce((a,c)=>a+c.bytes,0)}}function qy({start:i,end:e,sample:t,extent:n=9,step:s=2,accesses:r=[],deck:o=!1,shade:a=()=>1,shore:c=()=>-100}){if(!(e>i&&s>0&&n>4))throw RangeError("Dimensions de route");let l=new Set([i,e]);for(let _=i+s;_<e;_+=s)l.add(_);for(let{from:_,to:D}of r){if(!(D>_))throw RangeError("Acc\xE8s invers\xE9");for(let N of[_-4,_,(_+D)/2,D,D+4])N>i&&N<e&&l.add(N)}let u=[0,2,4];for(let _=4.5;_<n;_+=_<7?1:2)u.push(_);u.push(n);let h=u.slice(1).reverse().map(_=>-_).concat(u),d=[],f=[],g=[],x=[],m=[],p=new Y,A=new Y;for(let _ of[...l].sort((D,N)=>D-N))for(let D of h){let N=d.length/3,R=t(_,D);d.push(R.x,R.y,R.z),p.subVectors(t(_,D+.05),t(_,D-.05)),A.subVectors(t(_+.05,D),t(_-.05,D)),p.cross(A).normalize(),f.push(p.x,p.y,p.z),g.push(D,_);let L=1e4;if(!o)for(let{from:v,to:S,side:T=1}of r)D*T>0&&(L=Math.min(L,Math.max(v-_,_-S)));if(x.push(L,o?1:0,a(_,D),c(_,D)),N>=h.length&&D!==-n){let v=N-h.length-1;m.push(v,v+1,N,v,N,N-1)}}let y=new St;for(let[_,D,N]of[["position",d,3],["normal",f,3],["uv",g,2],["roadMask",x,4]])y.setAttribute(_,new et(D,N));return y.setIndex(m),y}function Hp({baseURL:i,profile:e="low",meadow:t,maxBytes:n=1572864}){let s=Xy(e),r=new AbortController,o=[],a=new Map,c,l,u;function h(){for(let g of o)g.userData.sharedMeadow||(g.dispose(),g.image.close());o.length=0}async function d(){let{signal:g}=r;if(!i||s.bytes>n||g.aborted)return!1;try{for(let x of s.files){if(t&&x.path.startsWith("Grass004/")){let _=await t();if(g.aborted)return!1;o.push(_);continue}let m=await fetch(new URL(x.path,i),{signal:g});if(!m.ok)throw Error(x.path);let p=await m.blob();if(p.size!==x.bytes)throw Error(x.path);let A=await createImageBitmap(p,{imageOrientation:"flipY",colorSpaceConversion:"none"});if(g.aborted||A.width!==x.size||A.height!==x.size)throw A.close(),Error(x.path);let y=new Gt(A);o.push(y),x.color&&(y.colorSpace=Tt),y.wrapS=y.wrapT=$t,y.anisotropy=s.anisotropy,y.needsUpdate=!0}return c=$h(o),!0}catch{return h(),!1}}function f(g){let x=a.get(g);if(x){g.removeFromParent(),g.geometry.dispose();for(let[m,p]of x)m.visible=p;a.delete(g)}}return{get gpuBytes(){return o.reduce((g,x)=>g+(x.userData.sharedMeadow?0:x.image.width**2*16/3),0)},get multi(){return l??=$h(o,c)},get material(){return c},load:()=>u??=d(),mount(g,x,m=[]){if(!c||r.signal.aborted)return null;let p=new Ht(qy({step:s.step,...x}),c);p.receiveShadow=!0,g.add(p),a.set(p,m.map(A=>[A,A.visible]));for(let A of m)A.visible=!1;return p},remove:f,dispose(){if(!r.signal.aborted){r.abort();for(let g of a.keys())f(g);l?.dispose(),c?.dispose(),h()}}}}var _a=new URL("../library/v7/",document.currentScript?.src||document.baseURI),Yy=["low","high","ultra"];function qp(){let i=new URLSearchParams(location.search).get("v7");if(i==="off"||i==="0")return null;if(Yy.includes(i))return i;let e=navigator.hardwareConcurrency||4,t=navigator.deviceMemory;return e<=4||t&&t<=4?"low":"high"}var Wp={pine:{glb:"pine_tree_01/pine_tree_01_a",h:20.35,imp:{file:"pine_tree_01_a",w:9.109,h:21.371,cy:10.097}},fir:{glb:"fir_sapling_medium/fir_sapling_medium_a",h:8.82,imp:{file:"fir_sapling_medium_a",w:5.548,h:9.262,cy:4.327}},leaf:{glb:"tree_small_02/tree_small_02",h:4.55,imp:{file:"tree_small_02",w:5.936,h:4.783,cy:2.253}}},Xp={boulder:{id:"boulder_01",size:1.8,lods:[100,25],imp:{r:1.126,c:[-.119,.43,-.034]}},cliff:{id:"rock_face_01",size:4.9,lods:[150,50,15],imp:null},fern:{id:"fern_02",size:.9,lods:[80,15],imp:null,variants:["fern_02_a","fern_02_b","fern_02_c","fern_02_d"]}},Ic={Grass004:{low:[512,0,0],high:[1024,512,0],ultra:[1024,1024,0],tile:3.2,relief:.9},mossy_rock:{low:[256,256,0],high:[512,512,256],ultra:[1024,512,512],tile:3}},Zy=[[/_cards_diff_512\.webp$/,"_cards_diff_1024.webp"],[/_cards_nor_256\.webp$/,"_cards_nor_512.webp"],[/_cross_diff_256\.webp$/,"_cross_diff_512.webp"],[/_cross_nor_128\.webp$/,"_cross_nor_256.webp"],[/tex\/(pine_tree_01|fir_sapling_medium|tree_small_02)\/256\//,"tex/$1/512/"],[/tex\/(boulder_01|rock_face_01)\/512\/(diff|nor)\.webp$/,"tex/$1/1024/$2.webp"],[/tex\/(boulder_01|rock_face_01|fern_02)\/256\/orm\.webp$/,"tex/$1/512/orm.webp"]];function Yp({renderer:i,scene:e,camera:t,profile:n,sky:s,ambient:r,sun:o}){let a=new xs;n==="ultra"&&a.setURLModifier(b=>Zy.reduce((H,[q,te])=>H.replace(q,te),b));let c=new Ms(a),l=new Jn(a),u=new Map;a.addHandler(/\.webp$/i,{load(b,H,q,te){let re=a.resolveURL(new URL(b,_a).href);u.has(re)||u.set(re,l.loadAsync(b)),u.get(re).then(Ce=>H(Ce.clone()),te)}});let h={textures:new Set,materials:new Set,geometries:new Set,meshes:[]},d={profile:n,ready:!1,failed:null,bytes:0,files:0,gpuTextures:0,instances:{},frame:[]},f=null,g=!1,x=!1,m=null,p=!1,A=!1,y={},_=new Map;function D(b,H){if(_.has(b))return _.get(b);let q=b;if((n==="low"||H&&n!=="ultra")&&q.isMeshStandardMaterial){let te=new hn({map:q.map,normalMap:q.normalMap,alphaTest:q.alphaTest,side:q.side,color:q.color,vertexColors:q.vertexColors});h.materials.add(te),q.dispose(),q=te}q.fog=!0,q.alphaTest>0&&(q.alphaTest=.22,q.color.multiplyScalar(1.34),q.toneMapped=!1),q.map&&(q.map.anisotropy=n==="low"?2:4),h.materials.add(q);for(let te of["map","normalMap","roughnessMap","metalnessMap","aoMap"])q[te]&&h.textures.add(q[te]);return _.set(b,q),q}function N(b,H,q){let te=new ds(b,H,q);return te.count=0,te.frustumCulled=!1,te.instanceMatrix.setUsage(Yr),e.add(te),h.meshes.push(te),te}function R(b,H,q=!1){let te=[];return x||(b.updateMatrixWorld(!0),b.traverse(re=>{if(re.isMesh){if(H){let Ce=re,Re=!1;for(;Ce;)Re||=Ce.name===H,Ce=Ce.parent;if(!Re)return}h.geometries.add(re.geometry),te.push({geometry:re.geometry,material:D(re.material,q),local:re.matrixWorld.clone()})}})),te}function L(b,H,q=null){if(x)return;let te={name:b,levels:H.map(re=>({px:re.px,parts:re.parts.map(Ce=>({...Ce,mesh:N(Ce.geometry,Ce.material,64)}))})),imp:q,list:[]};if(q){let re=new dt(1,1);re.setAttribute("cell",new li(new Float32Array(64),1).setUsage(Yr)),h.geometries.add(re),q.mesh=N(re,q.material,64)}y[b]=te,d.instances[b]=[0,0,0,0]}function v(b){h.textures.add(b);let H=new kt({map:b,toneMapped:!1,alphaTest:.3,side:wt});return H.onBeforeCompile=q=>{q.vertexShader=`attribute float cell;
`+q.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = vec2((mod(cell, 4.0) + vMapUv.x) / 4.0, 1.0 - (floor(cell / 4.0) + 1.0 - vMapUv.y) / 2.0);`)},H.customProgramCacheKey=()=>"v7-impostor",h.materials.add(H),H}let S=(b,H=!0)=>new Promise((q,te)=>l.load(new URL(b,_a).href,re=>{if(x){re.dispose(),te(new Error("disposed"));return}H&&(re.colorSpace=Tt),h.textures.add(re),q(re)},void 0,te)),T=new Map;function z(b,H=!0){return T.has(b)||T.set(b,S(b,H)),T.get(b)}let I=b=>new Promise((H,q)=>c.load(new URL(b,_a).href,H,void 0,q));async function P(){let b=n==="low",H=[];for(let[q,te]of Object.entries(Wp))H.push((async()=>{let[re,Ce,Re]=await Promise.all([b?null:I("models/"+te.glb+"_lod0.glb"),I("models/"+te.glb+"_lod1.glb"),z("impostors/"+te.imp.file+(n==="ultra"?"_imp_512.webp":"_imp_256.webp"))]);if(x)return;let Oe=[];re&&Oe.push({px:100,parts:R(re.scene)}),Oe.push({px:25,parts:R(Ce.scene,null,!0)}),L(q,Oe,{...te.imp,material:v(Re)}),y[q].height=te.h,y[q].tree=!0})());for(let[q,te]of Object.entries(Xp))H.push((async()=>{let re=te.lods.map((Oe,Ae)=>"models/"+te.id+"/"+te.id+"_lod"+Ae+".glb"),Ce=await Promise.all(re.map((Oe,Ae)=>b&&Ae===0?null:I(Oe))),Re=te.imp?await z("impostors/"+te.id+"_imp_512.webp"):null;if(!x)for(let Oe of te.variants||[null]){let Ae=[];Ce.forEach((be,Ie)=>be&&Ae.push({px:te.lods[Ie],parts:R(be.scene,Oe,Ie>0)})),L(Oe?q+":"+Oe:q,Ae,Re?{r:te.imp.r,c:te.imp.c,w:2*te.imp.r,h:2*te.imp.r,cy:te.imp.c[1],material:v(Re),prop:!0}:null),y[Oe?q+":"+Oe:q].height=te.size}})());await Promise.all(H)}let U=null;function F(b,H,q,te){let re=Ic[b],[Ce,Re,Oe]=re[n],Ae=te?n==="low"?new hn({color:H,side:wt}):new hi({color:H,side:wt,roughness:1,metalness:0}):new kt({color:H,side:wt});h.materials.add(Ae);let be={value:null};te||(Ae.toneMapped=!1,Ae.onBeforeCompile=Xe=>{Xe.uniforms.v7Nor=be,Xe.uniforms.v7Relief={value:re.relief},Xe.fragmentShader=`uniform sampler2D v7Nor;
uniform float v7Relief;
`+Xe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          #ifdef USE_MAP
          vec3 v7n = texture2D(v7Nor, vMapUv).xyz * 2.0 - 1.0;
          const vec3 v7L = vec3(-0.35, 0.45, 0.82);
          diffuseColor.rgb *= clamp(1.0 + v7Relief * (dot(normalize(v7n), normalize(v7L)) - normalize(v7L).z), 0.55, 1.35);
          #endif`)},Ae.customProgramCacheKey=()=>"v7-ground-"+(Re?"relief":"flat"));let Ie=(Xe,qe,Se)=>qe?z(`surfaces/${b}/${qe}/${Xe}.webp`,Se).then(tt=>(tt.wrapS=tt.wrapT=$t,tt.anisotropy=n==="low"?2:4,tt)):null;return da().then(()=>Promise.all([Ie("diff",Ce,!0),Ie("nor",Re,!1),Ie("orm",Oe,!1)])).then(([Xe,qe,Se])=>{x||(Ae.map=Xe,te?(Ae.normalMap=qe,Se&&(Ae.roughnessMap=Se,Ae.aoMap=Se,Ae.aoMapIntensity=.6)):qe?be.value=qe:Ae.onBeforeCompile=()=>{},Ae.color.setHex(q.tint??16777215),Ae.needsUpdate=!0,M(Ae))}).catch(()=>{q.map&&!x&&(Ae.map=q.map,Ae.color.copy(q.color),Ae.needsUpdate=!0)}),Ae}let w=new Map;function M(b){let H=w.get(b)||1;for(let q of["map","normalMap","roughnessMap","aoMap"])b[q]&&b[q].repeat.set(H,H)}function W(b){return!A||!g?b:(U||(U={...b,meadow:F("Grass004",6261300,b.meadow,!1),rock:F("mossy_rock",8222833,b.rock,!0)},w.set(U.meadow,9/Ic.Grass004.tile),w.set(U.rock,6/Ic.mossy_rock.tile)),U)}let O=Hp({baseURL:new URL("surfaces/",_a),profile:n,async meadow(){let b=await z("surfaces/Grass004/"+Ic.Grass004[n][0]+"/diff.webp");return b.wrapS=b.wrapT=$t,b.anisotropy=n==="low"?2:4,b.userData.sharedMeadow=!0,b}}),C=new Map,k=new Y;function X(b){if(!!f===b)return;if(!b){f.dispose(),f=null,e.add(s,r,o),s.material.map.needsUpdate=!0;return}e.remove(s,r,o),s.material.map.dispose(),f=Vp(e,i,{profile:n,baseURL:new URL("sky/",_a),azimuth:-1.84});let H=f;d.sky="gradient",H.load().then(q=>{H===f&&(d.sky=q)})}function J(b,H,q){let te=O.mount(b,{start:H,end:H+100,extent:20,...q});te&&C.set(H,te)}function ae(b,H,q,te,re,Ce,Re){let Oe=y[b];return Oe?(Oe.list.push({x:H,y:q,z:te,rot:re,scale:Ce,sector:Re,level:-1}),!0):!1}function Q(b,H,q,te,re,Ce,Re){if(!g)return!1;let Oe=b==="birch"?"leaf":re<14?"fir":"pine";return ae(Oe,H,q,te,Ce,re/Wp[Oe].h,Re)}function ue(b,H,q,te,re,Ce,Re,Oe=0){if(!g)return!1;let Ae=Xp[b];return ae(Ae.variants?b+":"+Ae.variants[Oe%Ae.variants.length]:b,H,q,te,re,Ce,Re)}function Me(b){O.remove(C.get(b)),C.delete(b);for(let H of Object.values(y))H.list=H.list.filter(q=>q.sector!==b)}function Ue(){for(let b of C.values())O.remove(b);C.clear();for(let b of h.meshes)b.count=0;for(let b of Object.values(y))b.list.length=0}let xe=new ct,$e=new ct,ot=new Ln,K=new Y,we=new Y,ge=new Y(0,1,0),ye=new ps,_e=new Sn,ke=new Be;function Le(b,H){if(b.instanceMatrix.count>=H)return b;let q=2**Math.ceil(Math.log2(H)),te=new ds(b.geometry,b.material,q);return te.frustumCulled=!1,te.instanceMatrix.setUsage(Yr),b.geometry.attributes.cell&&b.geometry.attributes.cell.count<q&&b.geometry.setAttribute("cell",new li(new Float32Array(q),1).setUsage(Yr)),e.remove(b),b.dispose(),e.add(te),h.meshes[h.meshes.indexOf(b)]=te,te}function oe(b,H,q,te){let re=H.length;for(let Ce=te?1:0;Ce<H.length;Ce++)if(b>=H[Ce].px){re=Ce;break}return q<0||re===q||te&&q===0?re:re<q?b>=H[q-1].px*1.15?re:q:b<H[q].px*.85?re:q}let Ee=0;function fe(b,H,q,te,re,Ce){if(!A||!g)return;f.update(t,k.set(te,re,Ce),H,q),O.material&&(O.material.userData.beam.value=Math.max(H.darkness,H.shelter),O.material.userData.rain.value=H.rain*(1-H.shelter)),U?.meadow.map&&U.meadow.color.setScalar(1-.66*H.darkness-.17*H.cloud);let Re=performance.now();Ee&&(d.frame.push(Re-Ee),d.frame.length>240&&d.frame.shift()),Ee=Re,i.getDrawingBufferSize(ke);let Oe=ke.y/(2*Math.tan(t.fov*Math.PI/360));t.updateMatrixWorld(),ye.setFromProjectionMatrix(xe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let Ae=t.position,be=n==="low"||b<.7,Ie=H.darkness||0,Xe=H.cloud||0,qe=1-.55*Ie-.2*Xe;for(let Se of Object.values(y)){let tt=Se.levels.map(()=>0),ne=0,Ne=Se.list.length;for(let Fe of Se.levels)for(let Pe of Fe.parts)Pe.mesh=Le(Pe.mesh,Ne);Se.imp&&(Se.imp.mesh=Le(Se.imp.mesh,Ne));let ze=Se.imp?.mesh.geometry.attributes.cell;for(let Fe of Se.list){let Pe=Se.height*Fe.scale;if(_e.center.set(Fe.x,Fe.y+Pe*.5,Fe.z),_e.radius=Pe*.75,!ye.intersectsSphere(_e))continue;let ve=Pe*Oe/Math.max(1,Ae.distanceTo(_e.center)),Ze=oe(ve,Se.levels,Fe.level,be&&Se.tree&&Se.levels.length>1);if(Fe.level=Ze,Ze<Se.levels.length){xe.compose(K.set(Fe.x,Fe.y,Fe.z),ot.setFromAxisAngle(ge,Fe.rot),we.setScalar(Fe.scale));for(let rt of Se.levels[Ze].parts)rt.mesh.setMatrixAt(tt[Ze],$e.multiplyMatrices(xe,rt.local));tt[Ze]++}else if(Se.imp){let rt=Ae.x-Fe.x,It=Ae.z-Fe.z,ut=Math.atan2(rt,It),Zt=Math.round((ut-Fe.rot)/(Math.PI/4))%8;Zt<0&&(Zt+=8);let dn=Se.imp.c?Se.imp.c[0]:0,In=Se.imp.c?Se.imp.c[2]:0,zt=Math.cos(Fe.rot),Fn=Math.sin(Fe.rot);xe.compose(K.set(Fe.x+(dn*zt+In*Fn)*Fe.scale,Fe.y+Se.imp.cy*Fe.scale,Fe.z+(-dn*Fn+In*zt)*Fe.scale),ot.setFromAxisAngle(ge,ut),we.set(Se.imp.w*Fe.scale,Se.imp.h*Fe.scale,1)),Se.imp.mesh.setMatrixAt(ne,xe),ze.setX(ne,Zt),ne++}}Se.levels.forEach((Fe,Pe)=>{for(let ve of Fe.parts)ve.mesh.count=tt[Pe],ve.mesh.instanceMatrix.needsUpdate=!0,ve.mesh.castShadow=n!=="low"&&Se.tree&&Pe===0&&tt[Pe]>0}),Se.imp&&(Se.imp.mesh.count=ne,Se.imp.mesh.instanceMatrix.needsUpdate=!0,ze.needsUpdate=!0,Se.imp.material.color.setScalar(qe)),d.instances[Se.name]=[...tt,ne]}}function V(){let b=performance.getEntriesByType("resource").filter(re=>re.name.includes("/library/v7/"));d.files=b.length,d.bytes=b.reduce((re,Ce)=>re+(Ce.transferSize||Ce.encodedBodySize||0),0);let H=0,q=new Set;for(let re of h.textures){if(q.has(re.source))continue;q.add(re.source);let Ce=re.image;Ce?.width&&(H+=Ce.width*Ce.height*4*(4/3))}d.gpuTextures=H+O.gpuBytes+(f?.gpuBytes||0);let te=[...d.frame].sort((re,Ce)=>re-Ce);d.frameP50=te.length?te[Math.floor(te.length*.5)]:null,d.frameP95=te.length?te[Math.floor(te.length*.95)]:null}return{get active(){return A},get ready(){return g},journey(b,H){A=!!b&&!x,X(A&&g),Ue(),!(!A||p)&&(p=!0,m=H,da().then(async()=>{x||(await P(),x||(d.road=await O.load()))}).then(()=>{x||(g=d.ready=!0,A&&(X(!0),m?.()))}).catch(q=>{if(!x){d.failed=String(q?.message||q),g=d.ready=!1,X(!1),Ue();for(let te of Object.values(y))te.list.length=0}}))},get multiMaterial(){return O.multi},get paved(){return A&&g&&!!O.material},terrain:W,road:J,tree:Q,prop:ue,drop:Me,clear:Ue,update:fe,snapshot(){return V(),{...d,frame:void 0,active:A,instances:JSON.parse(JSON.stringify(d.instances))}},dispose(){X(!1),O.dispose(),x=!0,A=!1;for(let b of h.meshes)e.remove(b),b.dispose();for(let b of h.geometries)b.dispose();for(let b of h.materials)b.dispose();for(let b of h.textures)b.dispose();T.clear(),u.clear()}}}function Ky(i,e=!1){let t=i.getContext("webgl2",{antialias:!0,alpha:!!e});if(!t)throw Error("WebGL 2");let n=new xc({canvas:i,context:t}),s=new Io,r=new nn(51,1,.12,1150),{sin:o,cos:a,PI:c,atan:l,abs:u}=Math,h=Y,d=247;function f(){return d=d*16807%2147483647,d/2147483647}function g(E,G,$){if(e&&E>=1024)return new Gt;let se=document.createElement("canvas");se.width=E,se.height=G,$(se.getContext("2d"),E,G);let j=new Hs(se);return j.colorSpace=Tt,j.wrapS=j.wrapT=$t,j.anisotropy=4,j}let x=new Set;function m(E){return x.add(E),E}let p=(E,G=null)=>m(new kt({color:E,map:G,side:wt})),A=(E,G=null)=>m(new hn({color:E,map:G,side:wt}));function y(E,G,$=s,se=0,j=0,Z=0){let le=new Ht(E,G);return $.add(le),le.position.set(se,j,Z),le}function _(E,G,$,se,j,Z,le,he){return y(new Dn(Z,le,he),G,E,$,se,j)}s.fog=new Ro(11254448,.0056);let D=new Ks(16775935,11182491,1.94);s.add(D);let N=new di(16772548,2.1);N.position.set(-5,7,-4),s.add(N);let R=g(4096,1024,(E,G,$)=>{let se=E.createLinearGradient(0,0,0,550);for(let[Z,le]of[[0,"#2c78bd"],[.56,"#72b7e5"],[.91,"#ffecc7"],[1,"#eeddb9"]])se.addColorStop(Z,le);E.fillStyle=se,E.fillRect(0,0,G,$);for(let Z=0;Z<100;Z++){let le=f()*G,he=220+f()*245,me=10+f()*45;for(let ce=0;ce<90;ce++){let Te=f()-.5;E.fillStyle="rgba(255,253,241,.12)",E.beginPath(),E.ellipse(le+Te*me*5,he-me*f()*(1-u(Te)*2),me*(.2+f()*.6),me*.24,0,0,7),E.fill()}}for(let Z=0;Z<4;Z++){E.fillStyle=["#a8b7c1","#90a7ae","#728e94","#617d76"][Z];for(let le=0;le<G;le++){let he=le*2*c/G,me=432+Z*17+24*o(9*he+Z*5)+11*o(26*he+Z*7)+4*o(71*he)+3*f();E.fillRect(le,me,1,600)}}let j=E.createLinearGradient(0,414,0,505);j.addColorStop(0,"#84999b00"),j.addColorStop(1,"#84999b"),E.fillStyle=j,E.fillRect(0,414,G,610)}),L=y(new Qt(600,600,942,100,1,!0),p(16777215,R));L.material.fog=!1,e||(L.material.onBeforeCompile=E=>{E.uniforms.hazeTint={value:s.fog.color},E.fragmentShader=`uniform vec3 hazeTint;
`+E.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
       diffuseColor.rgb = mix(hazeTint, diffuseColor.rgb, smoothstep(.50, .618, vMapUv.y));`)}),L.material.depthWrite=!1,L.renderOrder=-2;let v=xa(),S=v.seed%628/100,T=E=>v.parts[Math.max(0,Math.min(14,E))];function z(E){let G=E/100-.5,$=Math.floor(G),se=G-$;return T($).height+(T($+1).height-T($).height)*se*se*(3-2*se)}let I=E=>v.map==="alsace"?5*o(E/22+S):27*o(E/85+S)+10*o(E/48-S),P=E=>v.map==="alsace"?.47*o(E/23+S):(3*a(E/81+S)+1.2*o(E/44))*z(E),U=E=>-l((I(E+1)-I(E-1))/2),F=null,w=0,M=Ji,W=E=>Pp(E-w),O=new URLSearchParams(location.search).get("multilane")!=="off";function C(E=!1){if(F?.dispose(),F=null,E&&O&&ee?.paved&&k())try{F=_p(v,B,ee.multiMaterial,(G,$)=>new h(I(G)+$,xe(G,$),-G))}catch(G){console.warn("Repli E18",G)}w=0,M={...Ji,from:Ji.from+w,to:Ji.to+w}}let k=()=>Ss(v),X=E=>v.pump!=null&&u(E-v.pump)<52,J=E=>X(E)||v.map!=="alsace"&&["station","parking","peage"].includes(v.game)&&[383,758,1133,1508].some(G=>u(G-E)<15);function ae(E,G){let $=me=>{let ce=T(me).kind;return ce==="coast"?G?0:me%3===1?.3:1:ce==="village"||ce==="urban"?.3:1},se=Math.floor(E/100),j=E-se*100;if(j>=30&&j<=70)return $(se);let[Z,le,he]=j<30?[$(se-1),$(se),(j+30)/60]:[$(se),$(se+1),(j-70)/60];return Z+(le-Z)*he*he*(3-2*he)}function Q(E){let G=Math.floor(E/100),$=E-G*100,se=Z=>T(Z).kind==="coast",j=Z=>Z>=1?1:Z*Z*(3-2*Z);return se(G)?(se(G-1)?1:j($/30))*(se(G+1)?1:j((100-$)/30)):0}let ue=E=>{let G=20+3.2*o(E/23+1.3)+2.1*o(E/9.7+4)+(1-Q(E))*35;if(!ee?.paved)return G;let $=v.side>0&&v.pump!=null?1-fn.smoothstep(u(E-v.pump),40,66):0;return Math.max(G,26*$,F?F.reserve(E,v.side)+8:0)},Me=E=>P(E)-.5,Ue=(E,G)=>G*v.side>=8&&[Math.floor(E/100),Math.floor((E+3)/100),Math.floor((E-3)/100)].some($=>T($).kind==="coast");function xe(E,G){if(!F)return $e(E,G);let $=F.reserve(E,G);return u(G)<=$?P(E):fn.lerp(P(E),$e(E,G),fn.smoothstep(u(G),$,$+4))}function $e(E,G){if(J(E)&&G>0&&G<18)return P(E);let $=z(E),se=0,j=0;if(k()&&G*v.side>=8){let le=Q(E);if(le>0){j=le;let he=Math.min(1,Math.max(0,(u(G)-ue(E)+9)/13)),me=Math.min(1,(u(G)-8)/4);se=le*me*me*1.9*he*he*(3-2*he)}}else if(G*v.side>=9){let le=Math.floor(E/100),he=me=>T(me).kind==="coast";if(he(le)||E%100===0&&he(le-1))return P(E)-.55}let Z=0;if(k()){let le=u(G),he=W(E);if(Z=Math.min(1,Math.max(0,(le-11)/35))*(1-he)*ae(E,G*v.side>0)*(6*o(E/173+G/97+S)*o(E/61-S)+4*o(E/89-G/53)+4),he>0&&le>6.6){let ce=1-Math.min(1,Math.max(0,(le-25)/55)),Te=E>=M.from&&E<=M.to,Ve=Math.min(1,(le-6.6)/(Te?1:4+22*(1-he)));Z+=he*M.top*Ve*Ve*(3-2*Ve)*ce*ce*(3-2*ce)}}return Z+P(E)-se+Math.max(0,u(G)-6)*(1-j)*$*(.081+.075*o(E/59+G/53+S)+.045*a(G/15)+($>1.3?.105*($-1.3):0))}function ot(E,G,$,se){for(let j=0;j<se;j++)E.fillStyle=f()>.5?"#ffffff20":"#00000026",E.fillRect(f()*G,f()*$,1+f()*2,1+f()*2)}let K=g(512,1024,(E,G,$)=>{E.fillStyle="#575858",E.fillRect(0,0,G,$);for(let se of[65,187,325,447]){let j=E.createLinearGradient(se-45,0,se+45,0);j.addColorStop(0,"#16161700"),j.addColorStop(.5,"#16161730"),j.addColorStop(1,"#16161700"),E.fillStyle=j,E.fillRect(se-45,0,90,$)}E.fillStyle="#fffcde";for(let se of[15,489])E.fillRect(se,0,8,$);E.fillRect(251,0,10,340);for(let se=0;se<23;se++){E.beginPath(),E.strokeStyle=se%3?"#171f232b":"#ffffff12";let j=f()*G,Z=f()*$;E.moveTo(j,Z);for(let le=0;le<12;le++)E.lineTo(j+=f()*10-4,Z+=f()*14);E.stroke()}ot(E,G,$,19e4)}),we=["#9ca849","#d2ad54","#809142","#b5bb52","#a99351","#759447"].map(E=>p(16777215,g(256,256,(G,$,se)=>{G.fillStyle=E,G.fillRect(0,0,$,se);for(let j=0;j<256;j+=8)G.fillStyle="#30270925",G.fillRect(j,0,3,se);for(let j=0;j<550;j++)G.fillStyle=j%2?"#24351f12":"#f4df831c",G.fillRect(f()*$,f()*se,2+f()*6,3+f()*18);ot(G,$,se,3e4)}))),ge=p(16777215,g(256,256,(E,G,$)=>{E.fillStyle="#837868",E.fillRect(0,0,G,$);for(let se=0;se<16;se++)for(let j=-1;j<8;j++)E.fillStyle=["#c8b296","#c2ad92","#d1bc9f","#bda98f"][Math.floor(f()*4)],E.fillRect(j*32+se%2*16,16*se,31,15);ot(E,G,$,13e3)})),ye=p(16777215,K),_e=p(12168334),ke=we[0],Le,oe;function Ee(E,G,$,se,j,Z,le=1,he=0,me=xe,ce=[1,1,1]){let Te=[],Ve=[],lt=[],yt=[],Qe=typeof $=="function"?$:()=>$,Ft=typeof se=="function"?se:()=>se,Mt=ee?.paved&&me===Me?4:Math.ceil(u(Ft(E)-Qe(E))/(u(Qe(E))<12?1.6:6))||2,Jt=k();for(let Pt=E,Bn=0;Pt<=G;Pt+=2,Bn++){let es=0,Kt=0,kn=Qe(Pt),Rs=Ft(Pt);for(let zn=0;zn<=Mt;zn++){let _i=kn+(Rs-kn)*zn/Mt,dr=me(Pt,_i);zn&&(es+=Math.hypot((Rs-kn)/Mt,dr-Kt)),Kt=dr,Te.push(I(Pt)+_i,dr+he,-Pt),Ve.push(Jt?u(Rs-kn)>.001?le*es/u(Rs-kn):0:le*zn/Mt,Pt/Z);let ts=me===xe&&v.map!=="alsace"&&Pt>810+w&&Pt<883+w&&u(_i)<6?.43:1;for(let[at,_n,yn]of oe){if(u(at-Pt)>yn)continue;let vn=((at-Pt)**2+(_i-_n)**2)/(yn*yn);vn<1&&(ts=Math.min(ts,.42+.58*vn*vn))}let pr=typeof ce=="function"?ce(Pt,_i):ce;yt.push(ts*pr[0],ts*pr[1],ts*pr[2]);let Ii=Bn*(Mt+1)+zn;Bn&&zn&&lt.push(Ii-Mt-2,Ii-Mt-1,Ii,Ii-Mt-2,Ii,Ii-1)}}let en=new St;en.setAttribute("position",new et(Te,3)),en.setAttribute("uv",new et(Ve,2)),en.setAttribute("color",new et(yt,3)),en.setIndex(lt),j.vertexColors=!0,ee&&!j.isMeshBasicMaterial&&en.computeVertexNormals(),y(en,j,Le)}let fe=g(384,512,(E,G,$)=>{E.fillStyle="#544130",E.beginPath(),E.moveTo(180,512),E.lineTo(193,100),E.lineTo(202,512),E.fill();for(let se=0;se<85;se++){let j=f()*6.28,Z=Math.sqrt(f()),le=192+138*a(j)*Z,he=211+140*o(j)*Z;E.strokeStyle="#4c412a",E.lineWidth=4,E.beginPath(),E.moveTo(192,390),E.lineTo(le,he),E.stroke();for(let me=0;me<230;me++){let ce=f()*6.28,Te=f()*45;E.fillStyle=["#263d23","#3b5727","#56722c","#829738","#acb842"][Math.max(0,Math.min(4,Math.floor(1.7+(190-le-he+200)/145-o(ce)*Te/31+f())))],E.beginPath(),E.arc(le+a(ce)*Te,he+o(ce)*Te,2+f()*8,0,7),E.fill()}}}),V=p(16777215,fe);V.alphaTest=.43;let b=p(16777215,g(128,128,E=>{let G=E.createRadialGradient(64,64,5,64,64,64);G.addColorStop(0,"#201707a0"),G.addColorStop(1,"#20170700"),E.fillStyle=G,E.fillRect(0,0,128,128)}));b.transparent=!0,b.depthWrite=!1;let H=p(16777215,g(256,64,E=>{for(let G=0;G<900;G++){let $=f()*256;E.strokeStyle=["#7b8324","#abb13a","#c1ac48","#727527"][G%4],E.lineWidth=1.6,E.beginPath(),E.moveTo($,64),E.lineTo($+f()*14-7,18+46*f()),E.stroke(),G%30===0&&(E.fillStyle=G%60?"#f8eaca":"#c4451a",E.fillRect($,f()*36+6,3,4))}}));H.alphaTest=.42;let q=p(16777215,g(256,128,E=>{for(let G=0;G<256;G+=4){E.fillStyle="#594425",E.fillRect(G,32,4,96);for(let $=0;$<20;$++)E.fillStyle=["#486120","#78962b","#8f9e32","#384b17"][$%4],E.fillRect(G,16+63*f(),6,13)}}));q.alphaTest=.5;let te=A(5847594),re=A(11880485),Ce=A(16770741),Re=A(16777215),Oe=["#ffe2ac","#e9a160","#edc6a9","#d9e5d6"].map(E=>A(16777215,g(256,256,G=>{G.fillStyle=E,G.fillRect(0,0,256,256);for(let $=0;$<2;$++)for(let se=0;se<3;se++){let j=se*85,Z=$*128;G.fillStyle="#573425",G.fillRect(j,Z,7,128),G.fillRect(j,Z,86,9),G.fillStyle="#375349",G.fillRect(j+16,Z+34,60,55),G.fillStyle="#fff8e0",G.fillRect(j+28,Z+30,36,64),G.fillStyle="#375058";for(let le=0;le<4;le++)G.fillRect(j+31+le%2*16,Z+34+Math.floor(le/2)*28,13,25);G.fillStyle="#792c20",G.fillRect(j+26,Z+93,40,9)}ot(G,256,256,4e3)})));function Ae(E,G,$,se,j,Z){let le=new gt;E.add(le),le.position.set(G,$,se),le.rotation.y=f()*.6-.3;let he=["sud","balkans"].includes(Z.zone);if(Z.kind==="urban"){let ce=2+Math.floor(f()*5);for(let Te=0;Te<ce;Te++)_(le,cr[(ce+(he?0:1))%3],0,2+Te*4,0,10,4.05,10);_(le,Fn,0,4*ce+.2,0,10.5,.4,10.5),_(le,Ce,2,4*ce+1,0,3,1.5,2);return}if(Z.zone!=="rhin"){if(_(le,he?cr[0]:cr[1],0,2.4,0,7,7.2,9),he){_(le,re,0,6,0,7.8,.4,9.7),_(le,Ce,1,6.6,0,2,1.2,3);return}}else _(le,Oe[Math.floor(f()*4)],0,2.75,0,7,6.5,9);_(le,te,0,1.32,4.55,1.22,2.77,.16);for(let ce of[-1,1])_(le,te,2.2*ce,3.54,4.61,1.7,.16,.41),_(le,re,2.2*ce,3.72,4.69,1.13,.21,.23),_(le,Fn,ce*3.54,2.7,.4,.15,5.6,.15);if(Z.zone==="alpes"){_(le,te,0,3.34,4.91,7,.2,1.13);for(let ce=-8;ce<=8;ce++)_(le,te,ce*.4,3.85,5.37,.19,1,.12)}let me=new ci;me.moveTo(-3.5,6),me.lineTo(0,10),me.lineTo(3.5,6),y(new qo(me,{depth:9,bevelEnabled:!1}),Ce,le,0,0,-4.5);for(let ce of[-1,1])_(le,Z.zone==="ouest"||Z.zone==="nord"?Fn:re,ce*1.95,7.85,0,6,.28,10).rotation.z=-ce*.85,_(le,te,ce*1.3,7,4.52,.17,2.1,.12);_(le,te,0,7.9,4.53,.22,4,.1),_(le,te,0,7,4.52,5.5,.18,.1),_(le,Ce,2,8,-2,.67,3,.78),j&&(_(le,Ce,0,9,3,4,19,4),_(le,te,0,16,5.02,1.4,2.4,.15),y(new Ws(3.4,12,8),Fn,le,0,24,3))}function be(E,G,$,se,j=[0,1,2,3]){let Z=Lp(2),le=at=>at[Math.floor(f()*at.length)],he=se==="church",me=se==="barn",ce=he?8.5:me?9+f()*3:5.6+f()*3.4,Te=he?15:me?13+f()*5:7+f()*3.5,Ve=he||me?1:f()<.4?2:1,lt=he?6.4:me?4.6+f():Ve===2?5.7:3.1+f()*.4,yt=me?.62:.68+f()*.12,Qe=he?Z.render:me?Z.walls[f()<.7?0:3]:Z.walls[le(j)],Ft=he||me?Z.roofs[0]:Z.roofs[j.roof||0],Mt=U(G)+(he?0:f()<.45?c/2:0)+(f()-.5)*.5,Jt=Math.cos(Mt),en=Math.sin(Mt),Pt=1/0,Bn=-1/0;for(let at of[-1,-.33,.33,1])for(let _n of[-1,-.33,.33,1]){let yn=at*(ce+.6)/2,vn=_n*(Te+.6+(he?9:0))/2-(he?2.2:0),Pn=xe(G-(-yn*en+vn*Jt),$+(yn*Jt+vn*en));Pt=Math.min(Pt,Pn),Bn=Math.max(Bn,Pn)}let es=Bn+.35,Kt=new gt;E.add(Kt),Kt.position.set(I(G)+$,es,-G),Kt.rotation.y=Mt;let kn=(at,_n,yn,vn,Pn,Cs,ns)=>ma(_(Kt,at.m,_n,yn,vn,Pn,Cs,ns),Pn,Cs,ns,at.size),Rs=es-Pt+.4;kn(Z.stone,0,-Rs/2+.05,0,ce+.3,Rs,Te+.3),kn(Qe,0,lt/2,0,ce,lt,Te);let zn=ce/2*Math.tan(yt),_i=new ci;_i.moveTo(-ce/2,0),_i.lineTo(ce/2,0),_i.lineTo(0,zn);for(let at of[-1,1]){let _n=y(Dp(new gs(_i),Qe.size),Qe.m,Kt,0,lt,at*Te/2);at<0&&(_n.rotation.y=c);let yn=ce/2/Math.cos(yt)+.55,vn=kn(Ft,at*ce/4+at*.05,lt+zn/2+.12,0,yn,.18,Te+.9);vn.rotation.z=-at*yt;for(let Pn of[-1,1]){let Cs=_(Kt,Z.trim,at*ce/4,lt+zn/2+.05,Pn*(Te/2+.47),yn,.22,.06);Cs.rotation.z=-at*yt,_(Kt,Z.trim,at*ce/2,lt/2,Pn*Te/2,.2,lt,.2)}}let dr=(at,_n,yn,vn,Pn,Cs)=>{let ns=new gt;Kt.add(ns),ns.position.set(at,_n,yn),ns.rotation.y=vn,_(ns,Z.trim,0,0,.03,Pn+.24,Cs+.24,.08),_(ns,Z.glass,0,0,.06,Pn,Cs,.05)},ts=he?[3.2]:me?[]:Ve===2?[1.6,4.2]:[1.65],pr=he?[1.1,2.6]:[.95,1.15],Ii=(f()-.5)*(Te-3);for(let at of[-1,1]){let _n=Math.max(1,Math.floor((Te-1.5)/2.6));for(let yn of ts)for(let vn=0;vn<_n;vn++){let Pn=-Te/2+Te/_n*(vn+.5);at>0&&yn===ts[0]&&Math.abs(Pn-Ii)<1.4||dr(at*ce/2,yn,Pn,at*c/2,pr[0],pr[1])}!he&&!me&&dr(0,Ve===2?4.2:lt+zn*.35,at*Te/2,at>0?0:c,.8,.9)}if(me){let at=new gt;Kt.add(at),at.position.set(ce/2,1.6,0),at.rotation.y=c/2,_(at,Z.trim,0,0,.03,3.8,3.4,.08),kn({m:Qe.m,size:Qe.size},0,0,.06,3.4,3.1,.05);for(let _n of[-1,1])_(at,Z.trim,0,0,.1,4.4,.16,.04).rotation.z=_n*.74}else{let at=new gt;Kt.add(at),at.position.set(ce/2,he?1.3:1.12,he?Te/2-1.6:Ii),at.rotation.y=c/2,_(at,Z.trim,0,0,.03,he?1.9:1.3,he?2.8:2.35,.08),_(at,Z.glass,0,-.06,.06,he?1.5:1,he?2.6:2.15,.05),f()<.5&&!he&&_(Kt,Z.stone.m,ce*.18,lt+zn*.7,-Te*.2,.6,1.6,.6)}if(he){let at=-Te/2-2.1;kn(Z.render,0,6.5,at,4.2,13,4.2),_(Kt,Z.glass,0,11.3,at,4.26,1.4,1.2),_(Kt,Z.glass,0,11.3,at,1.2,1.4,4.26);let _n=y(new Ws(3.2,9,4),Z.roofs[0].m,Kt,0,17.5,at);_n.rotation.y=c/4,_(Kt,Z.trim,0,22.4,at,.12,1.4,.12),_(Kt,Z.trim,0,22.6,at,.7,.12,.12)}return Ze(E,I(G)+$,G,$,Math.max(ce,Te)+3),Math.max(ce,Te)/2+(he?6:2)}function Ie(E,G){let $=le=>{let he=Math.sin(le)*43758.5453;return he-Math.floor(he)},se=$(E*12.9898+G*78.233+v.seed);if(se>.38)return null;let j=E+22+$(se*91.7)*56,Z=G*(30+$(se*37.1)*24);return X(j)&&Z>0&&Z<40||G>0&&J(j)||[383,758,1133,1508,156,1056,548].some(le=>u(le-j)<30)||Ue(j,Z)||ve(j,Z,30)||W(j)>0?null:[j,Z]}function Xe(E,G,$,se,j,Z,le=[]){let he=Ip({pine:ws,birch:V,flowers:null},4),me=(Te,Ve)=>F?.blocked(Te,Ve,4)||X(Te)&&Ve>0&&Ve<21||Z&&u(Ve)<64||$>0&&J(Te)&&u(Ve)<26||u(Ve)<21&&[383,758,1133,1508,156,1056,548].some(lt=>u(lt-Te)<19)||$===1&&G%300===0&&u(Te-G-42)<11&&u(Ve)<13||le.some(([lt,yt,Qe])=>(lt-Te)**2+(yt-Ve)**2<Qe*Qe),ce=Math.round(se.trees*1.15);for(let Te=0;Te<ce;Te++){let Ve=G+f()*100,lt=wc(Ve,$,v.seed);if(f()>.12+.88*lt)continue;let Qe=f()<(lt<.45?.55:.22),Ft=Qe?pa.birch:pa.pine,Mt=(Qe?7:8.5)+f()*(Qe?6:9)*(.7+.5*lt),Jt=Mt*Ft.ratio,en=6.2+Jt/2,Pt=$*(en+(lt>.6&&Te%3?f()*14:f()*120)),Bn=I(Ve)+Pt,es=xe(Ve,Pt);if(me(Ve,Pt)||j==="coast"&&u(Pt)>90||Ue(Ve,Pt)||ve(Ve,Pt,Jt))continue;oe.push([Ve-1,Pt+2,Mt*.4]),u(Pt)<48&&Ze(E,Bn,Ve,Pt,Jt*.75);let Kt=f()*c;if(!ee?.tree(Qe?"birch":"pine",Bn,es-.15,-Ve,Mt,Kt,G))for(let kn of[0,1.57])y(new dt(Jt,Mt),Qe?he.birch:he.pine,E,Bn,es+Mt*.5-.15,-Ve).rotation.y=kn+Kt}ee?.ready&&qe(G,$,j,me);for(let Te=0;Te<14;Te++){let Ve=G+f()*100;if(wc(Ve,$,v.seed)>.55&&f()>.25)continue;let yt=1.4+f()*1.6,Qe=yt/pa.flowers.ratio,Ft=$*(6.8+yt/2+f()*(Te<5?4:40)),Mt=I(Ve)+Ft;me(Ve,Ft)||Ue(Ve,Ft)||ve(Ve,Ft,yt)||(y(new dt(yt,Qe),he.flowers,E,Mt,xe(Ve,Ft)+Qe*.5-.05,-Ve).rotation.y=f()*c)}}function qe(E,G,$,se){let j=(v.seed*7919+E*131+(G>0?17:0))%2147483646+1,Z=()=>(j=j*48271%2147483647)/2147483647,le=(he,me,ce)=>!se(he,me)&&!Ue(he,me)&&!ve(he,me,ce)&&!($==="coast"&&u(me)>90);for(let he=0;he<34;he++){let me=E+Z()*100,ce=wc(me,G,v.seed),Te=G*(7.2+Z()*(he<12?6:40)),Ve=.9+Z()*1.1,lt=Z()*c*2,yt=Math.floor(Z()*4);ce<.35||Z()>ce||!le(me,Te,1.2)||ee.prop("fern",I(me)+Te,xe(me,Te)-.04,-me,lt,Ve,E,yt)}for(let he=0;he<4;he++){let me=E+Z()*100,ce=.5+Z()*1.3,Te=G*(7.6+ce+Z()*70),Ve=Z()*c*2;Z()<.35||!le(me,Te,2*ce)||ee.prop("boulder",I(me)+Te,xe(me,Te)-.25*ce,-me,Ve,ce,E)}if($!=="coast"&&Z()<.55){let he=E+10+Z()*80,me=1.3+Z()*1.4,ce=G*(26+Z()*80),Te=(G>0?-c/2:c/2)+(Z()-.5)*1.2;le(he,ce,6*me)&&ee.prop("cliff",I(he)+ce,xe(he,ce)-1.1*me,-he,Te,me,E)}}let Se=()=>[...v.pump!=null?[[v.pump-40,v.pump+40]]:[],...["peage","parking"].includes(v.game)?[383,758,1133,1508].map(E=>[E-14,E+14]):[]];function tt(E,G,$){let se=[[E,G]];for(let[j,Z]of $){let le=Math.floor(j/2)*2,he=Math.ceil(Z/2)*2;se=se.flatMap(([me,ce])=>he<=me||le>=ce?[[me,ce]]:[[me,le],[he,ce]].filter(([Te,Ve])=>Ve-Te>=2))}return se}let ne=[[1,1,1],[.87,.9,.79],[.79,.83,.68]],Ne=(E,G)=>{let $=Math.min(1,Math.max(0,.5+.55*o(E/57+G/31+S)*o(G/23-E/91)))*2,se=ne[Math.floor($)>1?1:Math.floor($)],j=ne[Math.min(2,Math.floor($)+1)],Z=$-Math.floor($);return[se[0]+(j[0]-se[0])*Z,se[1]+(j[1]-se[1])*Z,se[2]+(j[2]-se[2])*Z]};function ze(E,G){let $=[156,1056].map(j=>({from:j-2.9,to:j+2.9,side:-1}));if(v.pump!=null&&$.push({from:v.pump-38,to:v.pump+38}),["peage","parking"].includes(v.game))for(let j of[383,758,1133,1508])$.push({from:j-12,to:j+12});let se={accesses:$,sample(j,Z){let le=xe(j,Z);if(!F&&Z<-4&&$.some(he=>he.side===-1&&j>=he.from-1&&j<=he.to+1)&&(le=fn.lerp(P(j),le,fn.smoothstep(-Z,18,20))),u(Z)>=(F?32:20)){let he=Math.floor(j/2)*2;le=fn.lerp(xe(he,Z),xe(he+2,Z),(j-he)/2)}return new h(I(j)+Z,le,-j)},shore(j,Z){return Z*v.side-ue(j)+4.3},shade(j,Z){let le=j>810+w&&j<883+w&&u(Z)<6.6?.73:1;for(let[he,me,ce]of oe){if(u(j-he)>ce)continue;let Te=((j-he)**2+(Z-me)**2)/(ce*ce);Te<1&&(le=Math.min(le,.42+.58*Te*Te))}return le}};F?.mount(E,G,se)||ee.road(E,G,se)}function Fe(E,G,$){let se=ee?ee.terrain(Ts(2)):Ts(2);G===Math.floor(M.from/100)*100&&It(E);for(let j of[-1,1]){if(!ee?.paved){Ee(G,G+100,j*4,j*6.2,se.gravel,3,2.2/3);for(let[Z,le]of j>0?tt(G,G+100,Se()):[[G,G+100]])Ee(Z,le,j*3.92,j*4.9,se.edgeGravel,3,1,.012);Ee(G,G+100,j*6.2,j*9,se.meadow,8,2.8/8);for(let[Z,le]of j>0?tt(G,G+100,Se()):[[G,G+100]])Ee(Z,le,j*5.1,j*7.6,se.edgeGrass,4,1,.02)}if($==="coast"&&j===v.side){Pe(E,G,j,se);continue}Ee(G,G+100,j*(F?32:ee?.paved?20:9),j*209,se.meadow,9,(ee?.paved?189:200)/9,0,xe,Ne)}}function Pe(E,G,$,se){let j=qh(2),Z=Q,le=ce=>ue(ce)-4.3,he=(ce,Te)=>.6*o(ce/7.3+Te)+.4*o(ce/3.1+2*Te),me=ce=>Math.max(0,Math.min(1,(o(ce/31+S)-.15)/.45))*Z(ce);Ee(G,G+100,$*(F?32:ee?.paved?20:9),$*209,se.meadow,9,(ee?.paved?189:200)/9,0,xe,Ne),ee?.paved||(Ee(G,G+100,ce=>$*(le(ce)-(2+.7*he(ce,1))*Z(ce)),ce=>$*(le(ce)+3.5*Z(ce)),j.wetSand,4,1.2),Ee(G,G+100,ce=>$*(le(ce)-(5.2+1.6*he(ce,2))*Z(ce)),ce=>$*(le(ce)-(.7-.4*he(ce,3))*Z(ce)),j.gravel,3,1.6),Ee(G,G+100,ce=>$*(le(ce)-(6.4+1.4*he(ce,4))*me(ce)),ce=>$*(le(ce)+(1.2+.6*he(ce,5))*me(ce)),j.rock,5,1.4)),Ee(G,G+100,$*9,$*209,j.water,14,200/14,0,Me,(ce,Te)=>{let Ve=.9+.18*Math.min(1,u(Te)/160);return[Ve,Ve,Ve]});for(let ce=0,Te=3+Math.floor(f()*2);ce<Te;ce++){let Ve=G+12+f()*76;if(!(Z(Ve)<.8))for(let lt=0,yt=4+Math.floor(f()*4);lt<yt;lt++){let Qe=Ve+(f()-.5)*5,Ft=$*(le(Qe)+.3+f()*1.8),Mt=1.3+f()*.9,Jt=Mt*(287/320),en=Math.max(xe(Qe,Ft),Me(Qe))-.12,Pt=f()*c;if(!(ee?.paved&&$>0&&J(Qe)&&Ft<18))for(let Bn of[Pt,Pt+c/2])y(new dt(Jt,Mt),j.reeds,E,I(Qe)+Ft,en+Mt/2,-Qe).rotation.y=Bn}}}function ve(E,G,$=0){let se=u(G)-$/2;return E>M.from-6&&E<M.to+6&&se<9?!0:[M.from,M.to].some(j=>u(E-j)<5+$/2)&&u(G)<34}function Ze(E,G,$,se,j){let Z=u(xe($,se+1)-xe($,se-1))+u(xe($+1,se)-xe($-1,se));y(new dt(j,j),b,E,G,xe($,se)+.06+Z*j/4,-$).rotation.x=-c/2}function rt(E,G,$){let se=Ts(2);for(let j=0;j<70;j++){let Z=G+f()*100,le=j<50,he=.7+f()*(le?1.1:1.6),me=$*(le?6.7+f()*2.4:9+f()*22),ce=he*(.26+f()*.14),Te=le?U(Z)+(f()-.5)*.5:f()*c;f()<.28||F?.blocked(Z,me,1)||Ue(Z,me)||ve(Z,me,he)||J(Z)&&u(me)<26||(y(new dt(he,ce),se.tufts,E,I(Z)+me,xe(Z,me)+ce/2-.06,-Z).rotation.y=Te)}}function It(E){let G=ee?ee.terrain(Ts(2)):Ts(2);Ee(M.from,M.to,-7.6,7.6,G.meadow,8,2,0,($,se)=>$e($,7.6*Math.sign(se||1))+.1,ne[1]);for(let $ of[M.from,M.to]){let se=new ci;se.moveTo(-34,-1.5),se.lineTo(34,-1.5),se.lineTo(34,M.top+1.2),se.lineTo(-34,M.top+1.2);let j=new Xs;j.moveTo(-5.05,-.2),j.lineTo(5.05,-.2),j.lineTo(5.05,5),j.quadraticCurveTo(5.05,6.9,0,6.9),j.quadraticCurveTo(-5.05,6.9,-5.05,5),se.holes.push(j);let Z=new gs(se,8),le=Z.attributes.uv;for(let me=0;me<le.count;me++)le.setXY(me,le.getX(me)/6,le.getY(me)/6);let he=new gt;E.add(he),he.position.set(I($),P($),-$),he.rotation.y=U($),y(Z,G.rock,he),ma(_(he,G.concrete,0,7.55,.25,13.4,1.3,.7),13.4,1.3,.7,3);for(let me of[-1,1])ma(_(he,G.concrete,me*6.1,3.2,.25,1.3,7.4,.7),1.3,7.4,.7,3)}}let ut=[],Zt=A(1514274),dn=new Map;function In(E,G=!1){let $=new Map;E.updateMatrixWorld(),E.traverse(se=>{if(!se.isMesh)return;let j=se.geometry.index?se.geometry.toNonIndexed():se.geometry.clone();j.applyMatrix4(se.matrixWorld);let Z=se.material;if(G&&x.has(Z)&&!Z.map&&!Z.vertexColors&&!Z.transparent&&!Z.alphaTest&&!Z.polygonOffset&&Z.side===wt&&(Z.isMeshBasicMaterial||Z.isMeshLambertMaterial)&&!Z.emissive?.getHex()&&j.attributes.uv&&j.attributes.normal&&!j.attributes.color){let le=new Float32Array(j.attributes.position.count*3);for(let he=0;he<le.length;he+=3)Z.color.toArray(le,he);if(j.setAttribute("color",new Vt(le,3)),!dn.has(Z.type)){let he=m(Z.clone());he.color.set(16777215),he.vertexColors=!0,dn.set(Z.type,he)}Z=dn.get(Z.type)}$.has(Z)||$.set(Z,[]),$.get(Z).push(j)}),E.clear();for(let[se,j]of $){let Z=vp(j);se.isMeshBasicMaterial&&Z.deleteAttribute("normal"),y(Z,se,E)}}let zt=1500,Fn=A(4608353),cr=["#f5c087","#ebdfce","#a0b7bc"].map(E=>A(16777215,g(256,128,G=>{G.fillStyle=E,G.fillRect(0,0,256,128);for(let $=14;$<256;$+=61)G.fillStyle="#fffbec",G.fillRect($,18,38,77),G.fillStyle="#394e5b",G.fillRect($+4,22,30,67),G.fillStyle="#b8d0d5",G.fillRect($+6,25,25,25),G.fillStyle="#634f44",G.fillRect($-4,94,46,6)}))),ws=p(16777215,g(256,512,E=>{E.fillStyle="#594432",E.fillRect(122,156,12,356);for(let G=450;G>=12;G-=7){let $=G*.24;for(let se of[-1,1]){E.fillStyle=["#203f38","#2d5342","#356148","#4b754b"][Math.floor(f()*4)],E.beginPath(),E.moveTo(128,G-64);for(let j=12;j>=0;j--)E.lineTo(128+se*j*$/12,G-30+j*3+f()*14);E.fill()}}}));ws.alphaTest=.45;let Es=p(16777215,g(256,256,E=>{E.fillStyle="#409eaf",E.fillRect(0,0,256,256);for(let G=0;G<460;G++)E.fillStyle=G%2?"#ffffff36":"#133f5c22",E.fillRect(f()*256,f()*256,f()*26,1)})),no=p(14993286),$i=p(10920344),ur=p(16777215);function ya(E,G){let $=[],se=[],j=[];for(let le=0;le<=20;le++){let he=E+5*le,me=z(he),ce=o(he/32+G+S)*21+o(he/11)*6+o(he*3)*2,Te=35+Math.max(0,me-1)*(73+ce),Ve=Math.max(0,Te-105);[[115,-18,6388595],[166,Te*.58,6518918],[195,Te-Ve*.88,10267317],[202,Te-Ve*.8,14936045],[209,Te,16776436]].forEach(([yt,Qe,Ft],Mt)=>{let Jt=new Ge(Ft).multiplyScalar(.88+.12*o(he/10+Mt));$.push(I(he)*.18+yt*G,Qe,-he),se.push(Jt.r,Jt.g,Jt.b);let en=5*le+Mt;le&&Mt&&j.push(en-6,en-5,en,en-6,en,en-1)})}let Z=new St;Z.setAttribute("position",new et($,3)),Z.setAttribute("color",new et(se,3)),Z.setAttribute("uv",new et(new Float32Array($.length/3*2),2)),Z.setIndex(j),ur.vertexColors=!0,y(Z,ur,Le)}let ji=new Set;function io(E,G,$){let se=p(16777215,g(512,192,le=>{le.fillStyle="white",le.fillRect(0,0,512,192),le.fillStyle=["CH","IT","PT","SE"].includes($.code)?"#00664b":"#124998",le.fillRect(6,6,500,180),le.fillStyle="white",le.textAlign="center",le.font="bold 54px sans-serif",le.fillText("\u2191  "+v.b.name,256,83,468),le.font="bold 35px sans-serif",le.fillStyle="#ffe697",le.fillText($.code+"   "+(v.road||"")+"   "+(v.map==="alsace"?G>zt?"Arriv\xE9e":Math.round(v.km*1e3*(1-G/zt))+" m":Math.ceil(v.km*(1-G/zt))+" km"),256,150,470)}));ji.add(se);let j=I(G)+(v.map==="alsace"?4.6:7),Z=xe(G,7);for(let le of[-1,1])_(E,Re,j+le*1.35,Z+1.35,-G,.09,2.8,.1);y(new dt(4.5,1.69),se,E,j,Z+2.7,-G).rotation.y=U(G)}function hr(){ee?.clear();for(let[E]of ut)s.remove(E),E.traverse(G=>G.geometry?.dispose());ut.length=0;for(let E of ji)x.delete(E),E.map.dispose(),E.dispose();ji.clear()}let Pc=Np({mesh:y,box:_,basic:p,lit:A,tex:g,signs:ji,X:I,Y:P,ground:xe,waterLevel:E=>k()?Me(E):null,yaw:U,lanes:()=>F,tunnelStart:()=>M.from,paved:()=>!!ee?.paved,pilotInfra:E=>Ss(E)?{...Ts(2),tile:ma}:null}),Lc=Up({textureLimit:()=>B==="low"?512:B==="high"?768:0,visibleCars:()=>B==="low"?4:1/0,scene:s,mesh:y,box:_,batch:In,lit:A,basic:p,X:I,Y:P,yaw:U,shade:b}),so=Fp({scene:s,sky:L,sun:N,ambient:D,road:ye,terrain:[...we,ge,Es,_e,$i,no,ur,V,ws],rnd:f}),B=e?null:qp(),ee=B?Yp({renderer:n,scene:s,camera:r,profile:B,sky:L,ambient:D,sun:N}):null,de={};function pe(E){let G=v.map==="alsace",$=T(G?Math.floor((E+30)*15/zt):E/100),se=$.kind;d=(v.seed+E*337+50001)%2147483646+1;let j=new gt;if(s.add(j),ut.push([j,E]),Le=new gt,j.add(Le),oe=[],Pc(j,E,$,v),E===500)for(let Z=-5;Z<=5;Z+=2)oe.push([548,Z,7]);if(G){E===0&&io(j,18,$),E===Math.floor((zt+5)/100)*100&&io(j,zt+5,$);for(let Z=E+6;Z<E+100;Z+=18)for(let le of[-1,1]){let he=I(Z)+le*3.23;_(j,te,he,P(Z)+.51,-Z,.13,1.14,.13),_(j,Ce,he,P(Z)+1.08,-Z,.15,.11,.15),le===1&&(_(j,Fn,he,P(Z)+2,-Z,.09,4,.09),_(j,Re,he,P(Z)+4,-Z,.38,.53,.38),y(new Ws(.38,.47,4),Fn,j,he,P(Z)+4.49,-Z))}}else!F&&E>=0&&E<zt&&E%300===0&&io(j,E+42,$);for(let Z of[-1,1]){(se==="mountain"||T(E/100+1).kind==="mountain"||T(E/100-1).kind==="mountain")&&ya(E,Z),k()&&rt(j,E,Z);for(let me=0;se!=="urban"&&!k()&&me<100;me++){let ce=E+me,Te=Z*(5.1+1.6*u(o(ce*374.37)));Z>0&&J(ce)||(y(new dt(.84,.275),H,j,I(ce)+Te,xe(ce,Te)+.09,-ce).rotation.y=o(ce*53))}for(let me=0;!G&&!F&&me<100;me+=25){let ce=me+E+8,Te=I(ce)+Z*4.75;Z>0&&J(ce)||(_(j,Re,Te,P(ce)+.46,-ce,.14,.95,.15),_(j,Zt,Te,P(ce)+.78,-ce,.15,.23,.16))}if(se==="coast"&&Z===v.side)continue;let le=se==="urban"||se==="village"||se==="coast"&&E%300===100,he=[];if(le&&k())for(let me=0,ce=Math.floor(E/100)*7+(Z>0?3:0),Te=Object.assign([ce%4,(ce+1+ce%3)%4],{roof:ce%5<2?1:0});me<15;me++){let Ve=E+8+me%5*18+(f()-.5)*6,lt=Z*(20+Math.floor(me/5)*17+f()*4),yt=me===8;F?.blocked(Ve,lt,10)||!yt&&f()<.18||X(Ve)&&lt>0&&lt<26||ve(Ve,lt,12)||(oe.push([Ve-1,lt+2,9]),he.push([Ve,lt,be(j,Ve,lt,yt?"church":"house",Te)]))}else if(k()&&!G&&se!=="urban"){let me=Ie(E,Z);me&&!F?.blocked(...me,12)&&(oe.push([me[0]-1,me[1]+2,10]),he.push([...me,be(j,me[0],me[1],"barn")]))}if(le&&!k())for(let me=0;me<15;me++){let ce=E+8+me%5*18,Te=Z*(19+Math.floor(me/5)*17+f()*3);X(ce)&&Te>0&&Te<26||(oe.push([ce-1,Te+2,9]),Ae(j,I(ce)+Te,xe(ce,Te),-ce,me===8,$))}if(se==="vines"&&Z===(E%200?1:-1))for(let me=0;me<12;me++)for(let ce=0;ce<25;ce++){let Te=E+me*8+4,Ve=Z*(10+ce*1.52);if(X(Te)&&Ve>0&&Ve<21)continue;let lt=y(new dt(1.6,1.48),q,j,I(Te)+Ve,xe(Te,Ve)+.66,-Te);lt.rotation.z=l(xe(Te,Ve+.5)-xe(Te,Ve-.5))}if(Ss(v)&&!G){Xe(j,E,Z,$,se,le,he);continue}for(let me=0;me<$.trees;me++){let ce=E+f()*100,Te=Z*(me<(se==="forest"?17:3)&&!le?7+f()*5:16+f()*124),Ve=I(ce)+Te,lt=xe(ce,Te),yt=5+f()*8;if(X(ce)&&Te>0&&Te<21||le&&u(Te)<64||u(Te)<21&&[383,758,1133,1508,156,1056,548].some(Mt=>u(Mt-ce)<19)||Z===1&&E%300===0&&u(ce-E-42)<11&&u(Te)<13||se==="vines"&&u(Te)<50)continue;yt*=$.zone==="nord"?1.22:$.zone==="sud"?.86:1;let Qe=se==="mountain"||$.zone==="nord"||se==="forest"&&me%3,Ft=$.zone==="sud"&&me%2;oe.push([ce-1,Te+2,yt*.45]);for(let Mt of[0,1.57])y(new dt(yt*(Ft?.22:Qe?.57:.75),yt),Qe?ws:V,j,Ve,lt+yt*.47,-ce).rotation.y=Mt+o(ce)*.67}}if(G){Ee(E,E+100,-2.36,2.36,ge,4.72);for(let Z of[-1,1])Ee(E,E+100,2.36*Z,4*Z,ke,5)}else ee?.paved||Ee(E,E+100,-4,4,ye,12);if(k()&&!G){Fe(j,E,se),In(j,ee?.paved),ee?.paved&&ze(j,E);return}for(let Z of[-1,1]){if(Ee(E,E+100,Z*4,Z*4.5,_e,10),Ee(E,E+100,Z*4.5,Z*9,se==="urban"?$i:ke,5),se==="coast"&&Z===v.side){Ee(E,E+100,Z*9,Z*14,no,12),Ee(E,E+100,Z*14,Z*330,Es,16,14);continue}for(let le of[9,49,89,129,169])Ee(E,E+100,Z*le,Z*(le+40),se==="urban"&&le===9?$i:we[$.fields[Math.floor(f()*$.fields.length)]],14,3)}In(j)}let ie=new gt;s.add(ie);let De=new Vi({color:ga.colors.citadine,specular:16770764,shininess:34,side:wt}),He=A(2434865),Je=A(14475743),Ye=p(16729138),it=p(16777215,g(256,256,E=>{let G=E.createLinearGradient(0,0,50,256);G.addColorStop(0,"#87a5bc"),G.addColorStop(.52,"#304052"),G.addColorStop(1,"#101823"),E.fillStyle=G,E.fillRect(0,0,256,256)}));function st(E,G){let $=new St,se=[],j=[],Z=[];E.forEach(([le,he,me,ce],Te)=>{for(let Ve=0;Ve<=64;Ve++){let lt=Ve*c/32,yt=Ft=>Math.sign(Ft)*Math.pow(u(Ft),.48);se.push(he*yt(o(lt)),le,(ce+me)/2+(ce-me)/2*yt(a(lt))),j.push(Ve/64,1-Te/(E.length-1));let Qe=Te*65+Ve;Te&&Ve&&Z.push(Qe-66,Qe-65,Qe,Qe-66,Qe,Qe-1)}}),$.setAttribute("position",new et(se,3)),$.setAttribute("uv",new et(j,2)),$.setIndex(Z),$.computeVertexNormals(),y($,G,ie)}st([[.16,.83,-1.96,2],[.24,.94,-2.14,2.14],[.42,.97,-2.14,2.16]],He),st([[.31,.94,-2.12,2.15],[.4,.986,-2.17,2.22],[.55,.996,-2.21,2.24],[.61,.987,-2.2,2.22],[.69,.99,-2.18,2.17],[.91,1,-2.15,2.14],[1.02,.97,-2.04,2.13],[1.06,.92,-1.95,2.08],[1.09,.83,-.93,1.74]],De),st([[1.06,.91,-1.26,1.99],[1.32,.81,-.65,1.58],[1.49,.72,-.34,1.23]],it),st([[1.47,.74,-.39,1.29],[1.51,.74,-.38,1.31],[1.56,.63,-.24,1.18],[1.58,.001,.3,.31]],De);function je(E,G,$){y(new zi(new Si(E.map(se=>new h(...se))),20,G,8),$,ie)}let ht=[];for(let E of[-1,1])je([[E*.59,.84,2.137],[E*.63,.68,2.132],[E*.56,.553,2.203],[0,.54,2.257]],.007,He),_(ie,Je,E*.578,.787,2.157,.112,.021,.015);je([[-.48,1.13,1.91],[0,1.105,1.958],[.23,1.11,1.93]],.013,Zt),je([[-.85,.558,2.12],[0,.54,2.26],[.85,.558,2.12]],.011,He);for(let E of[-1,1]){je([[E*.68,1.46,1.18],[E*.78,1.29,1.54],[E*.84,1.045,1.87]],.062,De),je([[E*.88,1.1,-.54],[E*1.07,1.14,-.51]],.033,Zt),y(new ui(1,20,12),De,ie,E*1.11,1.16,-.51).scale.set(.127,.079,.12);for(let $ of[-1.4,1.42]){let se=new gt;ie.add(se),se.position.set(E*.914,.35,$),ht.push(se),y(new Kn(.259,.095,14,36),Zt,se).rotation.y=c/2,y(new Qt(.225,.225,.185,32),He,se).rotation.z=c/2,y(new Kn(.212,.016,6,32),Je,se,E*.101,0,0).rotation.y=c/2;for(let Z=0;Z<5;Z++)for(let le of[-1,1])_(se,Je,E*.106,0,0,.018,.408,.017).rotation.x=Z*c/5+le*.071;y(new Qt(.062,.062,.025,16),Zt,se,E*.117,0,0).rotation.z=c/2;let j=se.position.clone();se.position.set(0,0,0),In(se),se.position.copy(j)}let G=[[E*.31,.89,2.154],[E*.7,.91,2.103],[E*.91,.95,1.924],[E*.984,.985,1.44]];je(G,.081,Zt),je(G.map(([$,se,j])=>[$*1.035,se+.018,j+.063]),.026,Ye),je([[E*.68,.87,2.18],[E*.81,.883,2.11],[E*.91,.916,2.015]],.015,Ye),_(ie,Ye,E*.76,.45,2.195,.22,.025,.025),y(new Qt(.062,.062,.1,24),Zt,ie,E*.67,.303,2.123).rotation.x=c/2,y(new Kn(.061,.014,8,24),Je,ie,E*.67,.303,2.155)}je([[-.87,1.027,1.938],[0,1.05,2.14],[.87,1.027,1.938]],.023,He),je([[-.68,1.49,1.19],[0,1.5,1.42],[.68,1.49,1.19]],.036,De),_(ie,Ye,0,1.496,1.456,.41,.019,.016),y(new Kn(.051,.012,8,4),Je,ie,0,.916,2.157);let Rt=p(16777215,g(512,112,E=>{E.fillStyle="white",E.fillRect(0,0,512,112),E.fillStyle="#1750a1";for(let G of[0,462])E.fillRect(G,0,50,112);E.fillStyle="white",E.font="bold 34px sans-serif",E.fillText("F",15,91),E.fillText("67",464,91),E.fillStyle="#15202a",E.font="bold 74px sans-serif",E.fillText("ER-067-ZH",62,83)}));_(ie,He,0,.694,2.208,.68,.175,.064),y(new dt(.641,.139),Rt,ie,0,.694,2.242),y(new dt(6.1,9.7),b,ie,.24,.077,.63).rotation.x=-c/2;let Nt=new gt;for(let E of[...ie.children])ht.includes(E)||Nt.add(E);In(Nt),ie.add(Nt);let Ct,Et=navigator.hardwareConcurrency<=4?.8:1;function nt(){Ct=i.clientWidth/i.clientHeight,r.aspect=Ct,r.fov=Ct<1?68:50,r.updateProjectionMatrix();let E=Et*Math.min(devicePixelRatio,1.5,Math.sqrt((ee?.active&&B==="low"?75e4:15e5)/(i.clientWidth*i.clientHeight)));n.setSize(i.clientWidth*E,i.clientHeight*E,!1)}let Ke=0,_t=0,an=0,ei=new Map,sn=y(new dt(5,8),b,ie,0,.052,0);sn.rotation.x=-c/2,sn.visible=!1;let gi=Ep(),pt,xn,ln=e==="garage",cn=2.26,qt,Qi,ti;function jh(){if(!pt||!i.clientWidth||!i.clientHeight)return;qt||(Qi.rotation.y=0,ti.scale.setScalar(1),ie.position.set(0,0,0),Qi.updateMatrixWorld(!0),qt=new mn,ie.updateMatrixWorld(!0),ie.traverseVisible(he=>{!he.isMesh||he.material===b||(he.geometry.computeBoundingBox(),qt.union(he.geometry.boundingBox.clone().applyMatrix4(he.matrixWorld)))}));let E=qt.getSize(new h),G=qt.getCenter(new h),$=4.5/E.z;ti.scale.setScalar($),ie.position.set(-G.x,-qt.min.y,-G.z),Qi.rotation.y=-cn;let se=E.y*$,j=E.x*$,Z=Math.max(.56*se+(ln?.48:.39),(ln?.545:.582)*Math.hypot(j,4.5)/r.aspect),le=ln?8.85:10;r.fov=2*Math.atan(Z/le)*180/c,r.updateProjectionMatrix(),r.position.set(0,se*.425+le*(ln?.19:.24),le),r.lookAt(0,se*.425,0),n.render(s,r)}function ro(E=0){if(!F)return Dc(E);try{return Dc(E)}catch(G){return console.warn("Repli E18",G),hr(),C(),Dc(0)}}function Dc(E){if(e)return jh();let G=U(Ke),$=(P(Ke+2)-P(Ke-2))/4,se=pt?.local,j=pt?.bike;pt?.pose?.(Ke),gi.spin(Ke);let Z=Qe=>v.pump==null?0:1-fn.smoothstep(u(Qe-v.pump),6,43),le=Qe=>F?I(Qe)+fn.lerp(F.layout.playerU(Qe),F.edge(Qe)+3.06,Z(Qe)):I(Qe)+(se?.34:1.88)+5.18*Z(Qe),he=Qe=>-l((le(Qe+1)-le(Qe-1))/2);ie.position.set(le(Ke),P(Ke)+.015+.075*Z(Ke),-Ke),ie.rotation.set(l($*a(G)),he(Ke),(U(Ke+5)-U(Ke-5))*.23,"YXZ");for(let Qe of ht)Qe.rotation.x=-Ke/.35;let me=pt?.long,ce=se?(j?4.85:4.48)*(Ct<1?1.18:1):(Ct<1?8.2:6.95)+(me?pt.half+1.45:0),Te=he(Ke-4)+an*.47-Z(Ke)*.18;r.position.set(ie.position.x+o(Te)*ce,P(Ke-ce*a(Te))+(se?2.24:me?4.65:3.05)+an*.75,-Ke+a(Te)*ce);let Ve=he(Ke+3),lt=v.map!=="alsace"&&v.game==="parking"&&Ke>200?1-fn.smoothstep(Math.abs(Ke-375*Math.round(Ke/375)),0,42):0;r.lookAt(ie.position.x-o(Ve)*9+lt*4.5,P(Ke+9)+(se?.24:me?1.12:-.45),-Ke-a(Ve)*9),L.position.copy(r.position),L.scale.y=Math.max(.85,.61+z(Ke)*.47);let yt=se?190:Et<.7||ee?.active&&B==="low"?290:390;for(let Qe=Math.floor((Ke-16)/100)*100;Qe<Ke+yt;Qe+=100)ut.some(([,Ft])=>Ft===Qe)||pe(Qe);for(let Qe=ut.length-1;Qe>=0;Qe--){let[Ft,Mt]=ut[Qe];(Mt+100<=Ke-16||Mt>=Ke+yt)&&(s.remove(Ft),Ft.traverse(Jt=>{Jt.geometry?.dispose(),ji.delete(Jt.material)&&(x.delete(Jt.material),Jt.material.map.dispose(),Jt.material.dispose())}),ut.splice(Qe,1),ee?.drop(Mt))}Lc(Ke,v,de,F?.traffic.update(Ke,E)),de=so(Ke,v,r,w),k()&&qh(2).update(performance.now()/1e3,so.light),ee?.update(Et,so.light,yt,I(Ke+10),P(Ke+10),-Ke-10),n.info.autoReset=!1,n.info.reset(),n.render(s,r),n.info.autoReset=!0}let On="idle",Lt=null,As=null,fr=0,va=220,Uc="city",xi=()=>{if(On==="disposed")throw Error("TravelWorld disposed")};function Zp(){let E=Ke/zt;return{state:On,map:v.map,from:v.from,to:v.to,...de,speed:Lt&&On==="driving"?Math.min(1,Lt.elapsed/Lt.seconds/.18,(1-Lt.elapsed/Lt.seconds)/.18):0,site:v.game||"route",landscape:T(Math.floor(Ke/100)).name,progress:E,vehicle:Uc,model:{...gi.stats(),triangles:n.info.render.triangles,calls:n.info.render.calls},pump:v.pump,v7:ee?.snapshot()??null,multilane:F?.layout.section(Ke).type??null,offset:ie.position.x-I(Ke),color:"#"+De.color.getHexString(),remainingMeters:Math.round(va*1e3*(1-E)),remainingKm:Math.ceil(va*(1-E)),fuel:xn?.(E)??100,turn:U(Ke+38)-U(Ke)}}function Ma(){i.clientWidth&&i.clientHeight&&(nt(),ro())}let Qh=new ResizeObserver(Ma);Qh.observe(i);let ef=()=>{As=null};document.addEventListener("visibilitychange",ef);function Nc(E){cancelAnimationFrame(fr),As=null,On=E;let G=Lt;Lt=null,G?.resolve(E==="stopped"||E==="arrived"?"completed":"cancelled")}let ba=1;function Sa(){let E=performance.now();if(!Lt||On==="paused")return;let G=As===null?0:(E-As)/1e3;As=E,G<=.04?_t=Math.max(0,_t-1):Et>.65&&++_t>32&&(Et*=.8,nt(),_t=0),Lt.elapsed+=Lt.kind==="arriving"?G:G*ba;let $=Math.min(1,Lt.elapsed/Lt.seconds);if(Lt.kind==="arriving")an=$*$*(3-2*$);else{let j=$<.18?$*$/.36:$>.8200000000000001?.8200000000000001-(1-$)**2/.36:$-.09;Ke=$===1?Lt.to:Lt.from+(Lt.to-Lt.from)*j/(1-.18),Ye.color.setHex($>1-.18?16749171:16729138)}ro(Lt.kind==="arriving"?0:G*ba),$===1?Nc(Lt.kind==="arriving"?"arrived":"stopped"):fr=requestAnimationFrame(Sa)}function tf(E,G,$){if(xi(),Lt||!["ready","stopped"].includes(On))throw Error("TravelWorld unavailable");if(!Number.isFinite($)||$<=0)throw RangeError("seconds");return On=E,new Promise(se=>{Lt={kind:E,from:Ke,to:G,seconds:$,elapsed:0,resolve:se},fr=requestAnimationFrame(Sa)})}function Kp(E,G){if(xi(),!["city","sport","pieton","velo",...Kh].includes(E))throw RangeError("vehicle");let $=E==="city"?"citadine":E==="sport"?"course":E,se=G||ga.colors[$]||(E==="velo"?"#e63946":"#2b6cb0");if(!(pt&&Uc===E&&"#"+De.color.getHexString()===se)){if(pt&&(pt.root.visible=!1),Uc=E,De.color.set(se),!ei.has($)){let j=["pieton","velo"].includes($)?Rp($==="velo",{mesh:y,lit:A,shade:b,batch:In}):kp($,{paint:De,glass:it,black:Zt,chrome:Je,led:Ye,plate:Rt,shade:b,mesh:y,batch:In,basic:p,tex:g});ei.set($,j),ie.add(j.root)}qt=null,pt=ei.get($),pt.root.visible=!0,Nt.visible=$==="citadine";for(let j of ht){j.visible=!pt.long&&!pt.local,j.position.x=Math.sign(j.position.x)*($==="citadine"?.939:.965);let Z=$==="quatrequatre"?1.22:1;j.scale.setScalar(Z),j.position.y=.35*Z}sn.visible=!1,gi.select($,se,j=>{sn.visible=!e,sn.scale.set(pt.long?1.35:1,pt.long?1.48:1,1),pt.root.visible=!1,Nt.visible=!1;for(let Z of ht)Z.visible=!1;ee&&B!=="low"&&j.traverse(Z=>{Z.isMesh&&!Z.material.transparent&&(Z.castShadow=!0)}),ie.add(j),qt=null,ro()}),ro()}}if(e){for(let E of s.children)E.visible=E===ie||!!E.isLight;s.background=s.fog=null,{turn:Qi,mount:ti}=Ap({garage:ln,scene:s,car:ie,mesh:y,tex:g,basic:p,lit:A,batch:In}),N.position.set(4,6,2),n.setClearColor(0,0),nt()}return{setBackdrop(E){return xi(),e||!E?.width||E.width!==4*E.height?!1:(R.image.getContext("2d").drawImage(E,0,0,4096,1024),R.needsUpdate=!0,ro(),!0)},studioAngle(E){e&&(cn=E,jh())},snapshot:Zp,startJourney(E=220){xi();let G=E?.game||"route",$=typeof E=="object"?xa(E):xa();if(typeof E=="object"&&(E=$.km),!Number.isFinite(E)||E<=0)throw RangeError("distanceKm");Nc("ready"),ba=1,$.game=G,(ee?.active||v.pump!=null||$.seed!==v.seed||va!==E||$.game!==v.game||$.mode!==v.mode)&&hr(),v=$,ee?.journey(Ss($),()=>{if(!(On==="disposed"||!Ss(v))){if(hr(),C(!0),ee.paved){let se=Ts(2);for(let j of[ye,se.meadow,se.rock,se.gravel,se.edgeGrass,se.edgeGravel])j.map&&(j.map.dispose(),j.map.needsUpdate=!0)}Lt||Ma()}}),C(!0),zt=$.mode==="walk"?64:$.mode==="bike"?216:1500,v.km=va=E,S=$.seed%628/100,Ke=an=0,Ye.color.setHex(16729138),Ma()},bindFuel(E){xi(),xn=E},serviceAt(E){if(xi(),Lt||v.map==="alsace"||!(E>0&&E<1))throw RangeError("station");let G=Math.round(zt*E);v.pump!==G&&(v.pump=G,C(!0),hr(),Ma())},driveToCheckpoint(E,G=10){if(!Number.isFinite(E)||E*zt<=Ke||E>1)throw RangeError("fraction");return tf("driving",E*zt,G)},setPace(E){if(xi(),![1,2,5,10].includes(E))throw RangeError("pace");ba=E},pause(){xi(),Lt&&(cancelAnimationFrame(fr),On="paused",As=null)},resume(){xi(),On==="paused"&&(On=Lt.kind,fr=requestAnimationFrame(Sa))},skip(){xi(),Lt&&(cancelAnimationFrame(fr),On=Lt.kind,Lt.elapsed=Lt.seconds,As=null,Sa())},setVehicle:Kp,arrive(E=1.35){if(Ke!==zt)throw Error("Destination not reached");return tf("arriving",zt,E)},dispose(){if(On==="disposed")return;Nc("disposed"),C(),ee?.dispose(),gi.dispose(),Qh.disconnect(),document.removeEventListener("visibilitychange",ef);let E=new Set(x);for(let G of x)G.map&&E.add(G.map);x.clear(),s.traverse(G=>{(G.isMesh||G.isLineSegments)&&(E.add(G.geometry),E.add(G.material),G.material.map&&E.add(G.material.map))}),E.forEach(G=>G.dispose()),xn=null,ei.clear(),ji.clear(),ut.length=0,s.clear(),n.dispose(),e&&n.forceContextLoss()}}}return tm(Jy);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
