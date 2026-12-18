var TravelWorld=(()=>{var Nc=Object.defineProperty;var Jp=Object.getOwnPropertyDescriptor;var $p=Object.getOwnPropertyNames;var jp=Object.prototype.hasOwnProperty;var Qp=(i,e)=>{for(var t in e)Nc(i,t,{get:e[t],enumerable:!0})},em=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of $p(e))!jp.call(i,s)&&s!==t&&Nc(i,s,{get:()=>e[s],enumerable:!(n=Jp(e,s))||n.enumerable});return i};var tm=i=>em(Nc({},"__esModule",{value:!0}),i);var Ky={};Qp(Ky,{createTravelWorld:()=>Zy,maps:()=>Ac,plan:()=>ga,vehicles:()=>Zh});var Gf=0,Eu=1,Hf=2;var Au=1,vl=2,Ri=3,ai=0,gn=1,wt=2,Yi=0,Us=1,Ru=2,Cu=3,Iu=4,Wf=5,us=100,Xf=101,qf=102,Yf=103,Zf=104,Kf=200,Jf=201,$f=202,jf=203,$a=204,ja=205,Qf=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,od=213,ad=214,Ml=0,bl=1,Sl=2,Ns=3,Tl=4,wl=5,El=6,Al=7,ea=0,ld=1,cd=2,Zi=0,ud=1,hd=2,fd=3,Rl=4,dd=5,pd=6,md=7,fu="attached",gd="detached",Pu=300,Js=301,$s=302,Cl=303,Il=304,ta=306,$t=1e3,Yn=1001,Cr=1002,pn=1003,Pl=1004;var js=1005;var Wt=1006,Vr=1007;var $n=1008;var pi=1009,Lu=1010,Du=1011,Gr=1012,Ll=1013,_s=1014,wn=1015,mi=1016,Dl=1017,Ul=1018,Hr=1020,Uu=35902,Nu=35899,Fu=1021,Ou=1022,Cn=1023,Ir=1026,Wr=1027,Nl=1028,Fl=1029,Bu=1030,Ol=1031;var Bl=1033,na=33776,ia=33777,sa=33778,ra=33779,kl=35840,zl=35841,Vl=35842,Gl=35843,Hl=36196,Wl=37492,Xl=37496,ql=37808,Yl=37809,Zl=37810,Kl=37811,Jl=37812,$l=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,uc=36284,hc=36285,fc=36286;var Fs=2300,Os=2301,Ja=2302,du=2400,pu=2401,mu=2402,xd=2500;var ku=0,oa=1,Xr=2,_d=3200,yd=3201;var aa=0,vd=1,Ki="",Tt="srgb",jt="srgb-linear",yo="linear",Ut="srgb";var Ds=7680;var gu=519,Md=512,bd=513,Sd=514,zu=515,Td=516,wd=517,Ed=518,Ad=519,Qa=35044,qr=35048;var Vu="300 es",oi=2e3,vo=2001;var zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tf=1234567,mo=Math.PI/180,Bs=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Gu(i,e){return(i%e+e)%e}function nm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function im(i,e,t){return i!==e?(t-i)/(e-i):0}function go(i,e,t){return(1-t)*i+t*e}function sm(i,e,t,n){return go(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(Gu(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cm(i,e){return i+Math.random()*(e-i)}function um(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(tf=i);let e=tf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(i){return i*mo}function dm(i){return i*Bs}function pm(i){return(i&i-1)===0&&i!==0}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*f,a*c);break;case"YXY":i.set(l*f,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ri(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fn={DEG2RAD:mo,RAD2DEG:Bs,generateUUID:Zn,clamp:pt,euclideanModulo:Gu,mapLinear:nm,inverseLerp:im,lerp:go,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:um,seededRandom:hm,degToRad:fm,radToDeg:dm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:gm,setQuaternionFromProperEuler:xm,normalize:Dt,denormalize:ri},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ln=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(h!==_||l!==d||c!==f||u!==m){let g=1-a,p=l*d+c*f+u*m+h*_,C=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let L=Math.sqrt(M),E=Math.atan2(L,p*C);g=Math.sin(g*E)/L,a=Math.sin(a*E)/L}let v=a*C;if(l=l*g+d*v,c=c*g+f*v,u=u*g+m*v,h=h*g+_*v,g===1-a){let L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new q,nf=new Ln,ht=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],C=s[1],M=s[4],v=s[7],L=s[2],E=s[5],T=s[8];return r[0]=o*_+a*C+l*L,r[3]=o*g+a*M+l*E,r[6]=o*p+a*v+l*T,r[1]=c*_+u*C+h*L,r[4]=c*g+u*M+h*E,r[7]=c*p+u*v+h*T,r[2]=d*_+f*C+m*L,r[5]=d*g+f*M+m*E,r[8]=d*p+f*v+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,m=t*h+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Oc.makeScale(e,t)),this}rotate(e){return this.premultiply(Oc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Oc=new ht;function Hu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){let i=Pr("canvas");return i.style.display="block",i}var sf={};function Lr(i){i in sf||(sf[i]=!0,console.warn(i))}function Cd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),of=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let i={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?yo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jt]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:rf,fromXYZ:of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:rf,fromXYZ:of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var bt=_m();function ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pr,el=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Pr("canvas")),pr.width=e.width,pr.height=e.height;let s=pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ki(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Dr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Bc(s[o].image)):r.push(Bc(s[o]))}else r=Bc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vm=0,kc=new q,Gt=class i extends zi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=Wt,o=$n,a=Cn,l=pi,c=i.DEFAULT_ANISOTROPY,u=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Zn(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Pu;Gt.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,v=(f+1)/2,L=(p+1)/2,E=(u+d)/4,T=(h+_)/4,I=(m+g)/4;return M>v&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=T/n):v>L?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=I/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=T/r,s=I/r),this.set(n,s,r,t),this}let C=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-m)/C,this.y=(h-_)/C,this.z=(d-u)/C,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tl=class extends zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Gt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends tl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Mo=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),Ta.subVectors(this.max,ro),mr.subVectors(e.a,ro),gr.subVectors(e.b,ro),xr.subVectors(e.c,ro),is.subVectors(gr,mr),ss.subVectors(xr,gr),Cs.subVectors(mr,xr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-Cs.z,Cs.y,is.z,0,-is.x,ss.z,0,-ss.x,Cs.z,0,-Cs.x,-is.y,is.x,0,-ss.y,ss.x,0,-Cs.y,Cs.x,0];return!zc(t,mr,gr,xr,Ta)||(t=[1,0,0,0,1,0,0,0,1],!zc(t,mr,gr,xr,Ta))?!1:(wa.crossVectors(is,ss),t=[wa.x,wa.y,wa.z],zc(t,mr,gr,xr,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new q,new q,new q,new q,new q,new q,new q,new q],ni=new q,Sa=new mn,mr=new q,gr=new q,xr=new q,is=new q,ss=new q,Cs=new q,ro=new q,Ta=new q,wa=new q,Is=new q;function zc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);let a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),u=n.dot(Is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Mm=new mn,oo=new q,Vc=new q,Sn=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(Vc)),this.expandByPoint(oo.copy(e.center).sub(Vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Di=new q,Gc=new q,Ea=new q,rs=new q,Hc=new q,Aa=new q,Wc=new q,ks=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),rs.copy(this.origin).sub(Gc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ea),a=rs.dot(this.direction),l=-rs.dot(Ea),c=rs.lengthSq(),u=Math.abs(1-o*o),h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=r*u,h>=0)if(d>=-m)if(d<=m){let _=1/u;h*=_,d*=_,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gc).addScaledVector(Ea,d),f}intersectSphere(e,t){Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){Hc.subVectors(t,e),Aa.subVectors(n,e),Wc.crossVectors(Hc,Aa);let o=this.direction.dot(Wc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,e);let l=a*this.direction.dot(Aa.crossVectors(rs,Aa));if(l<0)return null;let c=a*this.direction.dot(Hc.cross(rs));if(c<0||l+c>o)return null;let u=-a*rs.dot(Wc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,d,f,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,_,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,f,m,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/_r.setFromMatrixColumn(e,0).length(),r=1/_r.setFromMatrixColumn(e,1).length(),o=1/_r.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,m=c*u,_=c*h;t[0]=d-_*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,m=a*u,_=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=_-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-_*h}else if(e.order==="XZY"){let d=o*l,f=o*c,m=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bm,e,Sm)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),os.crossVectors(n,Vn),os.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),os.crossVectors(n,Vn)),os.normalize(),Ra.crossVectors(Vn,os),s[0]=os.x,s[4]=Ra.x,s[8]=Vn.x,s[1]=os.y,s[5]=Ra.y,s[9]=Vn.y,s[2]=os.z,s[6]=Ra.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],C=n[3],M=n[7],v=n[11],L=n[15],E=s[0],T=s[4],I=s[8],x=s[12],y=s[1],A=s[5],B=s[9],P=s[13],U=s[2],D=s[6],N=s[10],w=s[14],b=s[3],z=s[7],V=s[11],F=s[15];return r[0]=o*E+a*y+l*U+c*b,r[4]=o*T+a*A+l*D+c*z,r[8]=o*I+a*B+l*N+c*V,r[12]=o*x+a*P+l*w+c*F,r[1]=u*E+h*y+d*U+f*b,r[5]=u*T+h*A+d*D+f*z,r[9]=u*I+h*B+d*N+f*V,r[13]=u*x+h*P+d*w+f*F,r[2]=m*E+_*y+g*U+p*b,r[6]=m*T+_*A+g*D+p*z,r[10]=m*I+_*B+g*N+p*V,r[14]=m*x+_*P+g*w+p*F,r[3]=C*E+M*y+v*U+L*b,r[7]=C*T+M*A+v*D+L*z,r[11]=C*I+M*B+v*N+L*V,r[15]=C*x+M*P+v*w+L*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*f-n*l*f)+_*(+t*l*f-t*c*d+r*o*d-s*o*f+s*c*u-r*l*u)+g*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],C=h*g*c-_*d*c+_*l*f-a*g*f-h*l*p+a*d*p,M=m*d*c-u*g*c-m*l*f+o*g*f+u*l*p-o*d*p,v=u*_*c-m*h*c+m*a*f-o*_*f-u*a*p+o*h*p,L=m*h*l-u*_*l-m*a*d+o*_*d+u*a*g-o*h*g,E=t*C+n*M+s*v+r*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=C*T,e[1]=(_*d*r-h*g*r-_*s*f+n*g*f+h*s*p-n*d*p)*T,e[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*T,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*f-n*l*f)*T,e[4]=M*T,e[5]=(u*g*r-m*d*r+m*s*f-t*g*f-u*s*p+t*d*p)*T,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*T,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*f+t*l*f)*T,e[8]=v*T,e[9]=(m*h*r-u*_*r-m*n*f+t*_*f+u*n*p-t*h*p)*T,e[10]=(o*_*r-m*a*r+m*n*c-t*_*c-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=L*T,e[13]=(u*_*s-m*h*s+m*n*d-t*_*d-u*n*g+t*h*g)*T,e[14]=(m*a*s-o*_*s-m*n*l+t*_*l+o*n*g-t*a*g)*T,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,m=r*h,_=o*u,g=o*h,p=a*h,C=l*c,M=l*u,v=l*h,L=n.x,E=n.y,T=n.z;return s[0]=(1-(_+p))*L,s[1]=(f+v)*L,s[2]=(m-M)*L,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(d+p))*E,s[6]=(g+C)*E,s[7]=0,s[8]=(m+M)*T,s[9]=(g-C)*T,s[10]=(1-(d+_))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ii.copy(this);let c=1/r,u=1/o,h=1/a;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=u,ii.elements[5]*=u,ii.elements[6]*=u,ii.elements[8]*=h,ii.elements[9]*=h,ii.elements[10]*=h,t.setFromRotationMatrix(ii),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===oi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===vo)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=oi,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===oi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===vo)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_r=new q,ii=new lt,bm=new q(0,0,0),Sm=new q(1,1,1),os=new q,Ra=new q,Vn=new q,af=new lt,lf=new Ln,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return af.makeRotationFromQuaternion(e),this.setFromRotationMatrix(af,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lf.setFromEuler(this),this.setFromQuaternion(lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tm=0,cf=new q,yr=new Ln,Ui=new lt,Ca=new q,ao=new q,wm=new q,Em=new Ln,uf=new q(1,0,0),hf=new q(0,1,0),ff=new q(0,0,1),df={type:"added"},Am={type:"removed"},vr={type:"childadded",child:null},Xc={type:"childremoved",child:null},Xt=class i extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new q,t=new Hn,n=new Ln,s=new q(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new ht}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.multiply(yr),this}rotateOnWorldAxis(e,t){return yr.setFromAxisAngle(e,t),this.quaternion.premultiply(yr),this}rotateX(e){return this.rotateOnAxis(uf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(ff,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(ff,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(ao,Ca,this.up):Ui.lookAt(Ca,ao,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(Ui),this.quaternion.premultiply(yr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(df),vr.child=e,this.dispatchEvent(vr),vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(df),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,wm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Xt.DEFAULT_UP=new q(0,1,0);Xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var si=new q,Ni=new q,qc=new q,Fi=new q,Mr=new q,br=new q,pf=new q,Yc=new q,Zc=new q,Kc=new q,Jc=new At,$c=new At,jc=new At,cs=class i{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ni.subVectors(n,t),qc.subVectors(e,t);let o=si.dot(si),a=si.dot(Ni),l=si.dot(qc),c=Ni.dot(Ni),u=Ni.dot(qc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(o,Fi.y),l.addScaledVector(a,Fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jc.setScalar(0),$c.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ni.subVectors(e,t),si.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),si.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,n),br.subVectors(r,n),Yc.subVectors(e,n);let l=Mr.dot(Yc),c=br.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let u=Mr.dot(Zc),h=br.dot(Zc);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Mr,o);Kc.subVectors(e,r);let f=Mr.dot(Kc),m=br.dot(Kc);if(m>=0&&f<=m)return t.copy(r);let _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(br,a);let g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return pf.subVectors(r,s),a=(h-u)/(h-u+(f-m)),t.copy(s).addScaledVector(pf,a);let p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(Mr,o).addScaledVector(br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Gu(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Qc(o,r,e+1/3),this.g=Qc(o,r,e),this.b=Qc(o,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return bt.workingToColorSpace(bn.copy(this),e),Math.round(pt(bn.r*255,0,255))*65536+Math.round(pt(bn.g*255,0,255))*256+Math.round(pt(bn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(bn.copy(this),t);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Tt){bt.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,s=bn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(Ia);let n=go(as.h,Ia.h,t),s=go(as.s,Ia.s,t),r=go(as.l,Ia.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ge;Ge.NAMES=Id;var Rm=0,Tn=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Us,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=ja,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends Tn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bi=Cm();function Cm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Im(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=pt(i,-65504,65504),Bi.floatView[0]=i;let e=Bi.uint32View[0],t=e>>23&511;return Bi.baseTable[t]+((e&8388607)>>Bi.shiftTable[t])}function Pm(i){let e=i>>10;return Bi.uint32View[0]=Bi.mantissaTable[Bi.offsetTable[e]+(i&1023)]+Bi.exponentTable[e],Bi.floatView[0]}var hs=class{static toHalfFloat(e){return Im(e)}static fromHalfFloat(e){return Pm(e)}},tn=new q,Pa=new Be,Lm=0,Vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qa,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Qa&&(e.usage=this.usage),e}};var So=class extends Vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var To=class extends Vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends Vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Dm=0,qn=new lt,eu=new Xt,Sr=new q,Gn=new mn,lo=new mn,un=new q,St=class i extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hu(e)?To:So)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];lo.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Gn.min,lo.min),Gn.expandByPoint(un),un.addVectors(Gn.max,lo.max),Gn.expandByPoint(un)):(Gn.expandByPoint(lo.min),Gn.expandByPoint(lo.max))}Gn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)un.fromBufferAttribute(a,c),l&&(Sr.fromBufferAttribute(e,c),un.add(Sr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new q,l[I]=new q;let c=new q,u=new q,h=new q,d=new Be,f=new Be,m=new Be,_=new q,g=new q;function p(I,x,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,x),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,x),m.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),m.sub(d);let A=1/(f.x*m.y-m.x*f.y);isFinite(A)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(A),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(A),a[I].add(_),a[x].add(_),a[y].add(_),l[I].add(g),l[x].add(g),l[y].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let I=0,x=C.length;I<x;++I){let y=C[I],A=y.start,B=y.count;for(let P=A,U=A+B;P<U;P+=3)p(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new q,v=new q,L=new q,E=new q;function T(I){L.fromBufferAttribute(s,I),E.copy(L);let x=a[I];M.copy(x),M.sub(L.multiplyScalar(L.dot(x))).normalize(),v.crossVectors(E,x);let A=v.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,A)}for(let I=0,x=C.length;I<x;++I){let y=C[I],A=y.start,B=y.count;for(let P=A,U=A+B;P<U;P+=3)T(e.getX(P+0)),T(e.getX(P+1)),T(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,c=new q,u=new q,h=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let p=0;p<u;p++)d[m++]=c[f++]}return new Vt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},mf=new lt,Ps=new ks,La=new Sn,gf=new q,Da=new q,Ua=new q,Na=new q,tu=new q,Fa=new q,xf=new q,Oa=new q,Ht=class extends Xt{constructor(e=new St,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Fa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(tu.fromBufferAttribute(h,e),o?Fa.addScaledVector(tu,u):Fa.addScaledVector(tu.sub(t),u))}t.add(Fa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Ps.copy(e.ray).recast(e.near),!(La.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(La,gf)===null||Ps.origin.distanceToSquared(gf)>(e.far-e.near)**2))&&(mf.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(mf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],C=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=C,L=M;v<L;v+=3){let E=a.getX(v),T=a.getX(v+1),I=a.getX(v+2);s=Ba(this,p,e,n,c,u,h,E,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let C=a.getX(g),M=a.getX(g+1),v=a.getX(g+2);s=Ba(this,o,e,n,c,u,h,C,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],C=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=C,L=M;v<L;v+=3){let E=v,T=v+1,I=v+2;s=Ba(this,p,e,n,c,u,h,E,T,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){let C=g,M=g+1,v=g+2;s=Ba(this,o,e,n,c,u,h,C,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Um(i,e,t,n,s,r,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ai,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oa);return c<t.near||c>t.far?null:{distance:c,point:Oa.clone(),object:i}}function Ba(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Da),i.getVertexPosition(l,Ua),i.getVertexPosition(c,Na);let u=Um(i,e,t,n,Da,Ua,Na,xf);if(u){let h=new q;cs.getBarycoord(xf,Da,Ua,Na,h),s&&(u.uv=cs.getInterpolatedAttribute(s,a,l,c,h,new Be)),r&&(u.uv1=cs.getInterpolatedAttribute(r,a,l,c,h,new Be)),o&&(u.normal=cs.getInterpolatedAttribute(o,a,l,c,h,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new q,materialIndex:0};cs.getNormal(Da,Ua,Na,d.normal),u.face=d,u.barycoord=h}return u}var Dn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function m(_,g,p,C,M,v,L,E,T,I,x){let y=v/T,A=L/I,B=v/2,P=L/2,U=E/2,D=T+1,N=I+1,w=0,b=0,z=new q;for(let V=0;V<N;V++){let F=V*A-P;for(let W=0;W<D;W++){let re=W*y-B;z[_]=re*C,z[g]=F*M,z[p]=U,c.push(z.x,z.y,z.z),z[_]=0,z[g]=0,z[p]=E>0?1:-1,u.push(z.x,z.y,z.z),h.push(W/T),h.push(1-V/I),w+=1}}for(let V=0;V<I;V++)for(let F=0;F<T;F++){let W=d+F+D*V,re=d+F+D*(V+1),oe=d+(F+1)+D*(V+1),xe=d+(F+1)+D*V;l.push(W,re,xe),l.push(re,oe,xe),b+=6}a.addGroup(f,b,x),f+=b,d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Qs(i[t]);for(let s in n)e[s]=n[s]}return e}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Pd={clone:Qs,merge:En},Fm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wn=class extends Tn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fm,this.fragmentShader=Om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},wo=class extends Xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ls=new q,_f=new Be,yf=new Be,nn=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,_f,yf),t.subVectors(yf,_f)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Tr=-90,wr=1,il=class extends Xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Tr,wr,e,t);s.layers=this.layers,this.add(s);let r=new nn(Tr,wr,e,t);r.layers=this.layers,this.add(r);let o=new nn(Tr,wr,e,t);o.layers=this.layers,this.add(o);let a=new nn(Tr,wr,e,t);a.layers=this.layers,this.add(a);let l=new nn(Tr,wr,e,t);l.layers=this.layers,this.add(l);let c=new nn(Tr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Eo=class extends Gt{constructor(e=[],t=Js,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Yi});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===$n&&(t.minFilter=Wt),new il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mt=class extends Xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bm={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ao=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Ro=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends Xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qa,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new q,Fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ri(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ri(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ri(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ri(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ri(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Dt(t,this.array),n=Dt(n,this.array),s=Dt(s,this.array),r=Dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var vf=new q,Mf=new At,bf=new At,km=new q,Sf=new lt,ka=new q,nu=new Sn,Tf=new lt,iu=new ks,Io=class extends Ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fu,this.bindMatrix=new lt,this.bindMatrixInverse=new lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nu.copy(this.boundingSphere),nu.applyMatrix4(s),e.ray.intersectsSphere(nu)!==!1&&(Tf.copy(s).invert(),iu.copy(e.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&iu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,iu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new At,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,e),bf.fromBufferAttribute(s.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=bf.getComponent(r);if(o!==0){let a=Mf.getComponent(r);Sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(km.copy(vf).applyMatrix4(Sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=pn,u=pn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=new lt,zm=new lt,Po=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new lt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new lt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zm;wf.multiplyMatrices(a,t[r]),wf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fs(t,e,e,Cn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new lt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},li=class extends Vt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new lt,Ef=new lt,za=[],Af=new mn,Vm=new lt,co=new Ht,uo=new Sn,ds=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Af.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),uo.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(uo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uo.copy(this.boundingSphere),uo.applyMatrix4(n),e.ray.intersectsSphere(uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Er),Ef.multiplyMatrices(n,Er),co.matrixWorld=Ef,co.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let l=za[o];l.instanceId=r,l.object=this,t.push(l)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,Nl,wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},su=new q,Gm=new q,Hm=new ht,vi=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=su.subVectors(n,t).cross(Gm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(su),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),s=this.coplanarPoint(su).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ls=new Sn,Wm=new Be(.5,.5),Va=new q,ps=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=oi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],C=r[12],M=r[13],v=r[14],L=r[15];if(s[0].setComponents(c-o,f-u,p-m,L-C).normalize(),s[1].setComponents(c+o,f+u,p+m,L+C).normalize(),s[2].setComponents(c+a,f+h,p+_,L+M).normalize(),s[3].setComponents(c-a,f-h,p-_,L-M).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,p-g,L-v).normalize();else if(s[4].setComponents(c-l,f-d,p-g,L-v).normalize(),t===oi)s[5].setComponents(c+l,f+d,p+g,L+v).normalize();else if(t===vo)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Wm.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Va.x=s.normal.x>0?e.max.x:e.min.x,Va.y=s.normal.y>0?e.max.y:e.min.y,Va.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends Tn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},rl=new q,ol=new q,Rf=new lt,ho=new ks,Ga=new Sn,ru=new q,Cf=new q,zs=class extends Xt{constructor(e=new St,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)rl.fromBufferAttribute(t,s-1),ol.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=rl.distanceTo(ol);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;Rf.copy(s).invert(),ho.copy(e.ray).applyMatrix4(Rf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=u.getX(_),C=u.getX(_+1),M=Ha(this,e,ho,l,p,C,_);M&&t.push(M)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),p=Ha(this,e,ho,l,_,g,m-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=c){let p=Ha(this,e,ho,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ha(this,e,ho,l,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ha(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(rl.fromBufferAttribute(a,s),ol.fromBufferAttribute(a,r),t.distanceSqToSegment(rl,ol,ru,Cf)>n)return;ru.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ru);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var If=new q,Pf=new q,Vs=class extends zs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)If.fromBufferAttribute(t,s),Pf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+If.distanceTo(Pf);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Lo=class extends zs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends Tn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new lt,xu=new ks,Wa=new Sn,Xa=new q,Do=class extends Xt{constructor(e=new St,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,e.ray.intersectsSphere(Wa)===!1)return;Lf.copy(s).invert(),xu.copy(e.ray).applyMatrix4(Lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,_=f;m<_;m++){let g=c.getX(m);Xa.fromBufferAttribute(h,g),Df(Xa,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,_=f;m<_;m++)Xa.fromBufferAttribute(h,m),Df(Xa,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Df(i,e,t,n,s,r,o){let a=xu.distanceSqToPoint(i);if(a<t){let l=new q;xu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Gs=class extends Gt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Uo=class extends Gt{constructor(e,t,n=_s,s,r,o,a=pn,l=pn,c,u=Ir,h=1){if(u!==Ir&&u!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},No=class extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Fo=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new q,u=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qt=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],m=0,_=[],g=n/2,p=0;C(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function C(){let v=new q,L=new q,E=0,T=(t-e)/n;for(let I=0;I<=r;I++){let x=[],y=I/r,A=y*(t-e)+e;for(let B=0;B<=s;B++){let P=B/s,U=P*l+a,D=Math.sin(U),N=Math.cos(U);L.x=A*D,L.y=-y*n+g,L.z=A*N,h.push(L.x,L.y,L.z),v.set(D,T,N).normalize(),d.push(v.x,v.y,v.z),f.push(P,1-y),x.push(m++)}_.push(x)}for(let I=0;I<s;I++)for(let x=0;x<r;x++){let y=_[x][I],A=_[x+1][I],B=_[x+1][I+1],P=_[x][I+1];(e>0||x!==0)&&(u.push(y,A,P),E+=3),(t>0||x!==r-1)&&(u.push(A,B,P),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){let L=m,E=new Be,T=new q,I=0,x=v===!0?e:t,y=v===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let A=m;for(let B=0;B<=s;B++){let U=B/s*l+a,D=Math.cos(U),N=Math.sin(U);T.x=x*N,T.y=g*y,T.z=x*D,h.push(T.x,T.y,T.z),d.push(0,y,0),E.x=D*.5+.5,E.y=N*.5*y+.5,f.push(E.x,E.y),m++}for(let B=0;B<s;B++){let P=L+B,U=A+B;v===!0?u.push(U,U+1,P):u.push(U+1,U,P),I+=3}c.addGroup(p,I,v===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class i extends Qt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(o-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Be:new q);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,s=[],r=[],o=[],a=new q,l=new lt;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new q)}r[0]=new q,o[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(pt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},kr=class extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Xu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var qa=new q,ou=new Xu,au=new Xu,lu=new Xu,Ti=class extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new q){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(qa.subVectors(s[0],s[1]).add(s[0]),c=qa);let h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ou.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,m,_,g),au.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,m,_,g),lu.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(ou.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),au.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),lu.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(ou.calc(l),au.calc(l),lu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Xm(i,e){let t=1-i;return t*t*e}function qm(i,e){return 2*(1-i)*i*e}function Ym(i,e){return i*i*e}function xo(i,e,t,n){return Xm(i,e)+qm(i,t)+Ym(i,n)}function Zm(i,e){let t=1-i;return t*t*t*e}function Km(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function $m(i,e){return i*i*i*e}function _o(i,e,t,n,s){return Zm(i,e)+Km(i,t)+Jm(i,n)+$m(i,s)}var Oo=class extends Xn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Xn{constructor(e=new q,t=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(_o(e,s.x,r.x,o.x,a.x),_o(e,s.y,r.y,o.y,a.y),_o(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends Xn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Xn{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends Xn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Xn{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y),xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vo=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,l.x,c.x,u.x,h.x),Uf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:Ti,CubicBezierCurve:Oo,CubicBezierCurve3:ll,EllipseCurve:kr,LineCurve:Bo,LineCurve3:cl,QuadraticBezierCurve:ko,QuadraticBezierCurve3:zo,SplineCurve:Vo}),hl=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this}},Ws=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ko(this.currentPoint.clone(),new Be(e,t),new Be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Oo(this.currentPoint.clone(),new Be(e,t),new Be(n,s),new Be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new kr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ci=class extends Ws{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ws().fromJSON(s))}return this}};function jm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ld(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=i0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){let f=i[d],m=i[d+1];f<a&&(a=f),m<l&&(l=m),f>u&&(u=f),m>h&&(h=m)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Go(r,o,t,a,l,c,0),o}function Ld(i,e,t,n,s){let r;if(s===p0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Nf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Nf(o/n|0,i[o],i[o+1],r);return r&&zr(r,r.next)&&(Wo(r),r=r.next),r}function Xs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(zr(t,t.next)||Yt(t.prev,t,t.next)===0)){if(Wo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Go(i,e,t,n,s,r,o){if(!i)return;!o&&r&&l0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?e0(i,n,s,r):Qm(i)){e.push(l.i,i.i,c.i),Wo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=t0(Xs(i),e),Go(i,e,t,n,s,r,2)):o===2&&n0(i,e,t,n,s,r):Go(Xs(i),e,t,n,s,r,1);break}}}function Qm(i){let e=i.prev,t=i,n=i.next;if(Yt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=d&&m.y>=h&&m.y<=f&&po(s,a,r,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function e0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Yt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,f=Math.min(a,l,c),m=Math.min(u,h,d),_=Math.max(a,l,c),g=Math.max(u,h,d),p=_u(f,m,e,t,n),C=_u(_,g,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=C;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&po(a,u,l,h,c,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&po(a,u,l,h,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=_&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&po(a,u,l,h,c,d,M.x,M.y)&&Yt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=C;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==s&&v!==o&&po(a,u,l,h,c,d,v.x,v.y)&&Yt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function t0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!zr(n,s)&&Ud(n,t,t.next,s)&&Ho(n,s)&&Ho(s,n)&&(e.push(n.i,t.i,s.i),Wo(t),Wo(t.next),t=i=s),t=t.next}while(t!==i);return Xs(t)}function n0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&h0(o,a)){let l=Nd(o,a);o=Xs(o,o.next),l=Xs(l,l.next),Go(o,e,t,n,s,r,0),Go(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function i0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ld(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(u0(c))}s.sort(s0);for(let r=0;r<s.length;r++)t=r0(s[r],t);return t}function s0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function r0(i,e){let t=o0(i,e);if(!t)return e;let n=Nd(t,i);return Xs(n,n.next),Xs(t,t.next)}function o0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(zr(i,t))return t;do{if(zr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Dd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ho(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&a0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function a0(i,e){return Yt(i.prev,i,e.prev)<0&&Yt(e.next,i,i.next)<0}function l0(i,e,t,n){let s=i;do s.z===0&&(s.z=_u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,c0(s)}function c0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function _u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function u0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Dd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function po(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Dd(i,e,t,n,s,r,o,a)}function h0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f0(i,e)&&(Ho(i,e)&&Ho(e,i)&&d0(i,e)&&(Yt(i.prev,i,e.prev)||Yt(i,e.prev,e))||zr(i,e)&&Yt(i.prev,i,i.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function zr(i,e){return i.x===e.x&&i.y===e.y}function Ud(i,e,t,n){let s=Za(Yt(i,e,t)),r=Za(Yt(i,e,n)),o=Za(Yt(t,n,i)),a=Za(Yt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ya(i,t,e)||r===0&&Ya(i,n,e)||o===0&&Ya(t,i,n)||a===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function f0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ho(i,e){return Yt(i.prev,i,i.next)<0?Yt(i,e,i.next)>=0&&Yt(i,i.prev,e)>=0:Yt(i,e,i.prev)<0||Yt(i,i.next,e)<0}function d0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nd(i,e){let t=yu(i.i,i.x,i.y),n=yu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nf(i,e,t,n){let s=yu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var vu=class{static triangulate(e,t,n=2){return jm(e,t,n)}},Mi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ff(e),Of(n,e);let o=e.length;t.forEach(Ff);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Of(n,t[l]);let a=vu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ff(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xo=class i extends St{constructor(e=new ci([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qe(s,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:m0,M,v=!1,L,E,T,I;p&&(M=p.getSpacedPoints(u),v=!0,d=!1,L=p.computeFrenetFrames(u,!1),E=new q,T=new q,I=new q),d||(g=0,f=0,m=0,_=0);let x=a.extractPoints(c),y=x.shape,A=x.holes;if(!Mi.isClockWise(y)){y=y.reverse();for(let we=0,me=A.length;we<me;we++){let _e=A[we];Mi.isClockWise(_e)&&(A[we]=_e.reverse())}}function P(we){let _e=10000000000000001e-36,ge=we[0];for(let ke=1;ke<=we.length;ke++){let Le=ke%we.length,se=we[Le],Ee=se.x-ge.x,ue=se.y-ge.y,k=Ee*Ee+ue*ue,S=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(ge.x),Math.abs(ge.y)),H=_e*S*S;if(k<=H){we.splice(Le,1),ke--;continue}ge=se}}P(y),A.forEach(P);let U=A.length,D=y;for(let we=0;we<U;we++){let me=A[we];y=y.concat(me)}function N(we,me,_e){return me||console.error("THREE.ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(me,_e)}let w=y.length;function b(we,me,_e){let ge,ke,Le,se=we.x-me.x,Ee=we.y-me.y,ue=_e.x-we.x,k=_e.y-we.y,S=se*se+Ee*Ee,H=se*k-Ee*ue;if(Math.abs(H)>Number.EPSILON){let X=Math.sqrt(S),j=Math.sqrt(ue*ue+k*k),ne=me.x-Ee/X,Ce=me.y+se/X,Re=_e.x-k/j,Fe=_e.y+ue/j,Ae=((Re-ne)*k-(Fe-Ce)*ue)/(se*k-Ee*ue);ge=ne+se*Ae-we.x,ke=Ce+Ee*Ae-we.y;let ve=ge*ge+ke*ke;if(ve<=2)return new Be(ge,ke);Le=Math.sqrt(ve/2)}else{let X=!1;se>Number.EPSILON?ue>Number.EPSILON&&(X=!0):se<-Number.EPSILON?ue<-Number.EPSILON&&(X=!0):Math.sign(Ee)===Math.sign(k)&&(X=!0),X?(ge=-Ee,ke=se,Le=Math.sqrt(S)):(ge=se,ke=Ee,Le=Math.sqrt(S/2))}return new Be(ge/Le,ke/Le)}let z=[];for(let we=0,me=D.length,_e=me-1,ge=we+1;we<me;we++,_e++,ge++)_e===me&&(_e=0),ge===me&&(ge=0),z[we]=b(D[we],D[_e],D[ge]);let V=[],F,W=z.concat();for(let we=0,me=U;we<me;we++){let _e=A[we];F=[];for(let ge=0,ke=_e.length,Le=ke-1,se=ge+1;ge<ke;ge++,Le++,se++)Le===ke&&(Le=0),se===ke&&(se=0),F[ge]=b(_e[ge],_e[Le],_e[se]);V.push(F),W=W.concat(F)}let re;if(g===0)re=Mi.triangulateShape(D,A);else{let we=[],me=[];for(let _e=0;_e<g;_e++){let ge=_e/g,ke=f*Math.cos(ge*Math.PI/2),Le=m*Math.sin(ge*Math.PI/2)+_;for(let se=0,Ee=D.length;se<Ee;se++){let ue=N(D[se],z[se],Le);Oe(ue.x,ue.y,-ke),ge===0&&we.push(ue)}for(let se=0,Ee=U;se<Ee;se++){let ue=A[se];F=V[se];let k=[];for(let S=0,H=ue.length;S<H;S++){let X=N(ue[S],F[S],Le);Oe(X.x,X.y,-ke),ge===0&&k.push(X)}ge===0&&me.push(k)}}re=Mi.triangulateShape(we,me)}let oe=re.length,xe=m+_;for(let we=0;we<w;we++){let me=d?N(y[we],W[we],xe):y[we];v?(T.copy(L.normals[0]).multiplyScalar(me.x),E.copy(L.binormals[0]).multiplyScalar(me.y),I.copy(M[0]).add(T).add(E),Oe(I.x,I.y,I.z)):Oe(me.x,me.y,0)}for(let we=1;we<=u;we++)for(let me=0;me<w;me++){let _e=d?N(y[me],W[me],xe):y[me];v?(T.copy(L.normals[we]).multiplyScalar(_e.x),E.copy(L.binormals[we]).multiplyScalar(_e.y),I.copy(M[we]).add(T).add(E),Oe(I.x,I.y,I.z)):Oe(_e.x,_e.y,h/u*we)}for(let we=g-1;we>=0;we--){let me=we/g,_e=f*Math.cos(me*Math.PI/2),ge=m*Math.sin(me*Math.PI/2)+_;for(let ke=0,Le=D.length;ke<Le;ke++){let se=N(D[ke],z[ke],ge);Oe(se.x,se.y,h+_e)}for(let ke=0,Le=A.length;ke<Le;ke++){let se=A[ke];F=V[ke];for(let Ee=0,ue=se.length;Ee<ue;Ee++){let k=N(se[Ee],F[Ee],ge);v?Oe(k.x,k.y+M[u-1].y,M[u-1].x+_e):Oe(k.x,k.y,h+_e)}}}ie(),he();function ie(){let we=s.length/3;if(d){let me=0,_e=w*me;for(let ge=0;ge<oe;ge++){let ke=re[ge];Te(ke[2]+_e,ke[1]+_e,ke[0]+_e)}me=u+g*2,_e=w*me;for(let ge=0;ge<oe;ge++){let ke=re[ge];Te(ke[0]+_e,ke[1]+_e,ke[2]+_e)}}else{for(let me=0;me<oe;me++){let _e=re[me];Te(_e[2],_e[1],_e[0])}for(let me=0;me<oe;me++){let _e=re[me];Te(_e[0]+w*u,_e[1]+w*u,_e[2]+w*u)}}n.addGroup(we,s.length/3-we,0)}function he(){let we=s.length/3,me=0;Se(D,me),me+=D.length;for(let _e=0,ge=A.length;_e<ge;_e++){let ke=A[_e];Se(ke,me),me+=ke.length}n.addGroup(we,s.length/3-we,1)}function Se(we,me){let _e=we.length;for(;--_e>=0;){let ge=_e,ke=_e-1;ke<0&&(ke=we.length-1);for(let Le=0,se=u+g*2;Le<se;Le++){let Ee=w*Le,ue=w*(Le+1),k=me+ge+Ee,S=me+ke+Ee,H=me+ke+ue,X=me+ge+ue;nt(k,S,H,X)}}}function Oe(we,me,_e){l.push(we),l.push(me),l.push(_e)}function Te(we,me,_e){xt(we),xt(me),xt(_e);let ge=s.length/3,ke=C.generateTopUV(n,s,ge-3,ge-2,ge-1);Z(ke[0]),Z(ke[1]),Z(ke[2])}function nt(we,me,_e,ge){xt(we),xt(me),xt(ge),xt(me),xt(_e),xt(ge);let ke=s.length/3,Le=C.generateSideWallUV(n,s,ke-6,ke-3,ke-2,ke-1);Z(Le[0]),Z(Le[1]),Z(Le[3]),Z(Le[1]),Z(Le[2]),Z(Le[3])}function xt(we){s.push(l[we*3+0]),s.push(l[we*3+1]),s.push(l[we*3+2])}function Z(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return g0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new i(n,e.options)}},m0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new Be(r,o),new Be(a,l),new Be(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Be(o,1-l),new Be(c,1-h),new Be(d,1-m),new Be(_,1-p)]:[new Be(a,1-l),new Be(u,1-h),new Be(f,1-m),new Be(g,1-p)]}};function g0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ft=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){let C=p*d-o;for(let M=0;M<c;M++){let v=M*h-r;m.push(v,-C,0),_.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<a;C++){let M=C+c*p,v=C+c*(p+1),L=C+1+c*(p+1),E=C+1+c*p;f.push(M,v,E),f.push(v,L,E)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},qo=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,d=(t-e)/s,f=new q,m=new Be;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let C=p+g,M=C,v=C+n+1,L=C+n+2,E=C+1;a.push(M,v,E),a.push(v,L,E)}}this.setIndex(a),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(c,3)),this.setAttribute("uv",new Qe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},gs=class i extends St{constructor(e=new ci([new Be(0,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(o,2));function c(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,m=d.holes;Mi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,p=m.length;g<p;g++){let C=m[g];Mi.isClockWise(C)===!0&&(m[g]=C.reverse())}let _=Mi.triangulateShape(f,m);for(let g=0,p=m.length;g<p;g++){let C=m[g];f=f.concat(C)}for(let g=0,p=f.length;g<p;g++){let C=f[g];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let g=0,p=_.length;g<p;g++){let C=_[g],M=C[0]+h,v=C[1]+h,L=C[2]+h;n.push(M,v,L),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return x0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function x0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ui=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new q,d=new q,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let C=[],M=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){let E=L/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+M*a),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(E+v,1-M),C.push(c++)}u.push(C)}for(let p=0;p<n;p++)for(let C=0;C<t;C++){let M=u[p][C+1],v=u[p][C],L=u[p+1][C],E=u[p+1][C+1];(p!==0||o>0)&&f.push(M,v,E),(p!==n-1||l<Math.PI)&&f.push(v,L,E)}this.setIndex(f),this.setAttribute("position",new Qe(m,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Kn=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new q,h=new q,d=new q;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let _=m/s*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(_),h.y=(e+t*Math.cos(g))*Math.sin(_),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let _=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,C=(s+1)*f+m;o.push(_,g,C),o.push(g,p,C)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vi=class i extends St{constructor(e=new zo(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new q,l=new q,c=new Be,u=new q,h=[],d=[],f=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function _(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),C(),p()}function g(M){u=e.getPointAt(M/t,u);let v=o.normals[M],L=o.binormals[M];for(let E=0;E<=s;E++){let T=E/s*Math.PI*2,I=Math.sin(T),x=-Math.cos(T);l.x=x*v.x+I*L.x,l.y=x*v.y+I*L.y,l.z=x*v.z+I*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let L=(s+1)*(M-1)+(v-1),E=(s+1)*M+(v-1),T=(s+1)*M+v,I=(s+1)*(M-1)+v;m.push(L,E,I),m.push(E,T,I)}}function C(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)c.x=M/t,c.y=v/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var hi=class extends Tn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Gi=class extends Tn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hn=class extends Tn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=aa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fl=class extends Tn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Tn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function y0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Bf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Fd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Hi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case pu:r=e,a=2*t-n;break;case mu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:o=e,l=2*n-t;break;case mu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,C=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,M=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let L=0;L!==a;++L)r[L]=p*o[u+L]+C*o[c+L]+M*o[l+L]+v*o[h+L];return r}},ml=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},gl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&_0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){let _=t[h+m];if(_!==t[d+m]||_!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Os;var Wi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Fs;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="color";var wi=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};wi.prototype.ValueTypeName="number";var xl=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ei=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};Ei.prototype.ValueTypeName="quaternion";Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Fs;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Nn{constructor(e,t,n,s){super(e,t,n,s)}};Ai.prototype.ValueTypeName="vector";var Zo=class{constructor(e="",t=-1,n=[],s=xd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(M0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=y0(l);l=Bf(l,1,u),c=Bf(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,m,_){if(f.length!==0){let g=[],p=[];Fd(f,g,p,m),g.length!==0&&_.push(new h(d,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(let _ in f){let g=[],p=[];for(let C=0;C!==d[m].morphTargets.length;++C){let M=d[m];g.push(M.time),p.push(M.morphTarget===_?1:0)}s.push(new wi(".morphTargetInfluence["+_+"]",g,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ai,f+".position",d,"pos",s),n(Ei,f+".quaternion",d,"rot",s),n(Ai,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function v0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return wi;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return Yo;case"quaternion":return Ei;case"bool":case"boolean":return Wi;case"string":return Xi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function M0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=v0(i.type);if(i.times===void 0){let t=[],n=[];Fd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var bi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xs=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Od=new xs,fi=class{constructor(e){this.manager=e!==void 0?e:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi={},Mu=class extends Error{constructor(e,t){super(e),this.response=t}},qs=class extends fi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=bi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Oi[e]!==void 0){Oi[e].push({onLoad:t,onProgress:n,onError:s});return}Oi[e]=[],Oi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Oi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0,_=0,g=new ReadableStream({start(p){C();function C(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{_+=v.byteLength;let L=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let E=0,T=u.length;E<T;E++){let I=u[E];I.onProgress&&I.onProgress(L)}p.enqueue(v),C()}},M=>{p.error(M)})}}});return new Response(g)}else throw new Mu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{bi.add(`file:${e}`,c);let u=Oi[e];delete Oi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Oi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Oi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ar=new WeakMap,_l=class extends fi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Ar.get(o);h===void 0&&(h=[],Ar.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Pr("img");function l(){u(),t&&t(this);let h=Ar.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Ar.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),bi.remove(`image:${e}`);let d=Ar.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onError&&m.onError(h)}Ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),bi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ko=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=this,o=new fs,a=new qs(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(e,function(l){let c;try{c=r.parse(l)}catch(u){if(s!==void 0)s(u);else{console.error(u);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Yn,o.wrapT=c.wrapT!==void 0?c.wrapT:Yn,o.magFilter=c.magFilter!==void 0?c.magFilter:Wt,o.minFilter=c.minFilter!==void 0?c.minFilter:Wt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=$n),c.mipmapCount===1&&(o.minFilter=Wt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,s),o}},Jn=class extends fi{constructor(e){super(e)}load(e,t,n,s){let r=new Gt,o=new _l(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ys=class extends Xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zs=class extends Ys{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cu=new lt,kf=new q,zf=new q,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kf.setFromMatrixPosition(e.matrixWorld),t.position.copy(kf),zf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zf),t.updateMatrixWorld(),cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bu=class extends Jo{constructor(){super(new nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},$o=class extends Ys{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Vf=new lt,fo=new q,uu=new q,Su=class extends Jo{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fo.setFromMatrixPosition(e.matrixWorld),n.position.copy(fo),uu.copy(n.position),uu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uu),n.updateMatrixWorld(),s.makeTranslation(-fo.x,-fo.y,-fo.z),Vf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,n.coordinateSystem,n.reversedDepth)}},jo=class extends Ys{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ks=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends Jo{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},di=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xt.DEFAULT_UP),this.updateMatrix(),this.target=new Xt,this.shadow=new Tu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var hu=new WeakMap,Qo=class extends fi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=bi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(hu.has(o)===!0)s&&s(hu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return bi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),hu.set(l,c),bi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});bi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var yl=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var qu="\\[\\]\\.:\\/",b0=new RegExp("["+qu+"]","g"),Yu="[^"+qu+"]",S0="[^"+qu.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Yu),w0=/(WCOD+)?/.source.replace("WCOD",S0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yu),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yu),R0=new RegExp("^"+T0+w0+E0+A0+"$"),C0=["material","materials","bones","map"],wu=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(e){let t=R0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=wu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1);function Zu(i,e,t,n){let s=I0(n);switch(t){case Fu:return i*e;case Nl:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case Bu:return i*e*2/s.components*s.byteLength;case Ol:return i*e*2/s.components*s.byteLength;case Ou:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Bl:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case kl:case Vl:return Math.max(i,8)*Math.max(e,8)/2;case Hl:case Wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cc:case uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hc:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(i){switch(i){case pi:case Lu:return{byteLength:1,components:1};case Gr:case Du:case mi:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case _s:case Ll:case wn:return{byteLength:4,components:1};case Uu:case Nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function ap(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function L0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){let m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){let _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var D0=`#ifdef USE_ALPHAHASH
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
}`,gt={alphahash_fragment:D0,alphahash_pars_fragment:U0,alphamap_fragment:N0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:k0,aomap_pars_fragment:z0,batching_pars_vertex:V0,batching_vertex:G0,begin_vertex:H0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:K0,clipping_planes_pars_vertex:J0,clipping_planes_vertex:$0,color_fragment:j0,color_pars_fragment:Q0,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:fg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:wg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:_g,fog_pars_fragment:yg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:Mg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Sg,lights_pars_begin:Tg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Rg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Lg,lights_fragment_maps:Dg,lights_fragment_end:Ug,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:Bg,map_fragment:kg,map_pars_fragment:zg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Kg,normal_fragment_begin:Jg,normal_fragment_maps:$g,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:sx,iridescence_pars_fragment:rx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:ux,dithering_pars_fragment:hx,roughnessmap_fragment:fx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:_x,skinning_pars_vertex:yx,skinning_vertex:vx,skinnormal_vertex:Mx,specularmap_fragment:bx,specularmap_pars_fragment:Sx,tonemapping_fragment:Tx,tonemapping_pars_fragment:wx,transmission_fragment:Ex,transmission_pars_fragment:Ax,uv_pars_fragment:Rx,uv_pars_vertex:Cx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Lx,background_frag:Dx,backgroundCube_vert:Ux,backgroundCube_frag:Nx,cube_vert:Fx,cube_frag:Ox,depth_vert:Bx,depth_frag:kx,distanceRGBA_vert:zx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Kx,meshmatcap_vert:Jx,meshmatcap_frag:$x,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:s_,meshtoon_frag:r_,points_vert:o_,points_frag:a_,shadow_vert:l_,shadow_frag:c_,sprite_vert:u_,sprite_frag:h_},We={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ci={basic:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ge(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:En([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:En([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:En([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ge(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:En([We.points,We.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:En([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:En([We.common,We.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:En([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:En([We.sprite,We.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:En([We.common,We.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:En([We.lights,We.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var dc={r:0,b:0,g:0},er=new Hn,f_=new lt;function d_(i,e,t,n,s,r,o){let a=new Ge(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function m(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,L=m(M);L===null?p(a,l):L&&L.isColor&&(p(L,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(M,v){let L=m(v);L&&(L.isCubeTexture||L.mapping===ta)?(u===void 0&&(u=new Ht(new Dn(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Qs(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),er.copy(v.backgroundRotation),er.x*=-1,er.y*=-1,er.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),u.material.uniforms.envMap.value=L,u.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f_.makeRotationFromEuler(er)),u.material.toneMapped=bt.getTransfer(L.colorSpace)!==Ut,(h!==L||d!==L.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):L&&L.isTexture&&(c===void 0&&(c=new Ht(new ft(2,2),new Wn({name:"BackgroundMaterial",uniforms:Qs(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=L,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=bt.getTransfer(L.colorSpace)!==Ut,L.matrixAutoUpdate===!0&&L.updateMatrix(),c.material.uniforms.uvTransform.value.copy(L.matrix),(h!==L||d!==L.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=L,d=L.version,f=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(dc,Wu(i)),n.buffers.color.setClear(dc.r,dc.g,dc.b,v,o)}function C(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:g,dispose:C}}function p_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(y,A,B,P,U){let D=!1,N=h(P,B,A);r!==N&&(r=N,c(r.object)),D=f(y,P,B,U),D&&m(y,P,B,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(y,A,B,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,A,B){let P=B.wireframe===!0,U=n[y.id];U===void 0&&(U={},n[y.id]=U);let D=U[A.id];D===void 0&&(D={},U[A.id]=D);let N=D[P];return N===void 0&&(N=d(l()),D[P]=N),N}function d(y){let A=[],B=[],P=[];for(let U=0;U<t;U++)A[U]=0,B[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:B,attributeDivisors:P,object:y,attributes:{},index:null}}function f(y,A,B,P){let U=r.attributes,D=A.attributes,N=0,w=B.getAttributes();for(let b in w)if(w[b].location>=0){let V=U[b],F=D[b];if(F===void 0&&(b==="instanceMatrix"&&y.instanceMatrix&&(F=y.instanceMatrix),b==="instanceColor"&&y.instanceColor&&(F=y.instanceColor)),V===void 0||V.attribute!==F||F&&V.data!==F.data)return!0;N++}return r.attributesNum!==N||r.index!==P}function m(y,A,B,P){let U={},D=A.attributes,N=0,w=B.getAttributes();for(let b in w)if(w[b].location>=0){let V=D[b];V===void 0&&(b==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),b==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));let F={};F.attribute=V,V&&V.data&&(F.data=V.data),U[b]=F,N++}r.attributes=U,r.attributesNum=N,r.index=P}function _(){let y=r.newAttributes;for(let A=0,B=y.length;A<B;A++)y[A]=0}function g(y){p(y,0)}function p(y,A){let B=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;B[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),U[y]!==A&&(i.vertexAttribDivisor(y,A),U[y]=A)}function C(){let y=r.newAttributes,A=r.enabledAttributes;for(let B=0,P=A.length;B<P;B++)A[B]!==y[B]&&(i.disableVertexAttribArray(B),A[B]=0)}function M(y,A,B,P,U,D,N){N===!0?i.vertexAttribIPointer(y,A,B,U,D):i.vertexAttribPointer(y,A,B,P,U,D)}function v(y,A,B,P){_();let U=P.attributes,D=B.getAttributes(),N=A.defaultAttributeValues;for(let w in D){let b=D[w];if(b.location>=0){let z=U[w];if(z===void 0&&(w==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),w==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),z!==void 0){let V=z.normalized,F=z.itemSize,W=e.get(z);if(W===void 0)continue;let re=W.buffer,oe=W.type,xe=W.bytesPerElement,ie=oe===i.INT||oe===i.UNSIGNED_INT||z.gpuType===Ll;if(z.isInterleavedBufferAttribute){let he=z.data,Se=he.stride,Oe=z.offset;if(he.isInstancedInterleavedBuffer){for(let Te=0;Te<b.locationSize;Te++)p(b.location+Te,he.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Te=0;Te<b.locationSize;Te++)g(b.location+Te);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Te=0;Te<b.locationSize;Te++)M(b.location+Te,F/b.locationSize,oe,V,Se*xe,(Oe+F/b.locationSize*Te)*xe,ie)}else{if(z.isInstancedBufferAttribute){for(let he=0;he<b.locationSize;he++)p(b.location+he,z.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let he=0;he<b.locationSize;he++)g(b.location+he);i.bindBuffer(i.ARRAY_BUFFER,re);for(let he=0;he<b.locationSize;he++)M(b.location+he,F/b.locationSize,oe,V,F*xe,F/b.locationSize*he*xe,ie)}}else if(N!==void 0){let V=N[w];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(b.location,V);break;case 3:i.vertexAttrib3fv(b.location,V);break;case 4:i.vertexAttrib4fv(b.location,V);break;default:i.vertexAttrib1fv(b.location,V)}}}}C()}function L(){I();for(let y in n){let A=n[y];for(let B in A){let P=A[B];for(let U in P)u(P[U].object),delete P[U];delete A[B]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let B in A){let P=A[B];for(let U in P)u(P[U].object),delete P[U];delete A[B]}delete n[y.id]}function T(y){for(let A in n){let B=n[A];if(B[y.id]===void 0)continue;let P=B[y.id];for(let U in P)u(P[U].object),delete P[U];delete B[y.id]}}function I(){x(),o=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:x,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:C}}function m_(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let I=T===mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==wn&&!I)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:L,maxSamples:E}}function x_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?u(null):c();else{let C=r?0:n,M=C*4,v=p.clippingState||null;l.value=v,v=u(m,d,M,f);for(let L=0;L!==M;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=f+_*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,v=f;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(C,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function __(i){let e=new WeakMap;function t(o,a){return a===Cl?o.mapping=Js:a===Il&&(o.mapping=$s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cl||a===Il)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Zr=4,Bd=[.125,.215,.35,.446,.526,.582],ir=20,Ku=new Ks,kd=new Ge,Ju=null,$u=0,ju=0,Qu=!1,nr=(1+Math.sqrt(5))/2,Yr=1/nr,zd=[new q(-nr,Yr,0),new q(nr,Yr,0),new q(-Yr,0,nr),new q(Yr,0,nr),new q(0,nr,-Yr),new q(0,nr,Yr),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],y_=new q,Jr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=y_}=r;Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ju,$u,ju),this._renderer.xr.enabled=Qu,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ju=this._renderer.getRenderTarget(),$u=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),Qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:mi,format:Cn,colorSpace:jt,depthBuffer:!1},s=Vd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(r)),this._blurMaterial=M_(r,e,t)}return s}_compileMaterial(e){let t=new Ht(this._lodPlanes[0],e);this._renderer.compile(t,Ku)}_sceneToCubeUV(e,t,n,s,r){let l=new nn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(kd),h.toneMapping=Zi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let _=new kt({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Ht(new Dn,_),p=!1,C=e.background;C?C.isColor&&(_.color.copy(C),e.background=null,p=!0):(_.color.copy(kd),p=!0);for(let M=0;M<6;M++){let v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let L=this._cubeSize;pc(s,v*L,M>2?L:0,L,L),h.setRenderTarget(s),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=C}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;pc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ku)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zd[(s-r-1)%zd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ht(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ir-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):ir;g>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ir}`);let p=[],C=0;for(let T=0;T<ir;++T){let I=T/_,x=Math.exp(-I*I/2);p.push(x),T===0?C+=x:T<g&&(C+=2*x)}for(let T=0;T<p.length;T++)p[T]=p[T]/C;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-n;let v=this._sizeLods[s],L=3*v*(s>M-Zr?s-M+Zr:0),E=4*(this._cubeSize-v);pc(t,L,E,3*v,2*v),l.setRenderTarget(t),l.render(h,Ku)}};function v_(i){let e=[],t=[],n=[],s=i,r=i-Zr+1+Bd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Zr?l=Bd[o-i+Zr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,g=2,p=1,C=new Float32Array(_*m*f),M=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,I=E>2?0:-1,x=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];C.set(x,_*m*E),M.set(d,g*m*E);let y=[E,E,E,E,E,E];v.set(y,p*m*E)}let L=new St;L.setAttribute("position",new Vt(C,_)),L.setAttribute("uv",new Vt(M,g)),L.setAttribute("faceIndex",new Vt(v,p)),e.push(L),s>Zr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Vd(i,e,t){let n=new Si(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pc(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M_(i,e,t){let n=new Float32Array(ir),s=new q(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Gd(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Hd(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function b_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Cl||l===Il,u=l===Js||l===$s;if(c||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Jr(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Jr(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(h){let d=[],f=h.index,m=h.attributes.position,_=0;if(f!==null){let C=f.array;_=f.version;for(let M=0,v=C.length;M<v;M+=3){let L=C[M+0],E=C[M+1],T=C[M+2];d.push(L,E,E,T,T,L)}}else if(m!==void 0){let C=m.array;_=m.version;for(let M=0,v=C.length/3-1;M<v;M+=3){let L=M+0,E=M+1,T=M+2;d.push(L,E,E,T,T,L)}}else return;let g=new(Hu(d)?To:So)(d,1);g.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,g)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function w_(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(d,f,m,_){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let C=0;C<m;C++)p+=f[C]*_[C];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function E_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function A_(i,e,t){let n=new WeakMap,s=new At;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[],M=0;f===!0&&(M=1),m===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,L=1;v>e.maxTextureSize&&(L=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*L*4*h),T=new Mo(E,v,L,h);T.type=wn,T.needsUpdate=!0;let I=M*4;for(let y=0;y<h;y++){let A=g[y],B=p[y],P=C[y],U=v*L*4*y;for(let D=0;D<A.count;D++){let N=D*I;f===!0&&(s.fromBufferAttribute(A,D),E[U+N+0]=s.x,E[U+N+1]=s.y,E[U+N+2]=s.z,E[U+N+3]=0),m===!0&&(s.fromBufferAttribute(B,D),E[U+N+4]=s.x,E[U+N+5]=s.y,E[U+N+6]=s.z,E[U+N+7]=0),_===!0&&(s.fromBufferAttribute(P,D),E[U+N+8]=s.x,E[U+N+9]=s.y,E[U+N+10]=s.z,E[U+N+11]=P.itemSize===4?s.w:1)}}d={count:h,texture:T,size:new Be(v,L)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R_(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var lp=new Gt,Wd=new Uo(1,1),cp=new Mo,up=new nl,hp=new Eo,Xd=[],qd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Kd=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xc(i,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Kd.set(n),i.uniformMatrix2fv(this.addr,!1,Kd),on(t,n)}}function U_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),on(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(rn(t,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),on(t,n)}}function F_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function W_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wd.compareFunction=zu,r=Wd):r=lp,t.setTexture2D(e||r,s)}function X_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||up,s)}function q_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||hp,s)}function Y_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cp,s)}function Z_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return U_;case 35676:return N_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return k_;case 5125:return z_;case 36294:return V_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function K_(i,e){i.uniform1fv(this.addr,e)}function J_(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function $_(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e1(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t1(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n1(i,e){i.uniform1iv(this.addr,e)}function i1(i,e){i.uniform2iv(this.addr,e)}function s1(i,e){i.uniform3iv(this.addr,e)}function r1(i,e){i.uniform4iv(this.addr,e)}function o1(i,e){i.uniform1uiv(this.addr,e)}function a1(i,e){i.uniform2uiv(this.addr,e)}function l1(i,e){i.uniform3uiv(this.addr,e)}function c1(i,e){i.uniform4uiv(this.addr,e)}function u1(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||lp,r[o])}function h1(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||up,r[o])}function f1(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||hp,r[o])}function d1(i,e,t){let n=this.cache,s=e.length,r=xc(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||cp,r[o])}function p1(i){switch(i){case 5126:return K_;case 35664:return J_;case 35665:return $_;case 35666:return j_;case 35674:return Q_;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return s1;case 35669:case 35673:return r1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return d1}}var th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z_(t.type)}},nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p1(t.type)}},ih=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Jd(i,e){i.seq.push(e),i.map[e.id]=e}function m1(i,e,t){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),o=eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jd(t,c===void 0?new th(a,i,e):new nh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new ih(a),Jd(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);m1(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g1=37297,x1=0;function _1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var jd=new ht;function y1(i){bt._getMatrix(jd,bt.workingColorSpace,i);let e=`mat3( ${jd.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case yo:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_1(i.getShaderSource(e),a)}else return r}function v1(i,e){let t=y1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M1(i,e){let t;switch(e){case ud:t="Linear";break;case hd:t="Reinhard";break;case fd:t="Cineon";break;case Rl:t="ACESFilmic";break;case pd:t="AgX";break;case md:t="Neutral";break;case dd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var mc=new q;function b1(){bt.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function T1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function w1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function la(i){return i!==""}function ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var E1=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(i){return i.replace(E1,R1)}var A1=new Map;function R1(i,e){let t=gt[e];if(t===void 0){let n=A1.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sh(t)}var C1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(C1,I1)}function I1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function P1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ri&&(e="SHADOWMAP_TYPE_VSM"),e}function L1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case $s:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function D1(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$s&&(e="ENVMAP_MODE_REFRACTION"),e}function U1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ea:e="ENVMAP_BLENDING_MULTIPLY";break;case ld:e="ENVMAP_BLENDING_MIX";break;case cd:e="ENVMAP_BLENDING_ADD";break}return e}function N1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function F1(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=P1(t),c=L1(t),u=D1(t),h=U1(t),d=N1(t),f=S1(t),m=T1(r),_=s.createProgram(),g,p,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`)):(g=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zi?"#define TONE_MAPPING":"",t.toneMapping!==Zi?gt.tonemapping_pars_fragment:"",t.toneMapping!==Zi?M1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,v1("linearToOutputTexel",t.outputColorSpace),b1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=sh(o),o=ep(o,t),o=tp(o,t),a=sh(a),a=ep(a,t),a=tp(a,t),o=np(o),a=np(a),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=C+g+o,v=C+p+a,L=$d(s,s.VERTEX_SHADER,M),E=$d(s,s.FRAGMENT_SHADER,v);s.attachShader(_,L),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(A){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(L)||"",U=s.getShaderInfoLog(E)||"",D=B.trim(),N=P.trim(),w=U.trim(),b=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(b=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,L,E);else{let V=Qd(s,L,"vertex"),F=Qd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+V+`
`+F)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||w==="")&&(z=!1);z&&(A.diagnostics={runnable:b,programLog:D,vertexShader:{log:N,prefix:g},fragmentShader:{log:w,prefix:p}})}s.deleteShader(L),s.deleteShader(E),I=new Kr(s,_),x=w1(s,_)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let x;this.getAttributes=function(){return x===void 0&&T(this),x};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,g1)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=E,this}var O1=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oh(e),t.set(e,n)),n}},oh=class{constructor(e){this.id=O1++,this.code=e,this.usedTimes=0}};function B1(i,e,t,n,s,r,o){let a=new bo,l=new rh,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,y,A,B,P){let U=B.fog,D=P.geometry,N=x.isMeshStandardMaterial?B.environment:null,w=(x.isMeshStandardMaterial?t:e).get(x.envMap||N),b=w&&w.mapping===ta?w.image.height:null,z=m[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=V!==void 0?V.length:0,W=0;D.morphAttributes.position!==void 0&&(W=1),D.morphAttributes.normal!==void 0&&(W=2),D.morphAttributes.color!==void 0&&(W=3);let re,oe,xe,ie;if(z){let ct=Ci[z];re=ct.vertexShader,oe=ct.fragmentShader}else re=x.vertexShader,oe=x.fragmentShader,l.update(x),xe=l.getVertexShaderID(x),ie=l.getFragmentShaderID(x);let he=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,Te=P.isBatchedMesh===!0,nt=!!x.map,xt=!!x.matcap,Z=!!w,we=!!x.aoMap,me=!!x.lightMap,_e=!!x.bumpMap,ge=!!x.normalMap,ke=!!x.displacementMap,Le=!!x.emissiveMap,se=!!x.metalnessMap,Ee=!!x.roughnessMap,ue=x.anisotropy>0,k=x.clearcoat>0,S=x.dispersion>0,H=x.iridescence>0,X=x.sheen>0,j=x.transmission>0,ne=ue&&!!x.anisotropyMap,Ce=k&&!!x.clearcoatMap,Re=k&&!!x.clearcoatNormalMap,Fe=k&&!!x.clearcoatRoughnessMap,Ae=H&&!!x.iridescenceMap,ve=H&&!!x.iridescenceThicknessMap,Ie=X&&!!x.sheenColorMap,Xe=X&&!!x.sheenRoughnessMap,qe=!!x.specularMap,Me=!!x.specularColorMap,et=!!x.specularIntensityMap,Q=j&&!!x.transmissionMap,Ue=j&&!!x.thicknessMap,ze=!!x.gradientMap,Ne=!!x.alphaMap,Pe=x.alphaTest>0,ye=!!x.alphaHash,Ze=!!x.extensions,rt=Zi;x.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(rt=i.toneMapping);let It={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:oe,defines:x.defines,customVertexShaderID:xe,customFragmentShaderID:ie,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:Te,batchingColor:Te&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:jt,alphaToCoverage:!!x.alphaToCoverage,map:nt,matcap:xt,envMap:Z,envMapMode:Z&&w.mapping,envMapCubeUVHeight:b,aoMap:we,lightMap:me,bumpMap:_e,normalMap:ge,displacementMap:d&&ke,emissiveMap:Le,normalMapObjectSpace:ge&&x.normalMapType===vd,normalMapTangentSpace:ge&&x.normalMapType===aa,metalnessMap:se,roughnessMap:Ee,anisotropy:ue,anisotropyMap:ne,clearcoat:k,clearcoatMap:Ce,clearcoatNormalMap:Re,clearcoatRoughnessMap:Fe,dispersion:S,iridescence:H,iridescenceMap:Ae,iridescenceThicknessMap:ve,sheen:X,sheenColorMap:Ie,sheenRoughnessMap:Xe,specularMap:qe,specularColorMap:Me,specularIntensityMap:et,transmission:j,transmissionMap:Q,thicknessMap:Ue,gradientMap:ze,opaque:x.transparent===!1&&x.blending===Us&&x.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:ye,combine:x.combine,mapUv:nt&&_(x.map.channel),aoMapUv:we&&_(x.aoMap.channel),lightMapUv:me&&_(x.lightMap.channel),bumpMapUv:_e&&_(x.bumpMap.channel),normalMapUv:ge&&_(x.normalMap.channel),displacementMapUv:ke&&_(x.displacementMap.channel),emissiveMapUv:Le&&_(x.emissiveMap.channel),metalnessMapUv:se&&_(x.metalnessMap.channel),roughnessMapUv:Ee&&_(x.roughnessMap.channel),anisotropyMapUv:ne&&_(x.anisotropyMap.channel),clearcoatMapUv:Ce&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Re&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&_(x.sheenRoughnessMap.channel),specularMapUv:qe&&_(x.specularMap.channel),specularColorMapUv:Me&&_(x.specularColorMap.channel),specularIntensityMapUv:et&&_(x.specularIntensityMap.channel),transmissionMapUv:Q&&_(x.transmissionMap.channel),thicknessMapUv:Ue&&_(x.thicknessMap.channel),alphaMapUv:Ne&&_(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(ge||ue),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(nt||Ne),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:rt,decodeVideoTexture:nt&&x.map.isVideoTexture===!0&&bt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:Le&&x.emissiveMap.isVideoTexture===!0&&bt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wt,flipSided:x.side===gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ze&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&x.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(C(y,x),M(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function C(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapCubeUVHeight),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.morphAttributeCount),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function M(x,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){let y=m[x.type],A;if(y){let B=Ci[y];A=Pd.clone(B.uniforms)}else A=x.uniforms;return A}function L(x,y){let A;for(let B=0,P=u.length;B<P;B++){let U=u[B];if(U.cacheKey===y){A=U,++A.usedTimes;break}}return A===void 0&&(A=new F1(i,y,x,r),u.push(A)),A}function E(x){if(--x.usedTimes===0){let y=u.indexOf(x);u[y]=u[u.length-1],u.pop(),x.destroy()}}function T(x){l.remove(x)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:E,releaseShaderCache:T,programs:u,dispose:I}}function k1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function z1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function rp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,m,_,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function a(h,d,f,m,_,g){let p=o(h,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,d,f,m,_,g){let p=o(h,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||z1),n.length>1&&n.sort(d||sp),s.length>1&&s.sort(d||sp)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function V1(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function G1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new Ge};break;case"SpotLight":t={position:new q,direction:new q,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new q,halfWidth:new q,halfHeight:new q};break}return i[e.id]=t,t}}}function H1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var W1=0;function X1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q1(i){let e=new G1,t=H1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new q);let s=new q,r=new lt,o=new lt;function a(c){let u=0,h=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,C=0,M=0,v=0,L=0,E=0,T=0;c.sort(X1);for(let x=0,y=c.length;x<y;x++){let A=c[x],B=A.color,P=A.intensity,U=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=B.r*P,h+=B.g*P,d+=B.b*P;else if(A.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(A.sh.coefficients[N],P);T++}else if(A.isDirectionalLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let w=A.shadow,b=t.get(A);b.shadowIntensity=w.intensity,b.shadowBias=w.bias,b.shadowNormalBias=w.normalBias,b.shadowRadius=w.radius,b.shadowMapSize=w.mapSize,n.directionalShadow[f]=b,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=A.shadow.matrix,C++}n.directional[f]=N,f++}else if(A.isSpotLight){let N=e.get(A);N.position.setFromMatrixPosition(A.matrixWorld),N.color.copy(B).multiplyScalar(P),N.distance=U,N.coneCos=Math.cos(A.angle),N.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),N.decay=A.decay,n.spot[_]=N;let w=A.shadow;if(A.map&&(n.spotLightMap[L]=A.map,L++,w.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=w.matrix,A.castShadow){let b=t.get(A);b.shadowIntensity=w.intensity,b.shadowBias=w.bias,b.shadowNormalBias=w.normalBias,b.shadowRadius=w.radius,b.shadowMapSize=w.mapSize,n.spotShadow[_]=b,n.spotShadowMap[_]=D,v++}_++}else if(A.isRectAreaLight){let N=e.get(A);N.color.copy(B).multiplyScalar(P),N.halfWidth.set(A.width*.5,0,0),N.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=N,g++}else if(A.isPointLight){let N=e.get(A);if(N.color.copy(A.color).multiplyScalar(A.intensity),N.distance=A.distance,N.decay=A.decay,A.castShadow){let w=A.shadow,b=t.get(A);b.shadowIntensity=w.intensity,b.shadowBias=w.bias,b.shadowNormalBias=w.normalBias,b.shadowRadius=w.radius,b.shadowMapSize=w.mapSize,b.shadowCameraNear=w.camera.near,b.shadowCameraFar=w.camera.far,n.pointShadow[m]=b,n.pointShadowMap[m]=D,n.pointShadowMatrix[m]=A.shadow.matrix,M++}n.point[m]=N,m++}else if(A.isHemisphereLight){let N=e.get(A);N.skyColor.copy(A.color).multiplyScalar(P),N.groundColor.copy(A.groundColor).multiplyScalar(P),n.hemi[p]=N,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==C||I.numPointShadows!==M||I.numSpotShadows!==v||I.numSpotMaps!==L||I.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=C,I.numPointShadows=M,I.numSpotShadows=v,I.numSpotMaps=L,I.numLightProbes=T,n.version=W1++)}function l(c,u){let h=0,d=0,f=0,m=0,_=0,g=u.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){let M=c[p];if(M.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(M.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(M.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function op(i){let e=new q1(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Y1(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new op(i),e.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z1=`void main() {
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
}`;function J1(i,e,t){let n=new ps,s=new Be,r=new Be,o=new At,a=new fl({depthPacking:yd}),l=new dl,c={},u=t.maxTextureSize,h={[ai]:gn,[gn]:ai,[wt]:wt},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Z1,fragmentShader:K1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new St;m.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let p=this.type;this.render=function(E,T,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let x=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Yi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let P=p!==Ri&&this.type===Ri,U=p===Ri&&this.type!==Ri;for(let D=0,N=E.length;D<N;D++){let w=E[D],b=w.shadow;if(b===void 0){console.warn("THREE.WebGLShadowMap:",w,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;s.copy(b.mapSize);let z=b.getFrameExtents();if(s.multiply(z),r.copy(b.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,b.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,b.mapSize.y=r.y)),b.map===null||P===!0||U===!0){let F=this.type!==Ri?{minFilter:pn,magFilter:pn}:{};b.map!==null&&b.map.dispose(),b.map=new Si(s.x,s.y,F),b.map.texture.name=w.name+".shadowMap",b.camera.updateProjectionMatrix()}i.setRenderTarget(b.map),i.clear();let V=b.getViewportCount();for(let F=0;F<V;F++){let W=b.getViewport(F);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),B.viewport(o),b.updateMatrices(w,F),n=b.getFrustum(),v(T,I,b.camera,w,this.type)}b.isPointLightShadow!==!0&&this.type===Ri&&C(b,I),b.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(x,y,A)};function C(E,T){let I=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,I,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,I,f,_,null)}function M(E,T,I,x){let y=null,A=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=y.uuid,P=T.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let D=U[P];D===void 0&&(D=y.clone(),U[P]=D,T.addEventListener("dispose",L)),y=D}if(y.visible=T.visible,y.wireframe=T.wireframe,x===Ri?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let B=i.properties.get(y);B.light=I}return y}function v(E,T,I,x,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Ri)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let P=e.update(E),U=E.material;if(Array.isArray(U)){let D=P.groups;for(let N=0,w=D.length;N<w;N++){let b=D[N],z=U[b.materialIndex];if(z&&z.visible){let V=M(E,z,x,y);E.onBeforeShadow(i,E,T,I,P,V,b),i.renderBufferDirect(I,null,P,V,E,b),E.onAfterShadow(i,E,T,I,P,V,b)}}}else if(U.visible){let D=M(E,U,x,y);E.onBeforeShadow(i,E,T,I,P,D,null),i.renderBufferDirect(I,null,P,D,E,null),E.onAfterShadow(i,E,T,I,P,D,null)}}let B=E.children;for(let P=0,U=B.length;P<U;P++)v(B[P],T,I,x,y)}function L(E){E.target.removeEventListener("dispose",L);for(let I in c){let x=c[I],y=E.target.uuid;y in x&&(x[y].dispose(),delete x[y])}}}var $1={[Ml]:bl,[Sl]:El,[Tl]:Al,[Ns]:wl,[bl]:Ml,[El]:Sl,[Al]:Tl,[wl]:Ns};function j1(i,e){function t(){let Q=!1,Ue=new At,ze=null,Ne=new At(0,0,0,0);return{setMask:function(Pe){ze!==Pe&&!Q&&(i.colorMask(Pe,Pe,Pe,Pe),ze=Pe)},setLocked:function(Pe){Q=Pe},setClear:function(Pe,ye,Ze,rt,It){It===!0&&(Pe*=rt,ye*=rt,Ze*=rt),Ue.set(Pe,ye,Ze,rt),Ne.equals(Ue)===!1&&(i.clearColor(Pe,ye,Ze,rt),Ne.copy(Ue))},reset:function(){Q=!1,ze=null,Ne.set(-1,0,0,0)}}}function n(){let Q=!1,Ue=!1,ze=null,Ne=null,Pe=null;return{setReversed:function(ye){if(Ue!==ye){let Ze=e.get("EXT_clip_control");ye?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ue=ye;let rt=Pe;Pe=null,this.setClear(rt)}},getReversed:function(){return Ue},setTest:function(ye){ye?he(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(ye){ze!==ye&&!Q&&(i.depthMask(ye),ze=ye)},setFunc:function(ye){if(Ue&&(ye=$1[ye]),Ne!==ye){switch(ye){case Ml:i.depthFunc(i.NEVER);break;case bl:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case wl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=ye}},setLocked:function(ye){Q=ye},setClear:function(ye){Pe!==ye&&(Ue&&(ye=1-ye),i.clearDepth(ye),Pe=ye)},reset:function(){Q=!1,ze=null,Ne=null,Pe=null,Ue=!1}}}function s(){let Q=!1,Ue=null,ze=null,Ne=null,Pe=null,ye=null,Ze=null,rt=null,It=null;return{setTest:function(ct){Q||(ct?he(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(ct){Ue!==ct&&!Q&&(i.stencilMask(ct),Ue=ct)},setFunc:function(ct,Zt,dn){(ze!==ct||Ne!==Zt||Pe!==dn)&&(i.stencilFunc(ct,Zt,dn),ze=ct,Ne=Zt,Pe=dn)},setOp:function(ct,Zt,dn){(ye!==ct||Ze!==Zt||rt!==dn)&&(i.stencilOp(ct,Zt,dn),ye=ct,Ze=Zt,rt=dn)},setLocked:function(ct){Q=ct},setClear:function(ct){It!==ct&&(i.clearStencil(ct),It=ct)},reset:function(){Q=!1,Ue=null,ze=null,Ne=null,Pe=null,ye=null,Ze=null,rt=null,It=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,C=null,M=null,v=null,L=null,E=null,T=new Ge(0,0,0),I=0,x=!1,y=null,A=null,B=null,P=null,U=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,w=0,b=i.getParameter(i.VERSION);b.indexOf("WebGL")!==-1?(w=parseFloat(/^WebGL (\d)/.exec(b)[1]),N=w>=1):b.indexOf("OpenGL ES")!==-1&&(w=parseFloat(/^OpenGL ES (\d)/.exec(b)[1]),N=w>=2);let z=null,V={},F=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),re=new At().fromArray(F),oe=new At().fromArray(W);function xe(Q,Ue,ze,Ne){let Pe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(Q,ye),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ze;Ze++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Ue,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,Pe):i.texImage2D(Ue+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pe);return ye}let ie={};ie[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Ns),_e(!1),ge(Eu),he(i.CULL_FACE),we(Yi);function he(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function Se(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function Oe(Q,Ue){return h[Q]!==Ue?(i.bindFramebuffer(Q,Ue),h[Q]=Ue,Q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ue),Q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ue),!0):!1}function Te(Q,Ue){let ze=f,Ne=!1;if(Q){ze=d.get(Ue),ze===void 0&&(ze=[],d.set(Ue,ze));let Pe=Q.textures;if(ze.length!==Pe.length||ze[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ze=Pe.length;ye<Ze;ye++)ze[ye]=i.COLOR_ATTACHMENT0+ye;ze.length=Pe.length,Ne=!0}}else ze[0]!==i.BACK&&(ze[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(ze)}function nt(Q){return m!==Q?(i.useProgram(Q),m=Q,!0):!1}let xt={[us]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[qf]:i.FUNC_REVERSE_SUBTRACT};xt[Yf]=i.MIN,xt[Zf]=i.MAX;let Z={[Kf]:i.ZERO,[Jf]:i.ONE,[$f]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[od]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function we(Q,Ue,ze,Ne,Pe,ye,Ze,rt,It,ct){if(Q===Yi){_===!0&&(Se(i.BLEND),_=!1);return}if(_===!1&&(he(i.BLEND),_=!0),Q!==Wf){if(Q!==g||ct!==x){if((p!==us||v!==us)&&(i.blendEquation(i.FUNC_ADD),p=us,v=us),ct)switch(Q){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFunc(i.ONE,i.ONE);break;case Cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ru:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}C=null,M=null,L=null,E=null,T.set(0,0,0),I=0,g=Q,x=ct}return}Pe=Pe||Ue,ye=ye||ze,Ze=Ze||Ne,(Ue!==p||Pe!==v)&&(i.blendEquationSeparate(xt[Ue],xt[Pe]),p=Ue,v=Pe),(ze!==C||Ne!==M||ye!==L||Ze!==E)&&(i.blendFuncSeparate(Z[ze],Z[Ne],Z[ye],Z[Ze]),C=ze,M=Ne,L=ye,E=Ze),(rt.equals(T)===!1||It!==I)&&(i.blendColor(rt.r,rt.g,rt.b,It),T.copy(rt),I=It),g=Q,x=!1}function me(Q,Ue){Q.side===wt?Se(i.CULL_FACE):he(i.CULL_FACE);let ze=Q.side===gn;Ue&&(ze=!ze),_e(ze),Q.blending===Us&&Q.transparent===!1?we(Yi):we(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);let Ne=Q.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Le(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(Q){y!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),y=Q)}function ge(Q){Q!==Gf?(he(i.CULL_FACE),Q!==A&&(Q===Eu?i.cullFace(i.BACK):Q===Hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),A=Q}function ke(Q){Q!==B&&(N&&i.lineWidth(Q),B=Q)}function Le(Q,Ue,ze){Q?(he(i.POLYGON_OFFSET_FILL),(P!==Ue||U!==ze)&&(i.polygonOffset(Ue,ze),P=Ue,U=ze)):Se(i.POLYGON_OFFSET_FILL)}function se(Q){Q?he(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function Ee(Q){Q===void 0&&(Q=i.TEXTURE0+D-1),z!==Q&&(i.activeTexture(Q),z=Q)}function ue(Q,Ue,ze){ze===void 0&&(z===null?ze=i.TEXTURE0+D-1:ze=z);let Ne=V[ze];Ne===void 0&&(Ne={type:void 0,texture:void 0},V[ze]=Ne),(Ne.type!==Q||Ne.texture!==Ue)&&(z!==ze&&(i.activeTexture(ze),z=ze),i.bindTexture(Q,Ue||ie[Q]),Ne.type=Q,Ne.texture=Ue)}function k(){let Q=V[z];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function X(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function j(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Re(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Fe(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ae(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ve(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ie(Q){re.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),re.copy(Q))}function Xe(Q){oe.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),oe.copy(Q))}function qe(Q,Ue){let ze=c.get(Ue);ze===void 0&&(ze=new WeakMap,c.set(Ue,ze));let Ne=ze.get(Q);Ne===void 0&&(Ne=i.getUniformBlockIndex(Ue,Q.name),ze.set(Q,Ne))}function Me(Q,Ue){let Ne=c.get(Ue).get(Q);l.get(Ue)!==Ne&&(i.uniformBlockBinding(Ue,Ne,Q.__bindingPointIndex),l.set(Ue,Ne))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},z=null,V={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,C=null,M=null,v=null,L=null,E=null,T=new Ge(0,0,0),I=0,x=!1,y=null,A=null,B=null,P=null,U=null,re.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Se,bindFramebuffer:Oe,drawBuffers:Te,useProgram:nt,setBlending:we,setMaterial:me,setFlipSided:_e,setCullFace:ge,setLineWidth:ke,setPolygonOffset:Le,setScissorTest:se,activeTexture:Ee,bindTexture:ue,unbindTexture:k,compressedTexImage2D:S,compressedTexImage3D:H,texImage2D:Ae,texImage3D:ve,updateUBOMapping:qe,uniformBlockBinding:Me,texStorage2D:Re,texStorage3D:Fe,texSubImage2D:X,texSubImage3D:j,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ce,scissor:Ie,viewport:Xe,reset:et}}function Q1(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,S){return f?new OffscreenCanvas(k,S):Pr("canvas")}function _(k,S,H){let X=1,j=ue(k);if((j.width>H||j.height>H)&&(X=H/Math.max(j.width,j.height)),X<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let ne=Math.floor(X*j.width),Ce=Math.floor(X*j.height);h===void 0&&(h=m(ne,Ce));let Re=S?m(ne,Ce):h;return Re.width=ne,Re.height=Ce,Re.getContext("2d").drawImage(k,0,0,ne,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ne+"x"+Ce+")."),Re}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function C(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(k,S,H,X,j=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let ne=S;if(S===i.RED&&(H===i.FLOAT&&(ne=i.R32F),H===i.HALF_FLOAT&&(ne=i.R16F),H===i.UNSIGNED_BYTE&&(ne=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.R8UI),H===i.UNSIGNED_SHORT&&(ne=i.R16UI),H===i.UNSIGNED_INT&&(ne=i.R32UI),H===i.BYTE&&(ne=i.R8I),H===i.SHORT&&(ne=i.R16I),H===i.INT&&(ne=i.R32I)),S===i.RG&&(H===i.FLOAT&&(ne=i.RG32F),H===i.HALF_FLOAT&&(ne=i.RG16F),H===i.UNSIGNED_BYTE&&(ne=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RG8UI),H===i.UNSIGNED_SHORT&&(ne=i.RG16UI),H===i.UNSIGNED_INT&&(ne=i.RG32UI),H===i.BYTE&&(ne=i.RG8I),H===i.SHORT&&(ne=i.RG16I),H===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),H===i.UNSIGNED_INT&&(ne=i.RGB32UI),H===i.BYTE&&(ne=i.RGB8I),H===i.SHORT&&(ne=i.RGB16I),H===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),H===i.UNSIGNED_INT&&(ne=i.RGBA32UI),H===i.BYTE&&(ne=i.RGBA8I),H===i.SHORT&&(ne=i.RGBA16I),H===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){let Ce=j?yo:bt.getTransfer(X);H===i.FLOAT&&(ne=i.RGBA32F),H===i.HALF_FLOAT&&(ne=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ne=Ce===Ut?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(k,S){let H;return k?S===null||S===_s||S===Hr?H=i.DEPTH24_STENCIL8:S===wn?H=i.DEPTH32F_STENCIL8:S===Gr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_s||S===Hr?H=i.DEPTH_COMPONENT24:S===wn?H=i.DEPTH_COMPONENT32F:S===Gr&&(H=i.DEPTH_COMPONENT16),H}function L(k,S){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==pn&&k.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function E(k){let S=k.target;S.removeEventListener("dispose",E),I(S),S.isVideoTexture&&u.delete(S)}function T(k){let S=k.target;S.removeEventListener("dispose",T),y(S)}function I(k){let S=n.get(k);if(S.__webglInit===void 0)return;let H=k.source,X=d.get(H);if(X){let j=X[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&x(k),Object.keys(X).length===0&&d.delete(H)}n.remove(k)}function x(k){let S=n.get(k);i.deleteTexture(S.__webglTexture);let H=k.source,X=d.get(H);delete X[S.__cacheKey],o.memory.textures--}function y(k){let S=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(S.__webglFramebuffer[X]))for(let j=0;j<S.__webglFramebuffer[X].length;j++)i.deleteFramebuffer(S.__webglFramebuffer[X][j]);else i.deleteFramebuffer(S.__webglFramebuffer[X]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[X])}else{if(Array.isArray(S.__webglFramebuffer))for(let X=0;X<S.__webglFramebuffer.length;X++)i.deleteFramebuffer(S.__webglFramebuffer[X]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let X=0;X<S.__webglColorRenderbuffer.length;X++)S.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[X]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=k.textures;for(let X=0,j=H.length;X<j;X++){let ne=n.get(H[X]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(H[X])}n.remove(k)}let A=0;function B(){A=0}function P(){let k=A;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),A+=1,k}function U(k){let S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function D(k,S){let H=n.get(k);if(k.isVideoTexture&&se(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&H.__version!==k.version){let X=k.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(H,k,S);return}}else k.isExternalTexture&&(H.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function N(k,S){let H=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){ie(H,k,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function w(k,S){let H=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){ie(H,k,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function b(k,S){let H=n.get(k);if(k.version>0&&H.__version!==k.version){he(H,k,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let z={[$t]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[Cr]:i.MIRRORED_REPEAT},V={[pn]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[js]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Vr]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},F={[Md]:i.NEVER,[Ad]:i.ALWAYS,[bd]:i.LESS,[zu]:i.LEQUAL,[Sd]:i.EQUAL,[Ed]:i.GEQUAL,[Td]:i.GREATER,[wd]:i.NOTEQUAL};function W(k,S){if(S.type===wn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Wt||S.magFilter===Vr||S.magFilter===js||S.magFilter===$n||S.minFilter===Wt||S.minFilter===Vr||S.minFilter===js||S.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,z[S.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,V[S.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,V[S.minFilter]),S.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,F[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==js&&S.minFilter!==$n||S.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function re(k,S){let H=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",E));let X=S.source,j=d.get(X);j===void 0&&(j={},d.set(X,j));let ne=U(S);if(ne!==k.__cacheKey){j[ne]===void 0&&(j[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[ne].usedTimes++;let Ce=j[k.__cacheKey];Ce!==void 0&&(j[k.__cacheKey].usedTimes--,Ce.usedTimes===0&&x(S)),k.__cacheKey=ne,k.__webglTexture=j[ne].texture}return H}function oe(k,S,H){return Math.floor(Math.floor(k/H)/S)}function xe(k,S,H,X){let ne=k.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,H,X,S.data);else{ne.sort((ve,Ie)=>ve.start-Ie.start);let Ce=0;for(let ve=1;ve<ne.length;ve++){let Ie=ne[Ce],Xe=ne[ve],qe=Ie.start+Ie.count,Me=oe(Xe.start,S.width,4),et=oe(Ie.start,S.width,4);Xe.start<=qe+1&&Me===et&&oe(Xe.start+Xe.count-1,S.width,4)===Me?Ie.count=Math.max(Ie.count,Xe.start+Xe.count-Ie.start):(++Ce,ne[Ce]=Xe)}ne.length=Ce+1;let Re=i.getParameter(i.UNPACK_ROW_LENGTH),Fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ve=0,Ie=ne.length;ve<Ie;ve++){let Xe=ne[ve],qe=Math.floor(Xe.start/4),Me=Math.ceil(Xe.count/4),et=qe%S.width,Q=Math.floor(qe/S.width),Ue=Me,ze=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(i.TEXTURE_2D,0,et,Q,Ue,ze,H,X,S.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function ie(k,S,H){let X=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(X=i.TEXTURE_3D);let j=re(k,S),ne=S.source;t.bindTexture(X,k.__webglTexture,i.TEXTURE0+H);let Ce=n.get(ne);if(ne.version!==Ce.__version||j===!0){t.activeTexture(i.TEXTURE0+H);let Re=bt.getPrimaries(bt.workingColorSpace),Fe=S.colorSpace===Ki?null:bt.getPrimaries(S.colorSpace),Ae=S.colorSpace===Ki||Re===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ve=_(S.image,!1,s.maxTextureSize);ve=Ee(S,ve);let Ie=r.convert(S.format,S.colorSpace),Xe=r.convert(S.type),qe=M(S.internalFormat,Ie,Xe,S.colorSpace,S.isVideoTexture);W(X,S);let Me,et=S.mipmaps,Q=S.isVideoTexture!==!0,Ue=Ce.__version===void 0||j===!0,ze=ne.dataReady,Ne=L(S,ve);if(S.isDepthTexture)qe=v(S.format===Wr,S.type),Ue&&(Q?t.texStorage2D(i.TEXTURE_2D,1,qe,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,qe,ve.width,ve.height,0,Ie,Xe,null));else if(S.isDataTexture)if(et.length>0){Q&&Ue&&t.texStorage2D(i.TEXTURE_2D,Ne,qe,et[0].width,et[0].height);for(let Pe=0,ye=et.length;Pe<ye;Pe++)Me=et[Pe],Q?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Me.width,Me.height,Ie,Xe,Me.data):t.texImage2D(i.TEXTURE_2D,Pe,qe,Me.width,Me.height,0,Ie,Xe,Me.data);S.generateMipmaps=!1}else Q?(Ue&&t.texStorage2D(i.TEXTURE_2D,Ne,qe,ve.width,ve.height),ze&&xe(S,ve,Ie,Xe)):t.texImage2D(i.TEXTURE_2D,0,qe,ve.width,ve.height,0,Ie,Xe,ve.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Q&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,qe,et[0].width,et[0].height,ve.depth);for(let Pe=0,ye=et.length;Pe<ye;Pe++)if(Me=et[Pe],S.format!==Cn)if(Ie!==null)if(Q){if(ze)if(S.layerUpdates.size>0){let Ze=Zu(Me.width,Me.height,S.format,S.type);for(let rt of S.layerUpdates){let It=Me.data.subarray(rt*Ze/Me.data.BYTES_PER_ELEMENT,(rt+1)*Ze/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,rt,Me.width,Me.height,1,Ie,It)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,Me.width,Me.height,ve.depth,Ie,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,qe,Me.width,Me.height,ve.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,Me.width,Me.height,ve.depth,Ie,Xe,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,qe,Me.width,Me.height,ve.depth,0,Ie,Xe,Me.data)}else{Q&&Ue&&t.texStorage2D(i.TEXTURE_2D,Ne,qe,et[0].width,et[0].height);for(let Pe=0,ye=et.length;Pe<ye;Pe++)Me=et[Pe],S.format!==Cn?Ie!==null?Q?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,Me.width,Me.height,Ie,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,qe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Me.width,Me.height,Ie,Xe,Me.data):t.texImage2D(i.TEXTURE_2D,Pe,qe,Me.width,Me.height,0,Ie,Xe,Me.data)}else if(S.isDataArrayTexture)if(Q){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,qe,ve.width,ve.height,ve.depth),ze)if(S.layerUpdates.size>0){let Pe=Zu(ve.width,ve.height,S.format,S.type);for(let ye of S.layerUpdates){let Ze=ve.data.subarray(ye*Pe/ve.data.BYTES_PER_ELEMENT,(ye+1)*Pe/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ye,ve.width,ve.height,1,Ie,Xe,Ze)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Xe,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,ve.width,ve.height,ve.depth,0,Ie,Xe,ve.data);else if(S.isData3DTexture)Q?(Ue&&t.texStorage3D(i.TEXTURE_3D,Ne,qe,ve.width,ve.height,ve.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ie,Xe,ve.data)):t.texImage3D(i.TEXTURE_3D,0,qe,ve.width,ve.height,ve.depth,0,Ie,Xe,ve.data);else if(S.isFramebufferTexture){if(Ue)if(Q)t.texStorage2D(i.TEXTURE_2D,Ne,qe,ve.width,ve.height);else{let Pe=ve.width,ye=ve.height;for(let Ze=0;Ze<Ne;Ze++)t.texImage2D(i.TEXTURE_2D,Ze,qe,Pe,ye,0,Ie,Xe,null),Pe>>=1,ye>>=1}}else if(et.length>0){if(Q&&Ue){let Pe=ue(et[0]);t.texStorage2D(i.TEXTURE_2D,Ne,qe,Pe.width,Pe.height)}for(let Pe=0,ye=et.length;Pe<ye;Pe++)Me=et[Pe],Q?ze&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Ie,Xe,Me):t.texImage2D(i.TEXTURE_2D,Pe,qe,Ie,Xe,Me);S.generateMipmaps=!1}else if(Q){if(Ue){let Pe=ue(ve);t.texStorage2D(i.TEXTURE_2D,Ne,qe,Pe.width,Pe.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie,Xe,ve)}else t.texImage2D(i.TEXTURE_2D,0,qe,Ie,Xe,ve);g(S)&&p(X),Ce.__version=ne.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function he(k,S,H){if(S.image.length!==6)return;let X=re(k,S),j=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+H);let ne=n.get(j);if(j.version!==ne.__version||X===!0){t.activeTexture(i.TEXTURE0+H);let Ce=bt.getPrimaries(bt.workingColorSpace),Re=S.colorSpace===Ki?null:bt.getPrimaries(S.colorSpace),Fe=S.colorSpace===Ki||Ce===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,ve=S.image[0]&&S.image[0].isDataTexture,Ie=[];for(let ye=0;ye<6;ye++)!Ae&&!ve?Ie[ye]=_(S.image[ye],!0,s.maxCubemapSize):Ie[ye]=ve?S.image[ye].image:S.image[ye],Ie[ye]=Ee(S,Ie[ye]);let Xe=Ie[0],qe=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),et=M(S.internalFormat,qe,Me,S.colorSpace),Q=S.isVideoTexture!==!0,Ue=ne.__version===void 0||X===!0,ze=j.dataReady,Ne=L(S,Xe);W(i.TEXTURE_CUBE_MAP,S);let Pe;if(Ae){Q&&Ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,et,Xe.width,Xe.height);for(let ye=0;ye<6;ye++){Pe=Ie[ye].mipmaps;for(let Ze=0;Ze<Pe.length;Ze++){let rt=Pe[Ze];S.format!==Cn?qe!==null?Q?ze&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,rt.width,rt.height,qe,rt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,et,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,rt.width,rt.height,qe,Me,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,et,rt.width,rt.height,0,qe,Me,rt.data)}}}else{if(Pe=S.mipmaps,Q&&Ue){Pe.length>0&&Ne++;let ye=ue(Ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,et,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(ve){Q?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ie[ye].width,Ie[ye].height,qe,Me,Ie[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,et,Ie[ye].width,Ie[ye].height,0,qe,Me,Ie[ye].data);for(let Ze=0;Ze<Pe.length;Ze++){let It=Pe[Ze].image[ye].image;Q?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,It.width,It.height,qe,Me,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,et,It.width,It.height,0,qe,Me,It.data)}}else{Q?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,qe,Me,Ie[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,et,qe,Me,Ie[ye]);for(let Ze=0;Ze<Pe.length;Ze++){let rt=Pe[Ze];Q?ze&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,qe,Me,rt.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,et,qe,Me,rt.image[ye])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),ne.__version=j.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function Se(k,S,H,X,j,ne){let Ce=r.convert(H.format,H.colorSpace),Re=r.convert(H.type),Fe=M(H.internalFormat,Ce,Re,H.colorSpace),Ae=n.get(S),ve=n.get(H);if(ve.__renderTarget=S,!Ae.__hasExternalTextures){let Ie=Math.max(1,S.width>>ne),Xe=Math.max(1,S.height>>ne);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ne,Fe,Ie,Xe,S.depth,0,Ce,Re,null):t.texImage2D(j,ne,Fe,Ie,Xe,0,Ce,Re,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,j,ve.__webglTexture,0,ke(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,j,ve.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(k,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,k),S.depthBuffer){let X=S.depthTexture,j=X&&X.isDepthTexture?X.type:null,ne=v(S.stencilBuffer,j),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=ke(S);Le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,ne,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,k)}else{let X=S.textures;for(let j=0;j<X.length;j++){let ne=X[j],Ce=r.convert(ne.format,ne.colorSpace),Re=r.convert(ne.type),Fe=M(ne.internalFormat,Ce,Re,ne.colorSpace),Ae=ke(S);H&&Le(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Fe,S.width,S.height):Le(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Fe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Fe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(k,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(S.depthTexture);X.__renderTarget=S,(!X.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),D(S.depthTexture,0);let j=X.__webglTexture,ne=ke(S);if(S.depthTexture.format===Ir)Le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(S.depthTexture.format===Wr)Le(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function nt(k){let S=n.get(k),H=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){let X=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),X){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=X}if(k.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let X=k.texture.mipmaps;X&&X.length>0?Te(S.__webglFramebuffer[0],k):Te(S.__webglFramebuffer,k)}else if(H){S.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[X]),S.__webglDepthbuffer[X]===void 0)S.__webglDepthbuffer[X]=i.createRenderbuffer(),Oe(S.__webglDepthbuffer[X],k,!1);else{let j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ne)}}else{let X=k.texture.mipmaps;if(X&&X.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Oe(S.__webglDepthbuffer,k,!1);else{let j=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(k,S,H){let X=n.get(k);S!==void 0&&Se(X.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&nt(k)}function Z(k){let S=k.texture,H=n.get(k),X=n.get(S);k.addEventListener("dispose",T);let j=k.textures,ne=k.isWebGLCubeRenderTarget===!0,Ce=j.length>1;if(Ce||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=S.version,o.memory.textures++),ne){H.__webglFramebuffer=[];for(let Re=0;Re<6;Re++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[Re]=[];for(let Fe=0;Fe<S.mipmaps.length;Fe++)H.__webglFramebuffer[Re][Fe]=i.createFramebuffer()}else H.__webglFramebuffer[Re]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let Re=0;Re<S.mipmaps.length;Re++)H.__webglFramebuffer[Re]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let Re=0,Fe=j.length;Re<Fe;Re++){let Ae=n.get(j[Re]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Le(k)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Re=0;Re<j.length;Re++){let Fe=j[Re];H.__webglColorRenderbuffer[Re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Re]);let Ae=r.convert(Fe.format,Fe.colorSpace),ve=r.convert(Fe.type),Ie=M(Fe.internalFormat,Ae,ve,Fe.colorSpace,k.isXRRenderTarget===!0),Xe=ke(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ie,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,H.__webglColorRenderbuffer[Re])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(H.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),W(i.TEXTURE_CUBE_MAP,S);for(let Re=0;Re<6;Re++)if(S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)Se(H.__webglFramebuffer[Re][Fe],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,Fe);else Se(H.__webglFramebuffer[Re],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0);g(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Re=0,Fe=j.length;Re<Fe;Re++){let Ae=j[Re],ve=n.get(Ae),Ie=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Ie=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ie,ve.__webglTexture),W(Ie,Ae),Se(H.__webglFramebuffer,k,Ae,i.COLOR_ATTACHMENT0+Re,Ie,0),g(Ae)&&p(Ie)}t.unbindTexture()}else{let Re=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Re=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Re,X.__webglTexture),W(Re,S),S.mipmaps&&S.mipmaps.length>0)for(let Fe=0;Fe<S.mipmaps.length;Fe++)Se(H.__webglFramebuffer[Fe],k,S,i.COLOR_ATTACHMENT0,Re,Fe);else Se(H.__webglFramebuffer,k,S,i.COLOR_ATTACHMENT0,Re,0);g(S)&&p(Re),t.unbindTexture()}k.depthBuffer&&nt(k)}function we(k){let S=k.textures;for(let H=0,X=S.length;H<X;H++){let j=S[H];if(g(j)){let ne=C(k),Ce=n.get(j).__webglTexture;t.bindTexture(ne,Ce),p(ne),t.unbindTexture()}}}let me=[],_e=[];function ge(k){if(k.samples>0){if(Le(k)===!1){let S=k.textures,H=k.width,X=k.height,j=i.COLOR_BUFFER_BIT,ne=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(k),Re=S.length>1;if(Re)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Fe=k.texture.mipmaps;Fe&&Fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),Re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ve=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,H,X,0,0,H,X,j,i.NEAREST),l===!0&&(me.length=0,_e.length=0,me.push(i.COLOR_ATTACHMENT0+Ae),k.depthBuffer&&k.resolveDepthBuffer===!1&&(me.push(ne),_e.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,_e)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Re)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ve=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let S=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ke(k){return Math.min(s.maxSamples,k.samples)}function Le(k){let S=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function se(k){let S=o.render.frame;u.get(k)!==S&&(u.set(k,S),k.update())}function Ee(k,S){let H=k.colorSpace,X=k.format,j=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||H!==jt&&H!==Ki&&(bt.getTransfer(H)===Ut?(X!==Cn||j!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function ue(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=B,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=w,this.setTextureCube=b,this.rebindTextures=xt,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Le}function ey(i,e){function t(n,s=Ki){let r,o=bt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lu)return i.BYTE;if(n===Du)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===_s)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===mi)return i.HALF_FLOAT;if(n===Fu)return i.ALPHA;if(n===Ou)return i.RGB;if(n===Cn)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Bu)return i.RG;if(n===Ol)return i.RG_INTEGER;if(n===Bl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===zl||n===Vl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hl||n===Wl||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hl||n===Wl)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Kl||n===Jl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===uc||n===hc||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wn({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new ft(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends zi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new ah,p={},C=t.getContextAttributes(),M=null,v=null,L=[],E=[],T=new Be,I=null,x=new nn;x.viewport=new At;let y=new nn;y.viewport=new At;let A=[x,y],B=new yl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let he=L[ie];return he===void 0&&(he=new Ur,L[ie]=he),he.getTargetRaySpace()},this.getControllerGrip=function(ie){let he=L[ie];return he===void 0&&(he=new Ur,L[ie]=he),he.getGripSpace()},this.getHand=function(ie){let he=L[ie];return he===void 0&&(he=new Ur,L[ie]=he),he.getHandSpace()};function D(ie){let he=E.indexOf(ie.inputSource);if(he===-1)return;let Se=L[he];Se!==void 0&&(Se.update(ie.inputSource,ie.frame,c||o),Se.dispatchEvent({type:ie.type,data:ie.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",w);for(let ie=0;ie<L.length;ie++){let he=E[ie];he!==null&&(E[ie]=null,L[ie].disconnect(he))}P=null,U=null,g.reset();for(let ie in p)delete p[ie];e.setRenderTarget(M),f=null,d=null,h=null,s=null,v=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){r=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){a=ie,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ie){c=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ie){if(s=ie,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",w),C.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,Oe=null,Te=null;C.depth&&(Te=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=C.stencil?Wr:Ir,Oe=C.stencil?Hr:_s);let nt={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Si(d.textureWidth,d.textureHeight,{format:Cn,type:pi,depthTexture:new Uo(d.textureWidth,d.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Se={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Si(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function w(ie){for(let he=0;he<ie.removed.length;he++){let Se=ie.removed[he],Oe=E.indexOf(Se);Oe>=0&&(E[Oe]=null,L[Oe].disconnect(Se))}for(let he=0;he<ie.added.length;he++){let Se=ie.added[he],Oe=E.indexOf(Se);if(Oe===-1){for(let nt=0;nt<L.length;nt++)if(nt>=E.length){E.push(Se),Oe=nt;break}else if(E[nt]===null){E[nt]=Se,Oe=nt;break}if(Oe===-1)break}let Te=L[Oe];Te&&Te.connect(Se)}}let b=new q,z=new q;function V(ie,he,Se){b.setFromMatrixPosition(he.matrixWorld),z.setFromMatrixPosition(Se.matrixWorld);let Oe=b.distanceTo(z),Te=he.projectionMatrix.elements,nt=Se.projectionMatrix.elements,xt=Te[14]/(Te[10]-1),Z=Te[14]/(Te[10]+1),we=(Te[9]+1)/Te[5],me=(Te[9]-1)/Te[5],_e=(Te[8]-1)/Te[0],ge=(nt[8]+1)/nt[0],ke=xt*_e,Le=xt*ge,se=Oe/(-_e+ge),Ee=se*-_e;if(he.matrixWorld.decompose(ie.position,ie.quaternion,ie.scale),ie.translateX(Ee),ie.translateZ(se),ie.matrixWorld.compose(ie.position,ie.quaternion,ie.scale),ie.matrixWorldInverse.copy(ie.matrixWorld).invert(),Te[10]===-1)ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{let ue=xt+se,k=Z+se,S=ke-Ee,H=Le+(Oe-Ee),X=we*Z/k*ue,j=me*Z/k*ue;ie.projectionMatrix.makePerspective(S,H,X,j,ue,k),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert()}}function F(ie,he){he===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(he.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(s===null)return;let he=ie.near,Se=ie.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),B.near=y.near=x.near=he,B.far=y.far=x.far=Se,(P!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),P=B.near,U=B.far),B.layers.mask=ie.layers.mask|6,x.layers.mask=B.layers.mask&3,y.layers.mask=B.layers.mask&5;let Oe=ie.parent,Te=B.cameras;F(B,Oe);for(let nt=0;nt<Te.length;nt++)F(Te[nt],Oe);Te.length===2?V(B,x,y):B.projectionMatrix.copy(x.projectionMatrix),W(ie,B,Oe)};function W(ie,he,Se){Se===null?ie.matrix.copy(he.matrixWorld):(ie.matrix.copy(Se.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(he.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(he.projectionMatrix),ie.projectionMatrixInverse.copy(he.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=Bs*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ie){l=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(ie){return p[ie]};let re=null;function oe(ie,he){if(u=he.getViewerPose(c||o),m=he,u!==null){let Se=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let Oe=!1;Se.length!==B.cameras.length&&(B.cameras.length=0,Oe=!0);for(let Z=0;Z<Se.length;Z++){let we=Se[Z],me=null;if(f!==null)me=f.getViewport(we);else{let ge=h.getViewSubImage(d,we);me=ge.viewport,Z===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let _e=A[Z];_e===void 0&&(_e=new nn,_e.layers.enable(Z),_e.viewport=new At,A[Z]=_e),_e.matrix.fromArray(we.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(we.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(me.x,me.y,me.width,me.height),Z===0&&(B.matrix.copy(_e.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Oe===!0&&B.cameras.push(_e)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Z=h.getDepthInformation(Se[0]);Z&&Z.isValid&&Z.texture&&g.init(Z,s.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Z=0;Z<Se.length;Z++){let we=Se[Z].camera;if(we){let me=p[we];me||(me=new No,p[we]=me);let _e=h.getCameraImage(we);me.sourceTexture=_e}}}}for(let Se=0;Se<L.length;Se++){let Oe=E[Se],Te=L[Se];Oe!==null&&Te!==void 0&&Te.update(Oe,he,c||o)}re&&re(ie,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let xe=new ap;xe.setAnimationLoop(oe),this.setAnimationLoop=function(ie){re=ie},this.dispose=function(){}}},tr=new Hn,iy=new lt;function sy(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Wu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,C,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=e.get(p),M=C.envMap,v=C.envMapRotation;M&&(g.envMap.value=M,tr.copy(v),tr.x*=-1,tr.y*=-1,tr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(tr.y*=-1,tr.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(tr)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,C,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let C=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ry(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,M){let v=M.program;n.uniformBlockBinding(C,v)}function c(C,M){let v=s[C.id];v===void 0&&(m(C),v=u(C),s[C.id]=v,C.addEventListener("dispose",g));let L=M.program;n.updateUBOMapping(C,L);let E=e.render.frame;r[C.id]!==E&&(d(C),r[C.id]=E)}function u(C){let M=h();C.__bindingPointIndex=M;let v=i.createBuffer(),L=C.__size,E=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let M=s[C.id],v=C.uniforms,L=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,T=v.length;E<T;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let x=0,y=I.length;x<y;x++){let A=I[x];if(f(A,E,x,L)===!0){let B=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],U=0;for(let D=0;D<P.length;D++){let N=P[D],w=_(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,B+U,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,U),U+=w.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,M,v,L){let E=C.value,T=M+"_"+v;if(L[T]===void 0)return typeof E=="number"||typeof E=="boolean"?L[T]=E:L[T]=E.clone(),!0;{let I=L[T];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return L[T]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(C){let M=C.uniforms,v=0,L=16;for(let T=0,I=M.length;T<I;T++){let x=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,A=x.length;y<A;y++){let B=x[y],P=Array.isArray(B.value)?B.value:[B.value];for(let U=0,D=P.length;U<D;U++){let N=P[U],w=_(N),b=v%L,z=b%w.boundary,V=b+z;v+=z,V!==0&&L-V<w.storage&&(v+=L-V),B.__data=new Float32Array(w.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=w.storage}}}let E=v%L;return E>0&&(v+=L-E),C.__size=v,C.__cache={},this}function _(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function g(C){let M=C.target;M.removeEventListener("dispose",g);let v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var gc=class{constructor(e={}){let{canvas:t=Rd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,C=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,L=!1;this._outputColorSpace=Tt;let E=0,T=0,I=null,x=-1,y=null,A=new At,B=new At,P=null,U=new Ge(0),D=0,N=t.width,w=t.height,b=1,z=null,V=null,F=new At(0,0,N,w),W=new At(0,0,N,w),re=!1,oe=new ps,xe=!1,ie=!1,he=new lt,Se=new q,Oe=new At,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function xt(){return I===null?b:1}let Z=n;function we(O,$){return t.getContext(O,$)}try{let O={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),Z===null){let $="webgl2";if(Z=we($,O),Z===null)throw we($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let me,_e,ge,ke,Le,se,Ee,ue,k,S,H,X,j,ne,Ce,Re,Fe,Ae,ve,Ie,Xe,qe,Me,et;function Q(){me=new S_(Z),me.init(),qe=new ey(Z,me),_e=new g_(Z,me,e,qe),ge=new j1(Z,me),_e.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),ke=new E_(Z),Le=new k1,se=new Q1(Z,me,ge,Le,_e,qe,ke),Ee=new __(v),ue=new b_(v),k=new L0(Z),Me=new p_(Z,k),S=new T_(Z,k,ke,Me),H=new R_(Z,S,k,ke),ve=new A_(Z,_e,se),Re=new x_(Le),X=new B1(v,Ee,ue,me,_e,Me,Re),j=new sy(v,Le),ne=new V1,Ce=new Y1(me),Ae=new d_(v,Ee,ue,ge,H,f,l),Fe=new J1(v,H,_e),et=new ry(Z,ke,_e,ge),Ie=new m_(Z,me,ke),Xe=new w_(Z,me,ke),ke.programs=X.programs,v.capabilities=_e,v.extensions=me,v.properties=Le,v.renderLists=ne,v.shadowMap=Fe,v.state=ge,v.info=ke}Q();let Ue=new lh(v,Z);this.xr=Ue,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let O=me.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=me.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return b},this.setPixelRatio=function(O){O!==void 0&&(b=O,this.setSize(N,w,!1))},this.getSize=function(O){return O.set(N,w)},this.setSize=function(O,$,fe=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=O,w=$,t.width=Math.floor(O*b),t.height=Math.floor($*b),fe===!0&&(t.style.width=O+"px",t.style.height=$+"px"),this.setViewport(0,0,O,$)},this.getDrawingBufferSize=function(O){return O.set(N*b,w*b).floor()},this.setDrawingBufferSize=function(O,$,fe){N=O,w=$,b=fe,t.width=Math.floor(O*fe),t.height=Math.floor($*fe),this.setViewport(0,0,O,$)},this.getCurrentViewport=function(O){return O.copy(A)},this.getViewport=function(O){return O.copy(F)},this.setViewport=function(O,$,fe,de){O.isVector4?F.set(O.x,O.y,O.z,O.w):F.set(O,$,fe,de),ge.viewport(A.copy(F).multiplyScalar(b).round())},this.getScissor=function(O){return O.copy(W)},this.setScissor=function(O,$,fe,de){O.isVector4?W.set(O.x,O.y,O.z,O.w):W.set(O,$,fe,de),ge.scissor(B.copy(W).multiplyScalar(b).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(O){ge.setScissorTest(re=O)},this.setOpaqueSort=function(O){z=O},this.setTransparentSort=function(O){V=O},this.getClearColor=function(O){return O.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(O=!0,$=!0,fe=!0){let de=0;if(O){let ee=!1;if(I!==null){let De=I.texture.format;ee=De===Bl||De===Ol||De===Fl}if(ee){let De=I.texture.type,He=De===pi||De===_s||De===Gr||De===Hr||De===Dl||De===Ul,Je=Ae.getClearColor(),Ye=Ae.getClearAlpha(),it=Je.r,st=Je.g,$e=Je.b;He?(m[0]=it,m[1]=st,m[2]=$e,m[3]=Ye,Z.clearBufferuiv(Z.COLOR,0,m)):(_[0]=it,_[1]=st,_[2]=$e,_[3]=Ye,Z.clearBufferiv(Z.COLOR,0,_))}else de|=Z.COLOR_BUFFER_BIT}$&&(de|=Z.DEPTH_BUFFER_BIT),fe&&(de|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ae.dispose(),ne.dispose(),Ce.dispose(),Le.dispose(),Ee.dispose(),ue.dispose(),H.dispose(),Me.dispose(),et.dispose(),X.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",dn),Ue.removeEventListener("sessionend",In),zt.stop()};function ze(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let O=ke.autoReset,$=Fe.enabled,fe=Fe.autoUpdate,de=Fe.needsUpdate,ee=Fe.type;Q(),ke.autoReset=O,Fe.enabled=$,Fe.autoUpdate=fe,Fe.needsUpdate=de,Fe.type=ee}function Pe(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ye(O){let $=O.target;$.removeEventListener("dispose",ye),Ze($)}function Ze(O){rt(O),Le.remove(O)}function rt(O){let $=Le.get(O).programs;$!==void 0&&($.forEach(function(fe){X.releaseProgram(fe)}),O.isShaderMaterial&&X.releaseShaderCache(O))}this.renderBufferDirect=function(O,$,fe,de,ee,De){$===null&&($=Te);let He=ee.isMesh&&ee.matrixWorld.determinant()<0,Je=ji(O,$,fe,de,ee);ge.setMaterial(de,He);let Ye=fe.index,it=1;if(de.wireframe===!0){if(Ye=S.getWireframeAttribute(fe),Ye===void 0)return;it=2}let st=fe.drawRange,$e=fe.attributes.position,ut=st.start*it,Rt=(st.start+st.count)*it;De!==null&&(ut=Math.max(ut,De.start*it),Rt=Math.min(Rt,(De.start+De.count)*it)),Ye!==null?(ut=Math.max(ut,0),Rt=Math.min(Rt,Ye.count)):$e!=null&&(ut=Math.max(ut,0),Rt=Math.min(Rt,$e.count));let Nt=Rt-ut;if(Nt<0||Nt===1/0)return;Me.setup(ee,de,Je,fe,Ye);let Ct,Et=Ie;if(Ye!==null&&(Ct=k.get(Ye),Et=Xe,Et.setIndex(Ct)),ee.isMesh)de.wireframe===!0?(ge.setLineWidth(de.wireframeLinewidth*xt()),Et.setMode(Z.LINES)):Et.setMode(Z.TRIANGLES);else if(ee.isLine){let tt=de.linewidth;tt===void 0&&(tt=1),ge.setLineWidth(tt*xt()),ee.isLineSegments?Et.setMode(Z.LINES):ee.isLineLoop?Et.setMode(Z.LINE_LOOP):Et.setMode(Z.LINE_STRIP)}else ee.isPoints?Et.setMode(Z.POINTS):ee.isSprite&&Et.setMode(Z.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))Et.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let tt=ee._multiDrawStarts,Ke=ee._multiDrawCounts,_t=ee._multiDrawCount,an=Ye?k.get(Ye).bytesPerElement:1,ei=Le.get(de).currentProgram.getUniforms();for(let sn=0;sn<_t;sn++)ei.setValue(Z,"_gl_DrawID",sn),Et.render(tt[sn]/an,Ke[sn])}else if(ee.isInstancedMesh)Et.renderInstances(ut,Nt,ee.count);else if(fe.isInstancedBufferGeometry){let tt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Ke=Math.min(fe.instanceCount,tt);Et.renderInstances(ut,Nt,Ke)}else Et.render(ut,Nt)};function It(O,$,fe){O.transparent===!0&&O.side===wt&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,$i(O,$,fe),O.side=ai,O.needsUpdate=!0,$i(O,$,fe),O.side=wt):$i(O,$,fe)}this.compile=function(O,$,fe=null){fe===null&&(fe=O),p=Ce.get(fe),p.init($),M.push(p),fe.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),O!==fe&&O.traverseVisible(function(ee){ee.isLight&&ee.layers.test($.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let de=new Set;return O.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let De=ee.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let Je=De[He];It(Je,fe,ee),de.add(Je)}else It(De,fe,ee),de.add(De)}),p=M.pop(),de},this.compileAsync=function(O,$,fe=null){let de=this.compile(O,$,fe);return new Promise(ee=>{function De(){if(de.forEach(function(He){Le.get(He).currentProgram.isReady()&&de.delete(He)}),de.size===0){ee(O);return}setTimeout(De,10)}me.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let ct=null;function Zt(O){ct&&ct(O)}function dn(){zt.stop()}function In(){zt.start()}let zt=new ap;zt.setAnimationLoop(Zt),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(O){ct=O,Ue.setAnimationLoop(O),O===null?zt.stop():zt.start()},Ue.addEventListener("sessionstart",dn),Ue.addEventListener("sessionend",In),this.render=function(O,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera($),$=Ue.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,$,I),p=Ce.get(O,M.length),p.init($),M.push(p),he.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),oe.setFromProjectionMatrix(he,oi,$.reversedDepth),ie=this.localClippingEnabled,xe=Re.init(this.clippingPlanes,ie),g=ne.get(O,C.length),g.init(),C.push(g),Ue.enabled===!0&&Ue.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&Fn(De,$,-1/0,v.sortObjects)}Fn(O,$,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(z,V),nt=Ue.enabled===!1||Ue.isPresenting===!1||Ue.hasDepthSensing()===!1,nt&&Ae.addToRenderList(g,O),this.info.render.frame++,xe===!0&&Re.beginShadows();let fe=p.state.shadowsArray;Fe.render(fe,O,$),xe===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let de=g.opaque,ee=g.transmissive;if(p.setupLights(),$.isArrayCamera){let De=$.cameras;if(ee.length>0)for(let He=0,Je=De.length;He<Je;He++){let Ye=De[He];Ts(de,ee,O,Ye)}nt&&Ae.render(O);for(let He=0,Je=De.length;He<Je;He++){let Ye=De[He];lr(g,O,Ye,Ye.viewport)}}else ee.length>0&&Ts(de,ee,O,$),nt&&Ae.render(O),lr(g,O,$);I!==null&&T===0&&(se.updateMultisampleRenderTarget(I),se.updateRenderTargetMipmap(I)),O.isScene===!0&&O.onAfterRender(v,O,$),Me.resetDefaultState(),x=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],xe===!0&&Re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Fn(O,$,fe,de){if(O.visible===!1)return;if(O.layers.test($.layers)){if(O.isGroup)fe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update($);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||oe.intersectsSprite(O)){de&&Oe.setFromMatrixPosition(O.matrixWorld).applyMatrix4(he);let He=H.update(O),Je=O.material;Je.visible&&g.push(O,He,Je,fe,Oe.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||oe.intersectsObject(O))){let He=H.update(O),Je=O.material;if(de&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Oe.copy(O.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),Oe.copy(He.boundingSphere.center)),Oe.applyMatrix4(O.matrixWorld).applyMatrix4(he)),Array.isArray(Je)){let Ye=He.groups;for(let it=0,st=Ye.length;it<st;it++){let $e=Ye[it],ut=Je[$e.materialIndex];ut&&ut.visible&&g.push(O,He,ut,fe,Oe.z,$e)}}else Je.visible&&g.push(O,He,Je,fe,Oe.z,null)}}let De=O.children;for(let He=0,Je=De.length;He<Je;He++)Fn(De[He],$,fe,de)}function lr(O,$,fe,de){let ee=O.opaque,De=O.transmissive,He=O.transparent;p.setupLightsView(fe),xe===!0&&Re.setGlobalState(v.clippingPlanes,fe),de&&ge.viewport(A.copy(de)),ee.length>0&&ws(ee,$,fe),De.length>0&&ws(De,$,fe),He.length>0&&ws(He,$,fe),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Ts(O,$,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[de.id]===void 0&&(p.state.transmissionRenderTarget[de.id]=new Si(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?mi:pi,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:bt.workingColorSpace}));let De=p.state.transmissionRenderTarget[de.id],He=de.viewport||A;De.setSize(He.z*v.transmissionResolutionScale,He.w*v.transmissionResolutionScale);let Je=v.getRenderTarget(),Ye=v.getActiveCubeFace(),it=v.getActiveMipmapLevel();v.setRenderTarget(De),v.getClearColor(U),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),nt&&Ae.render(fe);let st=v.toneMapping;v.toneMapping=Zi;let $e=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),p.setupLightsView(de),xe===!0&&Re.setGlobalState(v.clippingPlanes,de),ws(O,fe,de),se.updateMultisampleRenderTarget(De),se.updateRenderTargetMipmap(De),me.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Rt=0,Nt=$.length;Rt<Nt;Rt++){let Ct=$[Rt],Et=Ct.object,tt=Ct.geometry,Ke=Ct.material,_t=Ct.group;if(Ke.side===wt&&Et.layers.test(de.layers)){let an=Ke.side;Ke.side=gn,Ke.needsUpdate=!0,to(Et,fe,de,tt,Ke,_t),Ke.side=an,Ke.needsUpdate=!0,ut=!0}}ut===!0&&(se.updateMultisampleRenderTarget(De),se.updateRenderTargetMipmap(De))}v.setRenderTarget(Je,Ye,it),v.setClearColor(U,D),$e!==void 0&&(de.viewport=$e),v.toneMapping=st}function ws(O,$,fe){let de=$.isScene===!0?$.overrideMaterial:null;for(let ee=0,De=O.length;ee<De;ee++){let He=O[ee],Je=He.object,Ye=He.geometry,it=He.group,st=He.material;st.allowOverride===!0&&de!==null&&(st=de),Je.layers.test(fe.layers)&&to(Je,$,fe,Ye,st,it)}}function to(O,$,fe,de,ee,De){O.onBeforeRender(v,$,fe,de,ee,De),O.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ee.onBeforeRender(v,$,fe,de,O,De),ee.transparent===!0&&ee.side===wt&&ee.forceSinglePass===!1?(ee.side=gn,ee.needsUpdate=!0,v.renderBufferDirect(fe,$,de,ee,O,De),ee.side=ai,ee.needsUpdate=!0,v.renderBufferDirect(fe,$,de,ee,O,De),ee.side=wt):v.renderBufferDirect(fe,$,de,ee,O,De),O.onAfterRender(v,$,fe,de,ee,De)}function $i(O,$,fe){$.isScene!==!0&&($=Te);let de=Le.get(O),ee=p.state.lights,De=p.state.shadowsArray,He=ee.state.version,Je=X.getParameters(O,ee.state,De,$,fe),Ye=X.getProgramCacheKey(Je),it=de.programs;de.environment=O.isMeshStandardMaterial?$.environment:null,de.fog=$.fog,de.envMap=(O.isMeshStandardMaterial?ue:Ee).get(O.envMap||de.environment),de.envMapRotation=de.environment!==null&&O.envMap===null?$.environmentRotation:O.envMapRotation,it===void 0&&(O.addEventListener("dispose",ye),it=new Map,de.programs=it);let st=it.get(Ye);if(st!==void 0){if(de.currentProgram===st&&de.lightsStateVersion===He)return _a(O,Je),st}else Je.uniforms=X.getUniforms(O),O.onBeforeCompile(Je,v),st=X.acquireProgram(Je,Ye),it.set(Ye,st),de.uniforms=Je.uniforms;let $e=de.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&($e.clippingPlanes=Re.uniform),_a(O,Je),de.needsLights=ur(O),de.lightsStateVersion=He,de.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.lightProbe.value=ee.state.probe,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.directionalShadowMap.value=ee.state.directionalShadowMap,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotShadowMap.value=ee.state.spotShadowMap,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMap.value=ee.state.pointShadowMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),de.currentProgram=st,de.uniformsList=null,st}function cr(O){if(O.uniformsList===null){let $=O.currentProgram.getUniforms();O.uniformsList=Kr.seqWithValue($.seq,O.uniforms)}return O.uniformsList}function _a(O,$){let fe=Le.get(O);fe.outputColorSpace=$.outputColorSpace,fe.batching=$.batching,fe.batchingColor=$.batchingColor,fe.instancing=$.instancing,fe.instancingColor=$.instancingColor,fe.instancingMorph=$.instancingMorph,fe.skinning=$.skinning,fe.morphTargets=$.morphTargets,fe.morphNormals=$.morphNormals,fe.morphColors=$.morphColors,fe.morphTargetsCount=$.morphTargetsCount,fe.numClippingPlanes=$.numClippingPlanes,fe.numIntersection=$.numClipIntersection,fe.vertexAlphas=$.vertexAlphas,fe.vertexTangents=$.vertexTangents,fe.toneMapping=$.toneMapping}function ji(O,$,fe,de,ee){$.isScene!==!0&&($=Te),se.resetTextureUnits();let De=$.fog,He=de.isMeshStandardMaterial?$.environment:null,Je=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:jt,Ye=(de.isMeshStandardMaterial?ue:Ee).get(de.envMap||He),it=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,st=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),$e=!!fe.morphAttributes.position,ut=!!fe.morphAttributes.normal,Rt=!!fe.morphAttributes.color,Nt=Zi;de.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Nt=v.toneMapping);let Ct=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Et=Ct!==void 0?Ct.length:0,tt=Le.get(de),Ke=p.state.lights;if(xe===!0&&(ie===!0||O!==y)){let cn=O===y&&de.id===x;Re.setState(de,O,cn)}let _t=!1;de.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Ke.state.version||tt.outputColorSpace!==Je||ee.isBatchedMesh&&tt.batching===!1||!ee.isBatchedMesh&&tt.batching===!0||ee.isBatchedMesh&&tt.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&tt.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&tt.instancing===!1||!ee.isInstancedMesh&&tt.instancing===!0||ee.isSkinnedMesh&&tt.skinning===!1||!ee.isSkinnedMesh&&tt.skinning===!0||ee.isInstancedMesh&&tt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&tt.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&tt.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&tt.instancingMorph===!1&&ee.morphTexture!==null||tt.envMap!==Ye||de.fog===!0&&tt.fog!==De||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Re.numPlanes||tt.numIntersection!==Re.numIntersection)||tt.vertexAlphas!==it||tt.vertexTangents!==st||tt.morphTargets!==$e||tt.morphNormals!==ut||tt.morphColors!==Rt||tt.toneMapping!==Nt||tt.morphTargetsCount!==Et)&&(_t=!0):(_t=!0,tt.__version=de.version);let an=tt.currentProgram;_t===!0&&(an=$i(de,$,ee));let ei=!1,sn=!1,xi=!1,dt=an.getUniforms(),xn=tt.uniforms;if(ge.useProgram(an.program)&&(ei=!0,sn=!0,xi=!0),de.id!==x&&(x=de.id,sn=!0),ei||y!==O){ge.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),dt.setValue(Z,"projectionMatrix",O.projectionMatrix),dt.setValue(Z,"viewMatrix",O.matrixWorldInverse);let qt=dt.map.cameraPosition;qt!==void 0&&qt.setValue(Z,Se.setFromMatrixPosition(O.matrixWorld)),_e.logarithmicDepthBuffer&&dt.setValue(Z,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&dt.setValue(Z,"isOrthographic",O.isOrthographicCamera===!0),y!==O&&(y=O,sn=!0,xi=!0)}if(ee.isSkinnedMesh){dt.setOptional(Z,ee,"bindMatrix"),dt.setOptional(Z,ee,"bindMatrixInverse");let cn=ee.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),dt.setValue(Z,"boneTexture",cn.boneTexture,se))}ee.isBatchedMesh&&(dt.setOptional(Z,ee,"batchingTexture"),dt.setValue(Z,"batchingTexture",ee._matricesTexture,se),dt.setOptional(Z,ee,"batchingIdTexture"),dt.setValue(Z,"batchingIdTexture",ee._indirectTexture,se),dt.setOptional(Z,ee,"batchingColorTexture"),ee._colorsTexture!==null&&dt.setValue(Z,"batchingColorTexture",ee._colorsTexture,se));let ln=fe.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&ve.update(ee,fe,an),(sn||tt.receiveShadow!==ee.receiveShadow)&&(tt.receiveShadow=ee.receiveShadow,dt.setValue(Z,"receiveShadow",ee.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(xn.envMap.value=Ye,xn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&$.environment!==null&&(xn.envMapIntensity.value=$.environmentIntensity),sn&&(dt.setValue(Z,"toneMappingExposure",v.toneMappingExposure),tt.needsLights&&no(xn,xi),De&&de.fog===!0&&j.refreshFogUniforms(xn,De),j.refreshMaterialUniforms(xn,de,b,w,p.state.transmissionRenderTarget[O.id]),Kr.upload(Z,cr(tt),xn,se)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Kr.upload(Z,cr(tt),xn,se),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&dt.setValue(Z,"center",ee.center),dt.setValue(Z,"modelViewMatrix",ee.modelViewMatrix),dt.setValue(Z,"normalMatrix",ee.normalMatrix),dt.setValue(Z,"modelMatrix",ee.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){let cn=de.uniformsGroups;for(let qt=0,Qi=cn.length;qt<Qi;qt++){let ti=cn[qt];et.update(ti,an),et.bind(ti,an)}}return an}function no(O,$){O.ambientLightColor.needsUpdate=$,O.lightProbe.needsUpdate=$,O.directionalLights.needsUpdate=$,O.directionalLightShadows.needsUpdate=$,O.pointLights.needsUpdate=$,O.pointLightShadows.needsUpdate=$,O.spotLights.needsUpdate=$,O.spotLightShadows.needsUpdate=$,O.rectAreaLights.needsUpdate=$,O.hemisphereLights.needsUpdate=$}function ur(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(O,$,fe){let de=Le.get(O);de.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,de.__autoAllocateDepthBuffer===!1&&(de.__useRenderToTexture=!1),Le.get(O.texture).__webglTexture=$,Le.get(O.depthTexture).__webglTexture=de.__autoAllocateDepthBuffer?void 0:fe,de.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,$){let fe=Le.get(O);fe.__webglFramebuffer=$,fe.__useDefaultFramebuffer=$===void 0};let Ic=Z.createFramebuffer();this.setRenderTarget=function(O,$=0,fe=0){I=O,E=$,T=fe;let de=!0,ee=null,De=!1,He=!1;if(O){let Ye=Le.get(O);if(Ye.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(Z.FRAMEBUFFER,null),de=!1;else if(Ye.__webglFramebuffer===void 0)se.setupRenderTarget(O);else if(Ye.__hasExternalTextures)se.rebindTextures(O,Le.get(O.texture).__webglTexture,Le.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let $e=O.depthTexture;if(Ye.__boundDepthTexture!==$e){if($e!==null&&Le.has($e)&&(O.width!==$e.image.width||O.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(O)}}let it=O.texture;(it.isData3DTexture||it.isDataArrayTexture||it.isCompressedArrayTexture)&&(He=!0);let st=Le.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(st[$])?ee=st[$][fe]:ee=st[$],De=!0):O.samples>0&&se.useMultisampledRTT(O)===!1?ee=Le.get(O).__webglMultisampledFramebuffer:Array.isArray(st)?ee=st[fe]:ee=st,A.copy(O.viewport),B.copy(O.scissor),P=O.scissorTest}else A.copy(F).multiplyScalar(b).floor(),B.copy(W).multiplyScalar(b).floor(),P=re;if(fe!==0&&(ee=Ic),ge.bindFramebuffer(Z.FRAMEBUFFER,ee)&&de&&ge.drawBuffers(O,ee),ge.viewport(A),ge.scissor(B),ge.setScissorTest(P),De){let Ye=Le.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ye.__webglTexture,fe)}else if(He){let Ye=$;for(let it=0;it<O.textures.length;it++){let st=Le.get(O.textures[it]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+it,st.__webglTexture,fe,Ye)}}else if(O!==null&&fe!==0){let Ye=Le.get(O.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ye.__webglTexture,fe)}x=-1},this.readRenderTargetPixels=function(O,$,fe,de,ee,De,He,Je=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Le.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye){ge.bindFramebuffer(Z.FRAMEBUFFER,Ye);try{let it=O.textures[Je],st=it.format,$e=it.type;if(!_e.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_e.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=O.width-de&&fe>=0&&fe<=O.height-ee&&(O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Je),Z.readPixels($,fe,de,ee,qe.convert(st),qe.convert($e),De))}finally{let it=I!==null?Le.get(I).__webglFramebuffer:null;ge.bindFramebuffer(Z.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(O,$,fe,de,ee,De,He,Je=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Le.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&He!==void 0&&(Ye=Ye[He]),Ye)if($>=0&&$<=O.width-de&&fe>=0&&fe<=O.height-ee){ge.bindFramebuffer(Z.FRAMEBUFFER,Ye);let it=O.textures[Je],st=it.format,$e=it.type;if(!_e.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_e.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ut),Z.bufferData(Z.PIXEL_PACK_BUFFER,De.byteLength,Z.STREAM_READ),O.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Je),Z.readPixels($,fe,de,ee,qe.convert(st),qe.convert($e),0);let Rt=I!==null?Le.get(I).__webglFramebuffer:null;ge.bindFramebuffer(Z.FRAMEBUFFER,Rt);let Nt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Cd(Z,Nt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,ut),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,De),Z.deleteBuffer(ut),Z.deleteSync(Nt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,$=null,fe=0){let de=Math.pow(2,-fe),ee=Math.floor(O.image.width*de),De=Math.floor(O.image.height*de),He=$!==null?$.x:0,Je=$!==null?$.y:0;se.setTexture2D(O,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,fe,0,0,He,Je,ee,De),ge.unbindTexture()};let Pc=Z.createFramebuffer(),io=Z.createFramebuffer();this.copyTextureToTexture=function(O,$,fe=null,de=null,ee=0,De=null){De===null&&(ee!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=ee,ee=0):De=0);let He,Je,Ye,it,st,$e,ut,Rt,Nt,Ct=O.isCompressedTexture?O.mipmaps[De]:O.image;if(fe!==null)He=fe.max.x-fe.min.x,Je=fe.max.y-fe.min.y,Ye=fe.isBox3?fe.max.z-fe.min.z:1,it=fe.min.x,st=fe.min.y,$e=fe.isBox3?fe.min.z:0;else{let ln=Math.pow(2,-ee);He=Math.floor(Ct.width*ln),Je=Math.floor(Ct.height*ln),O.isDataArrayTexture?Ye=Ct.depth:O.isData3DTexture?Ye=Math.floor(Ct.depth*ln):Ye=1,it=0,st=0,$e=0}de!==null?(ut=de.x,Rt=de.y,Nt=de.z):(ut=0,Rt=0,Nt=0);let Et=qe.convert($.format),tt=qe.convert($.type),Ke;$.isData3DTexture?(se.setTexture3D($,0),Ke=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(se.setTexture2DArray($,0),Ke=Z.TEXTURE_2D_ARRAY):(se.setTexture2D($,0),Ke=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let _t=Z.getParameter(Z.UNPACK_ROW_LENGTH),an=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),ei=Z.getParameter(Z.UNPACK_SKIP_PIXELS),sn=Z.getParameter(Z.UNPACK_SKIP_ROWS),xi=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ct.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Ct.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,it),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,st),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,$e);let dt=O.isDataArrayTexture||O.isData3DTexture,xn=$.isDataArrayTexture||$.isData3DTexture;if(O.isDepthTexture){let ln=Le.get(O),cn=Le.get($),qt=Le.get(ln.__renderTarget),Qi=Le.get(cn.__renderTarget);ge.bindFramebuffer(Z.READ_FRAMEBUFFER,qt.__webglFramebuffer),ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Qi.__webglFramebuffer);for(let ti=0;ti<Ye;ti++)dt&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Le.get(O).__webglTexture,ee,$e+ti),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Le.get($).__webglTexture,De,Nt+ti)),Z.blitFramebuffer(it,st,He,Je,ut,Rt,He,Je,Z.DEPTH_BUFFER_BIT,Z.NEAREST);ge.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ee!==0||O.isRenderTargetTexture||Le.has(O)){let ln=Le.get(O),cn=Le.get($);ge.bindFramebuffer(Z.READ_FRAMEBUFFER,Pc),ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,io);for(let qt=0;qt<Ye;qt++)dt?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ln.__webglTexture,ee,$e+qt):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,ln.__webglTexture,ee),xn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,cn.__webglTexture,De,Nt+qt):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,cn.__webglTexture,De),ee!==0?Z.blitFramebuffer(it,st,He,Je,ut,Rt,He,Je,Z.COLOR_BUFFER_BIT,Z.NEAREST):xn?Z.copyTexSubImage3D(Ke,De,ut,Rt,Nt+qt,it,st,He,Je):Z.copyTexSubImage2D(Ke,De,ut,Rt,it,st,He,Je);ge.bindFramebuffer(Z.READ_FRAMEBUFFER,null),ge.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else xn?O.isDataTexture||O.isData3DTexture?Z.texSubImage3D(Ke,De,ut,Rt,Nt,He,Je,Ye,Et,tt,Ct.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ke,De,ut,Rt,Nt,He,Je,Ye,Et,Ct.data):Z.texSubImage3D(Ke,De,ut,Rt,Nt,He,Je,Ye,Et,tt,Ct):O.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,De,ut,Rt,He,Je,Et,tt,Ct.data):O.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,De,ut,Rt,Ct.width,Ct.height,Et,Ct.data):Z.texSubImage2D(Z.TEXTURE_2D,De,ut,Rt,He,Je,Et,tt,Ct);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,_t),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,an),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,ei),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,sn),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,xi),De===0&&$.generateMipmaps&&Z.generateMipmap(Ke),ge.unbindTexture()},this.initRenderTarget=function(O){Le.get(O).__webglFramebuffer===void 0&&se.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?se.setTextureCube(O,0):O.isData3DTexture?se.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?se.setTexture2DArray(O,0):se.setTexture2D(O,0),ge.unbindTexture()},this.resetState=function(){E=0,T=0,I=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var Bt={asphalt:0,shoulder:1,verge:2,medianGrass:3,medianHard:4,terrain:5,ramp:6,pad:7,deck:8},jr={0:5001301,1:5922145,2:9406328,3:6126140,4:9079430,5:7047749,6:5001301,7:5461851,8:8224121};function _c(){let i=[],e=[],t=[],n=[],s=[],r=new Ge;return{pos:i,grid(o,a){let l=i.length/3,c=o[0].length;r.setHex(a);for(let u of o)for(let h of u)i.push(h.x,h.y,h.z),e.push(r.r,r.g,r.b),t.push(h.u,h.s),n.push(h.zone??0,h.inner??0,h.edge??0);for(let u=0;u+1<o.length;u++)for(let h=0;h+1<c;h++){let d=l+u*c+h,f=d+c;s.push(d,d+1,f,d+1,f+1,f)}},box(o,a,l,c,u,h,d,f=0){let m=new Dn(c,u,h).rotateY(f).translate(o,a,l),_=m.attributes.position,g=i.length/3;r.setHex(d);for(let p=0;p<_.count;p++)i.push(_.getX(p),_.getY(p),_.getZ(p)),e.push(r.r,r.g,r.b),t.push(0,0),n.push(4,0,0);for(let p of m.index.array)s.push(g+p);m.dispose()},quad(o,a,l,c,u,h=[0,0,1,0,1,1,0,1],d=!0){r.setHex(u);for(let f of d?[!1,!0]:[!1]){let m=i.length/3;[o,a,l,c].forEach((_,g)=>{i.push(_.x,_.y,_.z),e.push(r.r,r.g,r.b),t.push(h[g*2],h[g*2+1]),n.push(4,0,0)}),f?s.push(m,m+2,m+1,m,m+3,m+2):s.push(m,m+1,m+2,m,m+2,m+3)}},build(){if(!s.length)return null;let o=new St;return o.setAttribute("position",new Qe(i,3)),o.setAttribute("color",new Qe(e,3)),o.setAttribute("uv",new Qe(t,2)),o.setAttribute("roadInfo",new Qe(n,3)),o.setIndex(s),o.computeVertexNormals(),o}}}function uh(){return{surface:new hn({vertexColors:!0}),marking:new kt({color:15526367,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),equipment:new hn({vertexColors:!0})}}function oy(){let i=typeof document<"u"?document.createElement("canvas"):null;if(!i)return null;i.width=1024,i.height=1024;let e=i.getContext("2d"),t=new Map,n=0,s=new Gs(i);s.colorSpace=Tt,s.anisotropy=4;function r(o,a,l){if(t.has(o))return t.get(o);let c=n++,u=l?0:512+c%4*128,h=Math.floor(c/(l?1:4))%8*128;e.save(),e.translate(u,h),a(e),e.restore(),s.needsUpdate=!0;let d={u0:u/1024,v0:1-(h+128)/1024,u1:(u+(l?512:128))/1024,v1:1-h/1024};return t.set(o,d),d}return{texture:s,direction(o,a,l){return r("d:"+o+a,c=>{c.fillStyle="#0055a4",c.fillRect(0,0,512,128),c.strokeStyle="#fff",c.lineWidth=6,c.strokeRect(5,5,502,118),c.fillStyle="#fff",c.font="bold 56px sans-serif",c.textBaseline="middle",c.fillText(o,l==="rest"?120:26,66),l==="rest"?(c.font="bold 84px sans-serif",c.fillText("P",34,70)):a&&(c.fillStyle="#00843d",c.fillRect(380,30,104,68),c.strokeStyle="#fff",c.lineWidth=4,c.strokeRect(384,34,96,60),c.fillStyle="#fff",c.font="bold 44px sans-serif",c.fillText(a,392,66))},!0)},speed(o){return r("v:"+o,a=>{a.fillStyle="#fff",a.beginPath(),a.arc(64,64,60,0,7),a.fill(),a.lineWidth=15,a.strokeStyle="#d0021b",a.beginPath(),a.arc(64,64,52,0,7),a.stroke(),a.fillStyle="#111",a.font="bold 50px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(String(o),64,68)})}}}function fp({layout:i,sample:e,materials:t=uh(),step:n=2,terrain:s=0,profile:r="high"}){let o=oy(),a=o?new kt({map:o.texture,side:wt}):null,l=(E,T,I)=>{let x=e(E,T);return{x:x.x,y:x.y,z:x.z,u:T,s:E,...I}},c=(E,T,I=n)=>{let x=[];for(let y=E;y<T-1e-6;y+=I)x.push(y);return x.push(T),x};function u(E){let T=i.section(E),I=i.side(T,-1),x=i.side(T,1),y=(T.dividers.rail||0)>=.5&&T.median>1.6,A=[],B=T.median,P=y?Math.min(.75,B/2):0;return s&&A.push([-Math.max(s,I.outer+4),-I.outer,Bt.terrain]),A.push([-I.outer,-I.paved,Bt.verge],[-I.paved,-I.edge,Bt.shoulder],[-I.edge,-I.inner,Bt.asphalt]),A.push([-B,-B+P,Bt.shoulder],[-B+P,B-P,y?Bt.medianGrass:Bt.medianHard],[B-P,B,Bt.shoulder]),A.push([x.inner,x.edge,Bt.asphalt],[x.edge,x.paved,Bt.shoulder],[x.paved,x.outer,Bt.verge]),s&&A.push([x.outer,Math.max(s,x.outer+4),Bt.terrain]),{sec:T,L:I,R:x,list:A}}function h(E,T,I){let x=I,y=Math.abs(E);return{inner:y-x.inner,edge:y-x.paved}}function d(E,T){let I=_c(),x=_c(),y=_c(),A=_c(),B=c(E,T).map(u),P=B[0].list.length;for(let N=0;N<P;N++){let w=B[0].list[N][2]===Bt.terrain?4:1,b=B.map(V=>{let[F,W,re]=V.list[N],oe=F+W<0?V.L:V.R,xe=[];for(let ie=0;ie<=w;ie++){let he=F+(W-F)*ie/w;xe.push(l(V.sec.s,he,{zone:re,...h(he,V.sec,oe)}))}return xe}),z=0;for(let V=1;V<=B.length;V++)if(V===B.length||B[V].list[N][2]!==B[z].list[N][2]){let F=b.slice(z,Math.min(B.length,V+1));F.length>1&&I.grid(F,jr[B[z].list[N][2]]),z=V}}_(E,T,x),g(E,T,y);for(let N of i.ramps)p(N,E,T,I,x);for(let N of i.pads||[])C(N,E,T,I,x);for(let N of i.accesses)M(N,E,T,I);for(let N of i.crossings)N.s>=E&&N.s<T&&v(N,I,y,x);o&&L(E,T,A,y);let U=new mt;U.name="multilane:"+E;let D=[[I,t.surface,"surface"],[x,t.marking,"marking"],[y,t.equipment,"equipment"],[A,a,"signs"]];for(let[N,w,b]of D){let z=N.build();if(!z||!w)continue;let V=new Ht(z,w);V.name=b,V.matrixAutoUpdate=!1,U.add(V)}return U}function f(E){let T=i.section(E),I=[],x=(y,A,B,P)=>I.push({key:y,u:A,w:B,dash:P});for(let y of[-1,1]){let A=i.side(T,y),B=A.n,P=Math.floor(B+1e-6),U=B-P;x(y+"edge",y*(A.edge-.1),.15,0),T.median>.3&&x(y+"inner",y*(A.inner+.1),.15,0);for(let D=1;D<P;D++)x(y+"lane"+D,y*(A.regular-D*T.lane),.12,1);U>.2&&x(y+"lane"+P,y*(A.regular-P*T.lane),.12,1),A.aux>.2&&x(y+"aux",y*A.regular,.3,2)}return T.median<=.3&&x("center",0,.12,(T.dividers.line||0)>=.5?1:0),I}function m(E,T){if(!E)return!0;let I=(T%12+12)%12;return E===1?I<3:I%6<3}function _(E,T,I){let x=c(E,T,1).map(y=>({s:y,lines:f(y)}));for(let y=0;y+1<x.length;y++){let A=x[y],B=x[y+1];for(let P of A.lines){let U=B.lines.find(w=>w.key===P.key);if(!U||!m(P.dash,(A.s+B.s)/2))continue;let D=.025,N=(w,b)=>{let z=e(w,b);return new q(z.x,z.y+D,z.z)};I.quad(N(A.s,P.u-P.w/2),N(A.s,P.u+P.w/2),N(B.s,U.u+U.w/2),N(B.s,U.u-U.w/2),16777215,void 0,!1)}}}function g(E,T,I){let x=c(E,T,2);for(let y=0;y+1<x.length;y++){let A=x[y],B=x[y+1],P=i.section((A+B)/2),U=P.dividers,D=(w,b,z)=>{let V=e(w,b);return new q(V.x,V.y+z,V.z)},N=(w,b,z,V)=>I.quad(D(A,w,b),D(B,w,b),D(B,w,z),D(A,w,z),V);if((U.concrete||0)>=.5&&P.median>=.35){for(let w of[-1,1])I.quad(D(A,w*.32,0),D(B,w*.32,0),D(B,w*.12,.85),D(A,w*.12,.85),12170925);I.quad(D(A,-.12,.85),D(B,-.12,.85),D(B,.12,.85),D(A,.12,.85),13157820)}else if((U.rail||0)>=.5&&P.median>=.35){if(N(0,.5,.82,11121079),Math.floor(A/4)!==Math.floor(B/4)||A%4===0){let w=e(A,0);I.box(w.x,w.y+.4,w.z,.12,.8,.12,7305085)}}else if((U.cable||0)>=.5&&P.median>=.3){for(let w of[.55,.7,.85])N(0,w-.012,w+.012,10134441);if(Math.floor(A/3)!==Math.floor(B/3)||A%3===0){let w=e(A,0);I.box(w.x,w.y+.5,w.z,.08,1,.08,14277855)}}}}function p(E,T,I,x,y){let A=new Set([E.length]);for(let D=0;D<E.length;D+=2)A.add(D);for(let D of[T,I]){let N=E.pAt(D);N>0&&N<E.length&&A.add(N)}let B=[...A].sort((D,N)=>D-N).map(D=>E.at(D)).filter(D=>D.s>=T-1e-6&&D.s<=I+1e-6).sort((D,N)=>D.s-N.s);if(B.length<2)return;let P=E.lane/2+.5,U=D=>{let N=e(D.s,D.u-P),w=e(D.s,D.u+P),b=D.rise,z={x:N.x,y:N.y+b+.01,z:N.z,u:D.u-P,s:D.s,zone:Bt.ramp},V={x:w.x,y:w.y+b+.01,z:w.z,u:D.u+P,s:D.s,zone:Bt.ramp};return[z,V]};x.grid(B.map(U),jr[Bt.ramp]);for(let D of[-1,1]){let N=B.map(w=>{let b=e(w.s,w.u+D*P),z=e(w.s,w.u+D*(P+.3+1.5*w.rise)),V={x:b.x,y:b.y+w.rise,z:b.z,u:0,s:w.s,zone:Bt.terrain},F={x:z.x,y:z.y-.05,z:z.z,u:1,s:w.s,zone:Bt.terrain};return D>0?[V,F]:[F,V]});B.some(w=>w.rise>.05)&&x.grid(N,jr[Bt.terrain])}for(let D=0;D+1<B.length;D++)for(let N of[-E.lane/2+.15,E.lane/2-.15]){let w=B[D],b=B[D+1],z=(V,F)=>{let W=e(V.s,V.u+N+F);return new q(W.x,W.y+V.rise+.035,W.z)};y.quad(z(w,-.07),z(w,.07),z(b,.07),z(b,-.07),16777215,void 0,!1)}}function C(E,T,I,x,y){let A=Math.max(T,E.from),B=Math.min(I,E.to);if(B-A<.5)return;let P=12,U=c(A,B,2).map(D=>{let N=i.section(D),w=i.side({...N,auxF:0,auxB:0,rampF:1/0,rampB:1/0},E.dir),b=E.dir*(w.regular+2.5+E.offset);return[b-P/2,b+P/2].map(z=>l(D,z,{zone:Bt.pad})).map(z=>(z.y+=.01,z))});x.grid(U,jr[Bt.pad]);for(let D=Math.ceil(A/3)*3;D<B;D+=3){let N=i.section(D),w=i.side({...N,auxF:0,auxB:0,rampF:1/0,rampB:1/0},E.dir),b=E.dir*(w.regular+2.5+E.offset),z=(W,re)=>{let oe=e(D+W,re);return new q(oe.x,oe.y+.035,oe.z)},V=b+E.dir*1,F=b+E.dir*(P/2-.2);y.quad(z(-.06,V),z(-.06,F),z(.06,F),z(.06,V),16777215,void 0,!1)}}function M(E,T,I,x){let y=E.from-8,A=E.to+8,B=Math.max(T,y),P=Math.min(I,A);if(P-B<.5)return;let U=c(B,P,1).map(D=>{let N=i.section(D),w=i.side(N,E.side),b=12*Math.min(1,Math.max(0,Math.min(D-y,A-D)/8));return[w.edge,w.edge+Math.max(.05,b)].map(z=>l(D,E.side*z,{zone:Bt.pad})).map(z=>(z.y+=.008,z))});x.grid(E.side>0?U:U.map(D=>D.reverse()),jr[Bt.pad])}function v(E,T,I,x){let y=E.width/2,A=[];for(let w=-E.extent;w<=E.extent+1e-6;w+=2)A.push(w);let B=w=>{let b=E.extent-30;return E.rise*(1-Math.min(1,Math.max(0,(Math.abs(w)-b)/30)))},P=[E.s-y,E.s+y].map(w=>A.map(b=>{let z=e(w,b);return{x:z.x,y:z.y+B(b)+.02,z:z.z,u:b,s:w,zone:Bt.deck}}));T.grid(P,jr[Bt.asphalt]);let U=i.section(E.s),D=Math.max(i.side(U,-1).paved,i.side(U,1).paved)+1,N=(w,b,z)=>{let V=e(w,b);return new q(V.x,V.y+z,V.z)};I.quad(N(E.s-y,-D-2,E.rise-.9),N(E.s-y,D+2,E.rise-.9),N(E.s+y,D+2,E.rise-.9),N(E.s+y,-D-2,E.rise-.9),10263188);for(let w of[E.s-y,E.s+y]){I.quad(N(w,-D-2,E.rise-.9),N(w,D+2,E.rise-.9),N(w,D+2,E.rise+.02),N(w,-D-2,E.rise+.02),11052445);for(let b=0;b+1<A.length;b++){let z=A[b],V=A[b+1];I.quad(N(w,z,B(z)),N(w,V,B(V)),N(w,V,B(V)+.9),N(w,z,B(z)+.9),12763062)}}for(let w of[0,-D-1.5,D+1.5]){let b=e(E.s,w);I.box(b.x,b.y+(E.rise-.9)/2,b.z,1.2,E.rise-.9,E.width-1,10657687)}for(let w=0;w+1<A.length;w++){let b=A[w],z=A[w+1];Math.abs(b)%12>=3||x.quad(N(E.s-.06,b,B(b)+.05),N(E.s+.06,b,B(b)+.05),N(E.s+.06,z,B(z)+.05),N(E.s-.06,z,B(z)+.05),16777215,void 0,!1)}}function L(E,T,I,x){let y=[];for(let A of i.segments){let B=i.section(Math.min(i.length,A.from+60)).speed;y.push({s:A.from+60,dir:1,speed:Math.round(B/10)*10});let P=i.section(Math.max(0,A.to-60)).speed;y.push({s:A.to-60,dir:-1,speed:Math.round(P/10)*10})}for(let A of i.signs||[])y.push(A);for(let A of y){if(A.s<E||A.s>=T||A.s<0||A.s>i.length)continue;let B=i.section(A.s),P=i.side(B,A.dir),U=A.dir*(P.paved+1.2),D=e(A.s,U),N=!A.speed,w=N?4.4:1.1,b=1.1,z=N?3.6:2.6,V=A.speed?o.speed(A.speed):o.direction(A.text,A.sub,A.kind),F=A.dir*(w/2),W=(Se,Oe)=>{let Te=e(A.s,U+Se);return new q(Te.x,D.y+Oe,Te.z)},re=W(-F,z-b),oe=W(F,z-b),xe=W(F,z),ie=W(-F,z);I.quad(re,oe,xe,ie,16777215,[V.u0,V.v0,V.u1,V.v0,V.u1,V.v1,V.u0,V.v1],!1);let he=(Se,Oe)=>{let Te=e(A.s+A.dir*.04,U+Se);return new q(Te.x,D.y+Oe,Te.z)};x.quad(he(F,z-b),he(-F,z-b),he(-F,z),he(F,z),10133926,void 0,!1);for(let Se of N?[-w*.35,w*.35]:[0]){let Oe=e(A.s+A.dir*.05,U+Se);x.box(Oe.x,D.y+(z-b)/2,Oe.z,.09,z-b,.09,9147546)}}}return{sector:d,materials:t,signMaterial:a,dispose(){a?.dispose(),o?.texture.dispose()}}}var sr=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},yc={"1x1":{name:"Route 1\xD71",nF:1,nB:1,lane:3.65,median:0,shoulder:.35,verge:2.2,divider:"line",speed:80,density:6},"2+1":{name:"Route 2+1",nF:2,nB:1,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"1+2":{name:"Route 2+1",nF:1,nB:2,lane:3.5,median:.6,shoulder:.6,verge:2,divider:"cable",speed:100,density:8},"2x2":{name:"Autoroute 2\xD72",nF:2,nB:2,lane:3.5,median:2.5,shoulder:2.5,verge:1.5,divider:"rail",speed:110,density:12,motorway:!0},"2x3":{name:"Autoroute urbaine 2\xD73",nF:3,nB:3,lane:3.5,median:1,shoulder:2.5,verge:1.5,divider:"concrete",speed:90,density:18,motorway:!0}},vc={"2+1":"1+2","1+2":"2+1"},ay=["nF","nB","lane","median","shoulder","verge","speed","density"];function ly(i){let e=i.length,t=i.offset,n=i.rise||0;return{s:s=>i.kind==="exit"?i.gore+i.dir*s:i.gore-i.dir*(e-s),gap:s=>t*sr(0,1,i.kind==="exit"?s/e:1-s/e),rise:s=>n*sr(.25,1,i.kind==="exit"?s/e:1-s/e)}}function hh(i,{reverse:e=!1}={}){let t=i.length,n=i.taper??90,s=[...i.segments].sort((T,I)=>T.from-I.from);if(!s.length||s[0].from!==0)throw RangeError("La premi\xE8re section commence \xE0 0");for(let T of s)if(!yc[T.type])throw RangeError("Type de route inconnu : "+T.type);let r=s.slice(1).map((T,I)=>{let x=s[I],y=s[I+2]?.from??t,A=Math.min(n/2,(T.from-x.from)/2,(y-T.from)/2);return{at:T.from,half:A,a:yc[x.type],b:yc[T.type],from:x.type,to:T.type}}),o=(i.aux||[]).map(T=>({taper:60,...T})),a=(i.ramps||[]).map(T=>({...T,shape:ly(T)}));function l(T){let I=0;for(;I+1<s.length&&s[I+1].from<=T;)I++;let x=yc[s[I].type],y=x,A=0,B=s[I].type,P=B;for(let D of r)Math.abs(T-D.at)<D.half&&(x=D.a,y=D.b,A=sr(D.at-D.half,D.at+D.half,T),B=D.from,P=D.to);let U={s:T,k:A,from:B,to:P,type:A<.5?B:P,name:(A<.5?x:y).name,motorway:!!(A<.5?x:y).motorway};for(let D of ay)U[D]=x[D]+(y[D]-x[D])*A;U.dividers={},U.dividers[x.divider]=(U.dividers[x.divider]||0)+1-A,U.dividers[y.divider]=(U.dividers[y.divider]||0)+A,U.auxF=0,U.auxB=0,U.rampF=1/0,U.rampB=1/0;for(let D of o){let N=D.dir>0?T-D.from:D.to-T,w=D.to-D.from;if(N<0||N>w)continue;let b=D.kind==="exit"?sr(0,D.taper,N):1-sr(w-D.taper,w,N);D.dir>0?U.auxF=Math.max(U.auxF,b):U.auxB=Math.max(U.auxB,b)}for(let D of a){let N=Math.min(D.shape.s(0),D.shape.s(D.length)),w=Math.max(D.shape.s(0),D.shape.s(D.length));if(T<N||T>w)continue;let b=D.kind==="exit"?(T-D.gore)*D.dir:D.length-(D.gore-T)*D.dir,z=D.shape.gap(Math.min(D.length,Math.max(0,b)));D.dir>0?U.rampF=Math.min(U.rampF,z):U.rampB=Math.min(U.rampB,z)}return U}function c(T){if(!e)return l(T);let I=l(t-T),x={...I,s:T,nF:I.nB,nB:I.nF,auxF:I.auxB,auxB:I.auxF,rampF:I.rampB,rampB:I.rampF};return x.type=vc[I.type]||I.type,x.from=vc[I.to]||I.to,x.to=vc[I.from]||I.from,x.k=1-I.k,x}let u=T=>e?t-T:T,h=T=>e?-T:T;function d(T,I){let x=I>0?T.nF:T.nB,y=I>0?T.auxF:T.auxB,A=I>0?T.rampF:T.rampB,B=T.median,P=B+x*T.lane,U=P+y*T.lane,D=Math.max(0,Math.min(T.shoulder,A-.3)),N=U+D;return{n:x,aux:y,inner:B,regular:P,edge:U,paved:N,outer:N+T.verge}}function f(T,I,x){let y=d(T,I);return x<0?I*(y.regular+y.aux*T.lane/2):I*(y.regular-(x+.5)*T.lane)}function m(T,I){let x=c(T);return Math.floor((I>0?x.nF:x.nB)+1e-6)}function _(T,I){let x=c(T);return I>0?x.auxF:x.auxB}let g=a.map((T,I)=>{let x=T.shape;return{id:I,kind:T.kind,dir:h(T.dir),length:T.length,gore:u(T.gore),cross:T.cross,lane:T.lane??4,pAt(y){let A=u(y);return T.kind==="exit"?(A-T.gore)*T.dir:T.length-(T.gore-A)*T.dir},at(y){let A=u(x.s(y)),B=c(A),P=h(T.dir),U=d({...B,auxF:0,auxB:0,rampF:1/0,rampB:1/0},P);return{s:A,u:P*(U.regular+(T.lane??4)/2+x.gap(y)),rise:x.rise(y)}}}}),p=o.map(T=>({...T,dir:h(T.dir),from:Math.min(u(T.from),u(T.to)),to:Math.max(u(T.from),u(T.to))})),C=(i.crossings||[]).map(T=>({...T,s:u(T.s)})),M=(i.pads||[]).map(T=>({...T,dir:h(T.dir),from:Math.min(u(T.from),u(T.to)),to:Math.max(u(T.from),u(T.to))})),v=(i.signs||[]).map(T=>({...T,s:u(T.s),dir:h(T.dir)})),L=(i.accesses||[]).map(T=>({...T,side:h(T.side||1),from:Math.min(u(T.from),u(T.to)),to:Math.max(u(T.from),u(T.to))})),E=s.map((T,I)=>{let x=T.from,y=s[I+1]?.from??t;return{type:e&&vc[T.type]||T.type,from:Math.min(u(x),u(y)),to:Math.max(u(x),u(y)),label:T.label}});return e&&E.reverse(),{length:t,reverse:e,segments:E,aux:p,ramps:g,crossings:C,accesses:L,pads:M,signs:v,section:c,side:d,laneU:f,lanes:m,auxAt:_,playerU:T=>f(c(T),1,0),extent(T){let I=c(T);return[d(I,-1).outer,d(I,1).outer]},flip:()=>hh(i,{reverse:!e})}}var dp={length:1500,taper:60,segments:[{from:0,type:"2x3",label:"Stockholm, Essingeleden \u2013 Hjulsta",km:[0,20]},{from:90,type:"2x2",label:"Hjulsta \u2013 Enk\xF6ping \u2013 V\xE4ster\xE5s \u2013 Arboga",km:[20,155]},{from:560,type:"2x2",label:"Arboga \u2013 \xD6rebro (E18/E20)",km:[155,200]},{from:610,type:"2+1",label:"\xD6rebro \u2013 Karlskoga, route 2+1",km:[200,245]},{from:700,type:"1x1",label:"Kristinehamn \u2013 Karlstad \u2013 \xC5rj\xE4ng, tunnel",km:[245,400]},{from:920,type:"2+1",label:"\xC5rj\xE4ng, 2+1",km:[400,425]},{from:1010,type:"1+2",label:"T\xF6cksfors, 2+1 altern\xE9e",km:[425,440]},{from:1080,type:"1x1",label:"Fronti\xE8re Morokulien \u2013 \xD8rje",km:[440,455]},{from:1180,type:"2x2",label:"\xD8rje \u2013 Askim \u2013 Vinterbro (E18 neuve)",km:[455,505]},{from:1460,type:"2x3",label:"Vinterbro \u2013 Oslo, Mosseveien",km:[505,520]}],accesses:[{from:744,to:772,side:1,kind:"stop"},{from:728,to:756,side:-1,kind:"stop"},{from:1119,to:1147,side:1,kind:"stop"},{from:1103,to:1131,side:-1,kind:"stop"}],aux:[{dir:1,from:255,to:345,kind:"exit",taper:40},{dir:1,from:423,to:500,kind:"entry",taper:40},{dir:-1,from:406,to:496,kind:"exit",taper:40},{dir:-1,from:251,to:328,kind:"entry",taper:40},{dir:1,from:1200,to:1285,kind:"exit",taper:40},{dir:1,from:1355,to:1430,kind:"entry",taper:40},{dir:-1,from:1355,to:1440,kind:"exit",taper:40},{dir:-1,from:1210,to:1285,kind:"entry",taper:40}],ramps:[{dir:1,kind:"exit",gore:345,length:25,offset:12},{dir:1,kind:"entry",gore:423,length:25,offset:12},{dir:-1,kind:"exit",gore:406,length:25,offset:12},{dir:-1,kind:"entry",gore:328,length:25,offset:12},{dir:1,kind:"exit",gore:1285,length:30,offset:14,rise:5},{dir:1,kind:"entry",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"exit",gore:1355,length:30,offset:14,rise:5},{dir:-1,kind:"entry",gore:1285,length:30,offset:14,rise:5}],pads:[{dir:1,from:370,to:398,offset:12,kind:"rest",label:"Rastplats"},{dir:-1,from:353,to:381,offset:12,kind:"rest",label:"Rastplats"}],crossings:[{s:1320,width:9,rise:5,extent:60,label:"Askim"}],stops:[{s:383,reverse:367,handling:"aire de repos de l'autoroute 2\xD72, des deux c\xF4t\xE9s"},{s:758,reverse:742,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1133,reverse:1117,handling:"acc\xE8s lat\xE9ral sur route 1\xD71"},{s:1508,reverse:1508,handling:"arriv\xE9e"}],tunnel:{from:812,to:884},signs:[{s:150,dir:1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:640,dir:-1,kind:"rest",text:"Rastplats",sub:"P  WC"},{s:1190,dir:1,kind:"exit",text:"Askim",sub:"E18"},{s:1450,dir:-1,kind:"exit",text:"Askim",sub:"E18"}]};var pp={low:{factor:.5,cap:8},high:{factor:1,cap:16},ultra:{factor:1.3,cap:20}},rr=420,or=160,cy=.05,uy=[4.1,4.6,4.8,5.2,5.6,5.4];function mp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function gp({layout:i,seed:e=1,profile:t="high"}){let n=pp[t]||pp.high,s=mp(e),r=[],o=1,a={id:0,dir:1,s:0,v:0,len:4.4,lane:0,target:null,state:"road",player:!0},l=null,c=0,u={1:0,"-1":0},h=new Map,d={laneChanges:0,overtakes:0,merges:0,exits:0,spawned:0,despawned:0,clamps:0,pushes:0,rampHolds:0,resets:0},f=(w,b)=>w.state==="road"&&(w.lane===b||w.target===b),m=(w,b)=>(b.s-w.s)*w.dir-(w.len+b.len)/2,_=w=>w/3.6;function g(w,b,z){return w=Math.min(i.length,Math.max(0,w)),z<0?i.auxAt(w,b)>.55:i.lanes(w,b)>=z+1}function p(w,b){for(let z=0;z<=160;z+=8)if(!g(w.s+w.dir*z,w.dir,b))return z;return 1/0}function C(w,b){let z=null,V=1/0;for(let F of[a,...r]){if(F===w||F.dir!==w.dir||!f(F,b))continue;let W=m(w,F);(F.s-w.s)*w.dir>0&&W<V&&(V=W,z=F)}return{b:z,g:V}}function M(w,b){let z=null,V=1/0;for(let F of[a,...r]){if(F===w||F.dir!==w.dir||!f(F,b))continue;let W=m(F,w);(w.s-F.s)*w.dir>0&&W<V&&(V=W,z=F)}return{b:z,g:V}}function v(w,b,z,V){let F=3+Math.max(0,w*1.2+w*V/(2*Math.sqrt(3.5)));return 1.4*(1-(w/Math.max(1,b))**4-(F/Math.max(.1,z))**2)}function L(w,b,z){if(!g(w.s,w.dir,b))return!1;if(b===0&&T(w)&&w.v<a.v*.9){let oe=M(w,0).g,xe=a.v-w.v;if(oe<8+xe*xe/6)return!1}let V=C(w,b),F=M(w,b),W=z?4:Math.max(10,.7*w.v),re=F.b?F.b.player?5+.6*F.b.v+Math.max(0,F.b.v-w.v)*4:z?3+.5*F.b.v:Math.max(10,F.b.v*1.1+(F.b.v-w.v)*2):0;return V.g>=W&&F.g>=re}function E(w,b){let z=M(w,b);!z.b||z.b.player||z.g>=40||T(z.b)||(z.b.yieldT=2,z.b.yieldV=Math.max(8,w.v*.9))}function T(w){return w.dir>0&&w.s>a.s&&w.s-a.s<250}function I(w,b,z){w.target=b,w.x=0,w.dur=z?2.2:3.2,w.cool=2,d.laneChanges++}function x(w,b,z,V={}){let F=Math.floor(s()*6),W=i.section(Math.min(i.length,Math.max(0,b))),re={id:o++,dir:w,s:b,lane:z,target:null,x:0,len:uy[F],model:F,state:"road",cool:s()*2,u:0,yaw:0,rise:0,...V};if(re.vScale=.88+s()*.24,re.v=V.v??_(W.speed)*re.vScale,re.exitRamp=null,re.state==="road"&&s()<.35){let oe=i.ramps.find(xe=>xe.kind==="exit"&&xe.dir===w&&(xe.gore-b)*w>120);oe&&(re.exitRamp=oe.id)}return d.spawned++,re}function y(w,b,z,V=30){for(let F of[a,...r])if(F.dir===w&&f(F,z)&&Math.abs(F.s-b)<V)return!1;return!0}function A(w){let b=0;for(let z=-or;z<=rr;z+=60)b+=i.section(Math.min(i.length,Math.max(0,a.s+z))).density;return b/=Math.floor((rr+or)/60)+1,b*((rr+or)/1e3)*n.factor}function B(w,b){let z=r.filter(oe=>oe.dir===w).length;if(r.length>=n.cap||z>=A(w))return;let V;if(b?V=a.s-or+20+s()*(rr+or-40):w<0||s()<.25?V=a.s+rr-10-s()*30:V=a.s-or+10,V<5||V>i.length-5)return;let F=[];for(let oe=0;oe<i.lanes(V,w);oe++)[40,80,120,160].every(xe=>g(V+w*xe,w,oe))&&F.push(oe);if(!F.length)return;let W=F[Math.floor(s()*F.length)];if(!y(w,V,W,35))return;let re=x(w,V,W);!b&&w>0&&V<a.s&&(re.v=Math.max(re.v,a.v*1.15+2)),w>0&&W===0&&V>a.s&&(re.v=Math.max(re.v,a.v)),r.push(re)}function P(w){for(let b of i.ramps){if(b.kind!=="entry")continue;let z=b.at(0);if(Math.abs(z.s-a.s)>rr)continue;let V=(h.get(b.id)||0)-w;h.set(b.id,V),!(V>0||r.length>=n.cap)&&(h.set(b.id,(5+s()*6)/n.factor),!r.some(F=>F.state==="ramp"&&F.ramp===b.id&&F.p<25)&&r.push(x(b.dir,z.s,-1,{state:"ramp",ramp:b.id,p:0,v:14})))}}function U(w,b){r=[],s=mp(e+Math.round(w)),a.s=w,a.v=b,d.resets++;for(let z=0;z<60;z++)B(z%2?1:-1,!0);N()}function D(w){c+=w;for(let b of r){if(b.state!=="road")continue;if(b.target!==null){b.x+=w/b.dur,b.x>=1&&(b.lane=b.target,b.target=null,b.x=0);continue}if(b.cool-=w,b.cool>0)continue;b.cool=.5;let z=b.lane,V=_(i.section(b.s).speed)*b.vScale,F=b.exitRamp!==null?i.ramps[b.exitRamp]:null,W=F?(F.gore-b.s)*b.dir:1/0;if(F&&W<0&&(b.exitRamp=null),z===-1&&!(F&&W>0)){L(b,0,!0)?(I(b,0,!0),d.merges++):E(b,0);continue}if(F&&W<400&&W>0){z>0&&L(b,z-1,!0)?I(b,z-1,!0):z===0&&g(b.s,b.dir,-1)&&p(b,-1)>b.v*2.2+6&&L(b,-1,!0)&&I(b,-1,!0),b.target===null&&z>=0&&W<b.v*3+8&&(b.exitRamp=null);continue}if(z>0&&p(b,z)<150){L(b,z-1,!0)?I(b,z-1,!0):E(b,z-1);continue}let re=C(b,z),oe=z+1;if(re.b&&re.g<60&&(re.b.player?re.b.v<V-1:re.b.v<V-1.5)&&g(b.s+b.dir*120,b.dir,oe)&&p(b,oe)>150&&L(b,oe,!1)){I(b,oe,!1),d.overtakes++;continue}z>0&&p(b,z-1)>150&&C(b,z-1).g>Math.max(70,b.v*3)&&L(b,z-1,!1)&&I(b,z-1,!1)}for(let b of r){let z;if(b.state==="ramp"){let V=i.ramps[b.ramp],F=1/0,W=0;for(let re of r)re!==b&&re.state==="ramp"&&re.ramp===b.ramp&&re.p>b.p&&re.p-b.p-(b.len+re.len)/2<F&&(F=re.p-b.p-(b.len+re.len)/2,W=b.v-re.v);if(V.kind==="entry"&&!y(b.dir,V.gore,-1,12)){let re=V.length-b.p-b.len/2;re<F&&(F=re,W=b.v)}z=v(b.v,V.kind==="exit"?14:22,F,W)}else{let V=_(i.section(Math.min(i.length,Math.max(0,b.s))).speed)*b.vScale,F=b.dir>0?Math.max(V,a.v*(1.05+.5*(b.vScale-.88))):V;b.lane===-1&&b.target===null&&b.exitRamp!==null&&(F=16),b.yieldT>0&&(b.yieldT-=w,F=Math.min(F,b.yieldV)),z=2;for(let W of b.target===null?[b.lane]:[b.lane,b.target]){let re=C(b,W);if(re.b?z=Math.min(z,v(b.v,F,re.g,b.v-re.b.v)):z=Math.min(z,v(b.v,F,1/0,0)),!(W===-1&&b.exitRamp!==null)){let xe=p(b,W);xe<160&&(z=Math.min(z,v(b.v,F,Math.max(.1,xe-b.len/2-2),b.v)))}}}b.acc=Math.max(-8,Math.min(2,z))}for(let b of r){if(b.v=Math.max(0,b.v+b.acc*w),b.dir>0&&b.state==="road"&&f(b,0)&&b.s>a.s&&b.v<a.v*1.02){let z=b.s-a.s-(b.len+a.len)/2,V=6+(a.v-b.v)**2/6;if(z<V)b.v=a.v*1.02;else if(T(b)){let F=C(b,0),W=F.b?F.b.v+Math.max(0,F.g-4)/2:1/0;b.v=Math.max(b.v,Math.min(a.v*1.02,b.v+4*w,W))}}b.state==="ramp"?b.p+=b.v*w:b.s+=b.dir*b.v*w}for(let b of r)if(b.state==="road"&&b.exitRamp!==null&&b.lane===-1&&b.target===null){let z=i.ramps[b.exitRamp];(b.s-z.gore)*b.dir>=0&&(Object.assign(b,{state:"ramp",ramp:z.id,p:(b.s-z.gore)*b.dir}),d.exits++)}else if(b.state==="ramp"){let z=i.ramps[b.ramp];z.kind==="entry"&&b.p>=z.length&&(y(b.dir,z.gore,-1,b.len+6)?Object.assign(b,{state:"road",s:z.gore,lane:-1,target:null,cool:.3}):(b.p=z.length-.01,b.v=0))}for(let b of[1,-1]){let z=[a,...r].filter(V=>V.dir===b&&V.state==="road").sort((V,F)=>(F.s-V.s)*b);for(let V of z)if(!V.player){for(let F of z)if(!(F===V||(F.s-V.s)*b<0)){for(let W of V.target===null?[V.lane]:[V.lane,V.target])if(f(F,W)&&m(V,F)<1){if(F.player)continue;V.s=F.s-b*((V.len+F.len)/2+1),V.v=Math.min(V.v,F.v),d.clamps++}}}if(b>0){let V=a;for(let F of z.filter(W=>!W.player&&f(W,0)&&W.s>=a.s-.5).reverse())m(V,F)<1.5&&(F.s=V.s+(F.len+V.len)/2+1.5,F.v=Math.max(F.v,V.v),d.pushes++),V=F}for(let V of i.ramps){let F=r.filter(W=>W.state==="ramp"&&W.ramp===V.id).sort((W,re)=>re.p-W.p);for(let W=1;W<F.length;W++)F[W-1].p-F[W].p-(F[W-1].len+F[W].len)/2<1&&(F[W].p=F[W-1].p-(F[W-1].len+F[W].len)/2-1,F[W].v=Math.min(F[W].v,F[W-1].v),d.rampHolds++)}}r=r.filter(b=>{let z=b.state==="ramp"?i.ramps[b.ramp].kind==="exit"&&b.p>=i.ramps[b.ramp].length:b.s<a.s-or-40||b.s>a.s+rr+40||b.s<0||b.s>i.length;return z&&d.despawned++,!z});for(let b of[1,-1])u[b]-=w,u[b]<=0&&(u[b]=.4,B(b,!1));P(w)}function N(){for(let w of r){if(w.state==="ramp"){let F=i.ramps[w.ramp].at(Math.min(w.p,i.ramps[w.ramp].length)),W=i.ramps[w.ramp].at(Math.min(w.p+1,i.ramps[w.ramp].length));w.s=F.s,w.u=F.u,w.rise=F.rise;let re=W.s-F.s,oe=W.u-F.u;Math.abs(re)+Math.abs(oe)>.001?(w.ts=re,w.tu=oe):(w.ts=w.dir,w.tu=0);continue}let b=i.section(Math.min(i.length,Math.max(0,w.s))),z=i.laneU(b,w.dir,w.lane);w.u=w.target===null?z:z+(i.laneU(b,w.dir,w.target)-z)*sr(0,1,w.x),w.rise=0;let V=w.target===null?0:(i.laneU(b,w.dir,w.target)-z)*6*w.x*(1-w.x)/w.dur;w.ts=w.dir,w.tu=V/Math.max(3,w.v)}}return{stats:d,get vehicles(){return r},get player(){return a},update(w,b){let z=l===null||b<=0?a.v:Math.max(0,(w-l)/b);if(l===null||Math.abs(w-l)>200||b>5)return l=w,U(w,z||20),r;let V=l;a.v=z,l=w;let F=Math.min(40,Math.ceil(b/cy));for(let W=0;W<F;W++)a.s=V+(w-V)*(W+1)/F,D(b/F);return N(),r},reset:U}}function xp(i,e,t,n,s=9){for(let o=e;o<=t;o+=2){let a=i.section(Math.min(t,o));if(a.type!=="1x1"||a.k>.001&&a.k<.999)return{supported:!1,reason:`profil ${a.type}${a.k>.001&&a.k<.999?" (transition)":""} \xE0 s = ${Math.round(o)}`};if(a.auxF>0||a.auxB>0)return{supported:!1,reason:`voie auxiliaire \xE0 s = ${Math.round(o)}`}}for(let o of i.ramps){let a=Math.min(o.at(0).s,o.at(o.length).s);if(Math.max(o.at(0).s,o.at(o.length).s)>e&&a<t)return{supported:!1,reason:"rampe d'\xE9changeur"}}let r=i.accesses.filter(o=>o.to>e&&o.from<t).map(({from:o,to:a,side:l})=>({from:o,to:a,side:l}));return{supported:!0,start:e,end:t,extent:s,sample:n,accesses:r}}function _p(i,e,t,n){let s=i.from==="oslo",r=hh(dp,{reverse:s});i.pump!=null&&r.accesses.push({from:i.pump-38,to:i.pump+38,side:1}),["peage","parking"].includes(i.game)&&r.accesses.push({from:1496,to:1520,side:1});let o=gp({layout:r,profile:e,seed:i.seed}),a=uh();a.surface.dispose(),a.surface=t;let l=fp({layout:r,profile:e,materials:a,sample:n,terrain:32}),c=(d,f=1)=>r.side(r.section(d),f).paved,u=r.ramps.map(d=>{let f=d.at(0),m=d.at(d.length);return[Math.min(f.s,m.s)-5,Math.max(f.s,m.s)+5]});for(let d of r.pads)u.push([d.from-5,d.to+5]);function h(d,f){if(u.some(([m,_])=>d>=m&&d<=_))return 31;for(let m of r.accesses)if(m.side*f>0&&d>=m.from-8&&d<=m.to+8)return c(d,m.side)+13;return r.extent(d)[f<0?0:1]}return{layout:r,traffic:o,edge:c,reserve:h,blocked(d,f,m=2){return Math.abs(f)<h(d,f)+m||r.crossings.some(_=>Math.abs(d-_.s)<_.width/2+m&&Math.abs(f)<_.extent+m)},mount(d,f,m){let _=xp(r,f,f+100,n,32);if(_.supported)return m.extent=32,m.accesses=_.accesses,!1;let g=l.sector(f,f+100),p=g.getObjectByName("surface"),C=p.geometry,{uv:M,roadInfo:v}=C.attributes,L=new Float32Array(M.count*4),E,T;for(let x=0;x<M.count;x++){let y=M.getX(x),A=M.getY(x);A!==E&&(T=r.section(A),E=A);let B=r.side(T,y<0?-1:1);L[4*x]=(B.regular-Math.abs(y))/T.lane,L[4*x+1]=T.lane,L[4*x+2]=v.getX(x)===Bt.deck?1:m.shade(A,y),L[4*x+3]=m.shore(A,y)}C.setAttribute("roadMask",new Vt(L,4)),C.deleteAttribute("color"),p.receiveShadow=e!=="low";let I=g.getObjectByName("equipment");return I&&(I.castShadow=e!=="low"),d.add(g),!0},dispose(){l.dispose(),a.marking.dispose(),a.equipment.dispose()}}}function vp(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new St,c=0;for(let u=0;u<i.length;++u){let h=i[u],d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0,h=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(let u in r){let h=yp(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){let f=[];for(let _=0;_<o[u].length;++_)f.push(o[u][_][d]);let m=yp(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function yp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Vt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let d=0,f=u.count;d<f;d++)for(let m=0;m<t;m++){let _=u.getComponent(d,m);a.setComponent(d+h,m,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function fh(i,e){if(e===ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xr||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Xr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var vs=class extends fi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yh(t)}),this.register(function(t){return new vh(t)}),this.register(function(t){return new Ch(t)}),this.register(function(t){return new Ih(t)}),this.register(function(t){return new Ph(t)}),this.register(function(t){return new bh(t)}),this.register(function(t){return new Sh(t)}),this.register(function(t){return new Th(t)}),this.register(function(t){return new wh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new Eh(t)}),this.register(function(t){return new Mh(t)}),this.register(function(t){return new Rh(t)}),this.register(function(t){return new Ah(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new Lh(t)}),this.register(function(t){return new Dh(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=qi.extractUrlBase(e);o=qi.resolveURL(c,this.path)}else o=qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wp){try{o[vt.KHR_BINARY_GLTF]=new Uh(e)}catch(h){s&&s(h);return}r=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Vh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case vt.KHR_MATERIALS_UNLIT:o[h]=new xh;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Nh(r,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[h]=new Fh;break;case vt.KHR_MESH_QUANTIZATION:o[h]=new Oh;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function hy(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},gh=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],jt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new di(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jo(u),c.distance=h;break;case"spot":c=new $o(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ii(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},xh=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return kt}extendParams(e,t,n){let s=[];e.color=new Ge(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],jt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(s)}},_h=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(r)}},vh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Mh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},bh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],jt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Sh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Th=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],jt),Promise.all(r)}},wh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Eh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],jt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}},Ah=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rh=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Un}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ch=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ih=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Ph=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Lh=class{constructor(e){this.name=vt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Dh=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let m of h){let _=new lt,g=new q,p=new Ln,C=new q(1,1,1),M=new ds(m.geometry,m.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&C.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,_.compose(g,p,C));for(let v in l)if(v==="_COLOR_0"){let L=l[v];M.instanceColor=new li(L.array,L.itemSize,L.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);Xt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},wp="glTF",ca=12,Mp={JSON:1313821514,BIN:5130562},Uh=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ca),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ca,r=new DataView(e,ca),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Mp.JSON){let c=new Uint8Array(e,ca+o,a);this.content=n.decode(c)}else if(l===Mp.BIN){let c=ca+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Nh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=kh[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=kh[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Qr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}h(f)},a,c,jt,d)})})}},Fh=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Oh=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},Mc=class extends Hi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,m=e*c,_=m-c,g=-2*f+3*d,p=f-d,C=1-g,M=p-d+h;for(let v=0;v!==a;v++){let L=o[_+v+a],E=o[_+v+l]*u,T=o[m+v+a],I=o[m+v]*u;r[v]=C*L+M*E+g*T+p*I}return r}},fy=new Ln,Bh=class extends Mc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return fy.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bp={9728:pn,9729:Wt,9984:Pl,9985:Vr,9986:js,9987:$n},Sp={33071:Yn,33648:Cr,10497:$t},dh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ys={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dy={CUBICSPLINE:void 0,LINEAR:Os,STEP:Fs},ph={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function py(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ii(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function my(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function gy(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xy(i){let e,t=i.extensions&&i.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+mh(t.attributes):e=i.indices+":"+mh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+mh(i.targets[n]);return e}function mh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function zh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function _y(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var yy=new lt,Vh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new hy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Jn(this.options.manager):this.textureLoader=new Qo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ar(r,a,s),Ii(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=dh[s.type],a=Qr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Vt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=dh[s.type],c=Qr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,_,g;if(f&&f!==h){let p=Math.floor(d/f),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(C);M||(_=new c(a,p*f,s.count*f/u),M=new Nr(_,f/u),t.cache.add(C,M)),g=new Fr(M,l,d%f/u,m)}else a===null?_=new c(s.count*l):_=new c(a,d,s.count*l),g=new Vt(_,l,m);if(s.sparse!==void 0){let p=dh.SCALAR,C=Qr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,L=new C(o[1],M,s.sparse.count*p),E=new c(o[2],v,s.sparse.count*l);a!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let T=0,I=L.length;T<I;T++){let x=L[T];if(g.setX(x,E[T*l]),l>=2&&g.setY(x,E[T*l+1]),l>=3&&g.setZ(x,E[T*l+2]),l>=4&&g.setW(x,E[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=bp[d.magFilter]||Wt,u.minFilter=bp[d.minFilter]||$n,u.wrapS=Sp[d.wrapS]||$t,u.wrapT=Sp[d.wrapT]||$t,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==Wt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){let g=new Gt(_);g.needsUpdate=!0,d(g)}),t.load(qi.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Ii(h,o),h.userData.mimeType=o.mimeType||_y(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ms,Tn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return hi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[vt.KHR_MATERIALS_UNLIT]){let h=s[vt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],jt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wt);let u=r.alphaMode||ph.OPAQUE;if(u===ph.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===ph.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==kt){let h=r.emissiveFactor;a.emissive=new Ge().setRGB(h[0],h[1],h[2],jt)}return r.emissiveTexture!==void 0&&o!==kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Ii(h,r),t.associations.set(h,{materials:e}),r.extensions&&ar(s,h,r),h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Tp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=xy(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Tp(new St,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?py(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],p,C=c[f];if(g.mode===jn.TRIANGLES||g.mode===jn.TRIANGLE_STRIP||g.mode===jn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Io(_,C):new Ht(_,C),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===jn.TRIANGLE_STRIP?p.geometry=fh(p.geometry,oa):g.mode===jn.TRIANGLE_FAN&&(p.geometry=fh(p.geometry,Xr));else if(g.mode===jn.LINES)p=new Vs(_,C);else if(g.mode===jn.LINE_STRIP)p=new zs(_,C);else if(g.mode===jn.LINE_LOOP)p=new Lo(_,C);else if(g.mode===jn.POINTS)p=new Do(_,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&gy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ii(p,r),g.extensions&&ar(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ar(s,h[0],r),h[0];let d=new mt;r.extensions&&ar(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new nn(fn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ks(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ii(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new lt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,C=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",C)),c.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let M=0,v=d.length;M<v;M++){let L=d[M],E=f[M],T=m[M],I=_[M],x=g[M];if(L===void 0)continue;L.updateMatrix&&L.updateMatrix();let y=n._createAnimationTracks(L,E,T,I,x);if(y)for(let A=0;A<y.length;A++)p.push(y[A])}let C=new Zo(r,void 0,p);return Ii(C,s),C})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,yy)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Or:c.length>1?u=new mt:c.length===1?u=c[0]:u=new Xt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Ii(u,r),r.extensions&&ar(n,u,r),r.matrix!==void 0){let h=new lt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mt;n.name&&(r.name=s.createUniqueName(n.name)),Ii(r,n),n.extensions&&ar(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Tn||d instanceof Gt)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];ys[r.path]===ys.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ys[r.path]){case ys.weights:c=wi;break;case ys.rotation:c=Ei;break;case ys.translation:case ys.scale:c=Ai;break;default:n.itemSize===1?c=wi:c=Ai;break}let u=s.interpolation!==void 0?dy[s.interpolation]:Os,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let m=new c(l[d]+"."+ys[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=zh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ei?Bh:Mc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vy(i,e,t){let n=e.attributes,s=new mn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new q(l[0],l[1],l[2]),new q(c[0],c[1],c[2])),a.normalized){let u=zh(Qr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new q,l=new q;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){let _=zh(Qr[d.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Sn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Tp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=kh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return bt.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bt.workingColorSpace}" not supported.`),Ii(i,e),vy(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?my(i,e.targets,t):i})}var My=new URL("models/",document.currentScript?.src||document.baseURI),by=new Set(["citadine","course","poidslourd"]);function Gh(i){let e=new Set;i?.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))}),i?.removeFromParent(),e.forEach(t=>t.dispose())}function Sy(i,e){let t=i.name,n=["Steel","Paint","Glass"].includes(t),s=new Gi({name:t,side:i.side,color:t==="Paint"?e:i.color,specular:n?7829367:1513239,shininess:n?58:14,emissive:t==="Tail"?12651016:t==="Light"?1579547:0});return n&&(s.onBeforeCompile=r=>{r.uniforms.coat={value:t==="Glass"?.29:t==="Steel"?.32:.135},r.fragmentShader=`uniform float coat;
`+r.fragmentShader.replace("#include <opaque_fragment>",`
     vec3 r=reflect(-normalize(vViewPosition),normal);
     float skyline=smoothstep(-.09,.22,r.y);
     float panel=smoothstep(.88,.97,cos(11.*r.x+2.*r.y))*smoothstep(.2,.48,r.y);
     vec3 sky=mix(vec3(.015,.021,.033),vec3(.29,.44,.62),skyline);
     float edge=1.-abs(dot(normalize(vViewPosition),normal));
     outgoingLight=mix(outgoingLight,sky+vec3(panel)*.43,coat*(.42+.5*edge));
     #include <opaque_fragment>
   `)}),s}function Ep(){let i,e,t=[],n,s;function r(){e?.abort(),e=null,Gh(i),i=null,t=[],s=null}async function o(a,l,c){if(r(),!by.has(a))return;let u=e=new AbortController;n=performance.now();let h;try{let d=await fetch(new URL(a+".glb",My),{signal:u.signal});if(!d.ok)throw Error(d.status);let f=await d.arrayBuffer();if(u.signal.aborted)return;if(h=(await new vs().parseAsync(f,"")).scene,u.signal.aborted){Gh(h);return}let m=h.children.filter(g=>g.name.startsWith("Wheel"));if(m.length!==(a==="poidslourd"?6:4))throw Error("Essieux incomplets");let _=new Map;h.traverse(g=>{if(!g.isMesh)return;let p=g.material;_.has(p)||_.set(p,Sy(p,l)),g.material=_.get(p)}),_.forEach((g,p)=>p.dispose()),i=h,t=m,s=performance.now()-n,c(h)}catch(d){if(u.signal.aborted)return;Gh(h),i=null,t=[],console.warn("Mod\xE8le de repli",a,d)}}return{select:o,spin(a){for(let l of t)l.rotation.x=-a/l.position.y},stats:()=>({format:i?"glb":"procedural",loadMs:s,wheels:t.length,rotation:t[0]?.rotation.x}),dispose(){r()}}}function Ap({garage:i,scene:e,car:t,mesh:n,tex:s,basic:r,lit:o,batch:a}){let l=new mt,c=new mt;e.add(c,l);let u=new mt;l.add(u),u.add(t);let h=(m,_,g,p,C)=>{let M=n(new ft(g,p),_,m,0,C,0);return M.rotation.x=-Math.PI/2,M},d=r(16777215,s(256,256,m=>{let _=m.createRadialGradient(128,128,34,128,128,128);for(let[g,p]of[[0,"#020611fa"],[.58,"#020611ba"],[1,"#02061100"]])_.addColorStop(g,p);m.fillStyle=_,m.fillRect(0,0,256,256)}));d.transparent=!0,d.depthWrite=!1,h(l,d,3.55,6.35,.014);let f=r(16777215,s(768,768,m=>{m.fillStyle=i?"#37495b":"#676969",m.fillRect(0,0,768,768);let _=29,g=()=>(_=_*16807%2147483647)/2147483647;for(let p=0;p<85e3;p++)m.fillStyle=p%2?"#ffffff1c":"#00000023",m.fillRect(g()*768,g()*768,2,1.4);if(!i){for(let C of[256,504])m.fillStyle="#ece7cf",m.fillRect(C,141,8,486),m.fillStyle="#edb948",m.fillRect(C-16,141,40,9);let p=m.createRadialGradient(384,384,220,384,384,380);p.addColorStop(0,"#000"),p.addColorStop(1,"#0000"),m.globalCompositeOperation="destination-in",m.fillStyle=p,m.fillRect(0,0,768,768)}}));if(!i)f.transparent=!0,h(l,f,10,10,0).renderOrder=-3;else{let m=r(12972031),_=r(16761667),g=o(1978438);e.background=new Ge(1385268),h(c,g,28,28,-.19);let p=r(16777215,s(512,512,M=>{let v=M.createLinearGradient(0,0,0,512);for(let[L,E]of[[0,"#07152b"],[.32,"#456285"],[.9,"#15263b"],[1,"#657f96"]])v.addColorStop(L,E);M.fillStyle=v,M.fillRect(0,0,512,512);for(let L=0;L<512;L+=64)M.fillStyle="#081623",M.fillRect(L,0,3,512);M.fillStyle="#fff",M.fillRect(0,453,512,3),M.fillStyle="#d2edff",M.fillRect(10,45,5,337)}));p.map.repeat.x=8,n(new Qt(10,10,6,64,1,!0),p,c,0,2.8),n(new Qt(3.43,3.51,.18,80),g,l,0,-.1),n(new Fo(3.42,80),f,l).rotation.x=-Math.PI/2;for(let[M,v,L]of[[3.46,-.07,m],[3.22,.005,_],[3.1,.005,m],[4.4,-.18,m],[6,-.18,m]])n(new qo(M-.026,M,100),L,M>4?c:l,0,v).rotation.x=-Math.PI/2;for(let M=0;M<48;M++){let v=M*Math.PI/24;n(new Dn(.035,.01,.12),M%4?m:_,l,3.3*Math.sin(v),0,3.3*Math.cos(v)).rotation.y=v}a(c);let C=new di(12444671,1.6);C.position.set(-4,3,-4),e.add(C)}return{turn:l,mount:u}}function Rp(i,{mesh:e,lit:t,shade:n,batch:s}){let r=new mt,o=new mt,a=new mt,l=t(2241355),c=t(2649270),u=t(13207902),h=t(15220290),d=t(16774879),f=t(16760376),m=t(12175058),_=(E,T,I,x,y,A,B,P)=>{let U=e(new ui(1,16,12),T,E,I,x,y);return U.scale.set(A,B,P),U},g=(E,T,I)=>new q(E,T,I),p=g(0,1,0);function C(E,T,I){E.position.lerpVectors(T,I,.5),E.scale.y=T.distanceTo(I),E.quaternion.setFromUnitVectors(p,I.clone().sub(T).normalize())}function M(E,T,I,x,y){let A=e(new Qt(I*.88,I,1,10),T,E);return x&&C(A,g(...x),g(...y)),A}if(i){for(let y of[-.57,.57]){e(new Kn(.322,.029,9,36),l,o,0,.35,y).rotation.y=Math.PI/2;for(let A=0;A<8;A++){let B=A*Math.PI/4;M(o,m,.006,[0,.35,y],[0,.35+Math.sin(B)*.32,y+Math.cos(B)*.32])}}let E=[0,.35,.57],T=[0,.88,.13],I=[0,.34,0],x=[0,.85,-.44];for(let[y,A]of[[E,T],[E,I],[T,I],[T,x],[I,x],[x,[0,.35,-.57]],[x,[0,1.02,-.48]]])M(o,h,.028,y,A);M(o,l,.027,[-.34,1.02,-.48],[.34,1.02,-.48]),_(o,l,0,.89,.13,.14,.05,.17),_(o,h,0,.78,.42,.06,.045,.04)}e(new ft(2.4,i?3.8:2.1),n,o,.07,.057,.16).rotation.x=-Math.PI/2,s(o),r.add(o),_(a,c,0,.26,0,.207,.335,.15),_(a,u,0,.6,0,.08,.105,.08),_(a,u,0,.74,0,.148,.173,.155),_(a,l,0,.783,.045,.154,.147,.14),_(a,i?f:h,0,.86,0,.176,.107,.194),_(a,i?f:h,0,.83,-.129,.161,.025,.128),_(a,h,0,.285,.148,.175,.229,.095),_(a,f,0,.219,.204,.145,.116,.058),_(a,d,0,.245,.262,.074,.013,.008);for(let E of[-.137,.137])_(a,l,E,.34,.102,.018,.196,.042);s(a),r.add(a);let v=[-1,1].map(E=>({side:E,thigh:M(r,l,.094),shin:M(r,c,.068),foot:_(r,d,0,0,0,.081,.061,.14),sleeve:M(r,c,.072),arm:M(r,u,.049),hand:_(r,u,0,0,0,.056,.06,.057)}));function L(E){let T=E*(i?1.42:4.65),I=(i?.98:.89)+.024*Math.sin(2*T);a.position.set(0,I,i?.13:0),a.rotation.x=i?-.49:-.04,a.rotation.y=.07*Math.cos(T);for(let x of v){let y=x.side,A=T+(y<0?Math.PI:0),B=y*.116,P=i?g(B,.416+.17*Math.sin(A),.17*Math.cos(A)):g(B,.091+.16*Math.max(0,Math.sin(A)),.3*Math.cos(A)),U=g(B,I,i?.13:0),D=U.clone().lerp(P,.5),N=Math.sqrt(Math.max(.003,.438**2-U.distanceToSquared(P)/4));D.addScaledVector(g(0,U.z-P.z,P.y-I).normalize(),N),C(x.thigh,U,D),C(x.shin,D,P),x.foot.position.copy(P),x.foot.position.z-=.055;let w=g(y*.18,I+.416,i?-.09:0),b=g(y*.269,I+.175,i?-.23:-.16*Math.cos(A)),z=i?g(y*.291,1.02,-.48):g(y*.236,I-.041,-.11-.27*Math.cos(A));C(x.sleeve,w,b),C(x.arm,b,z),x.hand.position.copy(z)}}return{root:r,pose:L,bike:i,local:!0}}var ua=new q;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let c=.5*o/(o+a),u=1-ua.angleTo(i)/l;return Math.sign(ua[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ms=class i extends Dn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new q,c=new q,u=new q(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,_=new q,g=.5/o;for(let p=0,C=0;p<h.length;p+=3,C+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),f[C+0]=Qn(_,c,"z","y",r,n),f[C+1]=1-Qn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[C+0]=1-Qn(_,c,"z","y",r,n),f[C+1]=1-Qn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[C+0]=1-Qn(_,c,"x","z",r,e),f[C+1]=Qn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[C+0]=1-Qn(_,c,"x","z",r,e),f[C+1]=1-Qn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[C+0]=1-Qn(_,c,"x","y",r,e),f[C+1]=1-Qn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[C+0]=Qn(_,c,"x","y",r,e),f[C+1]=1-Qn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var eo=new xs,Wh=!1,Cp=[];eo.onStart=()=>Wh=!0;eo.onLoad=()=>{Wh=!1,Cp.splice(0).forEach(i=>i())};var fa=()=>new Promise(i=>Wh?Cp.push(i):i()),Ty=new URL("../../assets/vegetation/",document.currentScript?.src||document.baseURI),da={pine:{file:"veg_sapin_01",ratio:327/512,alpha:.5},birch:{file:"veg_bouleau_01",ratio:292/512,alpha:.45},flowers:{file:"veg_fleurs_sauvages_01",ratio:256/130,alpha:.4}},bs=i=>!!i&&i.map==="europe"&&(i.from==="stockholm"&&i.to==="oslo"||i.from==="oslo"&&i.to==="stockholm"),ha=null;function Ip(i,e=4){if(ha)return ha;let t=new Jn(eo);ha={};for(let[n,s]of Object.entries(da)){let r=new kt({color:16777215,side:wt,alphaTest:s.alpha,visible:!1});t.load(new URL(s.file+".webp",Ty).href,o=>{o.colorSpace=Tt,o.anisotropy=e,r.map=o,r.visible=!0,r.needsUpdate=!0},void 0,()=>{let o=i[n];o&&o.map&&(r.map=o.map,r.alphaTest=o.alphaTest||.5,r.visible=!0,r.needsUpdate=!0)}),ha[n]=r}return ha}function Tc(i,e,t){let n=Math.sin(i*.017+e*1.9+t%97),s=Math.sin(i*.0061+e*.7+t%13);return Math.min(1,Math.max(0,.5+.38*n+.3*s))}var wy=new URL("../../assets/terrain/",document.currentScript?.src||document.baseURI),bc=null;function Ss(i=4){if(bc)return bc;let e=new Jn(eo),t=new Map;function n(o,a){if(!t.has(o)){let c=[];t.set(o,c),e.load(new URL(o+".webp",wy).href,u=>{u.colorSpace=Tt,u.wrapS=u.wrapT=$t,u.anisotropy=i,t.set(o,u),c.forEach(h=>h(u))},void 0,()=>c.forEach(u=>u(null)))}let l=t.get(o);Array.isArray(l)?l.push(a):a(l)}function s(o,a,l,c=!1){let u=new(c?hn:kt)({color:l,side:wt});return n(o,h=>{h&&(u.map=h,u.color.setHex(a),u.needsUpdate=!0)}),u}function r(o,a,l=!0,c=16777215){let u=new kt({color:c,side:wt,alphaTest:a,visible:!1,polygonOffset:l,polygonOffsetFactor:-1,polygonOffsetUnits:-4});return n(o,h=>{h&&(u.map=h,u.visible=!0,u.needsUpdate=!0)}),u}return bc={meadow:s("herbe",16777215,6261300),gravel:s("gravier",11643028,9077363),concrete:s("beton",16777215,9276810,!0),concreteDark:s("beton",9211024,6184544,!0),rock:s("roche",16777215,8222833,!0),edgeGravel:r("bord",.35,!0,11643028),edgeGrass:r("lisiere",.35),tufts:r("touffes",.4,!1)},bc}var gi={from:812,to:884,top:10};function Pp(i){let e=i<gi.from?gi.from-i:i>gi.to?i-gi.to:0;if(e>=44)return 0;let t=1-e/44;return t*t*(3-2*t)}function pa(i,e,t,n,s=4){let r=i.geometry.attributes.uv,o=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let a=0;a<6;a++)for(let l=0;l<4;l++){let c=a*4+l;r.setXY(c,r.getX(c)*o[a][0]/s,r.getY(c)*o[a][1]/s)}return i}var Ey=new URL("../../assets/architecture/",document.currentScript?.src||document.baseURI),Sc=null;function Lp(i=2){if(Sc)return Sc;let e=new Jn(eo);function t(s,r,o=16777215){let a=new hn({color:r});return e.load(new URL(s+".webp",Ey).href,l=>{l.colorSpace=Tt,l.wrapS=l.wrapT=$t,l.anisotropy=i,a.map=l,a.color.setHex(o),a.needsUpdate=!0}),a}let n=s=>new hn({color:s});return Sc={walls:[{m:t("falun",8666159),size:2.6},{m:t("blanc",14144712),size:2.2},{m:t("ocre",13278034),size:2.6},{m:t("naturel",7823949),size:2.4}],roofs:[{m:t("toit_noir",4342596),size:2.4},{m:t("toit_rouge",8999485),size:2.4}],stone:{m:t("pierre",8683639),size:2.2},render:{m:t("enduit",15131611),size:3},trim:n(15921126),glass:n(2832968)},Sc}function Dp(i,e){let t=i.attributes.uv;for(let n=0;n<t.count;n++)t.setXY(n,t.getX(n)/e,t.getY(n)/e);return i}var Ay=new URL("../../assets/water/",document.currentScript?.src||document.baseURI),Ji=null,Ry=new Ge(16777215),Hh={day:new Ge(15003377),night:new Ge(2306634),rain:new Ge(11187384)};function Xh(i=4){if(Ji)return Ji;let e=new Jn(eo);function t(r,o,a,l=!0){return e.load(new URL(r+".webp",Ay).href,c=>{c.colorSpace=Tt,l&&(c.wrapS=c.wrapT=$t),c.anisotropy=i,o.map=c,a!=null&&o.color.setHex(a),o.visible=!0,o.needsUpdate=!0},void 0,void 0),o}let n=(r,o,a)=>t(r,new kt({color:o,side:wt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-a}),16777215),s=t("eau_lac",new kt({color:6125184,transparent:!0,opacity:.9,side:wt}),null);return Ji={water:s,wetSand:n("sable_humide",10391934,2),gravel:n("berge_gravier",5985872,4),rock:n("berge_roche",7040100,6),reeds:t("roseaux",new kt({color:14212296,side:wt,alphaTest:.45,visible:!1}),null,!1),update(r,o={}){let a=o.darkness||0,l=o.cloud||0,c=o.rain||0;s.map&&s.map.offset.set(r*.006%1,r*(.018+.02*c)%1),s.color.copy(Hh.day).lerp(Hh.rain,Math.max(c,l*.5)).lerp(Hh.night,a*.85);let u=1-.5*a-.18*l;for(let h of[Ji.wetSand,Ji.gravel,Ji.rock,Ji.reeds])h.color.copy(h.map?Ry:h.userData.average||=h.color.clone()).multiplyScalar(h===Ji.reeds?.85*u:u)}},Ji}var Cy=new URL("models/trafic/",document.currentScript?.src||document.baseURI),Iy=["fourgon","citadine","monospace","berline","pickup","camionnette"],Py=null;function Ly(i){let e=new Map,t=new vs,n=s=>{if(s.map)return new hn({map:s.map,side:wt});let r=s.color.getHex();return e.has(r)||e.set(r,new hn({color:s.color,side:wt})),e.get(r)};return Promise.all(Iy.map(s=>t.loadAsync(new URL(s+".glb",Cy).href).then(r=>{let o=r.scene;return o.traverse(a=>{if(!a.isMesh)return;let l=a.material,c=l.map?.image;if(i&&c?.width>i){let u=document.createElement("canvas");u.width=u.height=i;let h=u.getContext("2d");h&&(h.drawImage(c,0,0,i,i),l.map.image=u,l.map.needsUpdate=!0)}a.material=n(l),(a.material.map!==l.map||!l.map)&&l.dispose()}),o}).catch(r=>(console.warn("Trafic : mod\xE8le de repli",s,r),null))))}function Up({textureLimit:i,scene:e,mesh:t,box:n,batch:s,lit:r,basic:o,X:a,Y:l,yaw:c,shade:u}){let h=r(1647409),d=o(3491928),f=o(16774847),m=o(16724521),_=[13884127,2315929,16760118,11870776,2774099,15066843].map((v,L)=>{let E=new mt,T=r(v),I=L===5||L===0,x=(y,A,B,P,U,D,N)=>t(new Ms(P,U,D,1,N),y,E,0,A,B);x(T,.66,0,1.88,.82,4.2,.19),x(d,1.19,.18,1.72,I?1.06:.68,I?3.62:2.81,.29),x(T,I?1.8:1.52,.23,1.67,.18,I?3.4:2.23,.09),I&&x(T,1.38,.88,1.8,1.13,2.4,.11);for(let y of[-1,1]){for(let A of[-1.34,1.34])t(new Qt(.34,.34,.23,12),h,E,y*.87,.34,A).rotation.z=Math.PI/2;n(E,f,y*.61,.75,-2.1,.48,.14,.05),n(E,m,y*.61,.75,2.1,.48,.17,.05)}return n(E,h,0,.49,-2.11,.94,.18,.04),t(new ft(5,8),u,E,0,.09,0).rotation.x=-Math.PI/2,s(E),e.add(E),E}),g=_.map(v=>v.children.filter(L=>L.material!==u)),p=null;function C(v){v.forEach((L,E)=>{if(!L)return;if(L.userData.lights)return _[E].add(L),void(_[E].userData.model=L);let T=new mn().setFromObject(L),I=T.max.x-T.min.x,x=T.max.y-T.min.y,y=[],A=T.min.y+x*.42,B=T.min.y+x*.54,P=new q,U=T.max.z,D=T.min.z;L.updateMatrixWorld(!0),L.traverse(N=>{if(!N.isMesh)return;let w=N.geometry.attributes.position;for(let b=0;b<w.count;b++)P.fromBufferAttribute(w,b).applyMatrix4(N.matrixWorld),!(P.y<A||P.y>B||Math.abs(P.x)<I*.12||Math.abs(P.x)>I*.3)&&(U=Math.min(U,P.z),D=Math.max(D,P.z))});for(let[N,w,b]of[[f,U-.015,Math.PI],[m,D+.015,0]])for(let z of[-1,1]){let V=t(new ft(.24,.08),N,L,z*I*.22,(A+B)/2,w);V.rotation.y=b,V.visible=!1,y.push(V)}L.userData.lights=y,L.visible=!1,_[E].add(L),_[E].userData.model=L})}let M=_.map(()=>null);return(v,L,E={},T)=>{if(T){let x=T.filter(y=>y.s>v-12&&y.s<v+235&&y.s<1490).sort((y,A)=>y.s-A.s).slice(0,_.length);for(let y=0;y<M.length;y++)x.includes(M[y])||(M[y]=null);for(let y of x)M.includes(y)||(M[M.indexOf(null)]=y)}else M.fill(null);let I=bs(L);I&&!p&&(p=new Promise(x=>setTimeout(x)).then(fa).then(()=>Py||=Ly(i?.())).then(C)),_.forEach((x,y)=>{let A=x.userData.model,B=!!(I&&A);if(A&&A.visible!==B){A.visible=B;for(let D of g[y])D.visible=!B}if(B)for(let D of A.userData.lights)D.visible=!!(E.night||E.tunnel);if(T){let D=M[y];if(x.visible=!!D,!D)return;let N=D.s,w=(a(N+1)-a(N-1))/2;x.position.set(a(N)+D.u,l(N)+D.rise+.05,-N),x.rotation.set((l(N+1)-l(N-1))*.5*D.ts,Math.atan2(-w*D.ts-D.tu,D.ts),0,"YXZ");return}let P=y<4,U=P?v+((y*104+L.seed%83+52-1.83*v)%416+416)%416-20:v+58+(y-4)*105+19*Math.sin(v/115+y);x.visible=L.map!=="alsace"&&U-v<235&&U<1490,x.visible&&(x.position.set(a(U)+(P?-1.84:1.82),l(U)+.05,-U),x.rotation.set((l(U+1)-l(U-1))*(P?-.5:.5),c(U)+(P?Math.PI:0),0,"YXZ"))})}}function Np({mesh:i,box:e,basic:t,lit:n,tex:s,signs:r,X:o,Y:a,ground:l,waterLevel:c,yaw:u,pilotInfra:h=()=>null,lanes:d=()=>null,tunnelStart:f=()=>812,paved:m=()=>!1}){let _=n(8556956),g=n(12236200),p=n(3622231),C=t(16774588),M=n(1397635),v=n(13055271),L=t(16446167),E=n(6842726);function T(x,y,A,B,P,U,D,N){let w=t(16777215,s(512,128,b=>{b.fillStyle=N,b.fillRect(0,0,512,128),b.strokeStyle="#fff",b.lineWidth=7,b.strokeRect(7,7,498,114),b.fillStyle="#fff",b.font="bold 80px sans-serif",b.textAlign="center",b.fillText(y,256,92,470)}));r.add(w),i(new ft(U,D),w,x,A,B,P)}function I(x,y,A,B,P=!1){let U=new mt;x.add(U);let D=d(),N=D?y===383&&!P?14:D.edge(y)-4:0;U.position.set(o(y)+N,a(y),-y),U.rotation.y=P?0:u(y),U.rotation.x=(a(y+2)-a(y-2))/4;let w=A==="station",b=A==="peage",z=w?"STATION":b?"P\xC9AGE":"P   PARKING",V=P?38:12;if(!m()){let F=[],W=[],re=[];for(let xe=-V;xe<=V;xe+=2){let ie=F.length/3;for(let he of[4,16])F.push(o(y+xe)+he,a(y+xe)+.052,-y-xe),re.push(he,xe);ie&&W.push(ie-2,ie-1,ie,ie-1,ie+1,ie)}let oe=new St;oe.setAttribute("position",new Qe(F,3)),oe.setAttribute("uv",new Qe(re,2)),oe.setIndex(W),oe.computeVertexNormals(),i(oe,E,x)}for(let F=0;F<6;F++)e(U,L,12,.07,10-F*4,6,.02,.1);if(w||b){let F=b?D?10:0:10,W=b?11:10;e(U,w?v:M,F,5.95,0,W,.64,9),e(U,L,F,5.67,0,W+.03,.09,9.04);for(let re of[-1,1]){let oe=b?F+re*4.85:10;e(U,g,oe,2.8,re*3,.38,5.6,.38),e(U,C,F+re*2,5.6,0,1.3,.07,5),e(U,w?v:M,oe,1,re*3,b?1.32:1.1,2,1.5),e(U,p,oe,1.54,re*3,b?1.35:1.14,.63,1.52),e(U,L,oe,1.56,re*3+.78,.77,.34,.05)}T(U,z,F,6.3,4.55,5,1.16,w?"#b32c20":"#11558b")}else for(let F of[-1,1]){e(U,M,12,.69,F*6,4,.83,1.94),e(U,p,12,1.3,F*6,2.61,.62,1.81);for(let W of[10.7,13.3])i(new Qt(.38,.38,2,12),p,U,W,.4,F*6).rotation.x=Math.PI/2}if(P){e(U,_,13.8,1.55,10,.12,3.1,.12),T(U,z,13.8,3.2,10,3.2,.9,"#12548c");return}e(U,_,5.6,1.55,8,.12,3.1,.12),T(U,B?"ARRIV\xC9E":z,5.6,3.2,8,2.85,.85,"#12548c")}return function(y,A,B,P){let U=P.map==="alsace";P.pump!=null&&A===Math.floor(P.pump/100)*100&&I(y,P.pump,"station",!1,!0);for(let w of[375,750,1125,1500])A===Math.floor((w+8)/100)*100&&(!U&&["peage","parking"].includes(P.game)?I(y,w+8,P.game,w===1500):w===1500&&T(y,P.b.name,o(w+8)+(d()?.edge(w+8)??3.6),a(w+8)+2.5,-w-8,3.8,1,"#117057"));if(!d()&&(A===100||A===1e3)){let w=A+56,b=new mt;y.add(b),b.position.set(o(w),a(w),-w),b.rotation.y=u(w),m()||e(b,E,-12,.014,0,16,.05,5.8);for(let z=0;z<4;z++)e(b,L,-5.7,.055,z*1.3-2,.35,.03,.69);e(b,_,-5,1.48,5,.12,3,.12),T(b,U?"\u2190 Parc":"\u2190 Centre",-5,3,5,2.76,.81,"#155185")}let D=h(P),N=(w,b,z,V,F,W,re,oe)=>{let xe=e(w,D?b===p?D.concreteDark:D.concrete:b,z,V,F,W,re,oe);return D&&D.tile(xe,W,re,oe,3),xe};if(A===500){let w=A+48,b=a(w);for(let z of[-1,1]){N(y,g,o(w)+z*(d()?d().edge(w,z)+3:7),b+2,-w,2.5,10,7),e(y,_,o(w),b+9,-w+z*4.4,108,.18,.19);for(let V=-43;V<44;V+=3)e(y,_,o(w)+V,b+8.37,-w+z*4.4,.13,1.29,.13)}N(y,g,o(w),b+7,-w,108,1.5,9),N(y,p,o(w),b+6.32,-w,95,.5,6),T(y,P.road||"\u2191",o(w),b+7,-w+4.54,5.7,1.37,"#12684f")}if(A===Math.floor(f()/100)*100&&!U)for(let w=f();w<f()+72;w+=4){let b=new mt;y.add(b),b.position.set(o(w),a(w),-w),b.rotation.order="YXZ",b.rotation.y=u(w),b.rotation.x=(a(w+2)-a(w-2))/4;for(let z of[-1,1])N(b,g,z*5.61,1.45,0,1,6,5.6),e(b,L,z*5.08,1.26,0,.08,.19,5.6),N(b,p,z*4.46,5.45,0,1.4,4,5.6).rotation.z=z*.72,w%12===0&&e(b,C,z*3.22,5.57,0,.26,.23,2.4);N(b,g,0,7.24,0,8.5,1.88,5.6)}if(B.kind==="coast")for(let w=0;w<3;w++){let b=A+18+w*28,z=o(b)+P.side*(38+w*22),V=c?.(b)??l(b,P.side*40);e(y,M,z,V+.48,-b,5,1,1.6),e(y,_,z,V+4,-b,.08,8,.08);let F=new ci;F.moveTo(0,1),F.lineTo(0,8),F.lineTo(3,1),i(new gs(F),L,y,z,V,-b)}}}function Fp({scene:i,sky:e,sun:t,ambient:n,road:s,terrain:r,rnd:o}){let a=[];for(let C=0;C<460;C++){let M=o()*26-13,v=o()*26,L=3-o()*28;a.push(M,v,L,M+.034,v-.42,L+.05)}let l=new St;l.setAttribute("position",new Qe(a,3));let c=new Vs(l,new ms({color:14806271,transparent:!0,opacity:.46,depthWrite:!1}));i.add(c);let u=new Ge(16756605),h=new Ge(2702696),d=new Ge(16777215),f=new Ge(8690075),m=new Ge(9478055),_={value:0};s.onBeforeCompile=C=>{C.uniforms.beam=_,C.fragmentShader=`uniform float beam;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
      float cone = smoothstep(0.06,0.22,vMapUv.x)*(1.0-smoothstep(0.9,1.0,vMapUv.x));
      outgoingLight += vec3(.105,.092,.066)*cone*beam*(1.0-smoothstep(6.0,45.0,gl_FragCoord.z/gl_FragCoord.w));
      #include <opaque_fragment>
    `)};let g={darkness:0,cloud:0,rain:0},p=(C,M,v,L=0)=>{let E=C/1500,T=M.map==="alsace",I=Math.cos(E*Math.PI*2),x=fn.smoothstep(-I,.06,.93),y=1-fn.smoothstep(Math.abs(I+.15),.01,.57),A=M.parts[Math.min(14,Math.floor(C/100))].zone,B=(M.seed%4+Math.floor((C+85)/475))%4,P=Math.min(1,Math.abs((C+85)%475-237.5)<157?1:(237.5-Math.abs((C+85)%475-237.5))/80),U=B?P:0,D=!T&&C-L>=810&&C-L<883,N=B===3?P:0;c.visible=B===2&&!D&&P>.02,c.material.opacity=.45*P,c.position.copy(v.position),c.position.y-=8+C*.64%8;let w=D?.73:0;t.intensity=2.1*(1-.83*x)*(1-.66*U)*(1-w),t.color.setHex(16772548).lerp(u,y),t.position.x=-6+E*12,n.intensity=1.94-.84*x-.22*U,n.color.copy(d).lerp(h,x*.56),e.material.color.copy(d).lerp(u,y*.69).lerp(m,U*.65).lerp(h,x),i.fog.color.copy(f).lerp(u,y*.38).lerp(m,U).lerp(h,x),i.fog.density=.0044+.0016*U+.005*N+(A==="alpes"?7e-4:0);for(let b of r)b.color.copy(b.userData.dayColor||=b.color.clone()).multiplyScalar(1-.55*x-.2*U);return s.color.copy(d).multiplyScalar(1-.58*x-.31*U),_.value=Math.max(x,w),g.darkness=x,g.cloud=U,g.dusk=y,g.fog=N,g.shelter=T?0:fn.smoothstep(C-L,805,814)*(1-fn.smoothstep(C-L,878,888)),g.rain=B===2?P:0,{weather:["soleil","nuages","pluie","brouillard"][B],night:x>.5,tunnel:D}};return p.light=g,p}var Dy={course:{body:[[-2.25,.68,.44,.49],[-2.08,.91,.59,.56],[-1.42,1.02,.81,.65],[-.9,.97,.72,.72],[.18,.92,.72,.75],[.86,1.01,.8,.82],[1.44,1.06,.92,.83],[2.06,1,.85,.82],[2.22,.91,.76,.76]],roof:[[-1.14,.83,.68],[-.37,.7,1.17],[-.12,.69,1.23],[.52,.68,1.22],[1.34,.74,.85]],belt:.71},porsche:{body:[[-2.24,.68,.45,.48],[-2.04,.91,.71,.56],[-1.52,1,.88,.62],[-.95,.94,.79,.78],[.25,.93,.8,.79],[1.38,1.04,.93,.87],[1.85,.99,.86,.85],[2.2,.83,.72,.76]],roof:[[-1.05,.82,.74],[-.45,.73,1.19],[.04,.7,1.34],[.49,.71,1.33],[.91,.73,1.24],[1.69,.79,.83]],belt:.77},police:{body:[[-2.17,.82,.83,.86],[-1.98,.96,.93,.92],[-1.18,.99,1,.99],[.65,.98,1.03,1.02],[1.61,1,1.13,1.1],[2.16,.9,1.02,1.01]],roof:[[-1.24,.86,.98],[-.42,.77,1.53],[-.17,.76,1.56],[1.25,.77,1.54],[1.86,.88,1.05]],belt:1},taxi:{body:[[-2.23,.81,.76,.83],[-1.97,.94,.91,.91],[-1,.97,.98,.98],[1.07,.97,1,1],[1.68,.97,1.02,1.02],[2.22,.86,.94,.96]],roof:[[-1.17,.85,.98],[-.43,.74,1.49],[.01,.73,1.54],[.87,.74,1.51],[1.63,.85,1]],belt:.97},quatrequatre:{body:[[-2.1,.94,1.12,1.12],[-1.9,1,1.16,1.2],[-.81,1,1.18,1.19],[1.84,1,1.18,1.19],[2.05,.95,1.18,1.17]],roof:[[-.93,.89,1.18],[-.54,.87,1.83],[1.8,.87,1.83],[2,.89,1.18]],belt:1.16}};function Op(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,mesh:a,root:l,piece:c,tube:u,color:h,blue:d,amber:f,ivory:m,label:_,plate:g,shade:p,basic:C,tex:M}=e,v=i==="course",L=i==="porsche",E=v||L,T=i==="quatrequatre",I=i==="police",x=i==="taxi",y=C(16776160),A=h(3159875),B=(F,W,...re)=>a(new Vi(new Ti(re.map(oe=>new q(...oe))),Math.max(4,re.length*3),W,5),F,l),P=(F,W,re,oe,xe,ie,he)=>{let Se=a(new ui(1,16,10),F,l,W,re,oe);return Se.scale.set(xe,ie,he),Se},{body:U,roof:D,belt:N}=Dy[i]||{belt:1.05},w=U?.[0][0]??-2.2,b=U?.at(-1)[0]??2.23;function z(F,W){let re=new St,oe=[],xe=[],ie=[],he=F[0].length;F.forEach((Se,Oe)=>Se.forEach(([Te,nt,xt],Z)=>{oe.push(Te,nt,xt),ie.push(Oe/(F.length-1),(nt-N)/.65);let we=Oe*he+Z,me=Oe*he+(Z+1)%he;Oe&&xe.push(we-he,we,me,me,me-he,we-he)}));for(let Se=1;Se<he-1;Se++){let Oe=oe.length/3-he;xe.push(0,Se,Se+1,Oe,Oe+Se+1,Oe+Se)}re.setAttribute("position",new Qe(oe,3)),re.setAttribute("uv",new Qe(ie,2)),re.setIndex(xe),re.computeVertexNormals(),a(re,W,l)}if(U){z(U.map(([W,re,oe,xe])=>{let ie=[[0,xe],[re*.67,xe],[re*.88,oe],[re*.98,oe-.045],[re,oe-.14],[re*.978,.35],[re*.91,.2],[0,.2]];return ie.concat(ie.slice(1,-1).reverse().map(([he,Se])=>[-he,Se])).map(([he,Se])=>[he,Se,W])}),t),z(D.map(([W,re,oe])=>[[-.882,N-.08,W],[-re,oe-.05,W],[0,oe,W],[re,oe-.05,W],[.882,N-.08,W]]),n);let F=D.slice(1,-1);z(F.map(([W,re,oe])=>[[-re-.02,oe-.065,W],[-re,oe+.006,W],[0,oe+.045,W],[re,oe+.006,W],[re+.02,oe-.065,W],[0,oe-.045,W]]),t),a(new ft(5,8),p,l,0,.035,0).rotation.x=-Math.PI/2,a(new ft(.56,.13),g,l,0,.43,b+.014),c(s,0,.245,b,1.75,.12,.1);for(let W of[-1,1]){let re=D.map(([oe,xe,ie])=>[W*xe,ie-.045,oe]);B(t,.046,...re),B(t,E?.06:.095,re.at(-2),[W*.87,N+.04,D.at(-1)[0]]),c(o,W*.64,N-.135,b,.43,.105,.065),B(s,.032,[W*.84,N+.08,-.64],[W*1.1,N+.14,-.59]),P(t,W*1.11,N+.16,-.59,.145,.075,.096)}}let V=v?.33:L?.36:T?.86:I?.62:x?.63:.65;if(c(s,0,.235,w,1.77,.092,.13),c(s,0,V,w,v?1.18:L?.84:T?1.06:I?1.23:x?.86:.99,E?.18:.39,.085),T){for(let F=-3;F<=3;F++)c(t,F*.145,.86,w-.05,.055,.39,.026);u(s,0,1.03,2.2,.45,.32).rotation.x=Math.PI/2,u(r,0,1.03,2.37,.27,.04).rotation.x=Math.PI/2;for(let F of[-.35,.61,1.58])c(s,0,1.92,F,1.87,.075,.085)}else{for(let F=-1;F<=1;F++)c(E?A:r,0,V+F*(E?.04:.088),w-.048,E?.72:.81,.015,.017);E||(c(r,0,V,w-.075,.151,.151,.049).rotation.z=x?0:Math.PI/4)}if(v){c(s,0,.64,2.23,1.81,.22,.05);for(let F=0;F<6;F++)c(s,0,.85,1.43+F*.085,.99,.055,.04);c(t,0,.85,2.1,1.97,.052,.17)}if(L&&c(o,0,.69,2.22,1.62,.052,.035),x&&(c(f,0,1.69,.12,.68,.22,.28),_("TAXI",0,1.69,.265,.61,.17,"#a56508"),_("TAXI",0,1.69,-.025,.61,.17,"#a56508").rotation.y=Math.PI),I){c(s,0,1.64,.11,1.45,.06,.26);for(let W of[-1,1])c(d,W*.47,1.725,.11,.48,.14,.24);_("POLICE",0,.83,2.2,1.1,.23,"#133877"),c(d,0,.976,-1.62,1.26,.017,.61).rotation.x=-.082;let F=_("POLICE",0,1.006,-1.62,1.08,.32,"#133877");F.rotation.order="YXZ",F.rotation.y=Math.PI,F.rotation.x=-1.49}for(let F of[-1,1]){if(L||T){let oe=L?-2.045:w;L&&(P(t,F*.723,.687,oe+.235,.211,.139,.318).rotation.x=.29),P(s,F*.73,.85-(L?.114:0),oe,.174,.154,.086).rotation.x=L?.62:0,P(y,F*.73,.85-(L?.091:0),oe-.043,.141,.129,.072).rotation.x=L?.62:0}else if(v){P(s,F*.75,.59,-1.95,.122,.07,.35).rotation.x=-.32,B(y,.026,[F*.66,.55,-2.16],[F*.79,.645,-1.94],[F*.84,.71,-1.74]);for(let oe of[.58,.83])P(o,F*oe,.665,2.264,.098,.094,.035);P(s,F*.963,.595,.72,.066,.148,.315).rotation.x=-.39,B(t,.032,[F*.965,.395,.38],[F*1.011,.545,.77],[F*1.025,.755,.992])}else if(B(s,.086,[F*.39,.79,w-.042],[F*.768,.806,w+.012],[F*.945,.87,w+.244]),B(y,.038,[F*.398,.79,w-.124],[F*.758,.815,w-.062],[F*.93,.898,w+.157]),I)for(let oe=0;oe<3;oe++)c(y,F*(.63+oe*.075),.653,w-.063,.031,.27,.027).rotation.z=-F*.19,c(o,F*(.59+oe*.096),.912,b+.047,.058,.176,.039).rotation.z=-F*.2;c(s,F*.718,.394,w+.016,.322,.194,.11),E&&P(s,F*.72,.305,b+.053,.143,.078,.073);let W=U?T?1.008:v?.946:L?.95:.987:1.002;c(s,F*W,.287,0,.088,.093,2.12);let re=E?.54:.17;B(s,.035,[F*.89,N,re],[F*(T?.88:.747),T?1.82:E?1.205:1.5,re-.095]);for(let oe of E?[.53]:[.16,1])c(r,F*W,N-.16,oe-.17,.057,.046,.2),B(A,.009,[F*W,N-.094,oe],[F*W,.598,oe],[F*(W-.02),.34,oe-.09]);if(I||x){let oe=C(16777215,M(512,96,xe=>{xe.fillStyle=I?"#123776":"#f5bb18",xe.fillRect(0,0,512,96),xe.fillStyle=I?"white":"#15191f",xe.font="900 italic 71px sans-serif",xe.textAlign="center",xe.fillText(I?"POLICE":"TAXI",256,74);for(let ie=0;ie<4;ie++)xe.fillStyle=I?["#0c69b6","white","#ea2538","#0c69b6"][ie]:"#15191f",xe.fillRect(10+ie*22,0,21,96),xe.fillRect(411+ie*22,0,21,96)}));a(new ft(2.07,.367),oe,l,F*1.004,.692,0).rotation.y=F*Math.PI/2}}}var qh=4.7,wc="#73d700",Uy="#5aa800";var Ec="#ff6900";function Bp(i,e,t){let{paint:n,glass:s,black:r,chrome:o,led:a,plate:l,shade:c,mesh:u,basic:h,tex:d}=i,f=qh,m=2.46,_=m/2,g=-f,p=f,C=.5,M=.62,v=[g+2.05,p-2.35,p-1.2],L=.42,E=1.12,T=2.02,I=3.14,x=3.45,y=h(16777215,d(256,64,(se,Ee,ue)=>{let k=se.createLinearGradient(0,0,0,ue);k.addColorStop(0,"#2a3540"),k.addColorStop(.35,"#0d1319"),k.addColorStop(1,"#06090c"),se.fillStyle=k,se.fillRect(0,0,Ee,ue),se.fillStyle="rgba(255,255,255,0.06)";for(let S=20;S<Ee;S+=90)se.beginPath(),se.moveTo(S,0),se.lineTo(S+30,0),se.lineTo(S+10,ue),se.lineTo(S-20,ue),se.closePath(),se.fill()})),A=n,B=t(8839199),P=t(791064),U=t(1118999),D=t(13094097),N=t(6120813),w=t(16738560),b=h(16054527),z=h(16753178),V=(se,Ee,ue,k,S,H,X,j=.04,ne=e)=>u(new Ms(S,H,X,2,j),se,ne,Ee,ue,k),F=(se,Ee,ue,k,S,H,X=0)=>{let j=u(new ft(S,H),se,e,Ee,ue,k);return j.rotation.y=X,j},W=(se,Ee,ue,k,S,H,X=32)=>{let j=u(new Qt(S,S,H,X),se,e,Ee,ue,k);return j.rotation.z=Math.PI/2,j};V(A,0,(E+x)/2,0,m,x-E,2*f,.3);let re=E-L+.04,oe=(E+L)/2-.02,xe=[[g,v[0]-M],[v[0]+M,v[1]-M],[v[2]+M,p]];for(let[se,Ee]of xe)V(A,0,oe,(se+Ee)/2,m-.02,re,Ee-se,.12);V(r,0,.78,0,m-.3,.72,2*f-.4,.05),V(B,0,x+.1,.35,2.04,.26,2*f-2.2,.12),V(B,0,x-.02,g+.55,2.2,.16,.9,.08);let ie=4.45,he=L,Se=T,Oe=1e3/(2*ie),Te=Math.round((Se-he)*Oe);function nt(se,Ee){return d(1e3,Te,(ue,k,S)=>{let H=Ae=>(se?ie-Ae:Ae+ie)*Oe,X=Ae=>(Se-Ae)*Oe;ue.fillStyle=wc,ue.fillRect(0,0,k,S),ue.fillStyle=Uy,ue.fillRect(0,X(L+.09),k,S),ue.strokeStyle="rgba(20,60,0,0.55)",ue.lineWidth=3;let j=3,ne=v[0]+M+.25,Ce=v[1]-M-.25,Re=(Ce-ne)/j;for(let Ae=0;Ae<j;Ae++){let ve=ne+Ae*Re+.06,Ie=ne+(Ae+1)*Re-.06,Xe=Math.min(H(ve),H(Ie));ue.beginPath(),ue.roundRect(Xe,X(1.32),Math.abs(H(Ie)-H(ve)),X(L+.14)-X(1.32),10),ue.stroke(),ue.fillStyle="rgba(20,60,0,0.5)",ue.fillRect(Xe+Math.abs(H(Ie)-H(ve))/2-14,X(.78),28,6)}ue.fillStyle=Ec,ue.beginPath(),ue.moveTo(H(g+.1),X(1.3)),ue.quadraticCurveTo(H(g+1.3),X(1.05),H(v[0]-M-.05),X(.5)),ue.lineTo(H(v[0]-M-.05),X(L)),ue.lineTo(H(g+.1),X(L)),ue.closePath(),ue.fill();let Fe=(Ae,ve)=>{let Ie=(qe,Me)=>[H(Ae+qe),X(Me)],Xe=[Ie(-.6*ve,2),Ie(-.05*ve,2),Ie(.42*ve,1.3),Ie(.66*ve,1.5),Ie(.7*ve,.84),Ie(.04*ve,.9),Ie(.22*ve,1.1),Ie(-.28*ve,1.72)];ue.beginPath(),Xe.forEach(([qe,Me],et)=>et?ue.lineTo(qe,Me):ue.moveTo(qe,Me)),ue.closePath(),ue.fill()};if(Fe(v[1]-.15,-1),Fe(v[1]+.75,-1),ue.strokeStyle="#ffffff",ue.lineWidth=6,ue.beginPath(),ue.moveTo(H(v[0]+M+.35),X(L+.12)),ue.quadraticCurveTo(H(v[0]+.1),X(1.62),H(g+1.42),X(1.96)),ue.stroke(),Ee){let Ae=g+.32,ve=g+1.27,Ie=Math.min(H(Ae),H(ve)),Xe=Math.abs(H(ve)-H(Ae));ue.fillStyle=wc,ue.fillRect(Ie,X(1.45),Xe,X(L+.12)-X(1.45)),ue.fillStyle=Ec,ue.beginPath(),ue.moveTo(Ie,X(L+.12)),ue.lineTo(Ie+Xe,X(L+.12)),ue.lineTo(Ie+Xe,X(.8)),ue.quadraticCurveTo(Ie+Xe*.5,X(.92),Ie,X(1.22)),ue.closePath(),ue.fill(),ue.strokeStyle="rgba(10,25,0,0.8)",ue.lineWidth=4,ue.strokeRect(Ie,2,Xe,X(L+.12)-2),ue.beginPath(),ue.moveTo(Ie+Xe/2,2),ue.lineTo(Ie+Xe/2,X(L+.12)),ue.stroke()}ue.fillStyle="#ffffff",ue.font="900 92px Arial, Helvetica, sans-serif",ue.textBaseline="alphabetic",ue.textAlign="center",ue.fillText("FLIXBUS",H(-.65),X(1.36),440),ue.globalCompositeOperation="destination-out";for(let Ae of v)ue.beginPath(),ue.arc(H(Ae),X(C),M*Oe,0,Math.PI*2),ue.fill();v[2]-v[1]<2*M+.4&&ue.fillRect(H(v[1])<H(v[2])?H(v[1]):H(v[2]),X(C),Math.abs(H(v[2])-H(v[1])),S),ue.globalCompositeOperation="source-over"})}let xt=(se,Ee)=>{let ue=h(16777215,nt(se,Ee));return ue.transparent=!1,ue.alphaTest=.5,ue},Z=Se-he,we=(Se+he)/2;F(xt(!0,!0),_+.012,we,0,2*ie,Z,Math.PI/2),F(xt(!1,!1),-_-.012,we,0,2*ie,Z,-Math.PI/2);for(let se of[-1,1]){let Ee=se*(_+.014);F(y,Ee,(T+I)/2,.02,2*ie-.12,I-T,se*Math.PI/2),V(D,se*(_+.012),T-.015,.02,.012,.03,2*ie-.12,.005)}F(P,_+.016,(1.45+T)/2,g+.795,.9,T-1.45,Math.PI/2);let me=g-.012,_e=F(s,0,2.38,me-.05,m-.16,1.66,Math.PI);_e.rotation.x=.05,V(r,0,1.53,me+.01,m-.1,.06,.06,.02);let ge=h(16777215,d(512,96,se=>{se.fillStyle="#06090d",se.fillRect(0,0,512,96),se.fillStyle="#ff8a1c",se.font="bold 70px 'Courier New', monospace",se.textAlign="center",se.fillText("PARIS",256,74,480)}));F(ge,0,3.04,me-.075,1.25,.24,Math.PI);let ke=h(16777215,d(512,256,(se,Ee,ue)=>{se.fillStyle=wc,se.fillRect(0,0,Ee,ue),se.fillStyle=Ec;for(let k of[0,1]){se.beginPath();let S=k?Ee:0,H=k?-1:1;se.moveTo(S,ue*.25),se.quadraticCurveTo(S+H*Ee*.08,ue*.8,S+H*Ee*.26,ue),se.lineTo(S,ue),se.closePath(),se.fill()}se.fillStyle="#ffffff",se.font="900 54px Arial, Helvetica, sans-serif",se.textAlign="center",se.fillText("FLIXBUS",Ee/2,ue*.3,300),se.fillStyle="#141a20",se.beginPath(),se.roundRect(Ee*.3,ue*.6,Ee*.4,ue*.16,14),se.fill(),se.fillStyle="#2b333b";for(let k=0;k<3;k++)se.fillRect(Ee*.32,ue*(.63+k*.04),Ee*.36,4)}));F(ke,0,(1.5+L)/2,me,m-.22,1.5-L,Math.PI);for(let se of[-1,1])V(r,se*.86,.93,me-.02,.56,.2,.06,.07),V(b,se*.88,.95,me-.05,.42,.07,.02,.02),V(b,se*.7,.9,me-.05,.12,.09,.02,.03),V(z,se*1.07,.92,me-.05,.08,.12,.02,.02);V(r,0,.52,me-.03,m-.12,.2,.1,.06),u(new ft(.6,.13),l,e,0,.66,me-.04).rotation.y=Math.PI;for(let se of[-1,1]){let Ee=new Ti([new q(se*(_-.05),3.08,g+.25),new q(se*(_+.14),3.2,g-.12),new q(se*(_+.2),3.02,g-.42),new q(se*(_+.2),2.78,g-.5)]);u(new Vi(Ee,24,.045,10,!1),B,e),V(B,se*(_+.2),2.52,g-.5,.2,.52,.16,.07),V(r,se*(_+.2),2.52,g-.585,.16,.44,.012,.02)}let Le=h(16777215,d(512,512,(se,Ee,ue)=>{se.fillStyle=wc,se.fillRect(0,0,Ee,ue),se.fillStyle="#0c1218",se.beginPath(),se.roundRect(Ee*.08,ue*.06,Ee*.84,ue*.3,24),se.fill(),se.fillStyle=Ec,se.beginPath(),se.moveTo(0,ue*.62),se.quadraticCurveTo(Ee*.5,ue*.78,Ee,ue*.62),se.lineTo(Ee,ue),se.lineTo(0,ue),se.closePath(),se.fill(),se.fillStyle="#ffffff",se.font="900 64px Arial, Helvetica, sans-serif",se.textAlign="center",se.fillText("FLIXBUS",Ee/2,ue*.52,340),se.fillStyle="#1d252d";for(let k=0;k<6;k++)se.fillRect(Ee*.22,ue*(.8+k*.025),Ee*.56,5)}));F(Le,0,(x-.1+L)/2,p+.012,m-.24,x-.1-L,0);for(let se of[-1,1])V(a,se*1,1.25,p+.03,.16,.62,.05,.04),V(z,se*1,.86,p+.03,.14,.12,.04,.03);V(r,0,.5,p+.04,m-.12,.18,.1,.06),u(new ft(.6,.13),l,e,0,.66,p+.1);for(let se of v)for(let Ee of[-1,1]){let ue=Ee*(_-.17);W(U,ue,C,se,C,.34,40),W(D,Ee*(_-.002),C,se,C*.66,.02,40),W(N,Ee*(_+.004),C,se,C*.24,.02,24);for(let k=0;k<10;k++){let S=k*Math.PI/5;W(N,Ee*(_+.003),C+Math.cos(S)*C*.45,se+Math.sin(S)*C*.45,.04,.02,12)}W(o,Ee*(_+.006),C,se,.06,.02,16)}return u(new ft(3.4,2*f+1.2),c,e,0,.02,0).rotation.x=-Math.PI/2,{half:f}}function kp(i,e){let{paint:t,glass:n,black:s,chrome:r,led:o,plate:a,shade:l,mesh:c,batch:u,basic:h,tex:d}=e,f=new mt,m=new Map;function _(P){return m.has(P)||m.set(P,new Gi({color:P})),m.get(P)}let g=_(16184554),p=_(16756496),C=_(481207),M=(P,U,D,N,w,b,z,V=.045)=>c(new Ms(w,b,z,1,V),P,f,U,D,N),v=(P,U,D,N,w,b)=>c(new Qt(w,w,b,24),P,f,U,D,N);function L(P,U,D,N,w,b,z="#16304f"){let V=h(16777215,d(512,96,F=>{F.fillStyle=z,F.fillRect(0,0,512,96),F.fillStyle="white",F.textAlign="center",F.font="bold 72px sans-serif",F.fillText(P,256,74,485)}));return c(new ft(w,b),V,f,U,D,N)}function E(P,U,D,N){M(s,0,P,U,D,.06,.24);for(let w of[-1,1])M(N,w*D*.34,P+.085,U,D*.3,.14,.21)}function T(P,U,D){x||(D=y?1.128:1.074);for(let N of[-1,1]){v(s,N*D,U,P,U,.32).rotation.z=Math.PI/2,v(r,N*(D+.17),U,P,U*.57,.04).rotation.z=Math.PI/2;for(let w=0;w<8;w++){let b=w*Math.PI/4;v(s,N*(D+.196),U+U*.434*Math.cos(b),P+U*.434*Math.sin(b),.029,.026).rotation.z=Math.PI/2}v(t,N*(D+.2),U,P,U*.3,.04).rotation.z=Math.PI/2}}let I=["pompiers","depanneuse","bus","citerne","poidslourd","ambulance","campingcar","tracteur","livraison","chasseneige"].includes(i),x=i==="tracteur",y=i==="bus",A=i==="chasseneige",B=y?qh:x?1.95:A?2.45:i==="poidslourd"?4.15:3.1;if(!I)Op(i,{...e,root:f,piece:M,tube:v,color:_,blue:C,amber:p,ivory:g,label:L});else if(y)Bp(e,f,_);else{let P=B,U=1-B;if(M(s,0,.63,0,1.99,.41,2*P,.11),T(.98-P,.43,.98),T(P-.95,x?.83:.49,1),(P>3.5||i==="citerne")&&T(P-2.03,.49,1),c(new ft(6,2*P+5),l,f,.14,.088,.36).rotation.x=-Math.PI/2,y){M(t,0,1.91,0,2.46,2.86,2*P,.27),M(n,0,2.27,0,2.49,1.38,2*P+.02,.21);for(let W=-4;W<=4;W++)M(s,0,2.3,W,2.51,1.4,.063);M(g,0,3.38,-1,1.7,.25,3,.1),L("EURO EXPRESS",0,2.7,P+.03,1.82,.31);for(let W=0;W<4;W++)M(s,0,1.11+W*.09,P,1.45,.035,.04)}else if(x){M(t,0,1.13,-.86,1.43,.93,2.12,.14),M(n,0,1.99,.69,1.46,1.64,1.64,.12),M(t,0,2.83,.69,1.76,.17,1.88);for(let W of[-1,1]){M(t,W*.69,1.94,1.48,.1,1.64,.1),M(t,W,1.71,1,.65,.14,1.68);for(let re=0;re<16;re++){let oe=Math.PI*re/8;M(s,W,.83+.825*Math.cos(oe),1+.825*Math.sin(oe),.41,.065,.11).rotation.x=oe}}v(p,.58,3,.82,.1,.2),M(s,0,1.12,1.59,.48,.71,.35)}else{M(t,0,1.53,U,2.26,2.14,2,.19),M(n,0,2.06,U-.1,2.28,.77,1.88,.14);for(let oe of[-1,1])M(s,1.26*oe,2,U-.65,.24,.43,.17);let W=2*P-2.1,re=1.05;if(i==="citerne"){v(r,0,1.96,re,1.12,W).rotation.x=Math.PI/2;for(let oe=0;oe<4;oe++)v(t,0,1.96,P-.13-oe*1.22,1.14,.08).rotation.x=Math.PI/2;M(t,0,1.89,P,2.1,.33,.06),L("EAU",0,1.89,P+.05,.78,.26)}else if(i==="depanneuse"||A)if(E(2.64,U,1.42,p),M(t,0,.98,re,2.32,.27,W),A){M(r,0,1.53,re,2,1.03,W-.3,.2),M(p,0,.58,-P-.42,3.14,.96,.29).rotation.y=.26;for(let oe of[-1,1])M(p,oe*1.45,1.33,-P-.42,.07,1.6,.07)}else M(s,0,1.21,.26,.88,.33,1.2),M(t,0,1.77,1.2,.32,.32,2.6).rotation.x=-.49,v(s,0,1.97,2.3,.032,.77),c(new Kn(.12,.04,8,18),r,f,0,1.54,2.3);else{let oe=i==="pompiers",xe=i==="ambulance",ie=i==="campingcar",he=oe?2.78:i==="poidslourd"?3.57:3.04;if(M(ie?g:t,0,(he+.78)/2,re,2.38,he-.78,W,.115),M(r,0,1.93,P,.047,2.1,.05),oe){M(r,0,1.85,P,1.8,1.57,.05);for(let Se=0;Se<13;Se++)M(s,0,1.15+Se*.114,P+.026,1.77,.013,.012);for(let Se of[-1,1])M(r,Se*.37,2.92,0,.095,.16,2*P-.3);for(let Se=-6;Se<=6;Se++)M(r,0,2.92,Se*.41,.74,.06,.08);L("POMPIERS",0,1.57,P+.06,1.5,.28,"#af1414")}else if(xe||ie){for(let Se of[-1,1])M(n,Se*.54,2.22,P,.88,.74,.093);M(ie?t:C,0,1.44,re,2.4,.3,W+.07),ie?M(g,0,2.69,U,2.37,.78,2.42,.27):L("\u271A  AMBULANCE",0,1.45,P+.06,1.86,.26,"#0757b7")}else{for(let Se of[-1,1])M(r,Se*.73,1.94,P,.05,2,.05),M(s,Se*.6,1.3,P+.045,.31,.06,.06);L(i==="livraison"?"EXPRESS":"EURO ROUTE",0,2.46,P+.06,1.36,.26)}(oe||xe)&&E(he+.04,P-.24,2.14,C)}}let D=x?-1.92:-P,N=x?.64:1.04,w=h(16775132),b=_(4608606),z=y?.96:x?.83:i==="poidslourd"?1.63:1.31;M(s,0,1.08,D,z,.65,.085);for(let W=0;W<5;W++)M(b,0,.84+W*.119,D-.055,z*.94,.038,.03);if(M(r,0,.57,D,2*N,.18,.18),y){let W=h(16777215,d(512,80,re=>{re.fillStyle="#151d2b",re.fillRect(0,0,512,80),re.fillStyle="#ffc341",re.font="bold 60px sans-serif",re.fillText("EURO EXPRESS",12,62,490)}));c(new ft(1.95,.31),W,f,0,2.77,D-.03).rotation.y=Math.PI}if(x&&(v(s,.56,1.98,-.7,.076,1.35),v(r,.56,1.8,-.7,.09,.63)),i==="poidslourd"&&(M(t,0,2.8,U+.24,2.15,.85,1.57,.25).rotation.x=-.38),i==="citerne")for(let W of[-.4,.84,2.1])v(b,0,3.11,W,.24,.14);A&&(M(s,0,.14,-P-.59,3.19,.13,.097).rotation.y=.26),i==="depanneuse"&&(v(r,.33,1.48,.76,.081,1.38).rotation.x=.94);let V=i==="pompiers",F=i==="ambulance";(V||F)&&E(2.64,U,1.59,C);for(let W of[-1,1]){let re=x?.755:y?1.26:1.15,oe=x?.57:U;if(M(s,W*N*.834,1,D-.049,.32,.294,.13),M(w,W*N*.834,1.044,D-.124,.277,.108,.022),M(p,W*N*.834,.923,D-.124,.241,.049,.022),M(s,W*re,1.56,oe+.42,.045,.086,.261),M(b,W*re,1.448,oe+.73,.026,1.82,.044),M(s,W*re,2.061,oe-.677,.048,x?1.4:y?1.7:.77,.08),M(s,W*(re+.105),2.02,oe-.67,.251,.068,.107),M(s,W*(re+.24),2.05,oe-.67,.154,.426,.16),M(r,W*(re+.25),2.05,oe-.588,.127,.37,.025),!x){if(y||M(r,W*1.142,.59,U+.754,.14,.088,.54),V){for(let xe of[-.18,1.09,2.36]){M(r,W*1.199,1.79,xe,.035,1.35,1.14);for(let ie=0;ie<7;ie++)M(b,W*1.22,1.22+ie*.18,xe,.018,.02,1.13)}M(p,W*1.198,.974,1.07,.04,.113,3.88)}if(F||i==="campingcar"){for(let xe of[.04,1.89])M(n,W*1.198,2.178,xe,.05,.69,1.42,.09);if(F)for(let xe of[!0,!1])M(C,W*1.222,2.09,1,.04,xe?.69:.213,xe?.22:.68);else M(r,W*1.218,2.802,1.07,.12,.143,3.84)}if(i==="livraison"||i==="poidslourd"){let xe=i==="poidslourd";if(M(xe?g:p,W*1.194,1.45,1.05,.029,.21,2*P-2.27),xe)for(let ie=0;ie<13;ie++)M(t,W*1.2,2.38,ie*.46-1.77,.04,1.55,.048);else for(let ie=0;ie<3;ie++)M(C,W*1.213,2.11,ie*.48+.48,.039,.86,.27).rotation.x=.45}if(i==="depanneuse"||A)for(let xe=0;xe<5;xe++)M(s,W*1.172,.992,.13+xe*.45,.025,.25,.18).rotation.x=.48;if(y){M(g,W*1.24,1.37,0,.035,.15,8.85);for(let xe of[-3.02,1.1])M(n,W*1.262,1.54,xe,.027,2.15,.84)}}}M(r,0,.49,P,2.31,.2,.16);for(let W of[-1,1])M(o,W*.89,.79,P+.06,.4,.15,.08),M(p,W*.91,.94,P+.05,.33,.09,.07);c(new ft(.69,.15),a,f,0,.535,P+.09)}return u(f),{root:f,long:I,half:B}}var ma={maps:{alsace:{travel:"local",cities:{"sxb-centre":{name:"Strasbourg Centre",lon:7.7509,lat:48.5818,code:"FR"},"sxb-gare":{name:"Strasbourg Gare",lon:7.7345,lat:48.5848,code:"FR"},orangerie:{name:"Parc de l\u2019Orangerie",lon:7.777,lat:48.5935,code:"FR"},illkirch:{name:"Illkirch",lon:7.715,lat:48.53,code:"FR"},molsheim:{name:"Molsheim",lon:7.492,lat:48.542,code:"FR"},obernai:{name:"Obernai",lon:7.482,lat:48.462,code:"FR"},saverne:{name:"Saverne",lon:7.362,lat:48.741,code:"FR"},haguenau:{name:"Haguenau",lon:7.79,lat:48.815,code:"FR"},selestat:{name:"S\xE9lestat",lon:7.454,lat:48.26,code:"FR"},colmar:{name:"Colmar",lon:7.358,lat:48.079,code:"FR"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"sxb-centre",b:"sxb-gare",km:1.3,road:"Rue du Maire-Kuss"},{a:"sxb-centre",b:"orangerie",km:2.2,road:"All\xE9e de la Robertsau"},{a:"sxb-gare",b:"orangerie",km:3.3,road:"Boulevard Clemenceau"},{a:"sxb-centre",b:"illkirch",km:7,road:"Le long du tram A"},{a:"orangerie",b:"kehl",km:4,road:"Passerelle des Deux Rives"},{a:"sxb-centre",b:"kehl",km:4.5,road:"Pont de l\u2019Europe (tram D)"},{a:"sxb-gare",b:"illkirch",km:7,road:"Berges de l\u2019Ill"},{a:"sxb-gare",b:"molsheim",km:25,road:"Piste du canal de la Bruche"},{a:"orangerie",b:"saverne",km:45,road:"Canal de la Marne au Rhin"},{a:"orangerie",b:"haguenau",km:30,road:"Route de Bischwiller"},{a:"haguenau",b:"saverne",km:40,road:"Route du Pays de Hanau"},{a:"saverne",b:"molsheim",km:30,road:"Route de Wasselonne"},{a:"molsheim",b:"obernai",km:12,road:"Route des Vins d\u2019Alsace"},{a:"obernai",b:"selestat",km:27,road:"Route des Vins d\u2019Alsace"},{a:"selestat",b:"colmar",km:23,road:"Route des Vins d\u2019Alsace"},{a:"colmar",b:"illkirch",km:70,road:"V\xE9loroute du Rhin (EV15)"}]},france:{travel:"road",cities:{strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},lille:{name:"Lille",lon:3.06,lat:50.63,code:"FR"},rennes:{name:"Rennes",lon:-1.68,lat:48.11,code:"FR"},nantes:{name:"Nantes",lon:-1.55,lat:47.22,code:"FR"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},toulouse:{name:"Toulouse",lon:1.44,lat:43.6,code:"FR"},montpellier:{name:"Montpellier",lon:3.88,lat:43.61,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},dijon:{name:"Dijon",lon:5.04,lat:47.32,code:"FR"},clermont:{name:"Clermont-Ferrand",lon:3.08,lat:45.78,code:"FR"},reims:{name:"Reims",lon:4.03,lat:49.26,code:"FR"},metz:{name:"Metz",lon:6.18,lat:49.12,code:"FR"},nancy:{name:"Nancy",lon:6.18,lat:48.69,code:"FR"},besancon:{name:"Besan\xE7on",lon:6.02,lat:47.24,code:"FR"},grenoble:{name:"Grenoble",lon:5.72,lat:45.19,code:"FR"},annecy:{name:"Annecy",lon:6.13,lat:45.9,code:"FR"},rouen:{name:"Rouen",lon:1.1,lat:49.44,code:"FR"},caen:{name:"Caen",lon:-.37,lat:49.18,code:"FR"},brest:{name:"Brest",lon:-4.49,lat:48.39,code:"FR"},orleans:{name:"Orl\xE9ans",lon:1.91,lat:47.9,code:"FR"},tours:{name:"Tours",lon:.69,lat:47.39,code:"FR"},limoges:{name:"Limoges",lon:1.26,lat:45.83,code:"FR"},biarritz:{name:"Biarritz",lon:-1.56,lat:43.48,code:"FR"},perpignan:{name:"Perpignan",lon:2.9,lat:42.7,code:"FR"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"lille",km:225,road:"A1 \xB7 E19"},{a:"paris",b:"reims",km:145,road:"A4 \xB7 E50"},{a:"reims",b:"metz",km:190,road:"A4 \xB7 E50"},{a:"metz",b:"strasbourg",km:160,road:"A4 \xB7 E25"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"lille",b:"reims",km:200,road:"A26 \xB7 E17"},{a:"luxembourg",b:"metz",km:65,road:"A31 \xB7 E25"},{a:"metz",b:"nancy",km:55,road:"A31 \xB7 E21"},{a:"nancy",b:"dijon",km:215,road:"A31 \xB7 E21"},{a:"strasbourg",b:"besancon",km:245,road:"A35 \xB7 A36 \xB7 E25 \xB7 E60"},{a:"besancon",b:"dijon",km:95,road:"A36 \xB7 E60"},{a:"paris",b:"rouen",km:135,road:"A13 \xB7 E5"},{a:"rouen",b:"caen",km:130,road:"A13 \xB7 E46"},{a:"caen",b:"rennes",km:185,road:"A84 \xB7 E3"},{a:"rennes",b:"brest",km:245,road:"N12 \xB7 E50"},{a:"brest",b:"nantes",km:300,road:"N165 \xB7 E60"},{a:"rennes",b:"nantes",km:110,road:"N137 \xB7 E3"},{a:"nantes",b:"bordeaux",km:345,road:"A83 \xB7 A10 \xB7 E3 \xB7 E5"},{a:"tours",b:"nantes",km:210,road:"A85 \xB7 A11 \xB7 E60"},{a:"paris",b:"orleans",km:130,road:"A10 \xB7 E5"},{a:"orleans",b:"tours",km:115,road:"A10 \xB7 E5 \xB7 E60"},{a:"tours",b:"bordeaux",km:345,road:"A10 \xB7 E5"},{a:"orleans",b:"clermont",km:300,road:"A71 \xB7 E11"},{a:"orleans",b:"limoges",km:270,road:"A71 \xB7 A20 \xB7 E9"},{a:"limoges",b:"toulouse",km:290,road:"A20 \xB7 E9"},{a:"limoges",b:"clermont",km:180,road:"A89 \xB7 E70"},{a:"bordeaux",b:"toulouse",km:245,road:"A62 \xB7 E72"},{a:"bordeaux",b:"biarritz",km:190,road:"A63 \xB7 E5 \xB7 E70"},{a:"biarritz",b:"toulouse",km:300,road:"A64 \xB7 E80"},{a:"toulouse",b:"perpignan",km:205,road:"A61 \xB7 A9 \xB7 E80 \xB7 E15"},{a:"montpellier",b:"perpignan",km:155,road:"A9 \xB7 E15"},{a:"montpellier",b:"marseille",km:170,road:"A9 \xB7 A54 \xB7 A7 \xB7 E80"},{a:"montpellier",b:"clermont",km:330,road:"A75 \xB7 A9 \xB7 E11"},{a:"marseille",b:"nice",km:200,road:"A7 \xB7 A8 \xB7 E80"},{a:"marseille",b:"lyon",km:315,road:"A7 \xB7 E15"},{a:"nice",b:"lyon",km:470,road:"A8 \xB7 A7 \xB7 E80 \xB7 E15"},{a:"lyon",b:"dijon",km:195,road:"A6 \xB7 A31 \xB7 E15 \xB7 E21"},{a:"lyon",b:"clermont",km:165,road:"A89 \xB7 E70"},{a:"lyon",b:"grenoble",km:110,road:"A43 \xB7 A48 \xB7 E711"},{a:"grenoble",b:"annecy",km:105,road:"A41 \xB7 E712"},{a:"annecy",b:"dijon",km:270,road:"A41 \xB7 A40 \xB7 A39 \xB7 E21"}]},europe:{travel:"road",cities:{paris:{name:"Paris",lon:2.35,lat:48.86,code:"FR"},bruxelles:{name:"Bruxelles",lon:4.35,lat:50.85,code:"BE"},amsterdam:{name:"Amsterdam",lon:4.9,lat:52.37,code:"NL"},strasbourg:{name:"Strasbourg",lon:7.75,lat:48.58,code:"FR"},berlin:{name:"Berlin",lon:13.4,lat:52.52,code:"DE"},prague:{name:"Prague",lon:14.42,lat:50.08,code:"CZ"},vienne:{name:"Vienne",lon:16.37,lat:48.21,code:"AT"},zurich:{name:"Zurich",lon:8.54,lat:47.37,code:"CH"},milan:{name:"Milan",lon:9.19,lat:45.46,code:"IT"},lyon:{name:"Lyon",lon:4.84,lat:45.76,code:"FR"},barcelone:{name:"Barcelone",lon:2.17,lat:41.39,code:"ES"},madrid:{name:"Madrid",lon:-3.7,lat:40.42,code:"ES"},londres:{name:"Londres",lon:-.13,lat:51.51,code:"GB"},lisbonne:{name:"Lisbonne",lon:-9.14,lat:38.72,code:"PT"},bordeaux:{name:"Bordeaux",lon:-.58,lat:44.84,code:"FR"},marseille:{name:"Marseille",lon:5.37,lat:43.3,code:"FR"},geneve:{name:"Gen\xE8ve",lon:6.14,lat:46.2,code:"CH"},rome:{name:"Rome",lon:12.5,lat:41.9,code:"IT"},naples:{name:"Naples",lon:14.27,lat:40.85,code:"IT"},munich:{name:"Munich",lon:11.58,lat:48.14,code:"DE"},francfort:{name:"Francfort",lon:8.68,lat:50.11,code:"DE"},hambourg:{name:"Hambourg",lon:9.99,lat:53.55,code:"DE"},copenhague:{name:"Copenhague",lon:12.57,lat:55.68,code:"DK"},varsovie:{name:"Varsovie",lon:21.01,lat:52.23,code:"PL"},budapest:{name:"Budapest",lon:19.04,lat:47.5,code:"HU"},athenes:{name:"Ath\xE8nes",lon:23.73,lat:37.98,code:"GR"},oslo:{name:"Oslo",lon:10.75,lat:59.91,code:"NO"},stockholm:{name:"Stockholm",lon:18.07,lat:59.33,code:"SE"},dublin:{name:"Dublin",lon:-6.26,lat:53.35,code:"IE"},edimbourg:{name:"\xC9dimbourg",lon:-3.19,lat:55.95,code:"GB"},porto:{name:"Porto",lon:-8.61,lat:41.15,code:"PT"},seville:{name:"S\xE9ville",lon:-5.98,lat:37.39,code:"ES"},nice:{name:"Nice",lon:7.26,lat:43.7,code:"FR"},palerme:{name:"Palerme",lon:13.36,lat:38.12,code:"IT"},zagreb:{name:"Zagreb",lon:15.98,lat:45.81,code:"HR"},belgrade:{name:"Belgrade",lon:20.46,lat:44.79,code:"RS"},bucarest:{name:"Bucarest",lon:26.1,lat:44.43,code:"RO"},luxembourg:{name:"Luxembourg",lon:6.13,lat:49.61,code:"LU"},kehl:{name:"Kehl",lon:7.815,lat:48.573,code:"DE"}},routes:[{a:"paris",b:"bruxelles",km:310,road:"A1 \xB7 E15 \xB7 E19"},{a:"bruxelles",b:"amsterdam",km:210,road:"A12 \xB7 E19"},{a:"bruxelles",b:"luxembourg",km:215,road:"A4 \xB7 A6 \xB7 E411 \xB7 E25"},{a:"luxembourg",b:"strasbourg",km:225,road:"A31 \xB7 A4 \xB7 E25"},{a:"luxembourg",b:"francfort",km:250,road:"A1 \xB7 A64 \xB7 E44"},{a:"paris",b:"lyon",km:465,road:"A6 \xB7 E15"},{a:"strasbourg",b:"zurich",km:220,road:"A35 \xB7 A3 \xB7 E25"},{a:"berlin",b:"prague",km:350,road:"A13 \xB7 D8 \xB7 E55"},{a:"prague",b:"vienne",km:335,road:"D1 \xB7 E50 \xB7 E461"},{a:"zurich",b:"milan",km:280,road:"A2 \xB7 E35"},{a:"barcelone",b:"madrid",km:620,road:"A-2 \xB7 E90"},{a:"paris",b:"londres",km:460,road:"A16 \xB7 M20 \xB7 E15"},{a:"bruxelles",b:"londres",km:370,road:"A10 \xB7 M20 \xB7 E40"},{a:"paris",b:"bordeaux",km:585,road:"A10 \xB7 E5"},{a:"bordeaux",b:"madrid",km:690,road:"A63 \xB7 A-1 \xB7 E5"},{a:"bordeaux",b:"lyon",km:550,road:"A89 \xB7 E70"},{a:"lyon",b:"marseille",km:315,road:"A7 \xB7 E15"},{a:"marseille",b:"barcelone",km:510,road:"A9 \xB7 AP-7 \xB7 E15"},{a:"lyon",b:"geneve",km:150,road:"A42 \xB7 A40 \xB7 E62"},{a:"geneve",b:"milan",km:330,road:"A40 \xB7 A5 \xB7 E25"},{a:"geneve",b:"zurich",km:280,road:"A1 \xB7 E62 \xB7 E25"},{a:"strasbourg",b:"francfort",km:220,road:"A5 \xB7 E35"},{a:"strasbourg",b:"kehl",km:5,road:"B28 \xB7 E52"},{a:"kehl",b:"munich",km:355,road:"A5 \xB7 A8 \xB7 E52"},{a:"amsterdam",b:"francfort",km:440,road:"A12 \xB7 A3 \xB7 E35"},{a:"amsterdam",b:"hambourg",km:460,road:"A1 \xB7 E22"},{a:"francfort",b:"hambourg",km:490,road:"A7 \xB7 E45"},{a:"francfort",b:"munich",km:390,road:"A3 \xB7 A9 \xB7 E45"},{a:"hambourg",b:"copenhague",km:470,road:"A7 \xB7 E20 \xB7 E45"},{a:"hambourg",b:"berlin",km:290,road:"A24 \xB7 E26"},{a:"berlin",b:"varsovie",km:575,road:"A12 \xB7 A2 \xB7 E30"},{a:"prague",b:"varsovie",km:630,road:"D11 \xB7 S8 \xB7 E67"},{a:"zurich",b:"munich",km:310,road:"A96 \xB7 E54"},{a:"munich",b:"vienne",km:435,road:"A8 \xB7 A1 \xB7 E60"},{a:"vienne",b:"budapest",km:245,road:"M1 \xB7 E60"},{a:"varsovie",b:"budapest",km:850,road:"S7 \xB7 M3 \xB7 E77"},{a:"milan",b:"rome",km:575,road:"A1 \xB7 E35"},{a:"rome",b:"naples",km:225,road:"A1 \xB7 E45"},{a:"lisbonne",b:"porto",km:315,road:"A1 \xB7 E1"},{a:"porto",b:"madrid",km:560,road:"A4 \xB7 A-6 \xB7 E82"},{a:"lisbonne",b:"seville",km:460,road:"A2 \xB7 A-49 \xB7 E1"},{a:"seville",b:"madrid",km:530,road:"A-4 \xB7 E5"},{a:"marseille",b:"nice",km:200,road:"A8 \xB7 E80"},{a:"nice",b:"milan",km:315,road:"A10 \xB7 A7 \xB7 E80 \xB7 E62"},{a:"naples",b:"palerme",km:720,road:"A2 \xB7 A20 \xB7 E45 \xB7 E90"},{a:"rome",b:"palerme",km:480,road:"A12 \xB7 E80"},{a:"naples",b:"athenes",km:900,road:"A16 \xB7 A8 \xB7 E842 \xB7 E55"},{a:"vienne",b:"zagreb",km:370,road:"A2 \xB7 A9 \xB7 E59"},{a:"budapest",b:"zagreb",km:350,road:"M7 \xB7 A4 \xB7 E71"},{a:"zagreb",b:"belgrade",km:390,road:"A3 \xB7 E70"},{a:"budapest",b:"belgrade",km:380,road:"M5 \xB7 A1 \xB7 E75"},{a:"belgrade",b:"athenes",km:1080,road:"A1 \xB7 E75"},{a:"belgrade",b:"bucarest",km:600,road:"DN6 \xB7 E70"},{a:"bucarest",b:"athenes",km:1190,road:"DN5 \xB7 A1 \xB7 E85 \xB7 E79 \xB7 E75"},{a:"londres",b:"edimbourg",km:650,road:"A1 \xB7 E15"},{a:"londres",b:"dublin",km:520,road:"M1 \xB7 A55 \xB7 E13 \xB7 E22"},{a:"dublin",b:"edimbourg",km:400,road:"M1 \xB7 M74 \xB7 E1 \xB7 E18"},{a:"copenhague",b:"oslo",km:600,road:"E20 \xB7 E6"},{a:"copenhague",b:"stockholm",km:650,road:"E20 \xB7 E4"},{a:"oslo",b:"stockholm",km:520,road:"E18"}]}},vehicles:["citadine","course","police","pompiers","depanneuse","bus","citerne","poidslourd","ambulance","taxi","campingcar","quatrequatre","tracteur","livraison","chasseneige","porsche"],colors:{citadine:"#f4c20d",course:"#d40000",police:"#ffffff",pompiers:"#d62828",depanneuse:"#f77f00",bus:"#73d700",citerne:"#1d3557",poidslourd:"#c1121f",ambulance:"#ffffff",taxi:"#1f1f1f",campingcar:"#e85d3f",quatrequatre:"#3d6b45",tracteur:"#367c2b",livraison:"#e9ecef",chasseneige:"#ff9f1c",porsche:"#5bc0eb"}};var{maps:Ac,vehicles:Zh}=ma,Fy={country:{name:"Campagne",height:1,trees:32,fields:[0,1,3,4,5]},vines:{name:"Vignobles",height:1.2,trees:18,fields:[0,2,3]},forest:{name:"For\xEAt",height:1.15,trees:72,fields:[2,5]},mountain:{name:"Montagnes",height:2.1,trees:42,fields:[2,5]},plain:{name:"Plaine",height:.23,trees:11,fields:[1,3,4]},coast:{name:"Littoral",height:.34,trees:12,fields:[0,1,4]},village:{name:"Village",height:.68,trees:21,fields:[0,1,5]},urban:{name:"Ville",height:.15,trees:9,fields:[5]}},Yh=new Set("nice marseille barcelone naples palerme athenes biarritz brest porto lisbonne copenhague oslo stockholm dublin edimbourg montpellier perpignan".split(" ")),Oy=new Set("kehl colmar orleans annecy nancy caen metz reims dijon saverne molsheim".split(" "));function By(i,e){return e>=55?"nord":i>14&&e<46?"balkans":e<44.1?"sud":i>5.3&&i<14.8&&e<47.7?"alpes":i>6.7&&i<8.5&&e<49.2?"rhin":i<.5||e>51&&i<1?"ouest":"centre"}function ky(i,e,t){return t==="alpes"||e<43.4&&e>42.1&&i>-1.9&&i<2.8||i>2&&i<3.6&&e>44&&e<46.2?"mountain":t==="rhin"||i>3.7&&i<5.4&&e>45&&e<49.4||i>-1.3&&i<.3&&e>44.5&&e<45.6||e<44&&i<-6?"vines":t==="nord"||i>5.5&&i<10&&e<51||i>12&&e>48&&e<51||i<0&&e<44.5&&e>43.6?"forest":e>49.8||i>15&&e>44||e<42&&i<1||i>1&&i<3&&e>47?"plain":"country"}function ga({map:i="europe",mode:e="car",from:t="strasbourg",to:n="zurich"}={}){let s=Object.hasOwn(Ac,i)&&Ac[i],r=s?.routes?.find(h=>h.a===t&&h.b===n||h.b===t&&h.a===n);if(!r||(s.travel==="local"?!["walk","bike"].includes(e):e!=="car"))throw RangeError("Invalid route or travel mode");let o=s.cities[t],a=s.cities[n],l=1;for(let h of[i,t,n].join("/"))l=(l*131+h.charCodeAt(0))%2147483647;let c=Array.from({length:15},(h,d)=>{let f=(d+.5)/15,m=o.lon+(a.lon-o.lon)*f,_=o.lat+(a.lat-o.lat)*f,g=By(m,_),p=d<7?t:n,C=ky(m,_,g);Yh.has(p)&&(Yh.has(t)&&Yh.has(n)&&g!=="nord"&&g!=="ouest"||d<3||d>11)?C="coast":d===14||d===0&&!["rhin","alpes","nord"].includes(g)?C=Oy.has(p)?"village":"urban":(d===4||d===10)&&(C="village"),i==="alsace"&&(C=["sxb-gare","sxb-centre","kehl"].includes(p)?"urban":p==="orangerie"?"forest":["obernai","molsheim"].includes(p)?"vines":d%5===0?"village":"country");let M=f<.5?o.code:a.code;return{...Fy[C],kind:C,zone:g,code:M}}),u=(o.lat>a.lat?1:-1)*(o.lon<0&&a.lon<0?1:-1);return{map:i,mode:e,from:t,to:n,a:o,b:a,km:r.km,road:r.road,parts:c,seed:l,side:u}}var Rc=class extends Ko{constructor(e){super(e),this.type=mi}parse(e){let o=function(I,x){switch(I){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(x||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(x||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(x||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(x||""))}},h=function(I,x,y){x=x||1024;let B=I.pos,P=-1,U=0,D="",N=String.fromCharCode.apply(null,new Uint16Array(I.subarray(B,B+128)));for(;0>(P=N.indexOf(`
`))&&U<x&&B<I.byteLength;)D+=N,U+=N.length,B+=128,N+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(B,B+128)));return-1<P?(y!==!1&&(I.pos+=U+P+1),D+N.slice(0,P)):!1},d=function(I){let x=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,B=/^\s*FORMAT=(\S+)\s*$/,P=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},D,N;for((I.pos>=I.byteLength||!(D=h(I)))&&o(1,"no header found"),(N=D.match(x))||o(3,"bad initial token"),U.valid|=1,U.programtype=N[1],U.string+=D+`
`;D=h(I),D!==!1;){if(U.string+=D+`
`,D.charAt(0)==="#"){U.comments+=D+`
`;continue}if((N=D.match(y))&&(U.gamma=parseFloat(N[1])),(N=D.match(A))&&(U.exposure=parseFloat(N[1])),(N=D.match(B))&&(U.valid|=2,U.format=N[1]),(N=D.match(P))&&(U.valid|=4,U.height=parseInt(N[1],10),U.width=parseInt(N[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||o(3,"missing format specifier"),U.valid&4||o(3,"missing image size specifier"),U},f=function(I,x,y){let A=x;if(A<8||A>32767||I[0]!==2||I[1]!==2||I[2]&128)return new Uint8Array(I);A!==(I[2]<<8|I[3])&&o(3,"wrong scanline width");let B=new Uint8Array(4*x*y);B.length||o(4,"unable to allocate buffer space");let P=0,U=0,D=4*A,N=new Uint8Array(4),w=new Uint8Array(D),b=y;for(;b>0&&U<I.byteLength;){U+4>I.byteLength&&o(1),N[0]=I[U++],N[1]=I[U++],N[2]=I[U++],N[3]=I[U++],(N[0]!=2||N[1]!=2||(N[2]<<8|N[3])!=A)&&o(3,"bad rgbe scanline format");let z=0,V;for(;z<D&&U<I.byteLength;){V=I[U++];let W=V>128;if(W&&(V-=128),(V===0||z+V>D)&&o(3,"bad scanline data"),W){let re=I[U++];for(let oe=0;oe<V;oe++)w[z++]=re}else w.set(I.subarray(U,U+V),z),z+=V,U+=V}let F=A;for(let W=0;W<F;W++){let re=0;B[P]=w[W+re],re+=A,B[P+1]=w[W+re],re+=A,B[P+2]=w[W+re],re+=A,B[P+3]=w[W+re],P+=4}b--}return B},m=function(I,x,y,A){let B=I[x+3],P=Math.pow(2,B-128)/255;y[A+0]=I[x+0]*P,y[A+1]=I[x+1]*P,y[A+2]=I[x+2]*P,y[A+3]=1},_=function(I,x,y,A){let B=I[x+3],P=Math.pow(2,B-128)/255;y[A+0]=hs.toHalfFloat(Math.min(I[x+0]*P,65504)),y[A+1]=hs.toHalfFloat(Math.min(I[x+1]*P,65504)),y[A+2]=hs.toHalfFloat(Math.min(I[x+2]*P,65504)),y[A+3]=hs.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=d(g),C=p.width,M=p.height,v=f(g.subarray(g.pos),C,M),L,E,T;switch(this.type){case wn:T=v.length/4;let I=new Float32Array(T*4);for(let y=0;y<T;y++)m(v,y*4,I,y*4);L=I,E=wn;break;case mi:T=v.length/4;let x=new Uint16Array(T*4);for(let y=0;y<T;y++)_(v,y*4,x,y*4);L=x,E=mi;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:C,height:M,data:L,header:p.string,gamma:p.gamma,exposure:p.exposure,type:E}}setDataType(e){return this.type=e,this}load(e,t,n,s){function r(o,a){switch(o.type){case wn:case mi:o.colorSpace=jt,o.minFilter=Wt,o.magFilter=Wt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,r,n,s)}};var Kh={day:{id:"rural_asphalt_road",row:31,sh:[2.983,2.626,2.455],top:4423095,mist:12835563,sun:16773592,power:2.45,haze:.19,ibl:.19},sunset:{id:"grasslands_sunset",row:61,sh:[2.376,2.459,2.805],top:6514846,mist:16757120,sun:16751186,power:3.2,haze:.12,ibl:.32},overcast:{id:"kloofendal_38d_partly_cloudy",row:37,sh:[1.779,1.756,1.722],top:7635859,mist:12634576,sun:15199999,power:.36,haze:.06,ibl:.38}},zp={low:{width:512,shadow:0,range:290},high:{width:1024,shadow:1024,range:390},ultra:{width:2048,shadow:1536,range:490}};function zy(i,e,t,n){let s=new Wn({side:gn,depthWrite:!1,toneMapped:!1,uniforms:{zenith:{value:new Ge(i.top)},mist:{value:t},sun:{value:e},clouds:{value:null},night:{value:0},sunset:{value:0},loaded:{value:0},grey:{value:Number(n)}},vertexShader:`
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
      }`}),r=new Ht(new ui(1,32,16),s);return r.frustumCulled=!1,r.renderOrder=1e4,r}function Vp(i,e,{profile:t="low",mood:n="day",azimuth:s=-2.02,horizon:r,baseURL:o,maxBytes:a=1/0}={}){let l=zp[t]??zp.low,c=Kh[n]??Kh.day,u=n==="overcast",h=Math.min(r??l.range,l.range),d={fog:i.fog,environment:i.environment,intensity:i.environmentIntensity,rotation:i.environmentRotation.clone(),shadows:e.shadowMap.enabled,type:e.shadowMap.type,tone:e.toneMapping,exposure:e.toneMappingExposure};e.toneMapping=Rl,e.toneMappingExposure=n==="sunset"?1.08:1,i.environment=null,i.fog=new Ro(c.mist,h*c.haze,h*(u?.69:.98));let f=(153.5/256-.5)*2*Math.PI-s,m=new q().setFromSphericalCoords(1,(c.row+.5)*Math.PI/128,Math.PI/2-s),_=zy(c,m.clone().applyAxisAngle(new q(0,1,0),-f),i.fog.color,u);_.rotation.y=f;let g=new Ge().fromArray(c.sh).multiplyScalar(1/c.sh[1]),p=new Zs(g.lerp(new Ge(c.top),.48),n==="sunset"?11763560:11249048,u?2:n==="sunset"?.92:1.47),C=new di(c.sun,c.power);i.add(_,p,C,C.target);let M=e.capabilities.maxTextureSize>=l.shadow?l.shadow:0;if(e.shadowMap.enabled=C.castShadow=!!M,M){e.shadowMap.type=vl;let V=C.shadow;V.mapSize.set(M,M),V.bias=-22e-5,V.normalBias=.035,V.intensity=u?.32:.88,Object.assign(V.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:145}),V.camera.updateProjectionMatrix()}let v=new q(m.z,0,-m.x).normalize(),L=new q().crossVectors(m,v),E=new q(0,1,0),T=p.color.clone(),I=Object.fromEntries(Object.entries(Kh).map(([V,F])=>[V,{top:new Ge(F.top),mist:new Ge(F.mist),sun:new Ge(F.sun)}])),x=new Ge(2373208);function y(V,F=V.position,W,re=h){if(W){let{darkness:xe,cloud:ie,dusk:he,fog:Se,shelter:Oe}=W,Te=he*(1-.68*ie),nt=_.material.uniforms;nt.grey.value=ie,nt.night.value=xe,nt.sunset.value=Te,nt.zenith.value.copy(I.day.top).lerp(I.sunset.top,Te).lerp(I.overcast.top,ie),i.fog.color.copy(I.day.mist).lerp(I.sunset.mist,Te).lerp(I.overcast.mist,ie).lerp(x,xe),i.fog.near=Math.min(h,re)*(.13-.1*ie),i.fog.far=Math.min(h,re)*(.94-.16*ie-.38*Se),m.setFromSphericalCoords(1,.77+.69*Math.max(he,xe),Math.PI/2-s),nt.sun.value.copy(m).applyAxisAngle(E,-f),v.set(m.z,0,-m.x).normalize(),L.crossVectors(m,v),C.color.copy(I.day.sun).lerp(I.sunset.sun,Te).lerp(I.overcast.sun,ie),C.intensity=(2.24+.32*Te)*(1-.87*ie)*(1-.84*xe)*(1-.8*Oe),p.color.copy(T).lerp(I.sunset.mist,Te*.4).lerp(x,xe*.62),p.intensity=(1.76+.33*ie-.36*Te)*(1-.38*xe)*(U?.86:1),i.environmentIntensity=c.ibl*(1-.82*xe)*(1-.54*ie)*(1-.8*Oe),C.shadow.intensity=.84*(1-.7*ie)*(1-.85*xe)}V.getWorldPosition(_.position);let oe=C.target.position.copy(F);if(M){let xe=48/M;for(let ie of[v,L]){let he=oe.dot(ie);oe.addScaledVector(ie,Math.round(he/xe)*xe-he)}}C.position.copy(oe).addScaledVector(m,72)}C.position.copy(m).multiplyScalar(72);let A=new AbortController,{signal:B}=A,P,U,D,N=a;async function w(V,F){if(N<F||B.aborted)return;N-=F;let W=await fetch(new URL(c.id+"/"+V,o),{signal:B});if(!W.ok||+W.headers.get("Content-Length")>F)return;let re=await W.arrayBuffer();if(!B.aborted&&re.byteLength<=F)return re}async function b(){let V=Math.min(l.width,e.capabilities.maxTextureSize);if(B.aborted)return"disposed";if(!o||V<512)return"gradient";try{let F=await w("bg_"+V+".webp",V===512?23e3:V===1024?8e4:277e3);if(F&&!B.aborted){let W=await createImageBitmap(new Blob([F]),{imageOrientation:"flipY"});B.aborted||W.width!==V||W.height!==V/2?W.close():(P=new Gt(W),P.colorSpace=Tt,P.wrapS=$t,P.generateMipmaps=!1,P.minFilter=Wt,P.needsUpdate=!0,_.material.uniforms.clouds.value=P,_.material.uniforms.loaded.value=1)}}catch{}if(!B.aborted&&M&&e.extensions.has("EXT_color_buffer_float")){let F,W;try{let re=await w("env_512.hdr",416e3);if(re&&!B.aborted){let oe=new Rc().parse(re);if(oe.width!==512||oe.height!==256)throw Error("HDR V7");F=new fs(oe.data,oe.width,oe.height,Cn,oe.type),F.colorSpace=jt,F.flipY=!0,F.minFilter=F.magFilter=Wt,F.needsUpdate=!0,W=new Jr(e),U=W.fromEquirectangular(F),i.environmentRotation.set(0,f,0),i.environmentIntensity=c.ibl,i.environment=U.texture,p.intensity*=.8}}catch{}finally{F?.dispose(),W?.dispose()}}return B.aborted?"disposed":U?"hdr":P?"webp":"gradient"}function z(){B.aborted||(A.abort(),i.remove(_,p,C,C.target),i.fog=d.fog,i.environment=d.environment,i.environmentRotation.copy(d.rotation),i.environmentIntensity=d.intensity,e.shadowMap.enabled=d.shadows,e.shadowMap.type=d.type,e.toneMapping=d.tone,e.toneMappingExposure=d.exposure,C.dispose(),_.geometry.dispose(),_.material.dispose(),P?.image.close(),P?.dispose(),U?.dispose())}return{update:y,get gpuBytes(){return(P?P.image.width*P.image.height*4:0)+(U?U.width*U.height*8:0)+M*M*8},load:()=>D??=b(),dispose:z}}function Jh([i,e,t,n,s,r,o],a){e.repeat.set(.25,.25);let l=new hi({map:i,normalMap:e,roughnessMap:t});a&&(l.defines.MULTILANE=1),l.normalScale.set(.48,.48),o&&(l.defines.ROAD_DETAIL=1);let c=l.userData.beam=a?.userData.beam??{value:0},u=l.userData.rain=a?.userData.rain??{value:0};return l.onBeforeCompile=h=>{h.uniforms.beam=c,h.uniforms.wetRoad=u;for(let[d,f]of Object.entries({stone:n,soil:s,grass:r,cracks:o}))f&&(h.uniforms[d]={value:f});h.vertexShader=(a?`attribute vec3 roadInfo; varying vec3 vInfo;
`:"")+`attribute vec4 roadMask; varying vec4 vRoad;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vRoad=roadMask;`+(a?"vInfo=roadInfo;":"")),h.fragmentShader=(a?`varying vec3 vInfo;
`:"")+Vy+h.fragmentShader.replace("#include <map_fragment>",Gy).replace("#include <opaque_fragment>",`
          float cone = smoothstep(-3.52,-2.24,p.x)*(1.-smoothstep(3.2,4.,p.x));
          outgoingLight += vec3(.082,.074,.055)*mix(.36,1.,diffuseColor.r*2.)*cone*beam*(1.-smoothstep(6.,45.,gl_FragCoord.z/gl_FragCoord.w));
          #include <opaque_fragment>
        `).replace("#include <roughnessmap_fragment>",`
        float roughnessFactor=mix(.94,clamp(.54+.44*orm.g-.17*wetRoad-.08*tracks+.09*paint,.38,1.),paved);`).replace("#include <normal_fragment_maps>",`
        vec3 detail=texture2D(normalMap,vNormalMapUv).xyz*2.-1.;
        detail.xy*=normalScale*mix(.28,1.,paved);
        normal=normalize(tbn*detail);`)},l}var Vy=`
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
`,Gy=`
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
`;var Gp={low:[256,256,1,2],high:[512,512,4,1],ultra:[1024,512,8,.5]},Hy={Asphalt001:{256:[17742,3906,8158],512:[87362,67838,51826],1024:[345382,390914,213640]},Gravel018:{256:[18300],512:[65268]},brown_mud_leaves_01:{256:[18208],512:[80662]},Grass004:{256:[18654],512:[85026]},asphalt_02:{512:[70968]}};function Wy(i="low"){let[e,t,n,s]=Gp[i]??Gp.low,r=[];function o(a,l,c=0){let u=a+"/"+l+"/"+["diff","nor","orm"][c]+".webp";r.push({path:u,size:l,bytes:Hy[a][l][c],color:c===0})}for(let a=0;a<3;a++)o("Asphalt001",e,a);for(let a of["Gravel018","brown_mud_leaves_01","Grass004"])o(a,t);return e>256&&o("asphalt_02",512),{files:r,anisotropy:n,step:s,bytes:r.reduce((a,l)=>a+l.bytes,0)}}function Xy({start:i,end:e,sample:t,extent:n=9,step:s=2,accesses:r=[],deck:o=!1,shade:a=()=>1,shore:l=()=>-100}){if(!(e>i&&s>0&&n>4))throw RangeError("Dimensions de route");let c=new Set([i,e]);for(let v=i+s;v<e;v+=s)c.add(v);for(let{from:v,to:L}of r){if(!(L>v))throw RangeError("Acc\xE8s invers\xE9");for(let E of[v-4,v,(v+L)/2,L,L+4])E>i&&E<e&&c.add(E)}let u=[0,2,4];for(let v=4.5;v<n;v+=v<7?1:2)u.push(v);u.push(n);let h=u.slice(1).reverse().map(v=>-v).concat(u),d=[],f=[],m=[],_=[],g=[],p=new q,C=new q;for(let v of[...c].sort((L,E)=>L-E))for(let L of h){let E=d.length/3,T=t(v,L);d.push(T.x,T.y,T.z),p.subVectors(t(v,L+.05),t(v,L-.05)),C.subVectors(t(v+.05,L),t(v-.05,L)),p.cross(C).normalize(),f.push(p.x,p.y,p.z),m.push(L,v);let I=1e4;if(!o)for(let{from:x,to:y,side:A=1}of r)L*A>0&&(I=Math.min(I,Math.max(x-v,v-y)));if(_.push(I,o?1:0,a(v,L),l(v,L)),E>=h.length&&L!==-n){let x=E-h.length-1;g.push(x,x+1,E,x,E,E-1)}}let M=new St;for(let[v,L,E]of[["position",d,3],["normal",f,3],["uv",m,2],["roadMask",_,4]])M.setAttribute(v,new Qe(L,E));return M.setIndex(g),M}function Hp({baseURL:i,profile:e="low",meadow:t,maxBytes:n=1572864}){let s=Wy(e),r=new AbortController,o=[],a=new Map,l,c,u;function h(){for(let m of o)m.userData.sharedMeadow||(m.dispose(),m.image.close());o.length=0}async function d(){let{signal:m}=r;if(!i||s.bytes>n||m.aborted)return!1;try{for(let _ of s.files){if(t&&_.path.startsWith("Grass004/")){let v=await t();if(m.aborted)return!1;o.push(v);continue}let g=await fetch(new URL(_.path,i),{signal:m});if(!g.ok)throw Error(_.path);let p=await g.blob();if(p.size!==_.bytes)throw Error(_.path);let C=await createImageBitmap(p,{imageOrientation:"flipY",colorSpaceConversion:"none"});if(m.aborted||C.width!==_.size||C.height!==_.size)throw C.close(),Error(_.path);let M=new Gt(C);o.push(M),_.color&&(M.colorSpace=Tt),M.wrapS=M.wrapT=$t,M.anisotropy=s.anisotropy,M.needsUpdate=!0}return l=Jh(o),!0}catch{return h(),!1}}function f(m){let _=a.get(m);if(_){m.removeFromParent(),m.geometry.dispose();for(let[g,p]of _)g.visible=p;a.delete(m)}}return{get gpuBytes(){return o.reduce((m,_)=>m+(_.userData.sharedMeadow?0:_.image.width**2*16/3),0)},get multi(){return c??=Jh(o,l)},get material(){return l},load:()=>u??=d(),mount(m,_,g=[]){if(!l||r.signal.aborted)return null;let p=new Ht(Xy({step:s.step,..._}),l);p.receiveShadow=!0,m.add(p),a.set(p,g.map(C=>[C,C.visible]));for(let C of g)C.visible=!1;return p},remove:f,dispose(){if(!r.signal.aborted){r.abort();for(let m of a.keys())f(m);c?.dispose(),l?.dispose(),h()}}}}var xa=new URL("../library/v7/",document.currentScript?.src||document.baseURI),qy=["low","high","ultra"];function qp(){let i=new URLSearchParams(location.search).get("v7");if(i==="off"||i==="0")return null;if(qy.includes(i))return i;let e=navigator.hardwareConcurrency||4,t=navigator.deviceMemory;return e<=4||t&&t<=4?"low":"high"}var Wp={pine:{glb:"pine_tree_01/pine_tree_01_a",h:20.35,imp:{file:"pine_tree_01_a",w:9.109,h:21.371,cy:10.097}},fir:{glb:"fir_sapling_medium/fir_sapling_medium_a",h:8.82,imp:{file:"fir_sapling_medium_a",w:5.548,h:9.262,cy:4.327}},leaf:{glb:"tree_small_02/tree_small_02",h:4.55,imp:{file:"tree_small_02",w:5.936,h:4.783,cy:2.253}}},Xp={boulder:{id:"boulder_01",size:1.8,lods:[100,25],imp:{r:1.126,c:[-.119,.43,-.034]}},cliff:{id:"rock_face_01",size:4.9,lods:[150,50,15],imp:null},fern:{id:"fern_02",size:.9,lods:[80,15],imp:null,variants:["fern_02_a","fern_02_b","fern_02_c","fern_02_d"]}},Cc={Grass004:{low:[512,0,0],high:[1024,512,0],ultra:[1024,1024,0],tile:3.2,relief:.9},mossy_rock:{low:[256,256,0],high:[512,512,256],ultra:[1024,512,512],tile:3}},Yy=[[/_cards_diff_512\.webp$/,"_cards_diff_1024.webp"],[/_cards_nor_256\.webp$/,"_cards_nor_512.webp"],[/_cross_diff_256\.webp$/,"_cross_diff_512.webp"],[/_cross_nor_128\.webp$/,"_cross_nor_256.webp"],[/tex\/(pine_tree_01|fir_sapling_medium|tree_small_02)\/256\//,"tex/$1/512/"],[/tex\/(boulder_01|rock_face_01)\/512\/(diff|nor)\.webp$/,"tex/$1/1024/$2.webp"],[/tex\/(boulder_01|rock_face_01|fern_02)\/256\/orm\.webp$/,"tex/$1/512/orm.webp"]];function Yp({renderer:i,scene:e,camera:t,profile:n,sky:s,ambient:r,sun:o}){let a=new xs;n==="ultra"&&a.setURLModifier(S=>Yy.reduce((H,[X,j])=>H.replace(X,j),S));let l=new vs(a),c=new Jn(a),u=new Map;a.addHandler(/\.webp$/i,{load(S,H,X,j){let ne=a.resolveURL(new URL(S,xa).href);u.has(ne)||u.set(ne,c.loadAsync(S)),u.get(ne).then(Ce=>H(Ce.clone()),j)}});let h={textures:new Set,materials:new Set,geometries:new Set,meshes:[]},d={profile:n,ready:!1,failed:null,bytes:0,files:0,gpuTextures:0,instances:{},frame:[]},f=null,m=!1,_=!1,g=null,p=!1,C=!1,M={},v=new Map;function L(S,H){if(v.has(S))return v.get(S);let X=S;if((n==="low"||H&&n!=="ultra")&&X.isMeshStandardMaterial){let j=new hn({map:X.map,normalMap:X.normalMap,alphaTest:X.alphaTest,side:X.side,color:X.color,vertexColors:X.vertexColors});h.materials.add(j),X.dispose(),X=j}X.fog=!0,X.alphaTest>0&&(X.alphaTest=.22,X.color.multiplyScalar(1.34),X.toneMapped=!1),X.map&&(X.map.anisotropy=n==="low"?2:4),h.materials.add(X);for(let j of["map","normalMap","roughnessMap","metalnessMap","aoMap"])X[j]&&h.textures.add(X[j]);return v.set(S,X),X}function E(S,H,X){let j=new ds(S,H,X);return j.count=0,j.frustumCulled=!1,j.instanceMatrix.setUsage(qr),e.add(j),h.meshes.push(j),j}function T(S,H,X=!1){let j=[];return _||(S.updateMatrixWorld(!0),S.traverse(ne=>{if(ne.isMesh){if(H){let Ce=ne,Re=!1;for(;Ce;)Re||=Ce.name===H,Ce=Ce.parent;if(!Re)return}h.geometries.add(ne.geometry),j.push({geometry:ne.geometry,material:L(ne.material,X),local:ne.matrixWorld.clone()})}})),j}function I(S,H,X=null){if(_)return;let j={name:S,levels:H.map(ne=>({px:ne.px,parts:ne.parts.map(Ce=>({...Ce,mesh:E(Ce.geometry,Ce.material,64)}))})),imp:X,list:[]};if(X){let ne=new ft(1,1);ne.setAttribute("cell",new li(new Float32Array(64),1).setUsage(qr)),h.geometries.add(ne),X.mesh=E(ne,X.material,64)}M[S]=j,d.instances[S]=[0,0,0,0]}function x(S){h.textures.add(S);let H=new kt({map:S,toneMapped:!1,alphaTest:.3,side:wt});return H.onBeforeCompile=X=>{X.vertexShader=`attribute float cell;
`+X.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv = vec2((mod(cell, 4.0) + vMapUv.x) / 4.0, 1.0 - (floor(cell / 4.0) + 1.0 - vMapUv.y) / 2.0);`)},H.customProgramCacheKey=()=>"v7-impostor",h.materials.add(H),H}let y=(S,H=!0)=>new Promise((X,j)=>c.load(new URL(S,xa).href,ne=>{if(_){ne.dispose(),j(new Error("disposed"));return}H&&(ne.colorSpace=Tt),h.textures.add(ne),X(ne)},void 0,j)),A=new Map;function B(S,H=!0){return A.has(S)||A.set(S,y(S,H)),A.get(S)}let P=S=>new Promise((H,X)=>l.load(new URL(S,xa).href,H,void 0,X));async function U(){let S=n==="low",H=[];for(let[X,j]of Object.entries(Wp))H.push((async()=>{let[ne,Ce,Re]=await Promise.all([S?null:P("models/"+j.glb+"_lod0.glb"),P("models/"+j.glb+"_lod1.glb"),B("impostors/"+j.imp.file+(n==="ultra"?"_imp_512.webp":"_imp_256.webp"))]);if(_)return;let Fe=[];ne&&Fe.push({px:100,parts:T(ne.scene)}),Fe.push({px:25,parts:T(Ce.scene,null,!0)}),I(X,Fe,{...j.imp,material:x(Re)}),M[X].height=j.h,M[X].tree=!0})());for(let[X,j]of Object.entries(Xp))H.push((async()=>{let ne=j.lods.map((Fe,Ae)=>"models/"+j.id+"/"+j.id+"_lod"+Ae+".glb"),Ce=await Promise.all(ne.map((Fe,Ae)=>S&&Ae===0?null:P(Fe))),Re=j.imp?await B("impostors/"+j.id+"_imp_512.webp"):null;if(!_)for(let Fe of j.variants||[null]){let Ae=[];Ce.forEach((ve,Ie)=>ve&&Ae.push({px:j.lods[Ie],parts:T(ve.scene,Fe,Ie>0)})),I(Fe?X+":"+Fe:X,Ae,Re?{r:j.imp.r,c:j.imp.c,w:2*j.imp.r,h:2*j.imp.r,cy:j.imp.c[1],material:x(Re),prop:!0}:null),M[Fe?X+":"+Fe:X].height=j.size}})());await Promise.all(H)}let D=null;function N(S,H,X,j){let ne=Cc[S],[Ce,Re,Fe]=ne[n],Ae=j?n==="low"?new hn({color:H,side:wt}):new hi({color:H,side:wt,roughness:1,metalness:0}):new kt({color:H,side:wt});h.materials.add(Ae);let ve={value:null};j||(Ae.toneMapped=!1,Ae.onBeforeCompile=Xe=>{Xe.uniforms.v7Nor=ve,Xe.uniforms.v7Relief={value:ne.relief},Xe.fragmentShader=`uniform sampler2D v7Nor;
uniform float v7Relief;
`+Xe.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
          #ifdef USE_MAP
          vec3 v7n = texture2D(v7Nor, vMapUv).xyz * 2.0 - 1.0;
          const vec3 v7L = vec3(-0.35, 0.45, 0.82);
          diffuseColor.rgb *= clamp(1.0 + v7Relief * (dot(normalize(v7n), normalize(v7L)) - normalize(v7L).z), 0.55, 1.35);
          #endif`)},Ae.customProgramCacheKey=()=>"v7-ground-"+(Re?"relief":"flat"));let Ie=(Xe,qe,Me)=>qe?B(`surfaces/${S}/${qe}/${Xe}.webp`,Me).then(et=>(et.wrapS=et.wrapT=$t,et.anisotropy=n==="low"?2:4,et)):null;return fa().then(()=>Promise.all([Ie("diff",Ce,!0),Ie("nor",Re,!1),Ie("orm",Fe,!1)])).then(([Xe,qe,Me])=>{_||(Ae.map=Xe,j?(Ae.normalMap=qe,Me&&(Ae.roughnessMap=Me,Ae.aoMap=Me,Ae.aoMapIntensity=.6)):qe?ve.value=qe:Ae.onBeforeCompile=()=>{},Ae.color.setHex(X.tint??16777215),Ae.needsUpdate=!0,b(Ae))}).catch(()=>{X.map&&!_&&(Ae.map=X.map,Ae.color.copy(X.color),Ae.needsUpdate=!0)}),Ae}let w=new Map;function b(S){let H=w.get(S)||1;for(let X of["map","normalMap","roughnessMap","aoMap"])S[X]&&S[X].repeat.set(H,H)}function z(S){return!C||!m?S:(D||(D={...S,meadow:N("Grass004",6261300,S.meadow,!1),rock:N("mossy_rock",8222833,S.rock,!0)},w.set(D.meadow,9/Cc.Grass004.tile),w.set(D.rock,6/Cc.mossy_rock.tile)),D)}let V=Hp({baseURL:new URL("surfaces/",xa),profile:n,async meadow(){let S=await B("surfaces/Grass004/"+Cc.Grass004[n][0]+"/diff.webp");return S.wrapS=S.wrapT=$t,S.anisotropy=n==="low"?2:4,S.userData.sharedMeadow=!0,S}}),F=new Map,W=new q;function re(S){if(!!f===S)return;if(!S){f.dispose(),f=null,e.add(s,r,o),s.material.map.needsUpdate=!0;return}e.remove(s,r,o),s.material.map.dispose(),f=Vp(e,i,{profile:n,baseURL:new URL("sky/",xa),azimuth:-1.84});let H=f;d.sky="gradient",H.load().then(X=>{H===f&&(d.sky=X)})}function oe(S,H,X){let j=V.mount(S,{start:H,end:H+100,extent:20,...X});j&&F.set(H,j)}function xe(S,H,X,j,ne,Ce,Re){let Fe=M[S];return Fe?(Fe.list.push({x:H,y:X,z:j,rot:ne,scale:Ce,sector:Re,level:-1}),!0):!1}function ie(S,H,X,j,ne,Ce,Re){if(!m)return!1;let Fe=S==="birch"?"leaf":ne<14?"fir":"pine";return xe(Fe,H,X,j,Ce,ne/Wp[Fe].h,Re)}function he(S,H,X,j,ne,Ce,Re,Fe=0){if(!m)return!1;let Ae=Xp[S];return xe(Ae.variants?S+":"+Ae.variants[Fe%Ae.variants.length]:S,H,X,j,ne,Ce,Re)}function Se(S){V.remove(F.get(S)),F.delete(S);for(let H of Object.values(M))H.list=H.list.filter(X=>X.sector!==S)}function Oe(){for(let S of F.values())V.remove(S);F.clear();for(let S of h.meshes)S.count=0;for(let S of Object.values(M))S.list.length=0}let Te=new lt,nt=new lt,xt=new Ln,Z=new q,we=new q,me=new q(0,1,0),_e=new ps,ge=new Sn,ke=new Be;function Le(S,H){if(S.instanceMatrix.count>=H)return S;let X=2**Math.ceil(Math.log2(H)),j=new ds(S.geometry,S.material,X);return j.frustumCulled=!1,j.instanceMatrix.setUsage(qr),S.geometry.attributes.cell&&S.geometry.attributes.cell.count<X&&S.geometry.setAttribute("cell",new li(new Float32Array(X),1).setUsage(qr)),e.remove(S),S.dispose(),e.add(j),h.meshes[h.meshes.indexOf(S)]=j,j}function se(S,H,X,j){let ne=H.length;for(let Ce=j?1:0;Ce<H.length;Ce++)if(S>=H[Ce].px){ne=Ce;break}return X<0||ne===X||j&&X===0?ne:ne<X?S>=H[X-1].px*1.15?ne:X:S<H[X].px*.85?ne:X}let Ee=0;function ue(S,H,X,j,ne,Ce){if(!C||!m)return;f.update(t,W.set(j,ne,Ce),H,X),V.material&&(V.material.userData.beam.value=Math.max(H.darkness,H.shelter),V.material.userData.rain.value=H.rain*(1-H.shelter)),D?.meadow.map&&D.meadow.color.setScalar(1-.66*H.darkness-.17*H.cloud);let Re=performance.now();Ee&&(d.frame.push(Re-Ee),d.frame.length>240&&d.frame.shift()),Ee=Re,i.getDrawingBufferSize(ke);let Fe=ke.y/(2*Math.tan(t.fov*Math.PI/360));t.updateMatrixWorld(),_e.setFromProjectionMatrix(Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let Ae=t.position,ve=n==="low"||S<.7,Ie=H.darkness||0,Xe=H.cloud||0,qe=1-.55*Ie-.2*Xe;for(let Me of Object.values(M)){let et=Me.levels.map(()=>0),Q=0,Ue=Me.list.length;for(let Ne of Me.levels)for(let Pe of Ne.parts)Pe.mesh=Le(Pe.mesh,Ue);Me.imp&&(Me.imp.mesh=Le(Me.imp.mesh,Ue));let ze=Me.imp?.mesh.geometry.attributes.cell;for(let Ne of Me.list){let Pe=Me.height*Ne.scale;if(ge.center.set(Ne.x,Ne.y+Pe*.5,Ne.z),ge.radius=Pe*.75,!_e.intersectsSphere(ge))continue;let ye=Pe*Fe/Math.max(1,Ae.distanceTo(ge.center)),Ze=se(ye,Me.levels,Ne.level,ve&&Me.tree&&Me.levels.length>1);if(Ne.level=Ze,Ze<Me.levels.length){Te.compose(Z.set(Ne.x,Ne.y,Ne.z),xt.setFromAxisAngle(me,Ne.rot),we.setScalar(Ne.scale));for(let rt of Me.levels[Ze].parts)rt.mesh.setMatrixAt(et[Ze],nt.multiplyMatrices(Te,rt.local));et[Ze]++}else if(Me.imp){let rt=Ae.x-Ne.x,It=Ae.z-Ne.z,ct=Math.atan2(rt,It),Zt=Math.round((ct-Ne.rot)/(Math.PI/4))%8;Zt<0&&(Zt+=8);let dn=Me.imp.c?Me.imp.c[0]:0,In=Me.imp.c?Me.imp.c[2]:0,zt=Math.cos(Ne.rot),Fn=Math.sin(Ne.rot);Te.compose(Z.set(Ne.x+(dn*zt+In*Fn)*Ne.scale,Ne.y+Me.imp.cy*Ne.scale,Ne.z+(-dn*Fn+In*zt)*Ne.scale),xt.setFromAxisAngle(me,ct),we.set(Me.imp.w*Ne.scale,Me.imp.h*Ne.scale,1)),Me.imp.mesh.setMatrixAt(Q,Te),ze.setX(Q,Zt),Q++}}Me.levels.forEach((Ne,Pe)=>{for(let ye of Ne.parts)ye.mesh.count=et[Pe],ye.mesh.instanceMatrix.needsUpdate=!0,ye.mesh.castShadow=n!=="low"&&Me.tree&&Pe===0&&et[Pe]>0}),Me.imp&&(Me.imp.mesh.count=Q,Me.imp.mesh.instanceMatrix.needsUpdate=!0,ze.needsUpdate=!0,Me.imp.material.color.setScalar(qe)),d.instances[Me.name]=[...et,Q]}}function k(){let S=performance.getEntriesByType("resource").filter(ne=>ne.name.includes("/library/v7/"));d.files=S.length,d.bytes=S.reduce((ne,Ce)=>ne+(Ce.transferSize||Ce.encodedBodySize||0),0);let H=0,X=new Set;for(let ne of h.textures){if(X.has(ne.source))continue;X.add(ne.source);let Ce=ne.image;Ce?.width&&(H+=Ce.width*Ce.height*4*(4/3))}d.gpuTextures=H+V.gpuBytes+(f?.gpuBytes||0);let j=[...d.frame].sort((ne,Ce)=>ne-Ce);d.frameP50=j.length?j[Math.floor(j.length*.5)]:null,d.frameP95=j.length?j[Math.floor(j.length*.95)]:null}return{get active(){return C},get ready(){return m},journey(S,H){C=!!S&&!_,re(C&&m),Oe(),!(!C||p)&&(p=!0,g=H,fa().then(async()=>{_||(await U(),_||(d.road=await V.load()))}).then(()=>{_||(m=d.ready=!0,C&&(re(!0),g?.()))}).catch(X=>{if(!_){d.failed=String(X?.message||X),m=d.ready=!1,re(!1),Oe();for(let j of Object.values(M))j.list.length=0}}))},get multiMaterial(){return V.multi},get paved(){return C&&m&&!!V.material},terrain:z,road:oe,tree:ie,prop:he,drop:Se,clear:Oe,update:ue,snapshot(){return k(),{...d,frame:void 0,active:C,instances:JSON.parse(JSON.stringify(d.instances))}},dispose(){re(!1),V.dispose(),_=!0,C=!1;for(let S of h.meshes)e.remove(S),S.dispose();for(let S of h.geometries)S.dispose();for(let S of h.materials)S.dispose();for(let S of h.textures)S.dispose();A.clear(),u.clear()}}}function Zy(i,e=!1){let t=i.getContext("webgl2",{antialias:!0,alpha:!!e});if(!t)throw Error("WebGL 2");let n=new gc({canvas:i,context:t}),s=new Co,r=new nn(51,1,.12,1150),{sin:o,cos:a,PI:l,atan:c,abs:u}=Math,h=q,d=247;function f(){return d=d*16807%2147483647,d/2147483647}function m(R,G,K){if(e&&R>=1024)return new Gt;let te=document.createElement("canvas");te.width=R,te.height=G,K(te.getContext("2d"),R,G);let J=new Gs(te);return J.colorSpace=Tt,J.wrapS=J.wrapT=$t,J.anisotropy=4,J}let _=new Set;function g(R){return _.add(R),R}let p=(R,G=null)=>g(new kt({color:R,map:G,side:wt})),C=(R,G=null)=>g(new hn({color:R,map:G,side:wt}));function M(R,G,K=s,te=0,J=0,Y=0){let ae=new Ht(R,G);return K.add(ae),ae.position.set(te,J,Y),ae}function v(R,G,K,te,J,Y,ae,ce){return M(new Dn(Y,ae,ce),G,R,K,te,J)}s.fog=new Ao(11254448,.0056);let L=new Zs(16775935,11182491,1.94);s.add(L);let E=new di(16772548,2.1);E.position.set(-5,7,-4),s.add(E);let T=m(4096,1024,(R,G,K)=>{let te=R.createLinearGradient(0,0,0,550);for(let[Y,ae]of[[0,"#2c78bd"],[.56,"#72b7e5"],[.91,"#ffecc7"],[1,"#eeddb9"]])te.addColorStop(Y,ae);R.fillStyle=te,R.fillRect(0,0,G,K);for(let Y=0;Y<100;Y++){let ae=f()*G,ce=220+f()*245,pe=10+f()*45;for(let le=0;le<90;le++){let be=f()-.5;R.fillStyle="rgba(255,253,241,.12)",R.beginPath(),R.ellipse(ae+be*pe*5,ce-pe*f()*(1-u(be)*2),pe*(.2+f()*.6),pe*.24,0,0,7),R.fill()}}for(let Y=0;Y<4;Y++){R.fillStyle=["#a8b7c1","#90a7ae","#728e94","#617d76"][Y];for(let ae=0;ae<G;ae++){let ce=ae*2*l/G,pe=432+Y*17+24*o(9*ce+Y*5)+11*o(26*ce+Y*7)+4*o(71*ce)+3*f();R.fillRect(ae,pe,1,600)}}let J=R.createLinearGradient(0,414,0,505);J.addColorStop(0,"#84999b00"),J.addColorStop(1,"#84999b"),R.fillStyle=J,R.fillRect(0,414,G,610)}),I=M(new Qt(600,600,942,100,1,!0),p(16777215,T));I.material.fog=!1,e||(I.material.onBeforeCompile=R=>{R.uniforms.hazeTint={value:s.fog.color},R.fragmentShader=`uniform vec3 hazeTint;
`+R.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
       diffuseColor.rgb = mix(hazeTint, diffuseColor.rgb, smoothstep(.50, .618, vMapUv.y));`)}),I.material.depthWrite=!1,I.renderOrder=-2;let x=ga(),y=x.seed%628/100,A=R=>x.parts[Math.max(0,Math.min(14,R))];function B(R){let G=R/100-.5,K=Math.floor(G),te=G-K;return A(K).height+(A(K+1).height-A(K).height)*te*te*(3-2*te)}let P=R=>x.map==="alsace"?5*o(R/22+y):27*o(R/85+y)+10*o(R/48-y),U=R=>x.map==="alsace"?.47*o(R/23+y):(3*a(R/81+y)+1.2*o(R/44))*B(R),D=R=>-c((P(R+1)-P(R-1))/2),N=null,w=0,b=gi,z=R=>Pp(R-w),V=new URLSearchParams(location.search).get("multilane")!=="off";function F(R=!1){if(N?.dispose(),N=null,R&&V&&$?.paved&&W())try{N=_p(x,O,$.multiMaterial,(G,K)=>new h(P(G)+K,Te(G,K),-G))}catch(G){console.warn("Repli E18",G)}w=N?.layout.reverse?1500-gi.to-gi.from:0,b={...gi,from:gi.from+w,to:gi.to+w}}let W=()=>bs(x),re=R=>x.pump!=null&&u(R-x.pump)<52,oe=R=>re(R)||x.map!=="alsace"&&["station","parking","peage"].includes(x.game)&&[383,758,1133,1508].some(G=>u(G-R)<15);function xe(R,G){let K=pe=>{let le=A(pe).kind;return le==="coast"?G?0:pe%3===1?.3:1:le==="village"||le==="urban"?.3:1},te=Math.floor(R/100),J=R-te*100;if(J>=30&&J<=70)return K(te);let[Y,ae,ce]=J<30?[K(te-1),K(te),(J+30)/60]:[K(te),K(te+1),(J-70)/60];return Y+(ae-Y)*ce*ce*(3-2*ce)}function ie(R){let G=Math.floor(R/100),K=R-G*100,te=Y=>A(Y).kind==="coast",J=Y=>Y>=1?1:Y*Y*(3-2*Y);return te(G)?(te(G-1)?1:J(K/30))*(te(G+1)?1:J((100-K)/30)):0}let he=R=>{let G=20+3.2*o(R/23+1.3)+2.1*o(R/9.7+4)+(1-ie(R))*35;if(!$?.paved)return G;let K=x.side>0&&x.pump!=null?1-fn.smoothstep(u(R-x.pump),40,66):0;return Math.max(G,26*K,N?N.reserve(R,x.side)+8:0)},Se=R=>U(R)-.5,Oe=(R,G)=>G*x.side>=8&&[Math.floor(R/100),Math.floor((R+3)/100),Math.floor((R-3)/100)].some(K=>A(K).kind==="coast");function Te(R,G){if(!N)return nt(R,G);let K=N.reserve(R,G);return u(G)<=K?U(R):fn.lerp(U(R),nt(R,G),fn.smoothstep(u(G),K,K+4))}function nt(R,G){if(oe(R)&&G>0&&G<18)return U(R);let K=B(R),te=0,J=0;if(W()&&G*x.side>=8){let ae=ie(R);if(ae>0){J=ae;let ce=Math.min(1,Math.max(0,(u(G)-he(R)+9)/13)),pe=Math.min(1,(u(G)-8)/4);te=ae*pe*pe*1.9*ce*ce*(3-2*ce)}}else if(G*x.side>=9){let ae=Math.floor(R/100),ce=pe=>A(pe).kind==="coast";if(ce(ae)||R%100===0&&ce(ae-1))return U(R)-.55}let Y=0;if(W()){let ae=u(G),ce=z(R);if(Y=Math.min(1,Math.max(0,(ae-11)/35))*(1-ce)*xe(R,G*x.side>0)*(6*o(R/173+G/97+y)*o(R/61-y)+4*o(R/89-G/53)+4),ce>0&&ae>6.6){let le=1-Math.min(1,Math.max(0,(ae-25)/55)),be=R>=b.from&&R<=b.to,Ve=Math.min(1,(ae-6.6)/(be?1:4+22*(1-ce)));Y+=ce*b.top*Ve*Ve*(3-2*Ve)*le*le*(3-2*le)}}return Y+U(R)-te+Math.max(0,u(G)-6)*(1-J)*K*(.081+.075*o(R/59+G/53+y)+.045*a(G/15)+(K>1.3?.105*(K-1.3):0))}function xt(R,G,K,te){for(let J=0;J<te;J++)R.fillStyle=f()>.5?"#ffffff20":"#00000026",R.fillRect(f()*G,f()*K,1+f()*2,1+f()*2)}let Z=m(512,1024,(R,G,K)=>{R.fillStyle="#575858",R.fillRect(0,0,G,K);for(let te of[65,187,325,447]){let J=R.createLinearGradient(te-45,0,te+45,0);J.addColorStop(0,"#16161700"),J.addColorStop(.5,"#16161730"),J.addColorStop(1,"#16161700"),R.fillStyle=J,R.fillRect(te-45,0,90,K)}R.fillStyle="#fffcde";for(let te of[15,489])R.fillRect(te,0,8,K);R.fillRect(251,0,10,340);for(let te=0;te<23;te++){R.beginPath(),R.strokeStyle=te%3?"#171f232b":"#ffffff12";let J=f()*G,Y=f()*K;R.moveTo(J,Y);for(let ae=0;ae<12;ae++)R.lineTo(J+=f()*10-4,Y+=f()*14);R.stroke()}xt(R,G,K,19e4)}),we=["#9ca849","#d2ad54","#809142","#b5bb52","#a99351","#759447"].map(R=>p(16777215,m(256,256,(G,K,te)=>{G.fillStyle=R,G.fillRect(0,0,K,te);for(let J=0;J<256;J+=8)G.fillStyle="#30270925",G.fillRect(J,0,3,te);for(let J=0;J<550;J++)G.fillStyle=J%2?"#24351f12":"#f4df831c",G.fillRect(f()*K,f()*te,2+f()*6,3+f()*18);xt(G,K,te,3e4)}))),me=p(16777215,m(256,256,(R,G,K)=>{R.fillStyle="#837868",R.fillRect(0,0,G,K);for(let te=0;te<16;te++)for(let J=-1;J<8;J++)R.fillStyle=["#c8b296","#c2ad92","#d1bc9f","#bda98f"][Math.floor(f()*4)],R.fillRect(J*32+te%2*16,16*te,31,15);xt(R,G,K,13e3)})),_e=p(16777215,Z),ge=p(12168334),ke=we[0],Le,se;function Ee(R,G,K,te,J,Y,ae=1,ce=0,pe=Te,le=[1,1,1]){let be=[],Ve=[],at=[],yt=[],je=typeof K=="function"?K:()=>K,Ft=typeof te=="function"?te:()=>te,Mt=$?.paved&&pe===Se?4:Math.ceil(u(Ft(R)-je(R))/(u(je(R))<12?1.6:6))||2,Jt=W();for(let Pt=R,Bn=0;Pt<=G;Pt+=2,Bn++){let es=0,Kt=0,kn=je(Pt),As=Ft(Pt);for(let zn=0;zn<=Mt;zn++){let yi=kn+(As-kn)*zn/Mt,fr=pe(Pt,yi);zn&&(es+=Math.hypot((As-kn)/Mt,fr-Kt)),Kt=fr,be.push(P(Pt)+yi,fr+ce,-Pt),Ve.push(Jt?u(As-kn)>.001?ae*es/u(As-kn):0:ae*zn/Mt,Pt/Y);let ts=pe===Te&&x.map!=="alsace"&&Pt>810+w&&Pt<883+w&&u(yi)<6?.43:1;for(let[ot,_n,yn]of se){if(u(ot-Pt)>yn)continue;let vn=((ot-Pt)**2+(yi-_n)**2)/(yn*yn);vn<1&&(ts=Math.min(ts,.42+.58*vn*vn))}let dr=typeof le=="function"?le(Pt,yi):le;yt.push(ts*dr[0],ts*dr[1],ts*dr[2]);let Pi=Bn*(Mt+1)+zn;Bn&&zn&&at.push(Pi-Mt-2,Pi-Mt-1,Pi,Pi-Mt-2,Pi,Pi-1)}}let en=new St;en.setAttribute("position",new Qe(be,3)),en.setAttribute("uv",new Qe(Ve,2)),en.setAttribute("color",new Qe(yt,3)),en.setIndex(at),J.vertexColors=!0,$&&!J.isMeshBasicMaterial&&en.computeVertexNormals(),M(en,J,Le)}let ue=m(384,512,(R,G,K)=>{R.fillStyle="#544130",R.beginPath(),R.moveTo(180,512),R.lineTo(193,100),R.lineTo(202,512),R.fill();for(let te=0;te<85;te++){let J=f()*6.28,Y=Math.sqrt(f()),ae=192+138*a(J)*Y,ce=211+140*o(J)*Y;R.strokeStyle="#4c412a",R.lineWidth=4,R.beginPath(),R.moveTo(192,390),R.lineTo(ae,ce),R.stroke();for(let pe=0;pe<230;pe++){let le=f()*6.28,be=f()*45;R.fillStyle=["#263d23","#3b5727","#56722c","#829738","#acb842"][Math.max(0,Math.min(4,Math.floor(1.7+(190-ae-ce+200)/145-o(le)*be/31+f())))],R.beginPath(),R.arc(ae+a(le)*be,ce+o(le)*be,2+f()*8,0,7),R.fill()}}}),k=p(16777215,ue);k.alphaTest=.43;let S=p(16777215,m(128,128,R=>{let G=R.createRadialGradient(64,64,5,64,64,64);G.addColorStop(0,"#201707a0"),G.addColorStop(1,"#20170700"),R.fillStyle=G,R.fillRect(0,0,128,128)}));S.transparent=!0,S.depthWrite=!1;let H=p(16777215,m(256,64,R=>{for(let G=0;G<900;G++){let K=f()*256;R.strokeStyle=["#7b8324","#abb13a","#c1ac48","#727527"][G%4],R.lineWidth=1.6,R.beginPath(),R.moveTo(K,64),R.lineTo(K+f()*14-7,18+46*f()),R.stroke(),G%30===0&&(R.fillStyle=G%60?"#f8eaca":"#c4451a",R.fillRect(K,f()*36+6,3,4))}}));H.alphaTest=.42;let X=p(16777215,m(256,128,R=>{for(let G=0;G<256;G+=4){R.fillStyle="#594425",R.fillRect(G,32,4,96);for(let K=0;K<20;K++)R.fillStyle=["#486120","#78962b","#8f9e32","#384b17"][K%4],R.fillRect(G,16+63*f(),6,13)}}));X.alphaTest=.5;let j=C(5847594),ne=C(11880485),Ce=C(16770741),Re=C(16777215),Fe=["#ffe2ac","#e9a160","#edc6a9","#d9e5d6"].map(R=>C(16777215,m(256,256,G=>{G.fillStyle=R,G.fillRect(0,0,256,256);for(let K=0;K<2;K++)for(let te=0;te<3;te++){let J=te*85,Y=K*128;G.fillStyle="#573425",G.fillRect(J,Y,7,128),G.fillRect(J,Y,86,9),G.fillStyle="#375349",G.fillRect(J+16,Y+34,60,55),G.fillStyle="#fff8e0",G.fillRect(J+28,Y+30,36,64),G.fillStyle="#375058";for(let ae=0;ae<4;ae++)G.fillRect(J+31+ae%2*16,Y+34+Math.floor(ae/2)*28,13,25);G.fillStyle="#792c20",G.fillRect(J+26,Y+93,40,9)}xt(G,256,256,4e3)})));function Ae(R,G,K,te,J,Y){let ae=new mt;R.add(ae),ae.position.set(G,K,te),ae.rotation.y=f()*.6-.3;let ce=["sud","balkans"].includes(Y.zone);if(Y.kind==="urban"){let le=2+Math.floor(f()*5);for(let be=0;be<le;be++)v(ae,lr[(le+(ce?0:1))%3],0,2+be*4,0,10,4.05,10);v(ae,Fn,0,4*le+.2,0,10.5,.4,10.5),v(ae,Ce,2,4*le+1,0,3,1.5,2);return}if(Y.zone!=="rhin"){if(v(ae,ce?lr[0]:lr[1],0,2.4,0,7,7.2,9),ce){v(ae,ne,0,6,0,7.8,.4,9.7),v(ae,Ce,1,6.6,0,2,1.2,3);return}}else v(ae,Fe[Math.floor(f()*4)],0,2.75,0,7,6.5,9);v(ae,j,0,1.32,4.55,1.22,2.77,.16);for(let le of[-1,1])v(ae,j,2.2*le,3.54,4.61,1.7,.16,.41),v(ae,ne,2.2*le,3.72,4.69,1.13,.21,.23),v(ae,Fn,le*3.54,2.7,.4,.15,5.6,.15);if(Y.zone==="alpes"){v(ae,j,0,3.34,4.91,7,.2,1.13);for(let le=-8;le<=8;le++)v(ae,j,le*.4,3.85,5.37,.19,1,.12)}let pe=new ci;pe.moveTo(-3.5,6),pe.lineTo(0,10),pe.lineTo(3.5,6),M(new Xo(pe,{depth:9,bevelEnabled:!1}),Ce,ae,0,0,-4.5);for(let le of[-1,1])v(ae,Y.zone==="ouest"||Y.zone==="nord"?Fn:ne,le*1.95,7.85,0,6,.28,10).rotation.z=-le*.85,v(ae,j,le*1.3,7,4.52,.17,2.1,.12);v(ae,j,0,7.9,4.53,.22,4,.1),v(ae,j,0,7,4.52,5.5,.18,.1),v(ae,Ce,2,8,-2,.67,3,.78),J&&(v(ae,Ce,0,9,3,4,19,4),v(ae,j,0,16,5.02,1.4,2.4,.15),M(new Hs(3.4,12,8),Fn,ae,0,24,3))}function ve(R,G,K,te,J=[0,1,2,3]){let Y=Lp(2),ae=ot=>ot[Math.floor(f()*ot.length)],ce=te==="church",pe=te==="barn",le=ce?8.5:pe?9+f()*3:5.6+f()*3.4,be=ce?15:pe?13+f()*5:7+f()*3.5,Ve=ce||pe?1:f()<.4?2:1,at=ce?6.4:pe?4.6+f():Ve===2?5.7:3.1+f()*.4,yt=pe?.62:.68+f()*.12,je=ce?Y.render:pe?Y.walls[f()<.7?0:3]:Y.walls[ae(J)],Ft=ce||pe?Y.roofs[0]:Y.roofs[J.roof||0],Mt=D(G)+(ce?0:f()<.45?l/2:0)+(f()-.5)*.5,Jt=Math.cos(Mt),en=Math.sin(Mt),Pt=1/0,Bn=-1/0;for(let ot of[-1,-.33,.33,1])for(let _n of[-1,-.33,.33,1]){let yn=ot*(le+.6)/2,vn=_n*(be+.6+(ce?9:0))/2-(ce?2.2:0),Pn=Te(G-(-yn*en+vn*Jt),K+(yn*Jt+vn*en));Pt=Math.min(Pt,Pn),Bn=Math.max(Bn,Pn)}let es=Bn+.35,Kt=new mt;R.add(Kt),Kt.position.set(P(G)+K,es,-G),Kt.rotation.y=Mt;let kn=(ot,_n,yn,vn,Pn,Rs,ns)=>pa(v(Kt,ot.m,_n,yn,vn,Pn,Rs,ns),Pn,Rs,ns,ot.size),As=es-Pt+.4;kn(Y.stone,0,-As/2+.05,0,le+.3,As,be+.3),kn(je,0,at/2,0,le,at,be);let zn=le/2*Math.tan(yt),yi=new ci;yi.moveTo(-le/2,0),yi.lineTo(le/2,0),yi.lineTo(0,zn);for(let ot of[-1,1]){let _n=M(Dp(new gs(yi),je.size),je.m,Kt,0,at,ot*be/2);ot<0&&(_n.rotation.y=l);let yn=le/2/Math.cos(yt)+.55,vn=kn(Ft,ot*le/4+ot*.05,at+zn/2+.12,0,yn,.18,be+.9);vn.rotation.z=-ot*yt;for(let Pn of[-1,1]){let Rs=v(Kt,Y.trim,ot*le/4,at+zn/2+.05,Pn*(be/2+.47),yn,.22,.06);Rs.rotation.z=-ot*yt,v(Kt,Y.trim,ot*le/2,at/2,Pn*be/2,.2,at,.2)}}let fr=(ot,_n,yn,vn,Pn,Rs)=>{let ns=new mt;Kt.add(ns),ns.position.set(ot,_n,yn),ns.rotation.y=vn,v(ns,Y.trim,0,0,.03,Pn+.24,Rs+.24,.08),v(ns,Y.glass,0,0,.06,Pn,Rs,.05)},ts=ce?[3.2]:pe?[]:Ve===2?[1.6,4.2]:[1.65],dr=ce?[1.1,2.6]:[.95,1.15],Pi=(f()-.5)*(be-3);for(let ot of[-1,1]){let _n=Math.max(1,Math.floor((be-1.5)/2.6));for(let yn of ts)for(let vn=0;vn<_n;vn++){let Pn=-be/2+be/_n*(vn+.5);ot>0&&yn===ts[0]&&Math.abs(Pn-Pi)<1.4||fr(ot*le/2,yn,Pn,ot*l/2,dr[0],dr[1])}!ce&&!pe&&fr(0,Ve===2?4.2:at+zn*.35,ot*be/2,ot>0?0:l,.8,.9)}if(pe){let ot=new mt;Kt.add(ot),ot.position.set(le/2,1.6,0),ot.rotation.y=l/2,v(ot,Y.trim,0,0,.03,3.8,3.4,.08),kn({m:je.m,size:je.size},0,0,.06,3.4,3.1,.05);for(let _n of[-1,1])v(ot,Y.trim,0,0,.1,4.4,.16,.04).rotation.z=_n*.74}else{let ot=new mt;Kt.add(ot),ot.position.set(le/2,ce?1.3:1.12,ce?be/2-1.6:Pi),ot.rotation.y=l/2,v(ot,Y.trim,0,0,.03,ce?1.9:1.3,ce?2.8:2.35,.08),v(ot,Y.glass,0,-.06,.06,ce?1.5:1,ce?2.6:2.15,.05),f()<.5&&!ce&&v(Kt,Y.stone.m,le*.18,at+zn*.7,-be*.2,.6,1.6,.6)}if(ce){let ot=-be/2-2.1;kn(Y.render,0,6.5,ot,4.2,13,4.2),v(Kt,Y.glass,0,11.3,ot,4.26,1.4,1.2),v(Kt,Y.glass,0,11.3,ot,1.2,1.4,4.26);let _n=M(new Hs(3.2,9,4),Y.roofs[0].m,Kt,0,17.5,ot);_n.rotation.y=l/4,v(Kt,Y.trim,0,22.4,ot,.12,1.4,.12),v(Kt,Y.trim,0,22.6,ot,.7,.12,.12)}return Ze(R,P(G)+K,G,K,Math.max(le,be)+3),Math.max(le,be)/2+(ce?6:2)}function Ie(R,G){let K=ae=>{let ce=Math.sin(ae)*43758.5453;return ce-Math.floor(ce)},te=K(R*12.9898+G*78.233+x.seed);if(te>.38)return null;let J=R+22+K(te*91.7)*56,Y=G*(30+K(te*37.1)*24);return re(J)&&Y>0&&Y<40||G>0&&oe(J)||[383,758,1133,1508,156,1056,548].some(ae=>u(ae-J)<30)||Oe(J,Y)||ye(J,Y,30)||z(J)>0?null:[J,Y]}function Xe(R,G,K,te,J,Y,ae=[]){let ce=Ip({pine:Ts,birch:k,flowers:null},4),pe=(be,Ve)=>N?.blocked(be,Ve,4)||re(be)&&Ve>0&&Ve<21||Y&&u(Ve)<64||K>0&&oe(be)&&u(Ve)<26||u(Ve)<21&&[383,758,1133,1508,156,1056,548].some(at=>u(at-be)<19)||K===1&&G%300===0&&u(be-G-42)<11&&u(Ve)<13||ae.some(([at,yt,je])=>(at-be)**2+(yt-Ve)**2<je*je),le=Math.round(te.trees*1.15);for(let be=0;be<le;be++){let Ve=G+f()*100,at=Tc(Ve,K,x.seed);if(f()>.12+.88*at)continue;let je=f()<(at<.45?.55:.22),Ft=je?da.birch:da.pine,Mt=(je?7:8.5)+f()*(je?6:9)*(.7+.5*at),Jt=Mt*Ft.ratio,en=6.2+Jt/2,Pt=K*(en+(at>.6&&be%3?f()*14:f()*120)),Bn=P(Ve)+Pt,es=Te(Ve,Pt);if(pe(Ve,Pt)||J==="coast"&&u(Pt)>90||Oe(Ve,Pt)||ye(Ve,Pt,Jt))continue;se.push([Ve-1,Pt+2,Mt*.4]),u(Pt)<48&&Ze(R,Bn,Ve,Pt,Jt*.75);let Kt=f()*l;if(!$?.tree(je?"birch":"pine",Bn,es-.15,-Ve,Mt,Kt,G))for(let kn of[0,1.57])M(new ft(Jt,Mt),je?ce.birch:ce.pine,R,Bn,es+Mt*.5-.15,-Ve).rotation.y=kn+Kt}$?.ready&&qe(G,K,J,pe);for(let be=0;be<14;be++){let Ve=G+f()*100;if(Tc(Ve,K,x.seed)>.55&&f()>.25)continue;let yt=1.4+f()*1.6,je=yt/da.flowers.ratio,Ft=K*(6.8+yt/2+f()*(be<5?4:40)),Mt=P(Ve)+Ft;pe(Ve,Ft)||Oe(Ve,Ft)||ye(Ve,Ft,yt)||(M(new ft(yt,je),ce.flowers,R,Mt,Te(Ve,Ft)+je*.5-.05,-Ve).rotation.y=f()*l)}}function qe(R,G,K,te){let J=(x.seed*7919+R*131+(G>0?17:0))%2147483646+1,Y=()=>(J=J*48271%2147483647)/2147483647,ae=(ce,pe,le)=>!te(ce,pe)&&!Oe(ce,pe)&&!ye(ce,pe,le)&&!(K==="coast"&&u(pe)>90);for(let ce=0;ce<34;ce++){let pe=R+Y()*100,le=Tc(pe,G,x.seed),be=G*(7.2+Y()*(ce<12?6:40)),Ve=.9+Y()*1.1,at=Y()*l*2,yt=Math.floor(Y()*4);le<.35||Y()>le||!ae(pe,be,1.2)||$.prop("fern",P(pe)+be,Te(pe,be)-.04,-pe,at,Ve,R,yt)}for(let ce=0;ce<4;ce++){let pe=R+Y()*100,le=.5+Y()*1.3,be=G*(7.6+le+Y()*70),Ve=Y()*l*2;Y()<.35||!ae(pe,be,2*le)||$.prop("boulder",P(pe)+be,Te(pe,be)-.25*le,-pe,Ve,le,R)}if(K!=="coast"&&Y()<.55){let ce=R+10+Y()*80,pe=1.3+Y()*1.4,le=G*(26+Y()*80),be=(G>0?-l/2:l/2)+(Y()-.5)*1.2;ae(ce,le,6*pe)&&$.prop("cliff",P(ce)+le,Te(ce,le)-1.1*pe,-ce,be,pe,R)}}let Me=()=>[...x.pump!=null?[[x.pump-40,x.pump+40]]:[],...["peage","parking"].includes(x.game)?[383,758,1133,1508].map(R=>[R-14,R+14]):[]];function et(R,G,K){let te=[[R,G]];for(let[J,Y]of K){let ae=Math.floor(J/2)*2,ce=Math.ceil(Y/2)*2;te=te.flatMap(([pe,le])=>ce<=pe||ae>=le?[[pe,le]]:[[pe,ae],[ce,le]].filter(([be,Ve])=>Ve-be>=2))}return te}let Q=[[1,1,1],[.87,.9,.79],[.79,.83,.68]],Ue=(R,G)=>{let K=Math.min(1,Math.max(0,.5+.55*o(R/57+G/31+y)*o(G/23-R/91)))*2,te=Q[Math.floor(K)>1?1:Math.floor(K)],J=Q[Math.min(2,Math.floor(K)+1)],Y=K-Math.floor(K);return[te[0]+(J[0]-te[0])*Y,te[1]+(J[1]-te[1])*Y,te[2]+(J[2]-te[2])*Y]};function ze(R,G){let K=[156,1056].map(J=>({from:J-2.9,to:J+2.9,side:-1}));if(x.pump!=null&&K.push({from:x.pump-38,to:x.pump+38}),["peage","parking"].includes(x.game))for(let J of[383,758,1133,1508])K.push({from:J-12,to:J+12});let te={accesses:K,sample(J,Y){let ae=Te(J,Y);if(!N&&Y<-4&&K.some(ce=>ce.side===-1&&J>=ce.from-1&&J<=ce.to+1)&&(ae=fn.lerp(U(J),ae,fn.smoothstep(-Y,18,20))),u(Y)>=(N?32:20)){let ce=Math.floor(J/2)*2;ae=fn.lerp(Te(ce,Y),Te(ce+2,Y),(J-ce)/2)}return new h(P(J)+Y,ae,-J)},shore(J,Y){return Y*x.side-he(J)+4.3},shade(J,Y){let ae=J>810+w&&J<883+w&&u(Y)<6.6?.73:1;for(let[ce,pe,le]of se){if(u(J-ce)>le)continue;let be=((J-ce)**2+(Y-pe)**2)/(le*le);be<1&&(ae=Math.min(ae,.42+.58*be*be))}return ae}};N?.mount(R,G,te)||$.road(R,G,te)}function Ne(R,G,K){let te=$?$.terrain(Ss(2)):Ss(2);G===Math.floor(b.from/100)*100&&It(R);for(let J of[-1,1]){if(!$?.paved){Ee(G,G+100,J*4,J*6.2,te.gravel,3,2.2/3);for(let[Y,ae]of J>0?et(G,G+100,Me()):[[G,G+100]])Ee(Y,ae,J*3.92,J*4.9,te.edgeGravel,3,1,.012);Ee(G,G+100,J*6.2,J*9,te.meadow,8,2.8/8);for(let[Y,ae]of J>0?et(G,G+100,Me()):[[G,G+100]])Ee(Y,ae,J*5.1,J*7.6,te.edgeGrass,4,1,.02)}if(K==="coast"&&J===x.side){Pe(R,G,J,te);continue}Ee(G,G+100,J*(N?32:$?.paved?20:9),J*209,te.meadow,9,($?.paved?189:200)/9,0,Te,Ue)}}function Pe(R,G,K,te){let J=Xh(2),Y=ie,ae=le=>he(le)-4.3,ce=(le,be)=>.6*o(le/7.3+be)+.4*o(le/3.1+2*be),pe=le=>Math.max(0,Math.min(1,(o(le/31+y)-.15)/.45))*Y(le);Ee(G,G+100,K*(N?32:$?.paved?20:9),K*209,te.meadow,9,($?.paved?189:200)/9,0,Te,Ue),$?.paved||(Ee(G,G+100,le=>K*(ae(le)-(2+.7*ce(le,1))*Y(le)),le=>K*(ae(le)+3.5*Y(le)),J.wetSand,4,1.2),Ee(G,G+100,le=>K*(ae(le)-(5.2+1.6*ce(le,2))*Y(le)),le=>K*(ae(le)-(.7-.4*ce(le,3))*Y(le)),J.gravel,3,1.6),Ee(G,G+100,le=>K*(ae(le)-(6.4+1.4*ce(le,4))*pe(le)),le=>K*(ae(le)+(1.2+.6*ce(le,5))*pe(le)),J.rock,5,1.4)),Ee(G,G+100,K*9,K*209,J.water,14,200/14,0,Se,(le,be)=>{let Ve=.9+.18*Math.min(1,u(be)/160);return[Ve,Ve,Ve]});for(let le=0,be=3+Math.floor(f()*2);le<be;le++){let Ve=G+12+f()*76;if(!(Y(Ve)<.8))for(let at=0,yt=4+Math.floor(f()*4);at<yt;at++){let je=Ve+(f()-.5)*5,Ft=K*(ae(je)+.3+f()*1.8),Mt=1.3+f()*.9,Jt=Mt*(287/320),en=Math.max(Te(je,Ft),Se(je))-.12,Pt=f()*l;if(!($?.paved&&K>0&&oe(je)&&Ft<18))for(let Bn of[Pt,Pt+l/2])M(new ft(Jt,Mt),J.reeds,R,P(je)+Ft,en+Mt/2,-je).rotation.y=Bn}}}function ye(R,G,K=0){let te=u(G)-K/2;return R>b.from-6&&R<b.to+6&&te<9?!0:[b.from,b.to].some(J=>u(R-J)<5+K/2)&&u(G)<34}function Ze(R,G,K,te,J){let Y=u(Te(K,te+1)-Te(K,te-1))+u(Te(K+1,te)-Te(K-1,te));M(new ft(J,J),S,R,G,Te(K,te)+.06+Y*J/4,-K).rotation.x=-l/2}function rt(R,G,K){let te=Ss(2);for(let J=0;J<70;J++){let Y=G+f()*100,ae=J<50,ce=.7+f()*(ae?1.1:1.6),pe=K*(ae?6.7+f()*2.4:9+f()*22),le=ce*(.26+f()*.14),be=ae?D(Y)+(f()-.5)*.5:f()*l;f()<.28||N?.blocked(Y,pe,1)||Oe(Y,pe)||ye(Y,pe,ce)||oe(Y)&&u(pe)<26||(M(new ft(ce,le),te.tufts,R,P(Y)+pe,Te(Y,pe)+le/2-.06,-Y).rotation.y=be)}}function It(R){let G=$?$.terrain(Ss(2)):Ss(2);Ee(b.from,b.to,-7.6,7.6,G.meadow,8,2,0,(K,te)=>Te(K,7.6*Math.sign(te||1))+.1,Q[1]);for(let K of[b.from,b.to]){let te=new ci;te.moveTo(-34,-1.5),te.lineTo(34,-1.5),te.lineTo(34,b.top+1.2),te.lineTo(-34,b.top+1.2);let J=new Ws;J.moveTo(-5.05,-.2),J.lineTo(5.05,-.2),J.lineTo(5.05,5),J.quadraticCurveTo(5.05,6.9,0,6.9),J.quadraticCurveTo(-5.05,6.9,-5.05,5),te.holes.push(J);let Y=new gs(te,8),ae=Y.attributes.uv;for(let pe=0;pe<ae.count;pe++)ae.setXY(pe,ae.getX(pe)/6,ae.getY(pe)/6);let ce=new mt;R.add(ce),ce.position.set(P(K),U(K),-K),ce.rotation.y=D(K),M(Y,G.rock,ce),pa(v(ce,G.concrete,0,7.55,.25,13.4,1.3,.7),13.4,1.3,.7,3);for(let pe of[-1,1])pa(v(ce,G.concrete,pe*6.1,3.2,.25,1.3,7.4,.7),1.3,7.4,.7,3)}}let ct=[],Zt=C(1514274),dn=new Map;function In(R,G=!1){let K=new Map;R.updateMatrixWorld(),R.traverse(te=>{if(!te.isMesh)return;let J=te.geometry.index?te.geometry.toNonIndexed():te.geometry.clone();J.applyMatrix4(te.matrixWorld);let Y=te.material;if(G&&_.has(Y)&&!Y.map&&!Y.vertexColors&&!Y.transparent&&!Y.alphaTest&&!Y.polygonOffset&&Y.side===wt&&(Y.isMeshBasicMaterial||Y.isMeshLambertMaterial)&&!Y.emissive?.getHex()&&J.attributes.uv&&J.attributes.normal&&!J.attributes.color){let ae=new Float32Array(J.attributes.position.count*3);for(let ce=0;ce<ae.length;ce+=3)Y.color.toArray(ae,ce);if(J.setAttribute("color",new Vt(ae,3)),!dn.has(Y.type)){let ce=g(Y.clone());ce.color.set(16777215),ce.vertexColors=!0,dn.set(Y.type,ce)}Y=dn.get(Y.type)}K.has(Y)||K.set(Y,[]),K.get(Y).push(J)}),R.clear();for(let[te,J]of K){let Y=vp(J);te.isMeshBasicMaterial&&Y.deleteAttribute("normal"),M(Y,te,R)}}let zt=1500,Fn=C(4608353),lr=["#f5c087","#ebdfce","#a0b7bc"].map(R=>C(16777215,m(256,128,G=>{G.fillStyle=R,G.fillRect(0,0,256,128);for(let K=14;K<256;K+=61)G.fillStyle="#fffbec",G.fillRect(K,18,38,77),G.fillStyle="#394e5b",G.fillRect(K+4,22,30,67),G.fillStyle="#b8d0d5",G.fillRect(K+6,25,25,25),G.fillStyle="#634f44",G.fillRect(K-4,94,46,6)}))),Ts=p(16777215,m(256,512,R=>{R.fillStyle="#594432",R.fillRect(122,156,12,356);for(let G=450;G>=12;G-=7){let K=G*.24;for(let te of[-1,1]){R.fillStyle=["#203f38","#2d5342","#356148","#4b754b"][Math.floor(f()*4)],R.beginPath(),R.moveTo(128,G-64);for(let J=12;J>=0;J--)R.lineTo(128+te*J*K/12,G-30+J*3+f()*14);R.fill()}}}));Ts.alphaTest=.45;let ws=p(16777215,m(256,256,R=>{R.fillStyle="#409eaf",R.fillRect(0,0,256,256);for(let G=0;G<460;G++)R.fillStyle=G%2?"#ffffff36":"#133f5c22",R.fillRect(f()*256,f()*256,f()*26,1)})),to=p(14993286),$i=p(10920344),cr=p(16777215);function _a(R,G){let K=[],te=[],J=[];for(let ae=0;ae<=20;ae++){let ce=R+5*ae,pe=B(ce),le=o(ce/32+G+y)*21+o(ce/11)*6+o(ce*3)*2,be=35+Math.max(0,pe-1)*(73+le),Ve=Math.max(0,be-105);[[115,-18,6388595],[166,be*.58,6518918],[195,be-Ve*.88,10267317],[202,be-Ve*.8,14936045],[209,be,16776436]].forEach(([yt,je,Ft],Mt)=>{let Jt=new Ge(Ft).multiplyScalar(.88+.12*o(ce/10+Mt));K.push(P(ce)*.18+yt*G,je,-ce),te.push(Jt.r,Jt.g,Jt.b);let en=5*ae+Mt;ae&&Mt&&J.push(en-6,en-5,en,en-6,en,en-1)})}let Y=new St;Y.setAttribute("position",new Qe(K,3)),Y.setAttribute("color",new Qe(te,3)),Y.setAttribute("uv",new Qe(new Float32Array(K.length/3*2),2)),Y.setIndex(J),cr.vertexColors=!0,M(Y,cr,Le)}let ji=new Set;function no(R,G,K){let te=p(16777215,m(512,192,ae=>{ae.fillStyle="white",ae.fillRect(0,0,512,192),ae.fillStyle=["CH","IT","PT","SE"].includes(K.code)?"#00664b":"#124998",ae.fillRect(6,6,500,180),ae.fillStyle="white",ae.textAlign="center",ae.font="bold 54px sans-serif",ae.fillText("\u2191  "+x.b.name,256,83,468),ae.font="bold 35px sans-serif",ae.fillStyle="#ffe697",ae.fillText(K.code+"   "+(x.road||"")+"   "+(x.map==="alsace"?G>zt?"Arriv\xE9e":Math.round(x.km*1e3*(1-G/zt))+" m":Math.ceil(x.km*(1-G/zt))+" km"),256,150,470)}));ji.add(te);let J=P(G)+(x.map==="alsace"?4.6:7),Y=Te(G,7);for(let ae of[-1,1])v(R,Re,J+ae*1.35,Y+1.35,-G,.09,2.8,.1);M(new ft(4.5,1.69),te,R,J,Y+2.7,-G).rotation.y=D(G)}function ur(){$?.clear();for(let[R]of ct)s.remove(R),R.traverse(G=>G.geometry?.dispose());ct.length=0;for(let R of ji)_.delete(R),R.map.dispose(),R.dispose();ji.clear()}let Ic=Np({mesh:M,box:v,basic:p,lit:C,tex:m,signs:ji,X:P,Y:U,ground:Te,waterLevel:R=>W()?Se(R):null,yaw:D,lanes:()=>N,tunnelStart:()=>b.from,paved:()=>!!$?.paved,pilotInfra:R=>bs(R)?{...Ss(2),tile:pa}:null}),Pc=Up({textureLimit:()=>O==="low"?512:O==="high"?768:0,scene:s,mesh:M,box:v,batch:In,lit:C,basic:p,X:P,Y:U,yaw:D,shade:S}),io=Fp({scene:s,sky:I,sun:E,ambient:L,road:_e,terrain:[...we,me,ws,ge,$i,to,cr,k,Ts],rnd:f}),O=e?null:qp(),$=O?Yp({renderer:n,scene:s,camera:r,profile:O,sky:I,ambient:L,sun:E}):null,fe={};function de(R){let G=x.map==="alsace",K=A(G?Math.floor((R+30)*15/zt):R/100),te=K.kind;d=(x.seed+R*337+50001)%2147483646+1;let J=new mt;if(s.add(J),ct.push([J,R]),Le=new mt,J.add(Le),se=[],Ic(J,R,K,x),R===500)for(let Y=-5;Y<=5;Y+=2)se.push([548,Y,7]);if(G){R===0&&no(J,18,K),R===Math.floor((zt+5)/100)*100&&no(J,zt+5,K);for(let Y=R+6;Y<R+100;Y+=18)for(let ae of[-1,1]){let ce=P(Y)+ae*3.23;v(J,j,ce,U(Y)+.51,-Y,.13,1.14,.13),v(J,Ce,ce,U(Y)+1.08,-Y,.15,.11,.15),ae===1&&(v(J,Fn,ce,U(Y)+2,-Y,.09,4,.09),v(J,Re,ce,U(Y)+4,-Y,.38,.53,.38),M(new Hs(.38,.47,4),Fn,J,ce,U(Y)+4.49,-Y))}}else!N&&R>=0&&R<zt&&R%300===0&&no(J,R+42,K);for(let Y of[-1,1]){(te==="mountain"||A(R/100+1).kind==="mountain"||A(R/100-1).kind==="mountain")&&_a(R,Y),W()&&rt(J,R,Y);for(let pe=0;te!=="urban"&&!W()&&pe<100;pe++){let le=R+pe,be=Y*(5.1+1.6*u(o(le*374.37)));Y>0&&oe(le)||(M(new ft(.84,.275),H,J,P(le)+be,Te(le,be)+.09,-le).rotation.y=o(le*53))}for(let pe=0;!G&&!N&&pe<100;pe+=25){let le=pe+R+8,be=P(le)+Y*4.75;Y>0&&oe(le)||(v(J,Re,be,U(le)+.46,-le,.14,.95,.15),v(J,Zt,be,U(le)+.78,-le,.15,.23,.16))}if(te==="coast"&&Y===x.side)continue;let ae=te==="urban"||te==="village"||te==="coast"&&R%300===100,ce=[];if(ae&&W())for(let pe=0,le=Math.floor(R/100)*7+(Y>0?3:0),be=Object.assign([le%4,(le+1+le%3)%4],{roof:le%5<2?1:0});pe<15;pe++){let Ve=R+8+pe%5*18+(f()-.5)*6,at=Y*(20+Math.floor(pe/5)*17+f()*4),yt=pe===8;N?.blocked(Ve,at,10)||!yt&&f()<.18||re(Ve)&&at>0&&at<26||ye(Ve,at,12)||(se.push([Ve-1,at+2,9]),ce.push([Ve,at,ve(J,Ve,at,yt?"church":"house",be)]))}else if(W()&&!G&&te!=="urban"){let pe=Ie(R,Y);pe&&!N?.blocked(...pe,12)&&(se.push([pe[0]-1,pe[1]+2,10]),ce.push([...pe,ve(J,pe[0],pe[1],"barn")]))}if(ae&&!W())for(let pe=0;pe<15;pe++){let le=R+8+pe%5*18,be=Y*(19+Math.floor(pe/5)*17+f()*3);re(le)&&be>0&&be<26||(se.push([le-1,be+2,9]),Ae(J,P(le)+be,Te(le,be),-le,pe===8,K))}if(te==="vines"&&Y===(R%200?1:-1))for(let pe=0;pe<12;pe++)for(let le=0;le<25;le++){let be=R+pe*8+4,Ve=Y*(10+le*1.52);if(re(be)&&Ve>0&&Ve<21)continue;let at=M(new ft(1.6,1.48),X,J,P(be)+Ve,Te(be,Ve)+.66,-be);at.rotation.z=c(Te(be,Ve+.5)-Te(be,Ve-.5))}if(bs(x)&&!G){Xe(J,R,Y,K,te,ae,ce);continue}for(let pe=0;pe<K.trees;pe++){let le=R+f()*100,be=Y*(pe<(te==="forest"?17:3)&&!ae?7+f()*5:16+f()*124),Ve=P(le)+be,at=Te(le,be),yt=5+f()*8;if(re(le)&&be>0&&be<21||ae&&u(be)<64||u(be)<21&&[383,758,1133,1508,156,1056,548].some(Mt=>u(Mt-le)<19)||Y===1&&R%300===0&&u(le-R-42)<11&&u(be)<13||te==="vines"&&u(be)<50)continue;yt*=K.zone==="nord"?1.22:K.zone==="sud"?.86:1;let je=te==="mountain"||K.zone==="nord"||te==="forest"&&pe%3,Ft=K.zone==="sud"&&pe%2;se.push([le-1,be+2,yt*.45]);for(let Mt of[0,1.57])M(new ft(yt*(Ft?.22:je?.57:.75),yt),je?Ts:k,J,Ve,at+yt*.47,-le).rotation.y=Mt+o(le)*.67}}if(G){Ee(R,R+100,-2.36,2.36,me,4.72);for(let Y of[-1,1])Ee(R,R+100,2.36*Y,4*Y,ke,5)}else $?.paved||Ee(R,R+100,-4,4,_e,12);if(W()&&!G){Ne(J,R,te),In(J,$?.paved),$?.paved&&ze(J,R);return}for(let Y of[-1,1]){if(Ee(R,R+100,Y*4,Y*4.5,ge,10),Ee(R,R+100,Y*4.5,Y*9,te==="urban"?$i:ke,5),te==="coast"&&Y===x.side){Ee(R,R+100,Y*9,Y*14,to,12),Ee(R,R+100,Y*14,Y*330,ws,16,14);continue}for(let ae of[9,49,89,129,169])Ee(R,R+100,Y*ae,Y*(ae+40),te==="urban"&&ae===9?$i:we[K.fields[Math.floor(f()*K.fields.length)]],14,3)}In(J)}let ee=new mt;s.add(ee);let De=new Gi({color:ma.colors.citadine,specular:16770764,shininess:34,side:wt}),He=C(2434865),Je=C(14475743),Ye=p(16729138),it=p(16777215,m(256,256,R=>{let G=R.createLinearGradient(0,0,50,256);G.addColorStop(0,"#87a5bc"),G.addColorStop(.52,"#304052"),G.addColorStop(1,"#101823"),R.fillStyle=G,R.fillRect(0,0,256,256)}));function st(R,G){let K=new St,te=[],J=[],Y=[];R.forEach(([ae,ce,pe,le],be)=>{for(let Ve=0;Ve<=64;Ve++){let at=Ve*l/32,yt=Ft=>Math.sign(Ft)*Math.pow(u(Ft),.48);te.push(ce*yt(o(at)),ae,(le+pe)/2+(le-pe)/2*yt(a(at))),J.push(Ve/64,1-be/(R.length-1));let je=be*65+Ve;be&&Ve&&Y.push(je-66,je-65,je,je-66,je,je-1)}}),K.setAttribute("position",new Qe(te,3)),K.setAttribute("uv",new Qe(J,2)),K.setIndex(Y),K.computeVertexNormals(),M(K,G,ee)}st([[.16,.83,-1.96,2],[.24,.94,-2.14,2.14],[.42,.97,-2.14,2.16]],He),st([[.31,.94,-2.12,2.15],[.4,.986,-2.17,2.22],[.55,.996,-2.21,2.24],[.61,.987,-2.2,2.22],[.69,.99,-2.18,2.17],[.91,1,-2.15,2.14],[1.02,.97,-2.04,2.13],[1.06,.92,-1.95,2.08],[1.09,.83,-.93,1.74]],De),st([[1.06,.91,-1.26,1.99],[1.32,.81,-.65,1.58],[1.49,.72,-.34,1.23]],it),st([[1.47,.74,-.39,1.29],[1.51,.74,-.38,1.31],[1.56,.63,-.24,1.18],[1.58,.001,.3,.31]],De);function $e(R,G,K){M(new Vi(new Ti(R.map(te=>new h(...te))),20,G,8),K,ee)}let ut=[];for(let R of[-1,1])$e([[R*.59,.84,2.137],[R*.63,.68,2.132],[R*.56,.553,2.203],[0,.54,2.257]],.007,He),v(ee,Je,R*.578,.787,2.157,.112,.021,.015);$e([[-.48,1.13,1.91],[0,1.105,1.958],[.23,1.11,1.93]],.013,Zt),$e([[-.85,.558,2.12],[0,.54,2.26],[.85,.558,2.12]],.011,He);for(let R of[-1,1]){$e([[R*.68,1.46,1.18],[R*.78,1.29,1.54],[R*.84,1.045,1.87]],.062,De),$e([[R*.88,1.1,-.54],[R*1.07,1.14,-.51]],.033,Zt),M(new ui(1,20,12),De,ee,R*1.11,1.16,-.51).scale.set(.127,.079,.12);for(let K of[-1.4,1.42]){let te=new mt;ee.add(te),te.position.set(R*.914,.35,K),ut.push(te),M(new Kn(.259,.095,14,36),Zt,te).rotation.y=l/2,M(new Qt(.225,.225,.185,32),He,te).rotation.z=l/2,M(new Kn(.212,.016,6,32),Je,te,R*.101,0,0).rotation.y=l/2;for(let Y=0;Y<5;Y++)for(let ae of[-1,1])v(te,Je,R*.106,0,0,.018,.408,.017).rotation.x=Y*l/5+ae*.071;M(new Qt(.062,.062,.025,16),Zt,te,R*.117,0,0).rotation.z=l/2;let J=te.position.clone();te.position.set(0,0,0),In(te),te.position.copy(J)}let G=[[R*.31,.89,2.154],[R*.7,.91,2.103],[R*.91,.95,1.924],[R*.984,.985,1.44]];$e(G,.081,Zt),$e(G.map(([K,te,J])=>[K*1.035,te+.018,J+.063]),.026,Ye),$e([[R*.68,.87,2.18],[R*.81,.883,2.11],[R*.91,.916,2.015]],.015,Ye),v(ee,Ye,R*.76,.45,2.195,.22,.025,.025),M(new Qt(.062,.062,.1,24),Zt,ee,R*.67,.303,2.123).rotation.x=l/2,M(new Kn(.061,.014,8,24),Je,ee,R*.67,.303,2.155)}$e([[-.87,1.027,1.938],[0,1.05,2.14],[.87,1.027,1.938]],.023,He),$e([[-.68,1.49,1.19],[0,1.5,1.42],[.68,1.49,1.19]],.036,De),v(ee,Ye,0,1.496,1.456,.41,.019,.016),M(new Kn(.051,.012,8,4),Je,ee,0,.916,2.157);let Rt=p(16777215,m(512,112,R=>{R.fillStyle="white",R.fillRect(0,0,512,112),R.fillStyle="#1750a1";for(let G of[0,462])R.fillRect(G,0,50,112);R.fillStyle="white",R.font="bold 34px sans-serif",R.fillText("F",15,91),R.fillText("67",464,91),R.fillStyle="#15202a",R.font="bold 74px sans-serif",R.fillText("ER-067-ZH",62,83)}));v(ee,He,0,.694,2.208,.68,.175,.064),M(new ft(.641,.139),Rt,ee,0,.694,2.242),M(new ft(6.1,9.7),S,ee,.24,.077,.63).rotation.x=-l/2;let Nt=new mt;for(let R of[...ee.children])ut.includes(R)||Nt.add(R);In(Nt),ee.add(Nt);let Ct,Et=navigator.hardwareConcurrency<=4?.8:1;function tt(){Ct=i.clientWidth/i.clientHeight,r.aspect=Ct,r.fov=Ct<1?68:50,r.updateProjectionMatrix();let R=Et*Math.min(devicePixelRatio,1.5,Math.sqrt(($?.active&&O==="low"?75e4:15e5)/(i.clientWidth*i.clientHeight)));n.setSize(i.clientWidth*R,i.clientHeight*R,!1)}let Ke=0,_t=0,an=0,ei=new Map,sn=M(new ft(5,8),S,ee,0,.052,0);sn.rotation.x=-l/2,sn.visible=!1;let xi=Ep(),dt,xn,ln=e==="garage",cn=2.26,qt,Qi,ti;function $h(){if(!dt||!i.clientWidth||!i.clientHeight)return;qt||(Qi.rotation.y=0,ti.scale.setScalar(1),ee.position.set(0,0,0),Qi.updateMatrixWorld(!0),qt=new mn,ee.updateMatrixWorld(!0),ee.traverseVisible(ce=>{!ce.isMesh||ce.material===S||(ce.geometry.computeBoundingBox(),qt.union(ce.geometry.boundingBox.clone().applyMatrix4(ce.matrixWorld)))}));let R=qt.getSize(new h),G=qt.getCenter(new h),K=4.5/R.z;ti.scale.setScalar(K),ee.position.set(-G.x,-qt.min.y,-G.z),Qi.rotation.y=-cn;let te=R.y*K,J=R.x*K,Y=Math.max(.56*te+(ln?.48:.39),(ln?.545:.582)*Math.hypot(J,4.5)/r.aspect),ae=ln?8.85:10;r.fov=2*Math.atan(Y/ae)*180/l,r.updateProjectionMatrix(),r.position.set(0,te*.425+ae*(ln?.19:.24),ae),r.lookAt(0,te*.425,0),n.render(s,r)}function so(R=0){if(!N)return Lc(R);try{return Lc(R)}catch(G){return console.warn("Repli E18",G),ur(),F(),Lc(0)}}function Lc(R){if(e)return $h();let G=D(Ke),K=(U(Ke+2)-U(Ke-2))/4,te=dt?.local,J=dt?.bike;dt?.pose?.(Ke),xi.spin(Ke);let Y=je=>x.pump==null?0:1-fn.smoothstep(u(je-x.pump),6,43),ae=je=>N?P(je)+fn.lerp(N.layout.playerU(je),N.edge(je)+3.06,Y(je)):P(je)+(te?.34:1.88)+5.18*Y(je),ce=je=>-c((ae(je+1)-ae(je-1))/2);ee.position.set(ae(Ke),U(Ke)+.015+.075*Y(Ke),-Ke),ee.rotation.set(c(K*a(G)),ce(Ke),(D(Ke+5)-D(Ke-5))*.23,"YXZ");for(let je of ut)je.rotation.x=-Ke/.35;let pe=dt?.long,le=te?(J?4.85:4.48)*(Ct<1?1.18:1):(Ct<1?8.2:6.95)+(pe?dt.half+1.45:0),be=ce(Ke-4)+an*.47-Y(Ke)*.18;r.position.set(ee.position.x+o(be)*le,U(Ke-le*a(be))+(te?2.24:pe?4.65:3.05)+an*.75,-Ke+a(be)*le);let Ve=ce(Ke+3),at=x.map!=="alsace"&&x.game==="parking"&&Ke>200?1-fn.smoothstep(Math.abs(Ke-375*Math.round(Ke/375)),0,42):0;r.lookAt(ee.position.x-o(Ve)*9+at*4.5,U(Ke+9)+(te?.24:pe?1.12:-.45),-Ke-a(Ve)*9),I.position.copy(r.position),I.scale.y=Math.max(.85,.61+B(Ke)*.47);let yt=te?190:Et<.7||$?.active&&O==="low"?290:390;for(let je=Math.floor((Ke-16)/100)*100;je<Ke+yt;je+=100)ct.some(([,Ft])=>Ft===je)||de(je);for(let je=ct.length-1;je>=0;je--){let[Ft,Mt]=ct[je];(Mt+100<=Ke-16||Mt>=Ke+yt)&&(s.remove(Ft),Ft.traverse(Jt=>{Jt.geometry?.dispose(),ji.delete(Jt.material)&&(_.delete(Jt.material),Jt.material.map.dispose(),Jt.material.dispose())}),ct.splice(je,1),$?.drop(Mt))}Pc(Ke,x,fe,N?.traffic.update(Ke,R)),fe=io(Ke,x,r,w),W()&&Xh(2).update(performance.now()/1e3,io.light),$?.update(Et,io.light,yt,P(Ke+10),U(Ke+10),-Ke-10),n.info.autoReset=!1,n.info.reset(),n.render(s,r),n.info.autoReset=!0}let On="idle",Lt=null,Es=null,hr=0,ya=220,Dc="city",_i=()=>{if(On==="disposed")throw Error("TravelWorld disposed")};function Zp(){let R=Ke/zt;return{state:On,map:x.map,from:x.from,to:x.to,...fe,speed:Lt&&On==="driving"?Math.min(1,Lt.elapsed/Lt.seconds/.18,(1-Lt.elapsed/Lt.seconds)/.18):0,site:x.game||"route",landscape:A(Math.floor(Ke/100)).name,progress:R,vehicle:Dc,model:{...xi.stats(),triangles:n.info.render.triangles,calls:n.info.render.calls},pump:x.pump,v7:$?.snapshot()??null,multilane:N?.layout.section(Ke).type??null,offset:ee.position.x-P(Ke),color:"#"+De.color.getHexString(),remainingMeters:Math.round(ya*1e3*(1-R)),remainingKm:Math.ceil(ya*(1-R)),fuel:xn?.(R)??100,turn:D(Ke+38)-D(Ke)}}function va(){i.clientWidth&&i.clientHeight&&(tt(),so())}let jh=new ResizeObserver(va);jh.observe(i);let Qh=()=>{Es=null};document.addEventListener("visibilitychange",Qh);function Uc(R){cancelAnimationFrame(hr),Es=null,On=R;let G=Lt;Lt=null,G?.resolve(R==="stopped"||R==="arrived"?"completed":"cancelled")}let Ma=1;function ba(){let R=performance.now();if(!Lt||On==="paused")return;let G=Es===null?0:(R-Es)/1e3;Es=R,G<=.04?_t=Math.max(0,_t-1):Et>.65&&++_t>32&&(Et*=.8,tt(),_t=0),Lt.elapsed+=Lt.kind==="arriving"?G:G*Ma;let K=Math.min(1,Lt.elapsed/Lt.seconds);if(Lt.kind==="arriving")an=K*K*(3-2*K);else{let J=K<.18?K*K/.36:K>.8200000000000001?.8200000000000001-(1-K)**2/.36:K-.09;Ke=K===1?Lt.to:Lt.from+(Lt.to-Lt.from)*J/(1-.18),Ye.color.setHex(K>1-.18?16749171:16729138)}so(Lt.kind==="arriving"?0:G*Ma),K===1?Uc(Lt.kind==="arriving"?"arrived":"stopped"):hr=requestAnimationFrame(ba)}function ef(R,G,K){if(_i(),Lt||!["ready","stopped"].includes(On))throw Error("TravelWorld unavailable");if(!Number.isFinite(K)||K<=0)throw RangeError("seconds");return On=R,new Promise(te=>{Lt={kind:R,from:Ke,to:G,seconds:K,elapsed:0,resolve:te},hr=requestAnimationFrame(ba)})}function Kp(R,G){if(_i(),!["city","sport","pieton","velo",...Zh].includes(R))throw RangeError("vehicle");let K=R==="city"?"citadine":R==="sport"?"course":R,te=G||ma.colors[K]||(R==="velo"?"#e63946":"#2b6cb0");if(!(dt&&Dc===R&&"#"+De.color.getHexString()===te)){if(dt&&(dt.root.visible=!1),Dc=R,De.color.set(te),!ei.has(K)){let J=["pieton","velo"].includes(K)?Rp(K==="velo",{mesh:M,lit:C,shade:S,batch:In}):kp(K,{paint:De,glass:it,black:Zt,chrome:Je,led:Ye,plate:Rt,shade:S,mesh:M,batch:In,basic:p,tex:m});ei.set(K,J),ee.add(J.root)}qt=null,dt=ei.get(K),dt.root.visible=!0,Nt.visible=K==="citadine";for(let J of ut){J.visible=!dt.long&&!dt.local,J.position.x=Math.sign(J.position.x)*(K==="citadine"?.939:.965);let Y=K==="quatrequatre"?1.22:1;J.scale.setScalar(Y),J.position.y=.35*Y}sn.visible=!1,xi.select(K,te,J=>{sn.visible=!e,sn.scale.set(dt.long?1.35:1,dt.long?1.48:1,1),dt.root.visible=!1,Nt.visible=!1;for(let Y of ut)Y.visible=!1;$&&O!=="low"&&J.traverse(Y=>{Y.isMesh&&!Y.material.transparent&&(Y.castShadow=!0)}),ee.add(J),qt=null,so()}),so()}}if(e){for(let R of s.children)R.visible=R===ee||!!R.isLight;s.background=s.fog=null,{turn:Qi,mount:ti}=Ap({garage:ln,scene:s,car:ee,mesh:M,tex:m,basic:p,lit:C,batch:In}),E.position.set(4,6,2),n.setClearColor(0,0),tt()}return{setBackdrop(R){return _i(),e||!R?.width||R.width!==4*R.height?!1:(T.image.getContext("2d").drawImage(R,0,0,4096,1024),T.needsUpdate=!0,so(),!0)},studioAngle(R){e&&(cn=R,$h())},snapshot:Zp,startJourney(R=220){_i();let G=R?.game||"route",K=typeof R=="object"?ga(R):ga();if(typeof R=="object"&&(R=K.km),!Number.isFinite(R)||R<=0)throw RangeError("distanceKm");Uc("ready"),Ma=1,K.game=G,($?.active||x.pump!=null||K.seed!==x.seed||ya!==R||K.game!==x.game||K.mode!==x.mode)&&ur(),x=K,$?.journey(bs(K),()=>{if(!(On==="disposed"||!bs(x))){if(ur(),F(!0),$.paved){let te=Ss(2);for(let J of[_e,te.meadow,te.rock,te.gravel,te.edgeGrass,te.edgeGravel])J.map&&(J.map.dispose(),J.map.needsUpdate=!0)}Lt||va()}}),F(!0),zt=K.mode==="walk"?64:K.mode==="bike"?216:1500,x.km=ya=R,y=K.seed%628/100,Ke=an=0,Ye.color.setHex(16729138),va()},bindFuel(R){_i(),xn=R},serviceAt(R){if(_i(),Lt||x.map==="alsace"||!(R>0&&R<1))throw RangeError("station");let G=Math.round(zt*R);x.pump!==G&&(x.pump=G,F(!0),ur(),va())},driveToCheckpoint(R,G=10){if(!Number.isFinite(R)||R*zt<=Ke||R>1)throw RangeError("fraction");return ef("driving",R*zt,G)},setPace(R){if(_i(),![1,2,5,10].includes(R))throw RangeError("pace");Ma=R},pause(){_i(),Lt&&(cancelAnimationFrame(hr),On="paused",Es=null)},resume(){_i(),On==="paused"&&(On=Lt.kind,hr=requestAnimationFrame(ba))},skip(){_i(),Lt&&(cancelAnimationFrame(hr),On=Lt.kind,Lt.elapsed=Lt.seconds,Es=null,ba())},setVehicle:Kp,arrive(R=1.35){if(Ke!==zt)throw Error("Destination not reached");return ef("arriving",zt,R)},dispose(){if(On==="disposed")return;Uc("disposed"),F(),$?.dispose(),xi.dispose(),jh.disconnect(),document.removeEventListener("visibilitychange",Qh);let R=new Set(_);for(let G of _)G.map&&R.add(G.map);_.clear(),s.traverse(G=>{(G.isMesh||G.isLineSegments)&&(R.add(G.geometry),R.add(G.material),G.material.map&&R.add(G.material.map))}),R.forEach(G=>G.dispose()),xn=null,ei.clear(),ji.clear(),ct.length=0,s.clear(),n.dispose(),e&&n.forceContextLoss()}}}return tm(Ky);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
