(()=>{var Ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ss={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lp=0,iu=1,cp=2;var mo=1,hp=2,sa=3,ei=0,En=1,zt=2,ir=0,ra=1,su=2,ru=3,au=4,up=5;var sr=100,fp=101,dp=102,pp=103,mp=104,gp=200,xp=201,_p=202,yp=203,ou=204,lu=205,bp=206,vp=207,Mp=208,Sp=209,Ep=210,wp=211,Tp=212,Ap=213,Rp=214,Sl=0,El=1,wl=2,Br=3,Tl=4,Al=5,Rl=6,Cl=7,$l=0,Cp=1,Ip=2,Ei=0,cu=1,hu=2,uu=3,go=4,fu=5,du=6,pu=7,Zh="attached",Pp="detached",mu=300,rr=301,aa=302,Kl=303,jl=304,yi=1e3,Kn=1001,Hr=1002,Ut=1003,Jl=1004;var ar=1005;var kt=1006,oa=1007;var Nn=1008;var Dn=1009,gu=1010,xu=1011,la=1012,Ql=1013,ui=1014,Gn=1015,fi=1016,ec=1017,tc=1018,or=1020,_u=35902,yu=35899,bu=1021,vu=1022,ti=1023,Vi=1026,es=1027,nc=1028,ic=1029,Es=1030,sc=1031;var rc=1033,xo=33776,_o=33777,yo=33778,bo=33779,ac=35840,oc=35841,lc=35842,cc=35843,hc=36196,uc=37492,fc=37496,dc=37488,pc=37489,vo=37490,mc=37491,gc=37808,xc=37809,_c=37810,yc=37811,bc=37812,vc=37813,Mc=37814,Sc=37815,Ec=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,Ic=36492,Pc=36494,Lc=36495,Nc=36283,Dc=36284,Mo=36285,Oc=36286,Mu=2200,Su=2201,Lp=2202,Ys=2300,Zs=2301,vl=2302,$h=2303,Ws=2400,Xs=2401,Ga=2402,Uc=2500,Np=2501,Eu=0,So=1,ca=2,Dp=3200;var Eo=0,Op=1,ts="",mt="srgb",vn="srgb-linear",Va="linear",ct="srgb";var Ml=7680;var Up=519,kp=512,Fp=513,zp=514,wu=515,Bp=516,Hp=517,Tu=518,Au=519,Ru=35044;var Cu="300 es",jn=2e3,Gr=2001;function Ng(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Dg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Vr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=Vr("canvas");return n.style.display="block",n}var Md={},Wr=null;function Wa(...n){let e="THREE."+n.shift();Wr?Wr("log",e,...n):console.log(e,...n)}function Vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Le(...n){n=Vp(n);let e="THREE."+n.shift();if(Wr)Wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ve(...n){n=Vp(n);let e="THREE."+n.shift();if(Wr)Wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qs(...n){let e=n.join(" ");e in Md||(Md[e]=!0,Le(...n))}function Wp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Xp={[Sl]:Sl,[wl]:Rl,[Tl]:Tl,[Br]:Al,[El]:El,[Rl]:wl,[Cl]:Cl,[Al]:Br},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=1234567,Ba=Math.PI/180,$s=180/Math.PI;function wi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Iu(n,e){return(n%e+e)%e}function Og(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ug(n,e,t){return n!==e?(t-n)/(e-n):0}function Ha(n,e,t){return(1-t)*n+t*e}function kg(n,e,t,i){return Ha(n,e,1-Math.exp(-t*i))}function Fg(n,e=1){return e-Math.abs(Iu(n,e*2)-e)}function zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Bg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Hg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Gg(n,e){return n+Math.random()*(e-n)}function Vg(n){return n*(.5-Math.random())}function Wg(n){n!==void 0&&(Sd=n);let e=Sd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Xg(n){return n*Ba}function qg(n){return n*$s}function Yg(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function $g(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*f,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*d,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lu(n,e){if(e.constructor===Float32Array)return n;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Nu(n,e){if(e.constructor===Float32Array)return n;let t=kc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ti={DEG2RAD:Ba,RAD2DEG:$s,generateUUID:wi,clamp:Je,euclideanModulo:Iu,mapLinear:Og,inverseLerp:Ug,lerp:Ha,damp:kg,pingpong:Fg,smoothstep:zg,smootherstep:Bg,randInt:Hg,randFloat:Gg,randFloatSpread:Vg,seededRandom:Wg,degToRad:Xg,radToDeg:qg,isPowerOfTwo:Yg,ceilPowerOfTwo:Zg,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:$g,normalize:Nu,denormalize:Lu},Fu=class Fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var De=Fu,vt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),v=Math.sin(x);g=Math.sin(g*x)/v,o=Math.sin(o*x)/v,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+h*f+l*d-c*u,e[t+1]=l*p+h*u+c*f-o*d,e[t+2]=c*p+h*d+o*u-l*f,e[t+3]=h*p-o*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),u=l(i/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zu=class zu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ed.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ed.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zu.prototype.isVector3=!0;var C=zu,Eh=new C,Ed=new vt,Bu=class Bu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],_=s[0],m=s[3],g=s[6],x=s[1],v=s[4],b=s[7],M=s[2],w=s[5],y=s[8];return r[0]=a*_+o*x+l*M,r[3]=a*m+o*v+l*w,r[6]=a*g+o*b+l*y,r[1]=c*_+h*x+f*M,r[4]=c*m+h*v+f*w,r[7]=c*g+h*b+f*y,r[2]=u*_+d*x+p*M,r[5]=u*m+d*v+p*w,r[8]=u*g+d*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=t*f+i*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=f*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wh.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wh.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bu.prototype.isMatrix3=!0;var We=Bu,wh=new We,wd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kg(){let n={enabled:!0,workingColorSpace:vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vn]:{primaries:e,whitePoint:i,transfer:Va,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:wd,fromXYZ:Td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),n}var je=Kg();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,Il=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{wr===void 0&&(wr=Vr("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gi(t[i]/255)*255):t[i]=Gi(t[i]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jg=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=wi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Il.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Jg=0,Ah=new C,Kt=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Kn,s=Kn,r=kt,a=Nn,o=ti,l=Dn,c=n.DEFAULT_ANISOTROPY,h=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=wi(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yi:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yi:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=mu;Kt.DEFAULT_ANISOTROPY=1;var Hu=class Hu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(d+1)/2,M=(g+1)/2,w=(h+u)/4,y=(f+_)/4,S=(p+m)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=y/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=S/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=y/r,s=S/r),this.set(i,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(f-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Hu.prototype.isVector4=!0;var ut=Hu,Pl=class extends Jn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Zl=class Zl{constructor(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,m)}set(e,t,i,s,r,a,o,l,c,h,f,u,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zl().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),a=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+p*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=p+d*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u+_*o,t[4]=p*o-d,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=d*o-p,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,p=c*h,_=c*f;t[0]=u-_*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,d=a*f,p=o*h,_=o*f;t[0]=l*h,t[4]=p*c-d,t[8]=u*c+_,t[1]=l*f,t[5]=_*c+u,t[9]=d*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-u*f,t[8]=p*f+d,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*f+p,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,d=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+_,t[5]=a*h,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qg,e,e1)}lookAt(e,t,i){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),us.crossVectors(i,Fn),us.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),us.crossVectors(i,Fn)),us.normalize(),Ko.crossVectors(Fn,us),s[0]=us.x,s[4]=Ko.x,s[8]=Fn.x,s[1]=us.y,s[5]=Ko.y,s[9]=Fn.y,s[2]=us.z,s[6]=Ko.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],_=i[6],m=i[10],g=i[14],x=i[3],v=i[7],b=i[11],M=i[15],w=s[0],y=s[4],S=s[8],P=s[12],R=s[1],N=s[5],k=s[9],G=s[13],I=s[2],W=s[6],q=s[10],H=s[14],ne=s[3],X=s[7],te=s[11],ie=s[15];return r[0]=a*w+o*R+l*I+c*ne,r[4]=a*y+o*N+l*W+c*X,r[8]=a*S+o*k+l*q+c*te,r[12]=a*P+o*G+l*H+c*ie,r[1]=h*w+f*R+u*I+d*ne,r[5]=h*y+f*N+u*W+d*X,r[9]=h*S+f*k+u*q+d*te,r[13]=h*P+f*G+u*H+d*ie,r[2]=p*w+_*R+m*I+g*ne,r[6]=p*y+_*N+m*W+g*X,r[10]=p*S+_*k+m*q+g*te,r[14]=p*P+_*G+m*H+g*ie,r[3]=x*w+v*R+b*I+M*ne,r[7]=x*y+v*N+b*W+M*X,r[11]=x*S+v*k+b*q+M*te,r[15]=x*P+v*G+b*H+M*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=l*d-c*u,v=o*d-c*f,b=o*u-l*f,M=a*d-c*h,w=a*u-l*h,y=a*f-o*h;return t*(_*x-m*v+g*b)-i*(p*x-m*M+g*w)+s*(p*v-_*M+g*y)-r*(p*b-_*w+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*o-i*a,v=t*l-s*a,b=t*c-r*a,M=i*l-s*o,w=i*c-r*o,y=s*c-r*l,S=h*_-f*p,P=h*m-u*p,R=h*g-d*p,N=f*m-u*_,k=f*g-d*_,G=u*g-d*m,I=x*G-v*k+b*N+M*R-w*P+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/I;return e[0]=(o*G-l*k+c*N)*W,e[1]=(s*k-i*G-r*N)*W,e[2]=(_*y-m*w+g*M)*W,e[3]=(u*w-f*y-d*M)*W,e[4]=(l*R-a*G-c*P)*W,e[5]=(t*G-s*R+r*P)*W,e[6]=(m*b-p*y-g*v)*W,e[7]=(h*y-u*b+d*v)*W,e[8]=(a*k-o*R+c*S)*W,e[9]=(i*R-t*k-r*S)*W,e[10]=(p*w-_*b+g*x)*W,e[11]=(f*b-h*w-d*x)*W,e[12]=(o*P-a*N-l*S)*W,e[13]=(t*N-i*P+s*S)*W,e[14]=(_*v-p*M-m*x)*W,e[15]=(h*M-f*v+u*x)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,g=o*f,x=l*c,v=l*h,b=l*f,M=i.x,w=i.y,y=i.z;return s[0]=(1-(_+g))*M,s[1]=(d+b)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(d-b)*w,s[5]=(1-(u+g))*w,s[6]=(m+x)*w,s[7]=0,s[8]=(p+v)*y,s[9]=(m-x)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Tr.set(s[0],s[1],s[2]).length(),o=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,t.setFromRotationMatrix(li),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=jn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Gr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===jn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Gr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Zl.prototype.isMatrix4=!0;var Ie=Zl,Tr=new C,li=new Ie,Qg=new C(0,0,0),e1=new C(1,1,1),us=new C,Ko=new C,Fn=new C,Ad=new Ie,Rd=new vt,Qn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ad.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ad,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rd.setFromEuler(this),this.setFromQuaternion(Rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t1=0,Cd=new C,Ar=new vt,Ui=new Ie,jo=new C,Pa=new C,n1=new C,i1=new vt,Id=new C(1,0,0),Pd=new C(0,1,0),Ld=new C(0,0,1),Nd={type:"added"},s1={type:"removed"},Rr={type:"childadded",child:null},Rh={type:"childremoved",child:null},wt=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Qn,i=new vt,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new We}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Pd,e)}rotateZ(e){return this.rotateOnAxis(Ld,e)}translateOnAxis(e,t){return Cd.copy(e).applyQuaternion(this.quaternion),this.position.add(Cd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Pd,e)}translateZ(e){return this.translateOnAxis(Ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?jo.copy(e):jo.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Pa,jo,this.up):Ui.lookAt(jo,Pa,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Ui),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s1),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nd),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,n1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,i1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};wt.DEFAULT_UP=new C(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bt=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fs={h:0,s:0,l:0},Jo={h:0,s:0,l:0};function Ch(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Me=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=i,je.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=je.workingColorSpace){if(e=Iu(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ch(a,r,e+1/3),this.g=Ch(a,r,e),this.b=Ch(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=mt){function i(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let i=qp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return je.workingToColorSpace(dn.copy(this),e),Math.round(Je(dn.r*255,0,255))*65536+Math.round(Je(dn.g*255,0,255))*256+Math.round(Je(dn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=mt){je.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fs),this.setHSL(fs.h+e,fs.s+t,fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fs),e.getHSL(Jo);let i=Ha(fs.h,Jo.h,t),s=Ha(fs.s,Jo.s,t),r=Ha(fs.l,Jo.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Me;Me.NAMES=qp;var Ya=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new C,ki=new C,Ih=new C,Fi=new C,Cr=new C,Ir=new C,Dd=new C,Ph=new C,Lh=new C,Nh=new C,Dh=new ut,Oh=new ut,Uh=new ut,xs=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ci.subVectors(s,t),ki.subVectors(i,t),Ih.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(ki),l=ci.dot(Ih),c=ki.dot(ki),h=ki.dot(Ih),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Dh.setScalar(0),Oh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,i),Uh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Dh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(Uh,r.z),a}static isFrontFacing(e,t,i,s){return ci.subVectors(i,t),ki.subVectors(e,t),ci.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ci.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Cr.subVectors(s,i),Ir.subVectors(r,i),Ph.subVectors(e,i);let l=Cr.dot(Ph),c=Ir.dot(Ph);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,s);let h=Cr.dot(Lh),f=Ir.dot(Lh);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Cr,a);Nh.subVectors(e,r);let d=Cr.dot(Nh),p=Ir.dot(Nh);if(p>=0&&d<=p)return t.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(Ir,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Dd.subVectors(r,s),o=(f-h)/(f-h+(d-p)),t.copy(s).addScaledVector(Dd,o);let g=1/(m+_+u);return a=_*g,o=u*g,t.copy(i).addScaledVector(Cr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Dt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(La),el.subVectors(this.max,La),Pr.subVectors(e.a,La),Lr.subVectors(e.b,La),Nr.subVectors(e.c,La),ds.subVectors(Lr,Pr),ps.subVectors(Nr,Lr),Bs.subVectors(Pr,Nr);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return!kh(t,Pr,Lr,Nr,el)||(t=[1,0,0,0,1,0,0,0,1],!kh(t,Pr,Lr,Nr,el))?!1:(tl.crossVectors(ds,ps),t=[tl.x,tl.y,tl.z],kh(t,Pr,Lr,Nr,el))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new C,new C,new C,new C,new C,new C,new C,new C],hi=new C,Qo=new Dt,Pr=new C,Lr=new C,Nr=new C,ds=new C,ps=new C,Bs=new C,La=new C,el=new C,tl=new C,Hs=new C;function kh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hs.fromArray(n,r);let o=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),c=t.dot(Hs),h=i.dot(Hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Vt=new C,nl=new De,a1=0,ot=class extends Jn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?kc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nu(e,this.array)}};var Za=class extends ot{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $a=class extends ot{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var gt=class extends ot{constructor(e,t,i){super(new Float32Array(e),t,i)}},o1=new Dt,Na=new C,Fh=new C,In=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):o1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(Fh)),this.expandByPoint(Na.copy(e.center).sub(Fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l1=0,$n=new Ie,zh=new wt,Dr=new C,zn=new Dt,Da=new Dt,sn=new C,Tt=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ng(e)?$a:Za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $n.makeRotationFromQuaternion(e),this.applyMatrix4($n),this}rotateX(e){return $n.makeRotationX(e),this.applyMatrix4($n),this}rotateY(e){return $n.makeRotationY(e),this.applyMatrix4($n),this}rotateZ(e){return $n.makeRotationZ(e),this.applyMatrix4($n),this}translate(e,t,i){return $n.makeTranslation(e,t,i),this.applyMatrix4($n),this}scale(e,t,i){return $n.makeScale(e,t,i),this.applyMatrix4($n),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?(sn.addVectors(zn.min,Da.min),zn.expandByPoint(sn),sn.addVectors(zn.max,Da.max),zn.expandByPoint(sn)):(zn.expandByPoint(Da.min),zn.expandByPoint(Da.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(sn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)sn.fromBufferAttribute(o,c),l&&(Dr.fromBufferAttribute(e,c),sn.add(Dr)),s=Math.max(s,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ot(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new C,l[P]=new C;let h=new C,f=new C,u=new C,d=new De,p=new De,_=new De,m=new C,g=new C;function x(P,R,N){c[P]=c[R]=c[N]=1,h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let k=1/(p.x*_.y-_.x*p.y);isFinite(k)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(k),o[P].add(m),o[R].add(m),o[N].add(m),l[P].add(g),l[R].add(g),l[N].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,R=v.length;P<R;++P){let N=v[P],k=N.start,G=N.count;for(let I=k,W=k+G;I<W;I+=3)x(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let b=new C,M=new C,w=new C,y=new C;function S(P){w.fromBufferAttribute(s,P),y.copy(w);let R=o[P];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),M.crossVectors(y,R);let k=M.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,R=i.count;P<R;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,d=e.count;u<d;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new ot(u,h,f)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Od(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Od(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=wi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bn=new C,Zr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?kc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Nu(e,this.data.array)}},Bh=new C,c1=new C,h1=new We,Bn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Bh.subVectors(i,t).cross(c1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Bh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||h1.getNormalMatrix(e),s=this.coplanarPoint(Bh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},u1=0,Mn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=ra,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Up,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ml,this.stencilZFail=Ml,this.stencilZPass=Ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Bi=new C,Hh=new C,il=new C,sl=new C,Wi=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hh.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),sl.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(il),o=sl.dot(this.direction),l=-sl.dot(il),c=sl.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hh).addScaledVector(il,u),d}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,d=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=i.x-a.x,x=i.y-a.y,v=i.z-a.z,b=Math.abs(l),M=Math.abs(c),w=Math.abs(h),y,S,P,R,N,k,G,I,W,q,H,ne;if(b>=M&&b>=w?(P=l,k=f,W=p,ne=g,l>=0?(y=c,S=h,R=u,N=d,G=_,I=m,q=x,H=v):(y=h,S=c,R=d,N=u,G=m,I=_,q=v,H=x)):M>=w?(P=c,k=u,W=_,ne=x,c>=0?(y=h,S=l,R=d,N=f,G=m,I=p,q=v,H=g):(y=l,S=h,R=f,N=d,G=p,I=m,q=g,H=v)):(P=h,k=d,W=m,ne=v,h>=0?(y=l,S=c,R=f,N=u,G=p,I=_,q=g,H=x):(y=c,S=l,R=u,N=f,G=_,I=p,q=x,H=g)),P===0)return null;let X=y/P,te=S/P,ie=1/P,we=R-X*k,He=N-te*k,K=G-X*W,xe=I-te*W,Te=q-X*ne,ke=H-te*ne,_e=Te*xe-ke*K,Ge=we*ke-He*Te,Mt=K*He-xe*we;if(s){if(_e<0||Ge<0||Mt<0)return null}else if((_e<0||Ge<0||Mt<0)&&(_e>0||Ge>0||Mt>0))return null;let Fe=_e+Ge+Mt;if(Fe===0)return null;let rt=ie*(_e*k+Ge*W+Mt*ne);return(Fe>0?rt<0:rt>0)?null:this.at(rt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Mn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ud=new Ie,Gs=new Wi,rl=new In,kd=new C,al=new C,ol=new C,ll=new C,Gh=new C,cl=new C,Fd=new C,hl=new C,it=class extends wt{constructor(e=new Tt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){cl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Gh.fromBufferAttribute(f,e),a?cl.addScaledVector(Gh,h):cl.addScaledVector(Gh.sub(t),h))}t.add(cl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(rl.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(rl,kd)===null||Gs.origin.distanceToSquared(kd)>(e.far-e.near)**2))&&(Ud.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Ud),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,M=v;b<M;b+=3){let w=o.getX(b),y=o.getX(b+1),S=o.getX(b+2);s=ul(this,g,e,i,c,h,f,w,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let x=o.getX(m),v=o.getX(m+1),b=o.getX(m+2);s=ul(this,a,e,i,c,h,f,x,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=x,M=v;b<M;b+=3){let w=b,y=b+1,S=b+2;s=ul(this,g,e,i,c,h,f,w,y,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let x=m,v=m+1,b=m+2;s=ul(this,a,e,i,c,h,f,x,v,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function f1(n,e,t,i,s,r,a,o){let l;if(e.side===En?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;hl.copy(o),hl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hl);return c<t.near||c>t.far?null:{distance:c,point:hl.clone(),object:n}}function ul(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,al),n.getVertexPosition(l,ol),n.getVertexPosition(c,ll);let h=f1(n,e,t,i,al,ol,ll,Fd);if(h){let f=new C;xs.getBarycoord(Fd,al,ol,ll,f),s&&(h.uv=xs.getInterpolatedAttribute(s,o,l,c,f,new De)),r&&(h.uv1=xs.getInterpolatedAttribute(r,o,l,c,f,new De)),a&&(h.normal=xs.getInterpolatedAttribute(a,o,l,c,f,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};xs.getNormal(al,ol,ll,u.normal),h.face=u,h.barycoord=f}return h}var Oa=new ut,zd=new ut,Bd=new ut,d1=new ut,Hd=new Ie,fl=new C,Vh=new In,Gd=new Ie,Wh=new Wi,Ka=class extends it{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zh,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new In),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,fl),this.boundingSphere.expandByPoint(fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Gd.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(Gd),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;zd.fromBufferAttribute(s.attributes.skinIndex,e),Bd.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Oa.copy(t),t.set(0,0,0,0)):(Oa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Oa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Bd.getComponent(r);if(a!==0){let o=zd.getComponent(r);Hd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(d1.copy(Oa).applyMatrix4(Hd),a)}}return t.isVector4&&(t.w=Oa.w),t.applyMatrix4(this.bindMatrixInverse)}},$r=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends Kt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Ut,h=Ut,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new Ie,p1=new Ie,_s=class n{constructor(e=[],t=[]){this.uuid=wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ie;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:p1;Vd.multiplyMatrices(o,t[r]),Vd.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Kr(t,e,e,ti,Gn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new $r),this.bones.push(a),this.boneInverses.push(new Ie().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Xi=class extends ot{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ie,Wd=new Ie,dl=[],Xd=new Dt,m1=new Ie,Ua=new it,ka=new In,qi=class extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,m1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),Xd.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new In),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Or),ka.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Wd.multiplyMatrices(i,Or),Ua.matrixWorld=Wd,Ua.raycast(e,dl);for(let a=0,o=dl.length;a<o;a++){let l=dl[a];l.instanceId=r,l.object=this,t.push(l)}dl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Kr(new Float32Array(s*this.count),s,this.count,nc,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vs=new In,g1=new De(.5,.5),pl=new C,ys=class{constructor(e=new Bn,t=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(c-a,d-h,g-p,M-x).normalize(),s[1].setComponents(c+a,d+h,g+p,M+x).normalize(),s[2].setComponents(c+o,d+f,g+_,M+v).normalize(),s[3].setComponents(c-o,d-f,g-_,M-v).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,g-m,M-b).normalize();else if(s[4].setComponents(c-l,d-u,g-m,M-b).normalize(),t===jn)s[5].setComponents(c+l,d+u,g+m,M+b).normalize();else if(t===Gr)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=g1.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(pl.x=s.normal.x>0?e.max.x:e.min.x,pl.y=s.normal.y>0?e.max.y:e.min.y,pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qd=new Ie,Nl=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];qd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ys),i[s].setFromProjectionMatrix(qd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jr=class extends Mn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new C,Ol=new C,Yd=new Ie,Fa=new Wi,ml=new In,Xh=new C,Zd=new C,Ks=class extends wt{constructor(e=new Tt,t=new jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Dl.fromBufferAttribute(t,s-1),Ol.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Dl.distanceTo(Ol);e.setAttribute("lineDistance",new gt(i,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),ml.radius+=r,e.ray.intersectsSphere(ml)===!1)return;Yd.copy(s).invert(),Fa.copy(e.ray).applyMatrix4(Yd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=h.getX(_),x=h.getX(_+1),v=gl(this,e,Fa,l,g,x,_);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=gl(this,e,Fa,l,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,m=p-1;_<m;_+=c){let g=gl(this,e,Fa,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=gl(this,e,Fa,l,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Dl.fromBufferAttribute(o,s),Ol.fromBufferAttribute(o,r),t.distanceSqToSegment(Dl,Ol,Xh,Zd)>i)return;Xh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xh);if(!(c<e.near||c>e.far))return{distance:c,point:Zd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var $d=new C,Kd=new C,ja=class extends Ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$d.fromBufferAttribute(t,s),Kd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$d.distanceTo(Kd);e.setAttribute("lineDistance",new gt(i,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends Ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Jr=class extends Mn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jd=new Ie,Kh=new Wi,xl=new In,_l=new C,Qa=class extends wt{constructor(e=new Tt,t=new Jr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),xl.radius+=r,e.ray.intersectsSphere(xl)===!1)return;jd.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);_l.fromBufferAttribute(f,m),Jd(_l,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)_l.fromBufferAttribute(f,p),Jd(_l,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jd(n,e,t,i,s,r,a){let o=Kh.distanceSqToPoint(n);if(o<t){let l=new C;Kh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Kt{constructor(e=[],t=rr,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},js=class extends Kt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends Kt{constructor(e,t,i=ui,s,r,a,o=Ut,l=Ut,c,h=Vi,f=1){if(h!==Vi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},to=class extends Yi{constructor(e,t=ui,i=rr,s,r,a=Ut,o=Ut,l,c=Vi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},no=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xt=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(f,2));function p(_,m,g,x,v,b,M,w,y,S,P){let R=b/y,N=M/S,k=b/2,G=M/2,I=w/2,W=y+1,q=S+1,H=0,ne=0,X=new C;for(let te=0;te<q;te++){let ie=te*N-G;for(let we=0;we<W;we++){let He=we*R-k;X[_]=He*x,X[m]=ie*v,X[g]=I,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[g]=w>0?1:-1,h.push(X.x,X.y,X.z),f.push(we/y),f.push(1-te/S),H+=1}}for(let te=0;te<S;te++)for(let ie=0;ie<y;ie++){let we=u+ie+W*te,He=u+ie+W*(te+1),K=u+(ie+1)+W*(te+1),xe=u+(ie+1)+W*te;l.push(we,He,xe),l.push(He,K,xe),ne+=6}o.addGroup(d,ne,P),d+=ne,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Pn=class n extends Tt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=i/2,g=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new gt(f,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function x(){let b=new C,M=new C,w=0,y=(t-e)/i;for(let S=0;S<=r;S++){let P=[],R=S/r,N=R*(t-e)+e;for(let k=0;k<=s;k++){let G=k/s,I=G*l+o,W=Math.sin(I),q=Math.cos(I);M.x=N*W,M.y=-R*i+m,M.z=N*q,f.push(M.x,M.y,M.z),b.set(W,y,q).normalize(),u.push(b.x,b.y,b.z),d.push(G,1-R),P.push(p++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let R=_[P][S],N=_[P+1][S],k=_[P+1][S+1],G=_[P][S+1];(e>0||P!==0)&&(h.push(R,N,G),w+=3),(t>0||P!==r-1)&&(h.push(N,k,G),w+=3)}c.addGroup(g,w,0),g+=w}function v(b){let M=p,w=new De,y=new C,S=0,P=b===!0?e:t,R=b===!0?1:-1;for(let k=1;k<=s;k++)f.push(0,m*R,0),u.push(0,R,0),d.push(.5,.5),p++;let N=p;for(let k=0;k<=s;k++){let I=k/s*l+o,W=Math.cos(I),q=Math.sin(I);y.x=P*q,y.y=m*R,y.z=P*W,f.push(y.x,y.y,y.z),u.push(0,R,0),w.x=W*.5+.5,w.y=q*.5*R+.5,d.push(w.x,w.y),p++}for(let k=0;k<s;k++){let G=M+k,I=N+k;b===!0?h.push(I,I+1,G):h.push(I+1,I,G),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},io=class n extends Pn{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ul=class n extends Tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let v=new C,b=new C,M=new C;for(let w=0;w<t.length;w+=3)d(t[w+0],v),d(t[w+1],b),d(t[w+2],M),l(v,b,M,x)}function l(x,v,b,M){let w=M+1,y=[];for(let S=0;S<=w;S++){y[S]=[];let P=x.clone().lerp(b,S/w),R=v.clone().lerp(b,S/w),N=w-S;for(let k=0;k<=N;k++)k===0&&S===w?y[S][k]=P:y[S][k]=P.clone().lerp(R,k/N)}for(let S=0;S<w;S++)for(let P=0;P<2*(w-S)-1;P++){let R=Math.floor(P/2);P%2===0?(u(y[S][R+1]),u(y[S+1][R]),u(y[S][R])):(u(y[S][R+1]),u(y[S+1][R+1]),u(y[S+1][R]))}}function c(x){let v=new C;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(x),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let x=new C;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let b=m(x)/2/Math.PI+.5,M=g(x)/Math.PI+.5;a.push(b,1-M)}p(),f()}function f(){for(let x=0;x<a.length;x+=6){let v=a[x+0],b=a[x+2],M=a[x+4],w=Math.max(v,b,M),y=Math.min(v,b,M);w>.9&&y<.1&&(v<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),M<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,v){let b=x*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function p(){let x=new C,v=new C,b=new C,M=new C,w=new De,y=new De,S=new De;for(let P=0,R=0;P<r.length;P+=9,R+=6){x.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),M.copy(x).add(v).add(b).divideScalar(3);let N=m(M);_(w,R+0,x,N),_(y,R+2,v,N),_(S,R+4,b,N)}}function _(x,v,b,M){M<0&&x.x===1&&(a[v]=x.x-1),b.x===0&&b.z===0&&(a[v]=M/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var Js=class n extends Ul{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Qs=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let x=g*u-a;for(let v=0;v<c;v++){let b=v*f-r;p.push(b,-x,0),_.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let v=x+c*g,b=x+c*(g+1),M=x+1+c*(g+1),w=x+1+c*g;d.push(v,b,w),d.push(b,M,w)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function lr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qd(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function pn(n){let e={};for(let t=0;t<n.length;t++){let i=lr(n[t]);for(let s in i)e[s]=i[s]}return e}function Qd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function x1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Du(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var Yp={clone:lr,merge:pn},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bi=class extends Mn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=x1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Me().setHex(s.value);break;case"v2":this.uniforms[i].value=new De().fromArray(s.value);break;case"v3":this.uniforms[i].value=new C().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},kl=class extends bi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zi=class extends Mn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ft=class extends Mn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eo,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=$l,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qr=class extends Mn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Mn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function b1(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function ep(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=n[o+l]}return s}function v1(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var vi=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends vi{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ws,endingEnd:Ws}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xs:r=e,o=2*t-i;break;case Ga:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xs:a=e,l=2*i-t;break;case Ga:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,v=(-1-d)*m+(1.5+d)*_+.5*p,b=d*m-d*_;for(let M=0;M!==o;++M)r[M]=g*a[h+M]+x*a[c+M]+v*a[l+M]+b*a[f+M];return r}},so=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Bl=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends vi{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}let u=o*2,d=e-1;for(let p=0;p!==o;++p){let _=a[c+p],m=a[l+p],g=d*u+p*2,x=f[g],v=f[g+1],b=e*u+p*2,M=h[b],w=h[b+1],y=S1(i,t,x,M,s);r[p]=Zp(y,_,v,w,m)}return r}};function Zp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function M1(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function S1(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Zp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=M1(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gs(t,this.TimeBufferType),this.values=gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:gs(e.times,Array),values:gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),za(e.settings)&&(i.settings={inTangents:gs(e.settings.inTangents,Array),outTangents:gs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case Zs:t=this.InterpolantFactoryMethodLinear;break;case vl:t=this.InterpolantFactoryMethodSmooth;break;case $h:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Le("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return Zs;case this.InterpolantFactoryMethodSmooth:return vl;case this.InterpolantFactoryMethodBezier:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;za(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;za(this.settings)&&(np(this.settings.inTangents,e),np(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ve("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ve("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ve("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let _=t[f+p];if(_!==t[u+p]||_!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function np(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Zs;var $i=class extends Ln{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ys;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};ro.prototype.ValueTypeName="color";var Ki=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ki.prototype.ValueTypeName="number";var Gl=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)vt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ji=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Ln{constructor(e,t,i){super(e,t,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ys;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};bs.prototype.ValueTypeName="vector";var Mi=class{constructor(e="",t=-1,i=[],s=Uc){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=wi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(w1(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(Ln.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=b1(l);l=ep(l,1,h),c=ep(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ki(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function E1(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return bs;case"color":return ro;case"quaternion":return ji;case"bool":case"boolean":return $i;case"string":return Ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function w1(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=E1(n.type);if(n.times===void 0){let i=[],s=[];v1(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),za(n.settings)&&(t.settings={inTangents:gs(n.settings.inTangents,Float32Array),outTangents:gs(n.settings.outTangents,Float32Array)}),t}var _i={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ip(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ip(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function ip(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Vl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$p=new Vl,Si=class{constructor(e){this.manager=e!==void 0?e:$p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Si.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},jh=class extends Error{constructor(e,t){super(e),this.response=t}},ea=class extends Si{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=_i.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:i,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,_=0,m=new ReadableStream({start(g){x();function x(){f.read().then(({done:v,value:b})=>{if(v)g.close();else{_+=b.byteLength;let M=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let w=0,y=h.length;w<y;w++){let S=h[w];S.onProgress&&S.onProgress(M)}g.enqueue(b),x()}},v=>{g.error(v)})}}});return new Response(m)}else throw new jh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{_i.add(`file:${e}`,c);let h=Hi[e];delete Hi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Hi[e];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ur=new WeakMap,Wl=class extends Si{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Ur.get(a);f===void 0&&(f=[],Ur.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Vr("img");function l(){h(),t&&t(this);let f=Ur.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Ur.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),_i.remove(`image:${e}`);let u=Ur.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}Ur.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),_i.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var er=class extends Si{constructor(e){super(e)}load(e,t,i,s){let r=new Kt,a=new Wl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},tr=class extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends tr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qh=new Ie,sp=new C,rp=new C,ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ys,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yl=new C,bl=new vt,xi=new C,oo=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,bl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(yl,bl,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new C,ap=new De,op=new De,$t=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,ap,op),t.subVectors(op,ap)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Jh=class extends ta{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=$s*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lo=class extends tr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Jh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qh=class extends ta{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},co=class extends tr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},nr=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eu=class extends ta{constructor(){super(new nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Yh=new WeakMap,ho=class extends Si{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=_i.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Yh.has(a)===!0?(s&&s(Yh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return _i.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Yh.set(l,c),_i.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});_i.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var kr=-90,Fr=1,na=class extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(kr,Fr,e,t);s.layers=this.layers,this.add(s);let r=new $t(kr,Fr,e,t);r.layers=this.layers,this.add(r);let a=new $t(kr,Fr,e,t);a.layers=this.layers,this.add(a);let o=new $t(kr,Fr,e,t);o.layers=this.layers,this.add(o);let l=new $t(kr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new $t(kr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xl=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ql=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(i,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(i[l]!==i[l+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){vt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;vt.multiplyQuaternionsFlat(e,a,e,t,e,i),vt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Ou="\\[\\]\\.:\\/",T1=new RegExp("["+Ou+"]","g"),Uu="[^"+Ou+"]",A1="[^"+Ou.replace("\\.","")+"]",R1=/((?:WC+[\/:])*)/.source.replace("WC",Uu),C1=/(WCOD+)?/.source.replace("WCOD",A1),I1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),P1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),L1=new RegExp("^"+R1+C1+I1+P1+"$"),N1=["material","materials","bones","map"],tu=class{constructor(e,t,i){let s=i||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T1,"")}static parseTrackName(e){let t=L1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);N1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=tu;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yl=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),l={endingStart:Ws,endingEnd:Ws};for(let c=0;c!==a;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Su,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i=!1){if(e.fadeOut(t),this.fadeIn(t),i===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i=!1){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+i,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*i;l<0||i===0?t=0:(this._startTime=null,t=i*l)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Np:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case Uc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(a),c[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Lp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Mu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Xs,s.endingEnd=Xs):(e?s.endingStart=this.zeroSlopeAtStart?Xs:Ws:s.endingStart=Ga,t?s.endingEnd=this.zeroSlopeAtEnd?Xs:Ws:s.endingEnd=Ga)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=i,this}},D1=new Float32Array(1),uo=class extends Jn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=i.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let _=t&&t._propertyBindings[f].binding.parsedPath;p=new ql(ft.create(i,d,_),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete f[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new so(new Float32Array(2),new Float32Array(2),1,D1),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Mi.findByName(s,e):e,o=a!==null?a.uuid:e,l=this._actionsByClip[o],c=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Uc),l!==void 0){let f=l.actionByRoot[r];if(f!==void 0&&f.blendMode===i)return f;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let h=new Yl(this,a,t,i);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?Mi.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==i;++c)t[c]._update(s,e,r,a);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){let c=a[o];this._deactivateAction(c);let h=c._cacheIndex,f=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,t[h]=f,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};var fo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Le("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},ia=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Gu=class Gu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Gu.prototype.isMatrix2=!0;var nu=Gu;var po=class extends Jn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ku(n,e,t,i){let s=O1(i);switch(t){case bu:return n*e;case nc:return n*e/s.components*s.byteLength;case ic:return n*e/s.components*s.byteLength;case Es:return n*e*2/s.components*s.byteLength;case sc:return n*e*2/s.components*s.byteLength;case vu:return n*e*3/s.components*s.byteLength;case ti:return n*e*4/s.components*s.byteLength;case rc:return n*e*4/s.components*s.byteLength;case xo:case _o:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yo:case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case cc:return Math.max(n,16)*Math.max(e,8)/4;case ac:case lc:return Math.max(n,8)*Math.max(e,8)/2;case hc:case uc:case dc:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fc:case vo:case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Pc:case Lc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mo:case Oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function O1(n){switch(n){case Dn:case gu:return{byteLength:1,components:1};case la:case xu:case fi:return{byteLength:2,components:1};case ec:case tc:return{byteLength:2,components:4};case ui:case Ql:case Gn:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function x0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function F1(n){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],_=f[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let _=f[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,V1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,Z1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J1=`#ifdef USE_IRIDESCENCE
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
#endif`,Q1=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ex=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wx=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,zx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zx=`#if defined( USE_POINTS_UV )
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
#endif`,$x=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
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
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,__=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w_=`#ifdef USE_SKINNING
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
#endif`,T_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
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
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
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
#endif`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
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
}`,X_=`#if DEPTH_PACKING == 3200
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
}`,q_=`#define DISTANCE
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
}`,Y_=`#define DISTANCE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,j_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ey=`#define LAMBERT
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
}`,ty=`#define LAMBERT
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
}`,ny=`#define MATCAP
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
}`,iy=`#define MATCAP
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
}`,sy=`#define NORMAL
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
}`,ry=`#define NORMAL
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
}`,ay=`#define PHONG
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
}`,oy=`#define PHONG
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
}`,ly=`#define STANDARD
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
}`,cy=`#define STANDARD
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
}`,hy=`#define TOON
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
}`,uy=`#define TOON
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
}`,fy=`uniform float size;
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
}`,dy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 color;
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
}`,gy=`uniform float rotation;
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
}`,xy=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:z1,alphahash_pars_fragment:B1,alphamap_fragment:H1,alphamap_pars_fragment:G1,alphatest_fragment:V1,alphatest_pars_fragment:W1,aomap_fragment:X1,aomap_pars_fragment:q1,batching_pars_vertex:Y1,batching_vertex:Z1,begin_vertex:$1,beginnormal_vertex:K1,bsdfs:j1,iridescence_fragment:J1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:hx,displacementmap_vertex:ux,emissivemap_fragment:fx,emissivemap_pars_fragment:dx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:xx,envmap_pars_fragment:_x,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Ix,envmap_vertex:bx,fog_vertex:vx,fog_pars_vertex:Mx,fog_fragment:Sx,fog_pars_fragment:Ex,gradientmap_pars_fragment:wx,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Px,lights_toon_pars_fragment:Lx,lights_phong_fragment:Nx,lights_phong_pars_fragment:Dx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Ux,lights_fragment_begin:kx,lights_fragment_maps:Fx,lights_fragment_end:zx,lightprobes_pars_fragment:Bx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Gx,logdepthbuf_pars_vertex:Vx,logdepthbuf_vertex:Wx,map_fragment:Xx,map_pars_fragment:qx,map_particle_fragment:Yx,map_particle_pars_fragment:Zx,metalnessmap_fragment:$x,metalnessmap_pars_fragment:Kx,morphinstance_vertex:jx,morphcolor_vertex:Jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:e_,morphtarget_vertex:t_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:f_,packing:d_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:__,roughnessmap_pars_fragment:y_,shadowmap_pars_fragment:b_,shadowmap_pars_vertex:v_,shadowmap_vertex:M_,shadowmask_pars_fragment:S_,skinbase_vertex:E_,skinning_pars_vertex:w_,skinning_vertex:T_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:I_,tonemapping_pars_fragment:P_,transmission_fragment:L_,transmission_pars_fragment:N_,uv_pars_fragment:D_,uv_pars_vertex:O_,uv_vertex:U_,worldpos_vertex:k_,background_vert:F_,background_frag:z_,backgroundCube_vert:B_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:X_,distance_vert:q_,distance_frag:Y_,equirect_vert:Z_,equirect_frag:$_,linedashed_vert:K_,linedashed_frag:j_,meshbasic_vert:J_,meshbasic_frag:Q_,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:fy,points_frag:dy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},be={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ri={basic:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:pn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:pn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:pn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:pn([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:pn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:pn([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:pn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:pn([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:pn([be.common,be.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:pn([be.lights,be.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ri.physical={uniforms:pn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Fc={r:0,b:0,g:0},_y=new Ie,_0=new We;_0.set(-1,0,0,0,1,0,0,0,1);function yy(n,e,t,i,s,r){let a=new Me(0),o=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){let b=x.backgroundBlurriness>0;v=e.get(v,b)}return v}function p(x){let v=!1,b=d(x);b===null?m(a,o):b&&b.isColor&&(m(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(x,v){let b=d(v);b&&b.isCubeTexture?(c===void 0&&(c=new it(new xt(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:lr(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_y.makeRotationFromEuler(v.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_0),c.material.toneMapped=je.getTransfer(b.colorSpace)!==ct,(h!==b||f!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new it(new Qs(2,2),new bi({name:"BackgroundMaterial",uniforms:lr(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=je.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,v){x.getRGB(Fc,Du(n)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:_,dispose:g}}function by(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,k,G,I,W){let q=!1,H=f(N,I,G,k);r!==H&&(r=H,c(r.object)),q=d(N,I,G,W),q&&p(N,I,G,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,b(N,k,G,I),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,k,G,I){let W=I.wireframe===!0,q=i[k.id];q===void 0&&(q={},i[k.id]=q);let H=N.isInstancedMesh===!0?N.id:0,ne=q[H];ne===void 0&&(ne={},q[H]=ne);let X=ne[G.id];X===void 0&&(X={},ne[G.id]=X);let te=X[W];return te===void 0&&(te=u(l()),X[W]=te),te}function u(N){let k=[],G=[],I=[];for(let W=0;W<t;W++)k[W]=0,G[W]=0,I[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:G,attributeDivisors:I,object:N,attributes:{},index:null}}function d(N,k,G,I){let W=r.attributes,q=k.attributes,H=0,ne=G.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=W[X],we=q[X];if(we===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(we=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(we=N.instanceColor)),ie===void 0||ie.attribute!==we||we&&ie.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function p(N,k,G,I){let W={},q=k.attributes,H=0,ne=G.getAttributes();for(let X in ne)if(ne[X].location>=0){let ie=q[X];ie===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let we={};we.attribute=ie,ie&&ie.data&&(we.data=ie.data),W[X]=we,H++}r.attributes=W,r.attributesNum=H,r.index=I}function _(){let N=r.newAttributes;for(let k=0,G=N.length;k<G;k++)N[k]=0}function m(N){g(N,0)}function g(N,k){let G=r.newAttributes,I=r.enabledAttributes,W=r.attributeDivisors;G[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),W[N]!==k&&(n.vertexAttribDivisor(N,k),W[N]=k)}function x(){let N=r.newAttributes,k=r.enabledAttributes;for(let G=0,I=k.length;G<I;G++)k[G]!==N[G]&&(n.disableVertexAttribArray(G),k[G]=0)}function v(N,k,G,I,W,q,H){H===!0?n.vertexAttribIPointer(N,k,G,W,q):n.vertexAttribPointer(N,k,G,I,W,q)}function b(N,k,G,I){_();let W=I.attributes,q=G.getAttributes(),H=k.defaultAttributeValues;for(let ne in q){let X=q[ne];if(X.location>=0){let te=W[ne];if(te===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(te=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(te=N.instanceColor)),te!==void 0){let ie=te.normalized,we=te.itemSize,He=e.get(te);if(He===void 0)continue;let K=He.buffer,xe=He.type,Te=He.bytesPerElement,ke=xe===n.INT||xe===n.UNSIGNED_INT||te.gpuType===Ql;if(te.isInterleavedBufferAttribute){let _e=te.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Mt=te.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)g(X.location+Fe,_e.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)m(X.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Fe=0;Fe<X.locationSize;Fe++)v(X.location+Fe,we/X.locationSize,xe,ie,Ge*Te,(Mt+we/X.locationSize*Fe)*Te,ke)}else{if(te.isInstancedBufferAttribute){for(let _e=0;_e<X.locationSize;_e++)g(X.location+_e,te.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let _e=0;_e<X.locationSize;_e++)m(X.location+_e);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _e=0;_e<X.locationSize;_e++)v(X.location+_e,we/X.locationSize,xe,ie,we*Te,we/X.locationSize*_e*Te,ke)}}else if(H!==void 0){let ie=H[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(X.location,ie);break;case 3:n.vertexAttrib3fv(X.location,ie);break;case 4:n.vertexAttrib4fv(X.location,ie);break;default:n.vertexAttrib1fv(X.location,ie)}}}}x()}function M(){P();for(let N in i){let k=i[N];for(let G in k){let I=k[G];for(let W in I){let q=I[W];for(let H in q)h(q[H].object),delete q[H];delete I[W]}}delete i[N]}}function w(N){if(i[N.id]===void 0)return;let k=i[N.id];for(let G in k){let I=k[G];for(let W in I){let q=I[W];for(let H in q)h(q[H].object),delete q[H];delete I[W]}}delete i[N.id]}function y(N){for(let k in i){let G=i[k];for(let I in G){let W=G[I];if(W[N.id]===void 0)continue;let q=W[N.id];for(let H in q)h(q[H].object),delete q[H];delete W[N.id]}}}function S(N){for(let k in i){let G=i[k],I=N.isInstancedMesh===!0?N.id:0,W=G[I];if(W!==void 0){for(let q in W){let H=W[q];for(let ne in H)h(H[ne].object),delete H[ne];delete W[q]}delete G[I],Object.keys(G).length===0&&delete i[k]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function vy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function My(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ti&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==Gn&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:b,maxSamples:M,samples:w}}function Sy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Bn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let x=r?0:i,v=x*4,b=g.clippingState||null;l.value=b,b=h(p,u,v,d);for(let M=0;M!==v;++M)b[M]=t[M];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=d+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,b=d;v!==_;++v,b+=4)a.copy(f[v]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ao=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xt(5,5,5),r=new bi({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:ir});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===Nn&&(t.minFilter=kt),new na(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Kp=256,Ey=3,wy=20,y0=256,b0=16,Ty=3,Ay=new C,Ry=new Me,Bc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new na(1,10,null),this._boxMesh=new it(new xt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ay}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Ry));let m=new na(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kp,Pu(e))}_fromTexture(e,t){e.mapping===rr||e.mapping===aa?this._setSize(e.image.length===0?Kp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=jp(e,!1,!1),i=Math.log2(e)-Ey;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===rr||e.mapping===aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Iy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/b0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ty)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(y0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Py());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}};function jp(n,e,t){return new Ao(n,{minFilter:Nn,generateMipmaps:e,type:fi,colorSpace:vn,depthBuffer:t})}function Ro(n,e,t){return new bi({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:En,blending:ir,depthTest:!1,depthWrite:!1})}function Cy(){return Ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y0}u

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
	`)}function Iy(){return Ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:b0}},`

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
	`)}function Py(){return Ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wy}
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
	`)}function Jp(){return Ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(){return Ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ly(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Kl||d===jl)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ao(p.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Kl||d===jl,_=d===rr||d===aa;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Bc(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new Bc(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===Kl?u.mapping=rr:d===jl&&(u.mapping=aa),u}function l(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Ny(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&qs("WebGLRenderer: "+i+" extension not supported."),s}}}function Dy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,v=m.count>=65535?$a:Za,b=new v(Math.ceil(x/3)*6,1),M=b.array;if(_!==null){let y=_.array;g=_.version;for(let S=0,P=0;S<x;S+=3){let R=y[S+0],N=y[S+1],k=y[S+2];M[P++]=R,M[P++]=N,M[P++]=N,M[P++]=k,M[P++]=k,M[P++]=R}}else{g=m.version;for(let y=0,S=0;y<x;y+=3){let P=y+0,R=y+1,N=y+2;M[S++]=P,M[S++]=R,M[S++]=R,M[S++]=N,M[S++]=N,M[S++]=P}}b.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,b)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Oy(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),t.update(u,i,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Uy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function ky(n,e,t){let i=new WeakMap,s=new ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let P=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),_===!0&&(v=3);let b=o.attributes.position.count*v,M=1;b>e.maxTextureSize&&(M=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*M*4*f),y=new Xa(w,b,M,f);y.type=Gn,y.needsUpdate=!0;let S=v*4;for(let R=0;R<f;R++){let N=m[R],k=g[R],G=x[R],I=b*M*4*R;for(let W=0;W<N.count;W++){let q=W*S;d===!0&&(s.fromBufferAttribute(N,W),w[I+q+0]=s.x,w[I+q+1]=s.y,w[I+q+2]=s.z,w[I+q+3]=0),p===!0&&(s.fromBufferAttribute(k,W),w[I+q+4]=s.x,w[I+q+5]=s.y,w[I+q+6]=s.z,w[I+q+7]=0),_===!0&&(s.fromBufferAttribute(G,W),w[I+q+8]=s.x,w[I+q+9]=s.y,w[I+q+10]=s.z,w[I+q+11]=G.itemSize===4?s.w:1)}}u={count:f,texture:y,size:new De(b,M)},i.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Fy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zy={[cu]:"LINEAR_TONE_MAPPING",[hu]:"REINHARD_TONE_MAPPING",[uu]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[du]:"AGX_TONE_MAPPING",[pu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function By(n,e,t,i,s,r){let a=new Hn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Tt;h.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new gt([0,2,0,0,2,0],2));let f=new kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(h,f),d=new nr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,v=[],b=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(M,w)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let w=a.width,y=a.height;v.length>0&&o===null&&(o=new Hn(w,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(w,y,{type:fi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&v.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Yi(w,y),r===!0&&(c.format=es,c.type=or)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<v.length;P++){let R=v[P];R.setSize&&R.setSize(w,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,w){if(m||M.toneMapping===Ei&&v.length===0)return!1;if(x=w,w!==null){let y=w.width,S=w.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return b===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Ei,!0},this.hasRenderPass=function(){return b},this.end=function(M,w){M.toneMapping=g,m=!0;let y=a,S=o;for(let P=0;P<v.length;P++){let R=v[P];R.enabled!==!1&&(R.render(M,S,y,w),R.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},je.getTransfer(p)===ct&&(f.defines.SRGB_TRANSFER="");let P=zy[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(x),M.render(u,d),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var v0=new Kt,M0=new Yi(1,1),S0=new to(1),E0=new Xa,w0=new Ll,T0=new eo,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Jt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gc(n,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2fv(this.addr,e),Jt(t,e)}}function Vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;n.uniform3fv(this.addr,e),Jt(t,e)}}function Wy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4fv(this.addr,e),Jt(t,e)}}function Xy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;s0.set(i),n.uniformMatrix2fv(this.addr,!1,s0),Jt(t,i)}}function qy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;i0.set(i),n.uniformMatrix3fv(this.addr,!1,i0),Jt(t,i)}}function Yy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(jt(t,i))return;n0.set(i),n.uniformMatrix4fv(this.addr,!1,n0),Jt(t,i)}}function Zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2iv(this.addr,e),Jt(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3iv(this.addr,e),Jt(t,e)}}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4iv(this.addr,e),Jt(t,e)}}function Jy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;n.uniform2uiv(this.addr,e),Jt(t,e)}}function eb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;n.uniform3uiv(this.addr,e),Jt(t,e)}}function tb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;n.uniform4uiv(this.addr,e),Jt(t,e)}}function Vc(n){return n.version===0&&(n.compareFunction=Au,n.needsUpdate=!0),n}function nb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Vc(M0):r=v0,t.setTexture2D(e||r,s)}function ib(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||w0,s)}function sb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Vc(S0):r=T0,t.setTextureCube(e||r,s)}function rb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||E0,s)}function ab(n){switch(n){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Zy;case 35667:case 35671:return $y;case 35668:case 35672:return Ky;case 35669:case 35673:return jy;case 5125:return Jy;case 36294:return Qy;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return sb;case 36289:case 36303:case 36311:case 36292:return rb}}function ob(n,e){n.uniform1fv(this.addr,e)}function lb(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function cb(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function hb(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function ub(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fb(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function db(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pb(n,e){n.uniform1iv(this.addr,e)}function mb(n,e){n.uniform2iv(this.addr,e)}function gb(n,e){n.uniform3iv(this.addr,e)}function xb(n,e){n.uniform4iv(this.addr,e)}function _b(n,e){n.uniform1uiv(this.addr,e)}function yb(n,e){n.uniform2uiv(this.addr,e)}function bb(n,e){n.uniform3uiv(this.addr,e)}function vb(n,e){n.uniform4uiv(this.addr,e)}function Mb(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Vc(M0):a=v0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sb(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||w0,r[a])}function Eb(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Vc(S0):a=T0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wb(n,e,t){let i=this.cache,s=e.length,r=Gc(t,s);jt(i,r)||(n.uniform1iv(this.addr,r),Jt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||E0,r[a])}function Tb(n){switch(n){case 5126:return ob;case 35664:return lb;case 35665:return cb;case 35666:return hb;case 35674:return ub;case 35675:return fb;case 35676:return db;case 5124:case 35670:return pb;case 35667:case 35671:return mb;case 35668:case 35672:return gb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return yb;case 36295:return bb;case 36296:return vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Mb;case 35679:case 36299:case 36307:return Sb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return wb}}var Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ab(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function r0(n,e){n.seq.push(e),n.map[e.id]=e}function Ab(n,e,t){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),a=Vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){r0(t,c===void 0?new Xu(o,n,e):new qu(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Yu(o),r0(t,f)),t=f}}}var ha=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ab(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function a0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Rb=37297,Cb=0;function Ib(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var o0=new We;function Pb(n){je._getMatrix(o0,je.workingColorSpace,n);let e=`mat3( ${o0.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(n)){case Va:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function l0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ib(n.getShaderSource(e),o)}else return r}function Lb(n,e){let t=Pb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nb={[cu]:"Linear",[hu]:"Reinhard",[uu]:"Cineon",[go]:"ACESFilmic",[du]:"AgX",[pu]:"Neutral",[fu]:"Custom"};function Db(n,e){let t=Nb[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new C;function Ob(){je.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ub(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function kb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Fb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function To(n){return n!==""}function c0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function h0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(zb,Bb)}function Bb(n,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var Hb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(n){return n.replace(Hb,Gb)}function Gb(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f0(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vb={[mo]:"SHADOWMAP_TYPE_PCF",[sa]:"SHADOWMAP_TYPE_VSM"};function Wb(n){return Vb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xb={[aa]:"ENVMAP_MODE_REFRACTION"};function qb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Xb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yb={[$l]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Ip]:"ENVMAP_BLENDING_ADD"};function Zb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Yb[n.combine]||"ENVMAP_BLENDING_NONE"}function $b(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Wb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qb(t),f=Zb(t),u=Ub(t),d=kb(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(To).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(To).join(`
`),m.length>0&&(m+=`
`)):(_=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),m=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ei?Db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Lb("linearToOutputTexel",t.outputColorSpace),Ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(To).join(`
`)),a=Zu(a),a=c0(a,t),a=h0(a,t),o=Zu(o),o=c0(o,t),o=h0(o,t),a=u0(a),o=u0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+a,v=g+m+o,b=a0(s,s.VERTEX_SHADER,x),M=a0(s,s.FRAGMENT_SHADER,v);s.attachShader(p,b),s.attachShader(p,M),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(b)||"",G=s.getShaderInfoLog(M)||"",I=N.trim(),W=k.trim(),q=G.trim(),H=!0,ne=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,b,M);else{let X=l0(s,b,"vertex"),te=l0(s,M,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+X+`
`+te)}else I!==""?Le("WebGLProgram: Program Info Log:",I):(W===""||q==="")&&(ne=!1);ne&&(R.diagnostics={runnable:H,programLog:I,vertexShader:{log:W,prefix:_},fragmentShader:{log:q,prefix:m}})}s.deleteShader(b),s.deleteShader(M),y=new ha(s,p),S=Fb(s,p)}let y;this.getUniforms=function(){return y===void 0&&w(this),y};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,Rb)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cb++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=M,this}var Kb=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ku(e),t.set(e,i)),i}},Ku=class{constructor(e){this.id=Kb++,this.code=e,this.usedTimes=0}};function jb(n){return n===Es||n===vo||n===Mo}function Jb(n,e,t,i,s,r){let a=new qa,o=new $u,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,R,N,k){let G=R.fog,I=N.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||W,q),ne=u[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Le("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let te=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ie=te!==void 0?te.length:0,we=0;I.morphAttributes.position!==void 0&&(we=1),I.morphAttributes.normal!==void 0&&(we=2),I.morphAttributes.color!==void 0&&(we=3);let He,K,xe,Te;if(ne){let ye=Ri[ne];He=ye.vertexShader,K=ye.fragmentShader}else{He=y.vertexShader,K=y.fragmentShader;let ye=o.getVertexShaderStage(y),ht=o.getFragmentShaderStage(y);o.update(y,ye,ht),xe=ye.id,Te=ht.id}let ke=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ge=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Fe=!!y.map,rt=!!y.matcap,dt=!!H,et=dt&&H.isPMREMTexture===!0,rn=!!y.aoMap,Yt=!!y.lightMap,Cn=!!y.bumpMap&&y.wireframe===!1,It=!!y.normalMap,gi=!!y.displacementMap,en=!!y.emissiveMap,Xn=!!y.metalnessMap,qn=!!y.roughnessMap,Yn=y.anisotropy>0,U=y.clearcoat>0,Zn=y.diffuseRoughness>0,St=y.dispersion>0,Et=y.retroreflectivity>0,ge=y.iridescence>0,Zt=y.sheen>0,ze=y.transmission>0,Xe=Yn&&!!y.anisotropyMap,A=U&&!!y.clearcoatMap,E=U&&!!y.clearcoatNormalMap,z=U&&!!y.clearcoatRoughnessMap,re=Zn&&!!y.diffuseRoughnessMap,ee=ge&&!!y.iridescenceMap,ce=ge&&!!y.iridescenceThicknessMap,pe=Zt&&!!y.sheenColorMap,$=Zt&&!!y.sheenRoughnessMap,j=!!y.specularMap,ue=!!y.specularColorMap,L=!!y.specularIntensityMap,J=ze&&!!y.transmissionMap,Z=ze&&!!y.thicknessMap,fe=!!y.gradientMap,le=!!y.alphaMap,he=y.alphaTest>0,Ne=!!y.alphaHash,$e=!!y.extensions,ae=Ei;y.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Ue=et?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ze={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:K,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&N.instanceColor!==null,instancingMorph:Ge&&N.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:rt,envMap:dt,envMapMode:dt&&H.mapping,envMapPMREM:et,envMapMaxLod:et?Ue.length-1:null,envMapSize:et?Ue[0].width:null,aoMap:rn,lightMap:Yt,bumpMap:Cn,normalMap:It,displacementMap:gi,emissiveMap:en,normalMapObjectSpace:It&&y.normalMapType===Op,normalMapTangentSpace:It&&y.normalMapType===Eo,packedNormalMap:It&&y.normalMapType===Eo&&jb(y.normalMap.format),metalnessMap:Xn,roughnessMap:qn,anisotropy:Yn,anisotropyMap:Xe,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Zn,diffuseRoughnessMap:re,dispersion:St,retroreflection:Et,iridescence:ge,iridescenceMap:ee,iridescenceThicknessMap:ce,sheen:Zt,sheenColorMap:pe,sheenRoughnessMap:$,specularMap:j,specularColorMap:ue,specularIntensityMap:L,transmission:ze,transmissionMap:J,thicknessMap:Z,gradientMap:fe,opaque:y.transparent===!1&&y.blending===ra&&y.alphaToCoverage===!1,alphaMap:le,alphaTest:he,alphaHash:Ne,combine:y.combine,mapUv:Fe&&d(y.map.channel),aoMapUv:rn&&d(y.aoMap.channel),lightMapUv:Yt&&d(y.lightMap.channel),bumpMapUv:Cn&&d(y.bumpMap.channel),normalMapUv:It&&d(y.normalMap.channel),displacementMapUv:gi&&d(y.displacementMap.channel),emissiveMapUv:en&&d(y.emissiveMap.channel),metalnessMapUv:Xn&&d(y.metalnessMap.channel),roughnessMapUv:qn&&d(y.roughnessMap.channel),anisotropyMapUv:Xe&&d(y.anisotropyMap.channel),clearcoatMapUv:A&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(y.sheenRoughnessMap.channel),specularMapUv:j&&d(y.specularMap.channel),specularColorMapUv:ue&&d(y.specularColorMap.channel),specularIntensityMapUv:L&&d(y.specularIntensityMap.channel),transmissionMapUv:J&&d(y.transmissionMap.channel),thicknessMapUv:Z&&d(y.thicknessMap.channel),alphaMapUv:le&&d(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(It||Yn),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Fe||le),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&It===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_e,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:k.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&je.getTransfer(y.map.colorSpace)===ct,decodeVideoTextureEmissive:en&&y.emissiveMap.isVideoTexture===!0&&je.getTransfer(y.emissiveMap.colorSpace)===ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zt,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function _(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let S=u[y.type],P;if(S){let R=Ri[S];P=Yp.clone(R.uniforms)}else P=y.uniforms;return P}function v(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new $b(n,S,y,s),c.push(P),h.set(S,P)),P}function b(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function M(y){o.remove(y)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:v,releaseProgram:b,releaseShaderCache:M,programs:c,dispose:w}}function Qb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ev(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function d0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function p0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,_,m,g){let x=n[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},n[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function l(u,d,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let v=o(u,d,p,_,m,g);p.transmission>0?i.push(v):p.transparent===!0?s.push(v):t.push(v)}function c(u,d,p,_,m,g){let x=o(u,d,p,_,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||ev),i.length>1&&i.sort(d||d0),s.length>1&&s.sort(d||d0)}function f(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function tv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new p0,n.set(i,[a])):s>=r.length?(a=new p0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Me};break;case"SpotLight":t={position:new C,direction:new C,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function iv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var sv=0;function rv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function av(n){let e=new nv,t=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new Ie,a=new Ie;function o(c){let h=0,f=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,x=0,v=0,b=0,M=0,w=0,y=0,S=0,P=0,R=0;c.sort(rv);for(let k=0,G=c.length;k<G;k++){let I=c[k],W=I.color,q=I.intensity,H=I.distance,ne=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Es?ne=I.shadow.map.texture:ne=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=W.r*q,f+=W.g*q,u+=W.b*q;else if(I.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(I.sh.coefficients[X],q);R++}else if(I.isSunLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[p]=ie,i.sunShadowMap[p]=ne;let we=te.getViewportCount();for(let He=0;He<we;He++)i.sunShadowMatrix[_+He]=te.getMatrix(He),i.sunShadowCascade[_+He]=te._cascadeData[He];_+=we,p++}i.sun[d]=X,d++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.directionalShadow[m]=ie,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=I.shadow.matrix,M++}i.directional[m]=X,m++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(W).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,i.spot[x]=X;let te=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,te.updateMatrices(I),I.castShadow&&P++),i.spotLightMatrix[x]=te.matrix,I.castShadow){let ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,i.spotShadow[x]=ie,i.spotShadowMap[x]=ne,y++}x++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(W).multiplyScalar(q),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),i.rectArea[v]=X,v++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let te=I.shadow,ie=t.get(I);ie.shadowIntensity=te.intensity,ie.shadowBias=te.bias,ie.shadowNormalBias=te.normalBias,ie.shadowRadius=te.radius,ie.shadowMapSize=te.mapSize,ie.shadowCameraNear=te.camera.near,ie.shadowCameraFar=te.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=ne,i.pointShadowMatrix[g]=I.shadow.matrix,w++}i.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(q),X.groundColor.copy(I.groundColor).multiplyScalar(q),i.hemi[b]=X,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let N=i.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==v||N.hemiLength!==b||N.numSunShadows!==p||N.numDirectionalShadows!==M||N.numPointShadows!==w||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=m,i.spot.length=x,i.rectArea.length=v,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,N.sunLength=d,N.directionalLength=m,N.pointLength=g,N.spotLength=x,N.rectAreaLength=v,N.hemiLength=b,N.numSunShadows=p,N.numDirectionalShadows=M,N.numPointShadows=w,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=R,i.version=sv++)}function l(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let b=c[x];if(b.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),u++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let M=i.point[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function m0(n){let e=new av(n),t=[],i=[],s=[];function r(f){h.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ov(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new m0(n),e.set(s,[o])):r>=a.length?(o=new m0(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],uv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],g0=new Ie,wo=new C,Wu=new C;function fv(n,e,t){let i=new ys,s=new De,r=new De,a=new ut,o=new Qr,l=new Fl,c={},h=t.maxTextureSize,f={[ei]:En,[En]:ei,[zt]:zt},u=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Tt;p.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new it(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let g=this.type;this.render=function(w,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===hp&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ir),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=g!==this.type;G&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(W=>W.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,W=w.length;I<W;I++){let q=w[I],H=q.shadow;if(H===void 0){Le("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();s.multiply(ne),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||G===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===sa){if(q.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Hn(s.x,s.y,{format:Es,type:fi,minFilter:kt,magFilter:kt,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Yi(s.x,s.y,Gn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=Vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut}else q.isPointLight?(H.map=new Ao(s.x),H.map.depthTexture=new to(s.x,ui)):(H.map=new Hn(s.x,s.y),H.map.depthTexture=new Yi(s.x,s.y,ui)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=Vi,this.type===mo?(H.map.depthTexture.compareFunction=X?Tu:wu,H.map.depthTexture.minFilter=kt,H.map.depthTexture.magFilter=kt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let te=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let ie=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let we=0;we<te;we++){let He=H.getCamera(we);if(q.isPointLight){let K=H.camera,xe=H.matrix,Te=q.distance||K.far;Te!==K.far&&(K.far=Te,K.updateProjectionMatrix()),wo.setFromMatrixPosition(q.matrixWorld),K.position.copy(wo),Wu.copy(K.position),Wu.add(hv[we]),K.up.copy(uv[we]),K.lookAt(Wu),K.updateMatrixWorld(),xe.makeTranslation(-wo.x,-wo.y,-wo.z),g0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),H._frustum.setFromProjectionMatrix(g0,K.coordinateSystem,K.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,we),n.clear();else{we===0&&(n.setRenderTarget(H.map),n.clear());let K=H.getViewport(we);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),k.viewport(a)}i=H.getFrustum(we),b(y,S,He,q,ie,this.type)}H.isPointLightShadow!==!0&&this.type===sa&&x(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,N)};function x(w,y){let S=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hn(s.x,s.y,{format:Es,type:fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(y,null,S,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(y,null,S,d,_,null)}function v(w,y,S,P){let R=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let k=R.uuid,G=y.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let W=I[G];W===void 0&&(W=R.clone(),I[G]=W,y.addEventListener("dispose",M)),R=W}if(R.visible=y.visible,R.wireframe=y.wireframe,P===sa?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:f[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=S}return R}function b(w,y,S,P,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===sa)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let I=e.update(w),W=w.material;if(Array.isArray(W)){let q=I.groups;for(let H=0,ne=q.length;H<ne;H++){let X=q[H],te=W[X.materialIndex];if(te&&te.visible){let ie=v(w,te,P,N);w.onBeforeShadow(n,w,y,S,I,ie,X),n.renderBufferDirect(S,null,I,ie,w,X),w.onAfterShadow(n,w,y,S,I,ie,X)}}}else if(W.visible){let q=v(w,W,P,N);w.onBeforeShadow(n,w,y,S,I,q,null),n.renderBufferDirect(S,null,I,q,w,null),w.onAfterShadow(n,w,y,S,I,q,null)}}let G=w.children;for(let I=0,W=G.length;I<W;I++)b(G[I],y,S,P,R,N)}function M(w){w.target.removeEventListener("dispose",M);for(let S in c){let P=c[S],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function dv(n,e){function t(){let L=!1,J=new ut,Z=null,fe=new ut(0,0,0,0);return{setMask:function(le){Z!==le&&!L&&(n.colorMask(le,le,le,le),Z=le)},setLocked:function(le){L=le},setClear:function(le,he,Ne,$e,ae){ae===!0&&(le*=$e,he*=$e,Ne*=$e),J.set(le,he,Ne,$e),fe.equals(J)===!1&&(n.clearColor(le,he,Ne,$e),fe.copy(J))},reset:function(){L=!1,Z=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,J=!1,Z=null,fe=null,le=null;return{setReversed:function(he){if(J!==he){let Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),J=he;let $e=le;le=null,this.setClear($e)}},getReversed:function(){return J},setTest:function(he){he?_e(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(he){Z!==he&&!L&&(n.depthMask(he),Z=he)},setFunc:function(he){if(J&&(he=Xp[he]),fe!==he){switch(he){case Sl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case wl:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=he}},setLocked:function(he){L=he},setClear:function(he){le!==he&&(le=he,J&&(he=1-he),n.clearDepth(he))},reset:function(){L=!1,Z=null,fe=null,le=null,J=!1}}}function s(){let L=!1,J=null,Z=null,fe=null,le=null,he=null,Ne=null,$e=null,ae=null;return{setTest:function(Ue){L||(Ue?_e(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(Ue){J!==Ue&&!L&&(n.stencilMask(Ue),J=Ue)},setFunc:function(Ue,Ze,ye){(Z!==Ue||fe!==Ze||le!==ye)&&(n.stencilFunc(Ue,Ze,ye),Z=Ue,fe=Ze,le=ye)},setOp:function(Ue,Ze,ye){(he!==Ue||Ne!==Ze||$e!==ye)&&(n.stencilOp(Ue,Ze,ye),he=Ue,Ne=Ze,$e=ye)},setLocked:function(Ue){L=Ue},setClear:function(Ue){ae!==Ue&&(n.clearStencil(Ue),ae=Ue)},reset:function(){L=!1,J=null,Z=null,fe=null,le=null,he=null,Ne=null,$e=null,ae=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,g=null,x=null,v=null,b=null,M=null,w=null,y=null,S=new Me(0,0,0),P=0,R=!1,N=null,k=null,G=null,I=null,W=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=ne>=1):X.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=ne>=2);let te=null,ie={},we=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),K=new ut().fromArray(we),xe=new ut().fromArray(He);function Te(L,J,Z,fe){let le=new Uint8Array(4),he=n.createTexture();n.bindTexture(L,he),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ne=0;Ne<Z;Ne++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(J+Ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return he}let ke={};ke[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(n.DEPTH_TEST),a.setFunc(Br),Cn(!1),It(iu),_e(n.CULL_FACE),rn(ir);function _e(L){h[L]!==!0&&(n.enable(L),h[L]=!0)}function Ge(L){h[L]!==!1&&(n.disable(L),h[L]=!1)}function Mt(L,J){return u[L]!==J?(n.bindFramebuffer(L,J),u[L]=J,L===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=J),L===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=J),!0):!1}function Fe(L,J){let Z=p,fe=!1;if(L){Z=d.get(J),Z===void 0&&(Z=[],d.set(J,Z));let le=L.textures;if(Z.length!==le.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ne=le.length;he<Ne;he++)Z[he]=n.COLOR_ATTACHMENT0+he;Z.length=le.length,fe=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,fe=!0);fe&&n.drawBuffers(Z)}function rt(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let dt={[sr]:n.FUNC_ADD,[fp]:n.FUNC_SUBTRACT,[dp]:n.FUNC_REVERSE_SUBTRACT};dt[pp]=n.MIN,dt[mp]=n.MAX;let et={[gp]:n.ZERO,[xp]:n.ONE,[_p]:n.SRC_COLOR,[ou]:n.SRC_ALPHA,[Ep]:n.SRC_ALPHA_SATURATE,[Mp]:n.DST_COLOR,[bp]:n.DST_ALPHA,[yp]:n.ONE_MINUS_SRC_COLOR,[lu]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[vp]:n.ONE_MINUS_DST_ALPHA,[wp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[Ap]:n.CONSTANT_ALPHA,[Rp]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(L,J,Z,fe,le,he,Ne,$e,ae,Ue){if(L===ir){m===!0&&(Ge(n.BLEND),m=!1);return}if(m===!1&&(_e(n.BLEND),m=!0),L!==up){if(L!==g||Ue!==R){if((x!==sr||M!==sr)&&(n.blendEquation(n.FUNC_ADD),x=sr,M=sr),Ue)switch(L){case ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFunc(n.ONE,n.ONE);break;case ru:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ve("WebGLState: Invalid blending: ",L);break}else switch(L){case ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case su:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ru:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",L);break}v=null,b=null,w=null,y=null,S.set(0,0,0),P=0,g=L,R=Ue}return}le=le||J,he=he||Z,Ne=Ne||fe,(J!==x||le!==M)&&(n.blendEquationSeparate(dt[J],dt[le]),x=J,M=le),(Z!==v||fe!==b||he!==w||Ne!==y)&&(n.blendFuncSeparate(et[Z],et[fe],et[he],et[Ne]),v=Z,b=fe,w=he,y=Ne),($e.equals(S)===!1||ae!==P)&&(n.blendColor($e.r,$e.g,$e.b,ae),S.copy($e),P=ae),g=L,R=!1}function Yt(L,J){L.side===zt?Ge(n.CULL_FACE):_e(n.CULL_FACE);let Z=L.side===En;J&&(Z=!Z),Cn(Z),L.blending===ra&&L.transparent===!1?rn(ir):rn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),en(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(L){N!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),N=L)}function It(L){L!==lp?(_e(n.CULL_FACE),L!==k&&(L===iu?n.cullFace(n.BACK):L===cp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),k=L}function gi(L){L!==G&&(H&&n.lineWidth(L),G=L)}function en(L,J,Z){L?(_e(n.POLYGON_OFFSET_FILL),(I!==J||W!==Z)&&(I=J,W=Z,a.getReversed()&&(J=-J,Z=-Z),n.polygonOffset(J,Z))):Ge(n.POLYGON_OFFSET_FILL)}function Xn(L){L?_e(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function qn(L){L===void 0&&(L=n.TEXTURE0+q-1),te!==L&&(n.activeTexture(L),te=L)}function Yn(L,J,Z){Z===void 0&&(te===null?Z=n.TEXTURE0+q-1:Z=te);let fe=ie[Z];fe===void 0&&(fe={type:void 0,texture:void 0},ie[Z]=fe),(fe.type!==L||fe.texture!==J)&&(te!==Z&&(n.activeTexture(Z),te=Z),n.bindTexture(L,J||ke[L]),fe.type=L,fe.texture=J)}function U(){let L=ie[te];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Zn(){try{n.compressedTexImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Et(){try{n.texSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ge(){try{n.texSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Zt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function Xe(){try{n.texStorage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function E(){try{n.texImage2D(...arguments)}catch(L){Ve("WebGLState:",L)}}function z(){try{n.texImage3D(...arguments)}catch(L){Ve("WebGLState:",L)}}function re(L){return f[L]!==void 0?f[L]:n.getParameter(L)}function ee(L,J){f[L]!==J&&(n.pixelStorei(L,J),f[L]=J)}function ce(L){K.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function pe(L){xe.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),xe.copy(L))}function $(L,J){let Z=c.get(J);Z===void 0&&(Z=new WeakMap,c.set(J,Z));let fe=Z.get(L);fe===void 0&&(fe=n.getUniformBlockIndex(J,L.name),n.uniformBlockBinding(J,fe,fe),Z.set(L,fe))}function j(L,J,Z){let le=c.get(J).get(L);l[le]!==Z&&(n.bindBufferBase(n.UNIFORM_BUFFER,le,Z),l[le]=Z)}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},te=null,ie={},u={},l={},d=new WeakMap,p=[],_=null,m=!1,g=null,x=null,v=null,b=null,M=null,w=null,y=null,S=new Me(0,0,0),P=0,R=!1,N=null,k=null,G=null,I=null,W=null,K.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Ge,bindFramebuffer:Mt,drawBuffers:Fe,useProgram:rt,setBlending:rn,setMaterial:Yt,setFlipSided:Cn,setCullFace:It,setLineWidth:gi,setPolygonOffset:en,setScissorTest:Xn,activeTexture:qn,bindTexture:Yn,unbindTexture:U,compressedTexImage2D:Zn,compressedTexImage3D:St,texImage2D:E,texImage3D:z,pixelStorei:ee,getParameter:re,updateUBOMapping:$,uniformBlockBinding:j,texStorage2D:Xe,texStorage3D:A,texSubImage2D:Et,texSubImage3D:ge,compressedTexSubImage2D:Zt,compressedTexSubImage3D:ze,scissor:ce,viewport:pe,reset:ue}}function pv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,E){return m?new OffscreenCanvas(A,E):Vr("canvas")}function x(A,E,z){let re=1,ee=Xe(A);if((ee.width>z||ee.height>z)&&(re=z/Math.max(ee.width,ee.height)),re<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ce=Math.floor(re*ee.width),pe=Math.floor(re*ee.height);u===void 0&&(u=g(ce,pe));let $=E?g(ce,pe):u;return $.width=ce,$.height=pe,$.getContext("2d").drawImage(A,0,0,ce,pe),Le("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ce+"x"+pe+")."),$}else return"data"in A&&Le("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function v(A){return A.generateMipmaps}function b(A){n.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,E,z,re,ee,ce=!1){if(A!==null){if(n[A]!==void 0)return n[A];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8),z===n.UNSIGNED_SHORT&&pe&&($=pe.R16_EXT),z===n.SHORT&&pe&&($=pe.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),E===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8),z===n.UNSIGNED_SHORT&&pe&&($=pe.RG16_EXT),z===n.SHORT&&pe&&($=pe.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&pe&&($=pe.RGB16_EXT),z===n.SHORT&&pe&&($=pe.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){let j=ce?Va:je.getTransfer(ee);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=j===ct?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&pe&&($=pe.RGBA16_EXT),z===n.SHORT&&pe&&($=pe.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(A,E){let z;return A?E===null||E===ui||E===or?z=n.DEPTH24_STENCIL8:E===Gn?z=n.DEPTH32F_STENCIL8:E===la&&(z=n.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ui||E===or?z=n.DEPTH_COMPONENT24:E===Gn?z=n.DEPTH_COMPONENT32F:E===la&&(z=n.DEPTH_COMPONENT16),z}function S(A,E){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ut&&A.minFilter!==kt?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function P(A){let E=new WeakRef(A);i.get(A).__ref=E,p.add(E),_.register(A,E,E)}function R(A){let E=i.get(A).__ref;E!==void 0&&(p.delete(E),_.unregister(E))}function N(A){G(A.target)}function k(A){I(A.target)}function G(A){A.removeEventListener("dispose",N),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function I(A){A.removeEventListener("dispose",k),R(A),ne(A)}function W(){for(let A of p){let E=A.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):G(E))}p.clear(),f.clear()}function q(A){let E=i.get(A);if(E.__webglInit===void 0)return;let z=A.source,re=d.get(z);if(re){let ee=re[E.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&H(A),Object.keys(re).length===0&&d.delete(z)}i.remove(A)}function H(A){let E=i.get(A);n.deleteTexture(E.__webglTexture);let z=A.source,re=d.get(z);delete re[E.__cacheKey],a.memory.textures--}function ne(A){let E=i.get(A);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&G(z),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ce=0;ce<E.__webglFramebuffer[ee].length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[ee][ce]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let re=A.textures;for(let ee=0,ce=re.length;ee<ce;ee++){let pe=i.get(re[ee]);pe.__webglTexture&&(n.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(re[ee])}i.remove(A)}let X=0;function te(){X=0}function ie(){return X}function we(A){X=A}function He(){let A=X;return A>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function K(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.mipmapsAutoUpdate),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function xe(A,E){let z=i.get(A);if(A.isVideoTexture&&Zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let re=A.image;if(re===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{Yt(z,A,E);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function Te(A,E){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Yt(z,A,E);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function ke(A,E){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Yt(z,A,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function _e(A,E){let z=i.get(A);if(A.version>0&&z.__version!==A.version){Cn(z,A,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Ge={[yi]:n.REPEAT,[Kn]:n.CLAMP_TO_EDGE,[Hr]:n.MIRRORED_REPEAT},Mt={[Ut]:n.NEAREST,[Jl]:n.NEAREST_MIPMAP_NEAREST,[ar]:n.NEAREST_MIPMAP_LINEAR,[kt]:n.LINEAR,[oa]:n.LINEAR_MIPMAP_NEAREST,[Nn]:n.LINEAR_MIPMAP_LINEAR},Fe={[kp]:n.NEVER,[Au]:n.ALWAYS,[Fp]:n.LESS,[wu]:n.LEQUAL,[zp]:n.EQUAL,[Tu]:n.GEQUAL,[Bp]:n.GREATER,[Hp]:n.NOTEQUAL};function rt(A,E){if(E.type===Gn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===kt||E.magFilter===oa||E.magFilter===ar||E.magFilter===Nn||E.minFilter===kt||E.minFilter===oa||E.minFilter===ar||E.minFilter===Nn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,Ge[E.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Ge[E.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Ge[E.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Mt[E.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Mt[E.minFilter]),E.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Fe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==ar&&E.minFilter!==Nn||E.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function dt(A,E){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",N),P(E));let re=E.source,ee=d.get(re);ee===void 0&&(ee={},d.set(re,ee));let ce=K(E);if(ce!==A.__cacheKey){ee[ce]===void 0&&(ee[ce]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ee[ce].usedTimes++;let pe=ee[A.__cacheKey];pe!==void 0&&(ee[A.__cacheKey].usedTimes--,pe.usedTimes===0&&H(E)),A.__cacheKey=ce,A.__webglTexture=ee[ce].texture}return z}function et(A,E,z){return Math.floor(Math.floor(A/z)/E)}function rn(A,E,z,re){let ce=A.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,re,E.data);else{ce.sort((L,J)=>L.start-J.start);let pe=0;for(let L=1;L<ce.length;L++){let J=ce[pe],Z=ce[L],fe=J.start+J.count,le=et(Z.start,E.width,4),he=et(J.start,E.width,4);Z.start<=fe+1&&le===he&&et(Z.start+Z.count-1,E.width,4)===le?J.count=Math.max(J.count,Z.start+Z.count-J.start):(++pe,ce[pe]=Z)}ce.length=pe+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let L=0,J=ce.length;L<J;L++){let Z=ce[L],fe=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),he=fe%E.width,Ne=Math.floor(fe/E.width),$e=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,he),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,he,Ne,$e,ae,z,re,E.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Yt(A,E,z){let re=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(re=n.TEXTURE_3D);let ee=dt(A,E),ce=E.source;t.bindTexture(re,A.__webglTexture,n.TEXTURE0+z);let pe=i.get(ce);if(ce.version!==pe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ae=je.getPrimaries(je.workingColorSpace),Ue=E.colorSpace===ts?null:je.getPrimaries(E.colorSpace),Ze=E.colorSpace===ts||ae===Ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let j=x(E.image,!1,s.maxTextureSize);j=ze(E,j);let ue=r.convert(E.format,E.colorSpace),L=r.convert(E.type),J=w(E.internalFormat,ue,L,E.normalized,E.colorSpace,E.isVideoTexture);rt(re,E);let Z,fe=E.mipmaps,le=E.isVideoTexture!==!0,he=pe.__version===void 0||ee===!0,Ne=ce.dataReady,$e=S(E,j);if(E.isDepthTexture)J=y(E.format===es,E.type),he&&(le?t.texStorage2D(n.TEXTURE_2D,1,J,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,ue,L,null));else if(E.isDataTexture)if(fe.length>0){le&&he&&t.texStorage2D(n.TEXTURE_2D,$e,J,fe[0].width,fe[0].height);for(let ae=0,Ue=fe.length;ae<Ue;ae++)Z=fe[ae],le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,L,Z.data):t.texImage2D(n.TEXTURE_2D,ae,J,Z.width,Z.height,0,ue,L,Z.data);E.generateMipmaps=!1}else le?(he&&t.texStorage2D(n.TEXTURE_2D,$e,J,j.width,j.height),Ne&&rn(E,j,ue,L)):t.texImage2D(n.TEXTURE_2D,0,J,j.width,j.height,0,ue,L,j.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){le&&he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,J,fe[0].width,fe[0].height,j.depth);for(let ae=0,Ue=fe.length;ae<Ue;ae++)if(Z=fe[ae],E.format!==ti)if(ue!==null)if(le){if(Ne)if(E.layerUpdates.size>0){let Ze=ku(Z.width,Z.height,E.format,E.type);for(let ye of E.layerUpdates){let ht=Z.data.subarray(ye*Ze/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ze/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ye,Z.width,Z.height,1,ue,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,j.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,J,Z.width,Z.height,j.depth,0,Z.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,j.depth,ue,L,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,J,Z.width,Z.height,j.depth,0,ue,L,Z.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{le&&he&&t.texStorage2D(n.TEXTURE_2D,$e,J,fe[0].width,fe[0].height);for(let ae=0,Ue=fe.length;ae<Ue;ae++)Z=fe[ae],E.format!==ti?ue!==null?le?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,J,Z.width,Z.height,0,Z.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,L,Z.data):t.texImage2D(n.TEXTURE_2D,ae,J,Z.width,Z.height,0,ue,L,Z.data)}else if(E.isDataArrayTexture)if(le){if(he&&t.texStorage3D(n.TEXTURE_2D_ARRAY,$e,J,j.width,j.height,j.depth),Ne)if(E.layerUpdates.size>0){let ae=ku(j.width,j.height,E.format,E.type);for(let Ue of E.layerUpdates){let Ze=j.data.subarray(Ue*ae/j.data.BYTES_PER_ELEMENT,(Ue+1)*ae/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ue,j.width,j.height,1,ue,L,Ze)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,L,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,J,j.width,j.height,j.depth,0,ue,L,j.data);else if(E.isData3DTexture)le?(he&&t.texStorage3D(n.TEXTURE_3D,$e,J,j.width,j.height,j.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,L,j.data)):t.texImage3D(n.TEXTURE_3D,0,J,j.width,j.height,j.depth,0,ue,L,j.data);else if(E.isFramebufferTexture){if(he)if(le)t.texStorage2D(n.TEXTURE_2D,$e,J,j.width,j.height);else{let ae=j.width,Ue=j.height;for(let Ze=0;Ze<$e;Ze++)t.texImage2D(n.TEXTURE_2D,Ze,J,ae,Ue,0,ue,L,null),ae>>=1,Ue>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),j.parentNode!==ae){ae.appendChild(j),f.add(E),ae.onpaint=Ue=>{let Ze=Ue.changedElements;for(let ye of f)Ze.includes(ye.image)&&(ye.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,j);else{let Ze=n.RGBA,ye=n.RGBA,ht=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ze,ye,ht,j)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&he){let ae=Xe(fe[0]);t.texStorage2D(n.TEXTURE_2D,$e,J,ae.width,ae.height)}for(let ae=0,Ue=fe.length;ae<Ue;ae++)Z=fe[ae],le?Ne&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,L,Z):t.texImage2D(n.TEXTURE_2D,ae,J,ue,L,Z);E.generateMipmaps=!1}else if(le){if(he){let ae=Xe(j);t.texStorage2D(n.TEXTURE_2D,$e,J,ae.width,ae.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,L,j)}else t.texImage2D(n.TEXTURE_2D,0,J,ue,L,j);v(E)&&E.mipmapsAutoUpdate===!0&&b(re),pe.__version=ce.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Cn(A,E,z){if(E.image.length!==6)return;let re=dt(A,E),ee=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);let ce=i.get(ee);if(ee.version!==ce.__version||re===!0){t.activeTexture(n.TEXTURE0+z);let pe=je.getPrimaries(je.workingColorSpace),$=E.colorSpace===ts?null:je.getPrimaries(E.colorSpace),j=E.colorSpace===ts||pe===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,J=[];for(let ye=0;ye<6;ye++)!ue&&!L?J[ye]=x(E.image[ye],!0,s.maxCubemapSize):J[ye]=L?E.image[ye].image:E.image[ye],J[ye]=ze(E,J[ye]);let Z=J[0],fe=r.convert(E.format,E.colorSpace),le=r.convert(E.type),he=w(E.internalFormat,fe,le,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,$e=ce.__version===void 0||re===!0,ae=ee.dataReady,Ue=S(E,Z);rt(n.TEXTURE_CUBE_MAP,E);let Ze;if(E.isDepthTexture){if(he=y(E.format===es,E.type),$e)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,he,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,Z.width,Z.height,0,fe,le,null)}else if(ue){Ne&&$e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,he,Z.width,Z.height);for(let ye=0;ye<6;ye++){Ze=J[ye].mipmaps;for(let ht=0;ht<Ze.length;ht++){let tn=Ze[ht];E.format!==ti?fe!==null?Ne?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,0,0,tn.width,tn.height,fe,tn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,he,tn.width,tn.height,0,tn.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,0,0,tn.width,tn.height,fe,le,tn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht,he,tn.width,tn.height,0,fe,le,tn.data)}}}else{if(Ze=E.mipmaps,Ne&&$e){Ze.length>0&&Ue++;let ye=Xe(J[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,he,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(L){Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,J[ye].width,J[ye].height,fe,le,J[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,J[ye].width,J[ye].height,0,fe,le,J[ye].data);for(let ht=0;ht<Ze.length;ht++){let cs=Ze[ht].image[ye].image;Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,0,0,cs.width,cs.height,fe,le,cs.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,he,cs.width,cs.height,0,fe,le,cs.data)}}else{Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,fe,le,J[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,he,fe,le,J[ye]);for(let ht=0;ht<Ze.length;ht++){let tn=Ze[ht];Ne?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,0,0,fe,le,tn.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,ht+1,he,fe,le,tn.image[ye])}}}v(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=ee.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function It(A,E,z,re,ee,ce){let pe=r.convert(z.format,z.colorSpace),$=r.convert(z.type),j=w(z.internalFormat,pe,$,z.normalized,z.colorSpace),ue=i.get(E),L=i.get(z);if(L.__renderTarget=E,!ue.__hasExternalTextures){let J=Math.max(1,E.width>>ce),Z=Math.max(1,E.height>>ce);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,ce,j,J,Z,E.depth,0,pe,$,null):t.texImage2D(ee,ce,j,J,Z,0,pe,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ee,L.__webglTexture,0,Et(E)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ee,L.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function gi(A,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),E.depthBuffer){let re=E.depthTexture,ee=re&&re.isDepthTexture?re.type:null,ce=y(E.stencilBuffer,ee),pe=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),ce,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,A)}else{let re=E.textures;for(let ee=0;ee<re.length;ee++){let ce=re[ee],pe=r.convert(ce.format,ce.colorSpace),$=r.convert(ce.type),j=w(ce.internalFormat,pe,$,ce.normalized,ce.colorSpace);ge(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(E),j,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(E),j,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,j,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(A,E,z){let re=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(E.depthTexture);ee.__renderTarget=E;let ce=re?E.depthTexture.image[0]:E.depthTexture.image;(!ee.__webglTexture||ce.width!==E.width||ce.height!==E.height)&&(ce.width=E.width,ce.height=E.height,E.depthTexture.needsUpdate=!0),re?_e(E.depthTexture,0):xe(E.depthTexture,0);let pe=ee.__webglTexture,$=Et(E),j=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,ue=E.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vi)ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,pe,0);else if(E.depthTexture.format===es)ge(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,pe,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xn(A){let E=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let re=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),re){let ee=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,re.removeEventListener("dispose",ee)};re.addEventListener("dispose",ee),E.__depthDisposeCallback=ee}E.__boundDepthTexture=re}if(A.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let re=0;re<6;re++)en(E.__webglFramebuffer[re],A,re);else A.texture.mipmaps.length>0?en(E.__webglFramebuffer[0],A,0):en(E.__webglFramebuffer,A,0);else if(z){E.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[re]),E.__webglDepthbuffer[re]===void 0)E.__webglDepthbuffer[re]=n.createRenderbuffer(),gi(E.__webglDepthbuffer[re],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),gi(E.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(A,E,z){let re=i.get(A);E!==void 0&&It(re.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Xn(A)}function Yn(A){let E=A.texture,z=i.get(A),re=i.get(E);A.addEventListener("dispose",k),P(A);let ee=A.textures,ce=A.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=E.version,a.memory.textures++),ce){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let j=0;j<E.mipmaps.length;j++)z.__webglFramebuffer[$][j]=n.createFramebuffer()}else z.__webglFramebuffer[$]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)z.__webglFramebuffer[$]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(pe)for(let $=0,j=ee.length;$<j;$++){let ue=i.get(ee[$]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ge(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<ee.length;$++){let j=ee[$];z.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let ue=r.convert(j.format,j.colorSpace),L=r.convert(j.type),J=w(j.internalFormat,ue,L,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),Z=Et(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,J,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,z.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),gi(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),rt(n.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)It(z.__webglFramebuffer[$][j],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else It(z.__webglFramebuffer[$],A,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);v(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let $=0,j=ee.length;$<j;$++){let ue=ee[$],L=i.get(ue),J=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,L.__webglTexture),rt(J,ue),It(z.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+$,J,0),v(ue)&&b(J)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,re.__webglTexture),rt($,E),E.mipmaps.length>0)for(let j=0;j<E.mipmaps.length;j++)It(z.__webglFramebuffer[j],A,E,n.COLOR_ATTACHMENT0,$,j);else It(z.__webglFramebuffer,A,E,n.COLOR_ATTACHMENT0,$,0);v(E)?b($):E.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Xn(A)}function U(A){let E=A.textures;for(let z=0,re=E.length;z<re;z++){let ee=E[z];if(v(ee)&&ee.mipmapsAutoUpdate===!0){let ce=M(A),pe=i.get(ee).__webglTexture;t.bindTexture(ce,pe),b(ce),t.unbindTexture()}}}let Zn=[];function St(A){if(A.samples>0){if(ge(A)===!1){let E=A.textures,z=A.width,re=A.height,ee=n.COLOR_BUFFER_BIT,ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(A),$=E.length>1;if($)for(let ue=0;ue<E.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ue=0;ue<E.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(E[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,z,re,0,0,z,re,ee,n.NEAREST),l===!0&&(Zn.length=0,Zn.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Zn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Zn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ue=0;ue<E.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ue]);let L=i.get(E[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,L,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let E=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Et(A){return Math.min(s.maxSamples,A.samples)}function ge(A){let E=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Zt(A){let E=a.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function ze(A,E){let z=A.colorSpace,re=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==vn&&z!==ts&&(je.getTransfer(z)===ct?(re!==ti||ee!==Dn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",z)),E}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=te,this.getTextureUnits=ie,this.setTextureUnits=we,this.setTexture2D=xe,this.setTexture2DArray=Te,this.setTexture3D=ke,this.setTextureCube=_e,this.rebindTextures=qn,this.setupRenderTarget=Yn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Xn,this.setupFrameBufferTexture=It,this.useMultisampledRTT=ge,this.dispose=W}function mv(n,e){function t(i,s=ts){let r,a=je.getTransfer(s);if(i===Dn)return n.UNSIGNED_BYTE;if(i===ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===gu)return n.BYTE;if(i===xu)return n.SHORT;if(i===la)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Gn)return n.FLOAT;if(i===fi)return n.HALF_FLOAT;if(i===bu)return n.ALPHA;if(i===vu)return n.RGB;if(i===ti)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===nc)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===sc)return n.RG_INTEGER;if(i===rc)return n.RGBA_INTEGER;if(i===xo||i===_o||i===yo||i===bo)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===oc||i===lc||i===cc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hc||i===uc||i===fc||i===dc||i===pc||i===vo||i===mc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hc||i===uc)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dc)return r.COMPRESSED_R11_EAC;if(i===pc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===vo)return r.COMPRESSED_RG11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gc||i===xc||i===_c||i===yc||i===bc||i===vc||i===Mc||i===Sc||i===Ec||i===wc||i===Tc||i===Ac||i===Rc||i===Cc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_c)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ec)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Tc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ic||i===Pc||i===Lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ic)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Dc||i===Mo||i===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xv=`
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

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new no(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new bi({vertexShader:gv,fragmentShader:xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Qs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new ju,g={},x=t.getContextAttributes(),v=null,b=null,M=[],w=[],y=new De,S=null,P=null,R=new $t;R.viewport=new ut;let N=new $t;N.viewport=new ut;let k=[R,N],G=new Xl,I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xe=M[K];return xe===void 0&&(xe=new qr,M[K]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(K){let xe=M[K];return xe===void 0&&(xe=new qr,M[K]=xe),xe.getGripSpace()},this.getHand=function(K){let xe=M[K];return xe===void 0&&(xe=new qr,M[K]=xe),xe.getHandSpace()};function q(K){let xe=w.indexOf(K.inputSource);if(xe===-1)return;let Te=M[xe];Te!==void 0&&(Te.update(K.inputSource,K.frame,c||a),Te.dispatchEvent({type:K.type,data:K.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",ne);for(let K=0;K<M.length;K++){let xe=w[K];xe!==null&&(w[K]=null,M[K].disconnect(xe))}I=null,W=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(v),d=null,u=null,f=null,s=null,b=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,ke=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=x.stencil?es:Vi,ke=x.stencil?or:ui);let Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ge),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new Hn(u.textureWidth,u.textureHeight,{format:ti,type:Dn,depthTexture:new Yi(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Te={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Te),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Hn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(K){for(let xe=0;xe<K.removed.length;xe++){let Te=K.removed[xe],ke=w.indexOf(Te);ke>=0&&(w[ke]=null,M[ke].disconnect(Te))}for(let xe=0;xe<K.added.length;xe++){let Te=K.added[xe],ke=w.indexOf(Te);if(ke===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=w.length){w.push(Te),ke=Ge;break}else if(w[Ge]===null){w[Ge]=Te,ke=Ge;break}if(ke===-1)break}let _e=M[ke];_e&&_e.connect(Te)}}function X(K,xe){xe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let xe=K.near,Te=K.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),G.near=N.near=R.near=xe,G.far=N.far=R.far=Te,(I!==G.near||W!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),I=G.near,W=G.far),G.layers.mask=K.layers.mask|6,R.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let ke=K.parent,_e=G.cameras;X(G,ke);for(let Ge=0;Ge<_e.length;Ge++)X(_e[Ge],ke);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),te(K,G,ke)};function te(K,xe,Te){Te===null?K.matrix.copy(xe.matrixWorld):(K.matrix.copy(Te.matrixWorld),K.matrix.invert(),K.matrix.multiply(xe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xe.projectionMatrix),K.projectionMatrixInverse.copy(xe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=$s*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(K){return g[K]};let ie=null;function we(K,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Te=h.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let ke=!1;Te.length!==G.cameras.length&&(G.cameras.length=0,ke=!0);for(let Fe=0;Fe<Te.length;Fe++){let rt=Te[Fe],dt=null;if(d!==null)dt=d.getViewport(rt);else{let rn=f.getViewSubImage(u,rt);dt=rn.viewport,Fe===0&&(e.setRenderTargetTextures(b,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(b))}let et=k[Fe];et===void 0&&(et=new $t,et.layers.enable(Fe),et.viewport=new ut,k[Fe]=et),et.matrix.fromArray(rt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(rt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(dt.x,dt.y,dt.width,dt.height),Fe===0&&(G.matrix.copy(et.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ke===!0&&G.cameras.push(et)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Fe=f.getDepthInformation(Te[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Fe=0;Fe<Te.length;Fe++){let rt=Te[Fe].camera;if(rt){let dt=g[rt];dt||(dt=new no,g[rt]=dt);let et=f.getCameraImage(rt);dt.sourceTexture=et}}}}for(let Te=0;Te<M.length;Te++){let ke=w[Te],_e=M[Te];ke!==null&&_e!==void 0&&_e.update(ke,xe,c||a)}ie&&ie(K,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let He=new x0;He.setAnimationLoop(we),this.setAnimationLoop=function(K){ie=K},this.dispose=function(){}}},_v=new Ie,A0=new We;A0.set(-1,0,0,0,1,0,0,0,1);function yv(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Du(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,v,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===En&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===En&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),v=x.envMap,b=x.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(A0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function bv(n,e,t,i){let s={},r={};function a(x,v){let b=v.program;i.uniformBlockBinding(x,b,s[x.id])}function o(x,v){let b=s[x.id];b===void 0&&(p(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let M=v.program;i.updateUBOMapping(x,M);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let v=n.createBuffer(),b=x.__size,M=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],b=x.uniforms,M=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,y=b.length;w<y;w++){let S=b[w];if(Array.isArray(S))for(let P=0,R=S.length;P<R;P++)h(S[P],w,P,M);else h(S,w,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,v,b,M){if(u(x,v,b,M)===!0){let w=x.__offset,y=x.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let R=y[P],N=_(R,!0);f(R,x.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,x.__data)}}function f(x,v,b){typeof x=="number"||typeof x=="boolean"?v[b]=x:x.isMatrix3?(v[b]=x.elements[0],v[b+1]=x.elements[1],v[b+2]=x.elements[2],v[b+3]=0,v[b+4]=x.elements[3],v[b+5]=x.elements[4],v[b+6]=x.elements[5],v[b+7]=0,v[b+8]=x.elements[6],v[b+9]=x.elements[7],v[b+10]=x.elements[8],v[b+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-b),b):x.toArray(v,b)}function u(x,v,b,M){let w=x.value,y=v+"_"+b;if(Array.isArray(w)){M[y]===void 0&&(M[y]=[]);let S=M[y],P=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(P=!0);return P}return d(w,M,y)}function d(x,v,b){if(v[b]===void 0)return typeof x=="number"||typeof x=="boolean"?v[b]=x:ArrayBuffer.isView(x)?v[b]=x.slice():v[b]=x.clone(),!0;{let M=v[b];if(typeof x=="number"||typeof x=="boolean"){if(M!==x)return v[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(M.equals(x)===!1)return M.copy(x),!0}}return!1}function p(x){let v=x.uniforms,b=0,M=16;for(let y=0,S=v.length;y<S;y++){let P=Array.isArray(v[y])?v[y]:[v[y]];for(let R=0,N=P.length;R<N;R++){let k=P[R],G=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(v[y])||Array.isArray(k.value),W=b;for(let H=0,ne=G.length;H<ne;H++){let X=G[H],te=_(X,I),ie=b%M,we=ie%te.boundary,He=ie+we;b+=we,He!==0&&M-He<te.storage&&(b+=M-He),H===0&&(W=b),b+=te.storage}let q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new q((b-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let w=b%M;return w>0&&(b+=M-w),x.__size=b,x.__cache={},this}function _(x,v){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let v=x.target;v.removeEventListener("dispose",m),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Mv(){return Ai===null&&(Ai=new Kr(vv,16,16,Es,fi),Ai.name="DFG_LUT",Ai.minFilter=kt,Ai.magFilter=kt,Ai.wrapS=Kn,Ai.wrapT=Kn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Hc=class{constructor(e={}){let{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Dn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=d,m=new Set([rc,sc,ic]),g=new Set([Dn,ui,la,or,ec,tc]),x=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},M=null,w=null,y=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,G=null,I=null,W=null;this._outputColorSpace=mt;let q=0,H=0,ne=null,X=-1,te=null,ie=new ut,we=new ut,He=null,K=new Me(0),xe=0,Te=t.width,ke=t.height,_e=1,Ge=null,Mt=null,Fe=new ut(0,0,Te,ke),rt=new ut(0,0,Te,ke),dt=!1,et=new ys,rn=new Nl,Yt=!1,Cn=!1,It=new Ie,gi=new C,en=new ut,Xn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Yn(){return ne===null?_e:1}let U=i;function Zn(T,O){return t.getContext(T,O)}let St,Et,ge,Zt,ze,Xe,A,E,z,re,ee,ce,pe,$,j,ue,L,J,Z,fe,le,he,Ne;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ze,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){let O="webgl2";if(U=Zn(O,T),U===null)throw Zn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(T){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ve("WebGLRenderer: "+T.message),T}function $e(){St=new Ny(U),St.init(),le=new mv(U,St),Et=new My(U,St,e,le),ge=new dv(U,St),Et.reversedDepthBuffer&&u&&ge.buffers.depth.setReversed(!0),G=U.createFramebuffer(),I=U.createFramebuffer(),W=U.createFramebuffer(),Zt=new Uy(U),ze=new Qb,Xe=new pv(U,St,ge,ze,Et,le,Zt),A=new Ly(R),E=new F1(U),he=new by(U,E),z=new Dy(U,E,Zt,he),re=new Fy(U,z,E,he,Zt),J=new ky(U,Et,Xe),j=new Sy(ze),ee=new Jb(R,A,St,Et,he,j),ce=new yv(R,ze),pe=new tv,$=new ov(St),L=new yy(R,A,ge,re,p,l),ue=new fv(R,re,Et),Ne=new bv(U,Zt,Et,ge),Z=new vy(U,St,Zt),fe=new Oy(U,St,Zt),Zt.programs=ee.programs,R.capabilities=Et,R.extensions=St,R.properties=ze,R.renderLists=pe,R.shadowMap=ue,R.state=ge,R.info=Zt}_!==Dn&&(P=new By(_,t.width,t.height,o,s,r));let ae=new Ju(R,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(T){T!==void 0&&(_e=T,this.setSize(Te,ke,!1))},this.getSize=function(T){return T.set(Te,ke)},this.setSize=function(T,O,V=!0){if(ae.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=T,ke=O,t.width=Math.floor(T*_e),t.height=Math.floor(O*_e),V===!0&&(t.style.width=T+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(Te*_e,ke*_e).floor()},this.setDrawingBufferSize=function(T,O,V){Te=T,ke=O,_e=V,t.width=Math.floor(T*V),t.height=Math.floor(O*V),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(_===Dn){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(Fe)},this.setViewport=function(T,O,V,F){T.isVector4?Fe.set(T.x,T.y,T.z,T.w):Fe.set(T,O,V,F),ge.viewport(ie.copy(Fe).multiplyScalar(Yn()).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,O,V,F){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,O,V,F),ge.scissor(we.copy(rt).multiplyScalar(Yn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){ge.setScissorTest(dt=T)},this.setOpaqueSort=function(T){Ge=T},this.setTransparentSort=function(T){Mt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,V=!0){let F=0;if(T){let B=!1;if(ne!==null){let me=ne.texture.format;B=m.has(me)}if(B){let me=ne.texture.type,Ae=g.has(me),de=L.getClearColor(),ve=L.getClearAlpha(),Pe=de.r,qe=de.g,tt=de.b;Ae?(x[0]=Pe,x[1]=qe,x[2]=tt,x[3]=ve,U.clearBufferuiv(U.COLOR,0,x)):(v[0]=Pe,v[1]=qe,v[2]=tt,v[3]=ve,U.clearBufferiv(U.COLOR,0,v))}else F|=U.COLOR_BUFFER_BIT}O&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),k=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ze,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),L.dispose(),pe.dispose(),$.dispose(),Xe.dispose(),ze.dispose(),A.dispose(),re.dispose(),z.dispose(),he.dispose(),Ne.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",fd),ae.removeEventListener("sessionend",dd),ks.stop()};function Ue(T){T.preventDefault(),Wa("WebGLRenderer: Context Lost."),N=!0}function Ze(){Wa("WebGLRenderer: Context Restored."),N=!1;let T=Zt.autoReset,O=ue.enabled,V=ue.autoUpdate,F=ue.needsUpdate,B=ue.type;$e(),Zt.autoReset=T,ue.enabled=O,ue.autoUpdate=V,ue.needsUpdate=F,ue.type=B}function ye(T){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ht(T){let O=T.target;O.removeEventListener("dispose",ht),tn(O)}function tn(T){cs(T),ze.remove(T)}function cs(T){let O=ze.get(T).programs;O!==void 0&&(O.forEach(function(V){ee.releaseProgram(V)}),T.isShaderMaterial&&ee.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,V,F,B,me){O===null&&(O=Xn);let Ae=B.isMesh&&B.matrixWorld.determinantAffine()<0,de=Ig(T,O,V,F,B);ge.setMaterial(F,Ae);let ve=V.index,Pe=1;if(F.wireframe===!0){if(ve=z.getWireframeAttribute(V),ve===void 0)return;Pe=2}let qe=V.drawRange,tt=V.attributes.position,Re=qe.start*Pe,nt=(qe.start+qe.count)*Pe;me!==null&&(Re=Math.max(Re,me.start*Pe),nt=Math.min(nt,(me.start+me.count)*Pe)),ve!==null?(Re=Math.max(Re,0),nt=Math.min(nt,ve.count)):tt!=null&&(Re=Math.max(Re,0),nt=Math.min(nt,tt.count));let Gt=nt-Re;if(Gt<0||Gt===1/0)return;he.setup(B,F,de,V,ve);let _t,pt=Z;if(ve!==null&&(_t=E.get(ve),pt=fe,pt.setIndex(_t)),B.isMesh)F.wireframe===!0?(ge.setLineWidth(F.wireframeLinewidth*Yn()),pt.setMode(U.LINES)):pt.setMode(U.TRIANGLES);else if(B.isLine){let hn=F.linewidth;hn===void 0&&(hn=1),ge.setLineWidth(hn*Yn()),B.isLineSegments?pt.setMode(U.LINES):B.isLineLoop?pt.setMode(U.LINE_LOOP):pt.setMode(U.LINE_STRIP)}else B.isPoints?pt.setMode(U.POINTS):B.isSprite&&pt.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(St.get("WEBGL_multi_draw"))pt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let hn=B._multiDrawStarts,Ce=B._multiDrawCounts,yn=B._multiDrawCount,at=ve?E.get(ve).bytesPerElement:1,Fs=ze.get(F).currentProgram.getUniforms();for(let un=0;un<yn;un++)Fs.setValue(U,"_gl_DrawID",un),pt.render(hn[un]/at,Ce[un])}else if(B.isInstancedMesh)pt.renderInstances(Re,Gt,B.count);else if(V.isInstancedBufferGeometry){let hn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ce=Math.min(V.instanceCount,hn);pt.renderInstances(Re,Gt,Ce)}else pt.render(Re,Gt)};function ud(T,O,V,F){k!==null&&T.isNodeMaterial&&k.setObject(F,T),Yt===!0&&j.setState(T,V,!1),T.transparent===!0&&T.side===zt&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,Ia(T,O,F),T.side=ei,T.needsUpdate=!0,Ia(T,O,F),T.side=zt):Ia(T,O,F)}this.compile=function(T,O,V=null){V===null&&(V=T),k!==null&&k.renderStart(T,O,V),w=$.get(V),w.init(O),S.push(w),V.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(w.pushLight(B),B.castShadow&&w.pushShadow(B))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),Cn=this.localClippingEnabled,Yt=j.init(this.clippingPlanes,Cn),Yt===!0&&j.setGlobalState(this.clippingPlanes,O),k!==null&&ue.render(w.state.shadowsArray,V,O);let F=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let me=B.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let de=me[Ae];ud(de,V,O,B),F.add(de)}else ud(me,V,O,B),F.add(me)}),w=S.pop(),k!==null&&k.renderEnd(),F},this.compileAsync=function(T,O,V=null){let F=this.compile(T,O,V);return new Promise(B=>{function me(){if(F.forEach(function(Ae){let ve=ze.get(Ae).currentProgram;(ve===void 0||ve.isReady())&&F.delete(Ae)}),F.size===0){B(T);return}setTimeout(me,10)}St.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Mh=null;function Rg(T){Mh&&Mh(T)}function fd(){ks.stop()}function dd(){ks.start()}let ks=new x0;ks.setAnimationLoop(Rg),typeof self<"u"&&ks.setContext(self),this.setAnimationLoop=function(T){Mh=T,ae.setAnimationLoop(T),T===null?ks.stop():ks.start()},ae.addEventListener("sessionstart",fd),ae.addEventListener("sessionend",dd),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(T,O);let V=ae.enabled===!0&&ae.isPresenting===!0,F=P!==null&&(ne===null||V)&&P.begin(R,ne);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(O),O=ae.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,O,ne),w=$.get(T,S.length),w.init(O),w.state.textureUnits=Xe.getTextureUnits(),S.push(w),It.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?rn.setFromArrayCamera(O):et.setFromProjectionMatrix(It,jn,O.reversedDepth),Cn=this.localClippingEnabled,Yt=j.init(this.clippingPlanes,Cn),M=pe.get(T,y.length),M.init(),y.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ae=R.xr.getDepthSensingMesh();Ae!==null&&Sh(Ae,O,-1/0,R.sortObjects)}Sh(T,O,0,R.sortObjects),M.finish(),k!==null&&k.updateLights(w.state.lightsArray),R.sortObjects===!0&&M.sort(Ge,Mt),qn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,qn&&L.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Yt===!0&&j.beginShadows();let B=w.state.shadowsArray;if(ue.render(B,T,O),Yt===!0&&j.endShadows(),(F&&P.hasRenderPass())===!1){let Ae=M.opaque,de=M.transmissive;if(w.setupLights(),O.isArrayCamera){let ve=O.cameras;if(de.length>0)for(let Pe=0,qe=ve.length;Pe<qe;Pe++){let tt=ve[Pe];md(Ae,de,T,tt)}qn&&L.render(T);for(let Pe=0,qe=ve.length;Pe<qe;Pe++){let tt=ve[Pe];pd(M,T,tt,tt.viewport)}}else de.length>0&&md(Ae,de,T,O),qn&&L.render(T),pd(M,T,O)}ne!==null&&H===0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne)),F&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,O),he.resetDefaultState(),X=-1,te=null,S.pop(),S.length>0?(w=S[S.length-1],Xe.setTextureUnits(w.state.textureUnits),Yt===!0&&j.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,y.pop(),y.length>0?M=y[y.length-1]:M=null,k!==null&&k.renderEnd()};function Sh(T,O,V,F){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Ae=O.isArrayCamera?rn:et;if(!T.frustumCulled||T.intersectsFrustum(Ae)){F&&en.setFromMatrixPosition(T.matrixWorld).applyMatrix4(It);let de=re.update(T),ve=T.material;ve.visible&&M.push(T,de,ve,V,en.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Ae=O.isArrayCamera?rn:et;if(!T.frustumCulled||T.intersectsFrustum(Ae)){let de=re.update(T),ve=T.material;if(F&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),en.copy(T.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),en.copy(de.boundingSphere.center)),en.applyMatrix4(T.matrixWorld).applyMatrix4(It)),Array.isArray(ve)){let Pe=de.groups;for(let qe=0,tt=Pe.length;qe<tt;qe++){let Re=Pe[qe],nt=ve[Re.materialIndex];nt&&nt.visible&&M.push(T,de,nt,V,en.z,Re,O)}}else ve.visible&&M.push(T,de,ve,V,en.z,null,O)}}}let me=T.children;for(let Ae=0,de=me.length;Ae<de;Ae++)Sh(me[Ae],O,V,F)}function pd(T,O,V,F){let{opaque:B,transmissive:me,transparent:Ae}=T;w.setupLightsView(V),Yt===!0&&j.setGlobalState(R.clippingPlanes,V),F&&ge.viewport(ie.copy(F)),B.length>0&&Zo(B,O,V),me.length>0&&Zo(me,O,V),Ae.length>0&&Zo(Ae,O,V),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function md(T,O,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[F.id]===void 0){let Re=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[F.id]=new Hn(1,1,{generateMipmaps:!0,type:Re?fi:Dn,minFilter:Nn,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let me=w.state.transmissionRenderTarget[F.id],Ae=F.viewport||ie;me.setSize(Ae.z*R.transmissionResolutionScale,Ae.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),ve=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(me),R.getClearColor(K),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),qn&&L.render(V);let qe=R.toneMapping;R.toneMapping=Ei;let tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),w.setupLightsView(F),Yt===!0&&j.setGlobalState(R.clippingPlanes,F),Zo(T,V,F),Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me),St.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let nt=0,Gt=O.length;nt<Gt;nt++){let _t=O[nt],{object:pt,geometry:hn,material:Ce,group:yn}=_t;if(Ce.side===zt&&pt.layers.test(F.layers)){let at=Ce.side;Ce.side=En,Ce.needsUpdate=!0,gd(pt,V,F,hn,Ce,yn),Ce.side=at,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me))}R.setRenderTarget(de,ve,Pe),R.setClearColor(K,xe),tt!==void 0&&(F.viewport=tt),R.toneMapping=qe}function Zo(T,O,V){let F=O.isScene===!0?O.overrideMaterial:null;for(let B=0,me=T.length;B<me;B++){let Ae=T[B],{object:de,geometry:ve,group:Pe}=Ae,qe=Ae.material;qe.allowOverride===!0&&F!==null&&(qe=F),de.layers.test(V.layers)&&gd(de,O,V,ve,qe,Pe)}}function gd(T,O,V,F,B,me){k!==null&&B.isNodeMaterial&&k.setObject(T,B),T.onBeforeRender(R,O,V,F,B,me),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(R,O,V,F,T,me),B.transparent===!0&&B.side===zt&&B.forceSinglePass===!1?(B.side=En,B.needsUpdate=!0,R.renderBufferDirect(V,O,F,B,T,me),B.side=ei,B.needsUpdate=!0,R.renderBufferDirect(V,O,F,B,T,me),B.side=zt):R.renderBufferDirect(V,O,F,B,T,me),T.onAfterRender(R,O,V,F,B,me)}function xd(T){let O=0;for(let V of T)V.texture!==null&&O++;return O}function Ia(T,O,V){O.isScene!==!0&&(O=Xn);let F=ze.get(T),B=w.state.lights,me=w.state.shadowsArray,Ae=B.state.version,de=ee.getParameters(T,B.state,me,O,V,w.state.lightProbeGridArray),ve=ee.getProgramCacheKey(de),Pe=F.programs;F.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,F.fog=O.fog;let qe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;F.envMap=A.get(T.envMap||F.environment,qe),F.envMapRotation=F.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Pe===void 0&&(T.addEventListener("dispose",ht),Pe=new Map,F.programs=Pe,F.programVariants=new Map);let tt=Pe.get(ve);if(tt!==void 0){if(F.currentProgram===tt&&F.lightsStateVersion===Ae)return yd(T,de),tt}else de.uniforms=ee.getUniforms(T),k!==null&&T.isNodeMaterial&&k.build(T,V,de),T.onBeforeCompile(de,R),tt=ee.acquireProgram(de,ve),Pe.set(ve,tt),F.uniforms=de.uniforms;let Re=F.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Re.clippingPlanes=j.uniform),yd(T,de),F.needsLights=Lg(T),F.lightsStateVersion=Ae,F.needsLights&&(Re.ambientLightColor.value=B.state.ambient,Re.lightProbe.value=B.state.probe,Re.sunLights.value=B.state.sun,Re.sunLightShadows.value=B.state.sunShadow,Re.directionalLights.value=B.state.directional,Re.directionalLightShadows.value=B.state.directionalShadow,Re.spotLights.value=B.state.spot,Re.spotLightShadows.value=B.state.spotShadow,Re.rectAreaLights.value=B.state.rectArea,Re.ltc_1.value=B.state.rectAreaLTC1,Re.ltc_2.value=B.state.rectAreaLTC2,Re.pointLights.value=B.state.point,Re.pointLightShadows.value=B.state.pointShadow,Re.hemisphereLights.value=B.state.hemi,Re.sunShadowMatrix.value=B.state.sunShadowMatrix,Re.sunShadowCascade.value=B.state.sunShadowCascade,Re.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Re.spotLightMatrix.value=B.state.spotLightMatrix,Re.spotLightMap.value=B.state.spotLightMap,Re.pointShadowMatrix.value=B.state.pointShadowMatrix),F.numLightProbeGrids=xd(w.state.lightProbeGridArray),F.currentProgram=tt,F.uniformsList=null,tt}function Cg(T,O,V,F,B){let me=ze.get(T),Ae=me.currentProgram.id+","+F+","+B,de=me.programVariants.get(Ae);return de===void 0?(de=Ia(T,O,V),me.programVariants.set(Ae,de)):(me.currentProgram=de,me.uniformsList=null,me.outputColorSpace=F,me.toneMapping=B),de}function _d(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=ha.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function yd(T,O){let V=ze.get(T);V.outputColorSpace=O.outputColorSpace,V.batching=O.batching,V.batchingColor=O.batchingColor,V.instancing=O.instancing,V.instancingColor=O.instancingColor,V.instancingMorph=O.instancingMorph,V.skinning=O.skinning,V.morphTargets=O.morphTargets,V.morphNormals=O.morphNormals,V.morphColors=O.morphColors,V.morphTargetsCount=O.morphTargetsCount,V.numClippingPlanes=O.numClippingPlanes,V.numIntersection=O.numClipIntersection,V.vertexAlphas=O.vertexAlphas,V.vertexTangents=O.vertexTangents,V.toneMapping=O.toneMapping}function Ig(T,O,V,F,B){O.isScene!==!0&&(O=Xn),Xe.resetTextureUnits();let me=O.fog,Ae=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?O.environment:null,de=ne===null?R.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:je.workingColorSpace,ve=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Pe=A.get(F.envMap||Ae,ve),qe=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,tt=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Re=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,Gt=!!V.morphAttributes.color,_t=Ei;F.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_t=R.toneMapping);let pt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,hn=pt!==void 0?pt.length:0,Ce=ze.get(F),yn=w.state.lights;if(Yt===!0&&(Cn===!0||T!==te)){let Pt=T===te&&F.id===X;j.setState(F,T,Pt)}let at=!1,Fs=!1;F.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==yn.state.version||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==Pe||F.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==j.numPlanes||Ce.numIntersection!==j.numIntersection)||Ce.vertexAlphas!==qe||Ce.vertexTangents!==tt||Ce.morphTargets!==Re||Ce.morphNormals!==nt||Ce.morphColors!==Gt||Ce.morphTargetsCount!==hn||Ce.numLightProbeGrids!==xd(w.state.lightProbeGridArray)?at=!0:(Ce.outputColorSpace!==de||Ce.toneMapping!==_t)&&(Fs=!0):(at=!0,Ce.__version=F.version);let un=Ce.currentProgram;(at===!0||Fs===!0)&&(un=Fs===!0?Cg(F,O,B,de,_t):Ia(F,O,B),k&&F.isNodeMaterial&&k.onUpdateProgram(F,un,Ce));let $o=!1,hs=!1,zs=!1,st=un.getUniforms(),an=Ce.uniforms;if(ge.useProgram(un.program)&&($o=!0,hs=!0,zs=!0),F.id!==X&&(X=F.id,hs=!0),$o||te!==T){ge.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),st.setValue(U,"projectionMatrix",T.projectionMatrix),st.setValue(U,"viewMatrix",T.matrixWorldInverse);let nn=st.map.cameraPosition;nn!==void 0&&nn.setValue(U,gi.setFromMatrixPosition(T.matrixWorld)),Et.logarithmicDepthBuffer&&st.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&st.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),te!==T&&(te=T,hs=!0,zs=!0)}if(Ce.needsLights&&(yn.state.sunShadowMap.length>0&&st.setValue(U,"sunShadowMap",yn.state.sunShadowMap,Xe),yn.state.directionalShadowMap.length>0&&st.setValue(U,"directionalShadowMap",yn.state.directionalShadowMap,Xe),yn.state.spotShadowMap.length>0&&st.setValue(U,"spotShadowMap",yn.state.spotShadowMap,Xe),yn.state.pointShadowMap.length>0&&st.setValue(U,"pointShadowMap",yn.state.pointShadowMap,Xe)),B.isSkinnedMesh){st.setOptional(U,B,"bindMatrix"),st.setOptional(U,B,"bindMatrixInverse");let Pt=B.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),st.setValue(U,"boneTexture",Pt.boneTexture,Xe))}B.isBatchedMesh&&(st.setOptional(U,B,"batchingTexture"),st.setValue(U,"batchingTexture",B._matricesTexture,Xe),st.setOptional(U,B,"batchingIdTexture"),st.setValue(U,"batchingIdTexture",B._indirectTexture,Xe),st.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&st.setValue(U,"batchingColorTexture",B._colorsTexture,Xe));let oi=V.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&J.update(B,V,un),(hs||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,st.setValue(U,"receiveShadow",B.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&O.environment!==null&&(an.envMapIntensity.value=O.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=Mv()),hs){if(st.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Pg(an,zs),me&&F.fog===!0&&ce.refreshFogUniforms(an,me),ce.refreshMaterialUniforms(an,F,_e,ke,w.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let Pt=b,nn=0;for(let Oi of w.state.lightProbeGridArray)Oi.texture!==null&&(Pt.textures[nn]=Oi.texture,Pt.min[nn]=Oi.boundingBox.min,Pt.max[nn]=Oi.boundingBox.max,Pt.resolution[nn]=Oi.resolution,nn++);for(let Oi in Pt)Pt[Oi].length=nn;an.probesSH.value=Pt.textures,an.probesMin.value=Pt.min,an.probesMax.value=Pt.max,an.probesResolution.value=Pt.resolution}ha.upload(U,_d(Ce),an,Xe)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ha.upload(U,_d(Ce),an,Xe),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&st.setValue(U,"center",B.center),st.setValue(U,"modelViewMatrix",B.modelViewMatrix),st.setValue(U,"normalMatrix",B.normalMatrix),st.setValue(U,"modelMatrix",B.matrixWorld),F.uniformsGroups!==void 0){let Pt=F.uniformsGroups;for(let nn=0,Oi=Pt.length;nn<Oi;nn++){let vd=Pt[nn];Ne.update(vd,un),Ne.bind(vd,un)}}return un}function Pg(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Lg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(T,O,V){let F=ze.get(T);F.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),ze.get(T.texture).__webglTexture=O,ze.get(T.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let V=ze.get(T);V.__webglFramebuffer=O,V.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,V=0){ne=T,q=O,H=V;let F=null,B=!1,me=!1;if(T){let de=ze.get(T);if(de.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(U.FRAMEBUFFER,de.__webglFramebuffer),ie.copy(T.viewport),we.copy(T.scissor),He=T.scissorTest,ge.viewport(ie),ge.scissor(we),ge.setScissorTest(He),X=-1;return}else if(de.__webglFramebuffer===void 0)Xe.setupRenderTarget(T);else if(de.__hasExternalTextures)Xe.rebindTextures(T,ze.get(T.texture).__webglTexture,ze.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let qe=T.depthTexture;if(de.__boundDepthTexture!==qe){if(qe!==null&&ze.has(qe)&&(T.width!==qe.image.width||T.height!==qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(T)}}let ve=T.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(me=!0);let Pe=ze.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Pe[O])?F=Pe[O][V]:F=Pe[O],B=!0):T.samples>0&&Xe.useMultisampledRTT(T)===!1?F=ze.get(T).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[V]:F=Pe,ie.copy(T.viewport),we.copy(T.scissor),He=T.scissorTest}else ie.copy(Fe).multiplyScalar(_e).floor(),we.copy(rt).multiplyScalar(_e).floor(),He=dt;if(V!==0&&(F=G),ge.bindFramebuffer(U.FRAMEBUFFER,F)&&ge.drawBuffers(T,F),ge.viewport(ie),ge.scissor(we),ge.setScissorTest(He),B){let de=ze.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,V)}else if(me){let de=O;for(let ve=0;ve<T.textures.length;ve++){let Pe=ze.get(T.textures[ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ve,Pe.__webglTexture,V,de)}}else if(T!==null&&V!==0){let de=ze.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,de.__webglTexture,V)}X=-1};function bd(T){let O=ze.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Et.textureFormatReadable(T.format),O.__typeReadable=Et.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,V,F,B,me,Ae,de=0){if(!(T&&T.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ve=ve[Ae],Array.isArray(ve)&&(ve=ve[0])),ve){ge.bindFramebuffer(U.FRAMEBUFFER,ve);try{let Pe=T.textures[de],qe=Pe.format,tt=Pe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Re=bd(Pe);if(Re.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-F&&V>=0&&V<=T.height-B&&U.readPixels(O,V,F,B,le.convert(qe),le.convert(tt),me)}finally{let Pe=ne!==null?ze.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(T,O,V,F,B,me,Ae,de=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=ze.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(ve=ve[Ae],Array.isArray(ve)&&(ve=ve[0])),ve)if(O>=0&&O<=T.width-F&&V>=0&&V<=T.height-B){ge.bindFramebuffer(U.FRAMEBUFFER,ve);let Pe=T.textures[de],qe=Pe.format,tt=Pe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+de);let Re=bd(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.bufferData(U.PIXEL_PACK_BUFFER,me.byteLength,U.STREAM_READ),U.readPixels(O,V,F,B,le.convert(qe),le.convert(tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Gt=ne!==null?ze.get(ne).__webglFramebuffer:null;ge.bindFramebuffer(U.FRAMEBUFFER,Gt);let _t=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wp(U,_t,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,nt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(nt),U.deleteSync(_t),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,V=0){let F=Math.pow(2,-V),B=Math.floor(T.image.width*F),me=Math.floor(T.image.height*F),Ae=O!==null?O.x:0,de=O!==null?O.y:0;Xe.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Ae,de,B,me),ge.unbindTexture()},this.copyTextureToTexture=function(T,O,V=null,F=null,B=0,me=0){let Ae,de,ve,Pe,qe,tt,Re,nt,Gt,_t=T.isCompressedTexture?T.mipmaps[me]:T.image;if(V!==null)Ae=V.max.x-V.min.x,de=V.max.y-V.min.y,ve=V.isBox3?V.max.z-V.min.z:1,Pe=V.min.x,qe=V.min.y,tt=V.isBox3?V.min.z:0;else{let st=Math.pow(2,-B);Ae=Math.floor(_t.width*st),de=Math.floor(_t.height*st),T.isDataArrayTexture?ve=_t.depth:T.isData3DTexture?ve=Math.floor(_t.depth*st):ve=1,Pe=0,qe=0,tt=0}F!==null?(Re=F.x,nt=F.y,Gt=F.z):(Re=0,nt=0,Gt=0);let pt=le.convert(O.format),hn=le.convert(O.type),Ce;O.isData3DTexture?(Xe.setTexture3D(O,0),Ce=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Xe.setTexture2DArray(O,0),Ce=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(O,0),Ce=U.TEXTURE_2D),ge.activeTexture(U.TEXTURE0),ge.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),ge.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ge.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let yn=ge.getParameter(U.UNPACK_ROW_LENGTH),at=ge.getParameter(U.UNPACK_IMAGE_HEIGHT),Fs=ge.getParameter(U.UNPACK_SKIP_PIXELS),un=ge.getParameter(U.UNPACK_SKIP_ROWS),$o=ge.getParameter(U.UNPACK_SKIP_IMAGES);ge.pixelStorei(U.UNPACK_ROW_LENGTH,_t.width),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,_t.height),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Pe),ge.pixelStorei(U.UNPACK_SKIP_ROWS,qe),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,tt);let hs=T.isDataArrayTexture||T.isData3DTexture,zs=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let st=ze.get(T),an=ze.get(O),oi=ze.get(st.__renderTarget),Pt=ze.get(an.__renderTarget);ge.bindFramebuffer(U.READ_FRAMEBUFFER,oi.__webglFramebuffer),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let nn=0;nn<ve;nn++)hs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(T).__webglTexture,B,tt+nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(O).__webglTexture,me,Gt+nn)),U.blitFramebuffer(Pe,qe,Pe+Ae,qe+de,Re,nt,Re+Ae,nt+de,U.DEPTH_BUFFER_BIT,U.NEAREST);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||ze.has(T)){let st=ze.get(T),an=ze.get(O);ge.bindFramebuffer(U.READ_FRAMEBUFFER,I),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let oi=0;oi<ve;oi++)hs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,st.__webglTexture,B,tt+oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,st.__webglTexture,B),zs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,me,Gt+oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,me),B!==0?U.blitFramebuffer(Pe,qe,Pe+Ae,qe+de,Re,nt,Re+Ae,nt+de,U.COLOR_BUFFER_BIT,U.NEAREST):zs?U.copyTexSubImage3D(Ce,me,Re,nt,Gt+oi,Pe,qe,Ae,de):U.copyTexSubImage2D(Ce,me,Re,nt,Pe,qe,Ae,de);ge.bindFramebuffer(U.READ_FRAMEBUFFER,null),ge.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else zs?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ce,me,Re,nt,Gt,Ae,de,ve,pt,hn,_t.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ce,me,Re,nt,Gt,Ae,de,ve,pt,_t.data):U.texSubImage3D(Ce,me,Re,nt,Gt,Ae,de,ve,pt,hn,_t):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,me,Re,nt,Ae,de,pt,hn,_t.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,me,Re,nt,_t.width,_t.height,pt,_t.data):U.texSubImage2D(U.TEXTURE_2D,me,Re,nt,Ae,de,pt,hn,_t);ge.pixelStorei(U.UNPACK_ROW_LENGTH,yn),ge.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),ge.pixelStorei(U.UNPACK_SKIP_PIXELS,Fs),ge.pixelStorei(U.UNPACK_SKIP_ROWS,un),ge.pixelStorei(U.UNPACK_SKIP_IMAGES,$o),me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&U.generateMipmap(Ce),ge.unbindTexture()},this.initRenderTarget=function(T){ze.get(T).__webglFramebuffer===void 0&&Xe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Xe.setTextureCube(T,0):T.isData3DTexture?Xe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xe.setTexture2DArray(T,0):Xe.setTexture2D(T,0),ge.unbindTexture()},this.resetState=function(){q=0,H=0,ne=null,ge.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Qu={walker:{label:"Marcheur",model:"zombie"},runner:{label:"Coureur",model:"zombie",horde:!0},screamer:{label:"Hurleur",model:"zombie"},armored:{label:"Blind\xE9",model:"zombie"},bloater:{label:"Gonfl\xE9",model:"zombie"},leaper:{label:"Bondisseur",model:"zombie"},brute:{label:"Colosse",model:"zombie"},ecorche:{label:"L'\xC9corch\xE9",model:"ecorche"},raider:{label:"Pillard",model:"raider"}};var R0={type:"change"},tf={type:"start"},I0={type:"end"},Wc=new Wi,C0=new Bn,Sv=Math.cos(70*Ti.DEG2RAD),Qt=new C,On=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ef=1e-6,Xc=class extends po{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.target=new C,this.cursor=new C,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ms.ROTATE,MIDDLE:Ms.DOLLY,RIGHT:Ms.PAN},this.touches={ONE:Ss.ROTATE,TWO:Ss.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new C,this._lastQuaternion=new vt,this._lastTargetPosition=new C,this._quat=new vt().setFromUnitVectors(e.up,new C(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ia,this._sphericalDelta=new ia,this._scale=1,this._panOffset=new C,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new C,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wv.bind(this),this._onPointerDown=Ev.bind(this),this._onPointerUp=Tv.bind(this),this._onContextMenu=Nv.bind(this),this._onMouseWheel=Cv.bind(this),this._onKeyDown=Iv.bind(this),this._onTouchStart=Pv.bind(this),this._onTouchMove=Lv.bind(this),this._onMouseDown=Av.bind(this),this._onMouseMove=Rv.bind(this),this._interceptControlDown=Dv.bind(this),this._interceptControlUp=Ov.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=lt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(R0),this.update(),this.state=lt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=On:i>Math.PI&&(i-=On),s<-Math.PI?s+=On:s>Math.PI&&(s-=On),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Qt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new C(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new C(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Wc.origin.copy(this.object.position),Wc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Wc.direction))<Sv?this.object.lookAt(this.target):(C0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Wc.intersectPlane(C0,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ef||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ef||this._lastTargetPosition.distanceToSquared(this.target)>ef?(this.dispatchEvent(R0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qt.copy(s).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Ev(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wv(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Tv(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(I0),this.state=lt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Av(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=lt.DOLLY;break;case Ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}break;case Ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(tf)}function Rv(n){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cv(n){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(n.preventDefault(),this.dispatchEvent(tf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(I0))}function Iv(n){this.enabled!==!1&&this._handleKeyDown(n)}function Pv(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ss.ROTATE:if(this.enableRotate===!1){this.state=lt.NONE;break}this._handleTouchStartRotate(n),this.state=lt.TOUCH_ROTATE;break;case Ss.PAN:if(this.enablePan===!1){this.state=lt.NONE;break}this._handleTouchStartPan(n),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case Ss.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=lt.TOUCH_DOLLY_PAN;break;case Ss.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(tf)}function Lv(n){switch(this._trackPointer(n),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=lt.NONE}}function Nv(n){this.enabled!==!1&&n.preventDefault()}function Dv(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ov(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Wt={tex:[{id:"asphalt",file:"assets/tex/asphalt.webp",bytes:379194},{id:"asphalt2",file:"assets/tex/asphalt2.webp",bytes:185396},{id:"asphalt_clean",file:"assets/tex/asphalt_clean.webp",bytes:123224},{id:"brick",file:"assets/tex/brick.webp",bytes:107778},{id:"concrete",file:"assets/tex/concrete.webp",bytes:34874},{id:"floor_grit",file:"assets/tex/floor_grit.webp",bytes:184042},{id:"grass",file:"assets/tex/grass.webp",bytes:219292},{id:"leaves",file:"assets/tex/leaves.webp",bytes:291810},{id:"mud",file:"assets/tex/mud.webp",bytes:332368},{id:"pebbles",file:"assets/tex/pebbles.webp",bytes:229840},{id:"plaster",file:"assets/tex/plaster.webp",bytes:88552},{id:"rame",file:"assets/tex/rame.webp",bytes:155312},{id:"rust",file:"assets/tex/rust.webp",bytes:211560},{id:"slabs",file:"assets/tex/slabs.webp",bytes:256274},{id:"stone",file:"assets/tex/stone.webp",bytes:91558},{id:"tiles_white",file:"assets/tex/tiles_white.webp",bytes:99046},{id:"tunnel",file:"assets/tex/tunnel.webp",bytes:75700},{id:"tunnel_h",file:"assets/tex/tunnel_h.webp",bytes:42352}],props:[{id:"Barrel_01",file:"assets/props/Barrel_01.glb",bytes:46396,variants:[{n:0,tris:500}]},{id:"barrel_03",file:"assets/props/barrel_03.glb",bytes:36764,variants:[{n:0,tris:499}]},{id:"cardboard_box_01",file:"assets/props/cardboard_box_01.glb",bytes:27752,variants:[{n:0,tris:400}]},{id:"cement_bag",file:"assets/props/cement_bag.glb",bytes:28672,variants:[{n:0,tris:200}]},{id:"compost_bags",file:"assets/props/compost_bags.glb",bytes:53928,variants:[{n:0,tris:900}]},{id:"concrete_road_barrier_02",file:"assets/props/concrete_road_barrier_02.glb",bytes:54680,variants:[{n:0,tris:699}]},{id:"concrete_road_barrier",file:"assets/props/concrete_road_barrier.glb",bytes:52740,variants:[{n:0,tris:700}]},{id:"covered_car",file:"assets/props/covered_car.glb",bytes:151792,variants:[{n:0,tris:3e3}]},{id:"dead_tree_trunk",file:"assets/props/dead_tree_trunk.glb",bytes:51852,variants:[{n:0,tris:800}]},{id:"dry_branches_medium_01",file:"assets/props/dry_branches_medium_01.glb",bytes:112088,variants:[{n:0,tris:600},{n:1,tris:599},{n:2,tris:599}]},{id:"fern_02",file:"assets/props/fern_02.glb",bytes:75116,variants:[{n:0,tris:784},{n:1,tris:464},{n:2,tris:416},{n:3,tris:496}]},{id:"fire_hydrant",file:"assets/props/fire_hydrant.glb",bytes:93092,variants:[{n:0,tris:700}]},{id:"grass_dry",file:"assets/props/grass_dry.glb",bytes:141964,variants:[{n:0,tris:251},{n:1,tris:203},{n:2,tris:395},{n:3,tris:296},{n:4,tris:203}]},{id:"grass_medium_02",file:"assets/props/grass_medium_02.glb",bytes:74652,variants:[{n:0,tris:251},{n:1,tris:203},{n:2,tris:395},{n:3,tris:296},{n:4,tris:203}]},{id:"hand_truck",file:"assets/props/hand_truck.glb",bytes:79552,variants:[{n:0,tris:599}]},{id:"medical_box",file:"assets/props/medical_box.glb",bytes:53868,variants:[{n:0,tris:400}]},{id:"metal_jerrycan",file:"assets/props/metal_jerrycan.glb",bytes:38548,variants:[{n:0,tris:499}]},{id:"metal_trash_can",file:"assets/props/metal_trash_can.glb",bytes:84796,variants:[{n:0,tris:1200}]},{id:"nettle_plant",file:"assets/props/nettle_plant.glb",bytes:105244,variants:[{n:0,tris:474},{n:1,tris:318},{n:2,tris:304},{n:3,tris:416},{n:4,tris:446},{n:5,tris:376}]},{id:"old_military_crate",file:"assets/props/old_military_crate.glb",bytes:350444,variants:[{n:0,tris:900},{n:1,tris:900},{n:2,tris:900},{n:3,tris:900},{n:4,tris:900},{n:5,tris:900},{n:6,tris:900},{n:7,tris:900},{n:8,tris:660},{n:9,tris:660}]},{id:"old_tyre",file:"assets/props/old_tyre.glb",bytes:42708,variants:[{n:0,tris:400}]},{id:"periwinkle_plant",file:"assets/props/periwinkle_plant.glb",bytes:99364,variants:[{n:0,tris:1366}]},{id:"plastic_crate_01",file:"assets/props/plastic_crate_01.glb",bytes:75444,variants:[{n:0,tris:872}]},{id:"plastic_monobloc_chair_01",file:"assets/props/plastic_monobloc_chair_01.glb",bytes:50364,variants:[{n:0,tris:500}]},{id:"portable_generator",file:"assets/props/portable_generator.glb",bytes:96512,variants:[{n:0,tris:900}]},{id:"portable_searchlight",file:"assets/props/portable_searchlight.glb",bytes:37368,variants:[{n:0,tris:499}]},{id:"power_box_01",file:"assets/props/power_box_01.glb",bytes:53216,variants:[{n:0,tris:500}]},{id:"propane_tank",file:"assets/props/propane_tank.glb",bytes:67824,variants:[{n:0,tris:900}]},{id:"rollershutter_door",file:"assets/props/rollershutter_door.glb",bytes:95592,variants:[{n:0,tris:552},{n:1,tris:552}]},{id:"rollershutter_window_01",file:"assets/props/rollershutter_window_01.glb",bytes:100168,variants:[{n:0,tris:552},{n:1,tris:552}]},{id:"shrub_02",file:"assets/props/shrub_02.glb",bytes:178304,variants:[{n:0,tris:732},{n:1,tris:1530},{n:2,tris:2206},{n:3,tris:1356}]},{id:"shrub_03",file:"assets/props/shrub_03.glb",bytes:127216,variants:[{n:0,tris:870},{n:1,tris:926},{n:2,tris:820},{n:3,tris:1144}]},{id:"shrub_04",file:"assets/props/shrub_04.glb",bytes:41472,variants:[{n:0,tris:1008}]},{id:"sofa_02",file:"assets/props/sofa_02.glb",bytes:35292,variants:[{n:0,tris:799}]},{id:"street_lamp_01",file:"assets/props/street_lamp_01.glb",bytes:46188,variants:[{n:0,tris:900}]},{id:"trashbag",file:"assets/props/trashbag.glb",bytes:24508,variants:[{n:0,tris:500}]},{id:"tree_stump_01",file:"assets/props/tree_stump_01.glb",bytes:79356,variants:[{n:0,tris:799}]},{id:"utility_box_01",file:"assets/props/utility_box_01.glb",bytes:41268,variants:[{n:0,tris:400}]},{id:"vintage_suitcase",file:"assets/props/vintage_suitcase.glb",bytes:63992,variants:[{n:0,tris:699}]},{id:"weed_plant_02",file:"assets/props/weed_plant_02.glb",bytes:63528,variants:[{n:0,tris:48},{n:1,tris:218},{n:2,tris:16},{n:3,tris:426},{n:4,tris:622}]},{id:"wheelchair_01",file:"assets/props/wheelchair_01.glb",bytes:66380,variants:[{n:0,tris:1e3}]},{id:"wooden_crate_01",file:"assets/props/wooden_crate_01.glb",bytes:49304,variants:[{n:0,tris:499}]},{id:"wooden_military_crate",file:"assets/props/wooden_military_crate.glb",bytes:88308,variants:[{n:0,tris:900}]}],fir:{file:"assets/fir/fir.json",bytes:1018815,variants:[{id:"a",tris:9014},{id:"b",tris:5201}],tex:[{id:"bark",file:"assets/fir/bark.webp",bytes:37592},{id:"trunk_a",file:"assets/fir/trunk_a.webp",bytes:41022},{id:"trunk_b",file:"assets/fir/trunk_b.webp",bytes:29030},{id:"twig",file:"assets/fir/twig.webp",bytes:66268}]},pack:{file:"assets/apo-assets.json",bytes:3916748,male:{bytes:273784,tris:6278},female:{bytes:279596,tris:6412},anims:{bytes:525836,clips:["knockback","throw","swing","zIdle","zAttack","zWalk","crouchWalk","crouch","death","hit","idle","jog","aim","pistolIdle","reload","shoot","bash","roll","sprint","swing2","walk"]},psx:{bytes:1496564,pieces:[{name:"brick_wall",tris:44},{name:"brick_wall_small",tris:44},{name:"brick_pole",tris:36},{name:"brick_corner",tris:56},{name:"brick_overhang",tris:52},{name:"metal_fence",tris:46},{name:"metal_fence_1",tris:34},{name:"metal_gate",tris:56},{name:"plaster_wall",tris:60},{name:"plaster_fenced",tris:408},{name:"plaster_column",tris:36},{name:"plk_closed",tris:152},{name:"plk_full",tris:108},{name:"plk_broken",tris:164},{name:"plk_slanted",tris:172},{name:"plk_patched",tris:176},{name:"plk_slab",tris:68},{name:"plk_post",tris:36},{name:"dry_wall",tris:116},{name:"dry_half",tris:76},{name:"dry_column",tris:44},{name:"wood_fence",tris:144},{name:"wood_broken",tris:108},{name:"wood_broken2",tris:200},{name:"wood_pole",tris:36},{name:"wood_pile",tris:76},{name:"picket",tris:156},{name:"picket_pole",tris:36},{name:"picket_open",tris:120},{name:"car1",tris:438},{name:"car2",tris:312},{name:"car3",tris:448},{name:"car4",tris:476},{name:"car5",tris:454},{name:"car6",tris:304},{name:"car8",tris:376},{name:"police",tris:472},{name:"taxi",tris:440},{name:"sta_shop",tris:3966},{name:"sta_front",tris:994},{name:"sta_roof",tris:1984},{name:"sta_isle",tris:3663},{name:"sta_canopy",tris:936},{name:"rock_a",tris:48},{name:"rock_b",tris:144},{name:"rock_c",tris:80},{name:"rock_d",tris:80},{name:"trunk_a",tris:307},{name:"trunk_b",tris:156}]}}};function D(n,e){let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Vn(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=D(t,i),c=D(t+1,i),h=D(t,i+1),f=D(t+1,i+1);return l+(c-l)*a+(h-l)*o+(l-c-h+f)*a*o}var Ot=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Ci(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Ii({id:n,triggerZ:e,label:t,idle:i=[],raiders:s=[],spawn:r=[],wave2:a=null,objective:o=null}){let l=[{id:n+".setup",when:{start:!0},do:[{spawn:i,group:n,dormant:!0},{spawn:s,group:n}]},{id:n,when:{zone:{z:[e,1/0]}},do:[{spawn:r,group:n},{engage:n},{banner:t},...o?[{objective:o,track:n}]:[]]}];return a&&l.push({id:n+".wave2",when:{after:n,delay:a.delay},do:[{spawn:a.list,group:n},{toast:a.toast}]}),l}function Tn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Tt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=P0(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=P0(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function P0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new ot(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<t;p++){let _=h.getComponent(u,p);o.setComponent(u+f,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function N0(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,a=0,o=Object.keys(n.attributes),l=[],c=new Map,h=[],f=["getX","getY","getZ","getW"],u=e*.5,d=Math.log10(1/e),p=Math.pow(10,d),_=u*p;for(let g=0;g<r;g++){let x=i?i.getX(g):g,v="";for(let b=0,M=o.length;b<M;b++){let w=o[b],y=n.getAttribute(w),S=y.itemSize;for(let P=0;P<S;P++)v+=`${Math.trunc(y[f[P]](x)*p+_)},`}v in t?h.push(t[v]):(l.push(x),t[v]=a,h.push(a),a++)}let m=n.clone();for(let g in n.attributes)m.setAttribute(g,L0(n.attributes[g],l,c));for(let g in n.morphAttributes)m.morphAttributes[g]=n.morphAttributes[g].map(x=>L0(x,l,c));return m.setIndex(h),m}function nf(n,e){if(e===Eu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ca||e===So){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===ca)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function L0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[e[c]*r+h];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}function Uv(n,e,t=!0){let i=new Me(e),s=n.attributes.position.count,r=new Float32Array(s*3),a=n.attributes.position.array;for(let o=0;o<s;o++){let l=t?.86+Math.min(.14,a[o*3+1]%3*.05):1;r[o*3]=i.r*l,r[o*3+1]=i.g*l,r[o*3+2]=i.b*l}return n.setAttribute("color",new ot(r,3)),n}var cr=class{constructor(){this.geos=[],this.lit=[],this.colliders=[]}push(e,t,{lit:i=!1,shade:s=!0,mat:r=0}={}){return e.index&&(e=e.toNonIndexed()),Uv(e,t,s),e.setAttribute("aMat",new ot(new Float32Array(e.attributes.position.count).fill(r),1)),(i?this.lit:this.geos).push(e),e}box(e,t,i,s,r,a,o,{rotY:l=0,rotX:c=0,rotZ:h=0,lit:f=!1,collide:u=!1,mat:d=0}={}){let p=new xt(s,r,a);return c&&p.rotateX(c),h&&p.rotateZ(h),l&&p.rotateY(l),p.translate(e,t,i),this.push(p,o,{lit:f,mat:d}),u&&this.colliders.push([e,t,i,s/2,r/2,a/2,l]),p}cyl(e,t,i,s,r,a,{r2:o=s,seg:l=8,collide:c=!1,rotZ:h=0,rotX:f=0,mat:u=0}={}){let d=new Pn(o,s,r,l);h&&d.rotateZ(h),f&&d.rotateX(f),d.translate(e,t,i),this.push(d,a,{mat:u}),c&&this.colliders.push([e,t,i,s,r/2,s,0])}blob(e,t,i,s,r,a=0){let o=new Js(s,a);o.translate(e,t,i),this.push(o,r,{shade:!1,mat:5})}meshes(e,t=this.geos,i=16){let s=new Map;for(let r of t){r.boundingBox||r.computeBoundingBox();let a=Math.floor((r.boundingBox.min.z+r.boundingBox.max.z)/2/i);s.has(a)||s.set(a,[]),s.get(a).push(r)}return[...s.values()].map(r=>this.mesh(e,r))}mesh(e,t=this.geos){if(!t.length)return null;for(let i of t){i.attributes.uv||Zv(i),i.attributes.aMat||i.setAttribute("aMat",new ot(new Float32Array(i.attributes.position.count),1));for(let s of Object.keys(i.attributes))["position","normal","uv","color","aMat"].includes(s)||i.deleteAttribute(s)}return new it(Tn(t),e)}};function kv(n,e,t,i,s=1,r=0){let a=(D(r,3)-.5)*.15;n.cyl(e,t+1.3*s,i,.13*s,2.6*s,4864814,{r2:.09*s,seg:6,collide:!0,rotZ:a});let o=[5660986,5003829,6713407,5919030];for(let l=0;l<4;l++){let c=D(r,l)*6.28,h=(.5+D(l,r)*.6)*s;n.blob(e+Math.cos(c)*.6*s,t+(2.7+D(r+1,l)*1.1)*s,i+Math.sin(c)*.6*s,h+.4*s,o[(r+l)%4])}}function Fv(n,e,t,i,s=1,r=0){n.cyl(e,t+1.4*s,i,.14*s,2.8*s,4076845,{r2:.08*s,seg:6,collide:!0});for(let a=0;a<4;a++){let o=D(r,a)*6.28;n.box(e+Math.cos(o)*.45*s,t+(2+a*.3)*s,i+Math.sin(o)*.45*s,.06*s,1.1*s,.06*s,4076845,{rotY:o,rotZ:.8})}}function zv(n,e,t,i,s=0){for(let r=0;r<3;r++)n.blob(e+(D(s,r)-.5)*.8,t+.35,i+(D(r,s)-.5)*.8,.45+D(s+2,r)*.2,r%2?5595194:4871476)}function Bv(n,e,t,i,s,r=!1){n.cyl(e,t+2.7,i,.08,5.4,3882818,{collide:!0}),n.box(e+s*.7,t+5.35,i,1.4,.08,.1,3882818),n.box(e+s*1.35,t+5.25,i,.45,.12,.22,6120038),r&&n.box(e+s*1.35,t+5.18,i,.36,.03,.16,16769704,{lit:!0})}function Hv(n,e,t,i,s){n.cyl(e,t+2.2,i,.07,4.4,3093044,{collide:!0}),n.box(e+s*1.6,t+4.3,i,3.2,.08,.08,3093044),n.box(e+s*3,t+4,i,.3,.75,.3,1842720),n.box(e+s*3,t+4.18,i-.16,.14,.14,.02,7019287)}function Gv(n,e,t,i){n.cyl(e,t+.35,i,.13,.7,10365986,{collide:!0,seg:8}),n.cyl(e,t+.72,i,.1,.08,8200988,{seg:8})}function Vv(n,e,t,i,s=0){n.box(e,t+.45,i,1.6,.06,.45,7034424,{rotY:s,collide:!0});let r=Math.cos(s),a=-Math.sin(s);n.box(e-Math.sin(s)*.2,t+.75,i-Math.cos(s)*.2,1.6,.4,.05,7034424,{rotY:s});for(let o of[-1,1])n.box(e+r*o*.7,t+.22,i+a*o*.7,.06,.44,.42,2961201,{rotY:s})}function Wv(n,e,t,i,s=0,r=3493954){n.box(e,t+.65,i,1.9,1.3,1.1,r,{rotY:s,collide:!0}),n.box(e,t+1.33,i,1.95,.08,1.15,1909792,{rotY:s,rotX:.08})}function Xv(n,e,t,i,s=0){for(let r=0;r<4;r++)n.blob(e+(D(s,r)-.5)*1.2,t+.25,i+(D(r,s)-.5)*1,.28+D(s,r+9)*.12,r%3?1908256:3820090)}function qv(n,e,t,i,s=0){let r=Math.cos(s),a=-Math.sin(s);for(let o of[-1,1])n.box(e+r*o*.9,t+.5,i+a*o*.9,.08,1,.5,5917236,{rotY:s});for(let o=0;o<2;o++)n.box(e,t+.55+o*.3,i,2,.18,.05,o?13222838:11875871,{rotY:s,collide:o===0})}function Yv(n,e,t,i){for(let s=0;s<3;s++)n.cyl(e+s%2*.3,t+.12+s*.22,i,.36,.22,1842204,{seg:10,r2:.36})}var D0=[9072480,10196619,7303540,10721416,8218198,9407104,6578010],qc=[7158316,3099482,5529660,8022586,4865877];function Co(n,{x0:e,x1:t,z0:i,z1:s,y0:r,h:a,side:o,seed:l=0,shop:c=!0,escape:h=!1}){let f=D0[l%D0.length],u=s-i,d=(e+t)/2,p=(i+s)/2,_=o>0?e:t,m=-o,g=D(l,77)>.45?2:3;n.box(d,r+a/2,p,t-e,a,u-.1,f,{collide:!0,mat:g}),n.box(d,r+.45,p,t-e+.06,.9,u-.04,new Me(f).multiplyScalar(.62).getHex(),{mat:1}),g===3&&c&&n.box(d,r+.9+1.4,p,t-e+.05,2.8,u-.06,14208958,{mat:7});let x=r+a;n.box(d,x+.02,p,t-e-.5,.04,u-.6,7105124,{mat:6});for(let v of[-1,1])n.box(d,x+.35,p+v*(u/2-.2),t-e,.7,.25,f,{mat:g}),n.box(d+v*((t-e)/2-.12),x+.35,p,.25,.7,u-.2,f,{mat:g});for(let v=0;v<2+l%3;v++){let b=d+(D(l,v)-.5)*(t-e-2),M=p+(D(v,l)-.5)*(u-2);n.box(b,x+.4,M,1,.8,1.3,10132634)}if(l%4===0){n.cyl(d,x+2.2,p,.9,1.8,7033920,{seg:10});for(let[v,b]of[[-.5,-.5],[.5,.5],[-.5,.5],[.5,-.5]])n.cyl(d+v,x+.65,p+b,.05,1.3,3881787,{seg:4})}if(c){n.box(_+m*.06,r+1.6,p,.12,3.2,u-.4,new Me(f).multiplyScalar(.7).getHex());let v=Math.max(1,Math.floor(u/4));for(let b=0;b<v;b++){let M=i+(b+.5)*(u/v),w=D(l+5,b);n.box(_+m*.14,r+1.25,M,.05,2.1,u/v-.8,w<.3?10126432:w<.6?5988195:2830646,{mat:w<.3?4:5}),n.box(_+m*.15,r+2.75,M,.08,.6,u/v-.5,qc[(l+b)%qc.length]),w>.55&&n.box(_+m*.7,r+3.05,M,1.2,.08,u/v-.6,qc[(l+b+2)%qc.length],{rotZ:m*.25})}}for(let v=r+(c?4.4:1.5);v<x-1.4;v+=3){for(let b=i+1.2;b<s-.9;b+=2.1){let M=D(l+v,b);n.box(_+m*.04,v,b,.08,1.55,1.15,13157304),n.box(_+m*.07,v,b,.06,1.4,1,M<.12?1118740:M<.22?10126432:3818315,{mat:M<.22&&M>=.12?0:5})}h&&(n.box(_+m*.6,v-.85,p,1.1,.06,Math.min(5,u-1),2763822),n.box(_+m*1.12,v-.45,p,.04,.8,Math.min(5,u-1),2763822))}}function Zv(n){return n.setAttribute("uv",new ot(new Float32Array(n.attributes.position.count*2),2)),n}function $v(n,e,t,i,{hx:s,hz:r,h:a}){n.box(e,t+a/2,i,s*2,a,r*2,6122079,{mat:4});for(let o=-s+.2;o<=s;o+=.35)n.box(e+o,t+a/2,i-r-.03,.05,a-.1,.05,3094066)}var hr={tree:{make:(n,e,t,i,s)=>kv(n,e,t,i,s.scale??1,s.seed??0)},deadTree:{make:(n,e,t,i,s)=>Fv(n,e,t,i,s.scale??1,s.seed??0)},bush:{make:(n,e,t,i,s)=>zv(n,e,t,i,s.seed??0)},lamp:{make:(n,e,t,i,s)=>Bv(n,e,t,i,s.dir??1,s.lit)},trafficLight:{make:(n,e,t,i,s)=>Hv(n,e,t,i,s.dir??1)},hydrant:{make:(n,e,t,i)=>Gv(n,e,t,i)},bench:{make:(n,e,t,i,s)=>Vv(n,e,t,i,s.yaw||0)},dumpster:{make:(n,e,t,i,s)=>Wv(n,e,t,i,s.yaw||0,s.color),foot:{hl:1.3,hw:.8,a:.45}},trashBags:{make:(n,e,t,i,s)=>Xv(n,e,t,i,s.seed??0)},barricade:{make:(n,e,t,i,s)=>qv(n,e,t,i,s.yaw||0)},tires:{make:(n,e,t,i)=>Yv(n,e,t,i)},slidingGate:{make:$v},roadBlocks:{make:(n,e,t,i,s)=>{let r=Math.max(1,Math.round(s.hx/.9)),a=s.hx*2/r;for(let o=0;o<r;o++)n.box(e-s.hx+(o+.5)*a,t+s.h/2,i+(o%2?.12:-.08),a-.08,s.h,s.hz*2,o%2?12104356:11051668,{mat:1,rotY:(o%3-1)*.05})}}};var Xt=n=>(n.userData.shared=!0,n);function mn(n,e=n){let t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}function fa(n,{repeat:e=!1,shared:t=!1,anisotropy:i=4}={}){let s=new js(n);return e&&(s.wrapS=s.wrapT=yi),s.colorSpace=mt,s.anisotropy=i,t&&Xt(s),s}function Pi(n,e,t,i,s,r){for(let a=0;a<r;a++){let o=i();n.fillStyle=o>.5?`rgba(255,255,255,${s})`:`rgba(0,0,0,${s})`,n.fillRect(i()*e,i()*t,1+i()*1.5,1+i()*1.5)}}function ns(n,e,t,i,s,r,a,o=!0){for(let l=0;l<i;l++){let c=t()*e,h=t()*e,f=s+t()*(r-s),u=a*(.4+t()*.6);for(let d of[-e,0,e])for(let p of[-e,0,e]){let _=n.createRadialGradient(c+d,h+p,0,c+d,h+p,f),m=o?"0,0,0":"255,255,255";_.addColorStop(0,`rgba(${m},${u})`),_.addColorStop(1,`rgba(${m},0)`),n.fillStyle=_,n.fillRect(c+d-f,h+p-f,f*2,f*2)}}}function Io(n,e,t,i,s,r){for(let[a,o]of[[r,s],[r/3,s*.6]])for(let l=0;l<t;l+=a)for(let c=0;c<e;c+=a){let h=(i()-.5)*o;n.fillStyle=h>0?`rgba(255,255,255,${h})`:`rgba(0,0,0,${-h})`,n.fillRect(c,l,a,a)}}function Yc(n,e,t,i,s){let r=n.createRadialGradient(e/2,t/2,e*i,e/2,t/2,e*.74);r.addColorStop(0,"rgba(0,0,0,0)"),r.addColorStop(1,`rgba(0,0,0,${s})`),n.fillStyle=r,n.fillRect(0,0,e,t)}function O0(n,e,t,i){let[s,r]=mn(n*t,e*t);for(let a=0;a<n*e;a++)r.save(),r.translate(a%n*t,(e-1-Math.floor(a/n))*t),r.beginPath(),r.rect(0,0,t,t),r.clip(),i(r,a),r.restore();return s}function ws(n,e,{uniforms:t=null,vertex:i=[],fragment:s=[]}={}){return n.onBeforeCompile=r=>{t&&Object.assign(r.uniforms,t);for(let[a,o]of i)r.vertexShader=r.vertexShader.replace(a,o);for(let[a,o]of s)r.fragmentShader=r.fragmentShader.replace(a,o)},e&&(n.customProgramCacheKey=()=>e),t&&(n.userData.u=t),n}var is={sandbag:0,crate:1,concrete:2,plain:3},sf=null,se=256;function Kv(n,e){n.fillStyle="#e6dcc4",n.fillRect(0,0,se,se);for(let i=0;i<se;i+=3)n.fillStyle=`rgba(70,55,30,${.1+e()*.08})`,n.fillRect(0,i,se,1),n.fillStyle=`rgba(70,55,30,${.08+e()*.08})`,n.fillRect(i+1,0,1,se);Io(n,se,se,e,.12,32),Yc(n,se,se,.18,.62);let t=n.createRadialGradient(se*.45,se*.4,0,se*.45,se*.4,se*.45);t.addColorStop(0,"rgba(255,250,235,.22)"),t.addColorStop(1,"rgba(255,250,235,0)"),n.fillStyle=t,n.fillRect(0,0,se,se),n.strokeStyle="rgba(40,30,15,.35)",n.lineWidth=2;for(let i=0;i<5;i++){n.beginPath();let s=30+e()*196;n.moveTo(8,s),n.quadraticCurveTo(se/2,s+(e()-.5)*40,se-8,s+(e()-.5)*30),n.globalAlpha=.4,n.stroke(),n.globalAlpha=1}n.strokeStyle="rgba(50,38,20,.55)",n.setLineDash([5,4]),n.lineWidth=2,n.beginPath(),n.moveTo(se-22,10),n.lineTo(se-22,se-10),n.stroke(),n.setLineDash([]),n.fillStyle="rgba(40,30,15,.45)",n.fillRect(se-30,se/2-18,10,36);for(let i=0;i<7;i++)n.fillStyle=`rgba(60,45,25,${.12+e()*.15})`,n.beginPath(),n.ellipse(e()*se,se*.55+e()*se*.45,8+e()*26,5+e()*14,e()*3,0,7),n.fill();Pi(n,se,se,e,.12,2500)}function jv(n,e){n.fillStyle="#d8b48a",n.fillRect(0,0,se,se);let t=(i,s)=>{let r=200+e()*40;n.fillStyle=`rgb(${r},${r*.8|0},${r*.58|0})`,n.fillRect(0,i,se,s);for(let a=0;a<14;a++){n.strokeStyle=`rgba(90,55,25,${.12+e()*.2})`,n.lineWidth=1+e();let o=i+e()*s;n.beginPath(),n.moveTo(0,o),n.bezierCurveTo(se*.3,o+(e()-.5)*6,se*.7,o+(e()-.5)*6,se,o+(e()-.5)*4),n.stroke()}e()<.6&&(n.fillStyle="rgba(70,40,18,.45)",n.beginPath(),n.ellipse(30+e()*190,i+s/2,4+e()*4,3,0,0,7),n.fill()),n.fillStyle="rgba(30,18,8,.75)",n.fillRect(0,i+s-3,se,3)};for(let i=0;i<se;i+=52)t(i,52);n.fillStyle="rgba(150,105,60,.95)";for(let[i,s,r,a]of[[0,0,se,22],[0,se-22,se,22],[0,0,22,se],[se-22,0,22,se]])n.fillRect(i,s,r,a);n.save(),n.translate(se/2,se/2),n.rotate(-Math.PI/4),n.fillRect(-se*.7,-11,se*1.4,22),n.restore(),n.strokeStyle="rgba(40,24,10,.55)",n.lineWidth=2,n.strokeRect(1,1,se-2,se-2),n.strokeRect(22,22,se-44,se-44);for(let[i,s]of[[11,11],[se-11,11],[11,se-11],[se-11,se-11],[se/2,11],[se/2,se-11]])n.fillStyle="rgba(35,35,35,.8)",n.fillRect(i-2,s-2,4,4);Io(n,se,se,e,.1,24),Yc(n,se,se,.3,.35),Pi(n,se,se,e,.1,1800)}function Jv(n,e){n.fillStyle="#d2cfc8",n.fillRect(0,0,se,se),Io(n,se,se,e,.16,40);for(let r=0;r<260;r++)n.fillStyle=`rgba(60,58,54,${.2+e()*.35})`,n.beginPath(),n.arc(e()*se,e()*se,.8+e()*2.2,0,7),n.fill();for(let r=0;r<9;r++){let a=e()*se,o=6+e()*18,l=n.createLinearGradient(0,0,0,se);l.addColorStop(0,"rgba(70,62,50,.28)"),l.addColorStop(1,"rgba(70,62,50,0)"),n.fillStyle=l,n.fillRect(a,0,o,se*(.4+e()*.6))}n.strokeStyle="rgba(40,38,34,.5)",n.lineWidth=3,n.strokeRect(1.5,1.5,se-3,se-3);for(let r=0;r<10;r++){n.fillStyle="rgba(95,92,86,.7)";let a=e()*4|0,o=e()*se,l=6+e()*14;n.beginPath(),a===0?n.ellipse(o,0,l,l*.5,0,0,7):a===1?n.ellipse(o,se,l,l*.5,0,0,7):a===2?n.ellipse(0,o,l*.5,l,0,0,7):n.ellipse(se,o,l*.5,l,0,0,7),n.fill()}let t=n.createLinearGradient(0,se,0,se*.6);t.addColorStop(0,"rgba(45,40,32,.5)"),t.addColorStop(1,"rgba(45,40,32,0)"),n.fillStyle=t,n.fillRect(0,se*.6,se,se*.4),n.strokeStyle="rgba(30,28,25,.6)",n.lineWidth=1.2,n.beginPath();let i=e()*se,s=0;for(n.moveTo(i,s);s<se*.7;)i+=(e()-.5)*22,s+=8+e()*14,n.lineTo(i,s);n.stroke(),Pi(n,se,se,e,.14,3e3)}function Qv(n,e){n.fillStyle="#e8e4dc",n.fillRect(0,0,se,se),Io(n,se,se,e,.08,32),Yc(n,se,se,.35,.3),Pi(n,se,se,e,.08,1500),n.strokeStyle="rgba(60,50,35,.3)",n.lineWidth=6,n.beginPath(),n.moveTo(0,se/2),n.lineTo(se,se/2),n.stroke()}function U0(){if(sf)return sf;let n=O0(2,2,se,(e,t)=>[Kv,jv,Jv,Qv][t](e,Ci(1234+t*77)));return sf=fa(n,{shared:!0})}var rf={sandbags:{hp:70,tile:is.sandbag,foot:n=>({hl:(n.len||5)*.31+.5,hw:.65,a:.45}),build({add:n,jit:e,spec:t}){let i=t.len||5,s=.62,r=.34,a=.5;for(let o=0;o<3;o++)for(let l=0;l<i-(o===2?1:0);l++)n((l-(i-1)/2)*s+(o%2?s/2:0),r/2+o*r,0,s*.97,r*.95,a-o*.05,e(12891798,.1))}},crate:{hp:40,tile:is.crate,foot:n=>({lx:(n.dx||0)*.5,hl:1.4,hw:.85,a:.42}),build({add:n,jit:e,spec:t}){for(let i=0;i<(t.stack||1);i++){let s=(t.dx||0)*i;for(let r=0;r<2;r++)for(let a=0;a<2;a++)for(let o=0;o<2;o++)n(s+(r-.5)*.5,.25+a*.5,(o-.5)*.5,.49,.49,.49,e(14077116,.12))}}},concrete:{hp:140,tile:is.concrete,foot:{hl:1.6,hw:.7,a:.45},build({add:n,jit:e}){for(let t=0;t<4;t++)for(let i=0;i<2;i++)n((t-1.5)*.6,.27+i*.52,0,.59,.51-i*.04,.6-i*.12,e(13025978,.06))}},car:{hp:110,tile:is.plain,foot:{hl:2.9,hw:1.35,a:.68},build({spec:n,dest:e,cover:t,baseY:i,quat:s,toWorld:r,register:a,hp:o}){let l=e.psx.carPieces(n.model||"car1",n.tint??.8),c=l.whole();c.position.set(n.x,i,n.z),c.quaternion.copy(s),e.root.add(c),t.car=c;for(let h of l.pieces){if(h.bb.isEmpty())continue;let f=h.bb.getCenter(new C),u=h.bb.getSize(new C),[d,p]=r(f.x,f.z);a({cover:t,idx:-1,car:c,sec:[h.bb.min.x,h.bb.max.x],pos:new C(d,i+f.y,p),quat:s,lpos:f,lsize:u,half:u.clone().multiplyScalar(.5),hp:o,hp0:o,color:16777215})}}}},e2=n=>n.yaw??(n.rot?Math.PI/2:0);function Zc(n){let e=rf[n.type]?.foot;if(!e)return null;let t=typeof e=="function"?e(n):e,i=e2(n),s=t.lx||0;return{x:n.x+s*Math.cos(i),z:n.z-s*Math.sin(i),yaw:i,hl:t.hl,hw:t.hw,a:t.a}}function $c([n,,e,t,,i,s],r,a,o=0){let l=Math.cos(s||0),c=Math.sin(s||0),h=r-n,f=a-e;return Math.abs(h*l-f*c)<t+o&&Math.abs(h*c+f*l)<i+o}function k0([n,,e,t,,i,s],r,a){let o=Math.cos(s||0),l=Math.sin(s||0),c=r-n,h=a-e;return Math.hypot(Math.max(Math.abs(c*o-h*l)-t,0),Math.max(Math.abs(c*l+h*o)-i,0))}var Kc=(n,e,t)=>n.some(i=>{let s=e-i.x,r=t-i.z;return Math.abs(s*i.right.x+r*i.right.z)<i.w/2&&Math.abs(s*i.up.x+r*i.up.z)<i.h/2});var F0={brick:{dust:6967876,w:[.5,.22,.1,.1,.08]},plaster:{dust:7762026,w:[.3,.15,.25,.2,.1]},concrete:{dust:7105126,w:[.2,.08,.1,.52,.1]}},z0=[8272424,9193010,6959138,9785914],t2=[11116684,9735806,10654584,8947066],n2=[7631469,8420984,6512988],i2=[4864038,3943968,5915696],Ts=1,af=5,s2=4;function As(n,e,t,i,s=.18){let r=new xt(n,e,t),a=r.attributes.position;for(let o=0;o<a.count;o++){let l=Math.sign(a.getX(o)),c=Math.sign(a.getY(o)),h=Math.sign(a.getZ(o)),f=(l+2)*9+(c+2)*3+h+i*31;a.setXYZ(o,a.getX(o)*(1+(D(f,1)-.5)*2*s),a.getY(o)*(1+(D(f,2)-.5)*2*s),a.getZ(o)*(1+(D(f,3)-.5)*2*s))}return r}function ss(n,e,t,i,s,r,a){return n.rotateX(s),n.rotateZ(a),n.rotateY(r),n.translate(e,t,i),n}var Po=(n,e,t)=>n[Math.floor(D(e,t)*n.length)%n.length],B0=(n,e,t,i)=>Math.min(n(e,t),n(e-i,t),n(e+i,t),n(e,t-i),n(e,t+i));function r2(n,e,{x:t,z:i,r:s=1.2,len:r=s,yaw:a=0,mix:o="brick",seed:l=1,h:c=s*.34}){let h=F0[o]||F0.brick,f=B0(e,t,i,Math.max(s,r)*.8),u=Math.cos(a),d=Math.sin(a),p=(x,v)=>[t+x*u+v*d,i-x*d+v*u],_=N0(new Js(1,1).deleteAttribute("normal").deleteAttribute("uv")),m=_.attributes.position;for(let x=0;x<m.count;x++){let v=m.getX(x),b=m.getY(x),M=m.getZ(x),w=x+l*17,y=.8+D(w,5)*.35;v*=s*y,M*=r*y,b=b>0?b*c*(.75+D(w,6)*.5):b*.25-.06,m.setXYZ(x,v,b,M)}_.rotateY(a),_.translate(t,f,i),_.computeVertexNormals(),n.push(_,h.dust,{mat:Ts,shade:!1});let g=Math.round(14+14*s*r);for(let x=0;x<g;x++){let v=D(l,x)*6.283,b=Math.pow(D(x,l+1),.6)*1.15,M=Math.cos(v)*b*s,w=Math.sin(v)*b*r,y=b<1?c*(1-b*b)*1.05:0,[S,P]=p(M,w),R=D(x,l+2),N=()=>(D(x,l+3)-.5)*1.1,k=()=>(D(l+4,x)-.5)*1.1,G=D(x,l+5)*6.283,I=b<1?f+y:B0(e,S,P,.15),W=0,q=0;for(;q<4&&R>(W+=h.w[q]);)q++;if(q===0)n.push(ss(As(.28,.09,.13,x+l,.1),S,I+.03,P,N(),G,k()),Po(z0,x,l),{mat:Ts});else if(q===1){let H=.45+D(x,l+6)*.4,ne=.25+D(x,l+7)*.15;n.push(ss(As(H,.22,ne,x+l),S,I+.06,P,N()*.6,G,k()*.6),Po(z0,l,x),{mat:Ts})}else if(q===2){let H=.35+D(x,l+6)*.5,ne=.25+D(x,l+7)*.35;n.push(ss(As(H,.05,ne,x+l,.25),S,I+.03,P,N()*.7,G,k()*.7),Po(t2,x,l),{mat:Ts})}else if(q===3){let H=.28+D(x,l+6)*.35;if(n.push(ss(As(H*1.2,H*.7,H,x+l,.25),S,I+H*.2,P,N()*.5,G,k()*.5),Po(n2,x,l),{mat:Ts}),D(x,l+8)<.45){let ne=new Pn(.018,.018,.8,4);n.push(ss(ne,S,I+H*.45,P,.6+N()*.6,G,k()),5913130,{mat:s2,shade:!1})}}else{let H=1.1+D(x,l+6)*1.1;n.push(ss(As(H,.05,.13,x+l,.05),S,I+.12,P,(D(x,9)-.5)*.3,G,.15+D(l,x+9)*.25),Po(i2,x,l),{mat:af})}}return{y0:f,h:c}}function a2(n,e,t,{x:i,z:s,seed:r=1}){let a=Math.sign(i)||1,o=e(i+a*.5,s),l=[],c=1+Math.floor(D(r,3)*3);for(let h=0;h<c;h++){let f=i+a*(.32+h%2*.6),u=s+Math.floor(h/2)*.6+(D(h,r)-.5)*.1,d=e(f,u);if(n.push(new xt(.58,.02,.58).translate(f,d+.006,u),2827550,{mat:af,shade:!1}),D(r,h+7)<.55){let _=(.18+D(h,r+2)*.25)*(D(h,r+4)<.5?1:-1),m=D(h,r+5)<.5,g=As(.58,.08,.58,r+h,.04);ss(g,f,d+.29*Math.abs(Math.sin(_))+.02,u,m?_:0,(D(r,h)-.5)*.15,m?0:_),n.push(g,11183515,{mat:Ts})}else for(let _ of[-1,1]){let m=_*(.12+D(h+_,r)*.12),g=As(.28,.08,.58,r+h+_,.08);ss(g,f+_*.15,d+.03+.13*Math.abs(Math.sin(m)),u,0,(D(_,r+h)-.5)*.2,-m),n.push(g,10657171,{mat:Ts})}l.push([f,u])}if(D(r,11)<.6){let h=t(i-a*.4,s+.3),f=As(.9,.18,.22,r,.06);ss(f,i-a*(.3+D(r,12)*.25),h+.1,s+.35,0,(D(r,13)-.5)*.6,a*(.25+D(r,14)*.9)),n.push(f,9079948,{mat:Ts}),n.push(new xt(.06,.16,.9).translate(i+a*.02,o-.07,s+.35),2235929,{mat:af,shade:!1})}return l}function o2(n){let e=[];for(let t of n.covers||[])Zc(t)||e.push([t.x,t.z,1.2]);for(let[t,i]of n.barrels||[])e.push([t,i,.7]);for(let[,t,i]of n.props||[])e.push([t,i,.6]);for(let[,t,i]of n.pickups||[])e.push([t,i,.8]);for(let t of Object.values(n.doors||{}))e.push([t.x,t.z,Math.max(t.hx,t.hz)+.5]);for(let t of n.wrecks||[])e.push([t.x,t.z,2.4]);for(let[t,i]of n.fires||[])e.push([t,i,.8]);for(let t of n.decor||[])e.push([t.x,t.z,["lamp","trafficLight","hydrant","tree","deadTree"].includes(t.k)?.3:.9]);for(let t of n.scenery||[])t.solid&&e.push([t.x,t.z,.8]);return n.start&&e.push([n.start.x,n.start.z,1.5]),e}var H0=(n,e,t,i=0)=>n.some(s=>$c(s,e,t,i));function G0(n,e){let t=n.rubble;if(!t)return[];let{b:i,hAt:s,gAt:r,foot:a}=e,o=o2(n),l=e.groundMarks,c=[...i.colliders],h=(n.covers||[]).map(Zc).filter(Boolean).map(m=>[m.x,0,m.z,m.hl,0,m.hw,m.yaw]),f=(m,g,x)=>{let v=o.find(([b,M,w])=>Math.hypot(b-m,M-g)<=w+x);return v?"place "+v.map(b=>+b.toFixed(1)):H0(h,m,g,x)?"couvert":Kc(l,m,g)?"phrase":H0(c,m,g)?"collider":null},u=(m,g,x)=>{let v=f(m,g,x);return v&&p.why.push([+m.toFixed(1),+g.toFixed(1),v]),!v},d=[],p={heaps:0,walks:0,rejected:0,at:[],why:[]};for(let m of t.heaps||[]){let g=m.r??1.2,x=m.len??g,v=m.seed??Math.round(m.x*13+m.z*7);if(!u(m.x,m.z,Math.max(g,x)*.7)){p.rejected++;continue}let{y0:b,h:M}=r2(i,s,{...m,r:g,len:x,seed:v});p.heaps++,p.at.push([+m.x.toFixed(1),+m.z.toFixed(1),+g.toFixed(2)]);let w=m.yaw||0;Math.min(g,x)>=1&&i.colliders.push([m.x,b+M*.3,m.z,g*.62,M*.3,x*.62,w]),a.push({x:m.x,z:m.z,yaw:w,hl:g*1.15,hw:x*1.15,a:.4}),d.push({x:m.x,z:m.z,r:Math.max(g,x)*1.75,tile:0,rot:D(v,21)*6.28});let y=D(v,22)*6.28;d.push({x:m.x+Math.cos(y)*g*1.6,z:m.z+Math.sin(y)*x*1.6,r:1.1+g*.4,tile:1,rot:y}),o.push([m.x,m.z,Math.max(g,x)])}for(let m of t.walks||[]){if(!u(m.x+Math.sign(m.x)*.6,m.z+.3,.7)){p.rejected++;continue}a2(i,s,r,{...m,seed:m.seed??Math.round(m.x*11+m.z*5)}),p.walks++,d.push({x:m.x-Math.sign(m.x)*.2,z:m.z+.4,r:.9,tile:1,rot:m.z})}[...(n.covers||[]).filter(m=>m.type==="car"),...n.wrecks||[]].forEach((m,g)=>{if(D(g,31)<.75){let x=D(31,g)*6.28;d.push({x:m.x+Math.cos(x)*1.4,z:m.z+Math.sin(x)*1.4,r:1.2,tile:2,rot:x})}});for(let m of t.litter||[])d.push({rot:D(m.x,m.z)*6.28,...m});return e.rubbleStats=p,d.filter(m=>!Kc(l,m.x,m.z))}function Rs(n,e,t,{every:i=13,skip:s=.35,seed:r=1,r:a=[.8,.7],mix:o=["brick","plaster","concrete"]}={}){let l=Math.sign(n),c=[];for(let h=e+i*.5,f=0;h<t;h+=i,f++){if(D(f,r)<s)continue;let u=a[0]+D(r,f)*a[1],d=u*(1.2+D(f,r+1)*.6);c.push({x:n-l*u*.55,z:h+(D(f,r+2)-.5)*i*.4,r:u,len:d,yaw:(D(f,r+3)-.5)*.4,mix:o[Math.floor(D(r+4,f)*o.length)%o.length],seed:r*100+f})}return c}function da(n,e,t,{every:i=8,skip:s=.45,seed:r=1}={}){let a=[];for(let o=e+1,l=0;o<t-1.5;o+=i,l++)D(l,r)>=s&&a.push({x:n,z:o+D(r,l)*i*.6,seed:r*100+l});return a}function ur(n,e,t,{every:i=9,seed:s=1}={}){let r=[];for(let a of n)for(let o=e,l=0;o<t;o+=i,l++)D(l,s+a)<.3||r.push({x:a-Math.sign(a)*(.6+D(s,l)*1.2),z:o+D(l,s+7)*i,r:.8+D(l,s)*.6,tile:D(s+3,l)<.6?3:1});return r}function pa(n){let e=[];for(let t of[-1,1])for(let[i,s,r,a]of n)e.push({x0:Math.min(t*i,t*s),x1:Math.max(t*i,t*s),z0:r,z1:a});return{list:e,at:(t,i)=>e.some(s=>t>=s.x0&&t<s.x1&&i>=s.z0&&i<s.z1)}}function ln(n,e){return{rect:(t,i,s,r,a)=>{n.fillStyle=a,n.fillRect(e.x(t),e.z(s),e.s(i-t),e.s(r-s))},line:(t,i,s,r,a,o)=>{n.strokeStyle=o,n.lineWidth=e.s(a),n.beginPath(),n.moveTo(e.x(t),e.z(i)),n.lineTo(e.x(s),e.z(r)),n.stroke()},blob:(t,i,s,r,a)=>{n.fillStyle=a,n.beginPath(),n.ellipse(e.x(t),e.z(i),e.s(s),e.s(r),0,0,6.28),n.fill()}}}var gn=5,Bt=.5,l2=n=>gn*Ot((n-16)/24),V0=(n,e,t)=>n>=t[0]&&n<t[1]&&e>=t[2]&&e<t[3],pi=[-12.5,-4,93,100],Li=[-4,-2.2,97,99.4],jc={van:[1.4,119.8],flare:[-.6,117.6]};function c2(n,e){return e>=58&&e<67&&Math.abs(n)<5.5?gn-(gn-Bt)*Ot((e-58)/9):e>=67&&e<100&&Math.abs(n)<12.5?V0(n,e,Li)?Bt+1.1*(Li[1]-n)/(Li[1]-Li[0]):V0(n,e,pi)?Bt+1.1:Bt:e>=100&&e<114&&Math.abs(n)<3.5?e<103?Bt:Bt+(gn-Bt)*Ot((e-103)/11):null}function h2(n,e){let t=c2(n,e);if(t!==null)return t;let i=l2(e),s=Math.abs(n);return!(e>44.5&&e<55.5&&s<18)&&s>7.5&&e<42&&(i+=(Vn(n*.2,e*.2)-.5)*.9*Ot((s-7.5)/2.5)),s>19&&(i+=Ot((s-19)/9)*(2+Vn(n*.07,e*.07)*4)),e<-8&&(i+=Ot((-8-e)/6)*2.5),i}var di=Bt+1.1,fr={hl:.5,hw:.5,a:0};function u2(n){let e=[];for(let t=-10,i=0;t<41;t+=6.5+D(i,n)*3,i++){let s=n*(8+D(n,i)*.4),r=D(i,n+4)>.82?{k:"deadTree",x:s,z:t,scale:1.1,seed:i,clear:1.8}:{k:"tree",x:s,z:t,scale:.9+D(i,2)*.3,seed:i+(n>0?50:0),clear:1.8};D(i,8)>.5&&(r.then={k:"bush",x:s+n*.9,z:t+2.6,seed:i,clear:1.2}),e.push(r)}return e}var dr=11.5,{list:W0,at:f2}=pa([[5,7.5,-14,44.5],[7.5,17,42,44.5],[5.5,17,55.5,60],[12.5,14.5,60,118]]),X0={id:"l1",thumb:"rue",endText:"Tu as quitt\xE9 la rue",name:"La c\xF4te Marceau",desc:"Une rue en pente, des pillards sur le quai. Le portail au bout.",start:{x:.8,z:-4.5},ambiance:{bg:11186354,fog:[11186354,26,70],hemi:[14081766,4867644,.85],sun:{color:16773340,intensity:2.8,offset:[-9,16,-8],shadow:1},exposure:1},terrain:{x0:-30,x1:30,z0:-16,z1:124,res:.5,curb:.15,autoContact:!0,ground:h2,sidewalk:f2,sidewalks:W0,paintMaterials:(n,e)=>{let{rect:t}=ln(n,e);t(-30,30,-16,124,"#0000ff");for(let i of[-1,1])for(let s=0;s<40;s++){let r=-14+s*3.4+D(s,i)*2,a=i*(8+D(i,s)*2);n.fillStyle="rgba(0,160,120,.7)",n.beginPath(),n.ellipse(e.x(a),e.z(r),e.s(.8+D(s,9)),e.s(.6+D(9,s)),0,0,7),n.fill()}t(-5,5,-16,58,"#ff0000"),t(-18,18,44.5,55.5,"#ff0000"),t(-5.5,5.5,58,67,"#ff0000"),t(-12.5,12.5,67,100,"#ff0000"),t(-3.5,3.5,100,114,"#ff0000"),t(-7,7,114,124,"#ff0000"),t(Li[0],Li[1],Li[2],Li[3],"#00ff00"),t(pi[0],pi[1],pi[2],pi[3],"#00ff00");for(let i of W0)t(i.x0,i.x1,i.z0,i.z1,"#00ff00")},paintMarks:(n,e)=>{let{line:t}=ln(n,e),i="rgba(226,222,208,.78)",s="rgba(214,178,70,.8)";for(let o=-14;o<42;o+=6)t(0,o,0,o+3,.14,i);for(let o of[-1,1])t(o*4.75,-14,o*4.75,43,.1,"rgba(226,222,208,.45)");for(let o of[43.6,56.4])for(let l=-4.4;l<=4.4;l+=1)t(l,o-.9,l,o+.9,.5,i);for(let o of[-1,1])for(let l=46;l<=54;l+=1)t(o*6.2,l,o*8,l,.5,i);t(-4.8,42.3,4.8,42.3,.3,i),t(-5,57.7,5,57.7,.3,i);for(let o=60;o<66;o+=1.6)for(let l of[-1,1])t(l*1.6,o,l*2.6,o+.8,.16,s);for(let o of[-1,1])for(let l=68;l<=92;l+=2.75)t(o*7,l,o*12.3,l,.12,i);for(let o of[-1,1])t(o*7,68,o*7,92,.12,i);for(let o=70;o<98;o+=7)t(0,o,0,o+2.2,.3,i),t(-.5,o+1.6,0,o+2.3,.3,i),t(.5,o+1.6,0,o+2.3,.3,i);for(let o=-2.8;o<=2.8;o+=.7)t(o,103,o+.35,103.6,.25,s);for(let o=105;o<113;o+=1.6)for(let l of[-1,1])t(l*.8,o,l*1.8,o+.8,.16,s);for(let o=115;o<124;o+=4)t(0,o,0,o+2,.14,i);for(let o=0;o<70;o++){let l=(D(o,1)-.5)*10,c=-14+D(1,o)*112;n.fillStyle="rgba(25,24,22,.22)",n.beginPath(),n.ellipse(e.x(l),e.z(c),e.s(.3+D(o,2)),e.s(.2+D(2,o)*.6),D(o,3)*3,0,7),n.fill()}for(let[o,l]of[[1.8,8],[-2,30],[2.2,51],[-6,80],[6,72]])n.fillStyle="rgba(35,35,36,.85)",n.beginPath(),n.arc(e.x(o),e.z(l),e.s(.4),0,7),n.fill(),n.strokeStyle="rgba(90,90,90,.6)",n.lineWidth=1,n.stroke();for(let o=0;o<16;o++){let l=(D(o,7)-.5)*16,c=-10+D(7,o)*108;for(let h=0;h<14;h++){let f=l+(D(o,h)-.5)*3,u=c+(D(h,o)-.5)*2.4,d=D(o+h,5);n.fillStyle=d<.35?"rgba(200,196,184,.5)":d<.75?"rgba(112,90,56,.6)":"rgba(86,92,54,.55)",n.fillRect(e.x(f),e.z(u),e.s(.12+d*.12),e.s(.08+d*.1))}}for(let[o,l,c]of[[2.5,50,1.2],[-1,31,.9],[-3,74,1.4],[5,88,1]])n.fillStyle="rgba(70,14,12,.45)",n.beginPath(),n.ellipse(e.x(o),e.z(l),e.s(c),e.s(c*.6),.4,0,7),n.fill();let r=(o,l,c,h,f,u=.3)=>{let d=n.createLinearGradient(e.x(o),e.z(l),e.x(c),e.z(h));d.addColorStop(0,`rgba(30,27,22,${u})`),d.addColorStop(1,"rgba(30,27,22,0)"),n.fillStyle=d,n.fillRect(Math.min(e.x(o),e.x(c)),Math.min(e.z(l),e.z(h)),Math.abs(e.x(c)-e.x(o))||e.s(f),Math.abs(e.z(h)-e.z(l))||e.s(f))};for(let o of[-1,1]){for(let[l,c]of[[-16,43],[56.5,58]])r(o*5,l,o*4.55,c,0,.32);r(o*12,67,o*11.4,100,0,.38),r(o*5,58,o*4.6,67,0,.35),r(o*3,100,o*2.6,114,0,.35)}let a=(o,l,c,h,f)=>{let u=n.createLinearGradient(0,e.z(c),0,e.z(h));u.addColorStop(0,`rgba(30,27,22,${f})`),u.addColorStop(1,"rgba(30,27,22,0)"),n.fillStyle=u,n.fillRect(e.x(o),Math.min(e.z(c),e.z(h)),e.s(l-o),e.s(Math.abs(h-c)))};a(-12,-5.5,67.1,67.8,.38),a(5.5,12,67.1,67.8,.38),a(-4,-3,99.5,98.8,.38),a(3,12,99.5,98.8,.38),a(-12.5,-4,92.5,91.8,.4);for(let o of X0.covers)o.type==="car"&&o.z>66&&(n.fillStyle="rgba(16,15,14,.35)",n.beginPath(),n.ellipse(e.x(o.x+.4),e.z(o.z+.2),e.s(.5),e.s(.32),.3,0,7),n.fill())}},covers:[{type:"car",model:"car2",x:-3.2,z:9,yaw:1.15},{type:"crate",x:3.2,z:13,stack:2,dx:1.05,yaw:.35},{type:"car",model:"police",x:-2,z:49.6,yaw:.62},{type:"car",model:"car5",x:3.9,z:47.4,yaw:-.38},{type:"concrete",x:-8.4,z:52.2,yaw:.5},{type:"sandbags",x:7.6,z:53.4,len:4,yaw:-.32},{type:"car",model:"car1",x:9.3,z:69.4,yaw:.14},{type:"car",model:"car3",x:-9.3,z:72.1,yaw:Math.PI-.12},{type:"car",model:"car2",x:9,z:77.5,yaw:-.28},{type:"car",model:"car6",x:-8.7,z:83.2,yaw:Math.PI+.32},{type:"car",model:"taxi",x:9.1,z:88.6,yaw:.06},{type:"car",model:"car4",x:-1.2,z:85.8,yaw:.95},{type:"sandbags",x:2.4,z:73.4,len:4,yaw:.42},{type:"concrete",x:-2.8,z:78.8,yaw:-.62},{type:"crate",x:4,z:82.6,stack:2,dx:1.05,yaw:.28},{type:"concrete",x:-5.4,z:90.2,yaw:.3},{type:"car",model:"car8",x:6.6,z:93.4,yaw:-.14},{type:"sandbags",x:-10,z:93.6,len:4,yaw:-.06},{type:"sandbags",x:-6,z:93.7,len:4,yaw:.12}],barrels:[[5.6,16],[.8,53.4],[-5.8,46.2],[1.6,87.6],[4.4,90.9],[-7.6,92.2],[-2,70]],props:[["box",-4,4],["bin",6.2,6],["cone",1.5,11],["cone",2.2,11.6],["tire",-2,20],["box",3,26],["bin",-6.4,30],["cone",.5,36],["box",6.4,40],["tire",1.5,45],["cone",-4,51],["cone",5.2,54.4],["box",-1,62],["cone",2.5,64],["box",6,71],["bin",-11.6,76],["tire",.5,76.5],["box",-6,86],["cone",1,92],["box",11.4,96],["bin",-1.2,98],["box",1.5,106]],bench:{x:0,z:50},grass:{count:90,seed:11,dry:.5,open:.5},pickups:[["shotgun",1.8,5.5],["shells",-6.4,31],["shells",3.6,61.5],["shells",-9.6,80.5],["shells",9.8,97],["ammo",-6.2,8],["ammo",6.3,24],["med",-6.3,36],["ammo",6,50],["ammo",-11.5,56.5],["med",11.3,74.5],["ammo",-11.2,87.5],["ammo",2,96],["lure",4.5,44.3],["lure",-8.5,69.5],["m_barre",-4.5,3],["t_brique",4,12],["t_bouteille",-6.5,27],["t_parpaing",-3,47],["m_batte",11,52],["t_bonbonne",-3,62.5],["t_extincteur",8,84]],graffiti:[{k:"appel.21",x:.6,z:3.4,size:.85,rot:.2},{k:"renonce.21",x:2.3,z:17.6,size:.85,rot:-.3},{k:"appel.23",x:2,z:27,size:.8,rot:.35},{k:"renonce.12",x:-2.1,z:36,size:.72,rot:-.2},{k:"renonce.22",x:-2.4,z:40.2,size:.9,rot:.15},{k:"appel.22",on:"car",x:3.9,z:47.4},{k:"appel.07",x:.2,z:64.4,size:.62,rot:.08},{k:"renonce.26",x:2.8,z:78.4,size:.72,rot:-.35},{k:"appel.09",on:"car",x:-8.7,z:83.2},{k:"renonce.01",x:2,z:92.6,size:.72,rot:.2},{k:"renonce.04",on:"wall",x:7.4,y:1.7,z:99.5,size:.75},{k:"renonce.20",x:0,z:108.4,size:1,rot:-.12}],fires:[[-14.5,50],[11.2,98.5]],doors:{gate:{kit:"slidingGate",x:0,z:102,y:Bt,hx:3.1,hz:.3,h:2.6,slide:[-6.2,0]}},nav:{bounds:[-19,19,-16,116],walkable:[[-9.5,-14,9.5,58],[-16,42,16,58],[-5,58,5,67],[-12,67,12,100],[-3,100,3,114]],blocked:[[-5.6,58,-5,67],[5,58,5.6,67]]},emitters:[{fx:"flareSmoke",rate:22,at:[-.6,gn+.35,117.6]}],script:[{id:"intro",when:{start:!0},do:[{objective:"Monte la c\xF4te, traverse le parking, trouve la sortie."}]},...Ii({id:"E1",triggerZ:14,label:"Ils descendent la c\xF4te",idle:[["walker",3,28],["walker",-3.5,23,1],["walker",6.2,33],["walker",-6.3,37,1],["screamer",.5,44]],spawn:[["bloater",-6,50],["walker",-2,47],["walker",2.5,51],["walker",-4,54,1],["walker",0,56.5],["walker",-13,47.5],["walker",-14.5,50.5,1],["walker",-12,53],["walker",13,48,1],["walker",14.5,51],["walker",12.2,53.6],["walker",4.5,57],["walker",-1.5,60,1]]}),...Ii({id:"E2",triggerZ:70,label:"Pillards sur le quai",objective:"\xC9limine tout le monde sur le quai : le portail s'ouvrira ensuite. Restants : {n}",raiders:[["raider",-10,95],["raider",-6,95],["raider",10.2,93.6]],spawn:[["bloater",4,96],["walker",10.5,97.5],["walker",8.6,98.6,1],["walker",11.2,95.5],["walker",9.5,99.2],["walker",1.5,99],["walker",-1.5,99.4,1]],wave2:{delay:15,toast:"Des renforts descendent la rampe",list:[["walker",-2,55],["walker",2,55.5,1],["walker",0,57],["walker",-3,57.5],["walker",3,57,1],["walker",1,54.5]]}}),{id:"finale",when:{all:[{after:"E2.wave2"},{cleared:"E2"}]},do:[{banner:"Le portail s'ouvre : tiens bon"},{sfx:"groan"},{openDoor:"gate",time:25,countdown:"Ouverture du portail : {s} s"}]},{id:"finale.w1",when:{doorElapsed:["gate",0]},do:[{group:"finale",spawn:[["armored",0,58.5],["walker",-2,55],["walker",2,55.5,1],["walker",0,57],["walker",-3,57.5,1],["walker",3,57],["walker",1,54.5],["walker",-1,56,1],["walker",2.5,58]]},{toast:"Ils descendent la rampe"}]},{id:"finale.w2",when:{doorElapsed:["gate",11]},do:[{group:"finale",spawn:[["walker",-2.5,56],["walker",1.5,55,1],["walker",-.5,58],["walker",3,56.5,1],["walker",-10.5,97.5],["walker",-8,98.2,1]]},{toast:"Encore eux, par la rampe et le quai"}]},{id:"exit",when:{doorOpen:"gate"},do:[{banner:"La sortie est ouverte"},{objective:"Monte la rampe et rejoins le fourgon au fumig\xE8ne rouge."}]},{id:"extract",when:{all:[{after:"exit"},{zone:{z:[117,1/0]}}]},do:[{win:!0}]}],structures:[...[-1,1].flatMap(n=>[[5,5.6,58,67],[12,12.6,66.5,100.1],[5,12.6,66.5,67.1],[3,12.6,99.5,100.1],[3,3.6,100,114]].map(([e,t,i,s])=>({k:"retainingWall",x0:n>0?e:-t,x1:n>0?t:-e,z0:i,z1:s,y0:Bt-.6,y1:gn+.95}))),{k:"box",x:(pi[0]+pi[1])/2,y:(Bt-.3+di)/2,z:92.8,sx:pi[1]-pi[0],sy:di-Bt+.3,sz:.6,color:7828331,collide:!0,mat:1},{k:"box",x:-3.8,y:(Bt-.3+di)/2,z:94.9,sx:.6,sy:di-Bt+.3,sz:4.2,color:7828331,collide:!0,mat:1},{k:"box",x:-3.8,y:(Bt-.3+di)/2,z:99.8,sx:.6,sy:di-Bt+.3,sz:.8,color:7828331,collide:!0,mat:1},{k:"stairs",x0:Li[0],x1:Li[1],z:98.2,depth:2.4,base:Bt,rise:1.1,steps:3},{k:"hazardStripe",x0:pi[0],x1:pi[1],y:di-.06,z:92.49},{k:"bumpers",xs:[-11,-8.5,-6],y:di-.45,z:92.45},...[-1,1].map(n=>({k:"wheelStops",x:n*11.7,z0:69.4,z1:91,step:2.75,y:Bt+.06})),{k:"collider",x:0,y:1.5,z:-9.4,hx:dr+.1,hy:1.5,hz:.5},{k:"warehouse",x0:-12.6,x1:-3.6,z0:99.5,z1:112,y0:gn+.95,h:5.2},{k:"rollerDoor",x:-10.4,y:di,z:99.47},{k:"rollerDoor",x:-6.4,y:di,z:99.47},{k:"container",x:8.6,y:gn+1.3,z:104.2,rotY:.12,color:8010538,rib:6696991},{k:"container",x:7.9,y:gn+1.3,z:108.6,rotY:-.05,color:3100522,rib:2507354},{k:"container",x:9.4,y:gn+3.9,z:104.4,rotY:.12,color:4020800,rib:3296053},...[-6,5.4].map(n=>({k:"box",x:n,y:gn+.5,z:119,sx:.3,sy:1,sz:9,color:9144190,collide:!0,mat:1})),{k:"flare",x:jc.flare[0],y:gn,z:jc.flare[1]}],rubble:{heaps:[...[-9.7,9.7].flatMap((n,e)=>Rs(n,-8,42,{seed:1+e,every:10,skip:.3,r:[.7,.5]})),...[-12,12].flatMap((n,e)=>Rs(n,67,99,{seed:3+e,every:11,skip:.2,r:[.8,.6],mix:["concrete","plaster"]})),{x:.4,z:58.5,r:1.1,len:1.4,yaw:.3,mix:"brick",seed:9},{x:-11.3,z:77.6,r:.9,len:1.3,mix:"concrete",seed:12},{x:11.3,z:74.2,r:.8,len:1.2,mix:"plaster",seed:13}],walks:[-5,5].flatMap((n,e)=>da(n,-12,44,{seed:10+e})),litter:[...ur([-5,5],-12,44,{seed:20}),...ur([-11.5,11.5],68,98,{seed:21,every:11})]},wrecks:[...[-1,1].map(n=>({model:n>0?"car1":"car4",x:n*13.6,z:48.4,yaw:n*.6,roll:.04,sink:.08})),{model:"car8",x:-2.4,z:-7.2,yaw:.35,sink:.08,roll:-.04},{model:"car1",x:3.4,z:-8,yaw:-.5,sink:.1,roll:.06},...[[-3.8,19,"car3",.18,.1],[3.9,23.6,"car6",-.12,0],[-3.5,31.2,"car5",.32,.08],[3.7,37.2,"car2",-.25,.1]].map(([n,e,t,i,s])=>({model:t,x:n,z:e,yaw:-Math.PI/2+i,sink:s,roll:s?.04:0})),{model:"car4",x:jc.van[0],z:jc.van[1],yaw:.28,tint:.85,shadow:!1},{model:"police",x:-3.3,z:122.3,yaw:-.45,tint:.85,shadow:!1}],runs:[...[-1,1].flatMap(n=>[[["metal_fence"],n*12.3,67.2,n*12.3,100,{seg:2.7,y:gn+1.03,seed:2+n}],[["metal_fence_1"],n*5.3,58.3,n*5.3,66.8,{seg:2.7,y:gn+1.03,seed:4+n}],[["metal_fence","metal_fence_1"],n*16.4,44.6,n*16.1,55.4,{seg:2.7,seed:11+n,jitter:.05}],[["picket"],n*9.8,-9,n*9.8,15.5,{seg:2.39,skip:.15,broken:"picket_open",brokenP:.15,jitter:.12,seed:30+n}],[["brick_wall_small"],n*9.9,16.5,n*9.9,41.5,{seg:2,skip:.1,post:"brick_pole",jitter:.03,seed:40+n,step:!0}]]),[["plk_closed","plk_full"],-9.5,-10.2,9.5,-10.2,{seg:3.05,broken:"plk_slanted",brokenP:.2,seed:21}]],decor:[{k:"bench",x:-6.6,z:12,yaw:Math.PI/2,walk:!0,low:.8,foot:fr},{k:"bench",x:6.6,z:27,yaw:-Math.PI/2,walk:!0,low:.8,foot:fr},{k:"dumpster",x:-9,z:5,yaw:Math.PI/2,low:1},{k:"trashBags",x:-8.7,z:7.5,low:.6,seed:1,foot:fr},{k:"dumpster",x:9,z:34.5,yaw:Math.PI/2,color:5916214,low:1},{k:"trashBags",x:8.7,z:32,low:.6,seed:2,foot:fr},{k:"tires",x:11,z:72,y:Bt},{k:"trashBags",x:-11.3,z:69,y:Bt,seed:3},{k:"trashBags",x:11.5,z:92,y:Bt,seed:4},{k:"dumpster",x:-10.9,z:98.5,y:di,color:5916214},...[["wood_broken",-7.6,3.2,-.3,fr],["wood_broken2",8.4,11.2,-.8,fr],["wood_pile",7.8,26,1.1,fr],["plk_slab",10.6,71,.4],["plk_slab",-11.6,97.5,Math.PI/2],["wood_pile",-6.4,64.2,.3],["dry_wall",8.2,61.5,.7],["dry_half",-7.4,58.8,-.5]].map(([n,e,t,i,s])=>({psx:n,x:e,z:t,yaw:i,foot:s})),...[-1,1].map(n=>({k:"barricade",x:n*13.2,z:52.6,yaw:Math.PI/2+n*.4})),...[-1,1].flatMap(n=>[...[-12,1,14,27,40].map(e=>({k:"lamp",x:n*6.9,z:e+(n>0?6:0),dir:-n,walk:!0})),{k:"trafficLight",x:n*6.8,z:n>0?44:56,dir:-n,walk:!0},{k:"hydrant",x:n*6,z:15+n*3,walk:!0},...u2(n),...[61,70,79,88,97,106,115].map(e=>({k:"tree",x:n*13.5,z:e+(n>0?4:0),y:gn,scale:.7,seed:e+n*3}))]),...[[-6.5,75],[6.5,86],[2.7,109]].map(([n,e])=>({k:"lamp",x:n,z:e,dir:n<0?1:-1,walk:!0}))],build({b:n,gAt:e}){let t=3;for(let i of[-1,1]){let s=-16;for(;s<42;){let r=Math.min(42-s,4+D(t,i)*2.5);42-s-r<3&&(r=42-s);let a=e(i*dr,s),o=e(i*dr,s+r),l=Math.min(a,o)-.3;Co(n,{x0:i>0?dr:-dr-7,x1:i>0?dr+7:-dr,z0:s,z1:s+r,y0:l,h:6.5+D(i,t)*7,side:i,seed:t++,shop:Math.abs(o-a)<.8&&D(t,5)>.35,escape:D(t,2)>.7}),s+=r}for(s=57;s<120;){let r=Math.min(120-s,8+D(t,i)*7);Co(n,{x0:i>0?14.5:-22,x1:i>0?22:-14.5,z0:s,z1:s+r,y0:gn-.3,h:8+D(i,t)*9,side:i,seed:t++,shop:D(t,1)>.4,escape:D(t,3)>.5}),s+=r}}}},q0=X0;var of={asphalt:null,asphalt2:null,grass:null,concrete:null,slabs:null,brick:null,plaster:null,rust:null,stone:null,leaves:null,mud:null,tiles_white:null,asphalt_clean:null,pebbles:null};function lf(n,e,t,i,s,r=4,a=22){for(let o=0;o<i;o++){let l=t()*e,c=r+t()*(a-r),h=t()*e,f=e*(.2+t()*.5);for(let u of[0,-e]){let d=n.createLinearGradient(0,h+u,0,h+u+f);d.addColorStop(0,`rgba(40,34,26,${s})`),d.addColorStop(1,"rgba(40,34,26,0)"),n.fillStyle=d,n.fillRect(l,h+u,c,f)}}}var Lo=n=>fa(n,{repeat:!0});function Y0(n=512){let[e,t]=mn(n),i=Ci(11);t.fillStyle="#e2ded7",t.fillRect(0,0,n,n),ns(t,n,i,40,20,90,.12),ns(t,n,i,16,30,80,.08,!1);for(let s=0;s<4;s++)t.fillStyle="rgba(60,55,48,.22)",t.fillRect(0,s*n/4,n,2),t.fillStyle="rgba(255,255,255,.12)",t.fillRect(0,s*n/4+2,n,1);for(let s=0;s<2;s++)t.fillStyle="rgba(60,55,48,.16)",t.fillRect(s*n/2,0,2,n);for(let s=0;s<4;s++)for(let r=0;r<4;r++)t.fillStyle="rgba(30,28,25,.5)",t.beginPath(),t.arc(n/8+s*n/4,n/8+r*n/4,2.4,0,7),t.fill();for(let s=0;s<500;s++)t.fillStyle=`rgba(50,48,44,${.15+i()*.3})`,t.beginPath(),t.arc(i()*n,i()*n,.6+i()*1.6,0,7),t.fill();return lf(t,n,i,10,.13),Pi(t,n,n,i,.1,9e3),Lo(e)}function Z0(n=512){let[e,t]=mn(n),i=Ci(23),s=24,r=8,a=n/s,o=n/r;t.fillStyle="#ece8e2",t.fillRect(0,0,n,n);for(let l=0;l<s;l++){let c=l%2?o/2:0;for(let h=-1;h<=r;h++){let f=150+i()*70|0,u=i()*14|0;t.fillStyle=`rgb(${f+u},${f},${f-u})`,t.fillRect(h*o+c+1.5,l*a+1.5,o-3,a-3),i()<.35&&(t.fillStyle=`rgba(0,0,0,${.08+i()*.12})`,t.fillRect(h*o+c+1.5,l*a+a*.55,o-3,a*.45-1.5))}}return ns(t,n,i,24,30,110,.14),lf(t,n,i,8,.18,8,30),Pi(t,n,n,i,.1,7e3),Lo(e)}function $0(n=512){let[e,t]=mn(n),i=Ci(37);t.fillStyle="#e6e2dc",t.fillRect(0,0,n,n),ns(t,n,i,50,20,120,.1),ns(t,n,i,20,20,70,.07,!1);for(let s=0;s<3;s++){let r=i()*(n-80),a=i()*(n-50),o=40+i()*40,l=24+i()*24;t.fillStyle="rgba(120,70,55,.35)",t.fillRect(r,a,o,l);for(let c=a;c<a+l;c+=7)t.fillStyle="rgba(240,230,220,.35)",t.fillRect(r,c,o,1.5);t.strokeStyle="rgba(70,60,50,.35)",t.lineWidth=1.5,t.strokeRect(r,a,o,l)}t.strokeStyle="rgba(50,45,40,.45)",t.lineWidth=1.1;for(let s=0;s<6;s++){t.beginPath();let r=i()*n,a=i()*n;t.moveTo(r,a);for(let o=0;o<8;o++)r+=(i()-.5)*30,a+=6+i()*14,t.lineTo(r,a);t.stroke()}return lf(t,n,i,12,.16),Pi(t,n,n,i,.08,8e3),Lo(e)}function K0(n=512){let[e,t]=mn(n),i=Ci(51),s=n/16;for(let r=0;r<n;r++){let o=170+(.5+.5*Math.cos(r/s*Math.PI*2))*60|0;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(r,0,1,n)}for(let r=0;r<14;r++){let a=i()*n,o=6+i()*26,l=i()*n,c=n*(.2+i()*.6);for(let h of[0,-n]){let f=t.createLinearGradient(0,l+h,0,l+h+c);f.addColorStop(0,"rgba(120,60,25,.5)"),f.addColorStop(1,"rgba(120,60,25,0)"),t.fillStyle=f,t.fillRect(a,l+h,o,c)}}ns(t,n,i,20,20,80,.12);for(let r=0;r<2;r++)t.fillStyle="rgba(40,40,40,.3)",t.fillRect(0,r*n/2,n,2);return Pi(t,n,n,i,.08,5e3),Lo(e)}function j0(n=512){let[e,t]=mn(n),i=Ci(67);t.fillStyle="#d8d6d0",t.fillRect(0,0,n,n);for(let s=0;s<9e3;s++){let r=120+i()*120|0;t.fillStyle=`rgba(${r},${r},${r-6},.6)`,t.beginPath(),t.arc(i()*n,i()*n,.8+i()*1.6,0,7),t.fill()}return ns(t,n,i,14,30,100,.25),ns(t,n,i,10,20,60,.15,!1),Lo(e)}var Q={generic:0,concrete:1,brick:2,plaster:3,metal:4,none:5,roof:6,stone:7,tile:8};var xa=4,Is=12.5,_a=1.4,ya=2.5,ba=14,yt=-3,oe=-6,Oe=-7.2,Lt=(n,e,t,i,s,r)=>n>=t&&n<i&&e>=s&&e<r,J0=(n,e)=>-4.6+1.2*Vn(n*.45,e*.45),va=(n,e)=>Jc(n,e)??Jc(n-.01,e)??Jc(n,e-.01)??Jc(n-.01,e-.01)??.15*Vn(n*.2,e*.2)*(Lt(n,e,-19,4,-95,-10)||Lt(n,e,-17,4,262,336)?0:1),Jc=(n,e)=>Lt(n,e,-16,-10,-58,-48)?yt*(e+58)/10:Lt(n,e,-16,-10,-48,-10)||Lt(n,e,-20,-8,-10,0)?yt:Lt(n,e,-8,0,-10,0)?yt+(oe-yt)*(n+8)/8:Lt(n,e,0,6,-10,80)||Lt(n,e,6,8,-10,0)?oe:Lt(n,e,6,8,0,3.5)?oe+(Oe-oe)*e/3.5:Lt(n,e,8,10,-10,-1)?J0(n,e)-.6*(e+1)/9+.4:Lt(n,e,6,10,59,92)?oe:Lt(n,e,6,10,92,94.5)?oe+(Oe-oe)*(e-92)/2.5:Lt(n,e,6,8,196,200)?Oe+(oe-Oe)*(e-196)/4:Lt(n,e,6,8,200,203)?oe:Lt(n,e,ya,6,80.1,199.9)?Oe+.95:Lt(n,e,10.01,ba,80.1,199.9)?Oe+.45+.42*Math.min(2.5,n-10)+.5*Vn(n*.7,e*.35):Lt(n,e,6,10,-1,262)?Oe:Lt(n,e,10,18,-10,80)||Lt(n,e,10,18,200,262)?J0(n,e):Lt(n,e,0,6,200,262)||Lt(n,e,-10,0,246,254)||Lt(n,e,-10,-4,254,280)?oe:Lt(n,e,-10,-4,280,292)?oe*(1-(e-280)/12):null,d2=9210500,p2=[[-16.6,-16,-58,-10,yt],[-10,-9.4,-58,-10,yt],[-20.6,-20,-10.6,.6,yt],[-20,-16,-10.6,-10,yt],[-10,10,-10.6,-10,Oe],[-20,0,0,.6,oe],[-.6,0,.6,80.6,oe],[-.6,6,80,80.6,oe],[10,18.6,80,80.6,Oe],[18,18.6,-10.6,80.6,Oe],[10,18.6,-10.6,-10,Oe],[ya-.6,ya,80.6,199.4,Oe],[ba,ba+.6,80.6,199.4,Oe],[-.6,6,199.4,200,Oe],[10,18.6,199.4,200,Oe],[18,18.6,200,262.6,Oe],[-.6,18.6,262,262.6,Oe],[-.6,0,200,246,oe],[-.6,0,254,262,oe],[-10.6,0,245.4,246,oe],[-4,0,254,254.6,oe],[-10.6,-10,246,292,oe],[-4,-3.4,254.6,292,oe]],m2=p2.map(([n,e,t,i,s])=>({k:"retainingWall",x0:n,x1:e,z0:t,z1:i,y0:s-.4,y1:.25,color:n===ya-.6||n===ba?7239036:d2})),Ee=(n,e,t,i,s,r,a,o=!0,l=Q.generic,c=!1)=>({k:"box",x:n,y:e,z:t,sx:i,sy:s,sz:r,color:a,collide:o,mat:l,lit:c}),am=[];for(let n=-8;n<0-.01;n+=.32){let e=va(Math.min(-.01,n+.32),-5)+.04,t=va(n,-5)-.45;am.push(Ee(n+.16,(e+t)/2,-5,.32,e-t,10,12169634,!1,Q.stone))}var Q0=(n,e)=>{let t=[];for(let i=n;i<e-.01;i+=.3){let s=va(7,i),r=va(7,Math.min(i+.3,e-.01)),a=Math.max(s,r)+.03;t.push(Ee(7,(a+Oe-.3)/2,i+.15,2,a-Oe+.3,.3,10130828,!1,Q.stone))}return t.push(Ee(8.02,oe+.4,(n+e)/2,.06,1,e-n,14200864,!1,Q.metal)),t},rs=59,as=92,mr=6.4,No=9.6,cf=2.4,Do=8160392,hf=5923430,em=(n,e)=>{let t=[rs,...e.flatMap(s=>[s-cf/2,s+cf/2]),as],i=[];for(let s=0;s<t.length;s+=2){let r=t[s],a=t[s+1];i.push(Ee(n,oe+1,(r+a)/2,.14,2,a-r,Do,!0,Q.metal),Ee(n,oe+2.5,(r+a)/2,.14,1,a-r,hf,!0,Q.metal))}for(let s of e)i.push(Ee(n,oe+2.6,s,.14,.8,cf,Do,!1,Q.metal));return i},uf=[63,70,77],g2=[...em(mr,uf),...em(No,[]),Ee(8,oe+1.5,rs,No-mr,3,.14,Do,!0,Q.metal),Ee(6.68,oe+1.5,as,.5,3,.14,Do,!0,Q.metal),Ee(9.32,oe+1.5,as,.5,3,.14,Do,!0,Q.metal),Ee(6.72,oe+1.6,75.5,.45,3,.3,hf,!0,Q.metal),Ee(9.28,oe+1.6,75.5,.45,3,.3,hf,!0,Q.metal),...[[60.5,61.6],[65.5,68.2],[72.5,74.8],[79,81],[83.5,86],[88,91]].flatMap(([n,e],t)=>[Ee(mr+.33,oe+.25,(n+e)/2,.5,.5,e-n,t%3?1845850:8002588),Ee(No-.33,oe+.25,(n+e)/2,.5,.5,e-n,t%2?1845850:8002588)]),...uf.map(n=>Ee(8,oe+1.2,n,.06,2.4,.06,11579568,!1,Q.metal))],Cs=(n,e,t,i,s={})=>({k:"neon",x:n,y:t,z:e,rotY:Math.PI/2,wall:i,...s}),x2=[...[-52,-42,-32,-22,-14].map((n,e)=>Cs(-15.6,n,yt+2.6,-16,{r:3,px:-14.2,flicker:e===2})),Cs(-19.6,-5,yt+2.6,-20,{r:3.4,px:-17.5}),...[4,14,24,34,44,54,64,74].map((n,e)=>Cs(.4,n,oe+3,0,{r:3.6,px:2.2,flicker:e%4===1})),Cs(6.62,68,oe+2.6,mr+.07,{r:2.4,a:.5,px:8}),Cs(6.62,85,oe+2.6,mr+.07,{r:2.4,a:.5,px:8,flicker:!0}),...[110,140,170].map((n,e)=>Cs(Is+.5,n,Oe+3.9,Is+1,{r:4.4,a:.6,px:9.8,flicker:e===1})),...[206,222,238,254].map((n,e)=>Cs(.4,n,oe+3,0,{r:3.6,px:2.2,flicker:e===2})),...[250,262,274,286].map(n=>Cs(-9.6,n,oe+2.6,-10,{r:3,px:-7.5}))],om=[],tm=[9073752,7692876,6969930,9732714,6180928,8221800];for(let n=-.6,e=0;n<261;n+=.7,e++){if(n>=59&&n<=94.5)continue;let t=o=>{let l=Math.sin(e*91.7+o*47.3)*43758.5453;return l-Math.floor(l)},i=tm[Math.floor(t(1)*tm.length)],s=Oe+.02+t(2)*.03,r=(t(3)-.5)*(t(4)<.18?.3:.07),a=(o,l,c,h,f=0)=>om.push({k:"box",x:o,y:s+f,z:l,sx:c,sy:.1,sz:.18+t(5)*.05,color:i,collide:!1,mat:Q.concrete,rotY:h});if(!(t(6)<.065))if(t(6)<.18){let o=(t(7)-.5)*.9,l=1.18+o,c=1.18-o;a(8-1.2+l/2-.04,n,l,r+.09),a(8+1.2-c/2+.06,n+(t(8)-.5)*.22,c,r-.05-t(9)*.16,-.015)}else a(8+(t(7)-.5)*.14,n+(t(8)-.5)*.08,2.25+t(9)*.25,r)}var _2=[[-1,59],[94.5,262]].flatMap(([n,e])=>[7.28,8.72].map(t=>Ee(t,Oe+.12,(n+e)/2,.08,.12,e-n,8028294,!1,Q.concrete))),ff=[];for(let[n,e,t]of[[9,-1,59],[9,94.5,262],[7,3.6,59],[7,94.5,195.8],[7,203,262]]){let i=Math.sign(n-8),s=8+i*1.44;ff.push(Ee(n+i*.04,Oe+.1,(e+t)/2,.24,.08,t-e,5001558,!1,Q.concrete),Ee(s,Oe+.34,(e+t)/2,.1,.16,t-e,6186090,!1,Q.concrete),Ee(s+i*.07,Oe+.41,(e+t)/2,.08,.04,t-e,9212568,!1,Q.none));for(let r=e+.6;r<t;r+=2.4)ff.push(Ee(s,Oe+.14,r,.16,.26,.2,3942946,!1))}var Se=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},y2=15789282,b2=2500138,v2=10130826,ni=9062940,ma=2058816,pr=2771610,At=(n,e,t,i,s,r,a=s+2.6,o=1)=>{let l=[],c=n[1]==="x",h=n[0]==="+"?1:-1,f=(u,d,p,_,m,g=.04)=>{let x=e+h*g/2;l.push(c?Ee(x,(d+p)/2,u[0],g,p-d,u[1],_,!1,m):Ee(u[0],(d+p)/2,x,u[1],p-d,g,_,!1,m))};for(let u=t,d=0;u<i-.01;u+=3,d++){let p=Math.min(3,i-u),_=[u+p/2,p],m=Se(d,o),g=.86+.14*Se(d,o+3),x=Math.round(240*g)<<16|Math.round(236*g)<<8|Math.round(226*g*.97);if(f(_,s-.05,s+.15,b2,Q.stone,.06),m<.22){let M=s+.6+Se(d,o+5)*.8,w=M+.5+Se(d,o+6)*.7,y=p*(.35+.3*Se(d,o+7));f(_,s+.15,M,x,Q.tile),f(_,w,a,x,Q.tile),f([u,p/2-y/2].map((S,P)=>P?S:u+(p/2-y/2)/2),M,w,x,Q.tile),f([u+p-(p/2-y/2)/2,p/2-y/2],M,w,x,Q.tile),f(_,M,w,7104608,Q.concrete,.02)}else f(_,s+.15,a,x,Q.tile);f(_,a,a+.22,r,Q.tile,.06);let v=Math.min(.2,a+3.4),b=Se(d,o+15)<.14;v>a+.24&&f(_,a+.22,v,b?v2:x,b?Q.plaster:Q.tile,.03),Se(d,o+9)<.3&&f([u+p*Se(d,o+11),.08+.1*Se(d,o+12)],s+.15,a,6967864,Q.none,.05)}return l},M2=[...At("+x",-16,-58,-48,yt,ni,void 0,31),...At("-x",-10,-58,-48,yt,ni,void 0,32),...At("+x",-10,280,292,oe,pr,void 0,33),...At("-x",-4,280,292,oe,pr,void 0,34),...At("+x",-16,-48,-10,yt,ni,void 0,2),...At("-x",-10,-48,-10,yt,ni,void 0,3),...At("+x",-20,-10,0,yt,ni,void 0,4),...At("+z",-10,-20,-16,yt,ni,void 0,5),...At("+z",-10,-10,-8,yt,ni,void 0,6),...At("-z",0,-20,-8,yt,ni,void 0,7),...At("+z",-10,0,8,oe,ni,void 0,8),...At("+x",0,.6,80,oe,ni,void 0,9),...At("-z",80,0,6,oe,ni,void 0,10),...At("-x",18,-10,80,Oe,ni,oe+2.6,11),...At("+x",0,200,246,oe,ma,void 0,12),...At("+x",0,254,262,oe,ma,void 0,13),...At("-z",262,0,6,oe,ma,void 0,14),...At("-z",262,6,18,Oe,ma,oe+2.6,15),...At("-x",18,200,262,Oe,ma,oe+2.6,16),...At("+z",200,0,6,oe,ma,void 0,17),...At("+x",-10,246,280,oe,pr,void 0,18),...At("-x",-4,254,280,oe,pr,void 0,19),...At("+z",246,-10,0,oe,pr,void 0,20),...At("-z",254,-4,0,oe,pr,void 0,21)],nm=11569722,lm=[],cm=[],Ht=(n,e,t,i,s,r,a,o=!0)=>{let l={"+x":[1,0],"-x":[-1,0],"+z":[0,1],"-z":[0,-1]}[a],c=o?.1:.05;o&&cm.push(l[0]?Ee(e+l[0]*.06,t,i,.05,r+.2,s+.2,nm,!1,Q.metal):Ee(e,t,i+l[1]*.06,s+.2,r+.2,.05,nm,!1,Q.metal)),lm.push({c:n,x:e+l[0]*c,y:t,z:i+l[1]*c,w:s,h:r,face:a})},S2=["poste9","lait","theatre","soleil","dechiree","poste9","plan"];[6,20,27,41,48,62,69].forEach((n,e)=>Ht(S2[e],0,oe+1.9,n,1.47,2.2,"+x"));[13,34,55,76].forEach(n=>Ht("halles",0,oe+2.4,n,2.4,.8,"+x"));[-44,-38,-32,-26,-20,-14].forEach((n,e)=>Ht(["theatre","dechiree","soleil","poste9","lait","dechiree"][e],e%2?-10:-16,yt+1.5,n+e%2*3,1.2,1.8,e%2?"-x":"+x"));Ht("plan",-14,yt+1.5,0,1.2,1.8,"-z");Ht("alarme",-19.9,yt+1.6,-2,1,.25,"+x",!1);Ht("halles",-16,yt+2.2,0,2.4,.8,"-z");Ht("sortie",-7,yt+2.2,0,1.4,.35,"-z",!1);[[208,"secte"],[214,"disparu"],[228,"secte"],[234,"disparu"],[244,"secte"],[258,"dechiree"]].forEach(([n,e])=>Ht(e,0,oe+1.9,n,1.47,2.2,"+x"));[220,240].forEach(n=>Ht("saintclair",0,oe+2.4,n,2.4,.8,"+x"));[[18,212,"secte"],[18,236,"secte"],[18,30,"soleil"],[18,52,"theatre"]].forEach(([n,e,t])=>Ht(t,n,oe+1.9,e,1.47,2.2,"-x"));Ht("poste9",-10,oe+1.5,258,1.2,1.8,"+x");Ht("poste9",-4,oe+1.5,266,1.2,1.8,"-x");Ht("disparu",-10,oe+1.5,272,1.2,1.8,"+x");Ht("sortie",-2,oe+2.2,254,1.4,.35,"-z",!1);Ht("sortie",-4,oe+2.2,276,1.4,.35,"-x",!1);Ht("alarme",0,oe+1.6,250,1,.25,"+x",!1);var E2=[13,34,55,220,240].flatMap((n,e)=>{let t=[Ee(.36,oe+.38,n,.5,.08,2.6,2763310,!0,Q.metal)];for(let i=0;i<5;i++){if(e===1&&i===3||e>=3&&i%2)continue;let s=n-1.04+i*.52,r=e>=3?10127914:15777816;t.push(Ee(.42,oe+.46,s,.42,.05,.44,r),Ee(.16,oe+.72,s,.05,.5,.44,r))}return t}),hm=[],eh={panel:[733,477],end:[1512,288],cab:[10,362],front:[1822,504]},mf=oe+3,um=mf-Oe,im=(n,e,t,i,s,r=!1)=>({img:"rame",x:n,y:(mf+Oe)/2,z:(t+i)/2,w:i-t,h:um,face:e,uv:[eh[s][0],0,eh[s][1],684],flip:r}),w2=[...[[59,61.8,"end",!0],[64.2,68.8,"panel"],[71.2,75.8,"panel",!0],[78.2,83,"panel"],[83,87.6,"panel",!0],[87.6,92,"cab",!0]].map(([n,e,t,i])=>im(mr-.11,"-x",n,e,t,i)),...[[59,61.8,"end"],[61.8,66.4,"panel"],[66.4,71,"panel",!0],[71,75.5,"panel"],[75.5,80.1,"panel",!0],[80.1,84.7,"panel"],[84.7,89.3,"panel",!0],[89.3,92,"cab"]].map(([n,e,t,i])=>im(No+.11,"+x",n,e,t,i)),{img:"rame",x:8,y:(mf+Oe)/2,z:rs-.1,w:3.3,h:um,face:"-z",uv:[eh.front[0],0,eh.front[1],684]}];hm.push(Ee(8,oe+.03,(rs+as)/2,No-mr-.2,.04,as-rs,4869714,!1),...[[7.6,64.5,1.4,.9],[8.5,70.8,1.1,1.8],[7.8,82,1.6,1.2],[8.2,88.5,.9,2.2],[7.2,77.6,.8,.8]].map(([n,e,t,i])=>Ee(n,oe+.055,e,t,.012,i,3803144,!1,Q.none)),...[[6.9,66],[9.1,73],[6.95,84.6],[9.05,89.5]].map(([n,e],t)=>Ee(n,oe+.62,e,.36,.42,.55,[5909018,2241098,3815994,6953514][t],!1)),...[[8.6,61.8],[7.4,67],[8.2,79.8],[7.6,86.8],[8.6,90.6]].map(([n,e])=>Ee(n,oe+1.2,e,.05,2.4,.05,12106940,!1,Q.metal)),Ee(7.05,oe+2.05,(rs+as)/2,.04,.04,as-rs-1,12106940,!1,Q.metal),Ee(8.95,oe+2.05,(rs+as)/2,.04,.04,as-rs-1,12106940,!1,Q.metal),Ee(8.6,oe+.6,81.5,.5,1.2,.05,12106940,!1,Q.metal),...[[7.6,58.6],[8.6,58.8]].map(([n,e])=>Ee(n,oe+2.2,e,.5,.2,.06,16767120,!1,Q.none)));var Oo=[];for(let n=-6,e=0;n<78;n+=6.5,e++)Oo.push({x:11.5+Se(e,41)*2.6,z:n+Se(e,42)*2,r:1.4+Se(e,43)*.9,len:1.8+Se(e,44),yaw:Se(e,45)*3,mix:e%3?"concrete":"plaster",seed:100+e});for(let n=203,e=0;n<260;n+=7,e++)Oo.push({x:11.5+Se(e,51)*2.6,z:n+Se(e,52)*2,r:1.4+Se(e,53)*.9,len:1.8+Se(e,54),yaw:Se(e,55)*3,mix:e%2?"concrete":"plaster",seed:200+e});var T2=[[xa+.03,"+x"],[Is-.03,"-x"]].map(([n,e])=>({img:"tunnel",x:n,face:e,z0:80.7,z1:199.3,y0:Oe-.1,w:6.8,h:5.2,depth:.2,lean:_a})),A2=[Ee(5.72,Oe+.47,140,.56,1.02,118.6,8028294,!1,Q.concrete),Ee(5.96,Oe+.93,140,.06,.12,118.6,12099648,!1,Q.concrete),{k:"collider",x:5.94,y:Oe+.95,z:140,hx:.05,hy:.95,hz:59.4},{k:"collider",x:10.12,y:Oe+.95,z:140,hx:.05,hy:.95,hz:59.4},...[...Array(17)].flatMap((n,e)=>{let t=81.6+e*6.8;return[[xa,-1],[Is,1]].flatMap(([i,s])=>[{...Ee(i+s*(_a/2-.02),Oe+2.55,t,.18,5.5,.42,9081240,!1,Q.concrete),rotZ:-s*Math.atan(_a/5.2)},Ee(i+s*(_a-.02),Oe+6.3,t,.3,2.2,.42,9081240,!1,Q.concrete)])}),...[...Array(26)].flatMap((n,e)=>{let t=e%2,i=t?-1:1,s=t?Is:xa,r=84+e*4.4+Se(e,121)*1.6,a=Math.floor(Se(e,122)*4),o=(l,c,h,f,u,d,p,_={})=>({...Ee(s-i*_a*Math.max(0,c-u/2)/5.2+i*(l+f/2),Oe+c,h,f,u,d,p,!1,_.mat??Q.metal,_.lit)});return a===0?[o(.1,1.9,r,.34,1.1,.8,6187622),o(.44,1.9,r,.03,.96,.66,7635580),o(.47,2.1,r+.18,.02,.18,.18,14725152,{mat:Q.none}),o(.12,3.6,r,.1,2.4,.1,3817284)]:a===1?[o(.1,2.5,r,.24,.5,.42,9080980),o(.1,2.5,r+.7,.2,.4,.36,6975604),o(.12,1.4,r,.07,1.8,.07,2764080),o(.12,1.4,r+.7,.07,1.8,.07,2764080)]:a===2?[o(.1,2.1,r,.26,.62,.5,2054824),o(.36,2.2,r,.03,.24,.3,15790312,{mat:Q.none}),o(.1,2.75,r,.2,.12,.2,16747056,{mat:Q.none,lit:!0})]:[o(.1,1.7,r,.3,.9,.5,10496544),o(.08,3,r+.1,.05,.4,.7,1454970,{mat:Q.none})]}),...[4.35,4.5,4.62].map((n,e)=>Ee(n,Oe+1.02+e*.02,140,.09,.09,118,[1447962,2237738,3810336][e],!1)),...[...Array(9)].map((n,e)=>({...Ee(e%2?Is-.9:xa+.8,Oe+1.9,90+e*12.3,.06,.06,3.2,1316376,!1),rotX:(e%3-1)*.35,rotY:(Se(e,131)-.5)*.9})),...[104,124,144,164,184].flatMap((n,e)=>[{...Ee(e%2?Is+.42:xa-.42,Oe+2,n,.12,2.2,1.3,1053204,!1,Q.none),rotZ:(e%2?-1:1)*Math.atan(_a/5.2)},Ee(e%2?Is+.7:xa-.7,Oe+3.18,n,.16,.14,1.6,9080980,!1,Q.concrete)]),...[100,125,150,175,195].flatMap(n=>[Ee(10.35,Oe+1.3,n,.08,2.6,.08,2763306,!1,Q.metal),Ee(10.32,Oe+2.5,n,.16,.5,.24,1118481,!1),Ee(10.22,Oe+2.6,n,.04,.12,.12,16719888,!1,Q.none,!0)]),...[-.4,94.8].map(n=>Ee(8,Oe+.3,n,3.6,.6,.2,14200864,!1,Q.metal))];for(let n=84,e=0;n<198;n+=5.6,e++)Oo.push({x:11.75+Se(e,141)*.3,z:n+Se(e,142)*2,r:1.35,len:1.3+Se(e,144)*.6,yaw:(Se(e,145)-.5)*.4,h:.8+Se(e,146)*.5,mix:"concrete",seed:400+e});for(let n=88,e=0;n<196;n+=12,e++)Oo.push({x:4.9,z:n+Se(e,151)*4,r:.8,len:1.3,yaw:0,h:.6,mix:"concrete",seed:440+e});var R2=[{k:"collider",x:6.8,y:Oe+.7,z:152,hx:.8,hy:.7,hz:4},{k:"collider",x:9.6,y:Oe+.6,z:155,hx:.4,hy:.6,hz:3},...[...Array(64)].map((n,e)=>{let t=e%3>0,i=Se(e,201),s=t?148.2+i*7.6:152.2+i*5.6,r=(t?6.55:9.75)+(Se(e,202)-.5)*(t?1.5:.7),a=Se(e,203)<.3,o=Se(e,204);return{...Ee(r,Oe+.12+o*(t?1.1:.9),s,a?1.3:.35+Se(e,205)*.5,a?.2:.2+Se(e,206)*.3,a?1.5:.35+Se(e,207)*.5,[9080724,8028036,10132116,7106934,9720380][e%5],!1,Q.concrete),rotX:(Se(e,208)-.5)*1.1,rotY:Se(e,209)*6.28,rotZ:(Se(e,210)-.5)*1.1}}),...[149.4,151.8,154,156.2].map((n,e)=>({...Ee(6.9+e*.2,Oe+1.1,n,.04,.04,1.6,6965812,!1,Q.none),rotX:.6-e*.4,rotY:e}))],C2=[Ee(3.2,oe+.4,226,1.2,.8,.8,4864554),Ee(3.2,oe+.95,226,1.4,.3,1,3811870),Ee(3.2,oe+1.12,226,1.5,.04,1.1,6951956,!1),...[...Array(12)].map((n,e)=>{let t=e/12*6.283;return Ee(3.2+Math.cos(t)*1.7,oe+.1,226+Math.sin(t)*1.7,.06,.18,.06,16773312,!1,Q.none,!0)}),...[[2.9,225.8],[3.5,226.2],[3.2,226.3]].map(([n,e])=>Ee(n,oe+1.22,e,.05,.16,.05,16773312,!1,Q.none,!0)),...[[2.2,218],[4.2,230],[1.8,238],[4.6,214]].map(([n,e],t)=>Ee(n,oe+.05,e,.9,.1,.7,[3811898,5917232,2767434,4857888][t],!1))],I2=[Ee(-10.05,-2.2,286,.12,.08,12.4,1118481,!1),Ee(-3.95,-2.2,286,.12,.08,12.4,1118481,!1),...[[-8.4,262],[-8.4,272]].flatMap(([n,e])=>[Ee(n,oe+1.6,e,.8,3.2,.8,y2,!0,Q.tile),Ee(n,oe+3.3,e,.86,.2,.86,pr,!1,Q.tile)])],Qc=[[1,24],[1.1,46],[1,68],[-18.5,-2.5],[-11,-28],[6.9,128],[9.1,176],[4.6,221],[1,252],[-5,258]],sm=["fern_02","nettle_plant","weed_plant_02","periwinkle_plant","shrub_02","shrub_03"],th=[];{let n=0,e=(t,i,s)=>th.push({p:s??sm[n%sm.length],x:t,z:i,yaw:Se(n,61)*6.28,s:.7+Se(n++,62)*.5,shadow:!1});for(let t=2;t<79;t+=5+Se(t,63)*6)e(.45,t);for(let t=6;t<58;t+=4+Se(t,64)*5)e(t%2>1?6.3:9.7,t);for(let t=98;t<150;t+=6+Se(t,65)*6)e(9.7,t,"fern_02");for(let t=202;t<261;t+=5+Se(t,66)*6)e(.45,t);for(let[t,i]of[[10.7,36],[11.4,41],[12.4,44],[10.6,46],[13,38],[10.9,30],[12.8,47],[10.6,52],[11.6,56],[10.7,20],[11,12]])e(t,i,n%3?"shrub_04":"nettle_plant");for(let[t,i]of[[-15.5,-40],[-10.5,-22],[-19.5,-9],[-9.5,-1],[-9.5,260],[-4.5,276]])e(t,i,"weed_plant_02")}var P2=[[4.6,9,.3],[4.9,9.7,1.2],[3.8,38,2],[4.4,52,.7],[-18.6,-8.2,.4],[-17.9,-8.8,1.5],[-12.6,-46,.2],[-15.2,-17,2.4],[5,207,.6],[4.5,216.5,1.9],[1.3,240,.9],[-9.2,249,2.6],[-4.8,268,.5]].map(([n,e,t])=>({p:"cardboard_box_01",x:n,z:e,yaw:t})).concat([[7.1,63.5],[8.9,71.5],[7.3,85.2]].map(([n,e],t)=>({p:"vintage_suitcase",x:n,z:e,yaw:t*1.3})),[[-14.8,-34,"trashbag"],[4.7,60.5,"trashbag"],[-19.3,-6.5,"plastic_crate_01"],[1.5,230,"plastic_crate_01"]].map(([n,e,t])=>({p:t,x:n,z:e,yaw:n}))),fm=[];{let n=0,e=(t,i,s)=>fm.push({x:t,z:i,r:s,len:s*(1+Se(n,71)*.6),yaw:Se(n,72)*3,mix:n%3?"concrete":"plaster",seed:300+n++});for(let t=8;t<57;t+=7+Se(t,73)*5)e(t%2>1?6.6:9.4,t,.5+Se(t,74)*.3);for(let t=100;t<195;t+=9+Se(t,75)*7)e(t%2>1?6.6:9.4,t,.5+Se(t,76)*.35);for(let[t,i]of[[.7,17],[.7,39.5],[.8,61],[.7,77],[.7,205],[.8,247],[-15.4,-30],[-10.6,-15],[-19.4,-1.5],[-9.4,266]])e(t,i,.45+Se(n,77)*.25)}var L2=[[2.5,15,3],[3.5,33,0],[2,50,3],[4,64,2],[8,66,2],[8,80,0],[8,110,1],[8,160,0],[2.5,212,3],[3,244,0],[-13,-38,3],[-13,-20,1],[-14,-5,3],[-7,260,3]].map(([n,e,t],i)=>({x:n,z:e,r:.9+Se(i,78)*.6,tile:t,rot:Se(i,79)*6})),df=[[-18.5,-7.5,-67,-58],[-18.5,-16.6,-58,-12],[-9.4,-7.5,-58,-12],[-2.5,-.5,-67,-12],[-16.5,-10.6,266,297.5],[-3.4,3.5,266,297.5],[-10.6,-3.4,292.5,297.5],[-16.5,3.5,318,322],[-16.5,-14.5,297.5,318],[1.5,3.5,297.5,318]].map(([n,e,t,i])=>({x0:n,x1:e,z0:t,z1:i})),ga=[1,.7,.38],ii=(n,e,t,i=0,s={})=>({p:n,x:e,z:t,yaw:i,solid:!0,...s}),N2=[{k:"metroMouth",x0:-16.3,x1:-9.7,z0:-58.4,z1:-47.6},{k:"metroMouth",x0:-10.3,x1:-3.7,z0:279.6,z1:292.6,open:"n"},{k:"facadeZ",x0:-16.5,x1:3.5,z:322,h:9.5},{k:"container",x:-4.4,y:1.3,z:-61.5,rotY:.12,color:9058858,rib:6957600},{k:"container",x:-4.6,y:1.3,z:-58.6,rotY:-.06,color:3099482,rib:2375756}];Ht("metropolitain",-13,2.72,-58.4,5.4,.8,"-z",!1);Ht("consigne",-5.6,1.5,-63.15,2.7,.9,"-z",!1);Ht("metropolitain",-7,2.72,292.6,5.4,.8,"-z",!1);Ht("poste9",-9.2,1.6,321.75,1.47,2.2,"-z",!1);Ht("disparu",-2.4,1.6,321.75,1.2,1.8,"-z",!1);var dm=[...[-8.3,-5.8,-3.2].map((n,e)=>ii(e%2?"concrete_road_barrier":"concrete_road_barrier_02",n,-64.6+e%2*.5,.1*(e-1))),{p:"portable_searchlight",x:-7,z:-65.8,h:.5,yaw:2.9},ii("covered_car",-15.8,-73.5,1.2),ii("utility_box_01",-16.6,-62.5,Math.PI/2),...[[-10.6,-61.6,.4],[-15.2,-60.8,1.1]].map(([n,e,t])=>({p:"vintage_suitcase",x:n,z:e,yaw:t})),{p:"trashbag",x:-9.2,z:-62.2,yaw:1},{p:"trashbag",x:-9.6,z:-62.9,yaw:2.2},{p:"cardboard_box_01",x:-11.4,z:-69,yaw:.6},ii("portable_generator",-12.6,308.5,.6),{p:"portable_searchlight",x:-11.4,z:306.8,h:.5,yaw:3.3},{p:"portable_searchlight",x:.6,z:306.6,h:.5,yaw:2.8},ii("old_military_crate",-13,311,.3),ii("wooden_military_crate",-12.2,312.3,1.2),ii("old_military_crate",.8,309.5,-.4),...[-13.4,-10.8,-3.2,-.6].map((n,e)=>ii(e%2?"concrete_road_barrier":"concrete_road_barrier_02",n,316.6,.08*(e-1.5))),ii("fire_hydrant",-13.6,299),{p:"trashbag",x:2.6,z:301,yaw:1},{p:"trashbag",x:2.9,z:302,yaw:2}],Wn=(n,e,t,i,s,r,a,o,l=Q.concrete)=>({...Ee(n,e,t,i,s,r,a,!1,l),...o}),D2=[Wn(-12.6,.16,-76.6,5.6,.14,.14,3817540,{rotY:.5},Q.metal),Wn(-15.4,.2,-78.1,.7,.14,.34,2764338,{rotY:.5,rotZ:.2},Q.metal),Wn(-17.7,1.1,-82.2,.22,2.6,2.2,9407102,{rotZ:.42,rotY:.2}),Wn(-1.5,.9,-78.4,.2,2.2,2.6,10196619,{rotZ:-.55,rotY:-.15}),Wn(-1.9,.3,-82,.26,.24,3.4,6965812,{rotX:.12,rotY:.4},Q.metal),Wn(-17.2,.25,-70.4,.2,.2,3,4864038,{rotY:.7,rotX:-.1},Q.none),Wn(-3.4,.2,-88,2.8,.16,.2,4864038,{rotY:.6},Q.none),Wn(-14.2,1,320.6,2.4,2.4,.24,10196619,{rotX:.5,rotY:.15}),Wn(1.4,.9,320.4,2.8,2,.24,9407102,{rotX:.6,rotY:-.2}),Wn(-3.6,.45,319.6,2.2,.2,1,11052186,{rotZ:.3,rotY:.4}),Wn(-3.4,.9,319.2,2.2,.7,.05,2764338,{rotZ:.3,rotY:.4},Q.metal),Wn(-15.4,.35,303.4,.12,.12,3.6,5857382,{rotY:.25,rotX:.04},Q.metal),Wn(2.6,.3,311.2,.2,.2,2.8,4864038,{rotY:-.5,rotX:.08},Q.none)],pm=[[-1.7,-.5,-58.8],[-9.6,-7.2,-57.2],[-18.5,-16.4,-57.2],[-16.5,-10.4,292.2],[-3.6,3.5,292.2]],rm=[[-18.5,-.5,-90.8]],mm=n=>n.map(([e,t,i])=>({k:"collider",x:(e+t)/2,y:.65,z:i,hx:(t-e)/2+.2,hy:.65,hz:.3})),gm=n=>n.flatMap(([e,t,i],s)=>{let r=Math.max(1,Math.round((t-e)/1.6));return[...Array(r)].map((a,o)=>({p:(o+s)%2?"concrete_road_barrier":"concrete_road_barrier_02",x:e+(o+.5)*(t-e)/r,z:i+(Se(o,190+s)-.5)*.24,yaw:(Se(o,195+s)-.5)*.24}))});dm.push(...gm(pm));var O2=[[-8.4,-55.4,1.2,1.1,"concrete"],[-17.4,-55.6,.95,1.2,"brick"],[-13.4,290.4,1.5,1.1,"concrete"],[0,290.3,1.8,1.1,"plaster"],[-17.4,-84.6,1.4,2,"plaster"],[-17.5,-69.6,.95,1.4,"brick"],[-1.4,-80.2,1.2,2.2,"brick"],[-1.5,-87.4,1.1,1.6,"plaster"],[-12,-89.6,1.3,1.2,"concrete"],[-5.2,-76.6,.9,1.1,"concrete"],[-15.6,317.4,1.2,1.2,"plaster"],[2.4,317.6,1.3,1.2,"brick"],[-6.6,320.6,1.5,.95,"brick"],[-15.9,299.6,.9,1.3,"plaster"],[2.9,305.6,.9,1.5,"concrete"],[-12.4,296.2,.7,.8,"concrete"]].map(([n,e,t,i,s],r)=>({x:n,z:e,r:t,len:i,mix:s,yaw:Se(r,171)*.6-.3,seed:500+r})),U2=[299.5,303.8,308.2,312.6].map((n,e)=>({x:-14.5,z:n,seed:520+e})),k2=[[-9,-76,1],[-6,-84,3],[-13,-86,0],[-4,-69,2],[-15,-64,3],[-11,-63.5,1],[-6,299,1],[-12,303,3],[0,311,0],[-9,312,2],[-4,317,1],[1,299,3]].map(([n,e,t],i)=>({x:n,z:e,tile:t,r:1.3+Se(i,172)*.8})),xm=[...[[-17.9,-88],[-17.6,-79.6],[-17.9,-73.4],[-1.2,-84],[-1.1,-75.4],[-13.4,-83.6],[-6.4,-89],[-9.8,-84.2],[-17.6,-60.4],[-1.4,-66],[-16.8,-58.8],[-9.2,-58.9],[-16,294.6],[2.9,298.4],[-15.9,306.4],[3,308.6],[-15.8,312.4],[-10.8,319.4],[-1.2,319],[-9.6,316.2],[2.8,314.6],[-12.8,293.6],[-1.2,293.4],[-6,303.2]].map(([n,e],t)=>({p:["shrub_04","nettle_plant","shrub_04","fern_02"][t%4],x:n,z:e,yaw:Se(t,181)*6.28,s:.9+Se(t,182)*.7,shadow:!1})),ii("sofa_02",-14.6,-88.2,.5),ii("dead_tree_trunk",-4.2,-84.2,.9),{p:"old_tyre",x:-9.4,z:-86.4,yaw:1},{p:"metal_trash_can",x:-16.4,z:-66.6,yaw:2},{p:"plastic_monobloc_chair_01",x:-13.4,z:-87.4,yaw:2.4},ii("sofa_02",-13.2,319.8,3.3),{p:"old_tyre",x:-2.4,z:314.8,yaw:.4},{p:"metal_trash_can",x:-15.6,z:309.8,yaw:1},{p:"wheelchair_01",x:-7.8,z:297.6,yaw:.8}];th.push(...xm.filter(n=>n.shadow===!1));var pf=[],_m=[],F2=[13662288,14715488,12085320,15243888,11040864];Qc.forEach(([n,e],t)=>{let i=va(n,e)+(df.some(s=>n>=s.x0&&n<s.x1&&e>=s.z0&&e<s.z1)?.14:0);for(let s=0;s<13;s++){let r=s/13*6.283+Se(s,191+t)*.35,a=.44+Se(s,192+t)*(s%4?.14:.5),o=s%5===0?.11:0;pf.push({...Ee(n+Math.cos(r)*a,i+.05+o,e+Math.sin(r)*a,.23,.09,.115,F2[(s+t)%5],!1,Q.concrete),rotY:-r+1.57+(Se(s,193+t)-.5)*.7,rotZ:(Se(s,194+t)-.5)*(o?.1:.35)})}for(let s=0;s<3;s++){let r=Se(s,195+t)*6.283;pf.push({...Ee(n+Math.cos(r)*.95,i+.05+s*.05,e+Math.sin(r)*.95,.55+Se(s,196+t)*.35,.05,.11,s%2?11569760:6967864,!1,Q.none),rotY:1.57-r+(s-1)*.5,rotZ:.05})}for(let s=0;s<5;s++){let r=s/5*6.283+t,a=.78+Se(s,197+t)*.35;_m.push({p:s%2?"grass_dry":"grass_medium_02",x:n+Math.cos(r)*a,z:e+Math.sin(r)*a,v:[3,4,0][s%3],h:.7+Se(s,198+t)*.5,yaw:r*3,shadow:!1})}});var z2=[{k:"poste9.21",x:-6.2,z:-73.6,size:.85,rot:.12},{k:"renonce.23",x:-12.4,z:-74.4,size:.72,rot:-.1},{k:"renonce.24",x:-13,z:-44,size:.58,rot:.15},{k:"appel.26",x:-13,z:-23.5,size:.62,rot:-.2},{k:"passagers.22",x:-14.2,z:-7.4,size:.55,rot:.1},{k:"renonce.25",x:2.7,z:19,size:.6,rot:.12},{k:"appel.25",x:2.8,z:36,size:.6,rot:-.15},{k:"passagers.25",x:2.8,z:55.6,size:.75,rot:.2},{k:"passagers.21",x:2.8,z:74.4,size:.65,rot:-.12},{k:"coutume.22",x:2.6,z:46.4,size:.6,rot:.1},{k:"passagers.23",on:"wall",x:11.3,y:1.6,z:199.38,size:.5},{k:"secte.21",x:2.8,z:208.4,size:.6,rot:.15},{k:"secte.22",x:3,z:231.8,size:.58,rot:-.12},{k:"secte.23",x:2.8,z:243.5,size:.7,rot:.2},{k:"secte.24",x:3,z:256.2,size:.62,rot:-.1},{k:"passagers.24",x:-7,z:259.4,size:.58,rot:.1},{k:"coutume.24",x:-6.4,z:274.6,size:.58,rot:.14},{k:"poste9.12",x:-6.8,z:306.8,size:.85,rot:-.1},{k:"poste9.20",on:"wall",x:-6.5,y:4.3,z:321.95,size:.85}],Rt={id:"essai-metro",thumb:"metro",name:"Le m\xE9tro",desc:"Couloir, quai de 80 m, rame, tunnel, station de la secte, sortie du Poste 9.",endText:"Tu es sorti du m\xE9tro",start:{x:-9,z:-80,yaw:0},mask:{radius:0,floor:.7,keep:.22,cut:2.6},vision:{shade:1,enemies:"show"},tallCover:!0,camZones:[{x:[.2,6.2],z:[-9,80],k:1.25,dx:1.5},{x:[.2,8],z:[200,262],k:1.25,dx:1.5},{x:[6,10],z:[94,199],k:1.35,dx:-.9}],ambiance:{bg:461330,fog:[461330,14,40],hemi:[5925008,920592,.95],sun:{color:10466559,intensity:.9,offset:[8,18,-3],shadow:.85},exposure:1.2,roofShade:.55,sound:"amb_metro",night:{fireGlow:{r:4.5,a:.9},lamp:[.75,.9,1],poolRadius:4,poolStrength:.75,halo:1.4,heroLight:{intensity:3,distance:5,color:16767400},torch:{intensity:46,distance:16,angle:.5,penumbra:.55}}},terrain:{x0:-26,x1:22,z0:-92,z1:340,res:.5,slice:48,curb:.14,sidewalk:(n,e)=>df.some(t=>n>=t.x0&&n<t.x1&&e>=t.z0&&e<t.z1),sidewalks:df,autoContact:!0,ground:va,asphalt:"asphalt_clean",concrete:"pebbles",relief:.05,grit:.08,paintMaterials:(n,e)=>{let{rect:t}=ln(n,e);t(-26,22,-92,340,"#0000ff");for(let[i,s,r,a]of[[6,10,59,92],[6,10,-1,262]])t(i,s,r,a,"#00ff00");for(let[i,s,r,a]of[[-16,-10,-58,-10],[-20,0,-10,0],[-10,0,246,254],[-10,-4,254,292],[0,6,-10,80],[0,6,200,262],[6,8,-10,0]])t(i,s,r,a,"#ff0000");t(ya-.6,6,80,200,"#ff0000"),t(10,ba+.6,80,200,"#ff0000"),t(-19,0,-92,-58,"#ff0000"),t(-19,-16.3,-58,-12,"#ff0000"),t(-9.7,0,-58,-12,"#ff0000"),t(-17,4,292,324,"#ff0000"),t(-17,-10.3,264,292,"#ff0000"),t(-3.7,4,264,292,"#ff0000")},paintMarks:(n,e)=>{let{line:t}=ln(n,e),{rect:i,blob:s}=ln(n,e);for(let[o,l,c,h]of[[-16,-10,-48,-10],[-20,-8,-10,0],[-10,0,246,254],[-10,-4,254,280]])i(o,l,c,h,"rgba(14,14,18,.32)");for(let o of[-52,-42,-32,-22,-14])s(-14.4,o,.5,1.6,"rgba(170,190,210,.16)");for(let o of[4,14,24,34,44,54,64,74,206,222,238,254])s(1.6,o,.7,2,"rgba(170,190,210,.12)");for(let[o,l]of[[-10,80],[200,262]])t(5.4,o,5.4,l,.4,"rgba(150,150,140,.9)"),t(5.82,o,5.82,l,.36,"rgba(235,235,225,.95)");for(let o=-90;o<-72;o+=5)t(-7.6,o,-7.6,o+2.4,.13,"rgba(226,222,208,.6)");for(let o=-15.6;o<-3;o+=1.1)t(o,-71,o,-68,.55,"rgba(226,222,208,.55)");for(let o=-12.6;o<0;o+=1.1)t(o,298.2,o,301.2,.55,"rgba(226,222,208,.55)");i(ya-.6,6,80.6,199.4,"rgba(112,118,124,.5)"),i(10,ba+.6,80.6,199.4,"rgba(96,101,107,.55)");for(let o=-.5,l=0;o<261;o+=1.1,l++)(o<58||o>95)&&s(8+(Se(l,161)-.5)*.7,o,.25+Se(l,162)*.4,.6+Se(l,163)*.9,`rgba(10,11,13,${.12+Se(l,164)*.22})`);let r=0,a=()=>Se(r++,77);for(let[o,l,c,h]of[[-12.5,-36,1.4,2.6],[-14,-18,.9,1.5],[-15,-4,1.6,1],[2.5,18,1.2,2.4],[3.6,47,.9,1.8],[2,66,1.5,1.1],[7.6,120,1.2,3.5],[8.4,160,1,2.6],[8,184,1.3,4],[2.5,250,1.3,2],[-7,264,1.5,2.6]])s(o,l,c*.8,h*.8,"rgba(8,10,16,.32)"),s(o+c*.2,l-h*.25,c*.4,h*.3,"rgba(120,140,170,.14)");for(let[o,l,c]of[[-15.7,-48,-10],[-10.3,-48,-10],[.3,0,80],[.3,200,262],[-9.7,246,280],[-4.3,254,280]])for(let h=l;h<c;h+=.35+a()*1.4){let f=o+(o<-9.9&&o>-10.5||o<-4&&o>-4.5?-1:1)*a()*.6,u=.06+a()*.1;i(f,f+u,h,h+u*.6,`rgba(230,226,214,${.5+a()*.4})`)}n.save();for(let o=0;o<160;o++){let l=[[-15.5,-10.5,-48,-10],[-19.5,-8.5,-9.5,-.5],[.4,5,-9,79],[6.4,9.6,59.5,91.5],[.4,5,201,261],[-9.5,-4.5,247,280],[6.4,9.6,95,196]][o%7],c=l[0]+a()*(l[1]-l[0]),h=l[2]+a()*(l[3]-l[2]),f=.15+a()*.25;n.translate(e.x(c),e.z(h)),n.rotate(a()*6.28),n.fillStyle=["rgba(220,214,196,.8)","rgba(200,190,160,.7)","rgba(180,40,30,.7)","rgba(40,80,160,.7)","rgba(230,230,230,.8)"][o%5],n.fillRect(-e.s(f)/2,-e.s(f*.7)/2,e.s(f),e.s(f*.7)),n.setTransform(1,0,0,1,0,0)}for(let[o,l,c]of[[2.2,9,"#c8402a"],[1.4,29.5,"#2a5aa8"],[3,50.5,"#e8d040"],[-13,-26,"#5b2a7a"],[2,246,"#120808"]])n.translate(e.x(o),e.z(l)),n.rotate(a()*6.28),n.fillStyle=c,n.globalAlpha=.85,n.fillRect(-e.s(.5),-e.s(.75),e.s(1),e.s(1.5)),n.setTransform(1,0,0,1,0,0);n.restore(),n.lineCap="round";for(let o=0;o<90;o++){let l=[[.5,5,-9,79],[-15.5,-10.5,-47,-11],[.5,5,201,261],[-19.5,-8.5,-9.5,-.5],[-9.5,-4.5,247,279]][o%5],c=l[0]+a()*(l[1]-l[0]),h=l[2]+a()*(l[3]-l[2]);n.strokeStyle=`rgba(10,10,10,${.35+a()*.3})`,n.lineWidth=e.s(.02+a()*.03),n.beginPath(),n.moveTo(e.x(c),e.z(h));for(let f=0;f<4+a()*5;f++)c+=(a()-.5)*.9,h+=(a()-.5)*.9,n.lineTo(e.x(c),e.z(h));n.stroke()}for(let o=0;o<40;o++){let l=[[.5,5,-9,79],[.5,5,201,261],[-15.5,-10.5,-47,-11]][o%3];s(l[0]+a()*(l[1]-l[0]),l[2]+a()*(l[3]-l[2]),.3+a()*.7,.3+a()*.6,`rgba(12,10,8,${.25+a()*.3})`)}for(let[o,l]of Qc)s(o,l,1,1,"rgba(8,6,4,.55)");for(let[o,l,c,h]of[[5,63,.8,1.6],[4.2,70.5,1.2,.7],[7.8,74,.5,1.4],[3.2,226,2.1,2.1]])s(o,l,c,h,"rgba(70,8,8,.55)")},paintGrowth:(n,e)=>{let{rect:t}=ln(n,e);n.globalAlpha=.3,n.globalAlpha=.12,t(6,10,-1,59,"#663300"),t(6,10,200,262,"#663300"),n.globalAlpha=.85,t(10,18,-10,80,"#335522"),t(10,18,200,262,"#335522");let{blob:i}=ln(n,e),s=0,r=()=>Se(s++,91),a=[[-16,-10,-48,-10],[-20,-8,-10,0],[0,5.3,-10,80],[0,5.3,200,262],[-10,0,246,254],[-10,-4,254,280],[-18.5,-.5,-90,-58],[-16.5,3.5,293,320]];for(let[l,c,h,f]of a){let u=Math.round((c-l)*(f-h)/(h===-90||h===293?16:5));for(let d=0;d<u;d++){let p=r()<.55,_=p?r()<.5?l+r()*.9:c-r()*.9:l+r()*(c-l),m=h+r()*(f-h);n.globalAlpha=.25+r()*.5,i(_,m,.4+r()*1.4,.5+r()*2,r()<.93?"#00ff00":"#ff0000")}}for(let[l,c,h,f,u,d]of[[6.2,9.8,2,58,46,.5],[6.2,9.8,95,150,34,.6],[6.2,9.8,150,199,14,.9],[6.2,9.8,201,261,34,.5],[0,5.3,2,79,26,.85],[0,5.3,201,261,18,.85],[-16,-10,-47,-11,12,.95],[-18.5,-.5,-90,-60,14,.4],[-16.5,3.5,294,317,10,.5]])for(let p=0;p<u;p++){let _=r()<d,m=_?r()<.5?l+r()*.5:c-r()*.5:l+r()*(c-l),g=h+r()*(f-h);n.globalAlpha=.45+r()*.5;for(let x=0;x<3;x++)i(m+(r()-.5)*.7,g+(r()-.5)*1.1,.2+r()*.45,.3+r()*.75,"#0000ff")}let o=(l,c,h=1,f=.75)=>{for(let u=0;u<4;u++)n.globalAlpha=f+r()*(1-f),i(l+(r()-.5)*.9*h,c+(r()-.5)*1.2*h,(.25+r()*.4)*h,(.35+r()*.6)*h,"#0000ff")};for(let[l,c,h,f,u,d,p]of[[-16,-10,-48,-11,34,.85,.8],[-20,-8,-10,0,16,.8,.8],[0,5.2,-9,80,60,.75,.8],[0,5.2,200,262,44,.75,.8],[-10,0,246,254,12,.8,.8],[-10,-4,254,280,20,.85,.8],[-18.5,-.5,-91,-66,40,.35,1.1],[-18.5,-7.5,-67,-58,26,.4,1.1],[-7.8,-2.2,-58,-13,40,.5,1.2],[-18.5,-16.6,-58,-12,20,.5,1],[-2.5,-.5,-67,-12,26,.5,1],[-16.5,3.5,293,321,70,.35,1.2],[-16.5,-10.6,266,293,20,.5,1.1],[-3.4,3.5,266,293,20,.5,1.1]])for(let _=0;_<u;_++){let m=r()<d;o(m?r()<.5?l+r()*.4:c-r()*.4:l+r()*(c-l),h+r()*(f-h),p)}for(let l of th)o(l.x,l.z,.9,.85);for(let[l,c]of Qc)n.globalAlpha=.7,i(l,c,1.3,1.3,"#00ff00"),o(l+.8,c+.4,.7),o(l-.5,c-.8,.7);n.globalAlpha=1}},glows:[{x:11.2,z:40,r:4.5,color:[.55,.65,1],a:.8},...[100,125,150,175,195].map(n=>({x:9.6,z:n,r:1.6,color:[1,.15,.1],a:.8})),{x:-6.5,z:313.5,r:3.4,color:[1,.2,.15],a:.9},{x:-11,z:303,r:3,color:[1,.95,.8],a:.6},{x:0,z:303,r:3,color:[1,.95,.8],a:.6},...[[1.5,218],[3,226],[1.2,233],[4,238]].map(([n,e])=>({x:n,z:e,r:1.8,color:[1,.6,.25],a:.8}))],nav:{bounds:[-24,20,-90,332],walkable:[[-18.2,-90,-.8,-65],[-18.2,-65.2,-8.8,-58],[-15.6,-58,-10.4,-9.5],[-19.6,-9.6,-8,-.4],[-8.2,-9.6,.4,-.4],[.4,-9.6,5.4,79.6],[5.4,-9.6,7.9,3.9],[6.2,3.6,9.8,58.6],[7,59.4,9,91.6],...uf.map(n=>[5.4,n-1.2,7,n+1.2]),[6.2,91,9.8,95],[6.2,94,9.8,196.2],[6.2,195.8,7.9,202.9],[5.4,200.4,7.9,202.9],[.4,200.4,5.4,261.6],[-9.6,246.4,.4,253.6],[-9.6,253,-4.4,296],[-16.2,293,3.2,317]]},structures:[...m2,...am,...Q0(0,3.5),...Q0(196,200),...[[3.5,59],[203,262]].map(([n,e])=>Ee(5.75,(oe-.02+Oe-.1)/2,(n+e)/2,.5,oe-.02-Oe+.1,e-n,11578016,!1,Q.stone)),...N2,Ee(-13,.04,-58.1,6.5,.22,.3,12169634,!1,Q.stone),Ee(-7,.04,292.4,6.5,.22,.35,12169634,!1,Q.stone),{k:"flare",x:-6.5,y:0,z:313.5},...g2,...x2,...om,..._2,...ff,...D2,...mm(pm),...pf,...M2,...cm,...E2,...hm,...A2,...C2,...I2,{k:"stairsZ",x0:-16,x1:-10,z0:-58,z1:-48},{k:"stairsZ",x0:-10,x1:-4,z0:280,z1:292,color:5527902,nose:14200864,mat:Q.metal},Ee(-10.2,-3,286,.3,1,12.4,4868682),Ee(-3.8,-3,286,.3,1,12.4,4868682),...[[-20,-17.5],[-15.5,-12.5],[-10.5,-8]].map(([n,e])=>Ee((n+e)/2,yt+.5,-5,e-n,1,.5,5921370,!0,Q.metal)),Ee(-19,yt+1.3,-7.5,2,2.6,3,6969930),...[[7,-3,1.6],[8.6,-5,2],[7.6,-7.5,2.2],[9,-2.2,1.2]].map(([n,e,t])=>Ee(n,Oe+t/2,e,t*1.4,t,t,7038300,!0,Q.concrete)),...R2,...[[1.4,216],[1.2,224],[1.5,232]].map(([n,e])=>Ee(n,oe+.1,e,1.6,.2,2.2,6961706,!1)),{k:"shadowRoof",x:-13,y:.6,z:-34,sx:7.4,sz:48},{k:"shadowRoof",x:-1,y:.6,z:35,sx:40,sz:91.4},{k:"shadowRoof",x:8.25,y:.6,z:140,sx:12.7,sz:119},{k:"shadowRoof",x:9,y:.6,z:231,sx:19.4,sz:63.4},{k:"shadowRoof",x:-5.3,y:.6,z:268.7,sx:10.8,sz:47}],posters:lm,skins:w2,reliefWalls:T2,covers:[{type:"concrete",x:-9,z:295.6,yaw:.15},{type:"concrete",x:-4.4,z:296,yaw:-.2},{type:"sandbags",x:-1.5,z:297.5,len:3,yaw:.3},{type:"sandbags",x:-9.2,z:303.6,len:2.4,yaw:0},{type:"sandbags",x:-4.4,z:304,len:3,yaw:0},{type:"sandbags",x:-.8,z:303.8,len:2.5,yaw:-.1}],rubble:{heaps:[...Oo,...fm,...O2],walks:U2,litter:[...L2,...k2]},graffiti:z2,fires:Qc,barrels:[[4.3,27]],scenery:[...th,...P2,...dm,...xm.filter(n=>n.shadow!==!1),..._m],streetRows:[{side:-1,x:18.5,z0:-92,z1:-12,seed:211},{side:1,x:-.5,z0:-92,z1:-12,seed:233},{side:-1,x:16.5,z0:266,z1:322,seed:251},{side:1,x:3.5,z0:266,z1:322,seed:277}],wrecks:[{model:"car5",x:-14.4,z:-83.4,yaw:.5,sink:.14,roll:.05,tint:.28},{model:"car2",x:-9.6,z:319.4,yaw:.25,sink:.12,roll:-.05,tint:.3},{model:"car3",x:-4.6,z:-73,yaw:.9,sink:.08},{model:"taxi",x:-1.2,z:312.4,yaw:.9},{model:"police",x:-11.2,z:313.8,yaw:-.8}],decor:[...[[-16.9,-77.4],[-1.3,-71.4],[2.8,302],[-15.7,315]].map(([n,e],t)=>({k:"deadTree",x:n,z:e,scale:.95,seed:60+t,walk:!0})),...[[-17.4,-86.8],[-2,-74],[-16,301.4],[2.9,312.6],[-8.4,320.6]].map(([n,e],t)=>({k:"bush",x:n,z:e,scale:.8,seed:70+t,walk:!0})),{k:"lamp",x:-9.2,z:-66,dir:-1,walk:!0,color:ga,r:5},{k:"lamp",x:-8,z:-44,dir:1,walk:!0,color:ga,r:5},{k:"lamp",x:-8,z:-24,dir:1,walk:!0,color:ga,r:5},{k:"lamp",x:-15.2,z:305,dir:1,walk:!0,color:ga,r:5},{k:"lamp",x:2.2,z:314,dir:-1,walk:!0,color:ga,r:5},{k:"lamp",x:-12,z:285,dir:-1,walk:!0,color:ga,r:5},{k:"bench",x:-17.6,z:-74,yaw:Math.PI/2,walk:!0},{k:"trafficLight",x:-14.9,z:297,dir:1,walk:!0},{k:"dumpster",x:2.4,z:295.6,yaw:Math.PI/2,walk:!0,low:1}],emitters:[{fx:"flareSmoke",rate:22,at:[-6.5,.35,313.5]}],grass:{count:420,seed:85,dry:.35,open:.3,areas:[[10.4,-9.6,17.6,79.6],[10.4,200.4,17.6,261.6],[6.1,4,6.5,58],[9.5,4,9.9,58],[9.5,96,9.9,150],[.3,.8,.8,79],[.3,200.5,.8,261],[-15.8,-46,-15.4,-12],[7.4,4,8.6,58],[7.4,96,8.6,135],[6.2,201,9.8,261],[5.2,4,5.6,79],[5.2,204,5.6,261],...[1,2,3,4].map(()=>[-18.2,-90,-.8,-66]),[-18.4,-66,-14.5,-59],[-18.4,-66,-14.5,-59],[-2.6,-66,-.7,-14],...[1,2,3,4].map(()=>[-16.2,293,3.2,321]),[-15.8,266,-11,292],[-3,266,3,292],[-10,256,-9.6,279],[-4.4,256,-4,279],[-10.4,-46,-10.1,-12]]},pickups:[["ammo",-12,-40],["shotgun",-3,-2],["m_hache",1,40],["med",2,70],["shells",8,120],["ammo",8,180],["rifle",6.9,201.6],["med",3,210],["rammo",3.4,244],["ammo",-7,270],["rammo",-6,266]],bench:{x:3,z:40},script:[{id:"intro",when:{start:!0},do:[{objective:"Descends dans le m\xE9tro et suis les rails jusqu'\xE0 la station d'apr\xE8s."},{spawn:[["walker",-15,-40],["walker",-11,-34,1],["walker",-15,-27],["walker",-11,-21,1],["walker",-15,-15]],group:"E2a",dormant:!0},{spawn:[["walker",7.4,64],["walker",8.6,67,1],["walker",7.4,72],["walker",8.6,80,1],["walker",7.4,84],["walker",8.6,87,1],["walker",7.4,89],["walker",8.6,90,1]],group:"E4",dormant:!0},{spawn:[...Array(10)].map((n,e)=>["walker",1+e%2*2.5,214+e*2.4,e%2]),group:"E6",dormant:!0},{spawn:[["screamer",3,78]],group:"E3s",dormant:!0},{spawn:[["screamer",3,236]],group:"E6p",dormant:!0},{spawn:[["raider",-9.5,305.5],["raider",-5.2,306],["raider",-1,305.8],["raider",-6.5,309]],group:"E7",dormant:!0}]},{id:"E2b",when:{zone:{z:[-11,1/0]}},do:[{spawn:[["walker",-19,-2],["walker",-17,-1,1],["walker",-14,-1],["walker",-11,-2,1],["walker",-9,-1],["walker",-18,-3,1]],group:"E2b"}]},{id:"E3",when:{zone:{z:[20,80],x:[0,6]}},do:[{banner:"Ils sortent de la rame"},{spawn:[...Array(16)].map((n,e)=>["walker",1+e%4*1.2,72+Math.floor(e/4)*1.6,e%2]).concat([["bloater",2,66]]),group:"E3"},{engage:"E3s"}]},{id:"E3b",when:{after:"E3",delay:14},do:[{toast:"\xC7a monte de la voie"},{spawn:[...Array(14)].map((n,e)=>["walker",7+e%3,8+Math.floor(e/3)*3,e%2]).concat([["leaper",8,30],["leaper",8,44,1]]),group:"E3"}]},{id:"E4",when:{zone:{x:[6.4,9.6],z:[59,92]}},do:[{engage:"E4"},{spawn:[["runner",8,90],["runner",7.6,91],["runner",8.4,89,1],["runner",8,88]],group:"E4"}]},{id:"E5",when:{zone:{z:[95,200],x:[6,10]}},do:[{banner:"Le tunnel"},{spawn:[...Array(16)].map((n,e)=>["walker",6.8+e%3*1.2,172+Math.floor(e/3)*3,e%2]).concat([["runner",8,186],["runner",7,188],["runner",9,190,1],["runner",8,192],["leaper",9.8,116],["leaper",9.8,136,1],["leaper",9.8,156]]),group:"E5"},{spawn:[["walker",7.6,86],["walker",8.4,88,1],["walker",7.6,90],["walker",8.4,84,1],["walker",8,82],["walker",8,80,1]],group:"E5"}]},{id:"E6",when:{zone:{z:[200,262],x:[0,6]}},do:[{banner:"Le camp de la secte"},{engage:"E6p"}]},{id:"E7",when:{zone:{z:[287,1/0],x:[-10,0]}},do:[{engage:"E7"},{banner:"Le Poste 9 tient la sortie"},{objective:"\xC9limine le poste du Poste 9. Restants : {n}",track:"E7"}]},{id:"libre",when:{cleared:"E7"},do:[{banner:"La rue est libre"},{objective:"Rejoins le fumig\xE8ne rouge."}]},{id:"end",when:{all:[{cleared:"E7"},{zone:{z:[311,1/0]}}]},do:[{win:!0}]}]},$T={...Rt,structures:[...Rt.structures,...mm(rm)],scenery:[...Rt.scenery,...gm(rm)]};var xf=-9.5,_f=-144,os=-92,Ye=n=>n+xf,Be=n=>n+_f,gf=n=>({...n,x:Ye(n.x),z:Be(n.z)}),Uo=([n,e,t,...i])=>[n,Ye(e),Be(t),...i],Ma=(n,e)=>{let t=Math.sin(n*127.1+e*311.7)*43758.5453;return t-Math.floor(t)},B2=(n,e)=>{let t=Math.abs(n-xf),i=e-_f,s=1.2*(1-Ot((i-10)/30));return t>14&&(s+=Ot((t-14)/6)*(1.5+Vn(n*.1,e*.1)*3)*Ot((50-i)/8)),i<-8&&(s+=Ot((-8-i)/4)*2),s},{list:H2,at:G2}=pa([[5,8.5,-12,40]]),V2=H2.map(n=>({x0:Ye(n.x0),x1:Ye(n.x1),z0:Be(n.z0),z1:Be(n.z1)})),gr=Rt.terrain,ym=[1,.7,.38],bm=[[-8.2,-7],[8.1,-3],[-8.2,4],[8.2,9.5],[-5.3,13],[-8.1,21],[8.2,18.5],[5.3,25],[-8.2,29],[8.1,33],[-5.2,36.5],[-11.6,41.5],[-11.4,47.5],[11.6,42.5],[11.4,47],[-3.2,41],[6.6,46.2]].map(([n,e],t)=>({p:["shrub_04","nettle_plant","fern_02","weed_plant_02"][t%4],x:Ye(n),z:Be(e),yaw:Ma(t,1)*6.28,s:.9+Ma(t,2)*.6,shadow:!1})),W2=[[-7.9,.5,1.1,1.6,"brick"],[7.8,14.5,1.2,1.9,"plaster"],[-7.8,25.5,1.3,2,"concrete"],[7.9,37,1.1,1.5,"brick"],[-11,50.6,1.3,1.3,"plaster"],[11.2,44.6,1.2,1.4,"concrete"]].map(([n,e,t,i,s],r)=>({x:Ye(n),z:Be(e),r:t,len:i,mix:s,yaw:Ma(r,3)*.6-.3,seed:700+r})),X2=[[1.5,-4,3],[-3,4.5,1],[3,15,0],[-1,23,2],[2.5,31,3],[-5,39.5,1],[6,43,0],[-7,46,3],[0,50.5,2]].map(([n,e,t],i)=>({x:Ye(n),z:Be(e),tile:t,r:1.2+Ma(i,4)*.8})),vm={...Rt,id:"l2",thumb:"metro",name:"Le Poste 9, de nuit",desc:"La rue est barr\xE9e. Passe dessous, par le m\xE9tro.",endText:"Tu es pass\xE9 sous le Poste 9",start:{x:Ye(0),z:Be(-6),yaw:0},chapters:[{name:"Le m\xE9tro",desc:"Niveau 2, depuis la bouche de m\xE9tro",start:{x:-12,z:-69,yaw:0},skip:["intro","E1","E2","sous"],script:[{id:"intro",when:{start:!0},do:[{objective:"La rue est barr\xE9e. Descends dans le m\xE9tro."}]}]}],ambiance:{...Rt.ambiance,sound:"amb_street",sounds:[{z:[-56,286],key:"amb_metro"}]},terrain:{...gr,z0:Be(-12),ground:(n,e)=>e<os?B2(n,e):gr.ground(n,e),sidewalk:(n,e)=>e<os?G2(n-xf,e-_f):gr.sidewalk(n,e),sidewalks:[...V2,...gr.sidewalks],paintMaterials:(n,e)=>{gr.paintMaterials(n,e);let{rect:t}=ln(n,e);t(-26,22,Be(-12),os,"#0000ff"),t(Ye(-8.6),Ye(8.6),Be(-12),Be(40),"#ff0000"),t(Ye(-12.6),Ye(12.6),Be(40),os,"#ff0000")},paintMarks:(n,e)=>{gr.paintMarks(n,e);let{line:t,blob:i}=ln(n,e);for(let a=-10;a<38;a+=6)t(Ye(0),Be(a),Ye(0),Be(a+3),.14,"rgba(226,222,208,.6)");for(let a=-4.4;a<=4.4;a+=1)t(Ye(a),Be(37.4),Ye(a),Be(39.2),.5,"rgba(226,222,208,.6)");n.lineCap="round";let s=0,r=()=>Ma(s++,5);for(let a=0;a<34;a++){let o=Ye((r()-.5)*10),l=Be(-9+r()*60);n.strokeStyle=`rgba(10,10,10,${.35+r()*.3})`,n.lineWidth=e.s(.02+r()*.03),n.beginPath(),n.moveTo(e.x(o),e.z(l));for(let c=0;c<4+r()*5;c++)o+=(r()-.5)*.9,l+=(r()-.5)*.9,n.lineTo(e.x(o),e.z(l));n.stroke()}for(let a=0;a<18;a++)i(Ye((r()-.5)*10),Be(-9+r()*60),.3+r()*.8,.3+r()*.8,`rgba(12,10,8,${.2+r()*.3})`);i(-4.6,-72,.9,1.3,"rgba(70,8,8,.55)"),i(Ye(-2),Be(27),.8,1.4,"rgba(70,8,8,.5)")},paintGrowth:(n,e)=>{gr.paintGrowth(n,e);let{blob:t}=ln(n,e),i=0,s=()=>Ma(i++,6);for(let a=0;a<70;a++){n.globalAlpha=.25+s()*.5;let o=s()<.55;t(Ye(o?(s()<.5?-4.8:4.8)+(s()-.5):(s()-.5)*16),Be(-11+s()*62),.4+s()*1.4,.5+s()*2,"#00ff00")}let r=(a,o,l=1)=>{for(let c=0;c<4;c++)n.globalAlpha=.75+s()*.25,t(a+(s()-.5)*.9*l,o+(s()-.5)*1.2*l,(.25+s()*.4)*l,(.35+s()*.6)*l,"#0000ff")};for(let a=0;a<90;a++){let o=s()<.6,l=s()<.5?-1:1;r(Ye(o?l*(s()<.5?8.2:5.1)+(s()-.5)*.5:(s()-.5)*16),Be(-11+s()*51),1.1)}for(let a=0;a<34;a++)r(Ye((s()-.5)*24),Be(40+s()*12),1.2);for(let a of bm)r(a.x,a.z,.9);n.globalAlpha=1}},nav:{bounds:[-24,20,Be(-12),332],walkable:[[Ye(-8.5),Be(-10),Ye(8.5),Be(42)],[Ye(-12),Be(40),Ye(12),os],[-18.2,os-1,-.8,-89],...Rt.nav.walkable]},streetRows:[{side:-1,x:18.5,z0:Be(-12),z1:Be(40),seed:101},{side:1,x:-.5,z0:Be(-12),z1:Be(40),seed:131},{side:-1,x:22,z0:Be(40),z1:os,seed:161},{side:1,x:3,z0:Be(40),z1:os,seed:191},...Rt.streetRows],runs:[[["plk_closed","plk_full"],Ye(-8.5),Be(-9.5),Ye(8.5),Be(-9.5),{seg:3.05,broken:"plk_slanted",brokenP:.3,seed:7}]],wrecks:[...[{model:"car3",x:-3.6,z:6,yaw:-1.4,sink:.08,roll:.04,tint:.4},{model:"taxi",x:9.5,z:46,yaw:.5},{model:"car5",x:-9.8,z:49.5,yaw:-.4,sink:.1,tint:.35}].map(gf),...Rt.wrecks],decor:[...[...[-6,6,18,30].flatMap((n,e)=>[{k:"lamp",x:-6.9,z:n,dir:1,walk:!0,color:ym,r:5},{k:"lamp",x:6.9,z:n+6,dir:-1,walk:!0,seed:e,color:ym,r:5}]),{k:"dumpster",x:-7.4,z:14,yaw:Math.PI/2,walk:!0,low:1},{k:"trashBags",x:-7.2,z:16.6,seed:2,walk:!0},{k:"trafficLight",x:6.8,z:37,dir:-1,walk:!0},{k:"bench",x:-10,z:44,yaw:0},{k:"bench",x:10,z:48,yaw:Math.PI},{k:"hydrant",x:6,z:24,walk:!0},...[[-8,42],[8,50],[4,41]].map(([n,e],t)=>({k:"deadTree",x:n,z:e,scale:.95,seed:t*7,clear:1.6})),...[[-7.6,10],[7.6,28],[-11.4,44.6],[11.3,50.5]].map(([n,e],t)=>({k:"bush",x:n,z:e,scale:.8,seed:80+t,walk:!0}))].map(gf),...Rt.decor],covers:[...[{type:"car",model:"car6",x:2.8,z:10,yaw:.9},{type:"sandbags",x:-2.5,z:20,len:4,yaw:-.2},{type:"crate",x:3.5,z:27,stack:2,dx:1.05,yaw:.3},{type:"concrete",x:-6.5,z:44.5,yaw:.4},{type:"car",model:"police",x:1.5,z:47,yaw:-.5}].map(gf),{type:"concrete",x:-11.8,z:-81,yaw:.2},{type:"sandbags",x:-6.6,z:-80,len:3,yaw:-.1},{type:"sandbags",x:-6.6,z:-68.6,len:2.6,yaw:.05},{type:"sandbags",x:-3,z:-68.3,len:2.4,yaw:-.1},{type:"concrete",x:-15,z:-67.8,yaw:.1},...Rt.covers],barrels:[[Ye(4.6),Be(18)],[Ye(-1.2),Be(45.5)],[-5,-66.6],...Rt.barrels],props:[["cone",1,4],["cone",1.6,4.5],["bin",-6,22],["box",2,34]].map(Uo),scenery:[...bm,...Rt.scenery],rubble:{heaps:[...W2,...Rt.rubble.heaps],litter:[...X2,...Rt.rubble.litter],walks:[...[-3,9.5,23,34.5].map((n,e)=>({x:Ye(e%2?5:-5),z:Be(n),seed:720+e})),...Rt.rubble.walks]},grass:{...Rt.grass,count:Rt.grass.count+70,areas:[...Rt.grass.areas,...[1,2].map(()=>[Ye(-8.4),Be(-9),Ye(8.4),Be(40)]),[Ye(-12),Be(40),Ye(12),os]]},pickups:[...[["shotgun",1.5,-2],["ammo",-6.5,9],["shells",6.4,31],["med",-9.5,46],["ammo",10.6,43],["lure",6.4,40],["m_planche",-5.5,5.5],["t_pot",5,20],["t_bouteille",-10,46],["m_hache",10,50]].map(Uo),["med",-8.6,-71.2],...Rt.pickups],graffiti:[{k:"poste9.23",x:Ye(-2.3),z:Be(.2),size:.75,rot:.12},{k:"poste9.17",x:Ye(-2.5),z:Be(14.4),size:.85,rot:-.25},{k:"coutume.23",x:Ye(-2.2),z:Be(24.6),size:.95,rot:.3},{k:"coutume.21",x:Ye(-2.6),z:Be(32.2),size:.72,rot:-.18},{k:"poste9.25",x:Ye(0),z:Be(42.6),size:.85,rot:.1},{k:"poste9.10",on:"car",x:Ye(1.5),z:Be(47)},{k:"coutume.06",x:Ye(-5.6),z:Be(48.6),size:.8,rot:.22},{k:"poste9.24",x:-9.5,z:-91,size:.72,rot:.05},{k:"poste9.22",x:-8.4,z:-86.4,size:.8,rot:-.2},{k:"appel.24",x:-9.2,z:-78,size:.72,rot:.15},...Rt.graffiti],fires:[[Ye(-10.5),Be(41)],[Ye(10.5),Be(51)],...Rt.fires],script:[{id:"intro",when:{start:!0},do:[{objective:"Descends la rue jusqu'au barrage du Poste 9."}]},...Ii({id:"E1",triggerZ:Be(12),label:"\xC7a grouille sur la place",idle:[["walker",-2,26],["walker",3,30,1],["walker",-4,34],["screamer",.5,38,1],["armored",2.5,33],["bloater",-6,40]].map(Uo),spawn:[["walker",-9,44],["walker",-6,48,1],["walker",0,50],["walker",6,44],["walker",9,49,1],["walker",3,51],["walker",-2,51,1],["walker",7,51]].map(Uo)}),...Ii({id:"E2",triggerZ:-87,label:"Barrage du Poste 9",objective:"Fais taire le barrage du Poste 9. Restants : {n}",raiders:[["raider",-6.6,-67.2],["raider",-3,-66.9],["raider",-15,-66.4]],wave2:{delay:12,toast:"Ils arrivent dans ton dos",list:[["walker",-3,24],["walker",0,22,1],["walker",3,25],["walker",-1,20]].map(Uo)}}),{id:"sous.barrage",when:{all:[{cleared:"E2"},{after:"E2.wave2"},{zone:{z:[-1/0,-57]}}]},do:[{banner:"La rue est mur\xE9e"},{objective:"Passe dessous : la bouche de m\xE9tro est ouverte."}]},{id:"metro",when:{zone:{z:[-56,1/0]}},do:[{objective:"Suis les rails jusqu'\xE0 la station d'apr\xE8s."}]},...Rt.script.map(n=>n.id==="intro"?{...n,id:"metro.pose",do:n.do.filter(e=>!e.objective)}:n)]};var zo=n=>n<100?5:n<180?14:n<280?20:n<380?6:18,bf=4.8,An=[180,187,189,196],xr=9.5,q2=(n,e)=>e<An[0]?0:Math.abs(n)>xr&&e<An[3]?1:e<An[1]?.48*(e-An[0])/(An[1]-An[0]):e<An[2]?.48:e<An[3]?.48+.52*(e-An[2])/(An[3]-An[2]):e<282?1:1-Ot((e-282)/60),Y2=(n,e)=>Math.abs(n)>xr+.5?0:Ot((e-An[0]+2.5)/2.5)*(1-Ot((e-An[3])/2.5)),Ni=(n,e)=>{let t=Math.abs(n),i=zo(e)+(e>=280&&e<380?4:e<100?3.5:0),s=n*(1-Y2(n,e)),r=.5*Vn(s*.05,e*.04)+.25*Vn(s*.17+9,e*.13)+bf*q2(n,e)+1.4*Ot((e-40)/50)-1.4*Ot((e-380)/40);return t>i+1&&(r+=Ot((t-i-1)/6)*(1.2+Vn(n*.1,e*.1)*2.5)),e<-8&&(r+=Ot((-8-e)/4)*2),r},{list:Mm,at:Z2}=pa([[5,8.5,-12,48],[5,8.5,56,100],[6,10,284,378]]),yf=Ni(0,226),ko=Ni(0,279.5),nh=Ni(0,446),Em=(n,e,t)=>n[Math.floor(D(e,t)*n.length)%n.length],$2=[["grass_medium_02",.35,.6,[2,3,4]],["weed_plant_02",.3,.45,[3,4]],["nettle_plant",.6,1.1,[0,4,5]],["fern_02",.4,.6,[0,1,2,3]],["shrub_03",.8,1.2,[0,1,2,3]],["grass_medium_02",.4,.7,[3,4]]];function Ps(n,e,t,i,s=1){let r=[];for(let a=e,o=0;a<t;a+=.8/s,o++){if(D(o,i)<.15)continue;let[l,c,h,f]=Em($2,o,i+1);r.push({p:l,x:n+(D(o,i+2)-.5)*.9,z:a+D(o,i+3)*.8,v:f[Math.floor(D(o,i+4)*f.length)],h:(c+D(o,i+5)*(h-c))*1.25,yaw:D(o,i+6)*6.28,shadow:h>.7})}return r}function Fo(n,e,t,i,s,r){let a=[];for(let o=0;o<s;o++){let l=n+D(o,r)*(e-n),c=t+D(r,o)*(i-t);a.push({p:D(o,r+9)<.7?"grass_medium_02":"weed_plant_02",x:l,z:c,v:D(o,r+9)<.7?2+o%3:3+o%2,h:.25+D(o,r+3)*.35,yaw:o,shadow:!1})}return a}function Ct(n,e,t,i){let s=[{p:"shrub_02",x:n,z:e,v:i%4,s:.9+D(i,1)*.4,yaw:i,solid:!1}];for(let r=0;r<6;r++){let a=D(r,i)*6.28,o=t*(.4+D(i,r)*.6);s.push({p:r%3?"fern_02":"shrub_03",x:n+Math.cos(a)*o,z:e+Math.sin(a)*o,v:r%4,h:r%3?.45+D(r,i+2)*.25:.7+D(r,i+2)*.4,yaw:a,shadow:!0})}return s}var K2=["trashbag","trashbag","cardboard_box_01","metal_trash_can","old_tyre","cardboard_box_01"];function Ls(n,e,t,i){let s=[];for(let r=0;r<4;r++)s.push({p:Em(K2,r,t),x:n+(D(r,t)-.5)*1.6,z:e+(D(t,r)-.5)*1.6,yaw:D(r,t+1)*6.28});return i&&s.push({p:i,x:n+.8,z:e-.6,yaw:D(t,7)*6.28,solid:!0}),s}var Un=(n,e,t)=>({p:"covered_car",x:n,z:e,yaw:t,solid:!0}),j2=[...[-1,1].flatMap(n=>[...Ps(n*8.3,-10,47,10+n),...Ps(n*8.3,57,99,20+n),...Ps(n*5.2,-10,99,30+n,.6)]),...Fo(-4.5,4.5,-10,99,160,41),Un(-3.4,14,.06),Un(3.6,33,-.08),Un(-3.5,71,3.1),Un(3.3,88,.12),...Ct(-11,52,2.2,3),...Ct(11.5,51,2.5,5),...Ct(7.2,62,1.6,7),...Ls(-7.2,7,11,"sofa_02"),...Ls(7,22,13,"wheelchair_01"),...Ls(-7,40,15),...Ls(7.3,76,17,"vintage_suitcase"),...Ls(-7.1,92,19,"plastic_monobloc_chair_01"),{p:"dead_tree_trunk",x:1.5,z:56,yaw:1.2,solid:!0},{p:"tree_stump_01",x:-12.5,z:49.5,yaw:.3},{p:"dry_branches_medium_01",x:2.6,z:55.4,v:1,yaw:.7},{p:"fire_hydrant",x:6.1,z:18,yaw:1.6},{p:"utility_box_01",x:-8.2,z:27,yaw:1.57,solid:!0},{p:"power_box_01",x:8.3,z:64,yaw:-1.57},...Ct(-10.5,22,1.4,61),...Ct(-10.6,30,1.2,62),...Ct(10.8,36,1.4,63),...Ct(10.9,44,1.2,64),...Ct(-10.2,82,1.4,65),...Ct(-10.3,94,1.3,66),...Ct(10,60,1.3,67),...Ct(-11.8,326,1.4,68),...Ct(11.4,306,1.4,69),...Ct(11.5,313,1.2,70),...[-1,1].flatMap(n=>[...Ct(n*12.5,184,1.8,71+n),...Ct(n*16,190,2,73+n)]),...[-1,1].flatMap(n=>Ps(n*13.6,101,179,50+n,.8)),...Fo(-13,13,101,179,200,52),...[-12,-9.4,-6.8,6.8,9.4,12].map((n,e)=>({p:e%2?"concrete_road_barrier":"concrete_road_barrier_02",x:n,z:122,yaw:(D(e,3)-.5)*.3,solid:!0})),...[-4.5,-1.9,.7,3.3].map((n,e)=>({p:"concrete_road_barrier",x:n,z:140+e%2*.6,yaw:(D(e,5)-.5)*.4,solid:!0})),...[[-10,132],[-9.2,133.4],[-11,134],[10.5,150],[9.6,151.4]].map(([n,e],t)=>({p:t%2?"old_military_crate":"wooden_military_crate",x:n,z:e,v:t,yaw:t*.4,solid:!0})),{p:"portable_generator",x:-8.6,z:136.2,yaw:.6,solid:!0},{p:"portable_searchlight",x:-7.6,z:137,h:.5,yaw:-.5},{p:"portable_searchlight",x:8.4,z:148,h:.5,yaw:2.4},...[[-11.6,128],[11.2,156],[-3,160]].flatMap(([n,e],t)=>[{p:"metal_jerrycan",x:n,z:e,yaw:t},{p:"medical_box",x:n+.6,z:e+.4,yaw:t*2},{p:"cement_bag",x:n-.5,z:e+.5,yaw:t}]),Un(-10.5,110,1.4),Un(10.8,170,-1.3),Un(-9.8,165,.2),...Ct(-12.5,175,2.5,21),...Ct(12.6,104,2,23),...[-1,1].flatMap(n=>Ps(n*19.5,181,279,60+n,.8)),...Fo(-19,19,181,279,260,62),...[...Array(14)].flatMap((n,e)=>{let t=(e%2?1:-1)*(4+(e%4<2?0:4)),i=204+Math.floor(e/2)*6.5;return[{p:"wooden_crate_01",x:t,z:i,yaw:e*.3,solid:!0},{p:"plastic_crate_01",x:t+.9,z:i+.4,yaw:e,s:1},{p:e%3?"cardboard_box_01":"plastic_monobloc_chair_01",x:t-.7,z:i+.8,yaw:e*1.3}]}),{p:"hand_truck",x:-14,z:196,yaw:.8},{p:"compost_bags",x:14.5,z:232,yaw:1.6,solid:!0},{p:"barrel_03",x:-15,z:241},{p:"Barrel_01",x:-14.2,z:242,yaw:1},...Ct(-17,268,2.5,31),...Ct(17,190,2.5,33),...Ct(16.5,262,2,35),Un(-16,214,1.6),Un(15.5,250,-1.5),...[-1,1].flatMap(n=>[...Ps(n*10.2,285,377,70+n),...Ps(n*6.2,285,377,80+n,.6)]),...Fo(-5.5,5.5,284,378,160,72),...[-1,1].flatMap(n=>[...Array(12)].map((e,t)=>({p:t%3?"rollershutter_window_01":"rollershutter_door",x:n*10.42,z:290+t*7.5,v:t%2,yaw:n>0?-Math.PI/2:Math.PI/2,y:void 0,shadow:!1}))),Un(-4.2,300,.1),Un(4,326,-.06),Un(-3.8,352,.15),...Ls(-8.5,312,41,"sofa_02"),...Ls(8.6,338,43),...Ls(-8.6,366,45,"wheelchair_01"),...Ct(-8.4,322,1.5,41),...Ct(8.5,357,1.6,43),{p:"dead_tree_trunk",x:-1,z:344,yaw:1.9,solid:!0},{p:"utility_box_01",x:9.4,z:296,yaw:-1.57,solid:!0},...[-1,1].flatMap(n=>Ps(n*17.5,381,438,90+n,.8)),...Fo(-17,17,381,438,200,92),...[-8,-5.4,5.4,8].map((n,e)=>({p:"concrete_road_barrier_02",x:n,z:404,yaw:.1*(e-1.5),solid:!0})),...[[-12,420],[12.5,418],[-13,395]].flatMap(([n,e],t)=>[{p:"wooden_military_crate",x:n,z:e,yaw:t,solid:!0},{p:"portable_generator",x:n+1.4,z:e-.8,yaw:t+1,solid:!0}]),Un(-14.5,430,1.5),Un(14,390,-1.7),...Ct(-16,386,2.5,51),...Ct(16,436,2.2,53)],Sm=[...[-1,1].flatMap(n=>[...Array(7)].map((e,t)=>({k:"tree",x:n*7.6,z:4+t*13+(n>0?6:0),scale:.9+D(t,n)*.3,seed:t*3+(n>0?1:0),clear:1.5}))),...[-1,1].flatMap(n=>[...Array(7)].map((e,t)=>({k:"tree",x:n*8.6,z:290+t*13+(n>0?6:0),scale:1+D(t,n+7)*.3,seed:40+t*3+(n>0?1:0),clear:1.5}))),...[[-12,112],[12,127],[-12.5,158],[-17,202],[17.5,224],[-17.5,246],[16,274],[-15,410],[15,402],[-6,434],[6,434]].map(([n,e],t)=>({k:"tree",x:n,z:e,scale:1.1,seed:80+t,clear:1.5}))],J2=[...[-1,1].flatMap(n=>[0,26,52,78].map(e=>({k:"lamp",x:n*6.9,z:e+(n>0?13:0),dir:-n,walk:!0}))),...[-1,1].flatMap(n=>[292,318,344,370].map(e=>({k:"lamp",x:n*7.9,z:e+(n>0?13:0),dir:-n,walk:!0})))],wm={id:"l3",thumb:"traversee",name:"La Travers\xE9e",desc:"450 m de ville reprise par la nature, une halle \xE0 tenir, la gare au bout.",endText:"Tu as atteint la gare",start:{x:0,z:-4,yaw:0},ambiance:{bg:11975872,fog:[11975872,30,95],hemi:[14213092,5261630,.9],sun:{color:16773856,intensity:2.6,offset:[-9,16,-8],shadow:1},exposure:1},terrain:{x0:-26,x1:26,z0:-12,z1:456,res:.5,curb:.15,ground:Ni,sidewalk:Z2,sidewalks:Mm,autoContact:!0,paintMaterials:(n,e)=>{let{rect:t}=ln(n,e);t(-26,26,-12,456,"#0000ff"),t(-5,5,-12,100,"#ff0000"),t(-14,14,48,56,"#ff0000"),t(-14,14,100,180,"#ff0000"),t(-20,20,180,280,"#ff0000"),t(-6,6,280,380,"#ff0000"),t(-18,18,380,452,"#ff0000"),t(-10,10,196,256,"#00ff00");for(let i of Mm)t(i.x0,i.x1,i.z0,i.z1,"#00ff00");for(let i=0;i<260;i++){let s=-10+D(i,1)*460,r=zo(s),a=(D(1,i)-.5)*2*r,o=.6+D(i,3)*2.2;n.fillStyle=`rgba(0,0,255,${.25+D(i,4)*.45})`,n.beginPath(),n.ellipse(e.x(a),e.z(s),e.s(o),e.s(o*(.5+D(i,5))),D(i,6)*3,0,6.28),n.fill()}},paintGrowth:(n,e)=>{let{blob:t}=ln(n,e);n.filter=`blur(${e.s(.6)}px)`;for(let i=-12;i<452;i+=1.2)for(let s of[-1,1]){let r=zo(i),a=i<100?8.6:i<280&&i>=180?20:i<180?14:i<380?10.3:18;D(i*3,s)>.3&&t(s*(a-.4),i,.7+D(i,s)*1.2,.9+D(s,i)*1.5,`rgba(255,0,0,${.5+D(i,s+3)*.5})`),D(i*5,s+1)>.55&&t(s*(r-.3-D(i,s+7)*.8),i,.5+D(i,s+4),.8+D(i,s+5)*1.6,`rgba(0,255,0,${.35+D(i,s+6)*.5})`)}for(let i of Sm)t(i.x,i.z,2.4,2.4,"rgba(255,0,0,.75)");for(let i=0;i<220;i++){let s=D(i,21)*450,r=zo(s);t((D(21,i)-.5)*2*r,s,.8+D(i,22)*2,.6+D(i,23)*1.8,`rgba(${D(i,24)>.5?"255,0":"0,255"},0,${.3+D(i,25)*.4})`)}n.filter="none"},paintMarks:(n,e)=>{let{line:t}=ln(n,e);for(let i=-10;i<98;i+=6)D(i,2)>.2&&t(0,i,0,i+3,.14,"rgba(226,222,208,.45)");for(let i=282;i<378;i+=6)D(i,3)>.2&&t(0,i,0,i+3,.14,"rgba(226,222,208,.45)");for(let i=-4.4;i<=4.4;i+=1)t(i,45.4,i,47.2,.5,"rgba(226,222,208,.5)");for(let i=0;i<160;i++){let s=D(i,7)*450,a=(D(7,i)-.5)*2*zo(s),o=s;n.strokeStyle="rgba(30,28,24,.5)",n.lineWidth=e.s(.05),n.beginPath(),n.moveTo(e.x(a),e.z(o));for(let l=0;l<5;l++)a+=(D(i,l)-.5)*1.4,o+=(D(l,i)-.5)*1.4,n.lineTo(e.x(a),e.z(o));n.stroke()}}},nav:{bounds:[-21,21,-12,452],walkable:[[-8.5,-10,8.5,100],[-14,48,14,56],[-14,100,14,180],[-20,180,20,280],[-10,280,10,380],[-18,380,18,446]]},streetRows:[{side:-1,x:9,z0:-12,z1:18,seed:301},{side:-1,x:12,z0:18,z1:34,seed:311},{side:-1,x:9,z0:34,z1:48,seed:321},{side:1,x:9.5,z0:-12,z1:10,seed:331},{side:1,x:9,z0:10,z1:30,seed:341},{side:1,x:12.5,z0:30,z1:48,seed:351},{side:-1,x:9,z0:56,z1:74,seed:361},{side:-1,x:11.5,z0:74,z1:100,seed:371},{side:1,x:11,z0:56,z1:70,seed:391},{side:1,x:9,z0:70,z1:100,seed:381},{side:-1,x:14.5,z0:100,z1:180,seed:421,h:[9,6]},{side:1,x:14.5,z0:100,z1:180,seed:451,h:[9,6]},{side:-1,x:20.5,z0:180,z1:280,seed:481,h:[10,7],w:[7,5]},{side:1,x:20.5,z0:180,z1:280,seed:511,h:[10,7],w:[7,5]},{side:-1,x:10.5,z0:280,z1:320,seed:541,shop:.9},{side:-1,x:13,z0:320,z1:336,seed:551},{side:-1,x:10.5,z0:336,z1:380,seed:561,shop:.9},{side:1,x:10.5,z0:280,z1:300,seed:571,shop:.9},{side:1,x:12.5,z0:300,z1:318,seed:581},{side:1,x:10.5,z0:318,z1:380,seed:591,shop:.9},{side:-1,x:18.5,z0:380,z1:446,seed:601,h:[8,5]},{side:1,x:18.5,z0:380,z1:446,seed:631,h:[8,5]}],structures:[...[[-1,18,34],[1,30,48],[-1,74,100],[1,56,70],[-1,320,336],[1,300,318]].flatMap(([n,e,t],i)=>[...Array(Math.floor((t-e)/2.2))].flatMap((s,r)=>{if(D(r,i+90)<.3)return[];let a=e+1.1+r*2.2,o=n*(a>280?10.25:8.75);return[{k:"box",x:o,y:Ni(o,a)+.35,z:a,sx:.3,sy:.7-D(r,i)*.3,sz:2.1,color:10130051,collide:!0,mat:1}]})),{k:"collider",x:0,y:1.5,z:-10.6,hx:9,hy:1.5,hz:.4},{k:"collider",x:-14.6,y:1.5,z:52,hx:.4,hy:1.5,hz:4},{k:"collider",x:14.6,y:1.5,z:52,hx:.4,hy:1.5,hz:4},{k:"stairsZ",x0:-xr,x1:xr,z0:An[0],z1:An[3]},...[-1,1].flatMap(n=>[{k:"box",x:n*(xr+5.25),y:Ni(n*12,179)+bf/2,z:179.8,sx:10.5,sy:bf+1,sz:.5,color:11116429,collide:!0,mat:7},{k:"box",x:n*(xr+.25),y:Ni(n*12,188)+.6,z:188,sx:.5,sy:1.2,sz:16.4,color:11116429,collide:!0,mat:7},{k:"box",x:n*(xr+5.25),y:yf+1+.45,z:179.8,sx:10.5,sy:.9,sz:.25,color:9406330,collide:!0,mat:7}]),...[-9,-3,3,9].flatMap(n=>[198,208,218,228,238,248,254].map(e=>({k:"box",x:n,y:Ni(n,e)+3.1,z:e,sx:.36,sy:6.4,sz:.36,color:3883584,collide:!0,mat:4}))),...[...Array(36)].flatMap((n,e)=>{let t=-8.25+e%4*5.5,i=198+Math.floor(e/4)*6.2+3;return D(e,77)<.28?[]:[{k:"shadowRoof",x:t,y:yf+7.4,z:i,sx:5.5,sz:6}]}),...[-9,-3,3,9].map(n=>({k:"box",x:n,y:yf+6.5,z:226,sx:.12,sy:.14,sz:58,color:5857372,mat:4})),{k:"box",x:-6.8,y:ko+1.4,z:279.5,sx:7.4,sy:2.8,sz:.4,color:9144190,collide:!0,mat:1},{k:"box",x:6.8,y:ko+1.4,z:279.5,sx:7.4,sy:2.8,sz:.4,color:9144190,collide:!0,mat:1},{k:"box",x:-15.2,y:ko+1.4,z:279.5,sx:9.6,sy:2.8,sz:.4,color:9144190,collide:!0,mat:1},{k:"box",x:15.2,y:ko+1.4,z:279.5,sx:9.6,sy:2.8,sz:.4,color:9144190,collide:!0,mat:1},{k:"box",x:0,y:nh+6,z:450,sx:38,sy:12,sz:8,color:11838606,collide:!0,mat:7},{k:"box",x:0,y:nh+12.6,z:448,sx:16,sy:1.6,sz:4,color:10129280,mat:7},...[-12,-6,0,6,12].map(n=>({k:"box",x:n,y:nh+2.4,z:445.95,sx:3.2,sy:4.4,sz:.1,color:2764594,mat:5})),{k:"collider",x:0,y:nh+1.5,z:446.5,hx:19,hy:1.5,hz:.5},{k:"flare",x:0,y:Ni(0,438),z:438}],rubble:{heaps:[...[[-9,-12,18,1],[-9,34,48,2],[9.5,-12,10,3],[9,10,30,4],[-9,56,74,5],[9,70,100,6]].flatMap(([n,e,t,i])=>Rs(n,e,t,{seed:i,every:11,skip:.25})),...[-14.5,14.5].flatMap((n,e)=>Rs(n,104,178,{seed:20+e,every:14,r:[1,.8],mix:["concrete","brick"]})),...[[-10.5,280,320,31],[-10.5,336,380,32],[10.5,280,300,33],[10.5,318,380,34]].flatMap(([n,e,t,i])=>Rs(n,e,t,{seed:i,every:12,skip:.3})),...[-18.5,18.5].flatMap((n,e)=>Rs(n,384,440,{seed:40+e,every:15,r:[1.1,.8]})),{x:-3.2,z:128,r:1.3,len:1.6,yaw:.5,mix:"concrete",seed:77},{x:4.4,z:395,r:1.2,len:1.5,yaw:-.4,mix:"brick",seed:78}],walks:[...[-5,5].flatMap((n,e)=>[...da(n,-12,48,{seed:50+e}),...da(n,56,100,{seed:52+e})]),...[-6,6].flatMap((n,e)=>da(n,284,378,{seed:54+e,every:9}))],litter:[...ur([-5,5],-10,100,{seed:60}),...ur([-6,6],284,378,{seed:61}),...ur([-13,13],104,178,{seed:62,every:12})]},graffiti:[{k:"passagers.01",x:.4,z:7,size:.9,rot:.35},{k:"passagers.08",on:"car",x:2.6,z:24},{k:"passagers.07",x:-1.5,z:31,size:.87,rot:-.55},{k:"passagers.13",x:2.6,z:51.6,size:.87,rot:.25},{k:"secte.20",x:1.8,z:78,size:.8,rot:.75},{k:"coutume.08",x:-1.2,z:95,size:.8,rot:-.3},{k:"passagers.16",x:.5,z:112,size:.87,rot:-.65},{k:"secte.18",x:-1.6,z:163.5,size:.8,rot:.5},{k:"secte.04",on:"wall",x:-12,y:1.3,z:179.55,size:.85},{k:"secte.16",on:"wall",x:12,y:1.3,z:179.55,size:.85},{k:"secte.02",x:0,z:200,size:.87,rot:-.4},{k:"secte.11",x:.2,z:224,size:1,rot:.2},{k:"secte.19",x:-6.5,z:246,size:.72,rot:1.1},{k:"coutume.19",x:1,z:271,size:.94,rot:-.2},{k:"coutume.07",on:"wall",x:-6.2,y:1.4,z:279.3,size:.72},{k:"secte.06",on:"wall",x:6.2,y:1.4,z:279.3,size:.72},{k:"passagers.19",x:-2.2,z:296,size:.8,rot:.6},{k:"passagers.17",on:"car",x:2.5,z:312},{k:"passagers.12",x:2,z:348,size:.8,rot:-.8},{k:"passagers.06",x:-.5,z:376,size:.87,rot:.3},{k:"secte.15",x:-9,z:424,size:.8,rot:-.5},{k:"coutume.20",x:3,z:428,size:.87,rot:.45},{k:"coutume.01",x:0,z:442.6,size:1.25,rot:-.08}],scenery:j2,decor:[...Sm,...J2],covers:[{type:"car",model:"car6",x:2.6,z:24,yaw:.7},{type:"sandbags",x:-2.4,z:44,len:4,yaw:.1},{type:"crate",x:3,z:64,stack:2,dx:1.05,yaw:-.2},{type:"concrete",x:-2,z:80,yaw:.3},{type:"sandbags",x:-2,z:116.6,len:4,yaw:0},{type:"sandbags",x:2.5,z:117,len:4,yaw:0},{type:"concrete",x:.2,z:133.5,yaw:.1},{type:"sandbags",x:-2.6,z:123.6,len:3,yaw:.05},{type:"sandbags",x:2.7,z:123.8,len:3,yaw:-.05},{type:"sandbags",x:-5,z:152,len:4,yaw:-.2},{type:"sandbags",x:5.5,z:156,len:4,yaw:.2},{type:"car",model:"police",x:.5,z:168,yaw:1.1},{type:"crate",x:-6,z:192,stack:2,dx:1.05,yaw:.4},{type:"concrete",x:6,z:196,yaw:-.3},{type:"sandbags",x:0,z:262,len:5,yaw:0},{type:"concrete",x:-4.5,z:258,yaw:.2},{type:"concrete",x:4.5,z:258,yaw:-.2},{type:"car",model:"car2",x:2.5,z:312,yaw:-.4},{type:"sandbags",x:-2.5,z:336,len:4,yaw:.1},{type:"crate",x:2.8,z:360,stack:2,dx:1.05,yaw:.2},{type:"sandbags",x:-3,z:396,len:5,yaw:0},{type:"sandbags",x:3.5,z:397,len:5,yaw:0},{type:"concrete",x:-4.5,z:410,yaw:.3},{type:"concrete",x:4.5,z:410,yaw:-.3}],barrels:[[4.5,52],[-4.6,123.4],[4.5,146],[-5,212],[5,238],[0,272],[-4.5,330],[-4,401],[4.5,424]],doors:{gate:{kit:"slidingGate",x:0,z:279.5,y:ko,hx:3.1,hz:.3,h:2.6,slide:[-6.2,0]}},bench:{x:0,z:232},grass:{count:190,seed:31,dry:.35,open:.5},pickups:[["shotgun",1.6,4],["rifle",3.5,66],["rammo",-9.5,100],["rammo",10,150],["rpg",-3,204],["rammo",6,216],["rammo",-10,240],["rammo",10,284],["rammo",5,352],["rammo",-9,382],["rocket",4,394],["rammo",-4,416],["rammo",9,432],["ammo",6,110],["ammo",-6,340],["lure",-4.5,96],["lure",4,290],["lure",-5,236],["m_hache",5,20],["t_brique",-5,44],["t_bonbonne",-4,112],["m_batte",4.5,150],["t_extincteur",4.5,200],["t_bouteille",-4.5,250],["m_barre",4,296],["t_parpaing",-5,330],["t_pot",3,400],["ammo",-6.4,12],["shells",6.4,30],["ammo",-6.4,58],["med",4.5,84],["ammo",-12,126],["shells",12,131],["med",-4,134],["ammo",9,162],["shells",-9,176],["ammo",-8,200],["shells",8,214],["med",0,230],["ammo",-8,244],["shells",8,250],["ammo",0,266],["med",-4,268],["ammo",7.5,296],["shells",-7.5,318],["med",4.5,342],["ammo",-7.5,364],["ammo",-11,398],["shells",11,400],["med",0,412],["ammo",-13.5,421],["shells",13,424]],emitters:[{fx:"flareSmoke",rate:22,at:[0,Ni(0,438)+.35,438]}],script:[{id:"intro",when:{start:!0},do:[{objective:"Traverse la ville jusqu'\xE0 la gare : l'\xE9vacuation part du parvis."}]},{id:"R1",when:{start:!0},do:[{group:"R1",dormant:!0,spawn:[["walker",-1.5,33],["walker",2,38,1],["walker",-2.5,43.5],["walker",1.5,49,1],["walker",-1,54],["walker",2.5,59,1]]}]},...Ii({id:"E1",triggerZ:62,label:"Ils dormaient dans la rue",idle:[["walker",6.5,68,1],["walker",-3,74],["screamer",2,70,1]],spawn:[["walker",-12,51],["walker",-10,53,1],["walker",12,50],["walker",11,54],["walker",0,84],["walker",2,88,1],["walker",-2,90],["walker",4,94],["walker",-4,96,1],["walker",1,98],["walker",-12.5,54.5],["walker",12.6,52.5,1]]}),...Ii({id:"E2",triggerZ:104,label:"Le barrage est tomb\xE9",objective:"\xC9limine tout le monde au barrage : la grille de la halle ne s'ouvrira qu'apr\xE8s. Restants : {n}",raiders:[["raider",-2.6,124.6],["raider",2.7,124.8],["raider",-4.5,141.3],["raider",.7,141.3],["raider",3.3,141.9],["raider",.5,170.6]],spawn:[...[...Array(18)].map((n,e)=>["walker",-12+e%6*4.8,150+Math.floor(e/6)*9,e%3===0?1:0]),["bloater",-6,160],["bloater",6,168,1]],wave2:{delay:16,toast:"Ils remontent la rue derri\xE8re toi",list:[...Array(14)].map((n,e)=>["walker",-4+e%5*2,72+Math.floor(e/5)*4,e%2])}}),{id:"E2.done",when:{all:[{after:"E2.wave2"},{cleared:"E2"}]},do:[{banner:"Le barrage est \xE0 toi"},{objective:"Passe la halle du march\xE9 : la grille vers l'avenue s'ouvrira."}]},{id:"H.setup",when:{start:!0},do:[{group:"E3",dormant:!0,spawn:[["walker",-6,202],["walker",2.2,206,1],["walker",6.3,211],["walker",-2,215,1],["walker",-11.5,219],["walker",12,223,1],["screamer",0,226],["walker",-6.2,230],["walker",6,236,1],["armored",-2.5,240],["walker",11,244],["walker",-12,248,1],["walker",2.4,252],["walker",-6,258,1],["walker",7,262]]}]},{id:"E3",when:{all:[{after:"E2.done"},{zone:{z:[250,1/0]}}]},do:[{banner:"La grille est bloqu\xE9e : tiens la halle"},{sfx:"groan"},{openDoor:"gate",time:40,countdown:"Ouverture de la grille : {s} s"},{group:"E3",spawn:[...[...Array(16)].map((n,e)=>["walker",(e%2?1:-1)*(16+e%3),190+Math.floor(e/2)*9,e%3===0?1:0]),["leaper",-14,214],["leaper",14,232,1]]},{engage:"E3"}]},{id:"E3.w1",when:{doorElapsed:["gate",8]},do:[{group:"E3",ambush:{n:20,r:[12,22]}},{toast:"Une horde monte du barrage"}]},{id:"E3.w2",when:{doorElapsed:["gate",19]},do:[{group:"E3",ambush:{n:22,kinds:["walker","walker","walker","armored","walker","walker","walker","walker","leaper","walker","walker"],r:[13,24]}},{toast:"Ils sortent des immeubles"}]},{id:"E3.w3",when:{doorElapsed:["gate",30]},do:[{group:"E3",ambush:{n:12,kinds:["walker","walker","bloater","walker"],r:[12,20]}},{toast:"Encore eux, tiens bon"}]},{id:"E3.open",when:{doorOpen:"gate"},do:[{banner:"La grille est ouverte"},{objective:"Remonte l'avenue jusqu'\xE0 la gare."}]},...Ii({id:"E4",triggerZ:300,label:"L'avenue n'est pas vide",idle:[["walker",-3,318],["walker",2,324,1],["walker",-6,330],["walker",6,338],["walker",0,346,1],["walker",-4,352],["walker",4.5,360],["walker",-1,368,1],["screamer",3,340],["armored",-2,344],["armored",4,356],["brute",0,334]],raiders:[["raider",2.8,361.4],["raider",-2.5,337]],spawn:[...Array(18)].map((n,e)=>["walker",-5+e%6*2,372+Math.floor(e/6)*3,e%2]),wave2:{delay:14,toast:"Encore eux, derri\xE8re la grille",list:[...Array(12)].map((n,e)=>["walker",-4+e%4*2.6,268+Math.floor(e/4)*3,e%2])}}),{id:"F",when:{all:[{after:"E3.open"},{zone:{z:[392,1/0]}}]},do:[{banner:"Le parvis grouille : tiens jusqu'\xE0 l'\xE9vacuation"},{sfx:"groan"},{group:"F",spawn:[...[...Array(26)].map((n,e)=>[e%9===4?"armored":"walker",-16+e%13*2.6,426+Math.floor(e/13)*4,e%3===0?1:0]),["ecorche",0,440],["leaper",-12,418],["leaper",12,420,1],["bloater",0,432]]},{engage:"F"},{objective:"\xC9limine la horde du parvis : l'\xE9vacuation attend que la place soit nette. Restants : {n}",track:"F"}]},{id:"F.w1",when:{after:"F",delay:12},do:[{group:"F",spawn:[...Array(26)].map((n,e)=>["walker",-5+e%6*2,360+Math.floor(e/6)*3,e%2])},{toast:"Ils remontent l'avenue"}]},{id:"F.w2",when:{after:"F",delay:24},do:[{group:"F",spawn:[...Array(20)].map((n,e)=>["walker",(e%2?1:-1)*16.5,384+Math.floor(e/2)*5,e%3===2?1:0])},{toast:"Par les c\xF4t\xE9s"}]},{id:"clear",when:{all:[{after:"F.w2"},{cleared:"F"}]},do:[{banner:"Le parvis est d\xE9gag\xE9"},{objective:"Rejoins le fumig\xE8ne rouge devant la gare."}]},{id:"extract",when:{all:[{after:"clear"},{zone:{z:[434,1/0]}}]},do:[{win:!0}]}]};var _r=[q0,vm,wm];var kn=256,si=384,d3={poste9:[0,0,kn,si],lait:[kn,0,kn,si],theatre:[2*kn,0,kn,si],soleil:[3*kn,0,kn,si],plan:[0,si,kn,si],dechiree:[kn,si,kn,si],disparu:[2*kn,si,kn,si],secte:[3*kn,si,kn,si],halles:[0,768,384,128],saintclair:[384,768,384,128],sortie:[768,768,256,64],alarme:[768,832,256,64],metropolitain:[0,896,640,96],consigne:[640,896,384,128]};var Im=new on({colorWrite:!1,depthWrite:!1});Xt(Im);var Tm=9144190,Q2=11052186,Am=13214250,Rm=[10125148,11773839,9206370,11117978,8339248,5005940,6714186,10256442,7236194],Cm=(n,e)=>new Me(Rm[Math.floor(n*Rm.length)]).multiplyScalar(.65+e*.45).getHex(),Pm={box(n,e){n.box(e.x,e.y,e.z,e.sx,e.sy,e.sz,e.color??Tm,{collide:!!e.collide,mat:e.mat??0,lit:!!e.lit,rotY:e.rotY||0,rotX:e.rotX||0,rotZ:e.rotZ||0})},collider(n,e){n.colliders.push([e.x,e.y,e.z,e.hx,e.hy,e.hz,e.rotY||0])},retainingWall(n,{x0:e,x1:t,z0:i,z1:s,y0:r,y1:a,color:o=Tm,cap:l=Q2}){let c=(e+t)/2,h=(i+s)/2;n.box(c,(r+a)/2,h,t-e,a-r,s-i,o,{collide:!0,mat:Q.concrete}),n.box(c,a+.04,h,t-e+.06,.08,s-i+.06,l,{mat:Q.concrete})},stairs(n,{x0:e,x1:t,z:i,depth:s,base:r,rise:a,steps:o=3,color:l=8815226,nose:c=Am}){let h=(t-e)/o;for(let f=0;f<o;f++){let u=e+f*h,d=r+a*(t-(u+h/2))/(t-e)+.04;n.box(u+h/2,(r-.1+d)/2,i,h,d-r+.1,s,l,{mat:Q.concrete}),n.box(u+h-.03,d+.005,i,.06,.02,s,c)}},hazardStripe(n,{x0:e,x1:t,y:i,z:s,step:r=.6,w:a=.3,h:o=.12,color:l=Am}){for(let c=e+a;c<t;c+=r)n.box(c,i,s,a,o,.02,l)},bumpers(n,{xs:e,y:t,z:i}){for(let s of e)n.box(s,t,i,.5,.3,.1,1842204)},wheelStops(n,{x:e,z0:t,z1:i,step:s,y:r}){for(let a=t;a<=i;a+=s)n.box(e,r,a,.2,.12,1.4,9078656,{mat:Q.concrete})},rollerDoor(n,{x:e,y:t,z:i,w:s=3.2,h:r=2.9}){n.box(e,t+1.45,i,s,r,.06,2895662,{mat:Q.metal});for(let a=t+.1;a<t+r-.05;a+=.16)n.box(e,a,i-.04,s-.2,.07,.03,8094334,{mat:Q.metal});n.box(e,t+r+.15,i-.05,s+.2,.3,.12,3816764),n.box(e,t+r+.45,i-.09,.4,.12,.16,16774080,{lit:!0})},warehouse(n,{x0:e,x1:t,z0:i,z1:s,y0:r,h:a,color:o=7108468,rib:l=6055523,roof:c=4869966}){let h=(e+t)/2,f=(i+s)/2;n.box(h,r+a/2,f,t-e,a,s-i,o,{mat:Q.metal}),n.box(h,r+a+.15,f,t-e+.4,.3,s-i+.4,c);for(let u=e+.25;u<t;u+=.5)n.box(u,r+a/2,i-.04,.12,a,.08,l,{mat:Q.metal});for(let u=i+.5;u<s;u+=.5)n.box(t+.04,r+a/2,u,.08,a,.12,l,{mat:Q.metal});n.colliders.push([h,r+a/2,f,(t-e)/2,a/2+1,(s-i)/2,0])},container(n,{x:e,y:t,z:i,rotY:s=0,color:r,rib:a}){let o=Math.cos(s),l=Math.sin(s);n.box(e,t,i,6,2.5,2.4,r,{rotY:s,collide:!0,mat:Q.metal});for(let c=-2.8;c<=2.8;c+=.35)for(let h of[-1,1])n.box(e+c*o+h*1.22*l,t,i-c*l+h*1.22*o,.1,2.3,.06,a,{rotY:s,mat:Q.metal})},stairsZ(n,{x0:e,x1:t,z0:i,z1:s,step:r=.32,color:a=12169634,nose:o=9406330,mat:l=Q.stone},c){let h=(u,d)=>c.terrain.groundAt(u,d),f=(e+t)/2;for(let u=i;u<s-.01;u+=r){let d=h(f,Math.min(s,u+r))+.04,p=h(f,u)-.45;n.box(f,(d+p)/2,u+r/2,t-e,d-p,r,a,{mat:l}),n.box(f,d+.005,u+r-.025,t-e,.012,.05,o)}},shadowRoof(n,{x:e,y:t,z:i,sx:s,sy:r=.15,sz:a,rotY:o=0},l){if(l.shades){l.shades.push({x:e,y:t,z:i,sx:s,sz:a,rotY:o});return}let c=new it(new xt(s,r,a),Im);c.position.set(e,t,i),c.rotation.y=o,c.castShadow=!0,l.root.add(c)},neon(n,{x:e,y:t,z:i,len:s=1.5,rotY:r=0,flicker:a=!1,color:o=[.75,.9,1],r:l=4,a:c=.7,px:h=e,wall:f},u){if(f!==void 0&&n.box((e+f)/2,t+.05,i,Math.abs(e-f)+.04,.05,.3,3815994,{mat:Q.metal}),a){u.flicker.push({x:e,y:t,z:i,len:s,rotY:r,color:o,r:l,a:c,px:h});return}n.box(e,t,i,s,.06,.12,15267583,{lit:!0,rotY:r}),u.lights.push({x:h,hx:e,y:t,z:i,r:l,color:o,a:c})},metroMouth(n,{x0:e,x1:t,z0:i,z1:s,y:r=0,open:a="s",signY:o=3.1,color:l=3103300,globe:c=[1,.45,.22]},h){let f={mat:Q.metal},u=(g,x,v,b)=>{n.box(g,r+1.05,x,v,.09,b,l,f),n.box(g,r+.3,x,v,.07,b,l,f)},d=a==="s"?i:s,p=(i+s)/2,_=s-i,m=t-e;for(let g of[e,t]){u(g,p,.09,_),n.colliders.push([g,r+.6,p,.1,.6,_/2,0]);let x=Math.max(2,Math.round(_/1.25));for(let v=0;v<=x;v++)n.box(g,r+.6,i+v*_/x,.12,1.2,.12,l,f);for(let v=0;v<x;v++){let b=i+(v+.5)*_/x;n.box(g,r+.67,b,.05,.5,.42,4158296,f),n.box(g,r+.67,b,.07,.24,.2,11569722,f)}n.cyl(g,r+1.9,d,.09,3.8,l,{mat:Q.metal,collide:!0,r2:.06}),n.cyl(g,r+.25,d,.2,.5,l,{mat:Q.metal}),n.box(g,r+3.95,d,.34,.34,.34,16752720,{lit:!0,rotY:.78}),n.box(g,r+4.16,d,.2,.08,.2,l,f),h.lights.push({x:g+(g<(e+t)/2?.8:-.8),hx:g,hy:r+4.32,hz:d-.26,y:r+3.95,z:d+(a==="s"?-1.2:1.2),r:3.6,color:c,a:.8})}n.box((e+t)/2,r+o,d,m,.12,.12,l,f),n.box((e+t)/2,r+o-.75,d,m,.08,.1,l,f)},facadeZ(n,{x0:e,x1:t,z:i,depth:s=6,h:r=9,y:a=0,color:o=10196619,mat:l=Q.plaster,shops:c=[7158316,3099482,5529660]}){let h=(e+t)/2,f=t-e,u=Math.max(1,Math.round(f/4.5));n.box(h,a+r/2,i+s/2,f,r,s,o,{collide:!0,mat:l}),n.box(h,a+r+.3,i+.12,f,.6,.3,o,{mat:Q.stone}),n.box(h,a+3.75,i-.08,f,.18,.3,12169634,{mat:Q.stone});for(let d=0;d<u;d++){let p=f/u,_=e+(d+.5)*p,m=c[d%c.length];if(n.box(_,a+1.5,i-.05,p-.5,3,.12,2830646,{mat:Q.none}),n.box(_,a+3.2,i-.12,p-.5,.6,.14,m),d%2)for(let g=0;g<9;g++)n.box(_,a+.3+g*.28,i-.14,p-.7,.2,.05,8094334,{mat:Q.metal});else n.box(_,a+1.3,i-.14,p-.9,.1,.06,9071176),n.box(_+.3,a+1.5,i-.15,p*.35,1.7,.05,9071176,{rotZ:.12});for(let g=a+5;g<a+r-1;g+=2.8)for(let x of[-1,1])n.box(_+x*p*.24,g,i-.04,1.1,1.7,.1,13157304,{mat:Q.stone}),n.box(_+x*p*.24,g,i-.08,.9,1.5,.08,(d+x+(g|0))%5?2106924:10126432,{mat:Q.none})}},rock(n,{x:e,z:t,r:i=1,h:s=.75,seed:r=1},a){let o=a.low(a.gAt,e,t,i*.6),l=D(r,3)*6.28,c="rock_"+"abcd"[Math.floor(D(r,8)*4)];a.psx.place(c,e,o-i*.28,t,{rotY:l,scale:i*(.95+s*.3),tiltX:(D(r,5)-.5)*.5,tiltZ:(D(5,r)-.5)*.4,collide:!1}),n.colliders.push([e,o+i*s*.6,t,i*.82,Math.max(.6,i*s*.75),i*.72,l])},roadBlock(n,{x:e,z:t,len:i=1.8,h:s=.95,rotY:r=0,color:a=11775392},o){let l=o.low(o.gAt,e,t,.6);n.box(e,l+s*.18,t,i,s*.36,.62,a,{rotY:r,mat:Q.concrete}),n.box(e,l+s*.6,t,i,s*.8,.3,a,{rotY:r,mat:Q.concrete}),n.colliders.push([e,l+s/2,t,i/2,s/2+.1,.3,r])},edgeWall(n,{x:e,z:t,len:i,rotY:s=0},r){let a=Math.ceil(i/2),o=Math.cos(s),l=Math.sin(s);for(let c=0;c<a;c++){let h=((c+.5)/a-.5)*i,f=e+o*h,u=t-l*h;n.colliders.push([f,r.gAt(f,u)+.6,u,i/a/2+.05,1.1,.2,s])}},log(n,{x:e,z:t,len:i=4,r:s=.38,rotY:r=0,seed:a=1},o){let l=Math.cos(r),c=Math.sin(r),h=o.gAt(e-l*i/2,t+c*i/2),f=o.gAt(e+l*i/2,t-c*i/2),u=Math.max((h+f)/2,o.gAt(e,t)),d=i>2.6;o.psx.place(d?"trunk_a":"trunk_b",e,u-.12,t,{rotY:r+(D(a,2)<.5&&!d?Math.PI:0),scale:d?i*1.12:i,tiltZ:Math.atan2(f-h,i),collide:!1}),n.colliders.push([e,u+s,t,i/2,Math.max(.55,s*1.3),s*.9,r])},shelf(n,{x:e,y:t=0,z:i,len:s=6,h:r=1.45,seed:a=1,stock:o=.6}){let l={mat:Q.none};n.box(e,t+r/2,i,s,r,.05,9278096,l);for(let c of[-1,1])n.box(e+c*s/2,t+r/2,i,.05,r,.86,6975599,l);[.14,.58,1.02].forEach((c,h)=>{n.box(e,t+c,i,s,.04,.84-h*.12,10133661,l);for(let f of[-1,1])for(let u=-s/2+.2,d=0;u<s/2-.15;d++){let p=d+h*31+(f+1)*77+a*131,_=.14+D(p,1)*.2,m=.16+D(1,p)*.18;D(p,2)<o&&n.box(e+u+_/2,t+c+.02+m/2,i+f*(.24-h*.03),_,m,.2,Cm(D(p,3),D(p,5)),{rotY:(D(p,4)-.5)*.5}),u+=_+.03}}),n.colliders.push([e,t+r/2,i,s/2,r/2,.42,0])},spill(n,{x:e,y:t=.05,z:i,w:s=6,d:r=2,n:a=40,seed:o=1,kind:l="goods"}){let c={mat:Q.none};for(let h=0;h<a;h++){let f=g=>D(h+o*97,g),u=e+(f(1)-.5)*s,d=i+(f(2)+f(3)-1)*r/2,p=f(4)*6.28,_=Cm(f(5),f(9)),m=f(6);if(l==="glass"){n.box(u,t,d,.05+m*.12,.012,.04+f(7)*.08,12572376,{rotY:p,...c});continue}if(l==="paper"){n.box(u,t+h%4*.004,d,.24,.008,.34,m<.7?14276040:12167562,{rotY:p,...c});continue}if(m<.4){let g=f(7)<.25;n.box(u,t+(g?.16:.05),d,.24,g?.32:.1,g?.1:.32,_,{rotY:p,rotX:g?0:(f(8)-.5)*.3,...c})}else if(m<.65){let g=f(7)<.3;n.cyl(u,t+(g?.08:.06),d,.065,.16,_,{seg:7,...g?{}:f(8)<.5?{rotX:Math.PI/2}:{rotZ:Math.PI/2},...c})}else m<.82?n.cyl(u,t+.05,d,.055,.32,f(8)<.5?3103290:5913122,{r2:.03,seg:6,...f(7)<.5?{rotX:Math.PI/2}:{rotZ:Math.PI/2},...c}):n.box(u,t+.03,d,.24,.06,.3,_,{rotY:p,rotZ:(f(8)-.5)*.4,...c})}},stain(n,{x:e,y:t=.036,z:i,r:s=.6,color:r=4860450,seed:a=1}){for(let o=0;o<5;o++)n.cyl(e+(D(o,a)-.5)*s*1.3,t+o*.0015,i+(D(a,o)-.5)*s*1.3,s*(.35+D(o+3,a)*.4),.004,r,{seg:11,mat:Q.none})},truck(n,{x:e,z:t,len:i=11,rotY:s=0,color:r=7224112,cab:a=5068121},o){let l=Math.cos(s),c=Math.sin(s),h=o.low(o.gAt,e,t,1.2),f=i-2.9,u={rotY:s,mat:Q.generic},d=(g,x,v,b,M,w,y,S=u)=>n.box(e+g*l+v*c,h+x,t-g*c+v*l,b,M,w,y,S),p=-i/2+f/2,_=i/2-1.1,m={rotY:s,mat:Q.none};d(0,2.15,p,2.5,2.5,f,r),d(0,.8,p,1.1,.24,f+1.2,2763821,m);for(let g=-f/2+.3;g<f/2;g+=.6){d(0,3.42,p+g,2.5,.05,.08,9079428,m);for(let x of[-1,1])d(x*1.27,2.15,p+g,.05,2.4,.08,r)}d(0,1.75,_,2.4,1.9,1.9,a),d(0,2.9,_-.25,2.2,.5,1.3,a),d(0,2.15,_+.96,2.1,.75,.04,1448991,m);for(let g of[-1,1])d(g*1.21,2.15,_+.2,.04,.65,.9,1448991,m),d(g*.85,1.05,_+.97,.35,.2,.05,14209720,m);for(let g of[-i/2+.8,-i/2+1.95,_])for(let x of[-1,1])d(x*1.02,.5,g,.34,.95,.95,1513498,m);n.colliders.push([e,h+1.7,t,1.27,1.7,i/2,s])},flare(n,{x:e,y:t,z:i}){n.cyl(e,t+.12,i,.05,.25,16724e3),n.box(e,t+.3,i,.12,.12,.12,16732208,{lit:!0})}};function Lm(n,e,t=[-5,18,-4],i=.5){let[s,r]=mn(64);for(let h=0;h<6;h++)r.fillStyle=`rgba(255,255,255,${(h+1)/6})`,r.fillRect(h*1.5,h*1.5,64-h*3,64-h*3);let a=new js(s),o=[];for(let h of n){let f=h.y-e(h.x,h.z),u=-t[0]/t[1]*f,d=-t[2]/t[1]*f,p=new Qs(h.sx,h.sz,8,8).rotateX(-Math.PI/2).rotateY(h.rotY||0).translate(h.x+u,0,h.z+d),_=p.attributes.position;for(let m=0;m<_.count;m++)_.setY(m,e(_.getX(m),_.getZ(m))+.04);o.push(p)}let l=Tn(o);o.forEach(h=>h.dispose());let c=new it(l,new on({map:a,color:0,transparent:!0,opacity:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return c.renderOrder=0,c.name="roofShade",c.userData.own=!0,c}var mi=n=>{let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t.buffer};var Bo=n=>Math.floor(n/16);var qt={ready:!1,variants:[]};async function Dm(n){let e=new er,t=Math.min(4,n.capabilities.getMaxAnisotropy()),i=async u=>{let d=await e.loadAsync("assets/fir/"+u);return d.colorSpace=mt,d.flipY=!1,d.anisotropy=t,Xt(d),d},[s,r,a,o]=await Promise.all([fetch("assets/fir/fir.json").then(u=>u.json()),i("twig.webp"),i("bark.webp"),i("trunk_b.webp")]),l=(u,d={})=>{let p=new Ft({map:u,...d});return Xt(p),p},c=l(r,{alphaTest:.3,side:zt}),h=l(a),f={b:l(o)};for(let[u,d]of Object.entries(s)){if(u==="a")continue;let p=[];for(let[_,m]of[["twig",c],["trunk",f[u]],["bark",h]]){let g=d[_];if(!g)continue;let x=new Tt;x.setAttribute("position",new ot(new Float32Array(mi(g.pos)),3)),x.setAttribute("normal",new ot(new Float32Array(mi(g.nor)),3)),x.setAttribute("uv",new ot(new Float32Array(mi(g.uv)),2)),x.setIndex(new ot(new(g.u32?Uint32Array:Uint16Array)(mi(g.idx)),1)),Xt(x),p.push({geo:x,mat:m})}qt.variants.push({id:u,parts:p,radius:d.radius})}qt.bushes=[0,1].map(u=>({parts:[{geo:eM(11+u*7),mat:c}]})),qt.ready=!0}var Nm=[[160,205,330,395],[325,232,490,425],[335,20,480,190],[95,25,220,160]];function eM(n){let e=n*9301+49297,t=()=>(e=(e*9301+49297)%233280)/233280,i=[],s=[],r=[],a=[];for(let l=0;l<26;l++){let[c,h,f,u]=Nm[l%Nm.length],d=.55+t()*.45,p=d*(f-c)/(u-h),_=t()*6.283,m=.35+t()*.9,g=(t()-.5)*.8,x=new C(Math.sin(m)*Math.cos(_),Math.cos(m),Math.sin(m)*Math.sin(_)),v=new C(-Math.sin(_),0,Math.cos(_)).applyAxisAngle(x,g),b=new C(Math.cos(_)*.08,.02+t()*.12,Math.sin(_)*.08),M=new C(Math.cos(_)*.7,.7,Math.sin(_)*.7).normalize(),w=i.length/3;for(let[y,S,P,R]of[[-.5,0,c,u],[.5,0,f,u],[.5,1,f,h],[-.5,1,c,h]]){let N=b.clone().addScaledVector(v,y*p).addScaledVector(x,S*d);i.push(N.x,N.y,N.z),s.push(M.x,M.y,M.z),r.push(P/512,R/512)}a.push(w,w+1,w+2,w,w+2,w+3)}let o=new Tt;return o.setAttribute("position",new gt(i,3)),o.setAttribute("normal",new gt(s,3)),o.setAttribute("uv",new gt(r,2)),o.setIndex(a),Xt(o),o}function ih(n){let e=new Map,t=new Map,i=n.clone();return Om(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Om(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)Om(n.children[i],e.children[i],t)}var br=class extends Si{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Af(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new sh(t,Qe.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sh(t,Qe.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hf(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);a=Qi.resolveURL(c,this.path)}else a=Qi.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ea(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bm){try{a[Qe.KHR_BINARY_GLTF]=new Gf(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Qe.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new $f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case Qe.KHR_MATERIALS_UNLIT:a[f]=new wf;break;case Qe.KHR_DRACO_MESH_COMPRESSION:a[f]=new Vf(r,this.dracoLoader);break;case Qe.KHR_TEXTURE_TRANSFORM:a[f]=new Wf;break;case Qe.KHR_MESH_QUANTIZATION:a[f]=new Xf;break;default:u.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function tM(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Nt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Qe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ef=class{constructor(e){this.parser=e,this.name=Qe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Me(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],vn);let f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new co(h),c.distance=f;break;case"spot":c=new lo(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(t.cache,o,l)})}},wf=class{constructor(){this.name=Qe.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,i){let s=[];e.color=new Me(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],vn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Af=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(r,r)}return Promise.all(s)}},Rf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SHEEN}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],vn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,mt)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_VOLUME}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(r[0],r[1],r[2],vn),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_IOR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Of=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(r[0],r[1],r[2],vn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,mt)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=Qe.EXT_MATERIALS_BUMP}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=Qe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Nt(this.parser,e,this.name)!==null?Sn:null}extendMaterialParams(e,t){let i=Nt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=Qe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},zf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},Bf=class{constructor(e){this.parser=e,this.name=Qe.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],l=i.textureLoader;if(o.uri){let c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return i.loadTextureImage(e,a.source,l)}},sh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*f);return a.decodeGltfBuffer(new Uint8Array(d),h,f,u,s.mode,s.filter),d})})}else return null}},Hf=class{constructor(e){this.name=Qe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==ri.TRIANGLES&&c.mode!==ri.TRIANGLE_STRIP&&c.mode!==ri.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,d=[];for(let p of f){let _=new Ie,m=new C,g=new vt,x=new C(1,1,1),v=new qi(p.geometry,p.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,M),l.SCALE&&x.fromBufferAttribute(l.SCALE,M),v.setMatrixAt(M,_.compose(m,g,x));let b=null;for(let M in l)if(M==="_COLOR_0"){let w=l[M];v.instanceColor=new Xi(w.array,w.itemSize,w.normalized)}else if(M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"){if(b===null){let y=v.geometry;b=new Tt,b.name=y.name;for(let S in y.attributes)b.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)b.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&b.setIndex(y.index),b.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)b.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(b.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(b.boundingSphere=y.boundingSphere.clone()),b.drawRange.start=y.drawRange.start,b.drawRange.count=y.drawRange.count,b.userData=Object.assign({},y.userData),v.geometry=b}let w=l[M];b.setAttribute(M,new Xi(w.array,w.itemSize,w.normalized))}wt.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Bm="glTF",Ho=12,Um={JSON:1313821514,BIN:5130562},Gf=class{constructor(e){this.name=Qe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ho),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ho,r=new DataView(e,Ho),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===Um.JSON){let c=new Uint8Array(e,Ho+a,o);this.content=i.decode(c)}else if(l===Um.BIN){let c=Ho+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Vf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let f=Yf[h]||h.toLowerCase();o[f]=a[h]}for(let h in e.attributes){let f=Yf[h]||h.toLowerCase();if(a[h]!==void 0){let u=i.accessors[e.attributes[h]],d=Sa[u.componentType];c[f]=d.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(d){for(let p in d.attributes){let _=d.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}f(d)},o,c,vn,u)})})}},Wf=class{constructor(){this.name=Qe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Xf=class{constructor(){this.name=Qe.KHR_MESH_QUANTIZATION}},rh=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,f=(i-t)/h,u=f*f,d=u*f,p=e*c,_=p-c,m=-2*d+3*u,g=d-u,x=1-m,v=g-u+f;for(let b=0;b!==o;b++){let M=a[_+b+o],w=a[_+b+l]*h,y=a[p+b+o],S=a[p+b]*h;r[b]=x*M+v*w+m*y+g*S}return r}},nM=new vt,qf=class extends rh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return nM.fromArray(r).normalize().toArray(r),r}},ri={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Sa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},km={9728:Ut,9729:kt,9984:Jl,9985:oa,9986:ar,9987:Nn},Fm={33071:Kn,33648:Hr,10497:yi},vf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},iM={CUBICSPLINE:void 0,LINEAR:Zs,STEP:Ys},Mf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sM(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Zi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ei})),n.DefaultMaterial}function yr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Di(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rM(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let f=e[c];if(f.POSITION!==void 0&&(i=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let f=e[c];if(i){let u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):n.attributes.position;a.push(u)}if(s){let u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):n.attributes.normal;o.push(u)}if(r){let u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):n.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],f=c[1],u=c[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=f),r&&(n.morphAttributes.color=u),n.morphTargetsRelative=!0,n})}function aM(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function oM(n){let e,t=n.extensions&&n.extensions[Qe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Sf(t.attributes):e=n.indices+":"+Sf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Sf(n.targets[i]);return e}function Sf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Zf(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function lM(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cM=new Ie,$f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new er(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ho(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ea(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return yr(r,o,s),Di(o,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Qe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Qi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=vf[s.type],o=Sa[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new ot(c,a,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=vf[s.type],c=Sa[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,_,m;if(d&&d!==f){let g=Math.floor(u/d),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(x);v||(_=new c(o,g*d,s.count*d/h),v=new Yr(_,d/h),t.cache.add(x,v)),m=new Zr(v,l,u%d/h,p)}else o===null?_=new c(s.count*l):_=new c(o,u,s.count*l),m=new ot(_,l,p);if(s.sparse!==void 0){let g=vf.SCALAR,x=Sa[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,M=new x(a[1],v,s.sparse.count*g),w=new c(a[2],b,s.sparse.count*l);o!==null&&(m=new ot(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=M.length;y<S;y++){let P=M[y];if(m.setX(P,w[y*l]),l>=2&&m.setY(P,w[y*l+1]),l>=3&&m.setZ(P,w[y*l+2]),l>=4&&m.setW(P,w[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=i.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let u=(r.samplers||{})[a.sampler]||{};return h.magFilter=km[u.magFilter]||kt,h.minFilter=km[u.minFilter]||Nn,h.wrapS=Fm[u.wrapS]||yi,h.wrapT=Fm[u.wrapT]||yi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==kt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(d,p){t.parse(u,d,p)})});else{if(a.bufferView!==void 0)l=i.getDependency("bufferView",a.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(m){let g=new Kt(m);g.needsUpdate=!0,d(g)}),t.load(Qi.resolveURL(u,r.path),_,void 0,p)})})}let f=h.then(function(u){return c===!0&&o.revokeObjectURL(l),Di(u,a),u.userData.mimeType=a.mimeType||lM(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=f,f}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[Qe.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[Qe.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[Qe.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new Jr,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,l=this.cache.get(o);l||(l=new jr,Mn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return Zi}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},l=r.extensions||{},c=[];if(l[Qe.KHR_MATERIALS_UNLIT]){let f=s[Qe.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),c.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let u=f.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],vn),o.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",f.baseColorTexture,mt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zt);let h=r.alphaMode||Mf.OPAQUE;if(h===Mf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Mf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==on&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==on){let f=r.emissiveFactor;o.emissive=new Me().setRGB(f[0],f[1],f[2],vn)}return r.emissiveTexture!==void 0&&a!==on&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Di(f,r),t.associations.set(f,{materials:e}),r.extensions&&yr(s,f,r),f})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[Qe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return zm(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=oM(c),f=s[h];if(f)a.push(f.promise);else{let u;c.extensions&&c.extensions[Qe.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=zm(new Tt,c,t),c.mode===ri.TRIANGLE_STRIP?u=u.then(d=>nf(d,So)):c.mode===ri.TRIANGLE_FAN&&(u=u.then(d=>nf(d,ca))),s[h]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?sM(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let d=0,p=h.length;d<p;d++){let _=h[d],m=a[d],g,x=c[d];if(m.mode===ri.TRIANGLES||m.mode===ri.TRIANGLE_STRIP||m.mode===ri.TRIANGLE_FAN||m.mode===void 0){let v=r.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=v&&b?new Ka(_,x):new it(_,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===ri.LINES)g=new ja(_,x);else if(m.mode===ri.LINE_STRIP)g=new Ks(_,x);else if(m.mode===ri.LINE_LOOP)g=new Ja(_,x);else if(m.mode===ri.POINTS)g=new Qa(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&aM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Di(g,r),m.extensions&&yr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&yr(s,f[0],r),f[0];let u=new bt;r.extensions&&yr(s,u,r),t.associations.set(u,{meshes:e});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);return u})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new $t(Ti.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new nr(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Di(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let f=a[c];if(f){o.push(f);let u=new Ie;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _s(o,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){let d=s.channels[f],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",x)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){let u=f[0],d=f[1],p=f[2],_=f[3],m=f[4],g=[];for(let v=0,b=u.length;v<b;v++){let M=u[v],w=d[v],y=p[v],S=_[v],P=m[v];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let R=i._createAnimationTracks(M,w,y,S,P);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let x=new Mi(r,void 0,g);return Di(x,s),x})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(i.getDependency("node",o[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,cM)});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);if(h.userData.pivot!==void 0&&f.length>0){let d=h.userData.pivot,p=f[0];h.pivot=new C().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new $r:c.length>1?h=new bt:c.length===1?h=c[0]:h=new wt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=a),Di(h,r),r.extensions&&yr(i,h,r),r.matrix!==void 0){let f=new Ie;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(h);s.associations.set(h,{...f})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new bt;i.name&&(r.name=s.createUniqueName(i.name)),Di(r,i),i.extensions&&yr(t,r,i);let a=i.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,f=l.length;h<f;h++){let u=l[h];u.parent!==null?r.add(ih(u)):r.add(u)}let c=h=>{let f=new Map;for(let[u,d]of s.associations)(u instanceof Mn||u instanceof Kt)&&f.set(u,d);return h.traverse(u=>{let d=s.associations.get(u);d!=null&&f.set(u,d)}),f};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}Ns[r.path]===Ns.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ns[r.path]){case Ns.weights:h=Ki;break;case Ns.rotation:h=ji;break;case Ns.translation:case Ns.scale:h=bs;break;default:i.itemSize===1?h=Ki:h=bs;break}let f=s.interpolation!==void 0?iM[s.interpolation]:Zs,u=this._getArrayFromAccessor(i);for(let d=0,p=l.length;d<p;d++){let _=new h(l[d]+"."+Ns[r.path],t.array,u,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Zf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ji?qf:rh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hM(n,e,t){let i=e.attributes,s=new Dt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){let h=Zf(Sa[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let f=r[c];if(f.POSITION!==void 0){let u=t.json.accessors[f.POSITION],d=u.min,p=u.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),u.normalized){let _=Zf(Sa[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function zm(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){n.setAttribute(o,l)})}for(let a in i){let o=Yf[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return je.workingColorSpace!==vn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),Di(n,e),hM(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?rM(n,e.targets,t):n})}var vr=new Map;async function Hm(n,e){let t=new br,i=Math.min(4,e.capabilities.getMaxAnisotropy());await Promise.all([...new Set(n)].filter(s=>!vr.has(s)).map(async s=>{try{let r=await t.loadAsync(`assets/props/${s}.glb`),a=[];r.scene.traverse(o=>{let l=/__(\d+)$/.exec(o.name);if(!l)return;let c=[],h=new Dt;if(o.updateMatrixWorld(!0),o.traverse(d=>{if(!d.isMesh)return;let p=d.geometry.clone().applyMatrix4(new Ie().copy(o.matrixWorld).invert().multiply(d.matrixWorld));Xt(p),h.union(new Dt().setFromBufferAttribute(p.attributes.position)),c.push({geo:p,mat:uM(d.material,i)})}),!c.length)return;let f=(h.min.x+h.max.x)/2,u=(h.min.z+h.max.z)/2;if(Math.abs(f)>.02||Math.abs(u)>.02){for(let d of c)d.geo.translate(-f,0,-u);h.translate(new C(-f,0,-u))}a[+l[1]]={parts:c,size:h.getSize(new C)}}),vr.set(s,a.filter(Boolean))}catch(r){console.warn("prop indisponible",s,r),vr.set(s,[])}}))}var Go=new Map;function Gm(){for(let n of vr.values())for(let e of n)for(let{geo:t}of e.parts)t.dispose();for(let n of Go.values())n.map?.dispose(),n.dispose();vr.clear(),Go.clear(),fM=null}function uM(n,e){if(Go.has(n))return Go.get(n);n.map&&(n.map.anisotropy=e,Xt(n.map));let t=n.alphaTest>0||n.transparent,i=new Ft({map:n.map||null,color:n.color,alphaTest:t?.22:0,alphaToCoverage:t,side:t?zt:ei});return t&&i.color.multiply(new Me(.84,.9,.8)),Xt(i),Go.set(n,i),i}var fM=null;var dM={};function Mr(n){let e=dM[n];if(!e)return null;let t=new it(e.geo,e.mat);return t.castShadow=!0,t}var Vm="0.77.0";var Vo={hp:100,speed:2.1,sprintSpeed:4.3,rollDist:4.2,rollTime:.78,coverSpeed:1.3,aimSpeed:1.9,radius:.32,halfHeight:.55,mag:12,reserve:36,aimAssistDeg:11,medHeal:45},ls={pistol:{name:"Pistolet",mag:12,fireDelay:.2,damage:35,reloadTime:1.3,range:40,pellets:1,pickup:12},shotgun:{name:"Canon sci\xE9",mag:2,fireDelay:.42,damage:15,reloadTime:1.45,range:18,pellets:9,spread:.065,falloff:[6,18],pickup:4},rifle:{name:"Fusil d'assaut",mag:30,fireDelay:.1,damage:26,reloadTime:1.9,range:45,pellets:1,spread:.008,bloom:.003,bloomMax:.03,pickup:30,start:30,noise:1.4},rpg:{name:"Lance-roquettes",mag:1,fireDelay:.9,reloadTime:2.3,range:60,speed:30,radius:5.8,damage:280,heroDamage:70,impulse:12,pickup:1,start:0,maxReserve:4,noise:3.2}};var Wm={crosse:{name:"Crosse",dmg:24,range:1.7,arc:1.3,cd:.55,hitAt:.17,clip:"bash",speed:1.5,power:.25,stun:.6},barre:{name:"Barre",dmg:36,range:1.9,arc:1.6,cd:.6,hitAt:.2,clip:"swing",speed:1.6,power:.3,stun:.7,dur:10,max:3},planche:{name:"Planche",dmg:30,range:2,arc:1.8,cd:.55,hitAt:.2,clip:"swing",speed:1.7,power:.35,stun:.8,dur:6,max:3},batte:{name:"Batte",dmg:46,range:1.9,arc:1.7,cd:.7,hitAt:.3,clip:"swing2",speed:1.4,power:.5,stun:.9,dur:8,max:3},hache:{name:"Hachette",dmg:60,range:1.7,arc:1.3,cd:.62,hitAt:.2,clip:"swing",speed:1.6,power:.55,stun:.6,dur:6,max:2,cut:.5}},Kf={brique:{name:"Brique",v:15,vy:3.2,dmg:42,power:.4,stun:.9,color:10111540,size:[.22,.07,.11]},parpaing:{name:"Parpaing",v:12,vy:3.4,dmg:70,power:.65,stun:1.2,color:9210500,size:[.4,.2,.2]},bouteille:{name:"Bouteille",v:16,vy:3,dmg:12,power:.1,stun:.3,color:4028986,cyl:[.04,.3],lure:3},pot:{name:"Pot de fleurs",v:14,vy:3.2,dmg:32,power:.35,stun:.8,color:12085822,cyl:[.12,.2]},bonbonne:{name:"Bonbonne",v:12,vy:3.6,dmg:20,power:.3,stun:.5,color:3170472,cyl:[.13,.42],boom:!0},extincteur:{name:"Extincteur",v:12,vy:3.4,dmg:25,power:.35,stun:.6,color:12591642,cyl:[.08,.5],cloud:3.5}};var Xm=["pan_fl","pan_fr","pan_bl","pan_br"],ah=new Ie,Ds=new Ie,jf=new Ie,Jf=new Ie,Os=new C,xn=Ti.clamp,oh=new C,Ea=new C,wa=new C;function Wo(n,e,t,i,s){return n.v+=(t*t*(e-n.x)-2*i*t*n.v)*s,n.x+=n.v*s,n.x}var pM=.55,lh=class{constructor(e,t){let i=r=>e.bones.findIndex(a=>a.name===r),s=r=>new Ie().copy(e.boneInverses[i(r)]).invert();if(this.ok=i("pelvis")>=0&&Xm.every(r=>i(r)>=0&&i(r+"2")>=0),!!this.ok&&(this.root=t.pelvis,this.pel=t.pelvis,this.P0=s("pelvis"),this.P0i=this.P0.clone().invert(),this.legs=["l","r"].map(r=>({thigh:t["thigh_"+r],calf:t["calf_"+r],T0i:e.boneInverses[i("thigh_"+r)],C0i:e.boneInverses[i("calf_"+r)],t:0,c:0})),this.pans=Xm.map(r=>{let a=s(r),o=s(r+"2");return{up:t[r],lo:t[r+"2"],U0:a,L0:o,U0i:a.clone().invert(),pu:new C().setFromMatrixPosition(a),pl:new C().setFromMatrixPosition(o),front:r[4]==="f",side:r[5]==="l"?0:1,a:{x:0,v:0},b:{x:0,v:0},r:{x:0,v:0}}}),this.vel=new C,this.acc=new C,this.prev=null,t.hood_dn&&i("hood_dn")>=0&&i("spine_03")>=0)){let r=s("hood_dn");this.hood={bone:t.hood_dn,H0:r,S0i:e.boneInverses[i("spine_03")].clone(),ph:new C().setFromMatrixPosition(r),a:{x:0,v:0},r:{x:0,v:0}}}}_rot(e,t,i=0){return jf.makeTranslation(e.x,e.y,e.z).multiply(Jf.makeRotationX(-t)),i&&jf.multiply(Jf.makeRotationZ(i)),jf.multiply(Jf.makeTranslation(-e.x,-e.y,-e.z))}_pitch(e,t){return Ds.multiplyMatrices(ah,e).multiply(t),Os.set(0,-1,0).transformDirection(Ds),this._lat=Math.atan2(Os.x,-Os.y),Math.atan2(Os.z,-Os.y)}update(e,t=0){if(!this.ok)return;ah.copy(this.pel.matrixWorld).invert().premultiply(this.P0),Os.set(0,-1,0).transformDirection(ah);let i=xn(Math.atan2(Os.z,-Os.y),-.6,.6);for(let u of this.legs)u.t=this._pitch(u.thigh.matrixWorld,u.T0i),u.c=this._pitch(u.calf.matrixWorld,u.C0i),u.lat=this._lat;let s=Math.min(this.legs[0].t,this.legs[1].t),r=Math.min(this.legs[0].c,this.legs[1].c),a=Math.min(e,.05),o=Math.min(.14,t*.035);this.t=(this.t||0)+a;let l=0;if(oh.setFromMatrixPosition(this.pel.matrixWorld),this.prev||(this.prev=oh.clone()),a>1e-4){Ea.subVectors(oh,this.prev).divideScalar(a),this.prev.copy(oh);let u=Ea.length();u>15||u<1e-6?Ea.set(0,0,0):Ea.transformDirection(ah).multiplyScalar(u),wa.subVectors(Ea,this.vel).divideScalar(a),this.vel.copy(Ea),wa.set(xn(wa.x,-30,30),xn(wa.y,-30,30),xn(wa.z,-30,30)),this.acc.lerp(wa,1-Math.exp(-a*16))}let c=-this.acc.z*.022,h=xn(-this.acc.x*.02,-.35,.35),f=xn(-this.acc.y*.012,-.15,.25);for(let u of this.pans){let d,p,_=0;if(u.front){let w=Math.max(0,this.legs[u.side].t);d=xn(Math.max(i,w*pM)-o,-.3,1),_=xn((w-d)*.45,0,.5)*(u.side?-1:1),p=Math.min(d,i-o*1.6)}else{let w=this.legs[u.side],y=(Math.min(w.t,0)+s)*.5,S=(w.c+r)*.5;d=xn(Math.min(i,y*.6)-o,-.7,.3),p=Math.max(Math.min(i-o*1.6,S*.25),d-.25)}let m=u.side*1.7+(u.front?0:2.3),g=.018*Math.sin(this.t*1.3+m)+.01*Math.sin(this.t*2.9+m*2);d+=g,p+=g*1.8;let x=this.legs[u.side].lat||0,v=u.side?Math.min(x,0):Math.max(x,0);_+=xn(v,-.45,.45)*.85;let b=u.front?1:-1;Wo(u.a,d+c*.7+f*b,9.5,.4,a),Wo(u.b,p+c*1.7+f*1.6*b-u.a.v*.07,6.2,.24,a),Wo(u.r,_+h*1.2,7.5,.33,a),l+=Math.abs(u.a.v)+Math.abs(u.b.v)*.6+Math.abs(u.r.v)*.6,u.front?(u.a.x<d-.1&&(u.a.x=d-.1,u.a.v<0&&(u.a.v=0)),u.a.x=Math.min(u.a.x,1.15)):(u.a.x>d+.1&&(u.a.x=d+.1,u.a.v>0&&(u.a.v=0)),u.a.x=Math.max(u.a.x,-.95));let M=xn(u.b.x-u.a.x,-.7,.7);M!==u.b.x-u.a.x&&(u.b.x=u.a.x+M,u.b.v*=.5),u.r.x=xn(u.r.x,-.6,.6),Ds.copy(this.P0i).multiply(this._rot(u.pu,u.a.x,u.r.x)).multiply(u.U0),Ds.decompose(u.up.position,u.up.quaternion,u.up.scale),Ds.copy(u.U0i).multiply(this._rot(u.pl,u.b.x-u.a.x)).multiply(u.L0),Ds.decompose(u.lo.position,u.lo.quaternion,u.lo.scale)}if(this.gu){this.gu.uT.value=this.t;let u=xn(t*.14+l*.06,0,1);this.gu.uFlow.value+=(u-this.gu.uFlow.value)*(1-Math.exp(-a*5))}if(this.hood){let u=this.hood;Wo(u.a,xn(c*.7-this.acc.y*.012,-.3,.3),11,.3,a),Wo(u.r,h*.6,11,.3,a),u.a.x=xn(u.a.x,-.4,.12),u.r.x=xn(u.r.x,-.3,.3),Ds.copy(u.S0i).multiply(this._rot(u.ph,u.a.x,u.r.x)).multiply(u.H0),Ds.decompose(u.bone.position,u.bone.quaternion,u.bone.scale)}}};var qm=new Map,mM=n=>n.alphaTest>0||n.alphaToCoverage===!0||n.displacementMap&&n.displacementScale!==0||n.clipShadows===!0;function gM(n){let e=qm.get(n);if(!e){e=new Qr,e.name="depth:"+n;for(let t of["map","alphaMap","displacementMap"])Object.defineProperty(e,t,{get:()=>null,set:()=>{}});qm.set(n,e)}return e}function Ym(n){n.traverse(e=>{if(!e.isMesh||e.customDepthMaterial||Array.isArray(e.material)||!e.material||mM(e.material))return;let t=e.material,i=t.shadowSide??t.side;e.customDepthMaterial=gM(`${e.isSkinnedMesh?"s":""}${e.isInstancedMesh?"i":""}${e.isInstancedMesh&&e.instanceColor?"c":""}${e.isBatchedMesh?"b":""}${e.morphTargetInfluences?"m":""}|${i}`)})}async function jm(n){let e=new br().loadAsync("assets/hero.glb?v="+Vm).catch(v=>(console.warn("h\xE9ros indisponible",v),null)),t=await fetch("assets/apo-assets.json");if(!t.ok)throw new Error("assets "+t.status);let i=+t.headers.get("content-length")||262e4,s=t.body.getReader(),r=[],a=0;for(;;){let{done:v,value:b}=await s.read();if(v)break;r.push(b),a+=b.length,n(Math.min(1,a/i))}let o=new TextDecoder().decode(await new Blob(r).arrayBuffer()),l=JSON.parse(o),c=[mi(l.male),mi(l.female),mi(l.anims),mi(l.psx)],h=new br,f=v=>new Promise((b,M)=>h.parse(v,"./",b,M)),[u,d,p,_]=await Promise.all(c.map(f)),m=l.ecorche?await f(mi(l.ecorche)):null;m&&ch(m.scene),ch(u.scene),ch(d.scene);let g=await e;g&&ch(g.scene);let x={};for(let v of p.animations)x[v.name]=v;return{male:u,female:d,hero:g,ecorche:m,clips:yM(x),psx:_.scene}}function ch(n){let e=[];n.updateMatrixWorld(!0),n.traverse(c=>{c.isSkinnedMesh&&e.push(c)});let t=e.find(c=>!/Eye|HeroGear/i.test(c.material.name)),i=e.filter(c=>/Eye/i.test(c.material.name));if(!t||!i.length)return;let s=c=>c.skeleton.bones.length===t.skeleton.bones.length&&c.skeleton.bones.every((h,f)=>h===t.skeleton.bones[f])&&c.bindMatrix.equals(t.bindMatrix),r=i.filter(s);if(!r.length)return;let a=Object.keys(t.geometry.attributes).filter(c=>r.every(h=>h.geometry.attributes[c])),o=(c,h)=>{let f=new Tt;for(let u of a)f.setAttribute(u,c.attributes[u]);return c.index&&f.setIndex(c.index),f.setAttribute("aEye",new ot(new Float32Array(c.attributes.position.count).fill(h),1)),f},l=Tn([o(t.geometry,0),...r.map(c=>o(c.geometry,1))]);if(l){t.geometry=l;for(let c of r)c.parent.remove(c)}}var xM=/spine|neck|Head|clavicle|upperarm|lowerarm|hand|index|middle|pinky|ring|thumb/;function Zm(n,e){let t=n.tracks.filter(i=>xM.test(i.name.split(".")[0])===e);return new Mi(n.name+(e?"_U":"_L"),n.duration,t)}var _M=/index|middle|pinky|ring|thumb/;function yM(n){for(let s of Object.keys(n))/^z[A-Z]/.test(s)&&(n[s]=new Mi(s,n[s].duration,n[s].tracks.filter(r=>!_M.test(r.name))));let e=n,t={},i={};for(let s of Object.keys(n))t[s]=Zm(n[s],!0),i[s]=Zm(n[s],!1);return{full:e,U:t,L:i}}var bM={hero:{hero:1,pants:2764598,boots:2761242,shirt:4410419,vest:2765344,sleeve:.8,skin:[1,1,1],mask:-1,zombie:0,hat:0},raider:{pants:4864555,boots:2300950,shirt:7217948,vest:3878693,sleeve:.5,skin:[1,.96,.92],mask:1907997,zombie:0,hat:5903890}},$m=[7040858,8019786,5201262,9077104,6179410,10130568],Km=[3884630,4931635,3093047,5591626];function vM(n,e){let t=new Ft({map:n.map}),i={uPants:{value:new Me(e.pants)},uBoots:{value:new Me(e.boots)},uShirt:{value:new Me(e.shirt)},uVest:{value:new Me(e.vest)},uSkin:{value:new C(...e.skin)},uSleeve:{value:e.sleeve},uMask:{value:new Me(e.mask<0?0:e.mask)},uHasMask:{value:e.mask<0?0:1},uZombie:{value:e.zombie},uHat:{value:new Me(e.hat||0)},uHasHat:{value:e.hat?1:0},uSeed:{value:Math.random()*10},uFlash:{value:0},uEye:{value:new Me(e.zombie>.5?14209696:1840144)},uHero:{value:e.hero?1:0},uWrist:{value:.6},uDissolve:{value:0},uRaw:{value:e.raw?1:0}};return ws(t,"apo-cloth",{uniforms:i,vertex:[["#include <common>",`#include <common>
varying vec3 vBind; attribute float aEye; varying float vEye;`],["#include <begin_vertex>",`#include <begin_vertex>
vBind = position; vEye = aEye;`]],fragment:[["#include <common>",`#include <common>
varying vec3 vBind; varying float vEye; uniform vec3 uEye;
uniform vec3 uPants,uBoots,uShirt,uVest,uMask,uHat; uniform float uHasHat; uniform vec3 uSkin; uniform float uSleeve,uHasMask,uZombie,uSeed,uFlash,uHero,uWrist,uDissolve,uRaw;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`],["#include <map_fragment>",`#include <map_fragment>
{
  vec3 b=vBind; float ax=abs(b.x);
  vec3 skin=diffuseColor.rgb*uSkin;
  if(uZombie>0.5){ float g=dot(skin,vec3(.33)); skin=mix(skin,vec3(g*.78,g*.92,g*.74),.75*clamp((uZombie-.5)*2.5,.0,1.)); skin*=.85+.3*vn(b*14.+uSeed); }
  vec3 col=skin; float cloth=0.;
  float fold=.82+.3*vn(b*vec3(10.,26.,10.)+uSeed);
  if(b.y<.12){col=uBoots;cloth=1.;}
  else if(b.y<1.0 && ax<.32){col=uPants*fold;cloth=1.;}
  else if((b.y<1.52 && (ax<.235 || (b.y>1.3 && ax<uSleeve))) || (b.y<1.63 && b.y>1.4 && (b.y<1.565 || ax>.088) && ax<min(uSleeve,.3))){ // v0.45.0 : col rond, le haut du torse et des \xE9paules couvert jusqu'au cou (vu de la cam\xE9ra haute, le t-shirt s'arr\xEAtait aux pectoraux)
    col=uShirt*fold; cloth=1.;
    if((uZombie<.5 || dot(uVest,vec3(1.))>.01) && ax<.2 && b.y>1.04 && b.y<1.44) col=uVest*(.9+.2*vn(b*30.)); // gilet : humains, et Blind\xE9
  }
  if(uHasHat>.5 && b.y>1.69 + .03*sin(b.x*9.)) col=uHat*(.85+.25*vn(b*40.));
  if(uHasMask>.5 && b.y>1.575 && b.y<1.66 && b.z>.0) col=uMask;
  if(uHero>.5){ // v0.46.0 : d\xE9tails du h\xE9ros (image retouch\xE9e d'Alec)
    if(b.y<.2 && ax<.32){ // bottes montantes en cuir, semelle crant\xE9e, la\xE7age
      col=uBoots*(.8+.35*vn(b*60.)); if(b.y<.035) col=vec3(.012)*(.8+.4*step(.5,fract(b.z*90.)));
      if(b.z>.03 && b.y>.06 && b.y<.19 && abs(fract(b.y*55.)-.5)<.18 && abs(abs(b.x)-.1)<.025) col=vec3(.075,.06,.045);
    } else if(b.y<1. && ax<.32){ // pantalon de toile, poche cargo sur la cuisse, genoux us\xE9s
      col=vec3(.032,.035,.043)*fold*(.9+.2*vn(b*120.));
      vec2 pk=vec2(b.z,b.y-.6); if(ax>.1 && abs(pk.x)<.055 && abs(pk.y)<.075){ col*=1.08; if(abs(pk.x)>.048||abs(pk.y)>.068||abs(pk.y-.05)<.004) col*=.6; }
      if(b.z>0. && abs(b.y-.5)<.07) col*=1.+1.2*smoothstep(.45,.8,vn(b*40.));
    }
    // planches d'Alec : pull vert c\xF4tel\xE9 \xE0 col roul\xE9 (pas de gilet), ceinture de cuir \xE0 boucle, barbe courte
    float nk=1.615-.25*b.z;
    if((cloth>.5 && b.y>=1.0) || (b.y>1.5 && b.y<nk && ax<.09)){ float rib=b.y>1.56 ? .5+.5*sin(atan(b.x,b.z)*44.) : .5+.5*sin(b.x*520.); col=uShirt*(.86+.2*rib)*(.85+.3*vn(b*25.)); cloth=1.; }
    if(abs(b.y-1.015)<.03 && ax<.3){ col=vec3(.045,.036,.028)*(.8+.4*vn(b*90.)); if(abs(b.x)<.035 && b.z>0.) col=vec3(.2,.19,.17); }
    if(cloth<.5 && b.z>.02 && b.y>nk && b.y<1.675 && ax<.09){ float bd=smoothstep(1.675,1.645,b.y)*smoothstep(.02,.05,b.z); col=mix(col,vec3(.05,.04,.032),.75*bd*(.55+.45*vn(b*420.))); }
    float g=ax-uWrist; // gants sans doigts olive, du poignet aux phalanges
    if(b.y>1.2 && g>-.035 && g<.065) col=vec3(.05,.062,.03)*(.8+.4*vn(b*150.))*(1.-.25*step(.055,g));
    if(uHasHat>.5 && b.y>1.69 + .03*sin(b.x*9.)){ // bonnet en maille c\xF4tel\xE9e, revers
      float ang=atan(b.x,b.z); col=uHat*(.55+.6*(.5+.5*sin(ang*64.)))*(.85+.3*vn(b*80.));
      if(b.y<1.74 + .03*sin(b.x*9.)) col*=.85+.12*sin(b.y*700.);
    }
  }
  if(uZombie>.5){
    float n=vn(b*7.+uSeed*3.);
    if(cloth>.5 && n>.68+.2*(1.-uZombie)) col=skin*.9; // Coureur (uZombie 0,6) : v\xEAtements moins d\xE9chir\xE9s
    float bl=vn(b*5.+uSeed*7.+11.);
    col=mix(col,vec3(.22,.03,.02),smoothstep(.74,.84,bl)*.8);
  }
  if(uRaw>.5) col=diffuseColor.rgb*uSkin; // v0.59.0 : mod\xE8le textur\xE9 tel quel (l'\xC9corch\xE9), sans v\xEAtements peints
  if(vEye>.5) col=uEye; // yeux fondus dans le corps
  diffuseColor.rgb=mix(col,vec3(1.,.35,.25),uFlash);
}`],["#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(uDissolve>0.){ // v0.49.0 : corps qui se consume (pri\xE8re, exorcisme) : trous de bruit, bord incandescent, chair noircie
  float n=vn(vBind*vec3(14.,9.,14.)+uSeed)*.65+vn(vBind*45.+uSeed)*.35, th=uDissolve*1.25-.15;
  if(n<th) discard;
  float e=1.-smoothstep(0.,.09,n-th);
  diffuseColor.rgb*=1.-.95*min(1.,uDissolve*2.5); // charbon
  totalEmissiveRadiance+=vec3(4.5,1.3,.25)*e+vec3(.35,.07,.01)*(1.-uDissolve)*min(1.,uDissolve*6.);
}`]]})}function MM(n){let e={uT:{value:0},uFlow:{value:0}},t=ws(new Zi({map:n,side:zt,roughness:1,metalness:0}),"apo-gear",{uniforms:e,vertex:[["#include <common>",`#include <common>
uniform float uT, uFlow;`],["#include <begin_vertex>",`#include <begin_vertex>
  { float sk = smoothstep(1.0, .42, position.y) * step(.275, position.y);
    if (sk > 0.) { float ang = atan(position.x, position.z);
      float w = sin(ang * 3. + uT * 5.2 + position.y * 9.) * .6 + sin(ang * 5. - uT * 3.4 + position.y * 14.) * .4;
      transformed.xz += normalize(position.xz + vec2(1e-4)) * w * sk * (.004 + .024 * uFlow); } }`]],fragment:[["#include <map_fragment>",`#include <map_fragment>
  float gearR = 1.;
  #ifdef USE_MAP
  gearR = sampledDiffuseColor.a;
  #endif
  diffuseColor.a = 1.;
  if (!gl_FrontFacing) { diffuseColor.rgb = vec3(.014, .012, .01); gearR = 1.; }`],["#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
  roughnessFactor *= gearR;`]]});return t.userData.gu=e,delete t.userData.u,t}var SM=(()=>{let n=new xt(.04,.2,.05);n.translate(0,.07,0);let e=new xt(.036,.055,.11);return e.rotateX(-.25),e.translate(0,-.005,-.06),Tn([n,e])})(),hh=new Ft({color:1710620}),Qf=(()=>{let n=[],e=[];for(let r of[-.021,.021]){let a=new Pn(.02,.02,.4,8);a.translate(r,.2,.012),n.push(a)}let t=new xt(.075,.1,.06);t.translate(0,-.02,.004),n.push(t);let i=new xt(.07,.16,.035);i.translate(0,.13,-.02),e.push(i);let s=new xt(.045,.06,.15);return s.rotateX(-.35),s.translate(0,-.05,-.07),e.push(s),{steel:Tn(n),wood:Tn(e)}})(),EM=new Ft({color:5913122}),ed=(()=>{let n=[],e=[],t=new xt(.06,.34,.08);t.translate(0,.1,.01),n.push(t);let i=new Pn(.014,.014,.3,8);i.translate(0,.42,.03),n.push(i);let s=new xt(.04,.07,.15);s.rotateX(.3),s.translate(0,.12,-.09),n.push(s);let r=new xt(.07,.18,.07);r.translate(0,.3,.01),e.push(r);let a=new xt(.04,.05,.11);a.rotateX(-.3),a.translate(0,-.02,-.06),e.push(a);let o=new xt(.05,.22,.09);return o.translate(0,-.17,-.01),e.push(o),{steel:Tn(n),poly:Tn(e)}})(),td=(()=>{let n=[],e=[],t=new Pn(.05,.05,.95,10);t.translate(0,.18,.09),n.push(t);let i=new xt(.04,.05,.12);i.rotateX(-.3),i.translate(0,-.01,-.02),n.push(i);let s=new io(.075,.2,10);s.translate(0,.75,.09),e.push(s);let r=new Pn(.075,.05,.08,10);return r.translate(0,.62,.09),e.push(r),{tube:Tn(n),head:Tn(e)}})(),wM=new Ft({color:4870710}),TM=new Ft({color:7040602});function AM(n){let e={pants:Km[Math.random()*Km.length|0],boots:2762016,shirt:$m[Math.random()*$m.length|0],vest:0,sleeve:Math.random()<.5?.34:.62,skin:[1,1,1],mask:-1,zombie:1};if(n){let{fresh:t,...i}=n;Object.assign(e,i),t&&(e.zombie=.6)}return e}{let n=_s.prototype.update;_s.prototype.update=function(){this._hold||n.call(this)}}function Jm(n,e,t=!1,i=null,s=null){let r=i?.model&&n[i.model]?i.model:null;if(s&&e==="zombie"&&!r){let x=s.take(t,i);if(x)return x}let a=null,o=r?n[r]:e==="hero"&&n.hero?n.hero:t?n.female:n.male,l=ih(o.scene),c=bM[e];e==="zombie"&&(c=AM(i));let h=[],f={},u=null;if(l.traverse(x=>{x.isBone&&(f[x.name]=x),x.isSkinnedMesh&&(x.frustumCulled=!0,x.castShadow=!0,x.material.name==="HeroGear"?x.material=u||(u=MM(x.material.map)):/Eye/i.test(x.material.name)?(x.material=new on({color:e==="zombie"?14209696:1840144}),x.castShadow=!1):(x.material=vM(x.material,c),h.push(x.material)))}),e!=="zombie"&&f.hand_r){let x=Mr("pistol")||new it(SM,hh);if(x.position.set(-.01,.05,.04),x.rotation.set(-.22,-.025,-.031),x.castShadow=!0,f.hand_r.add(x),e==="hero"){let v=new bt,b=Mr("shotgun");b?v.add(b):v.add(new it(Qf.steel,hh),new it(Qf.wood,EM)),v.position.copy(x.position),v.rotation.copy(x.rotation),v.visible=!1,v.traverse(w=>{w.castShadow=!0}),f.hand_r.add(v);let M=w=>{let y=new bt;for(let[S,P]of w)y.add(new it(S,P));return y.position.copy(x.position),y.rotation.copy(x.rotation),y.visible=!1,y.traverse(S=>{S.castShadow=!0}),f.hand_r.add(y),y};a={pistol:x,shotgun:v,rifle:M(Mr("rifle")?[[Mr("rifle").geometry,Mr("rifle").material]]:[[ed.steel,hh],[ed.poly,hh]]),rpg:M([[td.tube,wM],[td.head,TM]])}}}l.updateMatrixWorld(!0),l.traverse(x=>{x.isSkinnedMesh&&(x.computeBoundingSphere(),x.boundingSphere.radius*=1.7,x.userData.sph0=x.boundingSphere.clone())});let d=[];l.traverse(x=>{x.isSkinnedMesh&&d.push(x)});let p=d.find(x=>x.material.userData.u);for(let x of d){if(!p||x===p)continue;let v=x.skeleton,b=p.skeleton;v.bones.length===b.bones.length&&v.bones.every((M,w)=>M===b.bones[w]&&v.boneInverses[w].equals(b.boneInverses[w]))&&(v.dispose(),x.skeleton=b)}if(e==="hero"&&p){let x=p.skeleton.bones.findIndex(v=>v.name==="hand_l");x>=0&&(p.material.userData.u.uWrist.value=Math.abs(new C().setFromMatrixPosition(p.skeleton.boneInverses[x].clone().invert()).x))}let _=null,m=null;if(e==="hero"&&p&&f.pan_fl){_=new lh(p.skeleton,f),_.gu=u?.userData.gu||null;let x=l.getObjectByName("HeroHoodUp"),v=l.getObjectByName("HeroHoodDown");m=b=>{x&&(x.visible=!!b),v&&(v.visible=!b)},m(!1)}let g=new uo(l);return Ym(l),{root:l,mixer:g,bones:f,mats:h,guns:a,pans:_,setHood:m,model:r}}var rA=new C,aA=new C,oA=new C(0,1,0);var Qm={ammo:{label:"Balles",ring:14729312,apply:(n,e)=>{let t=Math.max(1,Math.round(ls.pistol.pickup*e.D.ammo));n.inv.pistol.reserve+=t,e.toast(`+${t} balles`)}},shells:{label:"Cartouches",ring:16751168,apply:(n,e)=>{let t=Math.max(1,Math.round(ls.shotgun.pickup*e.D.ammo));n.inv.shotgun.reserve+=t,e.toast(`+${t} cartouches`)}},med:{label:"Trousse",ring:16732240,can:n=>n.hp<Vo.hp,apply:(n,e)=>{n.hp=Math.min(Vo.hp,n.hp+Vo.medHeal),e.toast(`+${Vo.medHeal} sant\xE9`)}},lure:{label:"P\xE9tard",ring:7000319,apply:(n,e)=>{n.lures++,e.toast("+1 p\xE9tard (leurre)")}},shotgun:{label:"Canon sci\xE9",ring:16751168,apply:(n,e)=>{let t=n.inv.shotgun;t.owned=!0,t.ammo=ls.shotgun.mag,t.reserve+=Math.max(1,Math.round(ls.shotgun.pickup*e.D.ammo)),n.switchWeapon("shotgun"),e.toast("Canon sci\xE9 ramass\xE9")}},rifle:{label:"Fusil d'assaut",ring:10145904,apply:(n,e)=>{let t=n.inv.rifle,i=ls.rifle,s=!t.owned;t.owned=!0,s&&(t.ammo=i.mag),t.reserve+=Math.max(1,Math.round(i.start*e.D.ammo)),n.switchWeapon("rifle"),e.toast(s?"Fusil d'assaut : tir automatique":`+${i.start} balles de fusil`)}},rammo:{label:"Chargeur",ring:10145904,apply:(n,e)=>{let t=Math.max(1,Math.round(ls.rifle.pickup*e.D.ammo));n.inv.rifle.reserve+=t,e.toast(n.inv.rifle.owned?`+${t} balles de fusil`:`+${t} balles de fusil (sans fusil)`)}},rpg:{label:"Lance-roquettes",ring:16734762,apply:(n,e)=>{let t=n.inv.rpg,i=ls.rpg,s=!t.owned;t.owned=!0,s&&(t.ammo=i.mag),t.reserve=Math.min(i.maxReserve,t.reserve+i.start),n.switchWeapon("rpg"),e.toast(s?"Lance-roquettes : munitions rares":"+1 roquette")}},rocket:{label:"Roquette",ring:16734762,can:n=>n.inv.rpg.reserve<ls.rpg.maxReserve,apply:(n,e)=>{n.inv.rpg.reserve++,e.toast(`+1 roquette (${n.inv.rpg.reserve+n.inv.rpg.ammo})`)}}};for(let[n,e]of Object.entries(Wm))e.dur&&(Qm["m_"+n]={label:e.name,ring:15261896,can:t=>!(t.meleeW&&t.meleeW.dur>2),apply:(t,i)=>{t.meleeW={kind:n,dur:e.dur},i.toast(`${e.name} ramass\xE9e : bouton Frapper`)}});for(let[n,e]of Object.entries(Kf))Qm["t_"+n]={label:e.name,ring:12108968,can:t=>!t.held,apply:(t,i)=>{t.held=n,i.toast(`${e.name} en main : bouton Lancer`)}};var uh={"appel.01":["AIDEZ-NOUS","PLEASE SAVE US"],"appel.02":["\xC0 L'AIDE","HELP"],"appel.03":["3 VIVANTS DEDANS","3 ALIVE INSIDE"],"appel.04":["TOUJOURS L\xC0","STILL HERE"],"appel.05":["BOUFFE ICI \u2193","FOOD INSIDE \u2193"],"appel.06":["ENFANTS DEDANS","KIDS INSIDE"],"appel.07":["MAMAN, ON EST PARTIS AU NORD","MOM, WE WENT NORTH"],"appel.08":["PARTIS \xC0 LA GARE","GONE TO THE STATION"],"appel.09":["ATTENDEZ-NOUS","WAIT FOR US"],"appel.10":["CL\xC9 SOUS LE POT","KEY UNDER THE POT"],"appel.11":["TOIT \u2191","ROOF \u2191"],"appel.12":["EAU \u2193","WATER \u2193"],"appel.13":["BESOIN DE M\xC9DOCS","NEED MEDS"],"appel.14":["TIREZ PAS","DON'T SHOOT"],"appel.15":["L\xC9O, JE SUIS \xC0 L'\xC9COLE","LEO, I'M AT SCHOOL"],"appel.16":["RETOUR \xC0 L'AUBE","BACK AT DAWN"],"appel.17":["JOUR 12","DAY 12"],"appel.18":["CHUT. ILS ENTENDENT.","HUSH. THEY HEAR."],"appel.19":["SOS","SOS"],"appel.20":["ON VOUS A VUS. VENEZ.","WE SAW YOU. COME."],"appel.21":["ON EST AU 14","WE'RE AT NO. 14"],"appel.22":["MAMIE EST REST\xC9E","GRANDMA STAYED"],"appel.23":["TAPEZ 3 FOIS","KNOCK 3 TIMES"],"appel.24":["PAR LE M\xC9TRO \u2191","THROUGH THE METRO \u2191"],"appel.25":["ON A SUIVI LES RAILS","WE FOLLOWED THE RAILS"],"appel.26":["QUI A VU JADE ?","WHO HAS SEEN JADE?"],"renonce.01":["PERSONNE NE VIENDRA","NO ONE IS COMING"],"renonce.02":["DIEU EST PARTI","GOD LEFT"],"renonce.03":["TROP TARD","TOO LATE"],"renonce.04":["PARDONNEZ-NOUS","FORGIVE US"],"renonce.05":["NOUS PARDONNERONS","WE WILL FORGIVE"],"renonce.06":["NOUS N'OUBLIERONS PAS","WE WON'T FORGET"],"renonce.07":["N'OUVREZ PAS","DON'T OPEN"],"renonce.08":["INFECT\xC9S DEDANS","INFECTED INSIDE"],"renonce.09":["TOUS MORTS","ALL DEAD"],"renonce.10":["D\xC9SOL\xC9","SORRY"],"renonce.11":["ON A ESSAY\xC9","WE TRIED"],"renonce.12":["ELLE S'EST RETOURN\xC9E","SHE TURNED"],"renonce.13":["\xC7A A \xC9T\xC9 RAPIDE","IT WAS QUICK"],"renonce.14":["QU'ILS BR\xDBLENT","LET THEM BURN"],"renonce.15":["PLUS RIEN","NOTHING LEFT"],"renonce.16":["C'\xC9TAIENT NOS VOISINS","THEY WERE NEIGHBOURS"],"renonce.17":["LE DERNIER \xC9TEINT","LAST ONE OUT"],"renonce.18":["LE CIEL EST VIDE","SKY'S EMPTY"],"renonce.19":["ENTERREZ-MOI ICI","BURY ME HERE"],"renonce.20":["ADIEU","GOODBYE"],"renonce.21":["LA C\xD4TE EST PERDUE","THE HILL IS LOST"],"renonce.22":["ILS MONTENT","THEY'RE COMING UP"],"renonce.23":["NE DESCENDEZ PAS","DON'T GO DOWN"],"renonce.24":["ON A FERM\xC9 LES GRILLES","WE SHUT THE GATES"],"renonce.25":["LE TRAIN NE VIENDRA PAS","NO TRAIN IS COMING"],"renonce.26":["GAR\xC9S ICI. MORTS ICI.","PARKED HERE. DIED HERE."],"coutume.01":["ALL PRAY ONCE. THEN MOVE.","ALL PRAY ONCE. THEN MOVE."],"coutume.02":["UNE FOIS.","ONCE."],"coutume.03":["PRIE. PUIS COURS.","PRAY. THEN RUN."],"coutume.04":["UNE PRI\xC8RE CHACUN","ONE PRAYER EACH"],"coutume.05":["PAS DEUX","NOT TWICE"],"coutume.06":["PRIE UNE FOIS. VIS.","PRAY ONCE. LIVE."],"coutume.07":["DEUX, C'EST ATTENDRE","TWICE IS WAITING"],"coutume.08":["N'ATTENDS PAS","DON'T WAIT"],"coutume.09":["\xC0 GENOUX. DEBOUT. VA.","KNEEL. RISE. GO."],"coutume.10":["ESP\xC8RE UNE FOIS","HOPE ONCE"],"coutume.11":["UNE SUFFIT","ONE IS ENOUGH"],"coutume.12":["DIS-LE. PUIS L\xC8VE-TOI.","SPEAK. THEN STAND."],"coutume.13":["PAS DE MIRACLE","NO MIRACLE COMING"],"coutume.14":["PRIE POUR EUX. UNE FOIS.","PRAY FOR THEM. ONCE."],"coutume.15":["PUIS BOUGE.","THEN MOVE."],"coutume.16":["DIS-LE UNE FOIS","SAY IT ONCE"],"coutume.17":["PRIE UNE FOIS","ALL PRAY ONCE"],"coutume.18":["UN SOUFFLE. UNE PRI\xC8RE.","ONE BREATH. ONE PRAYER."],"coutume.19":["LA DEUXI\xC8ME TUE","THE SECOND KILLS"],"coutume.20":["SOUVIENS-TOI. BOUGE.","REMEMBER. MOVE."],"coutume.21":["UNE FOIS. DANS LE NOIR.","ONCE. IN THE DARK."],"coutume.22":["L\xC8VE-TOI. MARCHE.","RISE. WALK."],"coutume.23":["PRIE BAS","PRAY LOW"],"coutume.24":["DIS SON NOM. PASSE.","SAY THE NAME. PASS."],"secte.01":["PRIEZ TOUJOURS","PRAY ALWAYS"],"secte.02":["ENCORE. ENCORE. ENCORE.","AGAIN. AGAIN. AGAIN."],"secte.03":["LE CIEL R\xC9POND","THE SKY ANSWERS"],"secte.04":["BR\xDBLE ET \xC9L\xC8VE-TOI","BURN AND RISE"],"secte.05":["LA MORT POUR TOUS","DEATH FOR ALL"],"secte.06":["N'ARR\xCATEZ JAMAIS","NEVER STOP"],"secte.07":["UNE FOIS, C'EST LA PEUR","ONCE IS FEAR"],"secte.08":["IL NOUS ENTEND","HE HEARS US"],"secte.09":["NOURRIS LA LUMI\xC8RE","FEED THE LIGHT"],"secte.10":["RETOURNE-TOI ET SOIS LIBRE","TURN AND BE FREE"],"secte.11":["LA FI\xC8VRE EST UNE GR\xC2CE","THE FEVER IS GRACE"],"secte.12":["PRIE JUSQU'\xC0 CHANGER","PRAY UNTIL YOU CHANGE"],"secte.13":["LES CENDRES SONT SAINTES","ASHES ARE HOLY"],"secte.14":["OUVRE LA BOUCHE","OPEN YOUR MOUTH"],"secte.15":["NOUS SOMMES LA R\xC9PONSE","WE ARE THE ANSWER"],"secte.16":["PRIEZ TOUJOURS","PRAY ALWAYS","UNE FOIS","ONCE"],"secte.17":["IL ARRIVE","HE IS COMING"],"secte.18":["LE CIEL A FAIM","THE SKY IS HUNGRY"],"secte.19":["B\xC9NIS SOIENT LES RETOURN\xC9S","BLESSED ARE THE TURNED"],"secte.20":["PRIE AVEC NOUS","PRAY WITH US"],"secte.21":["DESCENDEZ VERS LUI","GO DOWN TO HIM"],"secte.22":["ICI ON PRIE SANS FIN","HERE WE PRAY WITHOUT END"],"secte.23":["LE NOIR \xC9COUTE","THE DARK LISTENS"],"secte.24":["RESTE \xC0 GENOUX","STAY ON YOUR KNEES"],"poste9.01":["ZONE 9 \u2014 NETTOY\xC9E","ZONE 9 \u2014 CLEARED"],"poste9.02":["PRIER = PERDRE","PRAYER WASTES TIME"],"poste9.03":["BOUGE OU CR\xC8VE","MOVE OR DIE"],"poste9.04":["POSTE DE CONTR\xD4LE 9","CHECKPOINT 9"],"poste9.05":["ENTR\xC9E INTERDITE","NO ENTRY"],"poste9.06":["QUARANTAINE","QUARANTINE"],"poste9.07":["SECTEUR FERM\xC9","SECTOR CLOSED"],"poste9.08":["VISEZ LA T\xCATE","SHOOT THE HEAD"],"poste9.09":["NETTOY\xC9 LE 04/11","CLEARED 04/11"],"poste9.10":["8 SECONDES = MORT","8 SECONDS = DEAD"],"poste9.11":["PAS DE CUR\xC9S","NO PRIESTS"],"poste9.12":["TENEZ LA LIGNE","HOLD THE LINE"],"poste9.13":["\xC9VACUATION RAT\xC9E","EVAC FAILED"],"poste9.14":["PILLARDS ABATTUS","LOOTERS SHOT"],"poste9.15":["PRI\xC8RE INTERDITE","NO PRAYING HERE"],"poste9.16":["POSTE 9 \u2192 300 M","POST 9 \u2192 300 M"],"poste9.17":["COUVRE-FEU 18 H","CURFEW 6 PM"],"poste9.18":["CONFIANCE \xC0 L'ACIER","TRUST STEEL"],"poste9.19":["BR\xDBLEZ LES CORPS","BURN BODIES"],"poste9.20":["LE 9 TIENT","9 STANDS"],"poste9.21":["STATION CONDAMN\xC9E","STATION SEALED"],"poste9.22":["TIR SANS SOMMATION","WE SHOOT FIRST"],"poste9.23":["HALLES : INTERDIT LA NUIT","HALLES: NO ENTRY AT NIGHT"],"poste9.24":["DERNIER CONTR\xD4LE \u2191","LAST CHECKPOINT \u2191"],"poste9.25":["FILE UNIQUE","SINGLE FILE"],"passagers.01":["PASS\xC9S. PRI\xC9 UNE FOIS.","PASSED BY. PRAYED ONCE."],"passagers.02":["\u2192 EAU 2 KM","\u2192 2 KM WATER"],"passagers.03":["\u2190 PONT COUP\xC9","\u2190 BRIDGE OUT"],"passagers.04":["NUIT S\xDBRE \u2191","SAFE NIGHT \u2191"],"passagers.05":["HORDE \xC0 L'EST","HORDE EAST"],"passagers.06":["VOIES LIBRES","RAILS CLEAR"],"passagers.07":["NE T'ARR\xCATE PAS ICI","DON'T STOP HERE"],"passagers.08":["VILLE MORTE","CITY DEAD"],"passagers.09":["PROCHAINE VILLE : 14 KM","NEXT TOWN: 14 KM"],"passagers.10":["TROC \xC0 L'AUBE","TRADE AT DAWN"],"passagers.11":["ROUTE BLOQU\xC9E","ROAD BLOCKED"],"passagers.12":["UNE NUIT, PAS PLUS","ONE NIGHT ONLY"],"passagers.13":["\u2190 COUREURS","\u2190 RUNNERS"],"passagers.14":["CONTINUE DE MARCHER","KEEP WALKING"],"passagers.15":["\xC9GLISE = ABRI","CHURCH = SAFE"],"passagers.16":["POSTE 9 = P\xC9AGE","POST 9 = TAX"],"passagers.17":["ON \xC9TAIT 7","WE WERE 7"],"passagers.18":["LE NORD EST CALME","NORTH IS QUIET"],"passagers.19":["NE LAISSE RIEN","LEAVE NOTHING"],"passagers.20":["\u2191 ESSENCE","\u2191 GAS"],"passagers.21":["SUIS LES RAILS","FOLLOW THE RAILS"],"passagers.22":["LAMPE BASSE","KEEP YOUR LIGHT LOW"],"passagers.23":["QUAI B : SECTE","PLATFORM B: CULT"],"passagers.24":["LE 9 TIENT LA SORTIE","9 HOLDS THE EXIT"],"passagers.25":["RAME PLEINE","TRAIN IS FULL"]};var Rn=new URLSearchParams(typeof location<"u"?location.search:""),Ta=n=>Rn.has(n)?+Rn.get(n):null,eg={level:+Rn.get("level")||0,noGrass:Rn.get("grass")==="0",noRubble:Rn.get("rubble")==="0",procAssets:Rn.get("assets")==="proc",bench:!!Rn.get("bench"),benchPR:Ta("pr"),benchX:Ta("x"),benchZ:Ta("z"),intro:Rn.get("intro"),glcheck:Rn.has("glcheck"),lang:Rn.get("lang"),power:Rn.get("power"),hood:Rn.has("rain")||Rn.has("hood"),essai:Rn.get("essai"),essaiDens:Ta("dens"),essaiLod:Rn.get("lod")!=="0",essaiOuter:Ta("outer"),essaiNear:Ta("near")};var Aa=15723490,Sr={appel:{font:"Permanent Marker",label:"Survivants qui appellent",color:Aa,a:.92,wear:.35},renonce:{font:"Sedgwick Ave Display",label:"Survivants qui ont renonc\xE9",color:Aa,a:.62,wear:.6},coutume:{font:"Rubik Dirt",label:"La coutume et le Peintre",color:Aa,a:.9,wear:.3},secte:{font:"Pirata One",label:"La secte",color:Aa,a:.92,wear:.3},poste9:{font:"Rubik Distressed",label:"Le Poste 9",color:Aa,a:.92,wear:.4},passagers:{font:"Rubik Spray Paint",label:"Les Passagers",color:Aa,a:.92,wear:.4}},Ra=n=>n.split(".")[0],ng=n=>n.style==="brush"?`brush|${Sr[Ra(n.k)]?.font||"Knewave"}|${n.on==="wall"?1:0}|${Sr[Ra(n.k)]?.weight||400}`:n.style,RM=["fr","en"];function CM(){let n=eg.lang;return RM.includes(n)?n:"fr"}function ig(n,e="fr"){let t=uh[n];if(!t)return null;let i=e==="en"?1:0;return{text:t[i],struck:t[2+i]||null}}var fh=96,_n=72,nd=20,Us=1024,IM='"Saira Extra Condensed", Impact, "Arial Narrow", sans-serif',PM='Knewave, "Saira Extra Condensed", Impact, sans-serif',Xo=n=>n.split("|")[0],ph=n=>{let[e,t,,i]=n.split("|");return e==="brush"?`${i||400} ${_n}px "${t||"Knewave"}", ${PM}`:`${e==="spray"?600:800} ${_n}px ${IM}`},dh={stencil:6,spray:2,brush:1};function LM(n){let e=n.split(" "),t=n.length<=13||e.length<2?1:n.length<=27||e.length<3?2:3;if(t===1)return[n];let i=a=>Math.max(...a.map(o=>o.length))-a.slice(0,-1).filter(o=>/[.:]$/.test(o)).length*4,s=null,r=(a,o)=>e.slice(a,o).join(" ");for(let a=1;a<e.length;a++){if(t===2){let o=[r(0,a),r(a)];(!s||i(o)<i(s))&&(s=o);continue}for(let o=a+1;o<e.length;o++){let l=[r(0,a),r(a,o),r(o)];(!s||i(l)<i(s))&&(s=l)}}return s}var NM={O:.5,0:.5,Q:.5,D:.55,G:.5,A:.5,B:.38,P:.38,R:.38,4:.6,6:.5,8:.5,9:.5},Ca={"\u2190":Math.PI,"\u2192":0,"\u2191":-Math.PI/2,"\u2193":Math.PI/2},mh=_n*.78;function sg(n,e,t){let i=mh*.5,s=_n*.11,r=_n*.3;n.save(),n.translate(e,0),n.rotate(Ca[t]),n.beginPath(),n.moveTo(-i,-s),n.lineTo(i-r,-s),n.lineTo(i-r,-r),n.lineTo(i,0),n.lineTo(i-r,r),n.lineTo(i-r,s),n.lineTo(-i,s),n.closePath(),n.fill(),n.restore()}var DM=(n,e)=>e in Ca?mh:n.measureText(e).width;function gh(n,e,t){return[...e].map(i=>DM(n,i)+dh[Xo(t)])}function rg(n,e,t){return n.font=ph(t),gh(n,e,t).reduce((i,s)=>i+s,0)-dh[Xo(t)]}function ag(n,e,t){let i=LM(e.text);e.struck&&i.unshift(e.struck);let s=Math.max(...i.map((r,a)=>rg(n,r,t)*(e.struck&&a===0?.7:1)));return{lines:i,w:Math.min(Us-2*nd,Math.ceil(s))+2*nd,h:i.length*fh}}function OM(n,e,t,i,s,r){n.font=ph("stencil"),n.textBaseline="middle",n.textAlign="left";let a=gh(n,e,"stencil"),o=a.reduce((f,u)=>f+u,0)-dh.stencil,l=Math.min(1,s/o);n.save(),n.translate(t-o*l/2,i),n.scale(l,1);let c=()=>{let f=0;for(let u=0;u<e.length;u++)e[u]in Ca?sg(n,f+mh/2,e[u]):n.fillText(e[u],f,0),f+=a[u]};n.shadowColor="rgba(255,255,255,.55)",n.shadowBlur=9,n.globalAlpha=.35,c(),n.shadowBlur=0,n.globalAlpha=1,c(),n.globalCompositeOperation="destination-out";let h=0;for(let f=0;f<e.length;f++){let u=NM[e[f].normalize("NFD")[0]];u!==void 0&&n.fillRect(h+(a[f]-dh.stencil)*u-2.5,-_n*.6,5,_n*1.2),h+=a[f]}n.restore(),n.globalCompositeOperation="source-over"}function UM(n,e,t,i,s,r){n.font=ph("spray"),n.textBaseline="middle",n.textAlign="left";let a=gh(n,e,"spray"),o=a.reduce((h,f)=>h+f,0),l=Math.min(1,s/o);n.save(),n.translate(t-o*l/2,i),n.scale(l,1),n.lineJoin="round",n.strokeStyle="#fff",n.lineWidth=3.5;let c=0;for(let h=0;h<e.length;h++){let f=e[h],u=.94+r()*.12;if(n.save(),n.translate(c+a[h]/2,(r()-.5)*7),n.rotate((r()-.5)*.12),n.scale(u,u),n.shadowColor="#fff",n.shadowBlur=6,n.textAlign="center",f in Ca?sg(n,0,f):(n.fillText(f,0,0),n.strokeText(f,0,0)),n.restore(),f!==" "&&r()<.4){let d=c+a[h]*(.25+r()*.5),p=_n*.3,_=10+r()*34,m=2+r()*2.5,g=n.createLinearGradient(0,p,0,p+_);g.addColorStop(0,"rgba(255,255,255,.95)"),g.addColorStop(1,"rgba(255,255,255,.55)"),n.fillStyle=g,n.fillRect(d-m/2,p,m,_),n.fillStyle="rgba(255,255,255,.75)",n.beginPath(),n.ellipse(d,p+_,m*.75,m,0,0,7),n.fill(),n.fillStyle="#fff"}c+=a[h]}n.restore()}function kM(n,e,t,i,s,r,a){n.font=ph(a),n.textBaseline="middle",n.textAlign="center";let o=gh(n,e,a),l=o.reduce((d,p)=>d+p,0),c=Math.min(1,s/l);n.save(),n.translate(t-l*c/2,i),n.scale(c,1),n.lineCap="round",n.lineJoin="round";let h=[],f=0;for(let d=0;d<e.length;d++)h.push([f+o[d]/2,(r()-.5)*8,(r()-.5)*.1,.95+r()*.1]),f+=o[d];let u=(d,p)=>e.split("").forEach((_,m)=>{let[g,x,v,b]=h[m];if(n.save(),n.translate(g+d,x+p),n.rotate(v),n.scale(b,b),_ in Ca){n.rotate(Ca[_]);let M=mh*.42;n.lineWidth=_n*.17,n.beginPath(),n.moveTo(-M,0),n.lineTo(M,0),n.moveTo(M-_n*.26,-_n*.24),n.lineTo(M,0),n.lineTo(M-_n*.26,_n*.24),n.stroke()}else n.fillText(_,0,0);n.restore()});n.fillStyle="#fff",n.strokeStyle="#fff",n.globalAlpha=.55,u(2,1.5),n.globalAlpha=1,u(0,0),n.globalCompositeOperation="destination-out";for(let d=-_n*.6;d<_n*.6;d+=2.2+r()*2.2){let p=-10;for(;p<l+10;){let _=12+r()*70,m=-.06+(r()-.5)*.04;n.strokeStyle=`rgba(0,0,0,${.18+r()*.45})`,n.lineWidth=.8+r()*1.4,n.beginPath(),n.moveTo(p,d),n.lineTo(p+_,d+_*m),n.stroke(),p+=_+6+r()*40}}if(n.globalCompositeOperation="source-over",n.fillStyle="#fff",a.split("|")[2]==="1")for(let d=0;d<e.length;d++){if(e[d]===" "||r()>.32)continue;let p=h[d][0]+(r()-.5)*o[d]*.5,_=_n*.28+h[d][1],m=12+r()*30,g=3+r()*3;n.beginPath(),n.moveTo(p-g/2,_),n.lineTo(p-g*.3,_+m),n.lineTo(p+g*.3,_+m),n.lineTo(p+g/2,_),n.fill(),n.beginPath(),n.ellipse(p,_+m,g*.55,g*.75,0,0,7),n.fill()}n.restore()}function FM(n,e,t,i,s){let r=(()=>{let l=s>>>0;return()=>(l=l*1664525+1013904223>>>0)/4294967296})(),a=Xo(t)==="brush"?kM:Xo(t)==="spray"?UM:OM,o=i.w-2*nd;n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.fillStyle="#fff",i.lines.forEach((l,c)=>{let h=i.y+fh*(c+.5);if(e.struck&&c===0){n.save(),n.globalAlpha=.8,n.translate(i.x+i.w/2,h),n.scale(.7,.7),n.translate(-(i.x+i.w/2),-h),a(n,l,i.x+i.w/2,h,o/.7,r,t);let u=rg(n,l,t)/2+12;n.strokeStyle="#fff",n.lineWidth=9,n.lineCap="round";for(let d of[-1,1])n.beginPath(),n.moveTo(i.x+i.w/2-u,h+d*10-4),n.lineTo(i.x+i.w/2+u,h-d*12+2),n.stroke();n.restore();return}a(n,l,i.x+i.w/2,h,o,r,t)}),n.restore()}function tg(n,e,t,i){let s=e-n+2,r=new Float64Array(s*(i-t+2));for(let a=0;a<i-t+2;a++)for(let o=0;o<s;o++)r[a*s+o]=D(n+o,t+a);return(a,o)=>{let l=Math.floor(a),c=Math.floor(o),h=a-l,f=o-c,u=h*h*(3-2*h),d=f*f*(3-2*f),p=(c-t)*s+l-n,_=r[p],m=r[p+1],g=r[p+s],x=r[p+s+1];return _+(m-_)*u+(g-_)*d+(_-m-g+x)*u*d}}function zM(n,e,t,i,s){let r=s*.37,a=Math.floor,o=tg(a(r),a((t.w-1)/26+r),0,a((t.h-1)/26)),l=tg(a(r),a((t.w-1)/7+r),3,a((t.h-1)/7+3));for(let c=0;c<t.h;c++)for(let h=0;h<t.w;h++){let f=((t.y+c)*e+t.x+h)*4;if(!n[f+3])continue;let u=.62*o(h/26+r,c/26)+.38*l(h/7+r,c/7+3),d=Ot((u-.04-i*.26)/.3);D(h+s,c)<.03+i*.05&&(d*=.3),n[f+3]=n[f+3]*(.45+.55*d)}}function BM(n,e="fr"){let[,t]=mn(8),i=n.map((d,p)=>({i:p,g:{...d,style:ng(d)},ph:ig(d.k,e),m:null}));for(let d of i)d.m=ag(t,d.ph,d.g.style);let s=[...i].sort((d,p)=>p.m.h-d.m.h||p.m.w-d.m.w),r=[],a=0,o=0,l=0;for(let d of s)a+d.m.w>Us&&(a=0,o+=l,l=0),r[d.i]={x:a,y:o,w:d.m.w,h:d.m.h,lines:d.m.lines},a+=d.m.w,l=Math.max(l,d.m.h);let c=Math.max(fh,o+l),[h,f]=mn(Us,c),u=()=>{f.clearRect(0,0,Us,c),i.forEach(p=>FM(f,p.ph,p.g.style,r[p.i],97+p.i*131));let d=f.getImageData(0,0,Us,c);i.forEach(p=>zM(d.data,Us,r[p.i],(Sr[Ra(p.g.k)]?.wear??.4)*(Xo(p.g.style)==="brush"?1.25:p.g.style==="spray"?.8:1),97+p.i*131)),f.putImageData(d,0,0)};u();for(let d of r)Object.assign(d,{u0:d.x/Us,u1:(d.x+d.w)/Us,v0:1-(d.y+d.h)/c,v1:1-d.y/c});return{canvas:h,rects:r,paint:u,lineH:fh}}var SA=40*Math.PI/180;function HM(n){let e=Math.cos(n),t=Math.sin(n);return{right:new C(-e,0,t),fwd:new C(t,0,e)}}function og(n,e=CM()){let[,t]=mn(8),i=[];for(let s of n.graffiti||[]){let r={style:"brush",on:"ground",rot:0,size:.7,...s};if(r.on!=="ground"||!uh[r.k])continue;let a=ag(t,ig(r.k,e),ng(r)),o=a.lines.length,l=r.size*o*(a.w/a.h)*1.25+.6,c=r.size*o*1.25+.6,h=HM(r.rot);i.push({x:r.x,z:r.z,w:l,h:c,right:h.right,up:h.fwd,corners:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([f,u])=>[r.x+h.right.x*f*l/2+h.fwd.x*u*c/2,r.z+h.right.z*f*l/2+h.fwd.z*u*c/2])})}return i}function lg(n,e="fr"){let t=Object.keys(uh).filter(h=>Ra(h)===n),i=BM(t.map((h,f)=>({k:h,style:"brush",on:"wall"})),e),s=1024,[r,a]=mn(s,s),o=Math.min(1,s/i.canvas.height);a.fillStyle="#4a4742",a.fillRect(0,0,s,s);let[l,c]=mn(i.canvas.width,i.canvas.height);return c.drawImage(i.canvas,0,0),c.globalCompositeOperation="source-in",c.fillStyle="#"+new Me(Sr[n].color).getHexString(),c.fillRect(0,0,l.width,l.height),a.globalAlpha=Sr[n].a,a.drawImage(l,(s-i.canvas.width*o)/2,(s-i.canvas.height*o)/2,i.canvas.width*o,i.canvas.height*o),r}function cg(n,e){let{b:t,gAt:i}=e;n.build?.(e),e.shades=n.ambiance?.roofShadow==="map"?null:[];for(let s of n.structures||[])Pm[s.k](t,s,e);e.shades?.length&&e.root&&e.terrain&&e.root.add(Lm(e.shades,e.hAt,n.ambiance?.sun?.offset,n.ambiance?.roofShade??.5));for(let s of n.decor||[])e.decor(s);for(let s of n.wrecks||[])e.wreck(s);for(let[s,r,a,o,l,c]of n.runs||[])e.run(s,r,a,o,l,c);for(let s of n.streetRows||[])GM(t,i,s);e.litter=G0(n,e)}function hg(n,{b:e,root:t,phys:i,dest:s,terrain:r,psx:a,fir:o=qt.ready,onKit:l=null}){let c=(x,v)=>r.heightAt(x,v),h=(x,v)=>r.groundAt(x,v),f=[],u=[],d=[],p=[],_=n.ambiance?.night,m=[],g={b:e,root:t,phys:i,dest:s,terrain:r,psx:a,hAt:c,gAt:h,foot:f,def:n,firs:d,bushes:p,lights:m,flicker:u,groundMarks:og(n),low:(x,v,b,M)=>Math.min(x(v-M,b-M),x(v+M,b-M),x(v-M,b+M),x(v+M,b+M),x(v,b))-.04,clear:(x,v,b)=>f.every(M=>Math.hypot(M.x-x,M.z-v)>b+1),put(x,v,b,M={}){let w=a.place(x,v,(M.y??h(v,b))-(M.sink||0),b,M);w&&e.colliders.push(w)},run(x,v,b,M,w,{seg:y,skip:S=0,jitter:P=0,post:R=null,y:N=null,broken:k=null,brokenP:G=0,seed:I=0,step:W=!1}={}){let q=Math.hypot(M-v,w-b),H=Math.max(1,Math.round(q/y)),ne=Math.atan2(-(w-b),M-v);for(let X=0;X<H;X++){let te=X/H,ie=(X+1)/H,we=v+(M-v)*te,He=b+(w-b)*te,K=v+(M-v)*ie,xe=b+(w-b)*ie,Te=(we+K)/2,ke=(He+xe)/2,_e=D(X+I,I*3+1);if(R&&g.put(R,we,He,{y:N??h(we,He),rotY:ne}),_e<S)continue;let Ge=N??h(we,He),Mt=N??h(K,xe),Fe=Math.atan2(Mt-Ge,q/H),rt=k&&_e<S+G?k:x[(X+I)%x.length];g.put(rt,Te,ke,W?{y:Math.min(Ge,Mt)-.08,rotY:ne+(D(I,X)-.5)*P}:{y:(Ge+Mt)/2,rotY:ne+(D(I,X)-.5)*P,tiltZ:Fe})}},wreck({model:x,x:v,z:b,yaw:M=0,sink:w=0,roll:y=0,tint:S,shadow:P=!0}){e.colliders.push(a.carStatic(t,x,v,0,b,{rotY:M,sink:w,roll:y,tint:S,ground:h})),P&&f.push({x:v,z:b,yaw:M,hl:2.9,hw:1.35,a:.68})},decor(x){if(x.clear&&!g.clear(x.x,x.z,x.clear))return;let v=x.psx?null:hr[x.k],b=x.walk?c:h,M=x.y??(x.low?g.low(b,x.x,x.z,x.low):b(x.x,x.z));if(x.psx)g.put(x.psx,x.x,x.z,{rotY:x.yaw||0,y:M,collide:x.solid!==!1});else if(x.k==="tree"&&o){let y=x.scale??1,S=x.seed??0;d.push({x:x.x,y:M,z:x.z,h:6.2*y*(.85+.3*D(S,9)),rot:D(S,4)*6.28,v:S}),e.colliders.push([x.x,M+1.3*y,x.z,.16*y,1.3*y,.16*y,0])}else if(x.k==="bush"&&o){let y=x.seed??0;p.push({x:x.x,y:M,z:x.z,h:(x.scale??1)*(.8+.4*D(y,5)),rot:D(y,6)*6.28,v:y})}else x.k==="lamp"&&_&&(x={...x,lit:!0},m.push({x:x.x+(x.dir??1)*1.35,y:M+5.15,z:x.z,color:x.color,r:x.r,a:x.a})),v.make(e,x.x,M,x.z,x),l?.(x.k);let w=x.foot??v?.foot;w&&f.push({x:x.x,z:x.z,yaw:x.yaw||0,...w}),x.then&&g.decor(x.then)}};return g}function GM(n,e,{side:t,x:i,depth:s=7,z0:r,z1:a,w:o=[5,4],h:l=[7,7],shop:c=.5,escape:h=.4,seed:f=1}){let u=r;for(;u<a;){let d=Math.min(a-u,o[0]+D(f,t)*o[1]);a-u-d<3&&(d=a-u);let p=e(t*i,u),_=e(t*i,u+d);Co(n,{x0:t>0?i:-i-s,x1:t>0?i+s:-i,z0:u,z1:u+d,y0:Math.min(p,_)-.3,h:l[0]+D(t,f)*l[1],side:t,seed:f++,shop:Math.abs(_-p)<.8&&D(f,5)<c,escape:D(f,2)<h}),u+=d}}function ug({count:n=120,seed:e=1,dry:t=.4,areas:i,open:s=0,dens:r=1.6},a,o){let l=i||a?.walkable||[],c=[];if(c.patches=[],!l.length)return c;let h=(f,u)=>o.some(d=>$c(d,f,u,.25));for(let f=0;f<n;f++){let[u,d,p,_]=l[Math.floor(D(f,e)*l.length)%l.length],m=u+D(e,f)*(p-u),g=d+D(f,e+7)*(_-d);if(D(f,e+1)<.55){let M=Math.floor(D(f,e+2)*4),w=.2+D(f,e+3)*.7;M===0?m=u+w:M===1?m=p-w:M===2?g=d+w:g=_-w}if(h(m,g))continue;let x=6+Math.floor(D(f,e+4)*7),v=.45+D(f,e+5)*.8,b=D(f,e+6)<t?"grass_dry":"grass_medium_02";c.patches.push({x:m,z:g,R:v});for(let M=0;M<x;M++){let w=D(M,f+e)*6.283,y=v*Math.sqrt(D(f+e,M)),S=m+Math.cos(w)*y,P=g+Math.sin(w)*y;h(S,P)||c.push({p:b,x:S,z:P,v:[3,4,0][M%3],h:(.8+D(f,M+9)*.5)*(1.15-.4*y/v),yaw:w*3,shadow:!1})}}if(s>0){let f=(p,_)=>{let m=1e9;for(let g of o)m=Math.min(m,k0(g,p,_));return m},u=(p,_)=>{let m=0;for(let[g,x,v,b]of l)p>g&&p<v&&_>x&&_<b&&(m=Math.max(m,Math.min(p-g,v-p,_-x,b-_)));return m},d=new Set;for(let[p,_,m,g]of l)for(let x=Math.ceil(p/3)*3;x<m;x+=3)for(let v=Math.ceil(_/3)*3;v<g;v+=3){let b=x+","+v;if(d.has(b)||(d.add(b),D(x*1.7+e,v)>s))continue;let M=x+(D(v,x+e)-.5)*2.4,w=v+(D(x+e,v*1.3)-.5)*2.4,y=Math.min(f(M,w),u(M,w)+.8);if(y<2.2)continue;let S=Math.min(y-.6,1.3+D(M,w+e)*1.6),P=D(w,M+e)<t,R=Math.round(S*S*r);c.patches.push({x:M,z:w,R:S,m:1});for(let N=0;N<R;N++){let k=D(N,M*3+w)*6.283,G=S*Math.sqrt(D(M*3+w,N)),I=M+Math.cos(k)*G,W=w+Math.sin(k)*G;c.push({p:D(N,w)<.25!==P?"grass_dry":"grass_medium_02",x:I,z:W,v:[4,1,3][N%3],h:(.85+D(w,N+9)*.55)*(1.15-.35*G/S),yaw:k*3,shadow:!1})}}}return c}var qo=.75,fg=new Ie,dg=new vt,VM=new Qn,id=new C,WM=new C;function XM(n,e){let t=n.clone();return t.color.setScalar(e),t.side=zt,t.shadowSide=zt,ws(t,"psx-car-inside",{fragment:[["#include <color_fragment>",`#include <color_fragment>
  if (!gl_FrontFacing) diffuseColor.rgb *= vec3(0.13, 0.12, 0.11);`]]})}var xh=class{constructor(e){this.lib={},this.mats=new Map,this.place_=new Map,this.wrecks=[],e.updateMatrixWorld(!0);for(let t of e.children){let i=[],s=new Ie().copy(t.matrixWorld).invert();t.traverse(a=>{a.isMesh&&i.push({geo:a.geometry,mat:this._mat(a.material),local:new Ie().multiplyMatrices(s,a.matrixWorld)})});let r=new Dt;for(let a of i)a.geo.computeBoundingBox(),r.union(a.geo.boundingBox.clone().applyMatrix4(a.local));this.lib[t.name]={parts:i,bb:r}}}_mat(e){if(this.mats.has(e.uuid))return this.mats.get(e.uuid);let t=e.transparent||e.alphaTest>0||/fence/i.test(e.name);e.map&&(e.map.colorSpace=mt,e.map.anisotropy=4,e.map.userData.psx=!0,e.map.magFilter=kt,e.map.minFilter=Nn,e.map.generateMipmaps=!0,e.map.needsUpdate=!0);let i=new Ft({map:e.map,color:16777215,side:e.side,alphaTest:t?.45:0,transparent:!1});return i.name=e.name,this.mats.set(e.uuid,i),i}place(e,t,i,s,{rotY:r=0,scale:a=1,tiltX:o=0,tiltZ:l=0,collide:c=!0,minThick:h=.18}={}){let f=this.lib[e];if(!f)return null;dg.setFromEuler(VM.set(o,r,l,"YXZ"));let u=new Ie().compose(id.set(t,i,s),dg,WM.setScalar(a));if(this.place_.has(e)||this.place_.set(e,[]),this.place_.get(e).push(u),!c)return null;let d=f.bb.getCenter(new C).multiplyScalar(a),p=f.bb.getSize(new C).multiplyScalar(a/2);p.x=Math.max(p.x,h/2),p.z=Math.max(p.z,h/2);let _=d.clone().applyAxisAngle(id.set(0,1,0),r);return[t+_.x,i+d.y,s+_.z,p.x,p.y,p.z,r]}build(e){let t=new Map;for(let[i,s]of this.place_){let r=new Map;for(let a of s){let o=Bo(a.elements[14]);(r.get(o)||r.set(o,[]).get(o)).push(a)}for(let a of this.lib[i].parts){if(a.mat.name==="retro"){for(let o of s){let l=Bo(o.elements[14]);(t.get(l)||t.set(l,[]).get(l)).push(a.geo.clone().applyMatrix4(fg.multiplyMatrices(o,a.local))),this.retro=a.mat}continue}for(let o of r.values()){let l=new qi(a.geo,a.mat,o.length);o.forEach((c,h)=>l.setMatrixAt(h,fg.multiplyMatrices(c,a.local))),l.castShadow=!0,l.receiveShadow=!0,l.computeBoundingSphere(),e.add(l)}}}for(let i of t.values()){let s=new it(Tn(i),this.retro);s.castShadow=s.receiveShadow=!0,s.userData.ownGeo=!0,e.add(s);for(let r of i)r.dispose()}this.place_.clear()}carPieces(e,t=.82){let i=this.lib[e],s=new Ie().makeRotationY(Math.PI/2).multiply(new Ie().makeScale(qo,qo,qo)),r=i.parts.map(f=>{let u=f.geo.index?f.geo.toNonIndexed():f.geo.clone();return u.applyMatrix4(new Ie().multiplyMatrices(s,f.local)),{g:u,mat:f.mat}}),a=new Dt;for(let{g:f}of r)f.computeBoundingBox(),a.union(f.boundingBox);let o=a.max.x-a.min.x,l=[a.min.x+o*.33,a.min.x+o*.66],c=[0,1,2].map(()=>({bb:new Dt}));for(let{g:f}of r){let u=f.attributes.position;for(let d=0;d<u.count;d+=3){let p=(u.getX(d)+u.getX(d+1)+u.getX(d+2))/3,_=c[p<l[0]?0:p<l[1]?1:2].bb;for(let m=0;m<3;m++)_.expandByPoint(id.fromBufferAttribute(u,d+m))}}return{pieces:c,bb:a,whole:()=>{let f=new bt,u=[];for(let{g:d,mat:p}of r){let _=XM(p,t);u.push(_);let m=new it(d,_);m.castShadow=!0,m.receiveShadow=!0,m.userData.ownGeo=!0,f.add(m)}return f.userData.mats=u,f.userData.tint=t,f}}}carStatic(e,t,i,s,r,{rotY:a=0,pitch:o=0,roll:l=0,tint:c=.78,sink:h=0,ground:f=null}={}){let u=this.lib[t],d=new bt,p=[];for(let m of u.parts){let g=m.mat.clone();g.color.setScalar(c),p.push(g);let x=new it(m.geo,g);x.applyMatrix4(m.local),x.castShadow=!0,x.receiveShadow=!0,d.add(x)}d.userData.mats=p,d.userData.tint=c;let _=u.bb.getSize(new C).multiplyScalar(qo);if(f){let m=Math.cos(a),g=-Math.sin(a),x=-Math.sin(a),v=-Math.cos(a),b=_.z*.36,M=_.x*.36,w=(N,k)=>f(i+m*N+x*k,r+g*N+v*k),y=w(b,M),S=w(b,-M),P=w(-b,M),R=w(-b,-M);s=(y+S+P+R)/4,o+=-Math.atan2((y+S-P-R)/2,2*b),l+=Math.atan2((y+P-S-R)/2,2*M)}return d.scale.setScalar(qo),d.rotation.set(o,a+Math.PI/2,l,"YXZ"),d.position.set(i,s-h,r),e.add(d),this.wrecks.push(d),[i,s+_.y*.4,r,_.z/2,_.y*.4,_.x/2,a]}};var qM=new Map(Wt.props.map(n=>[n.id,n])),cn=(n,e,t=1)=>n.set(e,(n.get(e)||0)+t);function pg(n,e){if(!n)return[0,0,0];let t=Math.ceil(e.x1-e.x0),i=Math.ceil(e.z1-e.z0),s=document.createElement("canvas");s.width=t,s.height=i;let r=s.getContext("2d",{willReadFrequently:!0});r.fillStyle="#000",r.fillRect(0,0,t,i),n(r,{x:l=>l-e.x0,z:l=>l-e.z0,s:l=>l});let a=r.getImageData(0,0,t,i).data,o=[0,0,0];for(let l=0;l<a.length;l+=4)for(let c=0;c<3;c++)a[l+c]>24&&o[c]++;return o}function YM(n){let e={mats:new Set,psx:new Map,kit:new Map,kitProc:new Map,props:new Map,firs:0,firV:new Map,bushes:new Map,tiles:new Map,chars:new Map},t=n.terrain,i=(u,d)=>t.ground(u,d),s={groundAt:i,heightAt:(u,d)=>i(u,d)+(t.sidewalk?.(u,d)?t.curb:0)},r=(u,d,p)=>{let _=new cr;_.push=(x,v,{lit:b=!1,mat:M=0}={})=>(p&&!b&&e.mats.add(M),x.dispose(),x);let m={place:x=>(p&&cn(e.psx,x),null),carStatic:(x,v,b,M,w,{rotY:y=0}={})=>(p&&cn(e.psx,v),[b,.6,w,2.2,.6,1,y])},g=hg(n,{b:_,root:new bt,terrain:s,psx:m,fir:u,onKit:d});cg(n,g);for(let x of Object.values(n.doors||{})){let v=x.kit||"slidingGate";hr[v].make(_,x.x,x.y,x.z,x),d(v)}return{b:_,ctx:g}},{b:a,ctx:o}=r(!0,u=>cn(e.kit,u),!0);r(!1,u=>cn(e.kitProc,u),!1),e.firs=o.firs.length;for(let u of o.firs)cn(e.firV,u.v);for(let u of o.bushes)cn(e.bushes,u.v);let l=n.grass?ug(n.grass,n.nav,a.colliders):[];for(let u of[...n.scenery||[],...l])cn(e.props,u.p+":"+(u.v??0)%(qM.get(u.p)?.variants.length||1));cn(e.props,"propane_tank:0",(n.barrels||[]).length+(n.pickups||[]).filter(([u])=>u==="t_bonbonne").length);let c={psx:{carPieces:u=>(cn(e.psx,u),{pieces:[],whole:()=>new bt})},root:new bt};for(let u of n.covers||[]){let d=rf[u.type];if(!d)continue;let p=0;d.build({add:()=>p++,jit:_=>_,spec:u,dest:c,cover:{},baseY:0,quat:new vt,toWorld:(_,m)=>[_,m],register:()=>{},hp:d.hp}),p&&cn(e.tiles,d.tile,p)}let h=(n.covers||[]).filter(u=>u.type==="car").length+(n.wrecks||[]).length;h&&(n.barrels||[]).length&&cn(e.tiles,is.plain,h),cn(e.chars,"male:hero");let f=u=>Qu[u]?.model||"zombie";for(let u of n.script||[])for(let d of u.do||[])for(let[p,,,_]of d.spawn||[])cn(e.chars,(f(p)==="zombie"&&_?"female:":"male:")+f(p));if(n.horde!==!1)for(let[u,d]of Object.entries(Qu))d.horde&&(cn(e.chars,"male:"+d.model),cn(e.chars,"female:"+d.model));e.graf=new Map;for(let u of n.graffiti||[])cn(e.graf,Ra(u.k));return e.mat=pg(t.paintMaterials,t),e.grow=pg(t.paintGrowth,t),e}var ZM={asphalt:n=>n.mat[0]>0,asphalt2:n=>n.mat[0]>0,grass:(n,e)=>n.mat[2]>0||!!e.grass,concrete:n=>n.mat[1]>0||n.mats.has(Q.generic)||n.mats.has(Q.concrete),slabs:(n,e)=>(e.terrain.sidewalks||[]).length>0,leaves:n=>n.grow[0]>0,mud:n=>n.grow[1]>0,brick:n=>n.mats.has(Q.brick),plaster:n=>n.mats.has(Q.plaster),rust:n=>n.mats.has(Q.metal),stone:n=>n.mats.has(Q.stone)},$M=[["roof","Toit (gravier, bitume)",j0,n=>[Q.brick,Q.plaster,Q.roof].some(e=>n.mats.has(e))],["plaster","Enduit (taches, fissures)",$0,n=>n.mats.has(Q.plaster)],["metal","T\xF4le ondul\xE9e",K0,n=>n.mats.has(Q.metal)],["concrete","B\xE9ton proc\xE9dural",Y0,()=>!1,"Remplac\xE9 par la photo concrete en rendu par d\xE9faut (?assets=proc seulement)"],["brick","Brique proc\xE9durale",Z0,()=>!1,"Remplac\xE9e par la photo brick en rendu par d\xE9faut (?assets=proc seulement)"]],KM={sandbag:"Sacs de sable",crate:"Caisse en planches",concrete:"Bloc de b\xE9ton",plain:"Carton / neutre"},jM={male:[["hero","H\xE9ros"],["raider","Pillard"],["zombie","Zombie"]],female:[["zombie","Zombie"]]},JM=n=>/^(car\d+|police|taxi)$/.test(n),ad=new Intl.NumberFormat("fr-FR"),Yo=n=>n>=1e6?(n/1048576).toLocaleString("fr-FR",{maximumFractionDigits:1})+" Mo":Math.max(1,Math.round(n/1024))+" Ko",yg=n=>n>=1e3?(n/1e3).toLocaleString("fr-FR",{maximumFractionDigits:1})+" k tris":n+" tris",ai=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Y=null,QM=`
#lib{position:fixed;inset:0;z-index:40;background:#121113;color:#ece5d8;display:flex;flex-direction:column;font:14px/1.35 Barlow,system-ui,sans-serif;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left)}
#lib button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#lib button:focus-visible{outline:2px solid #ece5d8;outline-offset:2px}
.lb-head{display:flex;align-items:center;gap:8px;padding:8px 10px 6px;flex-wrap:wrap}
.lb-back{min-height:40px;padding:6px 14px 6px 10px;background:transparent;border:1px solid rgba(236,229,216,.35);font-weight:600!important}
.lb-title{font:800 24px/1 'Saira Extra Condensed',Impact,sans-serif;letter-spacing:.05em;margin:0 4px}
.lb-seg{display:flex;border:1px solid rgba(236,229,216,.3)}
.lb-seg button{border:0;background:transparent;color:rgba(236,229,216,.7)!important;min-height:38px;padding:4px 12px;font-weight:600!important;white-space:nowrap}
.lb-seg button.on{background:#e0592a;color:#140c08!important}
.lb-sum{margin-left:auto;font-size:12px;color:rgba(236,229,216,.6);white-space:nowrap}
.lb-chips{display:flex;gap:6px;overflow-x:auto;padding:0 10px 8px;touch-action:pan-x;scrollbar-width:none;flex:none}
.lb-chips::-webkit-scrollbar{display:none}
.lb-chip{flex:none;white-space:nowrap;border:1px solid rgba(236,229,216,.25);border-radius:16px;padding:3px 12px;min-height:34px;background:transparent;color:rgba(236,229,216,.7)!important;font-size:13px!important}
.lb-chip.on{border-color:#e0592a;color:#fff!important;background:rgba(224,89,42,.15)}
.lb-grid{flex:1;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:8px;padding:2px 10px calc(16px + env(safe-area-inset-bottom));align-content:start}
.lb-card{position:relative;display:flex;flex-direction:column;background:#1c1a1d;border:1px solid rgba(236,229,216,.12);padding:0;text-align:left;min-width:0}
.lb-th{aspect-ratio:1;background:#2a272d center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:11px;color:rgba(236,229,216,.45);text-align:center;padding:6px}
.lb-card.off .lb-th{filter:grayscale(.75);opacity:.72}
.lb-mark{position:absolute;top:5px;left:5px;font:700 11px/1 Barlow,sans-serif;padding:3px 6px;background:#e0592a;color:#140c08}
.lb-card.off .lb-mark{background:rgba(18,17,19,.85);color:rgba(236,229,216,.75);border:1px dashed rgba(236,229,216,.4)}
.lb-nm{font-weight:600;font-size:12.5px;padding:5px 6px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb-mt{font-size:11px;color:rgba(236,229,216,.55);padding:0 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb-lv{display:flex;gap:3px;padding:4px 6px 6px;min-height:24px}
.lb-n{font:700 12px/1 'Saira Extra Condensed',sans-serif;padding:2px 5px;background:rgba(224,89,42,.85);color:#140c08}
.lb-empty{grid-column:1/-1;text-align:center;color:rgba(236,229,216,.5);padding:30px}
.lb-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:rgba(236,229,216,.6);background:#121113}
.lb-pv{position:absolute;inset:0;background:#121113;display:none;grid-template-columns:minmax(0,1fr) 300px}
.lb-pv.show{display:grid}
.lb-view{position:relative;min-height:0;background:#2a272d;overflow:hidden;touch-action:none}
.lb-view canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}
.lb-tex{position:absolute;inset:0;background:#1c1a1d center/contain no-repeat;image-rendering:auto}
.lb-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:rgba(236,229,216,.7);font-size:14px}
.lb-pvback{position:absolute;top:calc(8px + env(safe-area-inset-top));left:8px;min-height:42px;padding:6px 14px 6px 10px;background:rgba(18,17,19,.75);border:1px solid rgba(236,229,216,.35);font-weight:600!important;z-index:2}
.lb-tools{position:absolute;left:0;right:0;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:8px;z-index:2;pointer-events:none}
.lb-tools button{pointer-events:auto;min-height:44px;min-width:44px;padding:4px 12px;background:rgba(18,17,19,.8);border:1px solid rgba(236,229,216,.35);font-weight:600!important}
.lb-tools .lb-vn{pointer-events:none;align-self:center;padding:0 6px;font-weight:600;text-shadow:0 1px 2px #000}
.lb-info{overflow-y:auto;touch-action:pan-y;padding:12px 14px calc(14px + env(safe-area-inset-bottom));font-size:13px;border-left:1px solid rgba(236,229,216,.1)}
.lb-info h2{margin:0 0 2px;font:800 26px/1 'Saira Extra Condensed',sans-serif;letter-spacing:.03em;word-break:break-word}
.lb-info .lb-cat{color:#e0592a;font-size:12px;margin-bottom:8px}
.lb-info dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:8px 0}
.lb-info dt{color:rgba(236,229,216,.55)}.lb-info dd{margin:0;word-break:break-word}
.lb-info h3{margin:12px 0 4px;font:700 15px 'Saira Extra Condensed',sans-serif;letter-spacing:.04em;color:rgba(236,229,216,.8)}
.lb-info ul{margin:0;padding:0 0 0 16px}.lb-info li{margin:2px 0}
.lb-note{margin-top:10px;padding:6px 8px;border-left:3px solid #e0592a;background:rgba(224,89,42,.08);color:rgba(236,229,216,.8)}
.lb-dim{color:rgba(236,229,216,.5)}
@media (orientation:portrait){.lb-pv{grid-template-columns:none;grid-template-rows:minmax(0,56%) minmax(0,1fr)}.lb-info{border-left:0;border-top:1px solid rgba(236,229,216,.1)}.lb-sum{margin-left:0;width:100%}.lb-grid{grid-template-columns:repeat(auto-fill,minmax(112px,1fr))}}
@media (max-height:440px) and (orientation:landscape){.lb-head{padding:6px 10px 4px}.lb-title{font-size:20px}.lb-chips{padding-bottom:6px}.lb-pv{grid-template-columns:minmax(0,1fr) 280px}}
`,od=()=>Y.fir||(Y.fir=qt.ready?Promise.resolve():Dm(Y.R)),mg=()=>Y.pack||(Y.pack=jm(()=>{}).then(n=>(n.kit=new xh(n.psx),n)));function sd(n){n.traverse(e=>{e.geometry&&e.geometry.dispose();for(let t of[].concat(e.material||[])){for(let i of Object.values(t))i?.isTexture&&i.dispose();t.dispose()}e.skeleton&&e.skeleton.dispose()})}function eS(){let n=new Set;for(let e of[...qt.variants,...qt.bushes||[]])for(let{geo:t,mat:i}of e.parts)t.dispose(),n.has(i)||(n.add(i),i.map?.dispose(),i.dispose());qt.variants=[],qt.bushes=void 0,qt.ready=!1}var _h=n=>{let e=new bt;for(let t of n){let i=new it(t.geo,t.mat);t.local&&i.applyMatrix4(t.local),e.add(i)}return e};function tS(n){let e=o=>_r.map((l,c)=>({i:c,n:+o(n[c],l)||0})).filter(l=>l.n>0),t=[],i=o=>(o.use||(o.use=[]),o.used=o.use.length>0,t.push(o),o);for(let o of Wt.tex){let l=o.id in of,c=ZM[o.id];i({tab:"tex",cat:"Photo",name:o.id,file:o.file,bytes:o.bytes,url:o.file,use:l&&c?e((h,f)=>c(h,f)):[],note:l?c?"":"Charg\xE9e au d\xE9marrage, usage non trac\xE9 par la biblioth\xE8que.":"Pr\xE9sente dans assets/tex mais non charg\xE9e par photo.js.",info:[["Charg\xE9e",l?"oui (photo.js)":"non"]]})}let s=o=>(o?.map?.image?.src||"").split("/").pop().replace(/\.\w+$/,""),r=new Set(qt.variants.flatMap(o=>o.parts.map(l=>s(l.mat)))),a=new Set((qt.bushes||[]).flatMap(o=>o.parts.map(l=>s(l.mat))));for(let o of Wt.fir?.tex||[])i({tab:"tex",cat:"Sapin",name:o.id,file:o.file,bytes:o.bytes,url:o.file,use:e(l=>(r.has(o.id)?l.firs:0)+(a.has(o.id)?[...l.bushes.values()].reduce((c,h)=>c+h,0):0)),note:qt.ready?r.has(o.id)||a.has(o.id)?"":"Livr\xE9e mais port\xE9e par aucune variante charg\xE9e par fir.js.":"Sapin non charg\xE9 : usage inconnu."});for(let[o,l,c,h,f]of $M)i({tab:"tex",cat:"Proc\xE9durale",name:l,sub:o+"Tex()",proc:()=>c(512),use:e(u=>h(u)),note:f||"",info:[["Source","src/proctex.js, "+o+"Tex()"]]});for(let[o,l]of Object.entries(is))i({tab:"tex",cat:"Couverts",name:KM[o]||o,sub:"atlas "+o,proc:()=>nS(l),use:e(c=>c.tiles.get(l)||0),countLabel:"blocs",note:l===is.plain?"Compte aussi les voitures qui peuvent perdre une t\xF4le quand un baril explose (niveaux avec barils).":"",info:[["Source","src/coverTex.js, tuile "+l+" de l\u2019atlas"]]});for(let[o,l]of Object.entries(Sr))i({tab:"tex",cat:"Phrases peintes",name:l.label,sub:"groupe "+o,proc:()=>lg(o),use:e(c=>c.graf.get(o)||0),countLabel:"phrases",info:[["Source","src/graffiti.js (atlas g\xE9n\xE9r\xE9 au chargement du niveau), docs/phrases-peintes.md"]]});for(let o of Wt.props){let l=o.variants.map((h,f)=>({label:"Variante "+h.n,tris:h.tris,use:e(u=>u.props.get(o.id+":"+f)||0)})),c=i({tab:"model",cat:"Props photo",name:o.id,file:o.file,bytes:o.bytes,tris:o.variants[0]?.tris||0,variants:l,use:yh(l),build:async h=>{await Hm([o.id],Y.R);let f=vr.get(o.id)?.[h];if(!f)throw new Error("glb");return{obj:_h(f.parts)}}});c.vi0=Math.max(0,l.findIndex(h=>h.use.length))}if(Wt.fir){let o=qt.variants.map(u=>u.id),l=Wt.fir.variants.map(u=>({label:"Variante "+u.id,tris:u.tris,id:u.id,use:e(d=>[...d.firV].filter(([p])=>o[p%o.length]===u.id).reduce((p,[,_])=>p+_,0)),loaded:o.includes(u.id)})),c=i({tab:"model",cat:"V\xE9g\xE9tation",name:"fir_tree_01",sub:"Sapin Poly Haven",file:Wt.fir.file,bytes:Wt.fir.bytes,tris:l.find(u=>u.loaded)?.tris||l[0]?.tris,variants:l,use:yh(l),note:l.filter(u=>!u.loaded).map(u=>`Variante ${u.id} (${ad.format(u.tris)} tris) livr\xE9e mais non charg\xE9e par fir.js.`).join(" "),build:async u=>{await od();let d=qt.variants.find(p=>p.id===l[u].id);if(!d)throw new Error("fir");return{obj:_h(d.parts)}}});c.vi0=Math.max(0,l.findIndex(u=>u.loaded));let h=qt.bushes?.length||0,f=Array.from({length:h},(u,d)=>({label:"Variante "+d,tris:qt.bushes[d].parts[0].geo.index.count/3,use:e(p=>[...p.bushes].filter(([_])=>_%h===d).reduce((_,[,m])=>_+m,0))}));h&&i({tab:"model",cat:"V\xE9g\xE9tation",name:"Gen\xE9vrier",sub:"cartes de rameaux du sapin (fir.js)",tris:f[0].tris,variants:f,use:yh(f),proc:!0,build:async u=>(await od(),{obj:_h(qt.bushes[u].parts)})})}if(Wt.pack)for(let o of["male","female"]){let l=jM[o].map(([c,h])=>({label:h,kind:c,tris:Wt.pack[o].tris,use:e(f=>f.chars.get(o+":"+c)||0)}));i({tab:"model",cat:"Personnages",name:o==="male"?"Personnage homme":"Personnage femme",sub:o+".glb (Quaternius)",file:Wt.pack.file,bytes:Wt.pack[o].bytes,tris:Wt.pack[o].tris,variants:l,use:yh(l),countLabel:"apparitions",info:[["Animations",Wt.pack.anims.clips.length+" clips (anims.glb, "+Yo(Wt.pack.anims.bytes)+")"]],build:async c=>{let h=await mg(),f=l[c].kind,u=Jm(h,f,o==="female");u.root.traverse(p=>{p.isSkinnedMesh&&(p.frustumCulled=!1)});let d=()=>{u.mixer.stopAllAction(),u.root.traverse(p=>{p.material&&p.material.dispose(),p.isSkinnedMesh&&p.skeleton.dispose()})};return{obj:u.root,mixer:u.mixer,clips:h.clips.full,clip:f==="zombie"?"zIdle":"idle",dispose:d}}})}if(Wt.pack)for(let o of Wt.pack.psx.pieces)i({tab:"model",cat:JM(o.name)?"Voitures PSX":"Kit PSX",name:o.name,sub:"psx.glb",file:Wt.pack.file,tris:o.tris,use:e(l=>l.psx.get(o.name)||0),info:[["Fichier","psx.glb dans apo-assets.json ("+Yo(Wt.pack.psx.bytes)+")"]],build:async()=>{let l=await mg(),c=l.kit.lib[o.name];if(!c)throw new Error("psx");return{obj:_h(c.parts)}}});for(let o of Object.keys(hr)){let l=["tree","deadTree","bush","trashBags"].includes(o)?4:1,c=gg(o),h=_r.map((u,d)=>n[d].kitProc.get(o)?"N"+(d+1):"").filter(Boolean),f=l>1?Array.from({length:l},(u,d)=>({label:"Graine "+d,tris:gg(o,d),use:[]})):null;i({tab:"model",cat:"Kit proc\xE9dural",name:o,sub:"KIT."+o+" (kit.js)",tris:c,variants:f,use:e(u=>u.kit.get(o)||0),proc:!0,note:!_r.some((u,d)=>n[d].kit.get(o))&&h.length?"Remplac\xE9 dans le rendu par d\xE9faut ; pos\xE9 seulement avec ?assets=proc ("+h.join(", ")+").":"",build:async u=>iS(o,u)})}return t}function yh(n){let e=new Map;for(let t of n)for(let i of t.use)cn(e,i.i,i.n);return[...e].sort((t,i)=>t[0]-i[0]).map(([t,i])=>({i:t,n:i}))}function nS(n){let e=U0().image,t=e.width/2,i=document.createElement("canvas");return i.width=i.height=t,i.getContext("2d").drawImage(e,n%2*t,(1-Math.floor(n/2))*t,t,t,0,0,t,t),i}var bg=(n=0)=>({x:0,z:0,y:0,dir:1,seed:n,yaw:0,scale:1,hx:2,hz:.08,h:2.4});function gg(n,e=0){let t=new cr;hr[n].make(t,0,0,0,bg(e));let i=0;for(let s of[...t.geos,...t.lit])i+=(s.index?s.index.count:s.attributes.position.count)/3,s.dispose();return i}function iS(n,e=0){let t=new cr;hr[n].make(t,0,0,0,bg(e));let i=new bt;Y.kitMat||(Y.kitMat=new Ft({vertexColors:!0})),Y.litMat||(Y.litMat=new on({vertexColors:!0}));let s=t.mesh(Y.kitMat);s&&i.add(s);let r=t.mesh(Y.litMat,t.lit);r&&i.add(r);for(let a of[...t.geos,...t.lit])a.dispose();return{obj:i,dispose:()=>i.traverse(a=>a.geometry?.dispose())}}function vg(n){n.updateMatrixWorld(!0);let e=new Dt().setFromObject(n),t=e.getCenter(new C),i=e.getSize(new C);n.position.x-=t.x,n.position.z-=t.z,n.position.y-=e.min.y;let s=Math.max(.05,i.length()/2),r=Y.cam,a=s/Math.sin(Ti.degToRad(r.fov/2))*1.18,o=new C(0,i.y/2,0);return r.near=a/100,r.far=a*20,r.position.copy(o).addScaledVector(new C(.9,.55,1.1).normalize(),a),r.lookAt(o),r.updateProjectionMatrix(),{tgt:o,d:a}}var Mg=(n,e)=>n?.message==="glb"?"Mod\xE8le indisponible ici : les fichiers .glb ne sont pas servis (artefact claude.ai ?). Ouvre la version GitHub Pages.":n?.message==="fir"?"Variante non charg\xE9e par le jeu (\xE9cart\xE9e dans fir.js).":/assets/.test(n?.message||"")?"Pack d\u2019assets indisponible (apo-assets.json).":"Aper\xE7u indisponible"+(e?" : "+(n?.message||n):""),Er=192;async function sS(n){if(n.url)return n.url;let e=document.createElement("canvas");e.width=e.height=Er;let t=e.getContext("2d");if(n.proc&&!n.build){let r=n.canvas||(n.canvas=Sg(n.proc()));t.drawImage(r,0,0,Er,Er)}else{let r=await n.build(n.vi0||0);if(await Eg(),!Y)return r.dispose?.(),null;r.mixer&&r.clips?.[r.clip]&&(r.mixer.clipAction(r.clips[r.clip]).play(),r.mixer.update(.6)),vg(r.obj),Y.scene.add(r.obj),Y.R.setPixelRatio(1),Y.R.setSize(Er,Er,!1),Y.cam.aspect=1,Y.cam.updateProjectionMatrix(),Y.R.render(Y.scene,Y.cam),t.drawImage(Y.R.domElement,0,0,Er,Er),Y.scene.remove(r.obj),r.dispose?.()}let i=await new Promise(r=>e.toBlob(r,"image/webp",.85));if(!Y||!i)return null;let s=URL.createObjectURL(i);return Y.urls.push(s),s}function Sg(n){let e=n.image;return n.dispose(),e}var Eg=()=>Y?.pv?new Promise(n=>Y.waiters.push(n)):Promise.resolve();async function rS(){if(!Y||Y.pumping)return;Y.pumping=!0;let n=Y;for(;Y===n&&n.queue.length&&(await Eg(),Y===n);){let e=n.queue.shift();try{e.thumb=await sS(e)}catch(t){e.thumbErr=Mg(t)}if(Y!==n)break;wg(e),await new Promise(t=>setTimeout(t,0))}n.pumping=!1}function wg(n){let e=n.el?.querySelector(".lb-th");if(!e)return;let t=n.thumb||n.url;t?(e.style.backgroundImage=`url("${t}")`,e.textContent=""):n.thumbErr&&(e.textContent=n.thumbErr.length>60?"Indisponible ici":n.thumbErr)}var aS=n=>n.map(e=>`<span class="lb-n" title="${ai(_r[e.i].name)}">N${e.i+1}</span>`).join("");function oS(n){let e=n.tab==="tex"?n.bytes?Yo(n.bytes):"proc\xE9durale":[n.tris?yg(n.tris):"",n.variants?.length>1?n.variants.length+" var.":"",n.bytes?Yo(n.bytes):n.proc?"proc\xE9dural":""].filter(Boolean).join(" \xB7 ");return`<div class="lb-th">${n.url?"":"\u2026"}</div><span class="lb-mark">${n.used?"Utilis\xE9":"Non utilis\xE9"}</span>
    <div class="lb-nm">${ai(n.name)}</div><div class="lb-mt">${ai(e)}</div><div class="lb-lv">${aS(n.use)}</div>`}function bh(){let{items:n,tab:e,filter:t,cat:i}=Y,s=n.filter(c=>c.tab===e),r=[...new Set(s.map(c=>c.cat))];i&&!r.includes(i)&&(Y.cat=null),Y.$chips.innerHTML=["",...r].map(c=>`<button class="lb-chip${(Y.cat||"")===c?" on":""}" data-cat="${ai(c)}">${c?ai(c)+" "+s.filter(h=>h.cat===c).length:"Tout "+s.length}</button>`).join("");let a=s.filter(c=>(!Y.cat||c.cat===Y.cat)&&(t==="all"||t==="used"===c.used)),o=s.filter(c=>!Y.cat||c.cat===Y.cat),l=o.filter(c=>c.used).length;Y.$sum.textContent=`${o.length} ${e==="tex"?"textures":"mod\xE8les"} \xB7 ${l} utilis\xE9s \xB7 ${o.length-l} non utilis\xE9s`;for(let c of Y.root.querySelectorAll("[data-tab]"))c.classList.toggle("on",c.dataset.tab===e);for(let c of Y.root.querySelectorAll("[data-filter]"))c.classList.toggle("on",c.dataset.filter===t);Y.io.disconnect(),Y.$grid.replaceChildren();for(let c of a)c.el||(c.el=document.createElement("button"),c.el.className="lb-card"+(c.used?"":" off"),c.el.innerHTML=oS(c),c.el.onclick=()=>lS(c)),Y.$grid.appendChild(c.el),wg(c),!c.url&&!c.thumb&&!c.thumbErr&&Y.io.observe(c.el);a.length||(Y.$grid.innerHTML='<div class="lb-empty">Rien dans cette s\xE9lection.</div>'),Y.$grid.scrollTop=0}function xg(n,e){let t=[["Cat\xE9gorie",n.cat]];if(n.file?t.push(["Fichier",n.file]):n.sub&&t.push(["Source",n.sub]),n.bytes&&t.push(["Poids",Yo(n.bytes)]),n.tab==="model"){let a=n.variants?.[e]?.tris??n.tris;a&&t.push(["Triangles",ad.format(a)+(n.variants?.length>1?" (variante affich\xE9e)":"")])}n.dims&&t.push(["Dimensions",n.dims]);for(let a of n.info||[])t.push(a);let i=n.countLabel||"instances",s=a=>`<li>N${a.i+1} ${ai(_r[a.i].name)}${a.n>1||n.tab==="model"?` <span class="lb-dim">\xD7${ad.format(a.n)} ${n.tab==="tex"&&!n.countLabel?"px de sol":i}</span>`:""}</li>`,r=`<h2>${ai(n.name)}</h2><div class="lb-cat">${n.used?"Utilis\xE9":"Non utilis\xE9"}${n.sub&&n.file?" \xB7 "+ai(n.sub):""}</div><dl>${t.map(([a,o])=>`<dt>${ai(a)}</dt><dd>${ai(o)}</dd>`).join("")}</dl>`;return r+="<h3>Niveaux</h3>"+(n.use.length?`<ul>${n.use.map(s).join("")}</ul>`:'<div class="lb-dim">Utilis\xE9 dans aucun niveau.</div>'),n.variants?.length>1&&(r+=`<h3>Variantes</h3><ul>${n.variants.map((a,o)=>`<li${o===e?' style="color:#fff"':""}>${ai(a.label)} \xB7 ${yg(a.tris)} \xB7 ${a.use.length?a.use.map(l=>"N"+(l.i+1)+" \xD7"+l.n).join(", "):'<span class="lb-dim">non utilis\xE9e</span>'}</li>`).join("")}</ul>`),n.note&&(r+=`<div class="lb-note">${ai(n.note)}</div>`),r}async function lS(n){Y&&(Y.pv={it:n,vi:n.vi0||0,token:{}},Y.$pv.classList.add("show"),await ld())}async function ld(){let n=Y.pv,e=n.it,t=n.token={};vh(),Y.$info.innerHTML=xg(e,n.vi);let i=[];if(e.variants?.length>1){let s=e.variants.length;i.push(["\u2039",()=>{n.vi=(n.vi+s-1)%s,ld()},"Variante pr\xE9c\xE9dente"],[`${n.vi+1} / ${s}`,null],["\u203A",()=>{n.vi=(n.vi+1)%s,ld()},"Variante suivante"])}if(_g(i),e.tab==="tex"){let s=e.url||e.full||(e.full=await cS(e));if(Y?.pv?.token!==t)return;let r=document.createElement("div");r.className="lb-tex",r.style.backgroundImage=`url("${s}")`,Y.$view.appendChild(r),n.tex=r;let a=new Image;a.onload=()=>{Y?.pv?.token===t&&(e.dims=a.naturalWidth+" \xD7 "+a.naturalHeight+" px",Y.$info.innerHTML=xg(e,n.vi))},a.onerror=()=>{Y?.pv?.token===t&&rd("Texture indisponible ici.")},a.src=s,i.push(["Tuiler 3\xD73",o=>{let l=r.dataset.tile!=="1";r.dataset.tile=l?"1":"",r.style.backgroundSize=l?"33.34% 33.34%":"contain",r.style.backgroundRepeat=l?"repeat":"no-repeat",o.textContent=l?"Taille r\xE9elle":"Tuiler 3\xD73"}])}else{rd("Chargement\u2026");let s;try{s=await e.build(n.vi)}catch(l){Y?.pv?.token===t&&rd(Mg(l,e));return}if(Y?.pv?.token!==t){s.dispose?.();return}vh(),n.B=s;let{tgt:r,d:a}=vg(s.obj);Y.scene.add(s.obj),Y.$view.appendChild(Y.R.domElement),Tg();let o=Y.controls||(Y.controls=new Xc(Y.cam,Y.R.domElement));if(o.enablePan=!1,o.enableDamping=!0,o.autoRotate=!0,o.autoRotateSpeed=1.6,o.target.copy(r),o.minDistance=a*.25,o.maxDistance=a*3,o.enabled=!0,o.update(),s.mixer&&s.clips){let l=Object.keys(s.clips);n.clip=s.clip;let c=()=>{s.mixer.stopAllAction(),s.mixer.clipAction(s.clips[n.clip]).reset().play()};c(),i.push(["Anim : "+n.clip,h=>{n.clip=l[(l.indexOf(n.clip)+1)%l.length],c(),h.textContent="Anim : "+n.clip}])}hS()}_g(i)}function _g(n){Y.$tools.replaceChildren(...n.map(([e,t,i])=>{if(!t){let r=document.createElement("span");return r.className="lb-vn",r.textContent=e,r}let s=document.createElement("button");return s.textContent=e,i&&s.setAttribute("aria-label",i),s.onclick=()=>t(s),s}))}async function cS(n){let e=n.canvas||(n.canvas=Sg(n.proc())),t=await new Promise(s=>e.toBlob(s,"image/webp",.92)),i=URL.createObjectURL(t);return Y?.urls.push(i),i}function rd(n){vh();let e=document.createElement("div");e.className="lb-msg",e.textContent=n,Y.$view.appendChild(e)}function vh(){let n=Y.pv;cancelAnimationFrame(Y.raf),Y.raf=0,n?.B&&(Y.scene.remove(n.B.obj),n.B.dispose?.(),n.B=null),Y.controls&&(Y.controls.enabled=!1);for(let e of[...Y.$view.children])e!==Y.$pvback&&e!==Y.$tools&&e.remove()}function Tg(){let n=Y.$view.getBoundingClientRect();Y.R.setPixelRatio(Math.min(devicePixelRatio,2)),Y.R.setSize(Math.max(1,n.width),Math.max(1,n.height),!1),Y.cam.aspect=n.width/Math.max(1,n.height),Y.cam.updateProjectionMatrix()}function hS(){let n=new fo,e=()=>{if(!Y?.pv?.B)return;Y.raf=requestAnimationFrame(e);let t=Math.min(.05,n.getDelta());Y.pv.B.mixer?.update(t),Y.controls.update(t),Y.R.render(Y.scene,Y.cam)};e()}function cd(){if(Y?.pv){vh(),Y.pv=null,Y.$pv.classList.remove("show");for(let n of Y.waiters.splice(0))n()}}async function uS({onClose:n}={}){if(Y)return;let e=document.createElement("div");e.id="lib",e.innerHTML=`<style>${QM}</style>
    <div class="lb-head"><button class="lb-back" data-close>\u2039 Accueil</button><span class="lb-title">Biblioth\xE8que</span>
      <div class="lb-seg" role="tablist"><button data-tab="tex">Textures</button><button data-tab="model">Mod\xE8les 3D</button></div>
      <div class="lb-seg"><button data-filter="all">Tous</button><button data-filter="used">Utilis\xE9s</button><button data-filter="unused">Non utilis\xE9s</button></div>
      <span class="lb-sum"></span></div>
    <div class="lb-chips"></div><div class="lb-grid"></div>
    <div class="lb-pv"><div class="lb-view"><button class="lb-pvback">\u2039 Retour</button><div class="lb-tools"></div></div><div class="lb-info"></div></div>
    <div class="lb-load">Inventaire en cours\u2026</div>`,document.body.appendChild(e);let t=c=>e.querySelector(c),i=new Hc({antialias:!0,powerPreference:"low-power"});i.outputColorSpace=mt,i.toneMapping=go,i.toneMappingExposure=1.05;let s=new Ya;s.background=new Me(2762541),s.add(new ao(15133424,4867134,2.6));let r=new vs(16777215,2.4);r.position.set(3,6,4),s.add(r);let a=new vs(13161727,.9);a.position.set(-4,2,-3),s.add(a),Y={root:e,R:i,scene:s,cam:new $t(35,1,.01,100),urls:[],queue:[],waiters:[],tab:"tex",filter:"all",cat:null,pv:null,onClose:n,$grid:t(".lb-grid"),$chips:t(".lb-chips"),$sum:t(".lb-sum"),$pv:t(".lb-pv"),$view:t(".lb-view"),$info:t(".lb-info"),$tools:t(".lb-tools"),$pvback:t(".lb-pvback")};let o=Y;Y.io=new IntersectionObserver(c=>{for(let h of c)if(h.isIntersecting){Y.io.unobserve(h.target);let f=Y.items.find(u=>u.el===h.target);f&&!Y.queue.includes(f)&&Y.queue.push(f)}rS()},{root:Y.$grid,rootMargin:"120px"}),e.addEventListener("click",c=>{let h=c.target.closest("button");if(!(!h||!Y)){if(h.dataset.close!==void 0)return hd();if(h===Y.$pvback)return cd();h.dataset.tab?(Y.tab=h.dataset.tab,Y.cat=null,bh()):h.dataset.filter?(Y.filter=h.dataset.filter,bh()):h.dataset.cat!==void 0&&(Y.cat=h.dataset.cat||null,bh())}}),Y.onKey=c=>{c.key==="Escape"&&(c.preventDefault(),Y.pv?cd():hd())},Y.onPop=()=>{Y&&Ag()},Y.onResize=()=>{Y?.pv?.B&&Tg()},addEventListener("keydown",Y.onKey),addEventListener("popstate",Y.onPop),addEventListener("resize",Y.onResize);try{history.pushState({apoLib:1},""),Y.hist=!0}catch{}if(await od().catch(c=>console.warn("sapin indisponible pour la biblioth\xE8que",c)),Y!==o)return;let l=_r.map(YM);Y.items=tS(l),t(".lb-load").remove(),bh()}function hd(){Y?.hist&&history.state?.apoLib?history.back():Ag()}function Ag(){if(!Y)return;let n=Y;cd(),Y=null,removeEventListener("keydown",n.onKey),removeEventListener("popstate",n.onPop),removeEventListener("resize",n.onResize),n.io.disconnect();for(let e of n.urls)URL.revokeObjectURL(e);n.controls?.dispose(),Gm(),eS(),n.pack?.then(e=>{for(let t of e.kit.mats.values())t.dispose();sd(e.psx),sd(e.male.scene),sd(e.female.scene)}).catch(()=>{}),n.kitMat?.dispose(),n.litMat?.dispose(),n.R.dispose(),n.R.forceContextLoss(),n.root.remove(),n.onClose?.()}window.APO_LIBRARY={open:uS,close:()=>hd(),get state(){return Y}};})();
