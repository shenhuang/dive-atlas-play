(()=>{function Br(t,U,e,$,i,a){let _=$?a?-.295:-.043:0,s=$?Math.sin(e*.21)*.025+(a&&i.id!=="wreck"?.325:0):0;t.position.set(U.x,U.eyeY??-U.depth,U.z),t.rotation.set(U.pitch+.003*Math.cos(e*.88)+_,-U.yaw-s,.005*Math.sin(e*.81)-.009*U.vx,"YXZ"),U.rig&&t.quaternion.premultiply(U.rig)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var eA=0,pr=1,tA=2;var ZH=1,un=2,wt=3,Ot=0,xe=1,dU=2,B$=0,Fi=1,Ir=2,Or=3,Kr=4,$A=5,Z$=100,iA=101,aA=102,_A=103,sA=104,cA=200,oA=201,nA=202,dA=203,Ao=204,bo=205,rA=206,HA=207,lA=208,hA=209,AA=210,bA=211,DA=212,PA=213,TA=214,Do=0,Po=1,To=2,Ji=3,Bo=4,po=5,Io=6,Oo=7,ws=0,BA=1,pA=2,p$=0,IA=1,OA=2,KA=3,xA=4,SA=5,XA=6,GA=7,xr="attached",fA="detached",NH=300,Qi=301,Ei=302,Ko=303,xo=304,Vs=306,le=1e3,jt=1001,wa=1002,$e=1003,Jn=1004;var mi=1005;var xU=1006,ua=1007;var NU=1008;var qe=1009,YH=1010,vH=1011,Va=1012,Qn=1013,Y$=1014,ct=1015,ii=1016,En=1017,Mn=1018,Mi=1020,yH=35902,zH=1021,U4=1022,Ke=1023,e4=1024,t4=1025,gi=1026,Wi=1027,c_=1028,Wn=1029,$4=1030,wn=1031;var Vn=1033,ns=33776,ds=33777,rs=33778,Hs=33779,So=35840,Xo=35841,Go=35842,fo=35843,Lo=36196,mo=37492,Co=37496,ko=37808,Fo=37809,go=37810,Ro=37811,uo=37812,Jo=37813,Qo=37814,Eo=37815,Mo=37816,Wo=37817,wo=37818,Vo=37819,qo=37820,jo=37821,ls=36492,Zo=36494,No=36495,i4=36283,Yo=36284,vo=36285,yo=36286;var wi=2300,Vi=2301,kc=2302,Sr=2400,Xr=2401,Gr=2402,LA=2500;var a4=0,qs=1,o_=2,mA=3200,qn=3201;var js=0,CA=1,P$="",RU="srgb",ie="srgb-linear",Zs="linear",lU="srgb";var bi=7680;var fr=519,kA=512,FA=513,gA=514,_4=515,RA=516,uA=517,JA=518,QA=519,zo=35044,Ht=35048;var Lr="300 es",Zt=2e3,hs=2001,I$=class{addEventListener(U,e){this._listeners===void 0&&(this._listeners={});let $=this._listeners;$[U]===void 0&&($[U]=[]),$[U].indexOf(e)===-1&&$[U].push(e)}hasEventListener(U,e){if(this._listeners===void 0)return!1;let $=this._listeners;return $[U]!==void 0&&$[U].indexOf(e)!==-1}removeEventListener(U,e){if(this._listeners===void 0)return;let i=this._listeners[U];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(U){if(this._listeners===void 0)return;let $=this._listeners[U.type];if($!==void 0){U.target=this;let i=$.slice(0);for(let a=0,_=i.length;a<_;a++)i[a].call(this,U);U.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mr=1234567,Ja=Math.PI/180,qi=180/Math.PI;function ot(){let t=Math.random()*4294967295|0,U=Math.random()*4294967295|0,e=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(ee[t&255]+ee[t>>8&255]+ee[t>>16&255]+ee[t>>24&255]+"-"+ee[U&255]+ee[U>>8&255]+"-"+ee[U>>16&15|64]+ee[U>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[$&255]+ee[$>>8&255]+ee[$>>16&255]+ee[$>>24&255]).toLowerCase()}function ZU(t,U,e){return Math.max(U,Math.min(e,t))}function jn(t,U){return(t%U+U)%U}function EA(t,U,e,$,i){return $+(t-U)*(i-$)/(e-U)}function MA(t,U,e){return t!==U?(e-t)/(U-t):0}function Qa(t,U,e){return(1-e)*t+e*U}function WA(t,U,e,$){return Qa(t,U,1-Math.exp(-e*$))}function wA(t,U=1){return U-Math.abs(jn(t,U*2)-U)}function VA(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*(3-2*t))}function qA(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*t*(t*(t*6-15)+10))}function jA(t,U){return t+Math.floor(Math.random()*(U-t+1))}function ZA(t,U){return t+Math.random()*(U-t)}function NA(t){return t*(.5-Math.random())}function YA(t){t!==void 0&&(mr=t);let U=mr+=1831565813;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296}function vA(t){return t*Ja}function yA(t){return t*qi}function zA(t){return(t&t-1)===0&&t!==0}function Ub(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function eb(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function tb(t,U,e,$,i){let a=Math.cos,_=Math.sin,s=a(e/2),c=_(e/2),o=a((U+$)/2),n=_((U+$)/2),r=a((U-$)/2),d=_((U-$)/2),H=a(($-U)/2),h=_(($-U)/2);switch(i){case"XYX":t.set(s*n,c*r,c*d,s*o);break;case"YZY":t.set(c*d,s*n,c*r,s*o);break;case"ZXZ":t.set(c*r,c*d,s*n,s*o);break;case"XZX":t.set(s*n,c*h,c*H,s*o);break;case"YXY":t.set(c*H,s*n,c*h,s*o);break;case"ZYZ":t.set(c*h,c*H,s*n,s*o);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function st(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function rU(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var ta={DEG2RAD:Ja,RAD2DEG:qi,generateUUID:ot,clamp:ZU,euclideanModulo:jn,mapLinear:EA,inverseLerp:MA,lerp:Qa,damp:WA,pingpong:wA,smoothstep:VA,smootherstep:qA,randInt:jA,randFloat:ZA,randFloatSpread:NA,seededRandom:YA,degToRad:vA,radToDeg:yA,isPowerOfTwo:zA,ceilPowerOfTwo:Ub,floorPowerOfTwo:eb,setQuaternionFromProperEuler:tb,normalize:rU,denormalize:st},K0=class t{constructor(U=0,e=0){t.prototype.isVector2=!0,this.x=U,this.y=e}get width(){return this.x}set width(U){this.x=U}get height(){return this.y}set height(U){this.y=U}set(U,e){return this.x=U,this.y=e,this}setScalar(U){return this.x=U,this.y=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y)}copy(U){return this.x=U.x,this.y=U.y,this}add(U){return this.x+=U.x,this.y+=U.y,this}addScalar(U){return this.x+=U,this.y+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this}subScalar(U){return this.x-=U,this.y-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this}multiply(U){return this.x*=U.x,this.y*=U.y,this}multiplyScalar(U){return this.x*=U,this.y*=U,this}divide(U){return this.x/=U.x,this.y/=U.y,this}divideScalar(U){return this.multiplyScalar(1/U)}applyMatrix3(U){let e=this.x,$=this.y,i=U.elements;return this.x=i[0]*e+i[3]*$+i[6],this.y=i[1]*e+i[4]*$+i[7],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(U){return this.x*U.x+this.y*U.y}cross(U){return this.x*U.y-this.y*U.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(U)/e;return Math.acos(ZU($,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,$=this.y-U.y;return e*e+$*$}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this}equals(U){return U.x===this.x&&U.y===this.y}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this}rotateAround(U,e){let $=Math.cos(e),i=Math.sin(e),a=this.x-U.x,_=this.y-U.y;return this.x=a*$-_*i+U.x,this.y=a*i+_*$+U.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},v0=class t{constructor(U,e,$,i,a,_,s,c,o){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],U!==void 0&&this.set(U,e,$,i,a,_,s,c,o)}set(U,e,$,i,a,_,s,c,o){let n=this.elements;return n[0]=U,n[1]=i,n[2]=s,n[3]=e,n[4]=a,n[5]=c,n[6]=$,n[7]=_,n[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(U){let e=this.elements,$=U.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],this}extractBasis(U,e,$){return U.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(U){let e=U.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let $=U.elements,i=e.elements,a=this.elements,_=$[0],s=$[3],c=$[6],o=$[1],n=$[4],r=$[7],d=$[2],H=$[5],h=$[8],D=i[0],A=i[3],l=i[6],T=i[1],B=i[4],b=i[7],x=i[2],O=i[5],K=i[8];return a[0]=_*D+s*T+c*x,a[3]=_*A+s*B+c*O,a[6]=_*l+s*b+c*K,a[1]=o*D+n*T+r*x,a[4]=o*A+n*B+r*O,a[7]=o*l+n*b+r*K,a[2]=d*D+H*T+h*x,a[5]=d*A+H*B+h*O,a[8]=d*l+H*b+h*K,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[3]*=U,e[6]*=U,e[1]*=U,e[4]*=U,e[7]*=U,e[2]*=U,e[5]*=U,e[8]*=U,this}determinant(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],_=U[4],s=U[5],c=U[6],o=U[7],n=U[8];return e*_*n-e*s*o-$*a*n+$*s*c+i*a*o-i*_*c}invert(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],_=U[4],s=U[5],c=U[6],o=U[7],n=U[8],r=n*_-s*o,d=s*c-n*a,H=o*a-_*c,h=e*r+$*d+i*H;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let D=1/h;return U[0]=r*D,U[1]=(i*o-n*$)*D,U[2]=(s*$-i*_)*D,U[3]=d*D,U[4]=(n*e-i*c)*D,U[5]=(i*a-s*e)*D,U[6]=H*D,U[7]=($*c-o*e)*D,U[8]=(_*e-$*a)*D,this}transpose(){let U,e=this.elements;return U=e[1],e[1]=e[3],e[3]=U,U=e[2],e[2]=e[6],e[6]=U,U=e[5],e[5]=e[7],e[7]=U,this}getNormalMatrix(U){return this.setFromMatrix4(U).invert().transpose()}transposeIntoArray(U){let e=this.elements;return U[0]=e[0],U[1]=e[3],U[2]=e[6],U[3]=e[1],U[4]=e[4],U[5]=e[7],U[6]=e[2],U[7]=e[5],U[8]=e[8],this}setUvTransform(U,e,$,i,a,_,s){let c=Math.cos(a),o=Math.sin(a);return this.set($*c,$*o,-$*(c*_+o*s)+_+U,-i*o,i*c,-i*(-o*_+c*s)+s+e,0,0,1),this}scale(U,e){return this.premultiply(Fc.makeScale(U,e)),this}rotate(U){return this.premultiply(Fc.makeRotation(-U)),this}translate(U,e){return this.premultiply(Fc.makeTranslation(U,e)),this}makeTranslation(U,e){return U.isVector2?this.set(1,0,U.x,0,1,U.y,0,0,1):this.set(1,0,U,0,1,e,0,0,1),this}makeRotation(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,-$,0,$,e,0,0,0,1),this}makeScale(U,e){return this.set(U,0,0,0,e,0,0,0,1),this}equals(U){let e=this.elements,$=U.elements;for(let i=0;i<9;i++)if(e[i]!==$[i])return!1;return!0}fromArray(U,e=0){for(let $=0;$<9;$++)this.elements[$]=U[$+e];return this}toArray(U=[],e=0){let $=this.elements;return U[e]=$[0],U[e+1]=$[1],U[e+2]=$[2],U[e+3]=$[3],U[e+4]=$[4],U[e+5]=$[5],U[e+6]=$[6],U[e+7]=$[7],U[e+8]=$[8],U}clone(){return new this.constructor().fromArray(this.elements)}},Fc=new v0;function s4(t){for(let U=t.length-1;U>=0;--U)if(t[U]>=65535)return!0;return!1}function qa(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function $b(){let t=qa("canvas");return t.style.display="block",t}var Cr={};function ga(t){t in Cr||(Cr[t]=!0,console.warn(t))}function ib(t,U,e){return new Promise(function($,i){function a(){switch(t.clientWaitSync(U,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:$()}}setTimeout(a,e)})}function ab(t){let U=t.elements;U[2]=.5*U[2]+.5*U[3],U[6]=.5*U[6]+.5*U[7],U[10]=.5*U[10]+.5*U[11],U[14]=.5*U[14]+.5*U[15]}function _b(t){let U=t.elements;U[11]===-1?(U[10]=-U[10]-1,U[14]=-U[14]):(U[10]=-U[10],U[14]=-U[14]+1)}var iU={enabled:!0,workingColorSpace:ie,spaces:{},convert:function(t,U,e){return this.enabled===!1||U===e||!U||!e||(this.spaces[U].transfer===lU&&(t.r=Nt(t.r),t.g=Nt(t.g),t.b=Nt(t.b)),this.spaces[U].primaries!==this.spaces[e].primaries&&(t.applyMatrix3(this.spaces[U].toXYZ),t.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===lU&&(t.r=Ri(t.r),t.g=Ri(t.g),t.b=Ri(t.b))),t},fromWorkingColorSpace:function(t,U){return this.convert(t,this.workingColorSpace,U)},toWorkingColorSpace:function(t,U){return this.convert(t,U,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===P$?Zs:this.spaces[t].transfer},getLuminanceCoefficients:function(t,U=this.workingColorSpace){return t.fromArray(this.spaces[U].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,U,e){return t.copy(this.spaces[U].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Nt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ri(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var kr=[.64,.33,.3,.6,.15,.06],Fr=[.2126,.7152,.0722],gr=[.3127,.329],Rr=new v0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ur=new v0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);iU.define({[ie]:{primaries:kr,whitePoint:gr,transfer:Zs,toXYZ:Rr,fromXYZ:ur,luminanceCoefficients:Fr,workingColorSpaceConfig:{unpackColorSpace:RU},outputColorSpaceConfig:{drawingBufferColorSpace:RU}},[RU]:{primaries:kr,whitePoint:gr,transfer:lU,toXYZ:Rr,fromXYZ:ur,luminanceCoefficients:Fr,outputColorSpaceConfig:{drawingBufferColorSpace:RU}}});var Di,Un=class{static getDataURL(U){if(/^data:/i.test(U.src)||typeof HTMLCanvasElement>"u")return U.src;let e;if(U instanceof HTMLCanvasElement)e=U;else{Di===void 0&&(Di=qa("canvas")),Di.width=U.width,Di.height=U.height;let $=Di.getContext("2d");U instanceof ImageData?$.putImageData(U,0,0):$.drawImage(U,0,0,U.width,U.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",U),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(U){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let e=qa("canvas");e.width=U.width,e.height=U.height;let $=e.getContext("2d");$.drawImage(U,0,0,U.width,U.height);let i=$.getImageData(0,0,U.width,U.height),a=i.data;for(let _=0;_<a.length;_++)a[_]=Nt(a[_]/255)*255;return $.putImageData(i,0,0),e}else if(U.data){let e=U.data.slice(0);for(let $=0;$<e.length;$++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[$]=Math.floor(Nt(e[$]/255)*255):e[$]=Nt(e[$]);return{data:e,width:U.width,height:U.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),U}},sb=0,As=class{constructor(U=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=ot(),this.data=U,this.dataReady=!0,this.version=0}set needsUpdate(U){U===!0&&this.version++}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.images[this.uuid]!==void 0)return U.images[this.uuid];let $={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let _=0,s=i.length;_<s;_++)i[_].isDataTexture?a.push(gc(i[_].image)):a.push(gc(i[_]))}else a=gc(i);$.url=a}return e||(U.images[this.uuid]=$),$}};function gc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Un.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cb=0,zU=class t extends I${constructor(U=t.DEFAULT_IMAGE,e=t.DEFAULT_MAPPING,$=jt,i=jt,a=xU,_=NU,s=Ke,c=qe,o=t.DEFAULT_ANISOTROPY,n=P$){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=ot(),this.name="",this.source=new As(U),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=$,this.wrapT=i,this.magFilter=a,this.minFilter=_,this.anisotropy=o,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K0(0,0),this.repeat=new K0(1,1),this.center=new K0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new v0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=n,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(U=null){this.source.data=U}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(U){return this.name=U.name,this.source=U.source,this.mipmaps=U.mipmaps.slice(0),this.mapping=U.mapping,this.channel=U.channel,this.wrapS=U.wrapS,this.wrapT=U.wrapT,this.magFilter=U.magFilter,this.minFilter=U.minFilter,this.anisotropy=U.anisotropy,this.format=U.format,this.internalFormat=U.internalFormat,this.type=U.type,this.offset.copy(U.offset),this.repeat.copy(U.repeat),this.center.copy(U.center),this.rotation=U.rotation,this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrix.copy(U.matrix),this.generateMipmaps=U.generateMipmaps,this.premultiplyAlpha=U.premultiplyAlpha,this.flipY=U.flipY,this.unpackAlignment=U.unpackAlignment,this.colorSpace=U.colorSpace,this.userData=JSON.parse(JSON.stringify(U.userData)),this.needsUpdate=!0,this}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.textures[this.uuid]!==void 0)return U.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(U).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&($.userData=this.userData),e||(U.textures[this.uuid]=$),$}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(U){if(this.mapping!==NH)return U;if(U.applyMatrix3(this.matrix),U.x<0||U.x>1)switch(this.wrapS){case le:U.x=U.x-Math.floor(U.x);break;case jt:U.x=U.x<0?0:1;break;case wa:Math.abs(Math.floor(U.x)%2)===1?U.x=Math.ceil(U.x)-U.x:U.x=U.x-Math.floor(U.x);break}if(U.y<0||U.y>1)switch(this.wrapT){case le:U.y=U.y-Math.floor(U.y);break;case jt:U.y=U.y<0?0:1;break;case wa:Math.abs(Math.floor(U.y)%2)===1?U.y=Math.ceil(U.y)-U.y:U.y=U.y-Math.floor(U.y);break}return this.flipY&&(U.y=1-U.y),U}set needsUpdate(U){U===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(U){U===!0&&this.pmremVersion++}};zU.DEFAULT_IMAGE=null;zU.DEFAULT_MAPPING=NH;zU.DEFAULT_ANISOTROPY=1;var tU=class t{constructor(U=0,e=0,$=0,i=1){t.prototype.isVector4=!0,this.x=U,this.y=e,this.z=$,this.w=i}get width(){return this.z}set width(U){this.z=U}get height(){return this.w}set height(U){this.w=U}set(U,e,$,i){return this.x=U,this.y=e,this.z=$,this.w=i,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this.w=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setW(U){return this.w=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this.w=U.w!==void 0?U.w:1,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this.w+=U.w,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this.w+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this.w=U.w+e.w,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this.w+=U.w*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this.w-=U.w,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this.w-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this.w=U.w-e.w,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this.w*=U.w,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this.w*=U,this}applyMatrix4(U){let e=this.x,$=this.y,i=this.z,a=this.w,_=U.elements;return this.x=_[0]*e+_[4]*$+_[8]*i+_[12]*a,this.y=_[1]*e+_[5]*$+_[9]*i+_[13]*a,this.z=_[2]*e+_[6]*$+_[10]*i+_[14]*a,this.w=_[3]*e+_[7]*$+_[11]*i+_[15]*a,this}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this.w/=U.w,this}divideScalar(U){return this.multiplyScalar(1/U)}setAxisAngleFromQuaternion(U){this.w=2*Math.acos(U.w);let e=Math.sqrt(1-U.w*U.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=U.x/e,this.y=U.y/e,this.z=U.z/e),this}setAxisAngleFromRotationMatrix(U){let e,$,i,a,c=U.elements,o=c[0],n=c[4],r=c[8],d=c[1],H=c[5],h=c[9],D=c[2],A=c[6],l=c[10];if(Math.abs(n-d)<.01&&Math.abs(r-D)<.01&&Math.abs(h-A)<.01){if(Math.abs(n+d)<.1&&Math.abs(r+D)<.1&&Math.abs(h+A)<.1&&Math.abs(o+H+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let B=(o+1)/2,b=(H+1)/2,x=(l+1)/2,O=(n+d)/4,K=(r+D)/4,P=(h+A)/4;return B>b&&B>x?B<.01?($=0,i=.707106781,a=.707106781):($=Math.sqrt(B),i=O/$,a=K/$):b>x?b<.01?($=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),$=O/i,a=P/i):x<.01?($=.707106781,i=.707106781,a=0):(a=Math.sqrt(x),$=K/a,i=P/a),this.set($,i,a,e),this}let T=Math.sqrt((A-h)*(A-h)+(r-D)*(r-D)+(d-n)*(d-n));return Math.abs(T)<.001&&(T=1),this.x=(A-h)/T,this.y=(r-D)/T,this.z=(d-n)/T,this.w=Math.acos((o+H+l-1)/2),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this.w=Math.min(this.w,U.w),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this.w=Math.max(this.w,U.w),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this.z=Math.max(U.z,Math.min(e.z,this.z)),this.w=Math.max(U.w,Math.min(e.w,this.w)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this.z=Math.max(U,Math.min(e,this.z)),this.w=Math.max(U,Math.min(e,this.w)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z+this.w*U.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this.w+=(U.w-this.w)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this.z=U.z+(e.z-U.z)*$,this.w=U.w+(e.w-U.w)*$,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z&&U.w===this.w}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this.w=U[e+3],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U[e+3]=this.w,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this.w=U.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},en=class extends I${constructor(U=1,e=1,$={}){super(),this.isRenderTarget=!0,this.width=U,this.height=e,this.depth=1,this.scissor=new tU(0,0,U,e),this.scissorTest=!1,this.viewport=new tU(0,0,U,e);let i={width:U,height:e,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xU,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let a=new zU(i,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);a.flipY=!1,a.generateMipmaps=$.generateMipmaps,a.internalFormat=$.internalFormat,this.textures=[];let _=$.count;for(let s=0;s<_;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(U){this.textures[0]=U}setSize(U,e,$=1){if(this.width!==U||this.height!==e||this.depth!==$){this.width=U,this.height=e,this.depth=$;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=U,this.textures[i].image.height=e,this.textures[i].image.depth=$;this.dispose()}this.viewport.set(0,0,U,e),this.scissor.set(0,0,U,e)}clone(){return new this.constructor().copy(this)}copy(U){this.width=U.width,this.height=U.height,this.depth=U.depth,this.scissor.copy(U.scissor),this.scissorTest=U.scissorTest,this.viewport.copy(U.viewport),this.textures.length=0;for(let $=0,i=U.textures.length;$<i;$++)this.textures[$]=U.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0;let e=Object.assign({},U.texture.image);return this.texture.source=new As(e),this.depthBuffer=U.depthBuffer,this.stencilBuffer=U.stencilBuffer,this.resolveDepthBuffer=U.resolveDepthBuffer,this.resolveStencilBuffer=U.resolveStencilBuffer,U.depthTexture!==null&&(this.depthTexture=U.depthTexture.clone()),this.samples=U.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},nt=class extends en{constructor(U=1,e=1,$={}){super(U,e,$),this.isWebGLRenderTarget=!0}},bs=class extends zU{constructor(U=null,e=1,$=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:U,width:e,height:$,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(U){this.layerUpdates.add(U)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends zU{constructor(U=null,e=1,$=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:U,width:e,height:$,depth:i},this.magFilter=$e,this.minFilter=$e,this.wrapR=jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(U=0,e=0,$=0,i=1){this.isQuaternion=!0,this._x=U,this._y=e,this._z=$,this._w=i}static slerpFlat(U,e,$,i,a,_,s){let c=$[i+0],o=$[i+1],n=$[i+2],r=$[i+3],d=a[_+0],H=a[_+1],h=a[_+2],D=a[_+3];if(s===0){U[e+0]=c,U[e+1]=o,U[e+2]=n,U[e+3]=r;return}if(s===1){U[e+0]=d,U[e+1]=H,U[e+2]=h,U[e+3]=D;return}if(r!==D||c!==d||o!==H||n!==h){let A=1-s,l=c*d+o*H+n*h+r*D,T=l>=0?1:-1,B=1-l*l;if(B>Number.EPSILON){let x=Math.sqrt(B),O=Math.atan2(x,l*T);A=Math.sin(A*O)/x,s=Math.sin(s*O)/x}let b=s*T;if(c=c*A+d*b,o=o*A+H*b,n=n*A+h*b,r=r*A+D*b,A===1-s){let x=1/Math.sqrt(c*c+o*o+n*n+r*r);c*=x,o*=x,n*=x,r*=x}}U[e]=c,U[e+1]=o,U[e+2]=n,U[e+3]=r}static multiplyQuaternionsFlat(U,e,$,i,a,_){let s=$[i],c=$[i+1],o=$[i+2],n=$[i+3],r=a[_],d=a[_+1],H=a[_+2],h=a[_+3];return U[e]=s*h+n*r+c*H-o*d,U[e+1]=c*h+n*d+o*r-s*H,U[e+2]=o*h+n*H+s*d-c*r,U[e+3]=n*h-s*r-c*d-o*H,U}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get w(){return this._w}set w(U){this._w=U,this._onChangeCallback()}set(U,e,$,i){return this._x=U,this._y=e,this._z=$,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(U){return this._x=U.x,this._y=U.y,this._z=U.z,this._w=U.w,this._onChangeCallback(),this}setFromEuler(U,e=!0){let $=U._x,i=U._y,a=U._z,_=U._order,s=Math.cos,c=Math.sin,o=s($/2),n=s(i/2),r=s(a/2),d=c($/2),H=c(i/2),h=c(a/2);switch(_){case"XYZ":this._x=d*n*r+o*H*h,this._y=o*H*r-d*n*h,this._z=o*n*h+d*H*r,this._w=o*n*r-d*H*h;break;case"YXZ":this._x=d*n*r+o*H*h,this._y=o*H*r-d*n*h,this._z=o*n*h-d*H*r,this._w=o*n*r+d*H*h;break;case"ZXY":this._x=d*n*r-o*H*h,this._y=o*H*r+d*n*h,this._z=o*n*h+d*H*r,this._w=o*n*r-d*H*h;break;case"ZYX":this._x=d*n*r-o*H*h,this._y=o*H*r+d*n*h,this._z=o*n*h-d*H*r,this._w=o*n*r+d*H*h;break;case"YZX":this._x=d*n*r+o*H*h,this._y=o*H*r+d*n*h,this._z=o*n*h-d*H*r,this._w=o*n*r-d*H*h;break;case"XZY":this._x=d*n*r-o*H*h,this._y=o*H*r-d*n*h,this._z=o*n*h+d*H*r,this._w=o*n*r+d*H*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+_)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(U,e){let $=e/2,i=Math.sin($);return this._x=U.x*i,this._y=U.y*i,this._z=U.z*i,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(U){let e=U.elements,$=e[0],i=e[4],a=e[8],_=e[1],s=e[5],c=e[9],o=e[2],n=e[6],r=e[10],d=$+s+r;if(d>0){let H=.5/Math.sqrt(d+1);this._w=.25/H,this._x=(n-c)*H,this._y=(a-o)*H,this._z=(_-i)*H}else if($>s&&$>r){let H=2*Math.sqrt(1+$-s-r);this._w=(n-c)/H,this._x=.25*H,this._y=(i+_)/H,this._z=(a+o)/H}else if(s>r){let H=2*Math.sqrt(1+s-$-r);this._w=(a-o)/H,this._x=(i+_)/H,this._y=.25*H,this._z=(c+n)/H}else{let H=2*Math.sqrt(1+r-$-s);this._w=(_-i)/H,this._x=(a+o)/H,this._y=(c+n)/H,this._z=.25*H}return this._onChangeCallback(),this}setFromUnitVectors(U,e){let $=U.dot(e)+1;return $<Number.EPSILON?($=0,Math.abs(U.x)>Math.abs(U.z)?(this._x=-U.y,this._y=U.x,this._z=0,this._w=$):(this._x=0,this._y=-U.z,this._z=U.y,this._w=$)):(this._x=U.y*e.z-U.z*e.y,this._y=U.z*e.x-U.x*e.z,this._z=U.x*e.y-U.y*e.x,this._w=$),this.normalize()}angleTo(U){return 2*Math.acos(Math.abs(ZU(this.dot(U),-1,1)))}rotateTowards(U,e){let $=this.angleTo(U);if($===0)return this;let i=Math.min(1,e/$);return this.slerp(U,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(U){return this._x*U._x+this._y*U._y+this._z*U._z+this._w*U._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let U=this.length();return U===0?(this._x=0,this._y=0,this._z=0,this._w=1):(U=1/U,this._x=this._x*U,this._y=this._y*U,this._z=this._z*U,this._w=this._w*U),this._onChangeCallback(),this}multiply(U){return this.multiplyQuaternions(this,U)}premultiply(U){return this.multiplyQuaternions(U,this)}multiplyQuaternions(U,e){let $=U._x,i=U._y,a=U._z,_=U._w,s=e._x,c=e._y,o=e._z,n=e._w;return this._x=$*n+_*s+i*o-a*c,this._y=i*n+_*c+a*s-$*o,this._z=a*n+_*o+$*c-i*s,this._w=_*n-$*s-i*c-a*o,this._onChangeCallback(),this}slerp(U,e){if(e===0)return this;if(e===1)return this.copy(U);let $=this._x,i=this._y,a=this._z,_=this._w,s=_*U._w+$*U._x+i*U._y+a*U._z;if(s<0?(this._w=-U._w,this._x=-U._x,this._y=-U._y,this._z=-U._z,s=-s):this.copy(U),s>=1)return this._w=_,this._x=$,this._y=i,this._z=a,this;let c=1-s*s;if(c<=Number.EPSILON){let H=1-e;return this._w=H*_+e*this._w,this._x=H*$+e*this._x,this._y=H*i+e*this._y,this._z=H*a+e*this._z,this.normalize(),this}let o=Math.sqrt(c),n=Math.atan2(o,s),r=Math.sin((1-e)*n)/o,d=Math.sin(e*n)/o;return this._w=_*r+this._w*d,this._x=$*r+this._x*d,this._y=i*r+this._y*d,this._z=a*r+this._z*d,this._onChangeCallback(),this}slerpQuaternions(U,e,$){return this.copy(U).slerp(e,$)}random(){let U=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),$=Math.random(),i=Math.sqrt(1-$),a=Math.sqrt($);return this.set(i*Math.sin(U),i*Math.cos(U),a*Math.sin(e),a*Math.cos(e))}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._w===this._w}fromArray(U,e=0){return this._x=U[e],this._y=U[e+1],this._z=U[e+2],this._w=U[e+3],this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._w,U}fromBufferAttribute(U,e){return this._x=U.getX(e),this._y=U.getY(e),this._z=U.getZ(e),this._w=U.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class t{constructor(U=0,e=0,$=0){t.prototype.isVector3=!0,this.x=U,this.y=e,this.z=$}set(U,e,$){return $===void 0&&($=this.z),this.x=U,this.y=e,this.z=$,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this}multiplyVectors(U,e){return this.x=U.x*e.x,this.y=U.y*e.y,this.z=U.z*e.z,this}applyEuler(U){return this.applyQuaternion(Jr.setFromEuler(U))}applyAxisAngle(U,e){return this.applyQuaternion(Jr.setFromAxisAngle(U,e))}applyMatrix3(U){let e=this.x,$=this.y,i=this.z,a=U.elements;return this.x=a[0]*e+a[3]*$+a[6]*i,this.y=a[1]*e+a[4]*$+a[7]*i,this.z=a[2]*e+a[5]*$+a[8]*i,this}applyNormalMatrix(U){return this.applyMatrix3(U).normalize()}applyMatrix4(U){let e=this.x,$=this.y,i=this.z,a=U.elements,_=1/(a[3]*e+a[7]*$+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*$+a[8]*i+a[12])*_,this.y=(a[1]*e+a[5]*$+a[9]*i+a[13])*_,this.z=(a[2]*e+a[6]*$+a[10]*i+a[14])*_,this}applyQuaternion(U){let e=this.x,$=this.y,i=this.z,a=U.x,_=U.y,s=U.z,c=U.w,o=2*(_*i-s*$),n=2*(s*e-a*i),r=2*(a*$-_*e);return this.x=e+c*o+_*r-s*n,this.y=$+c*n+s*o-a*r,this.z=i+c*r+a*n-_*o,this}project(U){return this.applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix)}unproject(U){return this.applyMatrix4(U.projectionMatrixInverse).applyMatrix4(U.matrixWorld)}transformDirection(U){let e=this.x,$=this.y,i=this.z,a=U.elements;return this.x=a[0]*e+a[4]*$+a[8]*i,this.y=a[1]*e+a[5]*$+a[9]*i,this.z=a[2]*e+a[6]*$+a[10]*i,this.normalize()}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this}divideScalar(U){return this.multiplyScalar(1/U)}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this.z=Math.max(U.z,Math.min(e.z,this.z)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this.z=Math.max(U,Math.min(e,this.z)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this.z=U.z+(e.z-U.z)*$,this}cross(U){return this.crossVectors(this,U)}crossVectors(U,e){let $=U.x,i=U.y,a=U.z,_=e.x,s=e.y,c=e.z;return this.x=i*c-a*s,this.y=a*_-$*c,this.z=$*s-i*_,this}projectOnVector(U){let e=U.lengthSq();if(e===0)return this.set(0,0,0);let $=U.dot(this)/e;return this.copy(U).multiplyScalar($)}projectOnPlane(U){return Rc.copy(this).projectOnVector(U),this.sub(Rc)}reflect(U){return this.sub(Rc.copy(U).multiplyScalar(2*this.dot(U)))}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(U)/e;return Math.acos(ZU($,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,$=this.y-U.y,i=this.z-U.z;return e*e+$*$+i*i}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)+Math.abs(this.z-U.z)}setFromSpherical(U){return this.setFromSphericalCoords(U.radius,U.phi,U.theta)}setFromSphericalCoords(U,e,$){let i=Math.sin(e)*U;return this.x=i*Math.sin($),this.y=Math.cos(e)*U,this.z=i*Math.cos($),this}setFromCylindrical(U){return this.setFromCylindricalCoords(U.radius,U.theta,U.y)}setFromCylindricalCoords(U,e,$){return this.x=U*Math.sin(e),this.y=$,this.z=U*Math.cos(e),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(U){let e=this.setFromMatrixColumn(U,0).length(),$=this.setFromMatrixColumn(U,1).length(),i=this.setFromMatrixColumn(U,2).length();return this.x=e,this.y=$,this.z=i,this}setFromMatrixColumn(U,e){return this.fromArray(U.elements,e*4)}setFromMatrix3Column(U,e){return this.fromArray(U.elements,e*3)}setFromEuler(U){return this.x=U._x,this.y=U._y,this.z=U._z,this}setFromColor(U){return this.x=U.r,this.y=U.g,this.z=U.b,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let U=Math.random()*Math.PI*2,e=Math.random()*2-1,$=Math.sqrt(1-e*e);return this.x=$*Math.cos(U),this.y=e,this.z=$*Math.sin(U),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rc=new F,Jr=new Ue,je=class{constructor(U=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=U,this.max=e}set(U,e){return this.min.copy(U),this.max.copy(e),this}setFromArray(U){this.makeEmpty();for(let e=0,$=U.length;e<$;e+=3)this.expandByPoint(it.fromArray(U,e));return this}setFromBufferAttribute(U){this.makeEmpty();for(let e=0,$=U.count;e<$;e++)this.expandByPoint(it.fromBufferAttribute(U,e));return this}setFromPoints(U){this.makeEmpty();for(let e=0,$=U.length;e<$;e++)this.expandByPoint(U[e]);return this}setFromCenterAndSize(U,e){let $=it.copy(e).multiplyScalar(.5);return this.min.copy(U).sub($),this.max.copy(U).add($),this}setFromObject(U,e=!1){return this.makeEmpty(),this.expandByObject(U,e)}clone(){return new this.constructor().copy(this)}copy(U){return this.min.copy(U.min),this.max.copy(U.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(U){return this.isEmpty()?U.set(0,0,0):U.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(U){return this.isEmpty()?U.set(0,0,0):U.subVectors(this.max,this.min)}expandByPoint(U){return this.min.min(U),this.max.max(U),this}expandByVector(U){return this.min.sub(U),this.max.add(U),this}expandByScalar(U){return this.min.addScalar(-U),this.max.addScalar(U),this}expandByObject(U,e=!1){U.updateWorldMatrix(!1,!1);let $=U.geometry;if($!==void 0){let a=$.getAttribute("position");if(e===!0&&a!==void 0&&U.isInstancedMesh!==!0)for(let _=0,s=a.count;_<s;_++)U.isMesh===!0?U.getVertexPosition(_,it):it.fromBufferAttribute(a,_),it.applyMatrix4(U.matrixWorld),this.expandByPoint(it);else U.boundingBox!==void 0?(U.boundingBox===null&&U.computeBoundingBox(),C_.copy(U.boundingBox)):($.boundingBox===null&&$.computeBoundingBox(),C_.copy($.boundingBox)),C_.applyMatrix4(U.matrixWorld),this.union(C_)}let i=U.children;for(let a=0,_=i.length;a<_;a++)this.expandByObject(i[a],e);return this}containsPoint(U){return U.x>=this.min.x&&U.x<=this.max.x&&U.y>=this.min.y&&U.y<=this.max.y&&U.z>=this.min.z&&U.z<=this.max.z}containsBox(U){return this.min.x<=U.min.x&&U.max.x<=this.max.x&&this.min.y<=U.min.y&&U.max.y<=this.max.y&&this.min.z<=U.min.z&&U.max.z<=this.max.z}getParameter(U,e){return e.set((U.x-this.min.x)/(this.max.x-this.min.x),(U.y-this.min.y)/(this.max.y-this.min.y),(U.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(U){return U.max.x>=this.min.x&&U.min.x<=this.max.x&&U.max.y>=this.min.y&&U.min.y<=this.max.y&&U.max.z>=this.min.z&&U.min.z<=this.max.z}intersectsSphere(U){return this.clampPoint(U.center,it),it.distanceToSquared(U.center)<=U.radius*U.radius}intersectsPlane(U){let e,$;return U.normal.x>0?(e=U.normal.x*this.min.x,$=U.normal.x*this.max.x):(e=U.normal.x*this.max.x,$=U.normal.x*this.min.x),U.normal.y>0?(e+=U.normal.y*this.min.y,$+=U.normal.y*this.max.y):(e+=U.normal.y*this.max.y,$+=U.normal.y*this.min.y),U.normal.z>0?(e+=U.normal.z*this.min.z,$+=U.normal.z*this.max.z):(e+=U.normal.z*this.max.z,$+=U.normal.z*this.min.z),e<=-U.constant&&$>=-U.constant}intersectsTriangle(U){if(this.isEmpty())return!1;this.getCenter(Xa),k_.subVectors(this.max,Xa),Pi.subVectors(U.a,Xa),Ti.subVectors(U.b,Xa),Bi.subVectors(U.c,Xa),H$.subVectors(Ti,Pi),l$.subVectors(Bi,Ti),E$.subVectors(Pi,Bi);let e=[0,-H$.z,H$.y,0,-l$.z,l$.y,0,-E$.z,E$.y,H$.z,0,-H$.x,l$.z,0,-l$.x,E$.z,0,-E$.x,-H$.y,H$.x,0,-l$.y,l$.x,0,-E$.y,E$.x,0];return!uc(e,Pi,Ti,Bi,k_)||(e=[1,0,0,0,1,0,0,0,1],!uc(e,Pi,Ti,Bi,k_))?!1:(F_.crossVectors(H$,l$),e=[F_.x,F_.y,F_.z],uc(e,Pi,Ti,Bi,k_))}clampPoint(U,e){return e.copy(U).clamp(this.min,this.max)}distanceToPoint(U){return this.clampPoint(U,it).distanceTo(U)}getBoundingSphere(U){return this.isEmpty()?U.makeEmpty():(this.getCenter(U.center),U.radius=this.getSize(it).length()*.5),U}intersect(U){return this.min.max(U.min),this.max.min(U.max),this.isEmpty()&&this.makeEmpty(),this}union(U){return this.min.min(U.min),this.max.max(U.max),this}applyMatrix4(U){return this.isEmpty()?this:(ut[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(U),ut[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(U),ut[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(U),ut[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(U),ut[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(U),ut[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(U),ut[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(U),ut[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(U),this.setFromPoints(ut),this)}translate(U){return this.min.add(U),this.max.add(U),this}equals(U){return U.min.equals(this.min)&&U.max.equals(this.max)}},ut=[new F,new F,new F,new F,new F,new F,new F,new F],it=new F,C_=new je,Pi=new F,Ti=new F,Bi=new F,H$=new F,l$=new F,E$=new F,Xa=new F,k_=new F,F_=new F,M$=new F;function uc(t,U,e,$,i){for(let a=0,_=t.length-3;a<=_;a+=3){M$.fromArray(t,a);let s=i.x*Math.abs(M$.x)+i.y*Math.abs(M$.y)+i.z*Math.abs(M$.z),c=U.dot(M$),o=e.dot(M$),n=$.dot(M$);if(Math.max(-Math.max(c,o,n),Math.min(c,o,n))>s)return!1}return!0}var ob=new je,Ga=new F,Jc=new F,ke=class{constructor(U=new F,e=-1){this.isSphere=!0,this.center=U,this.radius=e}set(U,e){return this.center.copy(U),this.radius=e,this}setFromPoints(U,e){let $=this.center;e!==void 0?$.copy(e):ob.setFromPoints(U).getCenter($);let i=0;for(let a=0,_=U.length;a<_;a++)i=Math.max(i,$.distanceToSquared(U[a]));return this.radius=Math.sqrt(i),this}copy(U){return this.center.copy(U.center),this.radius=U.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(U){return U.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(U){return U.distanceTo(this.center)-this.radius}intersectsSphere(U){let e=this.radius+U.radius;return U.center.distanceToSquared(this.center)<=e*e}intersectsBox(U){return U.intersectsSphere(this)}intersectsPlane(U){return Math.abs(U.distanceToPoint(this.center))<=this.radius}clampPoint(U,e){let $=this.center.distanceToSquared(U);return e.copy(U),$>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(U){return this.isEmpty()?(U.makeEmpty(),U):(U.set(this.center,this.center),U.expandByScalar(this.radius),U)}applyMatrix4(U){return this.center.applyMatrix4(U),this.radius=this.radius*U.getMaxScaleOnAxis(),this}translate(U){return this.center.add(U),this}expandByPoint(U){if(this.isEmpty())return this.center.copy(U),this.radius=0,this;Ga.subVectors(U,this.center);let e=Ga.lengthSq();if(e>this.radius*this.radius){let $=Math.sqrt(e),i=($-this.radius)*.5;this.center.addScaledVector(Ga,i/$),this.radius+=i}return this}union(U){return U.isEmpty()?this:this.isEmpty()?(this.copy(U),this):(this.center.equals(U.center)===!0?this.radius=Math.max(this.radius,U.radius):(Jc.subVectors(U.center,this.center).setLength(U.radius),this.expandByPoint(Ga.copy(U.center).add(Jc)),this.expandByPoint(Ga.copy(U.center).sub(Jc))),this)}equals(U){return U.center.equals(this.center)&&U.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jt=new F,Qc=new F,g_=new F,h$=new F,Ec=new F,R_=new F,Mc=new F,v$=class{constructor(U=new F,e=new F(0,0,-1)){this.origin=U,this.direction=e}set(U,e){return this.origin.copy(U),this.direction.copy(e),this}copy(U){return this.origin.copy(U.origin),this.direction.copy(U.direction),this}at(U,e){return e.copy(this.origin).addScaledVector(this.direction,U)}lookAt(U){return this.direction.copy(U).sub(this.origin).normalize(),this}recast(U){return this.origin.copy(this.at(U,Jt)),this}closestPointToPoint(U,e){e.subVectors(U,this.origin);let $=e.dot(this.direction);return $<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(U){return Math.sqrt(this.distanceSqToPoint(U))}distanceSqToPoint(U){let e=Jt.subVectors(U,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(U):(Jt.copy(this.origin).addScaledVector(this.direction,e),Jt.distanceToSquared(U))}distanceSqToSegment(U,e,$,i){Qc.copy(U).add(e).multiplyScalar(.5),g_.copy(e).sub(U).normalize(),h$.copy(this.origin).sub(Qc);let a=U.distanceTo(e)*.5,_=-this.direction.dot(g_),s=h$.dot(this.direction),c=-h$.dot(g_),o=h$.lengthSq(),n=Math.abs(1-_*_),r,d,H,h;if(n>0)if(r=_*c-s,d=_*s-c,h=a*n,r>=0)if(d>=-h)if(d<=h){let D=1/n;r*=D,d*=D,H=r*(r+_*d+2*s)+d*(_*r+d+2*c)+o}else d=a,r=Math.max(0,-(_*d+s)),H=-r*r+d*(d+2*c)+o;else d=-a,r=Math.max(0,-(_*d+s)),H=-r*r+d*(d+2*c)+o;else d<=-h?(r=Math.max(0,-(-_*a+s)),d=r>0?-a:Math.min(Math.max(-a,-c),a),H=-r*r+d*(d+2*c)+o):d<=h?(r=0,d=Math.min(Math.max(-a,-c),a),H=d*(d+2*c)+o):(r=Math.max(0,-(_*a+s)),d=r>0?a:Math.min(Math.max(-a,-c),a),H=-r*r+d*(d+2*c)+o);else d=_>0?-a:a,r=Math.max(0,-(_*d+s)),H=-r*r+d*(d+2*c)+o;return $&&$.copy(this.origin).addScaledVector(this.direction,r),i&&i.copy(Qc).addScaledVector(g_,d),H}intersectSphere(U,e){Jt.subVectors(U.center,this.origin);let $=Jt.dot(this.direction),i=Jt.dot(Jt)-$*$,a=U.radius*U.radius;if(i>a)return null;let _=Math.sqrt(a-i),s=$-_,c=$+_;return c<0?null:s<0?this.at(c,e):this.at(s,e)}intersectsSphere(U){return this.distanceSqToPoint(U.center)<=U.radius*U.radius}distanceToPlane(U){let e=U.normal.dot(this.direction);if(e===0)return U.distanceToPoint(this.origin)===0?0:null;let $=-(this.origin.dot(U.normal)+U.constant)/e;return $>=0?$:null}intersectPlane(U,e){let $=this.distanceToPlane(U);return $===null?null:this.at($,e)}intersectsPlane(U){let e=U.distanceToPoint(this.origin);return e===0||U.normal.dot(this.direction)*e<0}intersectBox(U,e){let $,i,a,_,s,c,o=1/this.direction.x,n=1/this.direction.y,r=1/this.direction.z,d=this.origin;return o>=0?($=(U.min.x-d.x)*o,i=(U.max.x-d.x)*o):($=(U.max.x-d.x)*o,i=(U.min.x-d.x)*o),n>=0?(a=(U.min.y-d.y)*n,_=(U.max.y-d.y)*n):(a=(U.max.y-d.y)*n,_=(U.min.y-d.y)*n),$>_||a>i||((a>$||isNaN($))&&($=a),(_<i||isNaN(i))&&(i=_),r>=0?(s=(U.min.z-d.z)*r,c=(U.max.z-d.z)*r):(s=(U.max.z-d.z)*r,c=(U.min.z-d.z)*r),$>c||s>i)||((s>$||$!==$)&&($=s),(c<i||i!==i)&&(i=c),i<0)?null:this.at($>=0?$:i,e)}intersectsBox(U){return this.intersectBox(U,Jt)!==null}intersectTriangle(U,e,$,i,a){Ec.subVectors(e,U),R_.subVectors($,U),Mc.crossVectors(Ec,R_);let _=this.direction.dot(Mc),s;if(_>0){if(i)return null;s=1}else if(_<0)s=-1,_=-_;else return null;h$.subVectors(this.origin,U);let c=s*this.direction.dot(R_.crossVectors(h$,R_));if(c<0)return null;let o=s*this.direction.dot(Ec.cross(h$));if(o<0||c+o>_)return null;let n=-s*h$.dot(Mc);return n<0?null:this.at(n/_,a)}applyMatrix4(U){return this.origin.applyMatrix4(U),this.direction.transformDirection(U),this}equals(U){return U.origin.equals(this.origin)&&U.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Z0=class t{constructor(U,e,$,i,a,_,s,c,o,n,r,d,H,h,D,A){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],U!==void 0&&this.set(U,e,$,i,a,_,s,c,o,n,r,d,H,h,D,A)}set(U,e,$,i,a,_,s,c,o,n,r,d,H,h,D,A){let l=this.elements;return l[0]=U,l[4]=e,l[8]=$,l[12]=i,l[1]=a,l[5]=_,l[9]=s,l[13]=c,l[2]=o,l[6]=n,l[10]=r,l[14]=d,l[3]=H,l[7]=h,l[11]=D,l[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(U){let e=this.elements,$=U.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],e[9]=$[9],e[10]=$[10],e[11]=$[11],e[12]=$[12],e[13]=$[13],e[14]=$[14],e[15]=$[15],this}copyPosition(U){let e=this.elements,$=U.elements;return e[12]=$[12],e[13]=$[13],e[14]=$[14],this}setFromMatrix3(U){let e=U.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(U,e,$){return U.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(U,e,$){return this.set(U.x,e.x,$.x,0,U.y,e.y,$.y,0,U.z,e.z,$.z,0,0,0,0,1),this}extractRotation(U){let e=this.elements,$=U.elements,i=1/pi.setFromMatrixColumn(U,0).length(),a=1/pi.setFromMatrixColumn(U,1).length(),_=1/pi.setFromMatrixColumn(U,2).length();return e[0]=$[0]*i,e[1]=$[1]*i,e[2]=$[2]*i,e[3]=0,e[4]=$[4]*a,e[5]=$[5]*a,e[6]=$[6]*a,e[7]=0,e[8]=$[8]*_,e[9]=$[9]*_,e[10]=$[10]*_,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(U){let e=this.elements,$=U.x,i=U.y,a=U.z,_=Math.cos($),s=Math.sin($),c=Math.cos(i),o=Math.sin(i),n=Math.cos(a),r=Math.sin(a);if(U.order==="XYZ"){let d=_*n,H=_*r,h=s*n,D=s*r;e[0]=c*n,e[4]=-c*r,e[8]=o,e[1]=H+h*o,e[5]=d-D*o,e[9]=-s*c,e[2]=D-d*o,e[6]=h+H*o,e[10]=_*c}else if(U.order==="YXZ"){let d=c*n,H=c*r,h=o*n,D=o*r;e[0]=d+D*s,e[4]=h*s-H,e[8]=_*o,e[1]=_*r,e[5]=_*n,e[9]=-s,e[2]=H*s-h,e[6]=D+d*s,e[10]=_*c}else if(U.order==="ZXY"){let d=c*n,H=c*r,h=o*n,D=o*r;e[0]=d-D*s,e[4]=-_*r,e[8]=h+H*s,e[1]=H+h*s,e[5]=_*n,e[9]=D-d*s,e[2]=-_*o,e[6]=s,e[10]=_*c}else if(U.order==="ZYX"){let d=_*n,H=_*r,h=s*n,D=s*r;e[0]=c*n,e[4]=h*o-H,e[8]=d*o+D,e[1]=c*r,e[5]=D*o+d,e[9]=H*o-h,e[2]=-o,e[6]=s*c,e[10]=_*c}else if(U.order==="YZX"){let d=_*c,H=_*o,h=s*c,D=s*o;e[0]=c*n,e[4]=D-d*r,e[8]=h*r+H,e[1]=r,e[5]=_*n,e[9]=-s*n,e[2]=-o*n,e[6]=H*r+h,e[10]=d-D*r}else if(U.order==="XZY"){let d=_*c,H=_*o,h=s*c,D=s*o;e[0]=c*n,e[4]=-r,e[8]=o*n,e[1]=d*r+D,e[5]=_*n,e[9]=H*r-h,e[2]=h*r-H,e[6]=s*n,e[10]=D*r+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(U){return this.compose(nb,U,db)}lookAt(U,e,$){let i=this.elements;return me.subVectors(U,e),me.lengthSq()===0&&(me.z=1),me.normalize(),A$.crossVectors($,me),A$.lengthSq()===0&&(Math.abs($.z)===1?me.x+=1e-4:me.z+=1e-4,me.normalize(),A$.crossVectors($,me)),A$.normalize(),u_.crossVectors(me,A$),i[0]=A$.x,i[4]=u_.x,i[8]=me.x,i[1]=A$.y,i[5]=u_.y,i[9]=me.y,i[2]=A$.z,i[6]=u_.z,i[10]=me.z,this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let $=U.elements,i=e.elements,a=this.elements,_=$[0],s=$[4],c=$[8],o=$[12],n=$[1],r=$[5],d=$[9],H=$[13],h=$[2],D=$[6],A=$[10],l=$[14],T=$[3],B=$[7],b=$[11],x=$[15],O=i[0],K=i[4],P=i[8],p=i[12],I=i[1],S=i[5],G=i[9],m=i[13],C=i[2],E=i[6],k=i[10],u=i[14],g=i[3],v=i[7],j=i[11],$0=i[15];return a[0]=_*O+s*I+c*C+o*g,a[4]=_*K+s*S+c*E+o*v,a[8]=_*P+s*G+c*k+o*j,a[12]=_*p+s*m+c*u+o*$0,a[1]=n*O+r*I+d*C+H*g,a[5]=n*K+r*S+d*E+H*v,a[9]=n*P+r*G+d*k+H*j,a[13]=n*p+r*m+d*u+H*$0,a[2]=h*O+D*I+A*C+l*g,a[6]=h*K+D*S+A*E+l*v,a[10]=h*P+D*G+A*k+l*j,a[14]=h*p+D*m+A*u+l*$0,a[3]=T*O+B*I+b*C+x*g,a[7]=T*K+B*S+b*E+x*v,a[11]=T*P+B*G+b*k+x*j,a[15]=T*p+B*m+b*u+x*$0,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[4]*=U,e[8]*=U,e[12]*=U,e[1]*=U,e[5]*=U,e[9]*=U,e[13]*=U,e[2]*=U,e[6]*=U,e[10]*=U,e[14]*=U,e[3]*=U,e[7]*=U,e[11]*=U,e[15]*=U,this}determinant(){let U=this.elements,e=U[0],$=U[4],i=U[8],a=U[12],_=U[1],s=U[5],c=U[9],o=U[13],n=U[2],r=U[6],d=U[10],H=U[14],h=U[3],D=U[7],A=U[11],l=U[15];return h*(+a*c*r-i*o*r-a*s*d+$*o*d+i*s*H-$*c*H)+D*(+e*c*H-e*o*d+a*_*d-i*_*H+i*o*n-a*c*n)+A*(+e*o*r-e*s*H-a*_*r+$*_*H+a*s*n-$*o*n)+l*(-i*s*n-e*c*r+e*s*d+i*_*r-$*_*d+$*c*n)}transpose(){let U=this.elements,e;return e=U[1],U[1]=U[4],U[4]=e,e=U[2],U[2]=U[8],U[8]=e,e=U[6],U[6]=U[9],U[9]=e,e=U[3],U[3]=U[12],U[12]=e,e=U[7],U[7]=U[13],U[13]=e,e=U[11],U[11]=U[14],U[14]=e,this}setPosition(U,e,$){let i=this.elements;return U.isVector3?(i[12]=U.x,i[13]=U.y,i[14]=U.z):(i[12]=U,i[13]=e,i[14]=$),this}invert(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],_=U[4],s=U[5],c=U[6],o=U[7],n=U[8],r=U[9],d=U[10],H=U[11],h=U[12],D=U[13],A=U[14],l=U[15],T=r*A*o-D*d*o+D*c*H-s*A*H-r*c*l+s*d*l,B=h*d*o-n*A*o-h*c*H+_*A*H+n*c*l-_*d*l,b=n*D*o-h*r*o+h*s*H-_*D*H-n*s*l+_*r*l,x=h*r*c-n*D*c-h*s*d+_*D*d+n*s*A-_*r*A,O=e*T+$*B+i*b+a*x;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/O;return U[0]=T*K,U[1]=(D*d*a-r*A*a-D*i*H+$*A*H+r*i*l-$*d*l)*K,U[2]=(s*A*a-D*c*a+D*i*o-$*A*o-s*i*l+$*c*l)*K,U[3]=(r*c*a-s*d*a-r*i*o+$*d*o+s*i*H-$*c*H)*K,U[4]=B*K,U[5]=(n*A*a-h*d*a+h*i*H-e*A*H-n*i*l+e*d*l)*K,U[6]=(h*c*a-_*A*a-h*i*o+e*A*o+_*i*l-e*c*l)*K,U[7]=(_*d*a-n*c*a+n*i*o-e*d*o-_*i*H+e*c*H)*K,U[8]=b*K,U[9]=(h*r*a-n*D*a-h*$*H+e*D*H+n*$*l-e*r*l)*K,U[10]=(_*D*a-h*s*a+h*$*o-e*D*o-_*$*l+e*s*l)*K,U[11]=(n*s*a-_*r*a-n*$*o+e*r*o+_*$*H-e*s*H)*K,U[12]=x*K,U[13]=(n*D*i-h*r*i+h*$*d-e*D*d-n*$*A+e*r*A)*K,U[14]=(h*s*i-_*D*i-h*$*c+e*D*c+_*$*A-e*s*A)*K,U[15]=(_*r*i-n*s*i+n*$*c-e*r*c-_*$*d+e*s*d)*K,this}scale(U){let e=this.elements,$=U.x,i=U.y,a=U.z;return e[0]*=$,e[4]*=i,e[8]*=a,e[1]*=$,e[5]*=i,e[9]*=a,e[2]*=$,e[6]*=i,e[10]*=a,e[3]*=$,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let U=this.elements,e=U[0]*U[0]+U[1]*U[1]+U[2]*U[2],$=U[4]*U[4]+U[5]*U[5]+U[6]*U[6],i=U[8]*U[8]+U[9]*U[9]+U[10]*U[10];return Math.sqrt(Math.max(e,$,i))}makeTranslation(U,e,$){return U.isVector3?this.set(1,0,0,U.x,0,1,0,U.y,0,0,1,U.z,0,0,0,1):this.set(1,0,0,U,0,1,0,e,0,0,1,$,0,0,0,1),this}makeRotationX(U){let e=Math.cos(U),$=Math.sin(U);return this.set(1,0,0,0,0,e,-$,0,0,$,e,0,0,0,0,1),this}makeRotationY(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,0,$,0,0,1,0,0,-$,0,e,0,0,0,0,1),this}makeRotationZ(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,-$,0,0,$,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(U,e){let $=Math.cos(e),i=Math.sin(e),a=1-$,_=U.x,s=U.y,c=U.z,o=a*_,n=a*s;return this.set(o*_+$,o*s-i*c,o*c+i*s,0,o*s+i*c,n*s+$,n*c-i*_,0,o*c-i*s,n*c+i*_,a*c*c+$,0,0,0,0,1),this}makeScale(U,e,$){return this.set(U,0,0,0,0,e,0,0,0,0,$,0,0,0,0,1),this}makeShear(U,e,$,i,a,_){return this.set(1,$,a,0,U,1,_,0,e,i,1,0,0,0,0,1),this}compose(U,e,$){let i=this.elements,a=e._x,_=e._y,s=e._z,c=e._w,o=a+a,n=_+_,r=s+s,d=a*o,H=a*n,h=a*r,D=_*n,A=_*r,l=s*r,T=c*o,B=c*n,b=c*r,x=$.x,O=$.y,K=$.z;return i[0]=(1-(D+l))*x,i[1]=(H+b)*x,i[2]=(h-B)*x,i[3]=0,i[4]=(H-b)*O,i[5]=(1-(d+l))*O,i[6]=(A+T)*O,i[7]=0,i[8]=(h+B)*K,i[9]=(A-T)*K,i[10]=(1-(d+D))*K,i[11]=0,i[12]=U.x,i[13]=U.y,i[14]=U.z,i[15]=1,this}decompose(U,e,$){let i=this.elements,a=pi.set(i[0],i[1],i[2]).length(),_=pi.set(i[4],i[5],i[6]).length(),s=pi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),U.x=i[12],U.y=i[13],U.z=i[14],at.copy(this);let o=1/a,n=1/_,r=1/s;return at.elements[0]*=o,at.elements[1]*=o,at.elements[2]*=o,at.elements[4]*=n,at.elements[5]*=n,at.elements[6]*=n,at.elements[8]*=r,at.elements[9]*=r,at.elements[10]*=r,e.setFromRotationMatrix(at),$.x=a,$.y=_,$.z=s,this}makePerspective(U,e,$,i,a,_,s=Zt){let c=this.elements,o=2*a/(e-U),n=2*a/($-i),r=(e+U)/(e-U),d=($+i)/($-i),H,h;if(s===Zt)H=-(_+a)/(_-a),h=-2*_*a/(_-a);else if(s===hs)H=-_/(_-a),h=-_*a/(_-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return c[0]=o,c[4]=0,c[8]=r,c[12]=0,c[1]=0,c[5]=n,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=H,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(U,e,$,i,a,_,s=Zt){let c=this.elements,o=1/(e-U),n=1/($-i),r=1/(_-a),d=(e+U)*o,H=($+i)*n,h,D;if(s===Zt)h=(_+a)*r,D=-2*r;else if(s===hs)h=a*r,D=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return c[0]=2*o,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*n,c[9]=0,c[13]=-H,c[2]=0,c[6]=0,c[10]=D,c[14]=-h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(U){let e=this.elements,$=U.elements;for(let i=0;i<16;i++)if(e[i]!==$[i])return!1;return!0}fromArray(U,e=0){for(let $=0;$<16;$++)this.elements[$]=U[$+e];return this}toArray(U=[],e=0){let $=this.elements;return U[e]=$[0],U[e+1]=$[1],U[e+2]=$[2],U[e+3]=$[3],U[e+4]=$[4],U[e+5]=$[5],U[e+6]=$[6],U[e+7]=$[7],U[e+8]=$[8],U[e+9]=$[9],U[e+10]=$[10],U[e+11]=$[11],U[e+12]=$[12],U[e+13]=$[13],U[e+14]=$[14],U[e+15]=$[15],U}},pi=new F,at=new Z0,nb=new F(0,0,0),db=new F(1,1,1),A$=new F,u_=new F,me=new F,Qr=new Z0,Er=new Ue,Ze=class t{constructor(U=0,e=0,$=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=U,this._y=e,this._z=$,this._order=i}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get order(){return this._order}set order(U){this._order=U,this._onChangeCallback()}set(U,e,$,i=this._order){return this._x=U,this._y=e,this._z=$,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(U){return this._x=U._x,this._y=U._y,this._z=U._z,this._order=U._order,this._onChangeCallback(),this}setFromRotationMatrix(U,e=this._order,$=!0){let i=U.elements,a=i[0],_=i[4],s=i[8],c=i[1],o=i[5],n=i[9],r=i[2],d=i[6],H=i[10];switch(e){case"XYZ":this._y=Math.asin(ZU(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-n,H),this._z=Math.atan2(-_,a)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ZU(n,-1,1)),Math.abs(n)<.9999999?(this._y=Math.atan2(s,H),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-r,a),this._z=0);break;case"ZXY":this._x=Math.asin(ZU(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-r,H),this._z=Math.atan2(-_,o)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ZU(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,H),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-_,o));break;case"YZX":this._z=Math.asin(ZU(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-n,o),this._y=Math.atan2(-r,a)):(this._x=0,this._y=Math.atan2(s,H));break;case"XZY":this._z=Math.asin(-ZU(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(s,a)):(this._x=Math.atan2(-n,H),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,$===!0&&this._onChangeCallback(),this}setFromQuaternion(U,e,$){return Qr.makeRotationFromQuaternion(U),this.setFromRotationMatrix(Qr,e,$)}setFromVector3(U,e=this._order){return this.set(U.x,U.y,U.z,e)}reorder(U){return Er.setFromEuler(this),this.setFromQuaternion(Er,U)}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._order===this._order}fromArray(U){return this._x=U[0],this._y=U[1],this._z=U[2],U[3]!==void 0&&(this._order=U[3]),this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._order,U}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Za=class{constructor(){this.mask=1}set(U){this.mask=(1<<U|0)>>>0}enable(U){this.mask|=1<<U|0}enableAll(){this.mask=-1}toggle(U){this.mask^=1<<U|0}disable(U){this.mask&=~(1<<U|0)}disableAll(){this.mask=0}test(U){return(this.mask&U.mask)!==0}isEnabled(U){return(this.mask&(1<<U|0))!==0}},rb=0,Mr=new F,Ii=new Ue,Qt=new Z0,J_=new F,fa=new F,Hb=new F,lb=new Ue,Wr=new F(1,0,0),wr=new F(0,1,0),Vr=new F(0,0,1),qr={type:"added"},hb={type:"removed"},Oi={type:"childadded",child:null},Wc={type:"childremoved",child:null},sU=class t extends I${constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rb++}),this.uuid=ot(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let U=new F,e=new Ze,$=new Ue,i=new F(1,1,1);function a(){$.setFromEuler(e,!1)}function _(){e.setFromQuaternion($,void 0,!1)}e._onChange(a),$._onChange(_),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:U},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Z0},normalMatrix:{value:new v0}}),this.matrix=new Z0,this.matrixWorld=new Z0,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(U){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(U),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(U){return this.quaternion.premultiply(U),this}setRotationFromAxisAngle(U,e){this.quaternion.setFromAxisAngle(U,e)}setRotationFromEuler(U){this.quaternion.setFromEuler(U,!0)}setRotationFromMatrix(U){this.quaternion.setFromRotationMatrix(U)}setRotationFromQuaternion(U){this.quaternion.copy(U)}rotateOnAxis(U,e){return Ii.setFromAxisAngle(U,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(U,e){return Ii.setFromAxisAngle(U,e),this.quaternion.premultiply(Ii),this}rotateX(U){return this.rotateOnAxis(Wr,U)}rotateY(U){return this.rotateOnAxis(wr,U)}rotateZ(U){return this.rotateOnAxis(Vr,U)}translateOnAxis(U,e){return Mr.copy(U).applyQuaternion(this.quaternion),this.position.add(Mr.multiplyScalar(e)),this}translateX(U){return this.translateOnAxis(Wr,U)}translateY(U){return this.translateOnAxis(wr,U)}translateZ(U){return this.translateOnAxis(Vr,U)}localToWorld(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(this.matrixWorld)}worldToLocal(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(U,e,$){U.isVector3?J_.copy(U):J_.set(U,e,$);let i=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(fa,J_,this.up):Qt.lookAt(J_,fa,this.up),this.quaternion.setFromRotationMatrix(Qt),i&&(Qt.extractRotation(i.matrixWorld),Ii.setFromRotationMatrix(Qt),this.quaternion.premultiply(Ii.invert()))}add(U){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return U===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",U),this):(U&&U.isObject3D?(U.removeFromParent(),U.parent=this,this.children.push(U),U.dispatchEvent(qr),Oi.child=U,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",U),this)}remove(U){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let e=this.children.indexOf(U);return e!==-1&&(U.parent=null,this.children.splice(e,1),U.dispatchEvent(hb),Wc.child=U,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){let U=this.parent;return U!==null&&U.remove(this),this}clear(){return this.remove(...this.children)}attach(U){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),U.parent!==null&&(U.parent.updateWorldMatrix(!0,!1),Qt.multiply(U.parent.matrixWorld)),U.applyMatrix4(Qt),U.removeFromParent(),U.parent=this,this.children.push(U),U.updateWorldMatrix(!1,!0),U.dispatchEvent(qr),Oi.child=U,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(U){return this.getObjectByProperty("id",U)}getObjectByName(U){return this.getObjectByProperty("name",U)}getObjectByProperty(U,e){if(this[U]===e)return this;for(let $=0,i=this.children.length;$<i;$++){let _=this.children[$].getObjectByProperty(U,e);if(_!==void 0)return _}}getObjectsByProperty(U,e,$=[]){this[U]===e&&$.push(this);let i=this.children;for(let a=0,_=i.length;a<_;a++)i[a].getObjectsByProperty(U,e,$);return $}getWorldPosition(U){return this.updateWorldMatrix(!0,!1),U.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,U,Hb),U}getWorldScale(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,lb,U),U}getWorldDirection(U){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return U.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(U){U(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverse(U)}traverseVisible(U){if(this.visible===!1)return;U(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverseVisible(U)}traverseAncestors(U){let e=this.parent;e!==null&&(U(e),e.traverseAncestors(U))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(U){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||U)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,U=!0);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].updateMatrixWorld(U)}updateWorldMatrix(U,e){let $=this.parent;if(U===!0&&$!==null&&$.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let a=0,_=i.length;a<_;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(U){let e=U===void 0||typeof U=="string",$={};e&&(U={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(U),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(U)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(s,c){return s[c.uuid]===void 0&&(s[c.uuid]=c.toJSON(U)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(U).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(U).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(U.geometries,this.geometry);let s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){let c=s.shapes;if(Array.isArray(c))for(let o=0,n=c.length;o<n;o++){let r=c[o];a(U.shapes,r)}else a(U.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(U.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let s=[];for(let c=0,o=this.material.length;c<o;c++)s.push(a(U.materials,this.material[c]));i.material=s}else i.material=a(U.materials,this.material);if(this.children.length>0){i.children=[];for(let s=0;s<this.children.length;s++)i.children.push(this.children[s].toJSON(U).object)}if(this.animations.length>0){i.animations=[];for(let s=0;s<this.animations.length;s++){let c=this.animations[s];i.animations.push(a(U.animations,c))}}if(e){let s=_(U.geometries),c=_(U.materials),o=_(U.textures),n=_(U.images),r=_(U.shapes),d=_(U.skeletons),H=_(U.animations),h=_(U.nodes);s.length>0&&($.geometries=s),c.length>0&&($.materials=c),o.length>0&&($.textures=o),n.length>0&&($.images=n),r.length>0&&($.shapes=r),d.length>0&&($.skeletons=d),H.length>0&&($.animations=H),h.length>0&&($.nodes=h)}return $.object=i,$;function _(s){let c=[];for(let o in s){let n=s[o];delete n.metadata,c.push(n)}return c}}clone(U){return new this.constructor().copy(this,U)}copy(U,e=!0){if(this.name=U.name,this.up.copy(U.up),this.position.copy(U.position),this.rotation.order=U.rotation.order,this.quaternion.copy(U.quaternion),this.scale.copy(U.scale),this.matrix.copy(U.matrix),this.matrixWorld.copy(U.matrixWorld),this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrixWorldAutoUpdate=U.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=U.matrixWorldNeedsUpdate,this.layers.mask=U.layers.mask,this.visible=U.visible,this.castShadow=U.castShadow,this.receiveShadow=U.receiveShadow,this.frustumCulled=U.frustumCulled,this.renderOrder=U.renderOrder,this.animations=U.animations.slice(),this.userData=JSON.parse(JSON.stringify(U.userData)),e===!0)for(let $=0;$<U.children.length;$++){let i=U.children[$];this.add(i.clone())}return this}};sU.DEFAULT_UP=new F(0,1,0);sU.DEFAULT_MATRIX_AUTO_UPDATE=!0;sU.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _t=new F,Et=new F,wc=new F,Mt=new F,Ki=new F,xi=new F,jr=new F,Vc=new F,qc=new F,jc=new F,Zc=new tU,Nc=new tU,Yc=new tU,qt=class t{constructor(U=new F,e=new F,$=new F){this.a=U,this.b=e,this.c=$}static getNormal(U,e,$,i){i.subVectors($,e),_t.subVectors(U,e),i.cross(_t);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(U,e,$,i,a){_t.subVectors(i,e),Et.subVectors($,e),wc.subVectors(U,e);let _=_t.dot(_t),s=_t.dot(Et),c=_t.dot(wc),o=Et.dot(Et),n=Et.dot(wc),r=_*o-s*s;if(r===0)return a.set(0,0,0),null;let d=1/r,H=(o*c-s*n)*d,h=(_*n-s*c)*d;return a.set(1-H-h,h,H)}static containsPoint(U,e,$,i){return this.getBarycoord(U,e,$,i,Mt)===null?!1:Mt.x>=0&&Mt.y>=0&&Mt.x+Mt.y<=1}static getInterpolation(U,e,$,i,a,_,s,c){return this.getBarycoord(U,e,$,i,Mt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Mt.x),c.addScaledVector(_,Mt.y),c.addScaledVector(s,Mt.z),c)}static getInterpolatedAttribute(U,e,$,i,a,_){return Zc.setScalar(0),Nc.setScalar(0),Yc.setScalar(0),Zc.fromBufferAttribute(U,e),Nc.fromBufferAttribute(U,$),Yc.fromBufferAttribute(U,i),_.setScalar(0),_.addScaledVector(Zc,a.x),_.addScaledVector(Nc,a.y),_.addScaledVector(Yc,a.z),_}static isFrontFacing(U,e,$,i){return _t.subVectors($,e),Et.subVectors(U,e),_t.cross(Et).dot(i)<0}set(U,e,$){return this.a.copy(U),this.b.copy(e),this.c.copy($),this}setFromPointsAndIndices(U,e,$,i){return this.a.copy(U[e]),this.b.copy(U[$]),this.c.copy(U[i]),this}setFromAttributeAndIndices(U,e,$,i){return this.a.fromBufferAttribute(U,e),this.b.fromBufferAttribute(U,$),this.c.fromBufferAttribute(U,i),this}clone(){return new this.constructor().copy(this)}copy(U){return this.a.copy(U.a),this.b.copy(U.b),this.c.copy(U.c),this}getArea(){return _t.subVectors(this.c,this.b),Et.subVectors(this.a,this.b),_t.cross(Et).length()*.5}getMidpoint(U){return U.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(U){return t.getNormal(this.a,this.b,this.c,U)}getPlane(U){return U.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(U,e){return t.getBarycoord(U,this.a,this.b,this.c,e)}getInterpolation(U,e,$,i,a){return t.getInterpolation(U,this.a,this.b,this.c,e,$,i,a)}containsPoint(U){return t.containsPoint(U,this.a,this.b,this.c)}isFrontFacing(U){return t.isFrontFacing(this.a,this.b,this.c,U)}intersectsBox(U){return U.intersectsTriangle(this)}closestPointToPoint(U,e){let $=this.a,i=this.b,a=this.c,_,s;Ki.subVectors(i,$),xi.subVectors(a,$),Vc.subVectors(U,$);let c=Ki.dot(Vc),o=xi.dot(Vc);if(c<=0&&o<=0)return e.copy($);qc.subVectors(U,i);let n=Ki.dot(qc),r=xi.dot(qc);if(n>=0&&r<=n)return e.copy(i);let d=c*r-n*o;if(d<=0&&c>=0&&n<=0)return _=c/(c-n),e.copy($).addScaledVector(Ki,_);jc.subVectors(U,a);let H=Ki.dot(jc),h=xi.dot(jc);if(h>=0&&H<=h)return e.copy(a);let D=H*o-c*h;if(D<=0&&o>=0&&h<=0)return s=o/(o-h),e.copy($).addScaledVector(xi,s);let A=n*h-H*r;if(A<=0&&r-n>=0&&H-h>=0)return jr.subVectors(a,i),s=(r-n)/(r-n+(H-h)),e.copy(i).addScaledVector(jr,s);let l=1/(A+D+d);return _=D*l,s=d*l,e.copy($).addScaledVector(Ki,_).addScaledVector(xi,s)}equals(U){return U.a.equals(this.a)&&U.b.equals(this.b)&&U.c.equals(this.c)}},c4={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},b$={h:0,s:0,l:0},Q_={h:0,s:0,l:0};function vc(t,U,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(U-t)*6*e:e<1/2?U:e<2/3?t+(U-t)*6*(2/3-e):t}var C0=class{constructor(U,e,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(U,e,$)}set(U,e,$){if(e===void 0&&$===void 0){let i=U;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(U,e,$);return this}setScalar(U){return this.r=U,this.g=U,this.b=U,this}setHex(U,e=RU){return U=Math.floor(U),this.r=(U>>16&255)/255,this.g=(U>>8&255)/255,this.b=(U&255)/255,iU.toWorkingColorSpace(this,e),this}setRGB(U,e,$,i=iU.workingColorSpace){return this.r=U,this.g=e,this.b=$,iU.toWorkingColorSpace(this,i),this}setHSL(U,e,$,i=iU.workingColorSpace){if(U=jn(U,1),e=ZU(e,0,1),$=ZU($,0,1),e===0)this.r=this.g=this.b=$;else{let a=$<=.5?$*(1+e):$+e-$*e,_=2*$-a;this.r=vc(_,a,U+1/3),this.g=vc(_,a,U),this.b=vc(_,a,U-1/3)}return iU.toWorkingColorSpace(this,i),this}setStyle(U,e=RU){function $(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+U+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(U)){let a,_=i[1],s=i[2];switch(_){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return $(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+U)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(U)){let a=i[1],_=a.length;if(_===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(_===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+U)}else if(U&&U.length>0)return this.setColorName(U,e);return this}setColorName(U,e=RU){let $=c4[U.toLowerCase()];return $!==void 0?this.setHex($,e):console.warn("THREE.Color: Unknown color "+U),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(U){return this.r=U.r,this.g=U.g,this.b=U.b,this}copySRGBToLinear(U){return this.r=Nt(U.r),this.g=Nt(U.g),this.b=Nt(U.b),this}copyLinearToSRGB(U){return this.r=Ri(U.r),this.g=Ri(U.g),this.b=Ri(U.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(U=RU){return iU.fromWorkingColorSpace(te.copy(this),U),Math.round(ZU(te.r*255,0,255))*65536+Math.round(ZU(te.g*255,0,255))*256+Math.round(ZU(te.b*255,0,255))}getHexString(U=RU){return("000000"+this.getHex(U).toString(16)).slice(-6)}getHSL(U,e=iU.workingColorSpace){iU.fromWorkingColorSpace(te.copy(this),e);let $=te.r,i=te.g,a=te.b,_=Math.max($,i,a),s=Math.min($,i,a),c,o,n=(s+_)/2;if(s===_)c=0,o=0;else{let r=_-s;switch(o=n<=.5?r/(_+s):r/(2-_-s),_){case $:c=(i-a)/r+(i<a?6:0);break;case i:c=(a-$)/r+2;break;case a:c=($-i)/r+4;break}c/=6}return U.h=c,U.s=o,U.l=n,U}getRGB(U,e=iU.workingColorSpace){return iU.fromWorkingColorSpace(te.copy(this),e),U.r=te.r,U.g=te.g,U.b=te.b,U}getStyle(U=RU){iU.fromWorkingColorSpace(te.copy(this),U);let e=te.r,$=te.g,i=te.b;return U!==RU?`color(${U} ${e.toFixed(3)} ${$.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round($*255)},${Math.round(i*255)})`}offsetHSL(U,e,$){return this.getHSL(b$),this.setHSL(b$.h+U,b$.s+e,b$.l+$)}add(U){return this.r+=U.r,this.g+=U.g,this.b+=U.b,this}addColors(U,e){return this.r=U.r+e.r,this.g=U.g+e.g,this.b=U.b+e.b,this}addScalar(U){return this.r+=U,this.g+=U,this.b+=U,this}sub(U){return this.r=Math.max(0,this.r-U.r),this.g=Math.max(0,this.g-U.g),this.b=Math.max(0,this.b-U.b),this}multiply(U){return this.r*=U.r,this.g*=U.g,this.b*=U.b,this}multiplyScalar(U){return this.r*=U,this.g*=U,this.b*=U,this}lerp(U,e){return this.r+=(U.r-this.r)*e,this.g+=(U.g-this.g)*e,this.b+=(U.b-this.b)*e,this}lerpColors(U,e,$){return this.r=U.r+(e.r-U.r)*$,this.g=U.g+(e.g-U.g)*$,this.b=U.b+(e.b-U.b)*$,this}lerpHSL(U,e){this.getHSL(b$),U.getHSL(Q_);let $=Qa(b$.h,Q_.h,e),i=Qa(b$.s,Q_.s,e),a=Qa(b$.l,Q_.l,e);return this.setHSL($,i,a),this}setFromVector3(U){return this.r=U.x,this.g=U.y,this.b=U.z,this}applyMatrix3(U){let e=this.r,$=this.g,i=this.b,a=U.elements;return this.r=a[0]*e+a[3]*$+a[6]*i,this.g=a[1]*e+a[4]*$+a[7]*i,this.b=a[2]*e+a[5]*$+a[8]*i,this}equals(U){return U.r===this.r&&U.g===this.g&&U.b===this.b}fromArray(U,e=0){return this.r=U[e],this.g=U[e+1],this.b=U[e+2],this}toArray(U=[],e=0){return U[e]=this.r,U[e+1]=this.g,U[e+2]=this.b,U}fromBufferAttribute(U,e){return this.r=U.getX(e),this.g=U.getY(e),this.b=U.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},te=new C0;C0.NAMES=c4;var Ab=0,he=class extends I${static get type(){return"Material"}get type(){return this.constructor.type}set type(U){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=ot(),this.name="",this.blending=Fi,this.side=Ot,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=bo,this.blendEquation=Z$,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new C0(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(U){this._alphaTest>0!=U>0&&this.version++,this._alphaTest=U}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(U){if(U!==void 0)for(let e in U){let $=U[e];if($===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set($):i&&i.isVector3&&$&&$.isVector3?i.copy($):this[e]=$}}toJSON(U){let e=U===void 0||typeof U=="string";e&&(U={textures:{},images:{}});let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};$.uuid=this.uuid,$.type=this.type,this.name!==""&&($.name=this.name),this.color&&this.color.isColor&&($.color=this.color.getHex()),this.roughness!==void 0&&($.roughness=this.roughness),this.metalness!==void 0&&($.metalness=this.metalness),this.sheen!==void 0&&($.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&($.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&($.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&($.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&($.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&($.specular=this.specular.getHex()),this.specularIntensity!==void 0&&($.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&($.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&($.shininess=this.shininess),this.clearcoat!==void 0&&($.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&($.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&($.clearcoatMap=this.clearcoatMap.toJSON(U).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&($.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(U).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&($.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(U).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&($.dispersion=this.dispersion),this.iridescence!==void 0&&($.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&($.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&($.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&($.iridescenceMap=this.iridescenceMap.toJSON(U).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&($.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(U).uuid),this.anisotropy!==void 0&&($.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&($.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&($.anisotropyMap=this.anisotropyMap.toJSON(U).uuid),this.map&&this.map.isTexture&&($.map=this.map.toJSON(U).uuid),this.matcap&&this.matcap.isTexture&&($.matcap=this.matcap.toJSON(U).uuid),this.alphaMap&&this.alphaMap.isTexture&&($.alphaMap=this.alphaMap.toJSON(U).uuid),this.lightMap&&this.lightMap.isTexture&&($.lightMap=this.lightMap.toJSON(U).uuid,$.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&($.aoMap=this.aoMap.toJSON(U).uuid,$.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&($.bumpMap=this.bumpMap.toJSON(U).uuid,$.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&($.normalMap=this.normalMap.toJSON(U).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&($.displacementMap=this.displacementMap.toJSON(U).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&($.roughnessMap=this.roughnessMap.toJSON(U).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&($.metalnessMap=this.metalnessMap.toJSON(U).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&($.emissiveMap=this.emissiveMap.toJSON(U).uuid),this.specularMap&&this.specularMap.isTexture&&($.specularMap=this.specularMap.toJSON(U).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&($.specularIntensityMap=this.specularIntensityMap.toJSON(U).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&($.specularColorMap=this.specularColorMap.toJSON(U).uuid),this.envMap&&this.envMap.isTexture&&($.envMap=this.envMap.toJSON(U).uuid,this.combine!==void 0&&($.combine=this.combine)),this.envMapRotation!==void 0&&($.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&($.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&($.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&($.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&($.gradientMap=this.gradientMap.toJSON(U).uuid),this.transmission!==void 0&&($.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&($.transmissionMap=this.transmissionMap.toJSON(U).uuid),this.thickness!==void 0&&($.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&($.thicknessMap=this.thicknessMap.toJSON(U).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&($.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&($.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&($.size=this.size),this.shadowSide!==null&&($.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&($.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&($.blending=this.blending),this.side!==Ot&&($.side=this.side),this.vertexColors===!0&&($.vertexColors=!0),this.opacity<1&&($.opacity=this.opacity),this.transparent===!0&&($.transparent=!0),this.blendSrc!==Ao&&($.blendSrc=this.blendSrc),this.blendDst!==bo&&($.blendDst=this.blendDst),this.blendEquation!==Z$&&($.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&($.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&($.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&($.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&($.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&($.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&($.depthFunc=this.depthFunc),this.depthTest===!1&&($.depthTest=this.depthTest),this.depthWrite===!1&&($.depthWrite=this.depthWrite),this.colorWrite===!1&&($.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&($.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fr&&($.stencilFunc=this.stencilFunc),this.stencilRef!==0&&($.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&($.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&($.stencilFail=this.stencilFail),this.stencilZFail!==bi&&($.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&($.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&($.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&($.rotation=this.rotation),this.polygonOffset===!0&&($.polygonOffset=!0),this.polygonOffsetFactor!==0&&($.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&($.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&($.linewidth=this.linewidth),this.dashSize!==void 0&&($.dashSize=this.dashSize),this.gapSize!==void 0&&($.gapSize=this.gapSize),this.scale!==void 0&&($.scale=this.scale),this.dithering===!0&&($.dithering=!0),this.alphaTest>0&&($.alphaTest=this.alphaTest),this.alphaHash===!0&&($.alphaHash=!0),this.alphaToCoverage===!0&&($.alphaToCoverage=!0),this.premultipliedAlpha===!0&&($.premultipliedAlpha=!0),this.forceSinglePass===!0&&($.forceSinglePass=!0),this.wireframe===!0&&($.wireframe=!0),this.wireframeLinewidth>1&&($.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&($.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&($.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&($.flatShading=!0),this.visible===!1&&($.visible=!1),this.toneMapped===!1&&($.toneMapped=!1),this.fog===!1&&($.fog=!1),Object.keys(this.userData).length>0&&($.userData=this.userData);function i(a){let _=[];for(let s in a){let c=a[s];delete c.metadata,_.push(c)}return _}if(e){let a=i(U.textures),_=i(U.images);a.length>0&&($.textures=a),_.length>0&&($.images=_)}return $}clone(){return new this.constructor().copy(this)}copy(U){this.name=U.name,this.blending=U.blending,this.side=U.side,this.vertexColors=U.vertexColors,this.opacity=U.opacity,this.transparent=U.transparent,this.blendSrc=U.blendSrc,this.blendDst=U.blendDst,this.blendEquation=U.blendEquation,this.blendSrcAlpha=U.blendSrcAlpha,this.blendDstAlpha=U.blendDstAlpha,this.blendEquationAlpha=U.blendEquationAlpha,this.blendColor.copy(U.blendColor),this.blendAlpha=U.blendAlpha,this.depthFunc=U.depthFunc,this.depthTest=U.depthTest,this.depthWrite=U.depthWrite,this.stencilWriteMask=U.stencilWriteMask,this.stencilFunc=U.stencilFunc,this.stencilRef=U.stencilRef,this.stencilFuncMask=U.stencilFuncMask,this.stencilFail=U.stencilFail,this.stencilZFail=U.stencilZFail,this.stencilZPass=U.stencilZPass,this.stencilWrite=U.stencilWrite;let e=U.clippingPlanes,$=null;if(e!==null){let i=e.length;$=new Array(i);for(let a=0;a!==i;++a)$[a]=e[a].clone()}return this.clippingPlanes=$,this.clipIntersection=U.clipIntersection,this.clipShadows=U.clipShadows,this.shadowSide=U.shadowSide,this.colorWrite=U.colorWrite,this.precision=U.precision,this.polygonOffset=U.polygonOffset,this.polygonOffsetFactor=U.polygonOffsetFactor,this.polygonOffsetUnits=U.polygonOffsetUnits,this.dithering=U.dithering,this.alphaTest=U.alphaTest,this.alphaHash=U.alphaHash,this.alphaToCoverage=U.alphaToCoverage,this.premultipliedAlpha=U.premultipliedAlpha,this.forceSinglePass=U.forceSinglePass,this.visible=U.visible,this.toneMapped=U.toneMapped,this.userData=JSON.parse(JSON.stringify(U.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(U){U===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Kt=class extends he{static get type(){return"MeshBasicMaterial"}constructor(U){super(),this.isMeshBasicMaterial=!0,this.color=new C0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.fog=U.fog,this}};var gU=new F,E_=new K0,XU=class{constructor(U,e,$=!1){if(Array.isArray(U))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=U,this.itemSize=e,this.count=U!==void 0?U.length/e:0,this.normalized=$,this.usage=zo,this.updateRanges=[],this.gpuType=ct,this.version=0}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.name=U.name,this.array=new U.array.constructor(U.array),this.itemSize=U.itemSize,this.count=U.count,this.normalized=U.normalized,this.usage=U.usage,this.gpuType=U.gpuType,this}copyAt(U,e,$){U*=this.itemSize,$*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[U+i]=e.array[$+i];return this}copyArray(U){return this.array.set(U),this}applyMatrix3(U){if(this.itemSize===2)for(let e=0,$=this.count;e<$;e++)E_.fromBufferAttribute(this,e),E_.applyMatrix3(U),this.setXY(e,E_.x,E_.y);else if(this.itemSize===3)for(let e=0,$=this.count;e<$;e++)gU.fromBufferAttribute(this,e),gU.applyMatrix3(U),this.setXYZ(e,gU.x,gU.y,gU.z);return this}applyMatrix4(U){for(let e=0,$=this.count;e<$;e++)gU.fromBufferAttribute(this,e),gU.applyMatrix4(U),this.setXYZ(e,gU.x,gU.y,gU.z);return this}applyNormalMatrix(U){for(let e=0,$=this.count;e<$;e++)gU.fromBufferAttribute(this,e),gU.applyNormalMatrix(U),this.setXYZ(e,gU.x,gU.y,gU.z);return this}transformDirection(U){for(let e=0,$=this.count;e<$;e++)gU.fromBufferAttribute(this,e),gU.transformDirection(U),this.setXYZ(e,gU.x,gU.y,gU.z);return this}set(U,e=0){return this.array.set(U,e),this}getComponent(U,e){let $=this.array[U*this.itemSize+e];return this.normalized&&($=st($,this.array)),$}setComponent(U,e,$){return this.normalized&&($=rU($,this.array)),this.array[U*this.itemSize+e]=$,this}getX(U){let e=this.array[U*this.itemSize];return this.normalized&&(e=st(e,this.array)),e}setX(U,e){return this.normalized&&(e=rU(e,this.array)),this.array[U*this.itemSize]=e,this}getY(U){let e=this.array[U*this.itemSize+1];return this.normalized&&(e=st(e,this.array)),e}setY(U,e){return this.normalized&&(e=rU(e,this.array)),this.array[U*this.itemSize+1]=e,this}getZ(U){let e=this.array[U*this.itemSize+2];return this.normalized&&(e=st(e,this.array)),e}setZ(U,e){return this.normalized&&(e=rU(e,this.array)),this.array[U*this.itemSize+2]=e,this}getW(U){let e=this.array[U*this.itemSize+3];return this.normalized&&(e=st(e,this.array)),e}setW(U,e){return this.normalized&&(e=rU(e,this.array)),this.array[U*this.itemSize+3]=e,this}setXY(U,e,$){return U*=this.itemSize,this.normalized&&(e=rU(e,this.array),$=rU($,this.array)),this.array[U+0]=e,this.array[U+1]=$,this}setXYZ(U,e,$,i){return U*=this.itemSize,this.normalized&&(e=rU(e,this.array),$=rU($,this.array),i=rU(i,this.array)),this.array[U+0]=e,this.array[U+1]=$,this.array[U+2]=i,this}setXYZW(U,e,$,i,a){return U*=this.itemSize,this.normalized&&(e=rU(e,this.array),$=rU($,this.array),i=rU(i,this.array),a=rU(a,this.array)),this.array[U+0]=e,this.array[U+1]=$,this.array[U+2]=i,this.array[U+3]=a,this}onUpload(U){return this.onUploadCallback=U,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let U={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(U.name=this.name),this.usage!==zo&&(U.usage=this.usage),U}};var Ds=class extends XU{constructor(U,e,$){super(new Uint8Array(U),e,$)}};var Ps=class extends XU{constructor(U,e,$){super(new Uint16Array(U),e,$)}};var Ts=class extends XU{constructor(U,e,$){super(new Uint32Array(U),e,$)}};var R0=class extends XU{constructor(U,e,$){super(new Float32Array(U),e,$)}},bb=0,Ve=new Z0,yc=new sU,Si=new F,Ce=new je,La=new je,jU=new F,eU=class t extends I${constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bb++}),this.uuid=ot(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(U){return Array.isArray(U)?this.index=new(s4(U)?Ts:Ps)(U,1):this.index=U,this}setIndirect(U){return this.indirect=U,this}getIndirect(){return this.indirect}getAttribute(U){return this.attributes[U]}setAttribute(U,e){return this.attributes[U]=e,this}deleteAttribute(U){return delete this.attributes[U],this}hasAttribute(U){return this.attributes[U]!==void 0}addGroup(U,e,$=0){this.groups.push({start:U,count:e,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(U,e){this.drawRange.start=U,this.drawRange.count=e}applyMatrix4(U){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(U),e.needsUpdate=!0);let $=this.attributes.normal;if($!==void 0){let a=new v0().getNormalMatrix(U);$.applyNormalMatrix(a),$.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(U),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(U){return Ve.makeRotationFromQuaternion(U),this.applyMatrix4(Ve),this}rotateX(U){return Ve.makeRotationX(U),this.applyMatrix4(Ve),this}rotateY(U){return Ve.makeRotationY(U),this.applyMatrix4(Ve),this}rotateZ(U){return Ve.makeRotationZ(U),this.applyMatrix4(Ve),this}translate(U,e,$){return Ve.makeTranslation(U,e,$),this.applyMatrix4(Ve),this}scale(U,e,$){return Ve.makeScale(U,e,$),this.applyMatrix4(Ve),this}lookAt(U){return yc.lookAt(U),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Si).negate(),this.translate(Si.x,Si.y,Si.z),this}setFromPoints(U){let e=this.getAttribute("position");if(e===void 0){let $=[];for(let i=0,a=U.length;i<a;i++){let _=U[i];$.push(_.x,_.y,_.z||0)}this.setAttribute("position",new R0($,3))}else{for(let $=0,i=e.count;$<i;$++){let a=U[$];e.setXYZ($,a.x,a.y,a.z||0)}U.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new je);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(U!==void 0){if(this.boundingBox.setFromBufferAttribute(U),e)for(let $=0,i=e.length;$<i;$++){let a=e[$];Ce.setFromBufferAttribute(a),this.morphTargetsRelative?(jU.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(jU),jU.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(jU)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ke);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(U){let $=this.boundingSphere.center;if(Ce.setFromBufferAttribute(U),e)for(let a=0,_=e.length;a<_;a++){let s=e[a];La.setFromBufferAttribute(s),this.morphTargetsRelative?(jU.addVectors(Ce.min,La.min),Ce.expandByPoint(jU),jU.addVectors(Ce.max,La.max),Ce.expandByPoint(jU)):(Ce.expandByPoint(La.min),Ce.expandByPoint(La.max))}Ce.getCenter($);let i=0;for(let a=0,_=U.count;a<_;a++)jU.fromBufferAttribute(U,a),i=Math.max(i,$.distanceToSquared(jU));if(e)for(let a=0,_=e.length;a<_;a++){let s=e[a],c=this.morphTargetsRelative;for(let o=0,n=s.count;o<n;o++)jU.fromBufferAttribute(s,o),c&&(Si.fromBufferAttribute(U,o),jU.add(Si)),i=Math.max(i,$.distanceToSquared(jU))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let U=this.index,e=this.attributes;if(U===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let $=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new XU(new Float32Array(4*$.count),4));let _=this.getAttribute("tangent"),s=[],c=[];for(let P=0;P<$.count;P++)s[P]=new F,c[P]=new F;let o=new F,n=new F,r=new F,d=new K0,H=new K0,h=new K0,D=new F,A=new F;function l(P,p,I){o.fromBufferAttribute($,P),n.fromBufferAttribute($,p),r.fromBufferAttribute($,I),d.fromBufferAttribute(a,P),H.fromBufferAttribute(a,p),h.fromBufferAttribute(a,I),n.sub(o),r.sub(o),H.sub(d),h.sub(d);let S=1/(H.x*h.y-h.x*H.y);isFinite(S)&&(D.copy(n).multiplyScalar(h.y).addScaledVector(r,-H.y).multiplyScalar(S),A.copy(r).multiplyScalar(H.x).addScaledVector(n,-h.x).multiplyScalar(S),s[P].add(D),s[p].add(D),s[I].add(D),c[P].add(A),c[p].add(A),c[I].add(A))}let T=this.groups;T.length===0&&(T=[{start:0,count:U.count}]);for(let P=0,p=T.length;P<p;++P){let I=T[P],S=I.start,G=I.count;for(let m=S,C=S+G;m<C;m+=3)l(U.getX(m+0),U.getX(m+1),U.getX(m+2))}let B=new F,b=new F,x=new F,O=new F;function K(P){x.fromBufferAttribute(i,P),O.copy(x);let p=s[P];B.copy(p),B.sub(x.multiplyScalar(x.dot(p))).normalize(),b.crossVectors(O,p);let S=b.dot(c[P])<0?-1:1;_.setXYZW(P,B.x,B.y,B.z,S)}for(let P=0,p=T.length;P<p;++P){let I=T[P],S=I.start,G=I.count;for(let m=S,C=S+G;m<C;m+=3)K(U.getX(m+0)),K(U.getX(m+1)),K(U.getX(m+2))}}computeVertexNormals(){let U=this.index,e=this.getAttribute("position");if(e!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new XU(new Float32Array(e.count*3),3),this.setAttribute("normal",$);else for(let d=0,H=$.count;d<H;d++)$.setXYZ(d,0,0,0);let i=new F,a=new F,_=new F,s=new F,c=new F,o=new F,n=new F,r=new F;if(U)for(let d=0,H=U.count;d<H;d+=3){let h=U.getX(d+0),D=U.getX(d+1),A=U.getX(d+2);i.fromBufferAttribute(e,h),a.fromBufferAttribute(e,D),_.fromBufferAttribute(e,A),n.subVectors(_,a),r.subVectors(i,a),n.cross(r),s.fromBufferAttribute($,h),c.fromBufferAttribute($,D),o.fromBufferAttribute($,A),s.add(n),c.add(n),o.add(n),$.setXYZ(h,s.x,s.y,s.z),$.setXYZ(D,c.x,c.y,c.z),$.setXYZ(A,o.x,o.y,o.z)}else for(let d=0,H=e.count;d<H;d+=3)i.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),_.fromBufferAttribute(e,d+2),n.subVectors(_,a),r.subVectors(i,a),n.cross(r),$.setXYZ(d+0,n.x,n.y,n.z),$.setXYZ(d+1,n.x,n.y,n.z),$.setXYZ(d+2,n.x,n.y,n.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let U=this.attributes.normal;for(let e=0,$=U.count;e<$;e++)jU.fromBufferAttribute(U,e),jU.normalize(),U.setXYZ(e,jU.x,jU.y,jU.z)}toNonIndexed(){function U(s,c){let o=s.array,n=s.itemSize,r=s.normalized,d=new o.constructor(c.length*n),H=0,h=0;for(let D=0,A=c.length;D<A;D++){s.isInterleavedBufferAttribute?H=c[D]*s.data.stride+s.offset:H=c[D]*n;for(let l=0;l<n;l++)d[h++]=o[H++]}return new XU(d,n,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new t,$=this.index.array,i=this.attributes;for(let s in i){let c=i[s],o=U(c,$);e.setAttribute(s,o)}let a=this.morphAttributes;for(let s in a){let c=[],o=a[s];for(let n=0,r=o.length;n<r;n++){let d=o[n],H=U(d,$);c.push(H)}e.morphAttributes[s]=c}e.morphTargetsRelative=this.morphTargetsRelative;let _=this.groups;for(let s=0,c=_.length;s<c;s++){let o=_[s];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let U={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),Object.keys(this.userData).length>0&&(U.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(U[o]=c[o]);return U}U.data={attributes:{}};let e=this.index;e!==null&&(U.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let $=this.attributes;for(let c in $){let o=$[c];U.data.attributes[c]=o.toJSON(U.data)}let i={},a=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],n=[];for(let r=0,d=o.length;r<d;r++){let H=o[r];n.push(H.toJSON(U.data))}n.length>0&&(i[c]=n,a=!0)}a&&(U.data.morphAttributes=i,U.data.morphTargetsRelative=this.morphTargetsRelative);let _=this.groups;_.length>0&&(U.data.groups=JSON.parse(JSON.stringify(_)));let s=this.boundingSphere;return s!==null&&(U.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),U}clone(){return new this.constructor().copy(this)}copy(U){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=U.name;let $=U.index;$!==null&&this.setIndex($.clone(e));let i=U.attributes;for(let o in i){let n=i[o];this.setAttribute(o,n.clone(e))}let a=U.morphAttributes;for(let o in a){let n=[],r=a[o];for(let d=0,H=r.length;d<H;d++)n.push(r[d].clone(e));this.morphAttributes[o]=n}this.morphTargetsRelative=U.morphTargetsRelative;let _=U.groups;for(let o=0,n=_.length;o<n;o++){let r=_[o];this.addGroup(r.start,r.count,r.materialIndex)}let s=U.boundingBox;s!==null&&(this.boundingBox=s.clone());let c=U.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=U.drawRange.start,this.drawRange.count=U.drawRange.count,this.userData=U.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zr=new Z0,W$=new v$,M_=new ke,Nr=new F,W_=new F,w_=new F,V_=new F,zc=new F,q_=new F,Yr=new F,j_=new F,j0=class extends sU{constructor(U=new eU,e=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),U.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=U.morphTargetInfluences.slice()),U.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},U.morphTargetDictionary)),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}getVertexPosition(U,e){let $=this.geometry,i=$.attributes.position,a=$.morphAttributes.position,_=$.morphTargetsRelative;e.fromBufferAttribute(i,U);let s=this.morphTargetInfluences;if(a&&s){q_.set(0,0,0);for(let c=0,o=a.length;c<o;c++){let n=s[c],r=a[c];n!==0&&(zc.fromBufferAttribute(r,U),_?q_.addScaledVector(zc,n):q_.addScaledVector(zc.sub(e),n))}e.add(q_)}return e}raycast(U,e){let $=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&($.boundingSphere===null&&$.computeBoundingSphere(),M_.copy($.boundingSphere),M_.applyMatrix4(a),W$.copy(U.ray).recast(U.near),!(M_.containsPoint(W$.origin)===!1&&(W$.intersectSphere(M_,Nr)===null||W$.origin.distanceToSquared(Nr)>(U.far-U.near)**2))&&(Zr.copy(a).invert(),W$.copy(U.ray).applyMatrix4(Zr),!($.boundingBox!==null&&W$.intersectsBox($.boundingBox)===!1)&&this._computeIntersections(U,e,W$)))}_computeIntersections(U,e,$){let i,a=this.geometry,_=this.material,s=a.index,c=a.attributes.position,o=a.attributes.uv,n=a.attributes.uv1,r=a.attributes.normal,d=a.groups,H=a.drawRange;if(s!==null)if(Array.isArray(_))for(let h=0,D=d.length;h<D;h++){let A=d[h],l=_[A.materialIndex],T=Math.max(A.start,H.start),B=Math.min(s.count,Math.min(A.start+A.count,H.start+H.count));for(let b=T,x=B;b<x;b+=3){let O=s.getX(b),K=s.getX(b+1),P=s.getX(b+2);i=Z_(this,l,U,$,o,n,r,O,K,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let h=Math.max(0,H.start),D=Math.min(s.count,H.start+H.count);for(let A=h,l=D;A<l;A+=3){let T=s.getX(A),B=s.getX(A+1),b=s.getX(A+2);i=Z_(this,_,U,$,o,n,r,T,B,b),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(_))for(let h=0,D=d.length;h<D;h++){let A=d[h],l=_[A.materialIndex],T=Math.max(A.start,H.start),B=Math.min(c.count,Math.min(A.start+A.count,H.start+H.count));for(let b=T,x=B;b<x;b+=3){let O=b,K=b+1,P=b+2;i=Z_(this,l,U,$,o,n,r,O,K,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let h=Math.max(0,H.start),D=Math.min(c.count,H.start+H.count);for(let A=h,l=D;A<l;A+=3){let T=A,B=A+1,b=A+2;i=Z_(this,_,U,$,o,n,r,T,B,b),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}}};function Db(t,U,e,$,i,a,_,s){let c;if(U.side===xe?c=$.intersectTriangle(_,a,i,!0,s):c=$.intersectTriangle(i,a,_,U.side===Ot,s),c===null)return null;j_.copy(s),j_.applyMatrix4(t.matrixWorld);let o=e.ray.origin.distanceTo(j_);return o<e.near||o>e.far?null:{distance:o,point:j_.clone(),object:t}}function Z_(t,U,e,$,i,a,_,s,c,o){t.getVertexPosition(s,W_),t.getVertexPosition(c,w_),t.getVertexPosition(o,V_);let n=Db(t,U,e,$,W_,w_,V_,Yr);if(n){let r=new F;qt.getBarycoord(Yr,W_,w_,V_,r),i&&(n.uv=qt.getInterpolatedAttribute(i,s,c,o,r,new K0)),a&&(n.uv1=qt.getInterpolatedAttribute(a,s,c,o,r,new K0)),_&&(n.normal=qt.getInterpolatedAttribute(_,s,c,o,r,new F),n.normal.dot($.direction)>0&&n.normal.multiplyScalar(-1));let d={a:s,b:c,c:o,normal:new F,materialIndex:0};qt.getNormal(W_,w_,V_,d.normal),n.face=d,n.barycoord=r}return n}var dt=class t extends eU{constructor(U=1,e=1,$=1,i=1,a=1,_=1){super(),this.type="BoxGeometry",this.parameters={width:U,height:e,depth:$,widthSegments:i,heightSegments:a,depthSegments:_};let s=this;i=Math.floor(i),a=Math.floor(a),_=Math.floor(_);let c=[],o=[],n=[],r=[],d=0,H=0;h("z","y","x",-1,-1,$,e,U,_,a,0),h("z","y","x",1,-1,$,e,-U,_,a,1),h("x","z","y",1,1,U,$,e,i,_,2),h("x","z","y",1,-1,U,$,-e,i,_,3),h("x","y","z",1,-1,U,e,$,i,a,4),h("x","y","z",-1,-1,U,e,-$,i,a,5),this.setIndex(c),this.setAttribute("position",new R0(o,3)),this.setAttribute("normal",new R0(n,3)),this.setAttribute("uv",new R0(r,2));function h(D,A,l,T,B,b,x,O,K,P,p){let I=b/K,S=x/P,G=b/2,m=x/2,C=O/2,E=K+1,k=P+1,u=0,g=0,v=new F;for(let j=0;j<k;j++){let $0=j*S-m;for(let t0=0;t0<E;t0++){let b0=t0*I-G;v[D]=b0*T,v[A]=$0*B,v[l]=C,o.push(v.x,v.y,v.z),v[D]=0,v[A]=0,v[l]=O>0?1:-1,n.push(v.x,v.y,v.z),r.push(t0/K),r.push(1-j/P),u+=1}}for(let j=0;j<P;j++)for(let $0=0;$0<K;$0++){let t0=d+$0+E*j,b0=d+$0+E*(j+1),W=d+($0+1)+E*(j+1),z=d+($0+1)+E*j;c.push(t0,b0,z),c.push(b0,W,z),g+=6}s.addGroup(H,g,p),H+=g,d+=u}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.depth,U.widthSegments,U.heightSegments,U.depthSegments)}};function ji(t){let U={};for(let e in t){U[e]={};for(let $ in t[e]){let i=t[e][$];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),U[e][$]=null):U[e][$]=i.clone():Array.isArray(i)?U[e][$]=i.slice():U[e][$]=i}}return U}function He(t){let U={};for(let e=0;e<t.length;e++){let $=ji(t[e]);for(let i in $)U[i]=$[i]}return U}function Pb(t){let U=[];for(let e=0;e<t.length;e++)U.push(t[e].clone());return U}function o4(t){let U=t.getRenderTarget();return U===null?t.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:iU.workingColorSpace}var Tb={clone:ji,merge:He},Bb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,MU=class extends he{static get type(){return"ShaderMaterial"}constructor(U){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bb,this.fragmentShader=pb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,U!==void 0&&this.setValues(U)}copy(U){return super.copy(U),this.fragmentShader=U.fragmentShader,this.vertexShader=U.vertexShader,this.uniforms=ji(U.uniforms),this.uniformsGroups=Pb(U.uniformsGroups),this.defines=Object.assign({},U.defines),this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.fog=U.fog,this.lights=U.lights,this.clipping=U.clipping,this.extensions=Object.assign({},U.extensions),this.glslVersion=U.glslVersion,this}toJSON(U){let e=super.toJSON(U);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let _=this.uniforms[i].value;_&&_.isTexture?e.uniforms[i]={type:"t",value:_.toJSON(U).uuid}:_&&_.isColor?e.uniforms[i]={type:"c",value:_.getHex()}:_&&_.isVector2?e.uniforms[i]={type:"v2",value:_.toArray()}:_&&_.isVector3?e.uniforms[i]={type:"v3",value:_.toArray()}:_&&_.isVector4?e.uniforms[i]={type:"v4",value:_.toArray()}:_&&_.isMatrix3?e.uniforms[i]={type:"m3",value:_.toArray()}:_&&_.isMatrix4?e.uniforms[i]={type:"m4",value:_.toArray()}:e.uniforms[i]={value:_}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let $={};for(let i in this.extensions)this.extensions[i]===!0&&($[i]=!0);return Object.keys($).length>0&&(e.extensions=$),e}},Bs=class extends sU{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Z0,this.projectionMatrix=new Z0,this.projectionMatrixInverse=new Z0,this.coordinateSystem=Zt}copy(U,e){return super.copy(U,e),this.matrixWorldInverse.copy(U.matrixWorldInverse),this.projectionMatrix.copy(U.projectionMatrix),this.projectionMatrixInverse.copy(U.projectionMatrixInverse),this.coordinateSystem=U.coordinateSystem,this}getWorldDirection(U){return super.getWorldDirection(U).negate()}updateMatrixWorld(U){super.updateMatrixWorld(U),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(U,e){super.updateWorldMatrix(U,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},D$=new F,vr=new K0,yr=new K0,EU=class extends Bs{constructor(U=50,e=1,$=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=U,this.zoom=1,this.near=$,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.fov=U.fov,this.zoom=U.zoom,this.near=U.near,this.far=U.far,this.focus=U.focus,this.aspect=U.aspect,this.view=U.view===null?null:Object.assign({},U.view),this.filmGauge=U.filmGauge,this.filmOffset=U.filmOffset,this}setFocalLength(U){let e=.5*this.getFilmHeight()/U;this.fov=qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let U=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/U}getEffectiveFOV(){return qi*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(U,e,$){D$.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(D$.x,D$.y).multiplyScalar(-U/D$.z),D$.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),$.set(D$.x,D$.y).multiplyScalar(-U/D$.z)}getViewSize(U,e){return this.getViewBounds(U,vr,yr),e.subVectors(yr,vr)}setViewOffset(U,e,$,i,a,_){this.aspect=U/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=_,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=this.near,e=U*Math.tan(Ja*.5*this.fov)/this.zoom,$=2*e,i=this.aspect*$,a=-.5*i,_=this.view;if(this.view!==null&&this.view.enabled){let c=_.fullWidth,o=_.fullHeight;a+=_.offsetX*i/c,e-=_.offsetY*$/o,i*=_.width/c,$*=_.height/o}let s=this.filmOffset;s!==0&&(a+=U*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-$,U,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xi=-90,Gi=1,tn=class extends sU{constructor(U,e,$){super(),this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new EU(Xi,Gi,U,e);i.layers=this.layers,this.add(i);let a=new EU(Xi,Gi,U,e);a.layers=this.layers,this.add(a);let _=new EU(Xi,Gi,U,e);_.layers=this.layers,this.add(_);let s=new EU(Xi,Gi,U,e);s.layers=this.layers,this.add(s);let c=new EU(Xi,Gi,U,e);c.layers=this.layers,this.add(c);let o=new EU(Xi,Gi,U,e);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let U=this.coordinateSystem,e=this.children.concat(),[$,i,a,_,s,c]=e;for(let o of e)this.remove(o);if(U===Zt)$.up.set(0,1,0),$.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),_.up.set(0,0,1),_.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(U===hs)$.up.set(0,-1,0),$.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),_.up.set(0,0,-1),_.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+U);for(let o of e)this.add(o),o.updateMatrixWorld()}update(U,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:i}=this;this.coordinateSystem!==U.coordinateSystem&&(this.coordinateSystem=U.coordinateSystem,this.updateCoordinateSystem());let[a,_,s,c,o,n]=this.children,r=U.getRenderTarget(),d=U.getActiveCubeFace(),H=U.getActiveMipmapLevel(),h=U.xr.enabled;U.xr.enabled=!1;let D=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,U.setRenderTarget($,0,i),U.render(e,a),U.setRenderTarget($,1,i),U.render(e,_),U.setRenderTarget($,2,i),U.render(e,s),U.setRenderTarget($,3,i),U.render(e,c),U.setRenderTarget($,4,i),U.render(e,o),$.texture.generateMipmaps=D,U.setRenderTarget($,5,i),U.render(e,n),U.setRenderTarget(r,d,H),U.xr.enabled=h,$.texture.needsPMREMUpdate=!0}},ps=class extends zU{constructor(U,e,$,i,a,_,s,c,o,n){U=U!==void 0?U:[],e=e!==void 0?e:Qi,super(U,e,$,i,a,_,s,c,o,n),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(U){this.image=U}},$n=class extends nt{constructor(U=1,e={}){super(U,U,e),this.isWebGLCubeRenderTarget=!0;let $={width:U,height:U,depth:1},i=[$,$,$,$,$,$];this.texture=new ps(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xU}fromEquirectangularTexture(U,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new dt(5,5,5),a=new MU({name:"CubemapFromEquirect",uniforms:ji($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:xe,blending:B$});a.uniforms.tEquirect.value=e;let _=new j0(i,a),s=e.minFilter;return e.minFilter===NU&&(e.minFilter=xU),new tn(1,10,this).update(U,_),e.minFilter=s,_.geometry.dispose(),_.material.dispose(),this}clear(U,e,$,i){let a=U.getRenderTarget();for(let _=0;_<6;_++)U.setRenderTarget(this,_),U.clear(e,$,i);U.setRenderTarget(a)}},Uo=new F,Ib=new F,Ob=new v0,Vt=class{constructor(U=new F(1,0,0),e=0){this.isPlane=!0,this.normal=U,this.constant=e}set(U,e){return this.normal.copy(U),this.constant=e,this}setComponents(U,e,$,i){return this.normal.set(U,e,$),this.constant=i,this}setFromNormalAndCoplanarPoint(U,e){return this.normal.copy(U),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(U,e,$){let i=Uo.subVectors($,e).cross(Ib.subVectors(U,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,U),this}copy(U){return this.normal.copy(U.normal),this.constant=U.constant,this}normalize(){let U=1/this.normal.length();return this.normal.multiplyScalar(U),this.constant*=U,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(U){return this.normal.dot(U)+this.constant}distanceToSphere(U){return this.distanceToPoint(U.center)-U.radius}projectPoint(U,e){return e.copy(U).addScaledVector(this.normal,-this.distanceToPoint(U))}intersectLine(U,e){let $=U.delta(Uo),i=this.normal.dot($);if(i===0)return this.distanceToPoint(U.start)===0?e.copy(U.start):null;let a=-(U.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(U.start).addScaledVector($,a)}intersectsLine(U){let e=this.distanceToPoint(U.start),$=this.distanceToPoint(U.end);return e<0&&$>0||$<0&&e>0}intersectsBox(U){return U.intersectsPlane(this)}intersectsSphere(U){return U.intersectsPlane(this)}coplanarPoint(U){return U.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(U,e){let $=e||Ob.getNormalMatrix(U),i=this.coplanarPoint(Uo).applyMatrix4(U),a=this.normal.applyMatrix3($).normalize();return this.constant=-i.dot(a),this}translate(U){return this.constant-=U.dot(this.normal),this}equals(U){return U.normal.equals(this.normal)&&U.constant===this.constant}clone(){return new this.constructor().copy(this)}},w$=new ke,N_=new F,Na=class{constructor(U=new Vt,e=new Vt,$=new Vt,i=new Vt,a=new Vt,_=new Vt){this.planes=[U,e,$,i,a,_]}set(U,e,$,i,a,_){let s=this.planes;return s[0].copy(U),s[1].copy(e),s[2].copy($),s[3].copy(i),s[4].copy(a),s[5].copy(_),this}copy(U){let e=this.planes;for(let $=0;$<6;$++)e[$].copy(U.planes[$]);return this}setFromProjectionMatrix(U,e=Zt){let $=this.planes,i=U.elements,a=i[0],_=i[1],s=i[2],c=i[3],o=i[4],n=i[5],r=i[6],d=i[7],H=i[8],h=i[9],D=i[10],A=i[11],l=i[12],T=i[13],B=i[14],b=i[15];if($[0].setComponents(c-a,d-o,A-H,b-l).normalize(),$[1].setComponents(c+a,d+o,A+H,b+l).normalize(),$[2].setComponents(c+_,d+n,A+h,b+T).normalize(),$[3].setComponents(c-_,d-n,A-h,b-T).normalize(),$[4].setComponents(c-s,d-r,A-D,b-B).normalize(),e===Zt)$[5].setComponents(c+s,d+r,A+D,b+B).normalize();else if(e===hs)$[5].setComponents(s,r,D,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(U){if(U.boundingSphere!==void 0)U.boundingSphere===null&&U.computeBoundingSphere(),w$.copy(U.boundingSphere).applyMatrix4(U.matrixWorld);else{let e=U.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),w$.copy(e.boundingSphere).applyMatrix4(U.matrixWorld)}return this.intersectsSphere(w$)}intersectsSprite(U){return w$.center.set(0,0,0),w$.radius=.7071067811865476,w$.applyMatrix4(U.matrixWorld),this.intersectsSphere(w$)}intersectsSphere(U){let e=this.planes,$=U.center,i=-U.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint($)<i)return!1;return!0}intersectsBox(U){let e=this.planes;for(let $=0;$<6;$++){let i=e[$];if(N_.x=i.normal.x>0?U.max.x:U.min.x,N_.y=i.normal.y>0?U.max.y:U.min.y,N_.z=i.normal.z>0?U.max.z:U.min.z,i.distanceToPoint(N_)<0)return!1}return!0}containsPoint(U){let e=this.planes;for(let $=0;$<6;$++)if(e[$].distanceToPoint(U)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function n4(){let t=null,U=!1,e=null,$=null;function i(a,_){e(a,_),$=t.requestAnimationFrame(i)}return{start:function(){U!==!0&&e!==null&&($=t.requestAnimationFrame(i),U=!0)},stop:function(){t.cancelAnimationFrame($),U=!1},setAnimationLoop:function(a){e=a},setContext:function(a){t=a}}}function Kb(t){let U=new WeakMap;function e(s,c){let o=s.array,n=s.usage,r=o.byteLength,d=t.createBuffer();t.bindBuffer(c,d),t.bufferData(c,o,n),s.onUploadCallback();let H;if(o instanceof Float32Array)H=t.FLOAT;else if(o instanceof Uint16Array)s.isFloat16BufferAttribute?H=t.HALF_FLOAT:H=t.UNSIGNED_SHORT;else if(o instanceof Int16Array)H=t.SHORT;else if(o instanceof Uint32Array)H=t.UNSIGNED_INT;else if(o instanceof Int32Array)H=t.INT;else if(o instanceof Int8Array)H=t.BYTE;else if(o instanceof Uint8Array)H=t.UNSIGNED_BYTE;else if(o instanceof Uint8ClampedArray)H=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);return{buffer:d,type:H,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:r}}function $(s,c,o){let n=c.array,r=c.updateRanges;if(t.bindBuffer(o,s),r.length===0)t.bufferSubData(o,0,n);else{r.sort((H,h)=>H.start-h.start);let d=0;for(let H=1;H<r.length;H++){let h=r[d],D=r[H];D.start<=h.start+h.count+1?h.count=Math.max(h.count,D.start+D.count-h.start):(++d,r[d]=D)}r.length=d+1;for(let H=0,h=r.length;H<h;H++){let D=r[H];t.bufferSubData(o,D.start*n.BYTES_PER_ELEMENT,n,D.start,D.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(s){return s.isInterleavedBufferAttribute&&(s=s.data),U.get(s)}function a(s){s.isInterleavedBufferAttribute&&(s=s.data);let c=U.get(s);c&&(t.deleteBuffer(c.buffer),U.delete(s))}function _(s,c){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){let n=U.get(s);(!n||n.version<s.version)&&U.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}let o=U.get(s);if(o===void 0)U.set(s,e(s,c));else if(o.version<s.version){if(o.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(o.buffer,s,c),o.version=s.version}}return{get:i,remove:a,update:_}}var Fe=class t extends eU{constructor(U=1,e=1,$=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:U,height:e,widthSegments:$,heightSegments:i};let a=U/2,_=e/2,s=Math.floor($),c=Math.floor(i),o=s+1,n=c+1,r=U/s,d=e/c,H=[],h=[],D=[],A=[];for(let l=0;l<n;l++){let T=l*d-_;for(let B=0;B<o;B++){let b=B*r-a;h.push(b,-T,0),D.push(0,0,1),A.push(B/s),A.push(1-l/c)}}for(let l=0;l<c;l++)for(let T=0;T<s;T++){let B=T+o*l,b=T+o*(l+1),x=T+1+o*(l+1),O=T+1+o*l;H.push(B,b,O),H.push(b,x,O)}this.setIndex(H),this.setAttribute("position",new R0(h,3)),this.setAttribute("normal",new R0(D,3)),this.setAttribute("uv",new R0(A,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.widthSegments,U.heightSegments)}},xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sb=`#ifdef USE_ALPHAHASH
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
#endif`,Xb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mb=`#ifdef USE_AOMAP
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
#endif`,Cb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kb=`#ifdef USE_BATCHING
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
#endif`,Fb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ub=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jb=`#ifdef USE_IRIDESCENCE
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
#endif`,Qb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nb=`#define PI 3.141592653589793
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
} // validated`,Yb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vb=`vec3 transformedNormal = objectNormal;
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
#endif`,yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t1="gl_FragColor = linearToOutputTexel( gl_FragColor );",$1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i1=`#ifdef USE_ENVMAP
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
#endif`,a1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,s1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,o1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H1=`#ifdef USE_GRADIENTMAP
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
}`,l1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,h1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,b1=`uniform bool receiveShadow;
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
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,P1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,O1=`struct PhysicalMaterial {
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
}`,K1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,S1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,C1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E1=`#ifdef USE_MORPHTARGETS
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
#endif`,M1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,w1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Z1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$D=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_D=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,cD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nD=`float getShadowMask() {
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
}`,dD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rD=`#ifdef USE_SKINNING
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
#endif`,HD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lD=`#ifdef USE_SKINNING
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
#endif`,hD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,AD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,DD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PD=`#ifdef USE_TRANSMISSION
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
#endif`,TD=`#ifdef USE_TRANSMISSION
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
#endif`,BD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ID=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xD=`uniform sampler2D t2D;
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
}`,SD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XD=`#ifdef ENVMAP_TYPE_CUBE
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
}`,GD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fD=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,LD=`#include <common>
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
}`,mD=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,CD=`#define DISTANCE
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
}`,kD=`#define DISTANCE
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
}`,FD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gD=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RD=`uniform float scale;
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
}`,uD=`uniform vec3 diffuse;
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
}`,JD=`#include <common>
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
}`,QD=`uniform vec3 diffuse;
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
}`,ED=`#define LAMBERT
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
}`,MD=`#define LAMBERT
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
}`,WD=`#define MATCAP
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
}`,wD=`#define MATCAP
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
}`,VD=`#define NORMAL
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
}`,qD=`#define NORMAL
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
}`,jD=`#define PHONG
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
}`,ZD=`#define PHONG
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
}`,ND=`#define STANDARD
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
}`,YD=`#define STANDARD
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
}`,vD=`#define TOON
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
}`,yD=`#define TOON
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
}`,zD=`uniform float size;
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
}`,UP=`uniform vec3 diffuse;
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
}`,eP=`#include <common>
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
}`,tP=`uniform vec3 color;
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
}`,$P=`uniform float rotation;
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
}`,iP=`uniform vec3 diffuse;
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
}`,UU={alphahash_fragment:xb,alphahash_pars_fragment:Sb,alphamap_fragment:Xb,alphamap_pars_fragment:Gb,alphatest_fragment:fb,alphatest_pars_fragment:Lb,aomap_fragment:mb,aomap_pars_fragment:Cb,batching_pars_vertex:kb,batching_vertex:Fb,begin_vertex:gb,beginnormal_vertex:Rb,bsdfs:ub,iridescence_fragment:Jb,bumpmap_pars_fragment:Qb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:Mb,clipping_planes_pars_vertex:Wb,clipping_planes_vertex:wb,color_fragment:Vb,color_pars_fragment:qb,color_pars_vertex:jb,color_vertex:Zb,common:Nb,cube_uv_reflection_fragment:Yb,defaultnormal_vertex:vb,displacementmap_pars_vertex:yb,displacementmap_vertex:zb,emissivemap_fragment:U1,emissivemap_pars_fragment:e1,colorspace_fragment:t1,colorspace_pars_fragment:$1,envmap_fragment:i1,envmap_common_pars_fragment:a1,envmap_pars_fragment:_1,envmap_pars_vertex:s1,envmap_physical_pars_fragment:D1,envmap_vertex:c1,fog_vertex:o1,fog_pars_vertex:n1,fog_fragment:d1,fog_pars_fragment:r1,gradientmap_pars_fragment:H1,lightmap_pars_fragment:l1,lights_lambert_fragment:h1,lights_lambert_pars_fragment:A1,lights_pars_begin:b1,lights_toon_fragment:P1,lights_toon_pars_fragment:T1,lights_phong_fragment:B1,lights_phong_pars_fragment:p1,lights_physical_fragment:I1,lights_physical_pars_fragment:O1,lights_fragment_begin:K1,lights_fragment_maps:x1,lights_fragment_end:S1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:f1,logdepthbuf_vertex:L1,map_fragment:m1,map_pars_fragment:C1,map_particle_fragment:k1,map_particle_pars_fragment:F1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:R1,morphinstance_vertex:u1,morphcolor_vertex:J1,morphnormal_vertex:Q1,morphtarget_pars_vertex:E1,morphtarget_vertex:M1,normal_fragment_begin:W1,normal_fragment_maps:w1,normal_pars_fragment:V1,normal_pars_vertex:q1,normal_vertex:j1,normalmap_pars_fragment:Z1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:Y1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:y1,opaque_fragment:z1,packing:UD,premultiplied_alpha_fragment:eD,project_vertex:tD,dithering_fragment:$D,dithering_pars_fragment:iD,roughnessmap_fragment:aD,roughnessmap_pars_fragment:_D,shadowmap_pars_fragment:sD,shadowmap_pars_vertex:cD,shadowmap_vertex:oD,shadowmask_pars_fragment:nD,skinbase_vertex:dD,skinning_pars_vertex:rD,skinning_vertex:HD,skinnormal_vertex:lD,specularmap_fragment:hD,specularmap_pars_fragment:AD,tonemapping_fragment:bD,tonemapping_pars_fragment:DD,transmission_fragment:PD,transmission_pars_fragment:TD,uv_pars_fragment:BD,uv_pars_vertex:pD,uv_vertex:ID,worldpos_vertex:OD,background_vert:KD,background_frag:xD,backgroundCube_vert:SD,backgroundCube_frag:XD,cube_vert:GD,cube_frag:fD,depth_vert:LD,depth_frag:mD,distanceRGBA_vert:CD,distanceRGBA_frag:kD,equirect_vert:FD,equirect_frag:gD,linedashed_vert:RD,linedashed_frag:uD,meshbasic_vert:JD,meshbasic_frag:QD,meshlambert_vert:ED,meshlambert_frag:MD,meshmatcap_vert:WD,meshmatcap_frag:wD,meshnormal_vert:VD,meshnormal_frag:qD,meshphong_vert:jD,meshphong_frag:ZD,meshphysical_vert:ND,meshphysical_frag:YD,meshtoon_vert:vD,meshtoon_frag:yD,points_vert:zD,points_frag:UP,shadow_vert:eP,shadow_frag:tP,sprite_vert:$P,sprite_frag:iP},O0={common:{diffuse:{value:new C0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new v0},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new v0}},envmap:{envMap:{value:null},envMapRotation:{value:new v0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new v0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new v0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new v0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new v0},normalScale:{value:new K0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new v0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new v0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new v0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new v0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new C0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new C0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0},uvTransform:{value:new v0}},sprite:{diffuse:{value:new C0(16777215)},opacity:{value:1},center:{value:new K0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new v0},alphaMap:{value:null},alphaMapTransform:{value:new v0},alphaTest:{value:0}}},It={basic:{uniforms:He([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:UU.meshbasic_vert,fragmentShader:UU.meshbasic_frag},lambert:{uniforms:He([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new C0(0)}}]),vertexShader:UU.meshlambert_vert,fragmentShader:UU.meshlambert_frag},phong:{uniforms:He([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new C0(0)},specular:{value:new C0(1118481)},shininess:{value:30}}]),vertexShader:UU.meshphong_vert,fragmentShader:UU.meshphong_frag},standard:{uniforms:He([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new C0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:UU.meshphysical_vert,fragmentShader:UU.meshphysical_frag},toon:{uniforms:He([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new C0(0)}}]),vertexShader:UU.meshtoon_vert,fragmentShader:UU.meshtoon_frag},matcap:{uniforms:He([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:UU.meshmatcap_vert,fragmentShader:UU.meshmatcap_frag},points:{uniforms:He([O0.points,O0.fog]),vertexShader:UU.points_vert,fragmentShader:UU.points_frag},dashed:{uniforms:He([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:UU.linedashed_vert,fragmentShader:UU.linedashed_frag},depth:{uniforms:He([O0.common,O0.displacementmap]),vertexShader:UU.depth_vert,fragmentShader:UU.depth_frag},normal:{uniforms:He([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:UU.meshnormal_vert,fragmentShader:UU.meshnormal_frag},sprite:{uniforms:He([O0.sprite,O0.fog]),vertexShader:UU.sprite_vert,fragmentShader:UU.sprite_frag},background:{uniforms:{uvTransform:{value:new v0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:UU.background_vert,fragmentShader:UU.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new v0}},vertexShader:UU.backgroundCube_vert,fragmentShader:UU.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:UU.cube_vert,fragmentShader:UU.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:UU.equirect_vert,fragmentShader:UU.equirect_frag},distanceRGBA:{uniforms:He([O0.common,O0.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:UU.distanceRGBA_vert,fragmentShader:UU.distanceRGBA_frag},shadow:{uniforms:He([O0.lights,O0.fog,{color:{value:new C0(0)},opacity:{value:1}}]),vertexShader:UU.shadow_vert,fragmentShader:UU.shadow_frag}};It.physical={uniforms:He([It.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new v0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new v0},clearcoatNormalScale:{value:new K0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new v0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new v0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new v0},sheen:{value:0},sheenColor:{value:new C0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new v0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new v0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new v0},transmissionSamplerSize:{value:new K0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new v0},attenuationDistance:{value:0},attenuationColor:{value:new C0(0)},specularColor:{value:new C0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new v0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new v0},anisotropyVector:{value:new K0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new v0}}]),vertexShader:UU.meshphysical_vert,fragmentShader:UU.meshphysical_frag};var Y_={r:0,b:0,g:0},V$=new Ze,aP=new Z0;function _P(t,U,e,$,i,a,_){let s=new C0(0),c=a===!0?0:1,o,n,r=null,d=0,H=null;function h(T){let B=T.isScene===!0?T.background:null;return B&&B.isTexture&&(B=(T.backgroundBlurriness>0?e:U).get(B)),B}function D(T){let B=!1,b=h(T);b===null?l(s,c):b&&b.isColor&&(l(b,1),B=!0);let x=t.xr.getEnvironmentBlendMode();x==="additive"?$.buffers.color.setClear(0,0,0,1,_):x==="alpha-blend"&&$.buffers.color.setClear(0,0,0,0,_),(t.autoClear||B)&&($.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function A(T,B){let b=h(B);b&&(b.isCubeTexture||b.mapping===Vs)?(n===void 0&&(n=new j0(new dt(1,1,1),new MU({name:"BackgroundCubeMaterial",uniforms:ji(It.backgroundCube.uniforms),vertexShader:It.backgroundCube.vertexShader,fragmentShader:It.backgroundCube.fragmentShader,side:xe,depthTest:!1,depthWrite:!1,fog:!1})),n.geometry.deleteAttribute("normal"),n.geometry.deleteAttribute("uv"),n.onBeforeRender=function(x,O,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(n.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(n)),V$.copy(B.backgroundRotation),V$.x*=-1,V$.y*=-1,V$.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(V$.y*=-1,V$.z*=-1),n.material.uniforms.envMap.value=b,n.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,n.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,n.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,n.material.uniforms.backgroundRotation.value.setFromMatrix4(aP.makeRotationFromEuler(V$)),n.material.toneMapped=iU.getTransfer(b.colorSpace)!==lU,(r!==b||d!==b.version||H!==t.toneMapping)&&(n.material.needsUpdate=!0,r=b,d=b.version,H=t.toneMapping),n.layers.enableAll(),T.unshift(n,n.geometry,n.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new j0(new Fe(2,2),new MU({name:"BackgroundMaterial",uniforms:ji(It.background.uniforms),vertexShader:It.background.vertexShader,fragmentShader:It.background.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,o.material.toneMapped=iU.getTransfer(b.colorSpace)!==lU,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),(r!==b||d!==b.version||H!==t.toneMapping)&&(o.material.needsUpdate=!0,r=b,d=b.version,H=t.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function l(T,B){T.getRGB(Y_,o4(t)),$.buffers.color.setClear(Y_.r,Y_.g,Y_.b,B,_)}return{getClearColor:function(){return s},setClearColor:function(T,B=1){s.set(T),c=B,l(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,l(s,c)},render:D,addToRenderList:A}}function sP(t,U){let e=t.getParameter(t.MAX_VERTEX_ATTRIBS),$={},i=d(null),a=i,_=!1;function s(I,S,G,m,C){let E=!1,k=r(m,G,S);a!==k&&(a=k,o(a.object)),E=H(I,m,G,C),E&&h(I,m,G,C),C!==null&&U.update(C,t.ELEMENT_ARRAY_BUFFER),(E||_)&&(_=!1,b(I,S,G,m),C!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,U.get(C).buffer))}function c(){return t.createVertexArray()}function o(I){return t.bindVertexArray(I)}function n(I){return t.deleteVertexArray(I)}function r(I,S,G){let m=G.wireframe===!0,C=$[I.id];C===void 0&&(C={},$[I.id]=C);let E=C[S.id];E===void 0&&(E={},C[S.id]=E);let k=E[m];return k===void 0&&(k=d(c()),E[m]=k),k}function d(I){let S=[],G=[],m=[];for(let C=0;C<e;C++)S[C]=0,G[C]=0,m[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:G,attributeDivisors:m,object:I,attributes:{},index:null}}function H(I,S,G,m){let C=a.attributes,E=S.attributes,k=0,u=G.getAttributes();for(let g in u)if(u[g].location>=0){let j=C[g],$0=E[g];if($0===void 0&&(g==="instanceMatrix"&&I.instanceMatrix&&($0=I.instanceMatrix),g==="instanceColor"&&I.instanceColor&&($0=I.instanceColor)),j===void 0||j.attribute!==$0||$0&&j.data!==$0.data)return!0;k++}return a.attributesNum!==k||a.index!==m}function h(I,S,G,m){let C={},E=S.attributes,k=0,u=G.getAttributes();for(let g in u)if(u[g].location>=0){let j=E[g];j===void 0&&(g==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),g==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let $0={};$0.attribute=j,j&&j.data&&($0.data=j.data),C[g]=$0,k++}a.attributes=C,a.attributesNum=k,a.index=m}function D(){let I=a.newAttributes;for(let S=0,G=I.length;S<G;S++)I[S]=0}function A(I){l(I,0)}function l(I,S){let G=a.newAttributes,m=a.enabledAttributes,C=a.attributeDivisors;G[I]=1,m[I]===0&&(t.enableVertexAttribArray(I),m[I]=1),C[I]!==S&&(t.vertexAttribDivisor(I,S),C[I]=S)}function T(){let I=a.newAttributes,S=a.enabledAttributes;for(let G=0,m=S.length;G<m;G++)S[G]!==I[G]&&(t.disableVertexAttribArray(G),S[G]=0)}function B(I,S,G,m,C,E,k){k===!0?t.vertexAttribIPointer(I,S,G,C,E):t.vertexAttribPointer(I,S,G,m,C,E)}function b(I,S,G,m){D();let C=m.attributes,E=G.getAttributes(),k=S.defaultAttributeValues;for(let u in E){let g=E[u];if(g.location>=0){let v=C[u];if(v===void 0&&(u==="instanceMatrix"&&I.instanceMatrix&&(v=I.instanceMatrix),u==="instanceColor"&&I.instanceColor&&(v=I.instanceColor)),v!==void 0){let j=v.normalized,$0=v.itemSize,t0=U.get(v);if(t0===void 0)continue;let b0=t0.buffer,W=t0.type,z=t0.bytesPerElement,I0=W===t.INT||W===t.UNSIGNED_INT||v.gpuType===Qn;if(v.isInterleavedBufferAttribute){let J=v.data,U0=J.stride,N=v.offset;if(J.isInstancedInterleavedBuffer){for(let _0=0;_0<g.locationSize;_0++)l(g.location+_0,J.meshPerAttribute);I.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _0=0;_0<g.locationSize;_0++)A(g.location+_0);t.bindBuffer(t.ARRAY_BUFFER,b0);for(let _0=0;_0<g.locationSize;_0++)B(g.location+_0,$0/g.locationSize,W,j,U0*z,(N+$0/g.locationSize*_0)*z,I0)}else{if(v.isInstancedBufferAttribute){for(let J=0;J<g.locationSize;J++)l(g.location+J,v.meshPerAttribute);I.isInstancedMesh!==!0&&m._maxInstanceCount===void 0&&(m._maxInstanceCount=v.meshPerAttribute*v.count)}else for(let J=0;J<g.locationSize;J++)A(g.location+J);t.bindBuffer(t.ARRAY_BUFFER,b0);for(let J=0;J<g.locationSize;J++)B(g.location+J,$0/g.locationSize,W,j,$0*z,$0/g.locationSize*J*z,I0)}}else if(k!==void 0){let j=k[u];if(j!==void 0)switch(j.length){case 2:t.vertexAttrib2fv(g.location,j);break;case 3:t.vertexAttrib3fv(g.location,j);break;case 4:t.vertexAttrib4fv(g.location,j);break;default:t.vertexAttrib1fv(g.location,j)}}}}T()}function x(){P();for(let I in $){let S=$[I];for(let G in S){let m=S[G];for(let C in m)n(m[C].object),delete m[C];delete S[G]}delete $[I]}}function O(I){if($[I.id]===void 0)return;let S=$[I.id];for(let G in S){let m=S[G];for(let C in m)n(m[C].object),delete m[C];delete S[G]}delete $[I.id]}function K(I){for(let S in $){let G=$[S];if(G[I.id]===void 0)continue;let m=G[I.id];for(let C in m)n(m[C].object),delete m[C];delete G[I.id]}}function P(){p(),_=!0,a!==i&&(a=i,o(a.object))}function p(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:P,resetDefaultState:p,dispose:x,releaseStatesOfGeometry:O,releaseStatesOfProgram:K,initAttributes:D,enableAttribute:A,disableUnusedAttributes:T}}function cP(t,U,e){let $;function i(o){$=o}function a(o,n){t.drawArrays($,o,n),e.update(n,$,1)}function _(o,n,r){r!==0&&(t.drawArraysInstanced($,o,n,r),e.update(n,$,r))}function s(o,n,r){if(r===0)return;U.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,o,0,n,0,r);let H=0;for(let h=0;h<r;h++)H+=n[h];e.update(H,$,1)}function c(o,n,r,d){if(r===0)return;let H=U.get("WEBGL_multi_draw");if(H===null)for(let h=0;h<o.length;h++)_(o[h],n[h],d[h]);else{H.multiDrawArraysInstancedWEBGL($,o,0,n,0,d,0,r);let h=0;for(let D=0;D<r;D++)h+=n[D]*d[D];e.update(h,$,1)}}this.setMode=i,this.render=a,this.renderInstances=_,this.renderMultiDraw=s,this.renderMultiDrawInstances=c}function oP(t,U,e,$){let i;function a(){if(i!==void 0)return i;if(U.has("EXT_texture_filter_anisotropic")===!0){let K=U.get("EXT_texture_filter_anisotropic");i=t.getParameter(K.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function _(K){return!(K!==Ke&&$.convert(K)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(K){let P=K===ii&&(U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float"));return!(K!==qe&&$.convert(K)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&K!==ct&&!P)}function c(K){if(K==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";K="mediump"}return K==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=e.precision!==void 0?e.precision:"highp",n=c(o);n!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",n,"instead."),o=n);let r=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&U.has("EXT_clip_control"),H=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=t.getParameter(t.MAX_TEXTURE_SIZE),A=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),l=t.getParameter(t.MAX_VERTEX_ATTRIBS),T=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),B=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),x=h>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:_,textureTypeReadable:s,precision:o,logarithmicDepthBuffer:r,reverseDepthBuffer:d,maxTextures:H,maxVertexTextures:h,maxTextureSize:D,maxCubemapSize:A,maxAttributes:l,maxVertexUniforms:T,maxVaryings:B,maxFragmentUniforms:b,vertexTextures:x,maxSamples:O}}function nP(t){let U=this,e=null,$=0,i=!1,a=!1,_=new Vt,s=new v0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(r,d){let H=r.length!==0||d||$!==0||i;return i=d,$=r.length,H},this.beginShadows=function(){a=!0,n(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(r,d){e=n(r,d,0)},this.setState=function(r,d,H){let h=r.clippingPlanes,D=r.clipIntersection,A=r.clipShadows,l=t.get(r);if(!i||h===null||h.length===0||a&&!A)a?n(null):o();else{let T=a?0:$,B=T*4,b=l.clippingState||null;c.value=b,b=n(h,d,B,H);for(let x=0;x!==B;++x)b[x]=e[x];l.clippingState=b,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=T}};function o(){c.value!==e&&(c.value=e,c.needsUpdate=$>0),U.numPlanes=$,U.numIntersection=0}function n(r,d,H,h){let D=r!==null?r.length:0,A=null;if(D!==0){if(A=c.value,h!==!0||A===null){let l=H+D*4,T=d.matrixWorldInverse;s.getNormalMatrix(T),(A===null||A.length<l)&&(A=new Float32Array(l));for(let B=0,b=H;B!==D;++B,b+=4)_.copy(r[B]).applyMatrix4(T,s),_.normal.toArray(A,b),A[b+3]=_.constant}c.value=A,c.needsUpdate=!0}return U.numPlanes=D,U.numIntersection=0,A}}function dP(t){let U=new WeakMap;function e(_,s){return s===Ko?_.mapping=Qi:s===xo&&(_.mapping=Ei),_}function $(_){if(_&&_.isTexture){let s=_.mapping;if(s===Ko||s===xo)if(U.has(_)){let c=U.get(_).texture;return e(c,_.mapping)}else{let c=_.image;if(c&&c.height>0){let o=new $n(c.height);return o.fromEquirectangularTexture(t,_),U.set(_,o),_.addEventListener("dispose",i),e(o.texture,_.mapping)}else return null}}return _}function i(_){let s=_.target;s.removeEventListener("dispose",i);let c=U.get(s);c!==void 0&&(U.delete(s),c.dispose())}function a(){U=new WeakMap}return{get:$,dispose:a}}var O$=class extends Bs{constructor(U=-1,e=1,$=1,i=-1,a=.1,_=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=U,this.right=e,this.top=$,this.bottom=i,this.near=a,this.far=_,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.left=U.left,this.right=U.right,this.top=U.top,this.bottom=U.bottom,this.near=U.near,this.far=U.far,this.zoom=U.zoom,this.view=U.view===null?null:Object.assign({},U.view),this}setViewOffset(U,e,$,i,a,_){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=_,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=$-U,_=$+U,s=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,n=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,_=a+o*this.view.width,s-=n*this.view.offsetY,c=s-n*this.view.height}this.projectionMatrix.makeOrthographic(a,_,s,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ci=4,zr=[.125,.215,.35,.446,.526,.582],N$=20,eo=new O$,UH=new C0,to=null,$o=0,io=0,ao=!1,j$=(1+Math.sqrt(5))/2,fi=1/j$,eH=[new F(-j$,fi,0),new F(j$,fi,0),new F(-fi,0,j$),new F(fi,0,j$),new F(0,j$,-fi),new F(0,j$,fi),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Is=class{constructor(U){this._renderer=U,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(U,e=0,$=.1,i=100){to=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(U,$,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(U,e=null){return this._fromTexture(U,e)}fromCubemap(U,e=null){return this._fromTexture(U,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=iH(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$H(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(U){this._lodMax=Math.floor(Math.log2(U)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let U=0;U<this._lodPlanes.length;U++)this._lodPlanes[U].dispose()}_cleanup(U){this._renderer.setRenderTarget(to,$o,io),this._renderer.xr.enabled=ao,U.scissorTest=!1,v_(U,0,0,U.width,U.height)}_fromTexture(U,e){U.mapping===Qi||U.mapping===Ei?this._setSize(U.image.length===0?16:U.image[0].width||U.image[0].image.width):this._setSize(U.image.width/4),to=this._renderer.getRenderTarget(),$o=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=e||this._allocateTargets();return this._textureToCubeUV(U,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let U=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,$={magFilter:xU,minFilter:xU,generateMipmaps:!1,type:ii,format:Ke,colorSpace:ie,depthBuffer:!1},i=tH(U,e,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==U||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tH(U,e,$);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rP(a)),this._blurMaterial=HP(a,U,e)}return i}_compileMaterial(U){let e=new j0(this._lodPlanes[0],U);this._renderer.compile(e,eo)}_sceneToCubeUV(U,e,$,i){let s=new EU(90,1,e,$),c=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],n=this._renderer,r=n.autoClear,d=n.toneMapping;n.getClearColor(UH),n.toneMapping=p$,n.autoClear=!1;let H=new Kt({name:"PMREM.Background",side:xe,depthWrite:!1,depthTest:!1}),h=new j0(new dt,H),D=!1,A=U.background;A?A.isColor&&(H.color.copy(A),U.background=null,D=!0):(H.color.copy(UH),D=!0);for(let l=0;l<6;l++){let T=l%3;T===0?(s.up.set(0,c[l],0),s.lookAt(o[l],0,0)):T===1?(s.up.set(0,0,c[l]),s.lookAt(0,o[l],0)):(s.up.set(0,c[l],0),s.lookAt(0,0,o[l]));let B=this._cubeSize;v_(i,T*B,l>2?B:0,B,B),n.setRenderTarget(i),D&&n.render(h,s),n.render(U,s)}h.geometry.dispose(),h.material.dispose(),n.toneMapping=d,n.autoClear=r,U.background=A}_textureToCubeUV(U,e){let $=this._renderer,i=U.mapping===Qi||U.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=iH()),this._cubemapMaterial.uniforms.flipEnvMap.value=U.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$H());let a=i?this._cubemapMaterial:this._equirectMaterial,_=new j0(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=U;let c=this._cubeSize;v_(e,0,0,3*c,2*c),$.setRenderTarget(e),$.render(_,eo)}_applyPMREM(U){let e=this._renderer,$=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let _=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=eH[(i-a-1)%eH.length];this._blur(U,a-1,a,_,s)}e.autoClear=$}_blur(U,e,$,i,a){let _=this._pingPongRenderTarget;this._halfBlur(U,_,e,$,i,"latitudinal",a),this._halfBlur(_,U,$,$,i,"longitudinal",a)}_halfBlur(U,e,$,i,a,_,s){let c=this._renderer,o=this._blurMaterial;_!=="latitudinal"&&_!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let n=3,r=new j0(this._lodPlanes[i],o),d=o.uniforms,H=this._sizeLods[$]-1,h=isFinite(a)?Math.PI/(2*H):2*Math.PI/(2*N$-1),D=a/h,A=isFinite(a)?1+Math.floor(n*D):N$;A>N$&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${A} samples when the maximum is set to ${N$}`);let l=[],T=0;for(let K=0;K<N$;++K){let P=K/D,p=Math.exp(-P*P/2);l.push(p),K===0?T+=p:K<A&&(T+=2*p)}for(let K=0;K<l.length;K++)l[K]=l[K]/T;d.envMap.value=U.texture,d.samples.value=A,d.weights.value=l,d.latitudinal.value=_==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:B}=this;d.dTheta.value=h,d.mipInt.value=B-$;let b=this._sizeLods[i],x=3*b*(i>B-Ci?i-B+Ci:0),O=4*(this._cubeSize-b);v_(e,x,O,3*b,2*b),c.setRenderTarget(e),c.render(r,eo)}};function rP(t){let U=[],e=[],$=[],i=t,a=t-Ci+1+zr.length;for(let _=0;_<a;_++){let s=Math.pow(2,i);e.push(s);let c=1/s;_>t-Ci?c=zr[_-t+Ci-1]:_===0&&(c=0),$.push(c);let o=1/(s-2),n=-o,r=1+o,d=[n,n,r,n,r,r,n,n,r,r,n,r],H=6,h=6,D=3,A=2,l=1,T=new Float32Array(D*h*H),B=new Float32Array(A*h*H),b=new Float32Array(l*h*H);for(let O=0;O<H;O++){let K=O%3*2/3-1,P=O>2?0:-1,p=[K,P,0,K+2/3,P,0,K+2/3,P+1,0,K,P,0,K+2/3,P+1,0,K,P+1,0];T.set(p,D*h*O),B.set(d,A*h*O);let I=[O,O,O,O,O,O];b.set(I,l*h*O)}let x=new eU;x.setAttribute("position",new XU(T,D)),x.setAttribute("uv",new XU(B,A)),x.setAttribute("faceIndex",new XU(b,l)),U.push(x),i>Ci&&i--}return{lodPlanes:U,sizeLods:e,sigmas:$}}function tH(t,U,e){let $=new nt(t,U,e);return $.texture.mapping=Vs,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function v_(t,U,e,$,i){t.viewport.set(U,e,$,i),t.scissor.set(U,e,$,i)}function HP(t,U,e){let $=new Float32Array(N$),i=new F(0,1,0);return new MU({name:"SphericalGaussianBlur",defines:{n:N$,CUBEUV_TEXEL_WIDTH:1/U,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zn(),fragmentShader:`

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
		`,blending:B$,depthTest:!1,depthWrite:!1})}function $H(){return new MU({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zn(),fragmentShader:`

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
		`,blending:B$,depthTest:!1,depthWrite:!1})}function iH(){return new MU({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:B$,depthTest:!1,depthWrite:!1})}function Zn(){return`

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
	`}function lP(t){let U=new WeakMap,e=null;function $(s){if(s&&s.isTexture){let c=s.mapping,o=c===Ko||c===xo,n=c===Qi||c===Ei;if(o||n){let r=U.get(s),d=r!==void 0?r.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==d)return e===null&&(e=new Is(t)),r=o?e.fromEquirectangular(s,r):e.fromCubemap(s,r),r.texture.pmremVersion=s.pmremVersion,U.set(s,r),r.texture;if(r!==void 0)return r.texture;{let H=s.image;return o&&H&&H.height>0||n&&H&&i(H)?(e===null&&(e=new Is(t)),r=o?e.fromEquirectangular(s):e.fromCubemap(s),r.texture.pmremVersion=s.pmremVersion,U.set(s,r),s.addEventListener("dispose",a),r.texture):null}}}return s}function i(s){let c=0,o=6;for(let n=0;n<o;n++)s[n]!==void 0&&c++;return c===o}function a(s){let c=s.target;c.removeEventListener("dispose",a);let o=U.get(c);o!==void 0&&(U.delete(c),o.dispose())}function _(){U=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:$,dispose:_}}function hP(t){let U={};function e($){if(U[$]!==void 0)return U[$];let i;switch($){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension($)}return U[$]=i,i}return{has:function($){return e($)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function($){let i=e($);return i===null&&ga("THREE.WebGLRenderer: "+$+" extension not supported."),i}}}function AP(t,U,e,$){let i={},a=new WeakMap;function _(r){let d=r.target;d.index!==null&&U.remove(d.index);for(let h in d.attributes)U.remove(d.attributes[h]);for(let h in d.morphAttributes){let D=d.morphAttributes[h];for(let A=0,l=D.length;A<l;A++)U.remove(D[A])}d.removeEventListener("dispose",_),delete i[d.id];let H=a.get(d);H&&(U.remove(H),a.delete(d)),$.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function s(r,d){return i[d.id]===!0||(d.addEventListener("dispose",_),i[d.id]=!0,e.memory.geometries++),d}function c(r){let d=r.attributes;for(let h in d)U.update(d[h],t.ARRAY_BUFFER);let H=r.morphAttributes;for(let h in H){let D=H[h];for(let A=0,l=D.length;A<l;A++)U.update(D[A],t.ARRAY_BUFFER)}}function o(r){let d=[],H=r.index,h=r.attributes.position,D=0;if(H!==null){let T=H.array;D=H.version;for(let B=0,b=T.length;B<b;B+=3){let x=T[B+0],O=T[B+1],K=T[B+2];d.push(x,O,O,K,K,x)}}else if(h!==void 0){let T=h.array;D=h.version;for(let B=0,b=T.length/3-1;B<b;B+=3){let x=B+0,O=B+1,K=B+2;d.push(x,O,O,K,K,x)}}else return;let A=new(s4(d)?Ts:Ps)(d,1);A.version=D;let l=a.get(r);l&&U.remove(l),a.set(r,A)}function n(r){let d=a.get(r);if(d){let H=r.index;H!==null&&d.version<H.version&&o(r)}else o(r);return a.get(r)}return{get:s,update:c,getWireframeAttribute:n}}function bP(t,U,e){let $;function i(d){$=d}let a,_;function s(d){a=d.type,_=d.bytesPerElement}function c(d,H){t.drawElements($,H,a,d*_),e.update(H,$,1)}function o(d,H,h){h!==0&&(t.drawElementsInstanced($,H,a,d*_,h),e.update(H,$,h))}function n(d,H,h){if(h===0)return;U.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,H,0,a,d,0,h);let A=0;for(let l=0;l<h;l++)A+=H[l];e.update(A,$,1)}function r(d,H,h,D){if(h===0)return;let A=U.get("WEBGL_multi_draw");if(A===null)for(let l=0;l<d.length;l++)o(d[l]/_,H[l],D[l]);else{A.multiDrawElementsInstancedWEBGL($,H,0,a,d,0,D,0,h);let l=0;for(let T=0;T<h;T++)l+=H[T]*D[T];e.update(l,$,1)}}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=o,this.renderMultiDraw=n,this.renderMultiDrawInstances=r}function DP(t){let U={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function $(a,_,s){switch(e.calls++,_){case t.TRIANGLES:e.triangles+=s*(a/3);break;case t.LINES:e.lines+=s*(a/2);break;case t.LINE_STRIP:e.lines+=s*(a-1);break;case t.LINE_LOOP:e.lines+=s*a;break;case t.POINTS:e.points+=s*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",_);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:U,render:e,programs:null,autoReset:!0,reset:i,update:$}}function PP(t,U,e){let $=new WeakMap,i=new tU;function a(_,s,c){let o=_.morphTargetInfluences,n=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,r=n!==void 0?n.length:0,d=$.get(s);if(d===void 0||d.count!==r){let p=function(){K.dispose(),$.delete(s),s.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let H=s.morphAttributes.position!==void 0,h=s.morphAttributes.normal!==void 0,D=s.morphAttributes.color!==void 0,A=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],T=s.morphAttributes.color||[],B=0;H===!0&&(B=1),h===!0&&(B=2),D===!0&&(B=3);let b=s.attributes.position.count*B,x=1;b>U.maxTextureSize&&(x=Math.ceil(b/U.maxTextureSize),b=U.maxTextureSize);let O=new Float32Array(b*x*4*r),K=new bs(O,b,x,r);K.type=ct,K.needsUpdate=!0;let P=B*4;for(let I=0;I<r;I++){let S=A[I],G=l[I],m=T[I],C=b*x*4*I;for(let E=0;E<S.count;E++){let k=E*P;H===!0&&(i.fromBufferAttribute(S,E),O[C+k+0]=i.x,O[C+k+1]=i.y,O[C+k+2]=i.z,O[C+k+3]=0),h===!0&&(i.fromBufferAttribute(G,E),O[C+k+4]=i.x,O[C+k+5]=i.y,O[C+k+6]=i.z,O[C+k+7]=0),D===!0&&(i.fromBufferAttribute(m,E),O[C+k+8]=i.x,O[C+k+9]=i.y,O[C+k+10]=i.z,O[C+k+11]=m.itemSize===4?i.w:1)}}d={count:r,texture:K,size:new K0(b,x)},$.set(s,d),s.addEventListener("dispose",p)}if(_.isInstancedMesh===!0&&_.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",_.morphTexture,e);else{let H=0;for(let D=0;D<o.length;D++)H+=o[D];let h=s.morphTargetsRelative?1:1-H;c.getUniforms().setValue(t,"morphTargetBaseInfluence",h),c.getUniforms().setValue(t,"morphTargetInfluences",o)}c.getUniforms().setValue(t,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:a}}function TP(t,U,e,$){let i=new WeakMap;function a(c){let o=$.render.frame,n=c.geometry,r=U.get(c,n);if(i.get(r)!==o&&(U.update(r),i.set(r,o)),c.isInstancedMesh&&(c.hasEventListener("dispose",s)===!1&&c.addEventListener("dispose",s),i.get(c)!==o&&(e.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,t.ARRAY_BUFFER),i.set(c,o))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==o&&(d.update(),i.set(d,o))}return r}function _(){i=new WeakMap}function s(c){let o=c.target;o.removeEventListener("dispose",s),e.remove(o.instanceMatrix),o.instanceColor!==null&&e.remove(o.instanceColor)}return{update:a,dispose:_}}var Zi=class extends zU{constructor(U,e,$,i,a,_,s,c,o,n=gi){if(n!==gi&&n!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");$===void 0&&n===gi&&($=Y$),$===void 0&&n===Wi&&($=Mi),super(null,i,a,_,s,c,n,$,o),this.isDepthTexture=!0,this.image={width:U,height:e},this.magFilter=s!==void 0?s:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(U){return super.copy(U),this.compareFunction=U.compareFunction,this}toJSON(U){let e=super.toJSON(U);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},d4=new zU,aH=new Zi(1,1),r4=new bs,H4=new ja,l4=new ps,_H=[],sH=[],cH=new Float32Array(16),oH=new Float32Array(9),nH=new Float32Array(4);function $a(t,U,e){let $=t[0];if($<=0||$>0)return t;let i=U*e,a=_H[i];if(a===void 0&&(a=new Float32Array(i),_H[i]=a),U!==0){$.toArray(a,0);for(let _=1,s=0;_!==U;++_)s+=e,t[_].toArray(a,s)}return a}function WU(t,U){if(t.length!==U.length)return!1;for(let e=0,$=t.length;e<$;e++)if(t[e]!==U[e])return!1;return!0}function wU(t,U){for(let e=0,$=U.length;e<$;e++)t[e]=U[e]}function Ns(t,U){let e=sH[U];e===void 0&&(e=new Int32Array(U),sH[U]=e);for(let $=0;$!==U;++$)e[$]=t.allocateTextureUnit();return e}function BP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1f(this.addr,U),e[0]=U)}function pP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2f(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(WU(e,U))return;t.uniform2fv(this.addr,U),wU(e,U)}}function IP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3f(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else if(U.r!==void 0)(e[0]!==U.r||e[1]!==U.g||e[2]!==U.b)&&(t.uniform3f(this.addr,U.r,U.g,U.b),e[0]=U.r,e[1]=U.g,e[2]=U.b);else{if(WU(e,U))return;t.uniform3fv(this.addr,U),wU(e,U)}}function OP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4f(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(WU(e,U))return;t.uniform4fv(this.addr,U),wU(e,U)}}function KP(t,U){let e=this.cache,$=U.elements;if($===void 0){if(WU(e,U))return;t.uniformMatrix2fv(this.addr,!1,U),wU(e,U)}else{if(WU(e,$))return;nH.set($),t.uniformMatrix2fv(this.addr,!1,nH),wU(e,$)}}function xP(t,U){let e=this.cache,$=U.elements;if($===void 0){if(WU(e,U))return;t.uniformMatrix3fv(this.addr,!1,U),wU(e,U)}else{if(WU(e,$))return;oH.set($),t.uniformMatrix3fv(this.addr,!1,oH),wU(e,$)}}function SP(t,U){let e=this.cache,$=U.elements;if($===void 0){if(WU(e,U))return;t.uniformMatrix4fv(this.addr,!1,U),wU(e,U)}else{if(WU(e,$))return;cH.set($),t.uniformMatrix4fv(this.addr,!1,cH),wU(e,$)}}function XP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1i(this.addr,U),e[0]=U)}function GP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2i(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(WU(e,U))return;t.uniform2iv(this.addr,U),wU(e,U)}}function fP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3i(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(WU(e,U))return;t.uniform3iv(this.addr,U),wU(e,U)}}function LP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4i(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(WU(e,U))return;t.uniform4iv(this.addr,U),wU(e,U)}}function mP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1ui(this.addr,U),e[0]=U)}function CP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2ui(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(WU(e,U))return;t.uniform2uiv(this.addr,U),wU(e,U)}}function kP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3ui(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(WU(e,U))return;t.uniform3uiv(this.addr,U),wU(e,U)}}function FP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4ui(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(WU(e,U))return;t.uniform4uiv(this.addr,U),wU(e,U)}}function gP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i);let a;this.type===t.SAMPLER_2D_SHADOW?(aH.compareFunction=_4,a=aH):a=d4,e.setTexture2D(U||a,i)}function RP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTexture3D(U||H4,i)}function uP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTextureCube(U||l4,i)}function JP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTexture2DArray(U||r4,i)}function QP(t){switch(t){case 5126:return BP;case 35664:return pP;case 35665:return IP;case 35666:return OP;case 35674:return KP;case 35675:return xP;case 35676:return SP;case 5124:case 35670:return XP;case 35667:case 35671:return GP;case 35668:case 35672:return fP;case 35669:case 35673:return LP;case 5125:return mP;case 36294:return CP;case 36295:return kP;case 36296:return FP;case 35678:case 36198:case 36298:case 36306:case 35682:return gP;case 35679:case 36299:case 36307:return RP;case 35680:case 36300:case 36308:case 36293:return uP;case 36289:case 36303:case 36311:case 36292:return JP}}function EP(t,U){t.uniform1fv(this.addr,U)}function MP(t,U){let e=$a(U,this.size,2);t.uniform2fv(this.addr,e)}function WP(t,U){let e=$a(U,this.size,3);t.uniform3fv(this.addr,e)}function wP(t,U){let e=$a(U,this.size,4);t.uniform4fv(this.addr,e)}function VP(t,U){let e=$a(U,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function qP(t,U){let e=$a(U,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function jP(t,U){let e=$a(U,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function ZP(t,U){t.uniform1iv(this.addr,U)}function NP(t,U){t.uniform2iv(this.addr,U)}function YP(t,U){t.uniform3iv(this.addr,U)}function vP(t,U){t.uniform4iv(this.addr,U)}function yP(t,U){t.uniform1uiv(this.addr,U)}function zP(t,U){t.uniform2uiv(this.addr,U)}function UT(t,U){t.uniform3uiv(this.addr,U)}function eT(t,U){t.uniform4uiv(this.addr,U)}function tT(t,U,e){let $=this.cache,i=U.length,a=Ns(e,i);WU($,a)||(t.uniform1iv(this.addr,a),wU($,a));for(let _=0;_!==i;++_)e.setTexture2D(U[_]||d4,a[_])}function $T(t,U,e){let $=this.cache,i=U.length,a=Ns(e,i);WU($,a)||(t.uniform1iv(this.addr,a),wU($,a));for(let _=0;_!==i;++_)e.setTexture3D(U[_]||H4,a[_])}function iT(t,U,e){let $=this.cache,i=U.length,a=Ns(e,i);WU($,a)||(t.uniform1iv(this.addr,a),wU($,a));for(let _=0;_!==i;++_)e.setTextureCube(U[_]||l4,a[_])}function aT(t,U,e){let $=this.cache,i=U.length,a=Ns(e,i);WU($,a)||(t.uniform1iv(this.addr,a),wU($,a));for(let _=0;_!==i;++_)e.setTexture2DArray(U[_]||r4,a[_])}function _T(t){switch(t){case 5126:return EP;case 35664:return MP;case 35665:return WP;case 35666:return wP;case 35674:return VP;case 35675:return qP;case 35676:return jP;case 5124:case 35670:return ZP;case 35667:case 35671:return NP;case 35668:case 35672:return YP;case 35669:case 35673:return vP;case 5125:return yP;case 36294:return zP;case 36295:return UT;case 36296:return eT;case 35678:case 36198:case 36298:case 36306:case 35682:return tT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return iT;case 36289:case 36303:case 36311:case 36292:return aT}}var an=class{constructor(U,e,$){this.id=U,this.addr=$,this.cache=[],this.type=e.type,this.setValue=QP(e.type)}},_n=class{constructor(U,e,$){this.id=U,this.addr=$,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_T(e.type)}},sn=class{constructor(U){this.id=U,this.seq=[],this.map={}}setValue(U,e,$){let i=this.seq;for(let a=0,_=i.length;a!==_;++a){let s=i[a];s.setValue(U,e[s.id],$)}}},_o=/(\w+)(\])?(\[|\.)?/g;function dH(t,U){t.seq.push(U),t.map[U.id]=U}function sT(t,U,e){let $=t.name,i=$.length;for(_o.lastIndex=0;;){let a=_o.exec($),_=_o.lastIndex,s=a[1],c=a[2]==="]",o=a[3];if(c&&(s=s|0),o===void 0||o==="["&&_+2===i){dH(e,o===void 0?new an(s,t,U):new _n(s,t,U));break}else{let r=e.map[s];r===void 0&&(r=new sn(s),dH(e,r)),e=r}}}var ui=class{constructor(U,e){this.seq=[],this.map={};let $=U.getProgramParameter(e,U.ACTIVE_UNIFORMS);for(let i=0;i<$;++i){let a=U.getActiveUniform(e,i),_=U.getUniformLocation(e,a.name);sT(a,_,this)}}setValue(U,e,$,i){let a=this.map[e];a!==void 0&&a.setValue(U,$,i)}setOptional(U,e,$){let i=e[$];i!==void 0&&this.setValue(U,$,i)}static upload(U,e,$,i){for(let a=0,_=e.length;a!==_;++a){let s=e[a],c=$[s.id];c.needsUpdate!==!1&&s.setValue(U,c.value,i)}}static seqWithValue(U,e){let $=[];for(let i=0,a=U.length;i!==a;++i){let _=U[i];_.id in e&&$.push(_)}return $}};function rH(t,U,e){let $=t.createShader(U);return t.shaderSource($,e),t.compileShader($),$}var cT=37297,oT=0;function nT(t,U){let e=t.split(`
`),$=[],i=Math.max(U-6,0),a=Math.min(U+6,e.length);for(let _=i;_<a;_++){let s=_+1;$.push(`${s===U?">":" "} ${s}: ${e[_]}`)}return $.join(`
`)}var HH=new v0;function dT(t){iU._getMatrix(HH,iU.workingColorSpace,t);let U=`mat3( ${HH.elements.map(e=>e.toFixed(4))} )`;switch(iU.getTransfer(t)){case Zs:return[U,"LinearTransferOETF"];case lU:return[U,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[U,"LinearTransferOETF"]}}function lH(t,U,e){let $=t.getShaderParameter(U,t.COMPILE_STATUS),i=t.getShaderInfoLog(U).trim();if($&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let _=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+nT(t.getShaderSource(U),_)}else return i}function rT(t,U){let e=dT(U);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function HT(t,U){let e;switch(U){case IA:e="Linear";break;case OA:e="Reinhard";break;case KA:e="Cineon";break;case xA:e="ACESFilmic";break;case XA:e="AgX";break;case GA:e="Neutral";break;case SA:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",U),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var y_=new F;function lT(){iU.getLuminanceCoefficients(y_);let t=y_.x.toFixed(4),U=y_.y.toFixed(4),e=y_.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${U}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hT(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function AT(t){let U=[];for(let e in t){let $=t[e];$!==!1&&U.push("#define "+e+" "+$)}return U.join(`
`)}function bT(t,U){let e={},$=t.getProgramParameter(U,t.ACTIVE_ATTRIBUTES);for(let i=0;i<$;i++){let a=t.getActiveAttrib(U,i),_=a.name,s=1;a.type===t.FLOAT_MAT2&&(s=2),a.type===t.FLOAT_MAT3&&(s=3),a.type===t.FLOAT_MAT4&&(s=4),e[_]={type:a.type,location:t.getAttribLocation(U,_),locationSize:s}}return e}function Ra(t){return t!==""}function hH(t,U){let e=U.numSpotLightShadows+U.numSpotLightMaps-U.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,U.numDirLights).replace(/NUM_SPOT_LIGHTS/g,U.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,U.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,U.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,U.numPointLights).replace(/NUM_HEMI_LIGHTS/g,U.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,U.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,U.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,U.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,U.numPointLightShadows)}function AH(t,U){return t.replace(/NUM_CLIPPING_PLANES/g,U.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,U.numClippingPlanes-U.numClipIntersection)}var DT=/^[ \t]*#include +<([\w\d./]+)>/gm;function cn(t){return t.replace(DT,TT)}var PT=new Map;function TT(t,U){let e=UU[U];if(e===void 0){let $=PT.get(U);if($!==void 0)e=UU[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',U,$);else throw new Error("Can not resolve #include <"+U+">")}return cn(e)}var BT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bH(t){return t.replace(BT,pT)}function pT(t,U,e,$){let i="";for(let a=parseInt(U);a<parseInt(e);a++)i+=$.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function DH(t){let U=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?U+=`
#define HIGH_PRECISION`:t.precision==="mediump"?U+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(U+=`
#define LOW_PRECISION`),U}function IT(t){let U="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ZH?U="SHADOWMAP_TYPE_PCF":t.shadowMapType===un?U="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===wt&&(U="SHADOWMAP_TYPE_VSM"),U}function OT(t){let U="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Qi:case Ei:U="ENVMAP_TYPE_CUBE";break;case Vs:U="ENVMAP_TYPE_CUBE_UV";break}return U}function KT(t){let U="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Ei:U="ENVMAP_MODE_REFRACTION";break}return U}function xT(t){let U="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case ws:U="ENVMAP_BLENDING_MULTIPLY";break;case BA:U="ENVMAP_BLENDING_MIX";break;case pA:U="ENVMAP_BLENDING_ADD";break}return U}function ST(t){let U=t.envMapCubeUVHeight;if(U===null)return null;let e=Math.log2(U)-2,$=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:$,maxMip:e}}function XT(t,U,e,$){let i=t.getContext(),a=e.defines,_=e.vertexShader,s=e.fragmentShader,c=IT(e),o=OT(e),n=KT(e),r=xT(e),d=ST(e),H=hT(e),h=AT(a),D=i.createProgram(),A,l,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ra).join(`
`),A.length>0&&(A+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Ra).join(`
`),l.length>0&&(l+=`
`)):(A=[DH(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),l=[DH(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.envMap?"#define "+n:"",e.envMap?"#define "+r:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==p$?"#define TONE_MAPPING":"",e.toneMapping!==p$?UU.tonemapping_pars_fragment:"",e.toneMapping!==p$?HT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",UU.colorspace_pars_fragment,rT("linearToOutputTexel",e.outputColorSpace),lT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ra).join(`
`)),_=cn(_),_=hH(_,e),_=AH(_,e),s=cn(s),s=hH(s,e),s=AH(s,e),_=bH(_),s=bH(s),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,A=[H,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,l=["#define varying in",e.glslVersion===Lr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let B=T+A+_,b=T+l+s,x=rH(i,i.VERTEX_SHADER,B),O=rH(i,i.FRAGMENT_SHADER,b);i.attachShader(D,x),i.attachShader(D,O),e.index0AttributeName!==void 0?i.bindAttribLocation(D,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(D,0,"position"),i.linkProgram(D);function K(S){if(t.debug.checkShaderErrors){let G=i.getProgramInfoLog(D).trim(),m=i.getShaderInfoLog(x).trim(),C=i.getShaderInfoLog(O).trim(),E=!0,k=!0;if(i.getProgramParameter(D,i.LINK_STATUS)===!1)if(E=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,D,x,O);else{let u=lH(i,x,"vertex"),g=lH(i,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(D,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+u+`
`+g)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(m===""||C==="")&&(k=!1);k&&(S.diagnostics={runnable:E,programLog:G,vertexShader:{log:m,prefix:A},fragmentShader:{log:C,prefix:l}})}i.deleteShader(x),i.deleteShader(O),P=new ui(i,D),p=bT(i,D)}let P;this.getUniforms=function(){return P===void 0&&K(this),P};let p;this.getAttributes=function(){return p===void 0&&K(this),p};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(D,cT)),I},this.destroy=function(){$.releaseStatesOfProgram(this),i.deleteProgram(D),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=oT++,this.cacheKey=U,this.usedTimes=1,this.program=D,this.vertexShader=x,this.fragmentShader=O,this}var GT=0,on=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(U){let e=U.vertexShader,$=U.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage($),_=this._getShaderCacheForMaterial(U);return _.has(i)===!1&&(_.add(i),i.usedTimes++),_.has(a)===!1&&(_.add(a),a.usedTimes++),this}remove(U){let e=this.materialCache.get(U);for(let $ of e)$.usedTimes--,$.usedTimes===0&&this.shaderCache.delete($.code);return this.materialCache.delete(U),this}getVertexShaderID(U){return this._getShaderStage(U.vertexShader).id}getFragmentShaderID(U){return this._getShaderStage(U.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(U){let e=this.materialCache,$=e.get(U);return $===void 0&&($=new Set,e.set(U,$)),$}_getShaderStage(U){let e=this.shaderCache,$=e.get(U);return $===void 0&&($=new nn(U),e.set(U,$)),$}},nn=class{constructor(U){this.id=GT++,this.code=U,this.usedTimes=0}};function fT(t,U,e,$,i,a,_){let s=new Za,c=new on,o=new Set,n=[],r=i.logarithmicDepthBuffer,d=i.vertexTextures,H=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(p){return o.add(p),p===0?"uv":`uv${p}`}function A(p,I,S,G,m){let C=G.fog,E=m.geometry,k=p.isMeshStandardMaterial?G.environment:null,u=(p.isMeshStandardMaterial?e:U).get(p.envMap||k),g=u&&u.mapping===Vs?u.image.height:null,v=h[p.type];p.precision!==null&&(H=i.getMaxPrecision(p.precision),H!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",H,"instead."));let j=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,$0=j!==void 0?j.length:0,t0=0;E.morphAttributes.position!==void 0&&(t0=1),E.morphAttributes.normal!==void 0&&(t0=2),E.morphAttributes.color!==void 0&&(t0=3);let b0,W,z,I0;if(v){let aU=It[v];b0=aU.vertexShader,W=aU.fragmentShader}else b0=p.vertexShader,W=p.fragmentShader,c.update(p),z=c.getVertexShaderID(p),I0=c.getFragmentShaderID(p);let J=t.getRenderTarget(),U0=t.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,_0=m.isBatchedMesh===!0,d0=!!p.map,h0=!!p.matcap,H0=!!u,R=!!p.aoMap,g0=!!p.lightMap,n0=!!p.bumpMap,x0=!!p.normalMap,S0=!!p.displacementMap,M0=!!p.emissiveMap,X0=!!p.metalnessMap,L=!!p.roughnessMap,X=p.anisotropy>0,V=p.clearcoat>0,e0=p.dispersion>0,a0=p.iridescence>0,Q=p.sheen>0,o0=p.transmission>0,s0=X&&!!p.anisotropyMap,r0=V&&!!p.clearcoatMap,k0=V&&!!p.clearcoatNormalMap,c0=V&&!!p.clearcoatRoughnessMap,B0=a0&&!!p.iridescenceMap,A0=a0&&!!p.iridescenceThicknessMap,L0=Q&&!!p.sheenColorMap,l0=Q&&!!p.sheenRoughnessMap,F0=!!p.specularMap,m0=!!p.specularColorMap,Y0=!!p.specularIntensityMap,M=o0&&!!p.transmissionMap,P0=o0&&!!p.thicknessMap,y=!!p.gradientMap,i0=!!p.alphaMap,T0=p.alphaTest>0,p0=!!p.alphaHash,w0=!!p.extensions,KU=p$;p.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(KU=t.toneMapping);let qU={shaderID:v,shaderType:p.type,shaderName:p.name,vertexShader:b0,fragmentShader:W,defines:p.defines,customVertexShaderID:z,customFragmentShaderID:I0,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:H,batching:_0,batchingColor:_0&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?t.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ie,alphaToCoverage:!!p.alphaToCoverage,map:d0,matcap:h0,envMap:H0,envMapMode:H0&&u.mapping,envMapCubeUVHeight:g,aoMap:R,lightMap:g0,bumpMap:n0,normalMap:x0,displacementMap:d&&S0,emissiveMap:M0,normalMapObjectSpace:x0&&p.normalMapType===CA,normalMapTangentSpace:x0&&p.normalMapType===js,metalnessMap:X0,roughnessMap:L,anisotropy:X,anisotropyMap:s0,clearcoat:V,clearcoatMap:r0,clearcoatNormalMap:k0,clearcoatRoughnessMap:c0,dispersion:e0,iridescence:a0,iridescenceMap:B0,iridescenceThicknessMap:A0,sheen:Q,sheenColorMap:L0,sheenRoughnessMap:l0,specularMap:F0,specularColorMap:m0,specularIntensityMap:Y0,transmission:o0,transmissionMap:M,thicknessMap:P0,gradientMap:y,opaque:p.transparent===!1&&p.blending===Fi&&p.alphaToCoverage===!1,alphaMap:i0,alphaTest:T0,alphaHash:p0,combine:p.combine,mapUv:d0&&D(p.map.channel),aoMapUv:R&&D(p.aoMap.channel),lightMapUv:g0&&D(p.lightMap.channel),bumpMapUv:n0&&D(p.bumpMap.channel),normalMapUv:x0&&D(p.normalMap.channel),displacementMapUv:S0&&D(p.displacementMap.channel),emissiveMapUv:M0&&D(p.emissiveMap.channel),metalnessMapUv:X0&&D(p.metalnessMap.channel),roughnessMapUv:L&&D(p.roughnessMap.channel),anisotropyMapUv:s0&&D(p.anisotropyMap.channel),clearcoatMapUv:r0&&D(p.clearcoatMap.channel),clearcoatNormalMapUv:k0&&D(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:c0&&D(p.clearcoatRoughnessMap.channel),iridescenceMapUv:B0&&D(p.iridescenceMap.channel),iridescenceThicknessMapUv:A0&&D(p.iridescenceThicknessMap.channel),sheenColorMapUv:L0&&D(p.sheenColorMap.channel),sheenRoughnessMapUv:l0&&D(p.sheenRoughnessMap.channel),specularMapUv:F0&&D(p.specularMap.channel),specularColorMapUv:m0&&D(p.specularColorMap.channel),specularIntensityMapUv:Y0&&D(p.specularIntensityMap.channel),transmissionMapUv:M&&D(p.transmissionMap.channel),thicknessMapUv:P0&&D(p.thicknessMap.channel),alphaMapUv:i0&&D(p.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(x0||X),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!E.attributes.uv&&(d0||i0),fog:!!C,useFog:p.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:r,reverseDepthBuffer:U0,skinning:m.isSkinnedMesh===!0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:$0,morphTextureStride:t0,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:_.numPlanes,numClipIntersection:_.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&S.length>0,shadowMapType:t.shadowMap.type,toneMapping:KU,decodeVideoTexture:d0&&p.map.isVideoTexture===!0&&iU.getTransfer(p.map.colorSpace)===lU,decodeVideoTextureEmissive:M0&&p.emissiveMap.isVideoTexture===!0&&iU.getTransfer(p.emissiveMap.colorSpace)===lU,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===dU,flipSided:p.side===xe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:w0&&p.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(w0&&p.extensions.multiDraw===!0||_0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qU.vertexUv1s=o.has(1),qU.vertexUv2s=o.has(2),qU.vertexUv3s=o.has(3),o.clear(),qU}function l(p){let I=[];if(p.shaderID?I.push(p.shaderID):(I.push(p.customVertexShaderID),I.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)I.push(S),I.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(T(I,p),B(I,p),I.push(t.outputColorSpace)),I.push(p.customProgramCacheKey),I.join()}function T(p,I){p.push(I.precision),p.push(I.outputColorSpace),p.push(I.envMapMode),p.push(I.envMapCubeUVHeight),p.push(I.mapUv),p.push(I.alphaMapUv),p.push(I.lightMapUv),p.push(I.aoMapUv),p.push(I.bumpMapUv),p.push(I.normalMapUv),p.push(I.displacementMapUv),p.push(I.emissiveMapUv),p.push(I.metalnessMapUv),p.push(I.roughnessMapUv),p.push(I.anisotropyMapUv),p.push(I.clearcoatMapUv),p.push(I.clearcoatNormalMapUv),p.push(I.clearcoatRoughnessMapUv),p.push(I.iridescenceMapUv),p.push(I.iridescenceThicknessMapUv),p.push(I.sheenColorMapUv),p.push(I.sheenRoughnessMapUv),p.push(I.specularMapUv),p.push(I.specularColorMapUv),p.push(I.specularIntensityMapUv),p.push(I.transmissionMapUv),p.push(I.thicknessMapUv),p.push(I.combine),p.push(I.fogExp2),p.push(I.sizeAttenuation),p.push(I.morphTargetsCount),p.push(I.morphAttributeCount),p.push(I.numDirLights),p.push(I.numPointLights),p.push(I.numSpotLights),p.push(I.numSpotLightMaps),p.push(I.numHemiLights),p.push(I.numRectAreaLights),p.push(I.numDirLightShadows),p.push(I.numPointLightShadows),p.push(I.numSpotLightShadows),p.push(I.numSpotLightShadowsWithMaps),p.push(I.numLightProbes),p.push(I.shadowMapType),p.push(I.toneMapping),p.push(I.numClippingPlanes),p.push(I.numClipIntersection),p.push(I.depthPacking)}function B(p,I){s.disableAll(),I.supportsVertexTextures&&s.enable(0),I.instancing&&s.enable(1),I.instancingColor&&s.enable(2),I.instancingMorph&&s.enable(3),I.matcap&&s.enable(4),I.envMap&&s.enable(5),I.normalMapObjectSpace&&s.enable(6),I.normalMapTangentSpace&&s.enable(7),I.clearcoat&&s.enable(8),I.iridescence&&s.enable(9),I.alphaTest&&s.enable(10),I.vertexColors&&s.enable(11),I.vertexAlphas&&s.enable(12),I.vertexUv1s&&s.enable(13),I.vertexUv2s&&s.enable(14),I.vertexUv3s&&s.enable(15),I.vertexTangents&&s.enable(16),I.anisotropy&&s.enable(17),I.alphaHash&&s.enable(18),I.batching&&s.enable(19),I.dispersion&&s.enable(20),I.batchingColor&&s.enable(21),p.push(s.mask),s.disableAll(),I.fog&&s.enable(0),I.useFog&&s.enable(1),I.flatShading&&s.enable(2),I.logarithmicDepthBuffer&&s.enable(3),I.reverseDepthBuffer&&s.enable(4),I.skinning&&s.enable(5),I.morphTargets&&s.enable(6),I.morphNormals&&s.enable(7),I.morphColors&&s.enable(8),I.premultipliedAlpha&&s.enable(9),I.shadowMapEnabled&&s.enable(10),I.doubleSided&&s.enable(11),I.flipSided&&s.enable(12),I.useDepthPacking&&s.enable(13),I.dithering&&s.enable(14),I.transmission&&s.enable(15),I.sheen&&s.enable(16),I.opaque&&s.enable(17),I.pointsUvs&&s.enable(18),I.decodeVideoTexture&&s.enable(19),I.decodeVideoTextureEmissive&&s.enable(20),I.alphaToCoverage&&s.enable(21),p.push(s.mask)}function b(p){let I=h[p.type],S;if(I){let G=It[I];S=Tb.clone(G.uniforms)}else S=p.uniforms;return S}function x(p,I){let S;for(let G=0,m=n.length;G<m;G++){let C=n[G];if(C.cacheKey===I){S=C,++S.usedTimes;break}}return S===void 0&&(S=new XT(t,I,p,a),n.push(S)),S}function O(p){if(--p.usedTimes===0){let I=n.indexOf(p);n[I]=n[n.length-1],n.pop(),p.destroy()}}function K(p){c.remove(p)}function P(){c.dispose()}return{getParameters:A,getProgramCacheKey:l,getUniforms:b,acquireProgram:x,releaseProgram:O,releaseShaderCache:K,programs:n,dispose:P}}function LT(){let t=new WeakMap;function U(_){return t.has(_)}function e(_){let s=t.get(_);return s===void 0&&(s={},t.set(_,s)),s}function $(_){t.delete(_)}function i(_,s,c){t.get(_)[s]=c}function a(){t=new WeakMap}return{has:U,get:e,remove:$,update:i,dispose:a}}function mT(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.material.id!==U.material.id?t.material.id-U.material.id:t.z!==U.z?t.z-U.z:t.id-U.id}function PH(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.z!==U.z?U.z-t.z:t.id-U.id}function TH(){let t=[],U=0,e=[],$=[],i=[];function a(){U=0,e.length=0,$.length=0,i.length=0}function _(r,d,H,h,D,A){let l=t[U];return l===void 0?(l={id:r.id,object:r,geometry:d,material:H,groupOrder:h,renderOrder:r.renderOrder,z:D,group:A},t[U]=l):(l.id=r.id,l.object=r,l.geometry=d,l.material=H,l.groupOrder=h,l.renderOrder=r.renderOrder,l.z=D,l.group=A),U++,l}function s(r,d,H,h,D,A){let l=_(r,d,H,h,D,A);H.transmission>0?$.push(l):H.transparent===!0?i.push(l):e.push(l)}function c(r,d,H,h,D,A){let l=_(r,d,H,h,D,A);H.transmission>0?$.unshift(l):H.transparent===!0?i.unshift(l):e.unshift(l)}function o(r,d){e.length>1&&e.sort(r||mT),$.length>1&&$.sort(d||PH),i.length>1&&i.sort(d||PH)}function n(){for(let r=U,d=t.length;r<d;r++){let H=t[r];if(H.id===null)break;H.id=null,H.object=null,H.geometry=null,H.material=null,H.group=null}}return{opaque:e,transmissive:$,transparent:i,init:a,push:s,unshift:c,finish:n,sort:o}}function CT(){let t=new WeakMap;function U($,i){let a=t.get($),_;return a===void 0?(_=new TH,t.set($,[_])):i>=a.length?(_=new TH,a.push(_)):_=a[i],_}function e(){t=new WeakMap}return{get:U,dispose:e}}function kT(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={direction:new F,color:new C0};break;case"SpotLight":e={position:new F,direction:new F,color:new C0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new C0,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new C0,groundColor:new C0};break;case"RectAreaLight":e={color:new C0,position:new F,halfWidth:new F,halfHeight:new F};break}return t[U.id]=e,e}}}function FT(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[U.id]=e,e}}}var gT=0;function RT(t,U){return(U.castShadow?2:0)-(t.castShadow?2:0)+(U.map?1:0)-(t.map?1:0)}function uT(t){let U=new kT,e=FT(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)$.probe.push(new F);let i=new F,a=new Z0,_=new Z0;function s(o){let n=0,r=0,d=0;for(let p=0;p<9;p++)$.probe[p].set(0,0,0);let H=0,h=0,D=0,A=0,l=0,T=0,B=0,b=0,x=0,O=0,K=0;o.sort(RT);for(let p=0,I=o.length;p<I;p++){let S=o[p],G=S.color,m=S.intensity,C=S.distance,E=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)n+=G.r*m,r+=G.g*m,d+=G.b*m;else if(S.isLightProbe){for(let k=0;k<9;k++)$.probe[k].addScaledVector(S.sh.coefficients[k],m);K++}else if(S.isDirectionalLight){let k=U.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let u=S.shadow,g=e.get(S);g.shadowIntensity=u.intensity,g.shadowBias=u.bias,g.shadowNormalBias=u.normalBias,g.shadowRadius=u.radius,g.shadowMapSize=u.mapSize,$.directionalShadow[H]=g,$.directionalShadowMap[H]=E,$.directionalShadowMatrix[H]=S.shadow.matrix,T++}$.directional[H]=k,H++}else if(S.isSpotLight){let k=U.get(S);k.position.setFromMatrixPosition(S.matrixWorld),k.color.copy(G).multiplyScalar(m),k.distance=C,k.coneCos=Math.cos(S.angle),k.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),k.decay=S.decay,$.spot[D]=k;let u=S.shadow;if(S.map&&($.spotLightMap[x]=S.map,x++,u.updateMatrices(S),S.castShadow&&O++),$.spotLightMatrix[D]=u.matrix,S.castShadow){let g=e.get(S);g.shadowIntensity=u.intensity,g.shadowBias=u.bias,g.shadowNormalBias=u.normalBias,g.shadowRadius=u.radius,g.shadowMapSize=u.mapSize,$.spotShadow[D]=g,$.spotShadowMap[D]=E,b++}D++}else if(S.isRectAreaLight){let k=U.get(S);k.color.copy(G).multiplyScalar(m),k.halfWidth.set(S.width*.5,0,0),k.halfHeight.set(0,S.height*.5,0),$.rectArea[A]=k,A++}else if(S.isPointLight){let k=U.get(S);if(k.color.copy(S.color).multiplyScalar(S.intensity),k.distance=S.distance,k.decay=S.decay,S.castShadow){let u=S.shadow,g=e.get(S);g.shadowIntensity=u.intensity,g.shadowBias=u.bias,g.shadowNormalBias=u.normalBias,g.shadowRadius=u.radius,g.shadowMapSize=u.mapSize,g.shadowCameraNear=u.camera.near,g.shadowCameraFar=u.camera.far,$.pointShadow[h]=g,$.pointShadowMap[h]=E,$.pointShadowMatrix[h]=S.shadow.matrix,B++}$.point[h]=k,h++}else if(S.isHemisphereLight){let k=U.get(S);k.skyColor.copy(S.color).multiplyScalar(m),k.groundColor.copy(S.groundColor).multiplyScalar(m),$.hemi[l]=k,l++}}A>0&&(t.has("OES_texture_float_linear")===!0?($.rectAreaLTC1=O0.LTC_FLOAT_1,$.rectAreaLTC2=O0.LTC_FLOAT_2):($.rectAreaLTC1=O0.LTC_HALF_1,$.rectAreaLTC2=O0.LTC_HALF_2)),$.ambient[0]=n,$.ambient[1]=r,$.ambient[2]=d;let P=$.hash;(P.directionalLength!==H||P.pointLength!==h||P.spotLength!==D||P.rectAreaLength!==A||P.hemiLength!==l||P.numDirectionalShadows!==T||P.numPointShadows!==B||P.numSpotShadows!==b||P.numSpotMaps!==x||P.numLightProbes!==K)&&($.directional.length=H,$.spot.length=D,$.rectArea.length=A,$.point.length=h,$.hemi.length=l,$.directionalShadow.length=T,$.directionalShadowMap.length=T,$.pointShadow.length=B,$.pointShadowMap.length=B,$.spotShadow.length=b,$.spotShadowMap.length=b,$.directionalShadowMatrix.length=T,$.pointShadowMatrix.length=B,$.spotLightMatrix.length=b+x-O,$.spotLightMap.length=x,$.numSpotLightShadowsWithMaps=O,$.numLightProbes=K,P.directionalLength=H,P.pointLength=h,P.spotLength=D,P.rectAreaLength=A,P.hemiLength=l,P.numDirectionalShadows=T,P.numPointShadows=B,P.numSpotShadows=b,P.numSpotMaps=x,P.numLightProbes=K,$.version=gT++)}function c(o,n){let r=0,d=0,H=0,h=0,D=0,A=n.matrixWorldInverse;for(let l=0,T=o.length;l<T;l++){let B=o[l];if(B.isDirectionalLight){let b=$.directional[r];b.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(A),r++}else if(B.isSpotLight){let b=$.spot[H];b.position.setFromMatrixPosition(B.matrixWorld),b.position.applyMatrix4(A),b.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(A),H++}else if(B.isRectAreaLight){let b=$.rectArea[h];b.position.setFromMatrixPosition(B.matrixWorld),b.position.applyMatrix4(A),_.identity(),a.copy(B.matrixWorld),a.premultiply(A),_.extractRotation(a),b.halfWidth.set(B.width*.5,0,0),b.halfHeight.set(0,B.height*.5,0),b.halfWidth.applyMatrix4(_),b.halfHeight.applyMatrix4(_),h++}else if(B.isPointLight){let b=$.point[d];b.position.setFromMatrixPosition(B.matrixWorld),b.position.applyMatrix4(A),d++}else if(B.isHemisphereLight){let b=$.hemi[D];b.direction.setFromMatrixPosition(B.matrixWorld),b.direction.transformDirection(A),D++}}}return{setup:s,setupView:c,state:$}}function BH(t){let U=new uT(t),e=[],$=[];function i(n){o.camera=n,e.length=0,$.length=0}function a(n){e.push(n)}function _(n){$.push(n)}function s(){U.setup(e)}function c(n){U.setupView(e,n)}let o={lightsArray:e,shadowsArray:$,camera:null,lights:U,transmissionRenderTarget:{}};return{init:i,state:o,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:_}}function JT(t){let U=new WeakMap;function e(i,a=0){let _=U.get(i),s;return _===void 0?(s=new BH(t),U.set(i,[s])):a>=_.length?(s=new BH(t),_.push(s)):s=_[a],s}function $(){U=new WeakMap}return{get:e,dispose:$}}var Ya=class extends he{static get type(){return"MeshDepthMaterial"}constructor(U){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(U)}copy(U){return super.copy(U),this.depthPacking=U.depthPacking,this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this}},dn=class extends he{static get type(){return"MeshDistanceMaterial"}constructor(U){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(U)}copy(U){return super.copy(U),this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this}},QT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ET=`uniform sampler2D shadow_pass;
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
}`;function MT(t,U,e){let $=new Na,i=new K0,a=new K0,_=new tU,s=new Ya({depthPacking:qn}),c=new dn,o={},n=e.maxTextureSize,r={[Ot]:xe,[xe]:Ot,[dU]:dU},d=new MU({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K0},radius:{value:4}},vertexShader:QT,fragmentShader:ET}),H=d.clone();H.defines.HORIZONTAL_PASS=1;let h=new eU;h.setAttribute("position",new XU(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let D=new j0(h,d),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ZH;let l=this.type;this.render=function(O,K,P){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||O.length===0)return;let p=t.getRenderTarget(),I=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),G=t.state;G.setBlending(B$),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let m=l!==wt&&this.type===wt,C=l===wt&&this.type!==wt;for(let E=0,k=O.length;E<k;E++){let u=O[E],g=u.shadow;if(g===void 0){console.warn("THREE.WebGLShadowMap:",u,"has no shadow.");continue}if(g.autoUpdate===!1&&g.needsUpdate===!1)continue;i.copy(g.mapSize);let v=g.getFrameExtents();if(i.multiply(v),a.copy(g.mapSize),(i.x>n||i.y>n)&&(i.x>n&&(a.x=Math.floor(n/v.x),i.x=a.x*v.x,g.mapSize.x=a.x),i.y>n&&(a.y=Math.floor(n/v.y),i.y=a.y*v.y,g.mapSize.y=a.y)),g.map===null||m===!0||C===!0){let $0=this.type!==wt?{minFilter:$e,magFilter:$e}:{};g.map!==null&&g.map.dispose(),g.map=new nt(i.x,i.y,$0),g.map.texture.name=u.name+".shadowMap",g.camera.updateProjectionMatrix()}t.setRenderTarget(g.map),t.clear();let j=g.getViewportCount();for(let $0=0;$0<j;$0++){let t0=g.getViewport($0);_.set(a.x*t0.x,a.y*t0.y,a.x*t0.z,a.y*t0.w),G.viewport(_),g.updateMatrices(u,$0),$=g.getFrustum(),b(K,P,g.camera,u,this.type)}g.isPointLightShadow!==!0&&this.type===wt&&T(g,P),g.needsUpdate=!1}l=this.type,A.needsUpdate=!1,t.setRenderTarget(p,I,S)};function T(O,K){let P=U.update(D);d.defines.VSM_SAMPLES!==O.blurSamples&&(d.defines.VSM_SAMPLES=O.blurSamples,H.defines.VSM_SAMPLES=O.blurSamples,d.needsUpdate=!0,H.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new nt(i.x,i.y)),d.uniforms.shadow_pass.value=O.map.texture,d.uniforms.resolution.value=O.mapSize,d.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(K,null,P,d,D,null),H.uniforms.shadow_pass.value=O.mapPass.texture,H.uniforms.resolution.value=O.mapSize,H.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(K,null,P,H,D,null)}function B(O,K,P,p){let I=null,S=P.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(S!==void 0)I=S;else if(I=P.isPointLight===!0?c:s,t.localClippingEnabled&&K.clipShadows===!0&&Array.isArray(K.clippingPlanes)&&K.clippingPlanes.length!==0||K.displacementMap&&K.displacementScale!==0||K.alphaMap&&K.alphaTest>0||K.map&&K.alphaTest>0){let G=I.uuid,m=K.uuid,C=o[G];C===void 0&&(C={},o[G]=C);let E=C[m];E===void 0&&(E=I.clone(),C[m]=E,K.addEventListener("dispose",x)),I=E}if(I.visible=K.visible,I.wireframe=K.wireframe,p===wt?I.side=K.shadowSide!==null?K.shadowSide:K.side:I.side=K.shadowSide!==null?K.shadowSide:r[K.side],I.alphaMap=K.alphaMap,I.alphaTest=K.alphaTest,I.map=K.map,I.clipShadows=K.clipShadows,I.clippingPlanes=K.clippingPlanes,I.clipIntersection=K.clipIntersection,I.displacementMap=K.displacementMap,I.displacementScale=K.displacementScale,I.displacementBias=K.displacementBias,I.wireframeLinewidth=K.wireframeLinewidth,I.linewidth=K.linewidth,P.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let G=t.properties.get(I);G.light=P}return I}function b(O,K,P,p,I){if(O.visible===!1)return;if(O.layers.test(K.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&I===wt)&&(!O.frustumCulled||$.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,O.matrixWorld);let m=U.update(O),C=O.material;if(Array.isArray(C)){let E=m.groups;for(let k=0,u=E.length;k<u;k++){let g=E[k],v=C[g.materialIndex];if(v&&v.visible){let j=B(O,v,p,I);O.onBeforeShadow(t,O,K,P,m,j,g),t.renderBufferDirect(P,null,m,j,O,g),O.onAfterShadow(t,O,K,P,m,j,g)}}}else if(C.visible){let E=B(O,C,p,I);O.onBeforeShadow(t,O,K,P,m,E,null),t.renderBufferDirect(P,null,m,E,O,null),O.onAfterShadow(t,O,K,P,m,E,null)}}let G=O.children;for(let m=0,C=G.length;m<C;m++)b(G[m],K,P,p,I)}function x(O){O.target.removeEventListener("dispose",x);for(let P in o){let p=o[P],I=O.target.uuid;I in p&&(p[I].dispose(),delete p[I])}}}var WT={[Do]:Po,[To]:Io,[Bo]:Oo,[Ji]:po,[Po]:Do,[Io]:To,[Oo]:Bo,[po]:Ji};function wT(t,U){function e(){let M=!1,P0=new tU,y=null,i0=new tU(0,0,0,0);return{setMask:function(T0){y!==T0&&!M&&(t.colorMask(T0,T0,T0,T0),y=T0)},setLocked:function(T0){M=T0},setClear:function(T0,p0,w0,KU,qU){qU===!0&&(T0*=KU,p0*=KU,w0*=KU),P0.set(T0,p0,w0,KU),i0.equals(P0)===!1&&(t.clearColor(T0,p0,w0,KU),i0.copy(P0))},reset:function(){M=!1,y=null,i0.set(-1,0,0,0)}}}function $(){let M=!1,P0=!1,y=null,i0=null,T0=null;return{setReversed:function(p0){if(P0!==p0){let w0=U.get("EXT_clip_control");P0?w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.ZERO_TO_ONE_EXT):w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.NEGATIVE_ONE_TO_ONE_EXT);let KU=T0;T0=null,this.setClear(KU)}P0=p0},getReversed:function(){return P0},setTest:function(p0){p0?J(t.DEPTH_TEST):U0(t.DEPTH_TEST)},setMask:function(p0){y!==p0&&!M&&(t.depthMask(p0),y=p0)},setFunc:function(p0){if(P0&&(p0=WT[p0]),i0!==p0){switch(p0){case Do:t.depthFunc(t.NEVER);break;case Po:t.depthFunc(t.ALWAYS);break;case To:t.depthFunc(t.LESS);break;case Ji:t.depthFunc(t.LEQUAL);break;case Bo:t.depthFunc(t.EQUAL);break;case po:t.depthFunc(t.GEQUAL);break;case Io:t.depthFunc(t.GREATER);break;case Oo:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}i0=p0}},setLocked:function(p0){M=p0},setClear:function(p0){T0!==p0&&(P0&&(p0=1-p0),t.clearDepth(p0),T0=p0)},reset:function(){M=!1,y=null,i0=null,T0=null,P0=!1}}}function i(){let M=!1,P0=null,y=null,i0=null,T0=null,p0=null,w0=null,KU=null,qU=null;return{setTest:function(aU){M||(aU?J(t.STENCIL_TEST):U0(t.STENCIL_TEST))},setMask:function(aU){P0!==aU&&!M&&(t.stencilMask(aU),P0=aU)},setFunc:function(aU,Be,pe){(y!==aU||i0!==Be||T0!==pe)&&(t.stencilFunc(aU,Be,pe),y=aU,i0=Be,T0=pe)},setOp:function(aU,Be,pe){(p0!==aU||w0!==Be||KU!==pe)&&(t.stencilOp(aU,Be,pe),p0=aU,w0=Be,KU=pe)},setLocked:function(aU){M=aU},setClear:function(aU){qU!==aU&&(t.clearStencil(aU),qU=aU)},reset:function(){M=!1,P0=null,y=null,i0=null,T0=null,p0=null,w0=null,KU=null,qU=null}}}let a=new e,_=new $,s=new i,c=new WeakMap,o=new WeakMap,n={},r={},d=new WeakMap,H=[],h=null,D=!1,A=null,l=null,T=null,B=null,b=null,x=null,O=null,K=new C0(0,0,0),P=0,p=!1,I=null,S=null,G=null,m=null,C=null,E=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,u=0,g=t.getParameter(t.VERSION);g.indexOf("WebGL")!==-1?(u=parseFloat(/^WebGL (\d)/.exec(g)[1]),k=u>=1):g.indexOf("OpenGL ES")!==-1&&(u=parseFloat(/^OpenGL ES (\d)/.exec(g)[1]),k=u>=2);let v=null,j={},$0=t.getParameter(t.SCISSOR_BOX),t0=t.getParameter(t.VIEWPORT),b0=new tU().fromArray($0),W=new tU().fromArray(t0);function z(M,P0,y,i0){let T0=new Uint8Array(4),p0=t.createTexture();t.bindTexture(M,p0),t.texParameteri(M,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(M,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let w0=0;w0<y;w0++)M===t.TEXTURE_3D||M===t.TEXTURE_2D_ARRAY?t.texImage3D(P0,0,t.RGBA,1,1,i0,0,t.RGBA,t.UNSIGNED_BYTE,T0):t.texImage2D(P0+w0,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,T0);return p0}let I0={};I0[t.TEXTURE_2D]=z(t.TEXTURE_2D,t.TEXTURE_2D,1),I0[t.TEXTURE_CUBE_MAP]=z(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),I0[t.TEXTURE_2D_ARRAY]=z(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),I0[t.TEXTURE_3D]=z(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),_.setClear(1),s.setClear(0),J(t.DEPTH_TEST),_.setFunc(Ji),n0(!1),x0(pr),J(t.CULL_FACE),R(B$);function J(M){n[M]!==!0&&(t.enable(M),n[M]=!0)}function U0(M){n[M]!==!1&&(t.disable(M),n[M]=!1)}function N(M,P0){return r[M]!==P0?(t.bindFramebuffer(M,P0),r[M]=P0,M===t.DRAW_FRAMEBUFFER&&(r[t.FRAMEBUFFER]=P0),M===t.FRAMEBUFFER&&(r[t.DRAW_FRAMEBUFFER]=P0),!0):!1}function _0(M,P0){let y=H,i0=!1;if(M){y=d.get(P0),y===void 0&&(y=[],d.set(P0,y));let T0=M.textures;if(y.length!==T0.length||y[0]!==t.COLOR_ATTACHMENT0){for(let p0=0,w0=T0.length;p0<w0;p0++)y[p0]=t.COLOR_ATTACHMENT0+p0;y.length=T0.length,i0=!0}}else y[0]!==t.BACK&&(y[0]=t.BACK,i0=!0);i0&&t.drawBuffers(y)}function d0(M){return h!==M?(t.useProgram(M),h=M,!0):!1}let h0={[Z$]:t.FUNC_ADD,[iA]:t.FUNC_SUBTRACT,[aA]:t.FUNC_REVERSE_SUBTRACT};h0[_A]=t.MIN,h0[sA]=t.MAX;let H0={[cA]:t.ZERO,[oA]:t.ONE,[nA]:t.SRC_COLOR,[Ao]:t.SRC_ALPHA,[AA]:t.SRC_ALPHA_SATURATE,[lA]:t.DST_COLOR,[rA]:t.DST_ALPHA,[dA]:t.ONE_MINUS_SRC_COLOR,[bo]:t.ONE_MINUS_SRC_ALPHA,[hA]:t.ONE_MINUS_DST_COLOR,[HA]:t.ONE_MINUS_DST_ALPHA,[bA]:t.CONSTANT_COLOR,[DA]:t.ONE_MINUS_CONSTANT_COLOR,[PA]:t.CONSTANT_ALPHA,[TA]:t.ONE_MINUS_CONSTANT_ALPHA};function R(M,P0,y,i0,T0,p0,w0,KU,qU,aU){if(M===B$){D===!0&&(U0(t.BLEND),D=!1);return}if(D===!1&&(J(t.BLEND),D=!0),M!==$A){if(M!==A||aU!==p){if((l!==Z$||b!==Z$)&&(t.blendEquation(t.FUNC_ADD),l=Z$,b=Z$),aU)switch(M){case Fi:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ir:t.blendFunc(t.ONE,t.ONE);break;case Or:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Kr:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case Fi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ir:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Or:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Kr:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}T=null,B=null,x=null,O=null,K.set(0,0,0),P=0,A=M,p=aU}return}T0=T0||P0,p0=p0||y,w0=w0||i0,(P0!==l||T0!==b)&&(t.blendEquationSeparate(h0[P0],h0[T0]),l=P0,b=T0),(y!==T||i0!==B||p0!==x||w0!==O)&&(t.blendFuncSeparate(H0[y],H0[i0],H0[p0],H0[w0]),T=y,B=i0,x=p0,O=w0),(KU.equals(K)===!1||qU!==P)&&(t.blendColor(KU.r,KU.g,KU.b,qU),K.copy(KU),P=qU),A=M,p=!1}function g0(M,P0){M.side===dU?U0(t.CULL_FACE):J(t.CULL_FACE);let y=M.side===xe;P0&&(y=!y),n0(y),M.blending===Fi&&M.transparent===!1?R(B$):R(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),_.setFunc(M.depthFunc),_.setTest(M.depthTest),_.setMask(M.depthWrite),a.setMask(M.colorWrite);let i0=M.stencilWrite;s.setTest(i0),i0&&(s.setMask(M.stencilWriteMask),s.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),s.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),M0(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?J(t.SAMPLE_ALPHA_TO_COVERAGE):U0(t.SAMPLE_ALPHA_TO_COVERAGE)}function n0(M){I!==M&&(M?t.frontFace(t.CW):t.frontFace(t.CCW),I=M)}function x0(M){M!==eA?(J(t.CULL_FACE),M!==S&&(M===pr?t.cullFace(t.BACK):M===tA?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):U0(t.CULL_FACE),S=M}function S0(M){M!==G&&(k&&t.lineWidth(M),G=M)}function M0(M,P0,y){M?(J(t.POLYGON_OFFSET_FILL),(m!==P0||C!==y)&&(t.polygonOffset(P0,y),m=P0,C=y)):U0(t.POLYGON_OFFSET_FILL)}function X0(M){M?J(t.SCISSOR_TEST):U0(t.SCISSOR_TEST)}function L(M){M===void 0&&(M=t.TEXTURE0+E-1),v!==M&&(t.activeTexture(M),v=M)}function X(M,P0,y){y===void 0&&(v===null?y=t.TEXTURE0+E-1:y=v);let i0=j[y];i0===void 0&&(i0={type:void 0,texture:void 0},j[y]=i0),(i0.type!==M||i0.texture!==P0)&&(v!==y&&(t.activeTexture(y),v=y),t.bindTexture(M,P0||I0[M]),i0.type=M,i0.texture=P0)}function V(){let M=j[v];M!==void 0&&M.type!==void 0&&(t.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function e0(){try{t.compressedTexImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function a0(){try{t.compressedTexImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Q(){try{t.texSubImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function o0(){try{t.texSubImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function s0(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function r0(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function k0(){try{t.texStorage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function c0(){try{t.texStorage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function B0(){try{t.texImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function A0(){try{t.texImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function L0(M){b0.equals(M)===!1&&(t.scissor(M.x,M.y,M.z,M.w),b0.copy(M))}function l0(M){W.equals(M)===!1&&(t.viewport(M.x,M.y,M.z,M.w),W.copy(M))}function F0(M,P0){let y=o.get(P0);y===void 0&&(y=new WeakMap,o.set(P0,y));let i0=y.get(M);i0===void 0&&(i0=t.getUniformBlockIndex(P0,M.name),y.set(M,i0))}function m0(M,P0){let i0=o.get(P0).get(M);c.get(P0)!==i0&&(t.uniformBlockBinding(P0,i0,M.__bindingPointIndex),c.set(P0,i0))}function Y0(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),_.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),n={},v=null,j={},r={},d=new WeakMap,H=[],h=null,D=!1,A=null,l=null,T=null,B=null,b=null,x=null,O=null,K=new C0(0,0,0),P=0,p=!1,I=null,S=null,G=null,m=null,C=null,b0.set(0,0,t.canvas.width,t.canvas.height),W.set(0,0,t.canvas.width,t.canvas.height),a.reset(),_.reset(),s.reset()}return{buffers:{color:a,depth:_,stencil:s},enable:J,disable:U0,bindFramebuffer:N,drawBuffers:_0,useProgram:d0,setBlending:R,setMaterial:g0,setFlipSided:n0,setCullFace:x0,setLineWidth:S0,setPolygonOffset:M0,setScissorTest:X0,activeTexture:L,bindTexture:X,unbindTexture:V,compressedTexImage2D:e0,compressedTexImage3D:a0,texImage2D:B0,texImage3D:A0,updateUBOMapping:F0,uniformBlockBinding:m0,texStorage2D:k0,texStorage3D:c0,texSubImage2D:Q,texSubImage3D:o0,compressedTexSubImage2D:s0,compressedTexSubImage3D:r0,scissor:L0,viewport:l0,reset:Y0}}function pH(t,U,e,$){let i=VT($);switch(e){case zH:return t*U;case e4:return t*U;case t4:return t*U*2;case c_:return t*U/i.components*i.byteLength;case Wn:return t*U/i.components*i.byteLength;case $4:return t*U*2/i.components*i.byteLength;case wn:return t*U*2/i.components*i.byteLength;case U4:return t*U*3/i.components*i.byteLength;case Ke:return t*U*4/i.components*i.byteLength;case Vn:return t*U*4/i.components*i.byteLength;case ns:case ds:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case rs:case Hs:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case Xo:case fo:return Math.max(t,16)*Math.max(U,8)/4;case So:case Go:return Math.max(t,8)*Math.max(U,8)/2;case Lo:case mo:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case Co:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case ko:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case Fo:return Math.floor((t+4)/5)*Math.floor((U+3)/4)*16;case go:return Math.floor((t+4)/5)*Math.floor((U+4)/5)*16;case Ro:return Math.floor((t+5)/6)*Math.floor((U+4)/5)*16;case uo:return Math.floor((t+5)/6)*Math.floor((U+5)/6)*16;case Jo:return Math.floor((t+7)/8)*Math.floor((U+4)/5)*16;case Qo:return Math.floor((t+7)/8)*Math.floor((U+5)/6)*16;case Eo:return Math.floor((t+7)/8)*Math.floor((U+7)/8)*16;case Mo:return Math.floor((t+9)/10)*Math.floor((U+4)/5)*16;case Wo:return Math.floor((t+9)/10)*Math.floor((U+5)/6)*16;case wo:return Math.floor((t+9)/10)*Math.floor((U+7)/8)*16;case Vo:return Math.floor((t+9)/10)*Math.floor((U+9)/10)*16;case qo:return Math.floor((t+11)/12)*Math.floor((U+9)/10)*16;case jo:return Math.floor((t+11)/12)*Math.floor((U+11)/12)*16;case ls:case Zo:case No:return Math.ceil(t/4)*Math.ceil(U/4)*16;case i4:case Yo:return Math.ceil(t/4)*Math.ceil(U/4)*8;case vo:case yo:return Math.ceil(t/4)*Math.ceil(U/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function VT(t){switch(t){case qe:case YH:return{byteLength:1,components:1};case Va:case vH:case ii:return{byteLength:2,components:1};case En:case Mn:return{byteLength:2,components:4};case Y$:case Qn:case ct:return{byteLength:4,components:1};case yH:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function qT(t,U,e,$,i,a,_){let s=U.has("WEBGL_multisampled_render_to_texture")?U.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new K0,n=new WeakMap,r,d=new WeakMap,H=!1;try{H=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,X){return H?new OffscreenCanvas(L,X):qa("canvas")}function D(L,X,V){let e0=1,a0=X0(L);if((a0.width>V||a0.height>V)&&(e0=V/Math.max(a0.width,a0.height)),e0<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Q=Math.floor(e0*a0.width),o0=Math.floor(e0*a0.height);r===void 0&&(r=h(Q,o0));let s0=X?h(Q,o0):r;return s0.width=Q,s0.height=o0,s0.getContext("2d").drawImage(L,0,0,Q,o0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+a0.width+"x"+a0.height+") to ("+Q+"x"+o0+")."),s0}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+a0.width+"x"+a0.height+")."),L;return L}function A(L){return L.generateMipmaps}function l(L){t.generateMipmap(L)}function T(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function B(L,X,V,e0,a0=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Q=X;if(X===t.RED&&(V===t.FLOAT&&(Q=t.R32F),V===t.HALF_FLOAT&&(Q=t.R16F),V===t.UNSIGNED_BYTE&&(Q=t.R8)),X===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(Q=t.R8UI),V===t.UNSIGNED_SHORT&&(Q=t.R16UI),V===t.UNSIGNED_INT&&(Q=t.R32UI),V===t.BYTE&&(Q=t.R8I),V===t.SHORT&&(Q=t.R16I),V===t.INT&&(Q=t.R32I)),X===t.RG&&(V===t.FLOAT&&(Q=t.RG32F),V===t.HALF_FLOAT&&(Q=t.RG16F),V===t.UNSIGNED_BYTE&&(Q=t.RG8)),X===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(Q=t.RG8UI),V===t.UNSIGNED_SHORT&&(Q=t.RG16UI),V===t.UNSIGNED_INT&&(Q=t.RG32UI),V===t.BYTE&&(Q=t.RG8I),V===t.SHORT&&(Q=t.RG16I),V===t.INT&&(Q=t.RG32I)),X===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),V===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),V===t.UNSIGNED_INT&&(Q=t.RGB32UI),V===t.BYTE&&(Q=t.RGB8I),V===t.SHORT&&(Q=t.RGB16I),V===t.INT&&(Q=t.RGB32I)),X===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),V===t.UNSIGNED_INT&&(Q=t.RGBA32UI),V===t.BYTE&&(Q=t.RGBA8I),V===t.SHORT&&(Q=t.RGBA16I),V===t.INT&&(Q=t.RGBA32I)),X===t.RGB&&V===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.RGBA){let o0=a0?Zs:iU.getTransfer(e0);V===t.FLOAT&&(Q=t.RGBA32F),V===t.HALF_FLOAT&&(Q=t.RGBA16F),V===t.UNSIGNED_BYTE&&(Q=o0===lU?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&U.get("EXT_color_buffer_float"),Q}function b(L,X){let V;return L?X===null||X===Y$||X===Mi?V=t.DEPTH24_STENCIL8:X===ct?V=t.DEPTH32F_STENCIL8:X===Va&&(V=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):X===null||X===Y$||X===Mi?V=t.DEPTH_COMPONENT24:X===ct?V=t.DEPTH_COMPONENT32F:X===Va&&(V=t.DEPTH_COMPONENT16),V}function x(L,X){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==xU?Math.log2(Math.max(X.width,X.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?X.mipmaps.length:1}function O(L){let X=L.target;X.removeEventListener("dispose",O),P(X),X.isVideoTexture&&n.delete(X)}function K(L){let X=L.target;X.removeEventListener("dispose",K),I(X)}function P(L){let X=$.get(L);if(X.__webglInit===void 0)return;let V=L.source,e0=d.get(V);if(e0){let a0=e0[X.__cacheKey];a0.usedTimes--,a0.usedTimes===0&&p(L),Object.keys(e0).length===0&&d.delete(V)}$.remove(L)}function p(L){let X=$.get(L);t.deleteTexture(X.__webglTexture);let V=L.source,e0=d.get(V);delete e0[X.__cacheKey],_.memory.textures--}function I(L){let X=$.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),$.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let e0=0;e0<6;e0++){if(Array.isArray(X.__webglFramebuffer[e0]))for(let a0=0;a0<X.__webglFramebuffer[e0].length;a0++)t.deleteFramebuffer(X.__webglFramebuffer[e0][a0]);else t.deleteFramebuffer(X.__webglFramebuffer[e0]);X.__webglDepthbuffer&&t.deleteRenderbuffer(X.__webglDepthbuffer[e0])}else{if(Array.isArray(X.__webglFramebuffer))for(let e0=0;e0<X.__webglFramebuffer.length;e0++)t.deleteFramebuffer(X.__webglFramebuffer[e0]);else t.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&t.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&t.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let e0=0;e0<X.__webglColorRenderbuffer.length;e0++)X.__webglColorRenderbuffer[e0]&&t.deleteRenderbuffer(X.__webglColorRenderbuffer[e0]);X.__webglDepthRenderbuffer&&t.deleteRenderbuffer(X.__webglDepthRenderbuffer)}let V=L.textures;for(let e0=0,a0=V.length;e0<a0;e0++){let Q=$.get(V[e0]);Q.__webglTexture&&(t.deleteTexture(Q.__webglTexture),_.memory.textures--),$.remove(V[e0])}$.remove(L)}let S=0;function G(){S=0}function m(){let L=S;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),S+=1,L}function C(L){let X=[];return X.push(L.wrapS),X.push(L.wrapT),X.push(L.wrapR||0),X.push(L.magFilter),X.push(L.minFilter),X.push(L.anisotropy),X.push(L.internalFormat),X.push(L.format),X.push(L.type),X.push(L.generateMipmaps),X.push(L.premultiplyAlpha),X.push(L.flipY),X.push(L.unpackAlignment),X.push(L.colorSpace),X.join()}function E(L,X){let V=$.get(L);if(L.isVideoTexture&&S0(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let e0=L.image;if(e0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(e0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,L,X);return}}e.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+X)}function k(L,X){let V=$.get(L);if(L.version>0&&V.__version!==L.version){W(V,L,X);return}e.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+X)}function u(L,X){let V=$.get(L);if(L.version>0&&V.__version!==L.version){W(V,L,X);return}e.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+X)}function g(L,X){let V=$.get(L);if(L.version>0&&V.__version!==L.version){z(V,L,X);return}e.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+X)}let v={[le]:t.REPEAT,[jt]:t.CLAMP_TO_EDGE,[wa]:t.MIRRORED_REPEAT},j={[$e]:t.NEAREST,[Jn]:t.NEAREST_MIPMAP_NEAREST,[mi]:t.NEAREST_MIPMAP_LINEAR,[xU]:t.LINEAR,[ua]:t.LINEAR_MIPMAP_NEAREST,[NU]:t.LINEAR_MIPMAP_LINEAR},$0={[kA]:t.NEVER,[QA]:t.ALWAYS,[FA]:t.LESS,[_4]:t.LEQUAL,[gA]:t.EQUAL,[JA]:t.GEQUAL,[RA]:t.GREATER,[uA]:t.NOTEQUAL};function t0(L,X){if(X.type===ct&&U.has("OES_texture_float_linear")===!1&&(X.magFilter===xU||X.magFilter===ua||X.magFilter===mi||X.magFilter===NU||X.minFilter===xU||X.minFilter===ua||X.minFilter===mi||X.minFilter===NU)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,v[X.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,v[X.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,v[X.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,j[X.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,j[X.minFilter]),X.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,$0[X.compareFunction])),U.has("EXT_texture_filter_anisotropic")===!0){if(X.magFilter===$e||X.minFilter!==mi&&X.minFilter!==NU||X.type===ct&&U.has("OES_texture_float_linear")===!1)return;if(X.anisotropy>1||$.get(X).__currentAnisotropy){let V=U.get("EXT_texture_filter_anisotropic");t.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(X.anisotropy,i.getMaxAnisotropy())),$.get(X).__currentAnisotropy=X.anisotropy}}}function b0(L,X){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,X.addEventListener("dispose",O));let e0=X.source,a0=d.get(e0);a0===void 0&&(a0={},d.set(e0,a0));let Q=C(X);if(Q!==L.__cacheKey){a0[Q]===void 0&&(a0[Q]={texture:t.createTexture(),usedTimes:0},_.memory.textures++,V=!0),a0[Q].usedTimes++;let o0=a0[L.__cacheKey];o0!==void 0&&(a0[L.__cacheKey].usedTimes--,o0.usedTimes===0&&p(X)),L.__cacheKey=Q,L.__webglTexture=a0[Q].texture}return V}function W(L,X,V){let e0=t.TEXTURE_2D;(X.isDataArrayTexture||X.isCompressedArrayTexture)&&(e0=t.TEXTURE_2D_ARRAY),X.isData3DTexture&&(e0=t.TEXTURE_3D);let a0=b0(L,X),Q=X.source;e.bindTexture(e0,L.__webglTexture,t.TEXTURE0+V);let o0=$.get(Q);if(Q.version!==o0.__version||a0===!0){e.activeTexture(t.TEXTURE0+V);let s0=iU.getPrimaries(iU.workingColorSpace),r0=X.colorSpace===P$?null:iU.getPrimaries(X.colorSpace),k0=X.colorSpace===P$||s0===r0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,X.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,X.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,k0);let c0=D(X.image,!1,i.maxTextureSize);c0=M0(X,c0);let B0=a.convert(X.format,X.colorSpace),A0=a.convert(X.type),L0=B(X.internalFormat,B0,A0,X.colorSpace,X.isVideoTexture);t0(e0,X);let l0,F0=X.mipmaps,m0=X.isVideoTexture!==!0,Y0=o0.__version===void 0||a0===!0,M=Q.dataReady,P0=x(X,c0);if(X.isDepthTexture)L0=b(X.format===Wi,X.type),Y0&&(m0?e.texStorage2D(t.TEXTURE_2D,1,L0,c0.width,c0.height):e.texImage2D(t.TEXTURE_2D,0,L0,c0.width,c0.height,0,B0,A0,null));else if(X.isDataTexture)if(F0.length>0){m0&&Y0&&e.texStorage2D(t.TEXTURE_2D,P0,L0,F0[0].width,F0[0].height);for(let y=0,i0=F0.length;y<i0;y++)l0=F0[y],m0?M&&e.texSubImage2D(t.TEXTURE_2D,y,0,0,l0.width,l0.height,B0,A0,l0.data):e.texImage2D(t.TEXTURE_2D,y,L0,l0.width,l0.height,0,B0,A0,l0.data);X.generateMipmaps=!1}else m0?(Y0&&e.texStorage2D(t.TEXTURE_2D,P0,L0,c0.width,c0.height),M&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,c0.width,c0.height,B0,A0,c0.data)):e.texImage2D(t.TEXTURE_2D,0,L0,c0.width,c0.height,0,B0,A0,c0.data);else if(X.isCompressedTexture)if(X.isCompressedArrayTexture){m0&&Y0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,P0,L0,F0[0].width,F0[0].height,c0.depth);for(let y=0,i0=F0.length;y<i0;y++)if(l0=F0[y],X.format!==Ke)if(B0!==null)if(m0){if(M)if(X.layerUpdates.size>0){let T0=pH(l0.width,l0.height,X.format,X.type);for(let p0 of X.layerUpdates){let w0=l0.data.subarray(p0*T0/l0.data.BYTES_PER_ELEMENT,(p0+1)*T0/l0.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,p0,l0.width,l0.height,1,B0,w0)}X.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,0,l0.width,l0.height,c0.depth,B0,l0.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,y,L0,l0.width,l0.height,c0.depth,0,l0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else m0?M&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,y,0,0,0,l0.width,l0.height,c0.depth,B0,A0,l0.data):e.texImage3D(t.TEXTURE_2D_ARRAY,y,L0,l0.width,l0.height,c0.depth,0,B0,A0,l0.data)}else{m0&&Y0&&e.texStorage2D(t.TEXTURE_2D,P0,L0,F0[0].width,F0[0].height);for(let y=0,i0=F0.length;y<i0;y++)l0=F0[y],X.format!==Ke?B0!==null?m0?M&&e.compressedTexSubImage2D(t.TEXTURE_2D,y,0,0,l0.width,l0.height,B0,l0.data):e.compressedTexImage2D(t.TEXTURE_2D,y,L0,l0.width,l0.height,0,l0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):m0?M&&e.texSubImage2D(t.TEXTURE_2D,y,0,0,l0.width,l0.height,B0,A0,l0.data):e.texImage2D(t.TEXTURE_2D,y,L0,l0.width,l0.height,0,B0,A0,l0.data)}else if(X.isDataArrayTexture)if(m0){if(Y0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,P0,L0,c0.width,c0.height,c0.depth),M)if(X.layerUpdates.size>0){let y=pH(c0.width,c0.height,X.format,X.type);for(let i0 of X.layerUpdates){let T0=c0.data.subarray(i0*y/c0.data.BYTES_PER_ELEMENT,(i0+1)*y/c0.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,i0,c0.width,c0.height,1,B0,A0,T0)}X.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,c0.width,c0.height,c0.depth,B0,A0,c0.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,L0,c0.width,c0.height,c0.depth,0,B0,A0,c0.data);else if(X.isData3DTexture)m0?(Y0&&e.texStorage3D(t.TEXTURE_3D,P0,L0,c0.width,c0.height,c0.depth),M&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,c0.width,c0.height,c0.depth,B0,A0,c0.data)):e.texImage3D(t.TEXTURE_3D,0,L0,c0.width,c0.height,c0.depth,0,B0,A0,c0.data);else if(X.isFramebufferTexture){if(Y0)if(m0)e.texStorage2D(t.TEXTURE_2D,P0,L0,c0.width,c0.height);else{let y=c0.width,i0=c0.height;for(let T0=0;T0<P0;T0++)e.texImage2D(t.TEXTURE_2D,T0,L0,y,i0,0,B0,A0,null),y>>=1,i0>>=1}}else if(F0.length>0){if(m0&&Y0){let y=X0(F0[0]);e.texStorage2D(t.TEXTURE_2D,P0,L0,y.width,y.height)}for(let y=0,i0=F0.length;y<i0;y++)l0=F0[y],m0?M&&e.texSubImage2D(t.TEXTURE_2D,y,0,0,B0,A0,l0):e.texImage2D(t.TEXTURE_2D,y,L0,B0,A0,l0);X.generateMipmaps=!1}else if(m0){if(Y0){let y=X0(c0);e.texStorage2D(t.TEXTURE_2D,P0,L0,y.width,y.height)}M&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,B0,A0,c0)}else e.texImage2D(t.TEXTURE_2D,0,L0,B0,A0,c0);A(X)&&l(e0),o0.__version=Q.version,X.onUpdate&&X.onUpdate(X)}L.__version=X.version}function z(L,X,V){if(X.image.length!==6)return;let e0=b0(L,X),a0=X.source;e.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+V);let Q=$.get(a0);if(a0.version!==Q.__version||e0===!0){e.activeTexture(t.TEXTURE0+V);let o0=iU.getPrimaries(iU.workingColorSpace),s0=X.colorSpace===P$?null:iU.getPrimaries(X.colorSpace),r0=X.colorSpace===P$||o0===s0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,X.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,X.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,r0);let k0=X.isCompressedTexture||X.image[0].isCompressedTexture,c0=X.image[0]&&X.image[0].isDataTexture,B0=[];for(let i0=0;i0<6;i0++)!k0&&!c0?B0[i0]=D(X.image[i0],!0,i.maxCubemapSize):B0[i0]=c0?X.image[i0].image:X.image[i0],B0[i0]=M0(X,B0[i0]);let A0=B0[0],L0=a.convert(X.format,X.colorSpace),l0=a.convert(X.type),F0=B(X.internalFormat,L0,l0,X.colorSpace),m0=X.isVideoTexture!==!0,Y0=Q.__version===void 0||e0===!0,M=a0.dataReady,P0=x(X,A0);t0(t.TEXTURE_CUBE_MAP,X);let y;if(k0){m0&&Y0&&e.texStorage2D(t.TEXTURE_CUBE_MAP,P0,F0,A0.width,A0.height);for(let i0=0;i0<6;i0++){y=B0[i0].mipmaps;for(let T0=0;T0<y.length;T0++){let p0=y[T0];X.format!==Ke?L0!==null?m0?M&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0,0,0,p0.width,p0.height,L0,p0.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0,F0,p0.width,p0.height,0,p0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):m0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0,0,0,p0.width,p0.height,L0,l0,p0.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0,F0,p0.width,p0.height,0,L0,l0,p0.data)}}}else{if(y=X.mipmaps,m0&&Y0){y.length>0&&P0++;let i0=X0(B0[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,P0,F0,i0.width,i0.height)}for(let i0=0;i0<6;i0++)if(c0){m0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,0,0,B0[i0].width,B0[i0].height,L0,l0,B0[i0].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,F0,B0[i0].width,B0[i0].height,0,L0,l0,B0[i0].data);for(let T0=0;T0<y.length;T0++){let w0=y[T0].image[i0].image;m0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0+1,0,0,w0.width,w0.height,L0,l0,w0.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0+1,F0,w0.width,w0.height,0,L0,l0,w0.data)}}else{m0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,0,0,L0,l0,B0[i0]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,F0,L0,l0,B0[i0]);for(let T0=0;T0<y.length;T0++){let p0=y[T0];m0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0+1,0,0,L0,l0,p0.image[i0]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,T0+1,F0,L0,l0,p0.image[i0])}}}A(X)&&l(t.TEXTURE_CUBE_MAP),Q.__version=a0.version,X.onUpdate&&X.onUpdate(X)}L.__version=X.version}function I0(L,X,V,e0,a0,Q){let o0=a.convert(V.format,V.colorSpace),s0=a.convert(V.type),r0=B(V.internalFormat,o0,s0,V.colorSpace),k0=$.get(X),c0=$.get(V);if(c0.__renderTarget=X,!k0.__hasExternalTextures){let B0=Math.max(1,X.width>>Q),A0=Math.max(1,X.height>>Q);a0===t.TEXTURE_3D||a0===t.TEXTURE_2D_ARRAY?e.texImage3D(a0,Q,r0,B0,A0,X.depth,0,o0,s0,null):e.texImage2D(a0,Q,r0,B0,A0,0,o0,s0,null)}e.bindFramebuffer(t.FRAMEBUFFER,L),x0(X)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,e0,a0,c0.__webglTexture,0,n0(X)):(a0===t.TEXTURE_2D||a0>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&a0<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,e0,a0,c0.__webglTexture,Q),e.bindFramebuffer(t.FRAMEBUFFER,null)}function J(L,X,V){if(t.bindRenderbuffer(t.RENDERBUFFER,L),X.depthBuffer){let e0=X.depthTexture,a0=e0&&e0.isDepthTexture?e0.type:null,Q=b(X.stencilBuffer,a0),o0=X.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,s0=n0(X);x0(X)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,s0,Q,X.width,X.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,s0,Q,X.width,X.height):t.renderbufferStorage(t.RENDERBUFFER,Q,X.width,X.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,o0,t.RENDERBUFFER,L)}else{let e0=X.textures;for(let a0=0;a0<e0.length;a0++){let Q=e0[a0],o0=a.convert(Q.format,Q.colorSpace),s0=a.convert(Q.type),r0=B(Q.internalFormat,o0,s0,Q.colorSpace),k0=n0(X);V&&x0(X)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,k0,r0,X.width,X.height):x0(X)?s.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,k0,r0,X.width,X.height):t.renderbufferStorage(t.RENDERBUFFER,r0,X.width,X.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function U0(L,X){if(X&&X.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,L),!(X.depthTexture&&X.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let e0=$.get(X.depthTexture);e0.__renderTarget=X,(!e0.__webglTexture||X.depthTexture.image.width!==X.width||X.depthTexture.image.height!==X.height)&&(X.depthTexture.image.width=X.width,X.depthTexture.image.height=X.height,X.depthTexture.needsUpdate=!0),E(X.depthTexture,0);let a0=e0.__webglTexture,Q=n0(X);if(X.depthTexture.format===gi)x0(X)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,a0,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,a0,0);else if(X.depthTexture.format===Wi)x0(X)?s.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,a0,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,a0,0);else throw new Error("Unknown depthTexture format")}function N(L){let X=$.get(L),V=L.isWebGLCubeRenderTarget===!0;if(X.__boundDepthTexture!==L.depthTexture){let e0=L.depthTexture;if(X.__depthDisposeCallback&&X.__depthDisposeCallback(),e0){let a0=()=>{delete X.__boundDepthTexture,delete X.__depthDisposeCallback,e0.removeEventListener("dispose",a0)};e0.addEventListener("dispose",a0),X.__depthDisposeCallback=a0}X.__boundDepthTexture=e0}if(L.depthTexture&&!X.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");U0(X.__webglFramebuffer,L)}else if(V){X.__webglDepthbuffer=[];for(let e0=0;e0<6;e0++)if(e.bindFramebuffer(t.FRAMEBUFFER,X.__webglFramebuffer[e0]),X.__webglDepthbuffer[e0]===void 0)X.__webglDepthbuffer[e0]=t.createRenderbuffer(),J(X.__webglDepthbuffer[e0],L,!1);else{let a0=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=X.__webglDepthbuffer[e0];t.bindRenderbuffer(t.RENDERBUFFER,Q),t.framebufferRenderbuffer(t.FRAMEBUFFER,a0,t.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(t.FRAMEBUFFER,X.__webglFramebuffer),X.__webglDepthbuffer===void 0)X.__webglDepthbuffer=t.createRenderbuffer(),J(X.__webglDepthbuffer,L,!1);else{let e0=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,a0=X.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,a0),t.framebufferRenderbuffer(t.FRAMEBUFFER,e0,t.RENDERBUFFER,a0)}e.bindFramebuffer(t.FRAMEBUFFER,null)}function _0(L,X,V){let e0=$.get(L);X!==void 0&&I0(e0.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&N(L)}function d0(L){let X=L.texture,V=$.get(L),e0=$.get(X);L.addEventListener("dispose",K);let a0=L.textures,Q=L.isWebGLCubeRenderTarget===!0,o0=a0.length>1;if(o0||(e0.__webglTexture===void 0&&(e0.__webglTexture=t.createTexture()),e0.__version=X.version,_.memory.textures++),Q){V.__webglFramebuffer=[];for(let s0=0;s0<6;s0++)if(X.mipmaps&&X.mipmaps.length>0){V.__webglFramebuffer[s0]=[];for(let r0=0;r0<X.mipmaps.length;r0++)V.__webglFramebuffer[s0][r0]=t.createFramebuffer()}else V.__webglFramebuffer[s0]=t.createFramebuffer()}else{if(X.mipmaps&&X.mipmaps.length>0){V.__webglFramebuffer=[];for(let s0=0;s0<X.mipmaps.length;s0++)V.__webglFramebuffer[s0]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(o0)for(let s0=0,r0=a0.length;s0<r0;s0++){let k0=$.get(a0[s0]);k0.__webglTexture===void 0&&(k0.__webglTexture=t.createTexture(),_.memory.textures++)}if(L.samples>0&&x0(L)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let s0=0;s0<a0.length;s0++){let r0=a0[s0];V.__webglColorRenderbuffer[s0]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[s0]);let k0=a.convert(r0.format,r0.colorSpace),c0=a.convert(r0.type),B0=B(r0.internalFormat,k0,c0,r0.colorSpace,L.isXRRenderTarget===!0),A0=n0(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,A0,B0,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+s0,t.RENDERBUFFER,V.__webglColorRenderbuffer[s0])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),J(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Q){e.bindTexture(t.TEXTURE_CUBE_MAP,e0.__webglTexture),t0(t.TEXTURE_CUBE_MAP,X);for(let s0=0;s0<6;s0++)if(X.mipmaps&&X.mipmaps.length>0)for(let r0=0;r0<X.mipmaps.length;r0++)I0(V.__webglFramebuffer[s0][r0],L,X,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+s0,r0);else I0(V.__webglFramebuffer[s0],L,X,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+s0,0);A(X)&&l(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(o0){for(let s0=0,r0=a0.length;s0<r0;s0++){let k0=a0[s0],c0=$.get(k0);e.bindTexture(t.TEXTURE_2D,c0.__webglTexture),t0(t.TEXTURE_2D,k0),I0(V.__webglFramebuffer,L,k0,t.COLOR_ATTACHMENT0+s0,t.TEXTURE_2D,0),A(k0)&&l(t.TEXTURE_2D)}e.unbindTexture()}else{let s0=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(s0=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(s0,e0.__webglTexture),t0(s0,X),X.mipmaps&&X.mipmaps.length>0)for(let r0=0;r0<X.mipmaps.length;r0++)I0(V.__webglFramebuffer[r0],L,X,t.COLOR_ATTACHMENT0,s0,r0);else I0(V.__webglFramebuffer,L,X,t.COLOR_ATTACHMENT0,s0,0);A(X)&&l(s0),e.unbindTexture()}L.depthBuffer&&N(L)}function h0(L){let X=L.textures;for(let V=0,e0=X.length;V<e0;V++){let a0=X[V];if(A(a0)){let Q=T(L),o0=$.get(a0).__webglTexture;e.bindTexture(Q,o0),l(Q),e.unbindTexture()}}}let H0=[],R=[];function g0(L){if(L.samples>0){if(x0(L)===!1){let X=L.textures,V=L.width,e0=L.height,a0=t.COLOR_BUFFER_BIT,Q=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,o0=$.get(L),s0=X.length>1;if(s0)for(let r0=0;r0<X.length;r0++)e.bindFramebuffer(t.FRAMEBUFFER,o0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+r0,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,o0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+r0,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,o0.__webglMultisampledFramebuffer),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,o0.__webglFramebuffer);for(let r0=0;r0<X.length;r0++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(a0|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(a0|=t.STENCIL_BUFFER_BIT)),s0){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,o0.__webglColorRenderbuffer[r0]);let k0=$.get(X[r0]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,k0,0)}t.blitFramebuffer(0,0,V,e0,0,0,V,e0,a0,t.NEAREST),c===!0&&(H0.length=0,R.length=0,H0.push(t.COLOR_ATTACHMENT0+r0),L.depthBuffer&&L.resolveDepthBuffer===!1&&(H0.push(Q),R.push(Q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,R)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,H0))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),s0)for(let r0=0;r0<X.length;r0++){e.bindFramebuffer(t.FRAMEBUFFER,o0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+r0,t.RENDERBUFFER,o0.__webglColorRenderbuffer[r0]);let k0=$.get(X[r0]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,o0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+r0,t.TEXTURE_2D,k0,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,o0.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let X=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[X])}}}function n0(L){return Math.min(i.maxSamples,L.samples)}function x0(L){let X=$.get(L);return L.samples>0&&U.has("WEBGL_multisampled_render_to_texture")===!0&&X.__useRenderToTexture!==!1}function S0(L){let X=_.render.frame;n.get(L)!==X&&(n.set(L,X),L.update())}function M0(L,X){let V=L.colorSpace,e0=L.format,a0=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==ie&&V!==P$&&(iU.getTransfer(V)===lU?(e0!==Ke||a0!==qe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),X}function X0(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(o.width=L.naturalWidth||L.width,o.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(o.width=L.displayWidth,o.height=L.displayHeight):(o.width=L.width,o.height=L.height),o}this.allocateTextureUnit=m,this.resetTextureUnits=G,this.setTexture2D=E,this.setTexture2DArray=k,this.setTexture3D=u,this.setTextureCube=g,this.rebindTextures=_0,this.setupRenderTarget=d0,this.updateRenderTargetMipmap=h0,this.updateMultisampleRenderTarget=g0,this.setupDepthRenderbuffer=N,this.setupFrameBufferTexture=I0,this.useMultisampledRTT=x0}function jT(t,U){function e($,i=P$){let a,_=iU.getTransfer(i);if($===qe)return t.UNSIGNED_BYTE;if($===En)return t.UNSIGNED_SHORT_4_4_4_4;if($===Mn)return t.UNSIGNED_SHORT_5_5_5_1;if($===yH)return t.UNSIGNED_INT_5_9_9_9_REV;if($===YH)return t.BYTE;if($===vH)return t.SHORT;if($===Va)return t.UNSIGNED_SHORT;if($===Qn)return t.INT;if($===Y$)return t.UNSIGNED_INT;if($===ct)return t.FLOAT;if($===ii)return t.HALF_FLOAT;if($===zH)return t.ALPHA;if($===U4)return t.RGB;if($===Ke)return t.RGBA;if($===e4)return t.LUMINANCE;if($===t4)return t.LUMINANCE_ALPHA;if($===gi)return t.DEPTH_COMPONENT;if($===Wi)return t.DEPTH_STENCIL;if($===c_)return t.RED;if($===Wn)return t.RED_INTEGER;if($===$4)return t.RG;if($===wn)return t.RG_INTEGER;if($===Vn)return t.RGBA_INTEGER;if($===ns||$===ds||$===rs||$===Hs)if(_===lU)if(a=U.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if($===ns)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===ds)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===rs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===Hs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=U.get("WEBGL_compressed_texture_s3tc"),a!==null){if($===ns)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===ds)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===rs)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===Hs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===So||$===Xo||$===Go||$===fo)if(a=U.get("WEBGL_compressed_texture_pvrtc"),a!==null){if($===So)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===Xo)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===Go)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===fo)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===Lo||$===mo||$===Co)if(a=U.get("WEBGL_compressed_texture_etc"),a!==null){if($===Lo||$===mo)return _===lU?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if($===Co)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===ko||$===Fo||$===go||$===Ro||$===uo||$===Jo||$===Qo||$===Eo||$===Mo||$===Wo||$===wo||$===Vo||$===qo||$===jo)if(a=U.get("WEBGL_compressed_texture_astc"),a!==null){if($===ko)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===Fo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===go)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===Ro)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===uo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===Jo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===Qo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===Eo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===Mo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===Wo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===wo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===Vo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===qo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===jo)return _===lU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===ls||$===Zo||$===No)if(a=U.get("EXT_texture_compression_bptc"),a!==null){if($===ls)return _===lU?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===Zo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===No)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===i4||$===Yo||$===vo||$===yo)if(a=U.get("EXT_texture_compression_rgtc"),a!==null){if($===ls)return a.COMPRESSED_RED_RGTC1_EXT;if($===Yo)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===vo)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===yo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return $===Mi?t.UNSIGNED_INT_24_8:t[$]!==void 0?t[$]:null}return{convert:e}}var rn=class extends EU{constructor(U=[]){super(),this.isArrayCamera=!0,this.cameras=U}},SU=class extends sU{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZT={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new SU,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new SU,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new SU,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(U){return this._targetRay!==null&&this._targetRay.dispatchEvent(U),this._grip!==null&&this._grip.dispatchEvent(U),this._hand!==null&&this._hand.dispatchEvent(U),this}connect(U){if(U&&U.hand){let e=this._hand;if(e)for(let $ of U.hand.values())this._getHandJoint(e,$)}return this.dispatchEvent({type:"connected",data:U}),this}disconnect(U){return this.dispatchEvent({type:"disconnected",data:U}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(U,e,$){let i=null,a=null,_=null,s=this._targetRay,c=this._grip,o=this._hand;if(U&&e.session.visibilityState!=="visible-blurred"){if(o&&U.hand){_=!0;for(let D of U.hand.values()){let A=e.getJointPose(D,$),l=this._getHandJoint(o,D);A!==null&&(l.matrix.fromArray(A.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=A.radius),l.visible=A!==null}let n=o.joints["index-finger-tip"],r=o.joints["thumb-tip"],d=n.position.distanceTo(r.position),H=.02,h=.005;o.inputState.pinching&&d>H+h?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:U.handedness,target:this})):!o.inputState.pinching&&d<=H-h&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:U.handedness,target:this}))}else c!==null&&U.gripSpace&&(a=e.getPose(U.gripSpace,$),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));s!==null&&(i=e.getPose(U.targetRaySpace,$),i===null&&a!==null&&(i=a),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ZT)))}return s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),o!==null&&(o.visible=_!==null),this}_getHandJoint(U,e){if(U.joints[e.jointName]===void 0){let $=new SU;$.matrixAutoUpdate=!1,$.visible=!1,U.joints[e.jointName]=$,U.add($)}return U.joints[e.jointName]}},NT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YT=`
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

}`,Hn=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(U,e,$){if(this.texture===null){let i=new zU,a=U.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=$.depthNear||e.depthFar!=$.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(U){if(this.texture!==null&&this.mesh===null){let e=U.cameras[0].viewport,$=new MU({vertexShader:NT,fragmentShader:YT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j0(new Fe(20,20),$)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ln=class extends I${constructor(U,e){super();let $=this,i=null,a=1,_=null,s="local-floor",c=1,o=null,n=null,r=null,d=null,H=null,h=null,D=new Hn,A=e.getContextAttributes(),l=null,T=null,B=[],b=[],x=new K0,O=null,K=new EU;K.viewport=new tU;let P=new EU;P.viewport=new tU;let p=[K,P],I=new rn,S=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let z=B[W];return z===void 0&&(z=new Ea,B[W]=z),z.getTargetRaySpace()},this.getControllerGrip=function(W){let z=B[W];return z===void 0&&(z=new Ea,B[W]=z),z.getGripSpace()},this.getHand=function(W){let z=B[W];return z===void 0&&(z=new Ea,B[W]=z),z.getHandSpace()};function m(W){let z=b.indexOf(W.inputSource);if(z===-1)return;let I0=B[z];I0!==void 0&&(I0.update(W.inputSource,W.frame,o||_),I0.dispatchEvent({type:W.type,data:W.inputSource}))}function C(){i.removeEventListener("select",m),i.removeEventListener("selectstart",m),i.removeEventListener("selectend",m),i.removeEventListener("squeeze",m),i.removeEventListener("squeezestart",m),i.removeEventListener("squeezeend",m),i.removeEventListener("end",C),i.removeEventListener("inputsourceschange",E);for(let W=0;W<B.length;W++){let z=b[W];z!==null&&(b[W]=null,B[W].disconnect(z))}S=null,G=null,D.reset(),U.setRenderTarget(l),H=null,d=null,r=null,i=null,T=null,b0.stop(),$.isPresenting=!1,U.setPixelRatio(O),U.setSize(x.width,x.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){a=W,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||_},this.setReferenceSpace=function(W){o=W},this.getBaseLayer=function(){return d!==null?d:H},this.getBinding=function(){return r},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(l=U.getRenderTarget(),i.addEventListener("select",m),i.addEventListener("selectstart",m),i.addEventListener("selectend",m),i.addEventListener("squeeze",m),i.addEventListener("squeezestart",m),i.addEventListener("squeezeend",m),i.addEventListener("end",C),i.addEventListener("inputsourceschange",E),A.xrCompatible!==!0&&await e.makeXRCompatible(),O=U.getPixelRatio(),U.getSize(x),i.renderState.layers===void 0){let z={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};H=new XRWebGLLayer(i,e,z),i.updateRenderState({baseLayer:H}),U.setPixelRatio(1),U.setSize(H.framebufferWidth,H.framebufferHeight,!1),T=new nt(H.framebufferWidth,H.framebufferHeight,{format:Ke,type:qe,colorSpace:U.outputColorSpace,stencilBuffer:A.stencil})}else{let z=null,I0=null,J=null;A.depth&&(J=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=A.stencil?Wi:gi,I0=A.stencil?Mi:Y$);let U0={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:a};r=new XRWebGLBinding(i,e),d=r.createProjectionLayer(U0),i.updateRenderState({layers:[d]}),U.setPixelRatio(1),U.setSize(d.textureWidth,d.textureHeight,!1),T=new nt(d.textureWidth,d.textureHeight,{format:Ke,type:qe,depthTexture:new Zi(d.textureWidth,d.textureHeight,I0,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:A.stencil,colorSpace:U.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),o=null,_=await i.requestReferenceSpace(s),b0.setContext(i),b0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function E(W){for(let z=0;z<W.removed.length;z++){let I0=W.removed[z],J=b.indexOf(I0);J>=0&&(b[J]=null,B[J].disconnect(I0))}for(let z=0;z<W.added.length;z++){let I0=W.added[z],J=b.indexOf(I0);if(J===-1){for(let N=0;N<B.length;N++)if(N>=b.length){b.push(I0),J=N;break}else if(b[N]===null){b[N]=I0,J=N;break}if(J===-1)break}let U0=B[J];U0&&U0.connect(I0)}}let k=new F,u=new F;function g(W,z,I0){k.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(I0.matrixWorld);let J=k.distanceTo(u),U0=z.projectionMatrix.elements,N=I0.projectionMatrix.elements,_0=U0[14]/(U0[10]-1),d0=U0[14]/(U0[10]+1),h0=(U0[9]+1)/U0[5],H0=(U0[9]-1)/U0[5],R=(U0[8]-1)/U0[0],g0=(N[8]+1)/N[0],n0=_0*R,x0=_0*g0,S0=J/(-R+g0),M0=S0*-R;if(z.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(M0),W.translateZ(S0),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),U0[10]===-1)W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let X0=_0+S0,L=d0+S0,X=n0-M0,V=x0+(J-M0),e0=h0*d0/L*X0,a0=H0*d0/L*X0;W.projectionMatrix.makePerspective(X,V,e0,a0,X0,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function v(W,z){z===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(z.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let z=W.near,I0=W.far;D.texture!==null&&(D.depthNear>0&&(z=D.depthNear),D.depthFar>0&&(I0=D.depthFar)),I.near=P.near=K.near=z,I.far=P.far=K.far=I0,(S!==I.near||G!==I.far)&&(i.updateRenderState({depthNear:I.near,depthFar:I.far}),S=I.near,G=I.far),K.layers.mask=W.layers.mask|2,P.layers.mask=W.layers.mask|4,I.layers.mask=K.layers.mask|P.layers.mask;let J=W.parent,U0=I.cameras;v(I,J);for(let N=0;N<U0.length;N++)v(U0[N],J);U0.length===2?g(I,K,P):I.projectionMatrix.copy(K.projectionMatrix),j(W,I,J)};function j(W,z,I0){I0===null?W.matrix.copy(z.matrixWorld):(W.matrix.copy(I0.matrixWorld),W.matrix.invert(),W.matrix.multiply(z.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(z.projectionMatrix),W.projectionMatrixInverse.copy(z.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qi*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&H===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),H!==null&&H.fixedFoveation!==void 0&&(H.fixedFoveation=W)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(I)};let $0=null;function t0(W,z){if(n=z.getViewerPose(o||_),h=z,n!==null){let I0=n.views;H!==null&&(U.setRenderTargetFramebuffer(T,H.framebuffer),U.setRenderTarget(T));let J=!1;I0.length!==I.cameras.length&&(I.cameras.length=0,J=!0);for(let N=0;N<I0.length;N++){let _0=I0[N],d0=null;if(H!==null)d0=H.getViewport(_0);else{let H0=r.getViewSubImage(d,_0);d0=H0.viewport,N===0&&(U.setRenderTargetTextures(T,H0.colorTexture,d.ignoreDepthValues?void 0:H0.depthStencilTexture),U.setRenderTarget(T))}let h0=p[N];h0===void 0&&(h0=new EU,h0.layers.enable(N),h0.viewport=new tU,p[N]=h0),h0.matrix.fromArray(_0.transform.matrix),h0.matrix.decompose(h0.position,h0.quaternion,h0.scale),h0.projectionMatrix.fromArray(_0.projectionMatrix),h0.projectionMatrixInverse.copy(h0.projectionMatrix).invert(),h0.viewport.set(d0.x,d0.y,d0.width,d0.height),N===0&&(I.matrix.copy(h0.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),J===!0&&I.cameras.push(h0)}let U0=i.enabledFeatures;if(U0&&U0.includes("depth-sensing")){let N=r.getDepthInformation(I0[0]);N&&N.isValid&&N.texture&&D.init(U,N,i.renderState)}}for(let I0=0;I0<B.length;I0++){let J=b[I0],U0=B[I0];J!==null&&U0!==void 0&&U0.update(J,z,o||_)}$0&&$0(W,z),z.detectedPlanes&&$.dispatchEvent({type:"planesdetected",data:z}),h=null}let b0=new n4;b0.setAnimationLoop(t0),this.setAnimationLoop=function(W){$0=W},this.dispose=function(){}}},q$=new Ze,vT=new Z0;function yT(t,U){function e(A,l){A.matrixAutoUpdate===!0&&A.updateMatrix(),l.value.copy(A.matrix)}function $(A,l){l.color.getRGB(A.fogColor.value,o4(t)),l.isFog?(A.fogNear.value=l.near,A.fogFar.value=l.far):l.isFogExp2&&(A.fogDensity.value=l.density)}function i(A,l,T,B,b){l.isMeshBasicMaterial||l.isMeshLambertMaterial?a(A,l):l.isMeshToonMaterial?(a(A,l),r(A,l)):l.isMeshPhongMaterial?(a(A,l),n(A,l)):l.isMeshStandardMaterial?(a(A,l),d(A,l),l.isMeshPhysicalMaterial&&H(A,l,b)):l.isMeshMatcapMaterial?(a(A,l),h(A,l)):l.isMeshDepthMaterial?a(A,l):l.isMeshDistanceMaterial?(a(A,l),D(A,l)):l.isMeshNormalMaterial?a(A,l):l.isLineBasicMaterial?(_(A,l),l.isLineDashedMaterial&&s(A,l)):l.isPointsMaterial?c(A,l,T,B):l.isSpriteMaterial?o(A,l):l.isShadowMaterial?(A.color.value.copy(l.color),A.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(A,l){A.opacity.value=l.opacity,l.color&&A.diffuse.value.copy(l.color),l.emissive&&A.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(A.map.value=l.map,e(l.map,A.mapTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.bumpMap&&(A.bumpMap.value=l.bumpMap,e(l.bumpMap,A.bumpMapTransform),A.bumpScale.value=l.bumpScale,l.side===xe&&(A.bumpScale.value*=-1)),l.normalMap&&(A.normalMap.value=l.normalMap,e(l.normalMap,A.normalMapTransform),A.normalScale.value.copy(l.normalScale),l.side===xe&&A.normalScale.value.negate()),l.displacementMap&&(A.displacementMap.value=l.displacementMap,e(l.displacementMap,A.displacementMapTransform),A.displacementScale.value=l.displacementScale,A.displacementBias.value=l.displacementBias),l.emissiveMap&&(A.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,A.emissiveMapTransform)),l.specularMap&&(A.specularMap.value=l.specularMap,e(l.specularMap,A.specularMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest);let T=U.get(l),B=T.envMap,b=T.envMapRotation;B&&(A.envMap.value=B,q$.copy(b),q$.x*=-1,q$.y*=-1,q$.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(q$.y*=-1,q$.z*=-1),A.envMapRotation.value.setFromMatrix4(vT.makeRotationFromEuler(q$)),A.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,A.reflectivity.value=l.reflectivity,A.ior.value=l.ior,A.refractionRatio.value=l.refractionRatio),l.lightMap&&(A.lightMap.value=l.lightMap,A.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,A.lightMapTransform)),l.aoMap&&(A.aoMap.value=l.aoMap,A.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,A.aoMapTransform))}function _(A,l){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,l.map&&(A.map.value=l.map,e(l.map,A.mapTransform))}function s(A,l){A.dashSize.value=l.dashSize,A.totalSize.value=l.dashSize+l.gapSize,A.scale.value=l.scale}function c(A,l,T,B){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,A.size.value=l.size*T,A.scale.value=B*.5,l.map&&(A.map.value=l.map,e(l.map,A.uvTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest)}function o(A,l){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,A.rotation.value=l.rotation,l.map&&(A.map.value=l.map,e(l.map,A.mapTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest)}function n(A,l){A.specular.value.copy(l.specular),A.shininess.value=Math.max(l.shininess,1e-4)}function r(A,l){l.gradientMap&&(A.gradientMap.value=l.gradientMap)}function d(A,l){A.metalness.value=l.metalness,l.metalnessMap&&(A.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,A.metalnessMapTransform)),A.roughness.value=l.roughness,l.roughnessMap&&(A.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,A.roughnessMapTransform)),l.envMap&&(A.envMapIntensity.value=l.envMapIntensity)}function H(A,l,T){A.ior.value=l.ior,l.sheen>0&&(A.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),A.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(A.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,A.sheenColorMapTransform)),l.sheenRoughnessMap&&(A.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,A.sheenRoughnessMapTransform))),l.clearcoat>0&&(A.clearcoat.value=l.clearcoat,A.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(A.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,A.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(A.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===xe&&A.clearcoatNormalScale.value.negate())),l.dispersion>0&&(A.dispersion.value=l.dispersion),l.iridescence>0&&(A.iridescence.value=l.iridescence,A.iridescenceIOR.value=l.iridescenceIOR,A.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(A.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,A.iridescenceMapTransform)),l.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),l.transmission>0&&(A.transmission.value=l.transmission,A.transmissionSamplerMap.value=T.texture,A.transmissionSamplerSize.value.set(T.width,T.height),l.transmissionMap&&(A.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,A.transmissionMapTransform)),A.thickness.value=l.thickness,l.thicknessMap&&(A.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=l.attenuationDistance,A.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(A.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(A.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=l.specularIntensity,A.specularColor.value.copy(l.specularColor),l.specularColorMap&&(A.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,A.specularColorMapTransform)),l.specularIntensityMap&&(A.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,A.specularIntensityMapTransform))}function h(A,l){l.matcap&&(A.matcap.value=l.matcap)}function D(A,l){let T=U.get(l).light;A.referencePosition.value.setFromMatrixPosition(T.matrixWorld),A.nearDistance.value=T.shadow.camera.near,A.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:i}}function zT(t,U,e,$){let i={},a={},_=[],s=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,B){let b=B.program;$.uniformBlockBinding(T,b)}function o(T,B){let b=i[T.id];b===void 0&&(h(T),b=n(T),i[T.id]=b,T.addEventListener("dispose",A));let x=B.program;$.updateUBOMapping(T,x);let O=U.render.frame;a[T.id]!==O&&(d(T),a[T.id]=O)}function n(T){let B=r();T.__bindingPointIndex=B;let b=t.createBuffer(),x=T.__size,O=T.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,x,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,B,b),b}function r(){for(let T=0;T<s;T++)if(_.indexOf(T)===-1)return _.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){let B=i[T.id],b=T.uniforms,x=T.__cache;t.bindBuffer(t.UNIFORM_BUFFER,B);for(let O=0,K=b.length;O<K;O++){let P=Array.isArray(b[O])?b[O]:[b[O]];for(let p=0,I=P.length;p<I;p++){let S=P[p];if(H(S,O,p,x)===!0){let G=S.__offset,m=Array.isArray(S.value)?S.value:[S.value],C=0;for(let E=0;E<m.length;E++){let k=m[E],u=D(k);typeof k=="number"||typeof k=="boolean"?(S.__data[0]=k,t.bufferSubData(t.UNIFORM_BUFFER,G+C,S.__data)):k.isMatrix3?(S.__data[0]=k.elements[0],S.__data[1]=k.elements[1],S.__data[2]=k.elements[2],S.__data[3]=0,S.__data[4]=k.elements[3],S.__data[5]=k.elements[4],S.__data[6]=k.elements[5],S.__data[7]=0,S.__data[8]=k.elements[6],S.__data[9]=k.elements[7],S.__data[10]=k.elements[8],S.__data[11]=0):(k.toArray(S.__data,C),C+=u.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,G,S.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function H(T,B,b,x){let O=T.value,K=B+"_"+b;if(x[K]===void 0)return typeof O=="number"||typeof O=="boolean"?x[K]=O:x[K]=O.clone(),!0;{let P=x[K];if(typeof O=="number"||typeof O=="boolean"){if(P!==O)return x[K]=O,!0}else if(P.equals(O)===!1)return P.copy(O),!0}return!1}function h(T){let B=T.uniforms,b=0,x=16;for(let K=0,P=B.length;K<P;K++){let p=Array.isArray(B[K])?B[K]:[B[K]];for(let I=0,S=p.length;I<S;I++){let G=p[I],m=Array.isArray(G.value)?G.value:[G.value];for(let C=0,E=m.length;C<E;C++){let k=m[C],u=D(k),g=b%x,v=g%u.boundary,j=g+v;b+=v,j!==0&&x-j<u.storage&&(b+=x-j),G.__data=new Float32Array(u.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=u.storage}}}let O=b%x;return O>0&&(b+=x-O),T.__size=b,T.__cache={},this}function D(T){let B={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(B.boundary=4,B.storage=4):T.isVector2?(B.boundary=8,B.storage=8):T.isVector3||T.isColor?(B.boundary=16,B.storage=12):T.isVector4?(B.boundary=16,B.storage=16):T.isMatrix3?(B.boundary=48,B.storage=48):T.isMatrix4?(B.boundary=64,B.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),B}function A(T){let B=T.target;B.removeEventListener("dispose",A);let b=_.indexOf(B.__bindingPointIndex);_.splice(b,1),t.deleteBuffer(i[B.id]),delete i[B.id],delete a[B.id]}function l(){for(let T in i)t.deleteBuffer(i[T]);_=[],i={},a={}}return{bind:c,update:o,dispose:l}}var Os=class{constructor(U={}){let{canvas:e=$b(),context:$=null,depth:i=!0,stencil:a=!1,alpha:_=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:n="default",failIfMajorPerformanceCaveat:r=!1,reverseDepthBuffer:d=!1}=U;this.isWebGLRenderer=!0;let H;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");H=$.getContextAttributes().alpha}else H=_;let h=new Uint32Array(4),D=new Int32Array(4),A=null,l=null,T=[],B=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=RU,this.toneMapping=p$,this.toneMappingExposure=1;let b=this,x=!1,O=0,K=0,P=null,p=-1,I=null,S=new tU,G=new tU,m=null,C=new C0(0),E=0,k=e.width,u=e.height,g=1,v=null,j=null,$0=new tU(0,0,k,u),t0=new tU(0,0,k,u),b0=!1,W=new Na,z=!1,I0=!1,J=new Z0,U0=new Z0,N=new F,_0=new tU,d0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},h0=!1;function H0(){return P===null?g:1}let R=$;function g0(f,w){return e.getContext(f,w)}try{let f={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:n,failIfMajorPerformanceCaveat:r};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",i0,!1),e.addEventListener("webglcontextrestored",T0,!1),e.addEventListener("webglcontextcreationerror",p0,!1),R===null){let w="webgl2";if(R=g0(w,f),R===null)throw g0(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(f){throw console.error("THREE.WebGLRenderer: "+f.message),f}let n0,x0,S0,M0,X0,L,X,V,e0,a0,Q,o0,s0,r0,k0,c0,B0,A0,L0,l0,F0,m0,Y0,M;function P0(){n0=new hP(R),n0.init(),m0=new jT(R,n0),x0=new oP(R,n0,U,m0),S0=new wT(R,n0),x0.reverseDepthBuffer&&d&&S0.buffers.depth.setReversed(!0),M0=new DP(R),X0=new LT,L=new qT(R,n0,S0,X0,x0,m0,M0),X=new dP(b),V=new lP(b),e0=new Kb(R),Y0=new sP(R,e0),a0=new AP(R,e0,M0,Y0),Q=new TP(R,a0,e0,M0),L0=new PP(R,x0,L),c0=new nP(X0),o0=new fT(b,X,V,n0,x0,Y0,c0),s0=new yT(b,X0),r0=new CT,k0=new JT(n0),A0=new _P(b,X,V,S0,Q,H,c),B0=new MT(b,Q,x0),M=new zT(R,M0,x0,S0),l0=new cP(R,n0,M0),F0=new bP(R,n0,M0),M0.programs=o0.programs,b.capabilities=x0,b.extensions=n0,b.properties=X0,b.renderLists=r0,b.shadowMap=B0,b.state=S0,b.info=M0}P0();let y=new ln(b,R);this.xr=y,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let f=n0.get("WEBGL_lose_context");f&&f.loseContext()},this.forceContextRestore=function(){let f=n0.get("WEBGL_lose_context");f&&f.restoreContext()},this.getPixelRatio=function(){return g},this.setPixelRatio=function(f){f!==void 0&&(g=f,this.setSize(k,u,!1))},this.getSize=function(f){return f.set(k,u)},this.setSize=function(f,w,Z=!0){if(y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=f,u=w,e.width=Math.floor(f*g),e.height=Math.floor(w*g),Z===!0&&(e.style.width=f+"px",e.style.height=w+"px"),this.setViewport(0,0,f,w)},this.getDrawingBufferSize=function(f){return f.set(k*g,u*g).floor()},this.setDrawingBufferSize=function(f,w,Z){k=f,u=w,g=Z,e.width=Math.floor(f*Z),e.height=Math.floor(w*Z),this.setViewport(0,0,f,w)},this.getCurrentViewport=function(f){return f.copy(S)},this.getViewport=function(f){return f.copy($0)},this.setViewport=function(f,w,Z,Y){f.isVector4?$0.set(f.x,f.y,f.z,f.w):$0.set(f,w,Z,Y),S0.viewport(S.copy($0).multiplyScalar(g).round())},this.getScissor=function(f){return f.copy(t0)},this.setScissor=function(f,w,Z,Y){f.isVector4?t0.set(f.x,f.y,f.z,f.w):t0.set(f,w,Z,Y),S0.scissor(G.copy(t0).multiplyScalar(g).round())},this.getScissorTest=function(){return b0},this.setScissorTest=function(f){S0.setScissorTest(b0=f)},this.setOpaqueSort=function(f){v=f},this.setTransparentSort=function(f){j=f},this.getClearColor=function(f){return f.copy(A0.getClearColor())},this.setClearColor=function(){A0.setClearColor.apply(A0,arguments)},this.getClearAlpha=function(){return A0.getClearAlpha()},this.setClearAlpha=function(){A0.setClearAlpha.apply(A0,arguments)},this.clear=function(f=!0,w=!0,Z=!0){let Y=0;if(f){let q=!1;if(P!==null){let D0=P.texture.format;q=D0===Vn||D0===wn||D0===Wn}if(q){let D0=P.texture.type,f0=D0===qe||D0===Y$||D0===Va||D0===Mi||D0===En||D0===Mn,u0=A0.getClearColor(),J0=A0.getClearAlpha(),N0=u0.r,y0=u0.g,Q0=u0.b;f0?(h[0]=N0,h[1]=y0,h[2]=Q0,h[3]=J0,R.clearBufferuiv(R.COLOR,0,h)):(D[0]=N0,D[1]=y0,D[2]=Q0,D[3]=J0,R.clearBufferiv(R.COLOR,0,D))}else Y|=R.COLOR_BUFFER_BIT}w&&(Y|=R.DEPTH_BUFFER_BIT),Z&&(Y|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",i0,!1),e.removeEventListener("webglcontextrestored",T0,!1),e.removeEventListener("webglcontextcreationerror",p0,!1),r0.dispose(),k0.dispose(),X0.dispose(),X.dispose(),V.dispose(),Q.dispose(),Y0.dispose(),M.dispose(),o0.dispose(),y.dispose(),y.removeEventListener("sessionstart",Q$),y.removeEventListener("sessionend",Ia),Ie.stop()};function i0(f){f.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),x=!0}function T0(){console.log("THREE.WebGLRenderer: Context Restored."),x=!1;let f=M0.autoReset,w=B0.enabled,Z=B0.autoUpdate,Y=B0.needsUpdate,q=B0.type;P0(),M0.autoReset=f,B0.enabled=w,B0.autoUpdate=Z,B0.needsUpdate=Y,B0.type=q}function p0(f){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function w0(f){let w=f.target;w.removeEventListener("dispose",w0),KU(w)}function KU(f){qU(f),X0.remove(f)}function qU(f){let w=X0.get(f).programs;w!==void 0&&(w.forEach(function(Z){o0.releaseProgram(Z)}),f.isShaderMaterial&&o0.releaseShaderCache(f))}this.renderBufferDirect=function(f,w,Z,Y,q,D0){w===null&&(w=d0);let f0=q.isMesh&&q.matrixWorld.determinant()<0,u0=tt(f,w,Z,Y,q);S0.setMaterial(Y,f0);let J0=Z.index,N0=1;if(Y.wireframe===!0){if(J0=a0.getWireframeAttribute(Z),J0===void 0)return;N0=2}let y0=Z.drawRange,Q0=Z.attributes.position,_U=y0.start*N0,bU=(y0.start+y0.count)*N0;D0!==null&&(_U=Math.max(_U,D0.start*N0),bU=Math.min(bU,(D0.start+D0.count)*N0)),J0!==null?(_U=Math.max(_U,0),bU=Math.min(bU,J0.count)):Q0!=null&&(_U=Math.max(_U,0),bU=Math.min(bU,Q0.count));let BU=bU-_U;if(BU<0||BU===1/0)return;Y0.setup(q,Y,u0,Z,J0);let Oe,oU=l0;if(J0!==null&&(Oe=e0.get(J0),oU=F0,oU.setIndex(Oe)),q.isMesh)Y.wireframe===!0?(S0.setLineWidth(Y.wireframeLinewidth*H0()),oU.setMode(R.LINES)):oU.setMode(R.TRIANGLES);else if(q.isLine){let E0=Y.linewidth;E0===void 0&&(E0=1),S0.setLineWidth(E0*H0()),q.isLineSegments?oU.setMode(R.LINES):q.isLineLoop?oU.setMode(R.LINE_LOOP):oU.setMode(R.LINE_STRIP)}else q.isPoints?oU.setMode(R.POINTS):q.isSprite&&oU.setMode(R.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)oU.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(n0.get("WEBGL_multi_draw"))oU.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let E0=q._multiDrawStarts,Rt=q._multiDrawCounts,nU=q._multiDrawCount,$t=J0?e0.get(J0).bytesPerElement:1,Ai=X0.get(Y).currentProgram.getUniforms();for(let Le=0;Le<nU;Le++)Ai.setValue(R,"_gl_DrawID",Le),oU.render(E0[Le]/$t,Rt[Le])}else if(q.isInstancedMesh)oU.renderInstances(_U,BU,q.count);else if(Z.isInstancedBufferGeometry){let E0=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Rt=Math.min(Z.instanceCount,E0);oU.renderInstances(_U,BU,Rt)}else oU.render(_U,BU)};function aU(f,w,Z){f.transparent===!0&&f.side===dU&&f.forceSinglePass===!1?(f.side=xe,f.needsUpdate=!0,QU(f,w,Z),f.side=Ot,f.needsUpdate=!0,QU(f,w,Z),f.side=dU):QU(f,w,Z)}this.compile=function(f,w,Z=null){Z===null&&(Z=f),l=k0.get(Z),l.init(w),B.push(l),Z.traverseVisible(function(q){q.isLight&&q.layers.test(w.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),f!==Z&&f.traverseVisible(function(q){q.isLight&&q.layers.test(w.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),l.setupLights();let Y=new Set;return f.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let D0=q.material;if(D0)if(Array.isArray(D0))for(let f0=0;f0<D0.length;f0++){let u0=D0[f0];aU(u0,Z,q),Y.add(u0)}else aU(D0,Z,q),Y.add(D0)}),B.pop(),l=null,Y},this.compileAsync=function(f,w,Z=null){let Y=this.compile(f,w,Z);return new Promise(q=>{function D0(){if(Y.forEach(function(f0){X0.get(f0).currentProgram.isReady()&&Y.delete(f0)}),Y.size===0){q(f);return}setTimeout(D0,10)}n0.get("KHR_parallel_shader_compile")!==null?D0():setTimeout(D0,10)})};let Be=null;function pe(f){Be&&Be(f)}function Q$(){Ie.stop()}function Ia(){Ie.start()}let Ie=new n4;Ie.setAnimationLoop(pe),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(f){Be=f,y.setAnimationLoop(f),f===null?Ie.stop():Ie.start()},y.addEventListener("sessionstart",Q$),y.addEventListener("sessionend",Ia),this.render=function(f,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(x===!0)return;if(f.matrixWorldAutoUpdate===!0&&f.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),y.enabled===!0&&y.isPresenting===!0&&(y.cameraAutoUpdate===!0&&y.updateCamera(w),w=y.getCamera()),f.isScene===!0&&f.onBeforeRender(b,f,w,P),l=k0.get(f,B.length),l.init(w),B.push(l),U0.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),W.setFromProjectionMatrix(U0),I0=this.localClippingEnabled,z=c0.init(this.clippingPlanes,I0),A=r0.get(f,T.length),A.init(),T.push(A),y.enabled===!0&&y.isPresenting===!0){let D0=b.xr.getDepthSensingMesh();D0!==null&&Oa(D0,w,-1/0,b.sortObjects)}Oa(f,w,0,b.sortObjects),A.finish(),b.sortObjects===!0&&A.sort(v,j),h0=y.enabled===!1||y.isPresenting===!1||y.hasDepthSensing()===!1,h0&&A0.addToRenderList(A,f),this.info.render.frame++,z===!0&&c0.beginShadows();let Z=l.state.shadowsArray;B0.render(Z,f,w),z===!0&&c0.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=A.opaque,q=A.transmissive;if(l.setupLights(),w.isArrayCamera){let D0=w.cameras;if(q.length>0)for(let f0=0,u0=D0.length;f0<u0;f0++){let J0=D0[f0];AU(Y,q,f,J0)}h0&&A0.render(f);for(let f0=0,u0=D0.length;f0<u0;f0++){let J0=D0[f0];G0(A,f,J0,J0.viewport)}}else q.length>0&&AU(Y,q,f,w),h0&&A0.render(f),G0(A,f,w);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),f.isScene===!0&&f.onAfterRender(b,f,w),Y0.resetDefaultState(),p=-1,I=null,B.pop(),B.length>0?(l=B[B.length-1],z===!0&&c0.setGlobalState(b.clippingPlanes,l.state.camera)):l=null,T.pop(),T.length>0?A=T[T.length-1]:A=null};function Oa(f,w,Z,Y){if(f.visible===!1)return;if(f.layers.test(w.layers)){if(f.isGroup)Z=f.renderOrder;else if(f.isLOD)f.autoUpdate===!0&&f.update(w);else if(f.isLight)l.pushLight(f),f.castShadow&&l.pushShadow(f);else if(f.isSprite){if(!f.frustumCulled||W.intersectsSprite(f)){Y&&_0.setFromMatrixPosition(f.matrixWorld).applyMatrix4(U0);let f0=Q.update(f),u0=f.material;u0.visible&&A.push(f,f0,u0,Z,_0.z,null)}}else if((f.isMesh||f.isLine||f.isPoints)&&(!f.frustumCulled||W.intersectsObject(f))){let f0=Q.update(f),u0=f.material;if(Y&&(f.boundingSphere!==void 0?(f.boundingSphere===null&&f.computeBoundingSphere(),_0.copy(f.boundingSphere.center)):(f0.boundingSphere===null&&f0.computeBoundingSphere(),_0.copy(f0.boundingSphere.center)),_0.applyMatrix4(f.matrixWorld).applyMatrix4(U0)),Array.isArray(u0)){let J0=f0.groups;for(let N0=0,y0=J0.length;N0<y0;N0++){let Q0=J0[N0],_U=u0[Q0.materialIndex];_U&&_U.visible&&A.push(f,f0,_U,Z,_0.z,Q0)}}else u0.visible&&A.push(f,f0,u0,Z,_0.z,null)}}let D0=f.children;for(let f0=0,u0=D0.length;f0<u0;f0++)Oa(D0[f0],w,Z,Y)}function G0(f,w,Z,Y){let q=f.opaque,D0=f.transmissive,f0=f.transparent;l.setupLightsView(Z),z===!0&&c0.setGlobalState(b.clippingPlanes,Z),Y&&S0.viewport(S.copy(Y)),q.length>0&&HU(q,w,Z),D0.length>0&&HU(D0,w,Z),f0.length>0&&HU(f0,w,Z),S0.buffers.depth.setTest(!0),S0.buffers.depth.setMask(!0),S0.buffers.color.setMask(!0),S0.setPolygonOffset(!1)}function AU(f,w,Z,Y){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[Y.id]===void 0&&(l.state.transmissionRenderTarget[Y.id]=new nt(1,1,{generateMipmaps:!0,type:n0.has("EXT_color_buffer_half_float")||n0.has("EXT_color_buffer_float")?ii:qe,minFilter:NU,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:iU.workingColorSpace}));let D0=l.state.transmissionRenderTarget[Y.id],f0=Y.viewport||S;D0.setSize(f0.z,f0.w);let u0=b.getRenderTarget();b.setRenderTarget(D0),b.getClearColor(C),E=b.getClearAlpha(),E<1&&b.setClearColor(16777215,.5),b.clear(),h0&&A0.render(Z);let J0=b.toneMapping;b.toneMapping=p$;let N0=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),l.setupLightsView(Y),z===!0&&c0.setGlobalState(b.clippingPlanes,Y),HU(f,Z,Y),L.updateMultisampleRenderTarget(D0),L.updateRenderTargetMipmap(D0),n0.has("WEBGL_multisampled_render_to_texture")===!1){let y0=!1;for(let Q0=0,_U=w.length;Q0<_U;Q0++){let bU=w[Q0],BU=bU.object,Oe=bU.geometry,oU=bU.material,E0=bU.group;if(oU.side===dU&&BU.layers.test(Y.layers)){let Rt=oU.side;oU.side=xe,oU.needsUpdate=!0,mU(BU,Z,Y,Oe,oU,E0),oU.side=Rt,oU.needsUpdate=!0,y0=!0}}y0===!0&&(L.updateMultisampleRenderTarget(D0),L.updateRenderTargetMipmap(D0))}b.setRenderTarget(u0),b.setClearColor(C,E),N0!==void 0&&(Y.viewport=N0),b.toneMapping=J0}function HU(f,w,Z){let Y=w.isScene===!0?w.overrideMaterial:null;for(let q=0,D0=f.length;q<D0;q++){let f0=f[q],u0=f0.object,J0=f0.geometry,N0=Y===null?f0.material:Y,y0=f0.group;u0.layers.test(Z.layers)&&mU(u0,w,Z,J0,N0,y0)}}function mU(f,w,Z,Y,q,D0){f.onBeforeRender(b,w,Z,Y,q,D0),f.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),q.onBeforeRender(b,w,Z,Y,f,D0),q.transparent===!0&&q.side===dU&&q.forceSinglePass===!1?(q.side=xe,q.needsUpdate=!0,b.renderBufferDirect(Z,w,Y,q,f,D0),q.side=Ot,q.needsUpdate=!0,b.renderBufferDirect(Z,w,Y,q,f,D0),q.side=dU):b.renderBufferDirect(Z,w,Y,q,f,D0),f.onAfterRender(b,w,Z,Y,q,D0)}function QU(f,w,Z){w.isScene!==!0&&(w=d0);let Y=X0.get(f),q=l.state.lights,D0=l.state.shadowsArray,f0=q.state.version,u0=o0.getParameters(f,q.state,D0,w,Z),J0=o0.getProgramCacheKey(u0),N0=Y.programs;Y.environment=f.isMeshStandardMaterial?w.environment:null,Y.fog=w.fog,Y.envMap=(f.isMeshStandardMaterial?V:X).get(f.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&f.envMap===null?w.environmentRotation:f.envMapRotation,N0===void 0&&(f.addEventListener("dispose",w0),N0=new Map,Y.programs=N0);let y0=N0.get(J0);if(y0!==void 0){if(Y.currentProgram===y0&&Y.lightsStateVersion===f0)return de(f,u0),y0}else u0.uniforms=o0.getUniforms(f),f.onBeforeCompile(u0,b),y0=o0.acquireProgram(u0,J0),N0.set(J0,y0),Y.uniforms=u0.uniforms;let Q0=Y.uniforms;return(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)&&(Q0.clippingPlanes=c0.uniform),de(f,u0),Y.needsLights=Ka(f),Y.lightsStateVersion=f0,Y.needsLights&&(Q0.ambientLightColor.value=q.state.ambient,Q0.lightProbe.value=q.state.probe,Q0.directionalLights.value=q.state.directional,Q0.directionalLightShadows.value=q.state.directionalShadow,Q0.spotLights.value=q.state.spot,Q0.spotLightShadows.value=q.state.spotShadow,Q0.rectAreaLights.value=q.state.rectArea,Q0.ltc_1.value=q.state.rectAreaLTC1,Q0.ltc_2.value=q.state.rectAreaLTC2,Q0.pointLights.value=q.state.point,Q0.pointLightShadows.value=q.state.pointShadow,Q0.hemisphereLights.value=q.state.hemi,Q0.directionalShadowMap.value=q.state.directionalShadowMap,Q0.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Q0.spotShadowMap.value=q.state.spotShadowMap,Q0.spotLightMatrix.value=q.state.spotLightMatrix,Q0.spotLightMap.value=q.state.spotLightMap,Q0.pointShadowMap.value=q.state.pointShadowMap,Q0.pointShadowMatrix.value=q.state.pointShadowMatrix),Y.currentProgram=y0,Y.uniformsList=null,y0}function yU(f){if(f.uniformsList===null){let w=f.currentProgram.getUniforms();f.uniformsList=ui.seqWithValue(w.seq,f.uniforms)}return f.uniformsList}function de(f,w){let Z=X0.get(f);Z.outputColorSpace=w.outputColorSpace,Z.batching=w.batching,Z.batchingColor=w.batchingColor,Z.instancing=w.instancing,Z.instancingColor=w.instancingColor,Z.instancingMorph=w.instancingMorph,Z.skinning=w.skinning,Z.morphTargets=w.morphTargets,Z.morphNormals=w.morphNormals,Z.morphColors=w.morphColors,Z.morphTargetsCount=w.morphTargetsCount,Z.numClippingPlanes=w.numClippingPlanes,Z.numIntersection=w.numClipIntersection,Z.vertexAlphas=w.vertexAlphas,Z.vertexTangents=w.vertexTangents,Z.toneMapping=w.toneMapping}function tt(f,w,Z,Y,q){w.isScene!==!0&&(w=d0),L.resetTextureUnits();let D0=w.fog,f0=Y.isMeshStandardMaterial?w.environment:null,u0=P===null?b.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ie,J0=(Y.isMeshStandardMaterial?V:X).get(Y.envMap||f0),N0=Y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,y0=!!Z.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Q0=!!Z.morphAttributes.position,_U=!!Z.morphAttributes.normal,bU=!!Z.morphAttributes.color,BU=p$;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(BU=b.toneMapping);let Oe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,oU=Oe!==void 0?Oe.length:0,E0=X0.get(Y),Rt=l.state.lights;if(z===!0&&(I0===!0||f!==I)){let we=f===I&&Y.id===p;c0.setState(Y,f,we)}let nU=!1;Y.version===E0.__version?(E0.needsLights&&E0.lightsStateVersion!==Rt.state.version||E0.outputColorSpace!==u0||q.isBatchedMesh&&E0.batching===!1||!q.isBatchedMesh&&E0.batching===!0||q.isBatchedMesh&&E0.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&E0.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&E0.instancing===!1||!q.isInstancedMesh&&E0.instancing===!0||q.isSkinnedMesh&&E0.skinning===!1||!q.isSkinnedMesh&&E0.skinning===!0||q.isInstancedMesh&&E0.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&E0.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&E0.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&E0.instancingMorph===!1&&q.morphTexture!==null||E0.envMap!==J0||Y.fog===!0&&E0.fog!==D0||E0.numClippingPlanes!==void 0&&(E0.numClippingPlanes!==c0.numPlanes||E0.numIntersection!==c0.numIntersection)||E0.vertexAlphas!==N0||E0.vertexTangents!==y0||E0.morphTargets!==Q0||E0.morphNormals!==_U||E0.morphColors!==bU||E0.toneMapping!==BU||E0.morphTargetsCount!==oU)&&(nU=!0):(nU=!0,E0.__version=Y.version);let $t=E0.currentProgram;nU===!0&&($t=QU(Y,w,q));let Ai=!1,Le=!1,xa=!1,pU=$t.getUniforms(),pt=E0.uniforms;if(S0.useProgram($t.program)&&(Ai=!0,Le=!0,xa=!0),Y.id!==p&&(p=Y.id,Le=!0),Ai||I!==f){S0.buffers.depth.getReversed()?(J.copy(f.projectionMatrix),ab(J),_b(J),pU.setValue(R,"projectionMatrix",J)):pU.setValue(R,"projectionMatrix",f.projectionMatrix),pU.setValue(R,"viewMatrix",f.matrixWorldInverse);let d$=pU.map.cameraPosition;d$!==void 0&&d$.setValue(R,N.setFromMatrixPosition(f.matrixWorld)),x0.logarithmicDepthBuffer&&pU.setValue(R,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&pU.setValue(R,"isOrthographic",f.isOrthographicCamera===!0),I!==f&&(I=f,Le=!0,xa=!0)}if(q.isSkinnedMesh){pU.setOptional(R,q,"bindMatrix"),pU.setOptional(R,q,"bindMatrixInverse");let we=q.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),pU.setValue(R,"boneTexture",we.boneTexture,L))}q.isBatchedMesh&&(pU.setOptional(R,q,"batchingTexture"),pU.setValue(R,"batchingTexture",q._matricesTexture,L),pU.setOptional(R,q,"batchingIdTexture"),pU.setValue(R,"batchingIdTexture",q._indirectTexture,L),pU.setOptional(R,q,"batchingColorTexture"),q._colorsTexture!==null&&pU.setValue(R,"batchingColorTexture",q._colorsTexture,L));let Sa=Z.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&L0.update(q,Z,$t),(Le||E0.receiveShadow!==q.receiveShadow)&&(E0.receiveShadow=q.receiveShadow,pU.setValue(R,"receiveShadow",q.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(pt.envMap.value=J0,pt.flipEnvMap.value=J0.isCubeTexture&&J0.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&w.environment!==null&&(pt.envMapIntensity.value=w.environmentIntensity),Le&&(pU.setValue(R,"toneMappingExposure",b.toneMappingExposure),E0.needsLights&&m_(pt,xa),D0&&Y.fog===!0&&s0.refreshFogUniforms(pt,D0),s0.refreshMaterialUniforms(pt,Y,g,u,l.state.transmissionRenderTarget[f.id]),ui.upload(R,yU(E0),pt,L)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ui.upload(R,yU(E0),pt,L),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&pU.setValue(R,"center",q.center),pU.setValue(R,"modelViewMatrix",q.modelViewMatrix),pU.setValue(R,"normalMatrix",q.normalMatrix),pU.setValue(R,"modelMatrix",q.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let we=Y.uniformsGroups;for(let d$=0,r$=we.length;d$<r$;d$++){let Tr=we[d$];M.update(Tr,$t),M.bind(Tr,$t)}}return $t}function m_(f,w){f.ambientLightColor.needsUpdate=w,f.lightProbe.needsUpdate=w,f.directionalLights.needsUpdate=w,f.directionalLightShadows.needsUpdate=w,f.pointLights.needsUpdate=w,f.pointLightShadows.needsUpdate=w,f.spotLights.needsUpdate=w,f.spotLightShadows.needsUpdate=w,f.rectAreaLights.needsUpdate=w,f.hemisphereLights.needsUpdate=w}function Ka(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(f,w,Z){X0.get(f.texture).__webglTexture=w,X0.get(f.depthTexture).__webglTexture=Z;let Y=X0.get(f);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=Z===void 0,Y.__autoAllocateDepthBuffer||n0.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(f,w){let Z=X0.get(f);Z.__webglFramebuffer=w,Z.__useDefaultFramebuffer=w===void 0},this.setRenderTarget=function(f,w=0,Z=0){P=f,O=w,K=Z;let Y=!0,q=null,D0=!1,f0=!1;if(f){let J0=X0.get(f);if(J0.__useDefaultFramebuffer!==void 0)S0.bindFramebuffer(R.FRAMEBUFFER,null),Y=!1;else if(J0.__webglFramebuffer===void 0)L.setupRenderTarget(f);else if(J0.__hasExternalTextures)L.rebindTextures(f,X0.get(f.texture).__webglTexture,X0.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let Q0=f.depthTexture;if(J0.__boundDepthTexture!==Q0){if(Q0!==null&&X0.has(Q0)&&(f.width!==Q0.image.width||f.height!==Q0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(f)}}let N0=f.texture;(N0.isData3DTexture||N0.isDataArrayTexture||N0.isCompressedArrayTexture)&&(f0=!0);let y0=X0.get(f).__webglFramebuffer;f.isWebGLCubeRenderTarget?(Array.isArray(y0[w])?q=y0[w][Z]:q=y0[w],D0=!0):f.samples>0&&L.useMultisampledRTT(f)===!1?q=X0.get(f).__webglMultisampledFramebuffer:Array.isArray(y0)?q=y0[Z]:q=y0,S.copy(f.viewport),G.copy(f.scissor),m=f.scissorTest}else S.copy($0).multiplyScalar(g).floor(),G.copy(t0).multiplyScalar(g).floor(),m=b0;if(S0.bindFramebuffer(R.FRAMEBUFFER,q)&&Y&&S0.drawBuffers(f,q),S0.viewport(S),S0.scissor(G),S0.setScissorTest(m),D0){let J0=X0.get(f.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+w,J0.__webglTexture,Z)}else if(f0){let J0=X0.get(f.texture),N0=w||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,J0.__webglTexture,Z||0,N0)}p=-1},this.readRenderTargetPixels=function(f,w,Z,Y,q,D0,f0){if(!(f&&f.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let u0=X0.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&f0!==void 0&&(u0=u0[f0]),u0){S0.bindFramebuffer(R.FRAMEBUFFER,u0);try{let J0=f.texture,N0=J0.format,y0=J0.type;if(!x0.textureFormatReadable(N0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!x0.textureTypeReadable(y0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=f.width-Y&&Z>=0&&Z<=f.height-q&&R.readPixels(w,Z,Y,q,m0.convert(N0),m0.convert(y0),D0)}finally{let J0=P!==null?X0.get(P).__webglFramebuffer:null;S0.bindFramebuffer(R.FRAMEBUFFER,J0)}}},this.readRenderTargetPixelsAsync=async function(f,w,Z,Y,q,D0,f0){if(!(f&&f.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let u0=X0.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&f0!==void 0&&(u0=u0[f0]),u0){let J0=f.texture,N0=J0.format,y0=J0.type;if(!x0.textureFormatReadable(N0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!x0.textureTypeReadable(y0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=f.width-Y&&Z>=0&&Z<=f.height-q){S0.bindFramebuffer(R.FRAMEBUFFER,u0);let Q0=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Q0),R.bufferData(R.PIXEL_PACK_BUFFER,D0.byteLength,R.STREAM_READ),R.readPixels(w,Z,Y,q,m0.convert(N0),m0.convert(y0),0);let _U=P!==null?X0.get(P).__webglFramebuffer:null;S0.bindFramebuffer(R.FRAMEBUFFER,_U);let bU=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await ib(R,bU,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Q0),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,D0),R.deleteBuffer(Q0),R.deleteSync(bU),D0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(f,w=null,Z=0){f.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,f=arguments[1]);let Y=Math.pow(2,-Z),q=Math.floor(f.image.width*Y),D0=Math.floor(f.image.height*Y),f0=w!==null?w.x:0,u0=w!==null?w.y:0;L.setTexture2D(f,0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,f0,u0,q,D0),S0.unbindTexture()},this.copyTextureToTexture=function(f,w,Z=null,Y=null,q=0){f.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,f=arguments[1],w=arguments[2],q=arguments[3]||0,Z=null);let D0,f0,u0,J0,N0,y0,Q0,_U,bU,BU=f.isCompressedTexture?f.mipmaps[q]:f.image;Z!==null?(D0=Z.max.x-Z.min.x,f0=Z.max.y-Z.min.y,u0=Z.isBox3?Z.max.z-Z.min.z:1,J0=Z.min.x,N0=Z.min.y,y0=Z.isBox3?Z.min.z:0):(D0=BU.width,f0=BU.height,u0=BU.depth||1,J0=0,N0=0,y0=0),Y!==null?(Q0=Y.x,_U=Y.y,bU=Y.z):(Q0=0,_U=0,bU=0);let Oe=m0.convert(w.format),oU=m0.convert(w.type),E0;w.isData3DTexture?(L.setTexture3D(w,0),E0=R.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(L.setTexture2DArray(w,0),E0=R.TEXTURE_2D_ARRAY):(L.setTexture2D(w,0),E0=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,w.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,w.unpackAlignment);let Rt=R.getParameter(R.UNPACK_ROW_LENGTH),nU=R.getParameter(R.UNPACK_IMAGE_HEIGHT),$t=R.getParameter(R.UNPACK_SKIP_PIXELS),Ai=R.getParameter(R.UNPACK_SKIP_ROWS),Le=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,BU.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,BU.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,J0),R.pixelStorei(R.UNPACK_SKIP_ROWS,N0),R.pixelStorei(R.UNPACK_SKIP_IMAGES,y0);let xa=f.isDataArrayTexture||f.isData3DTexture,pU=w.isDataArrayTexture||w.isData3DTexture;if(f.isRenderTargetTexture||f.isDepthTexture){let pt=X0.get(f),Sa=X0.get(w),we=X0.get(pt.__renderTarget),d$=X0.get(Sa.__renderTarget);S0.bindFramebuffer(R.READ_FRAMEBUFFER,we.__webglFramebuffer),S0.bindFramebuffer(R.DRAW_FRAMEBUFFER,d$.__webglFramebuffer);for(let r$=0;r$<u0;r$++)xa&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,X0.get(f).__webglTexture,q,y0+r$),f.isDepthTexture?(pU&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,X0.get(w).__webglTexture,q,bU+r$),R.blitFramebuffer(J0,N0,D0,f0,Q0,_U,D0,f0,R.DEPTH_BUFFER_BIT,R.NEAREST)):pU?R.copyTexSubImage3D(E0,q,Q0,_U,bU+r$,J0,N0,D0,f0):R.copyTexSubImage2D(E0,q,Q0,_U,bU+r$,J0,N0,D0,f0);S0.bindFramebuffer(R.READ_FRAMEBUFFER,null),S0.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else pU?f.isDataTexture||f.isData3DTexture?R.texSubImage3D(E0,q,Q0,_U,bU,D0,f0,u0,Oe,oU,BU.data):w.isCompressedArrayTexture?R.compressedTexSubImage3D(E0,q,Q0,_U,bU,D0,f0,u0,Oe,BU.data):R.texSubImage3D(E0,q,Q0,_U,bU,D0,f0,u0,Oe,oU,BU):f.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,q,Q0,_U,D0,f0,Oe,oU,BU.data):f.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,q,Q0,_U,BU.width,BU.height,Oe,BU.data):R.texSubImage2D(R.TEXTURE_2D,q,Q0,_U,D0,f0,Oe,oU,BU);R.pixelStorei(R.UNPACK_ROW_LENGTH,Rt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,nU),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ai),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Le),q===0&&w.generateMipmaps&&R.generateMipmap(E0),S0.unbindTexture()},this.copyTextureToTexture3D=function(f,w,Z=null,Y=null,q=0){return f.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,Y=arguments[1]||null,f=arguments[2],w=arguments[3],q=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(f,w,Z,Y,q)},this.initRenderTarget=function(f){X0.get(f).__webglFramebuffer===void 0&&L.setupRenderTarget(f)},this.initTexture=function(f){f.isCubeTexture?L.setTextureCube(f,0):f.isData3DTexture?L.setTexture3D(f,0):f.isDataArrayTexture||f.isCompressedArrayTexture?L.setTexture2DArray(f,0):L.setTexture2D(f,0),S0.unbindTexture()},this.resetState=function(){O=0,K=0,P=null,S0.reset(),Y0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(U){this._outputColorSpace=U;let e=this.getContext();e.drawingBufferColorspace=iU._getDrawingBufferColorSpace(U),e.unpackColorSpace=iU._getUnpackColorSpace()}},Ks=class t{constructor(U,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new C0(U),this.density=e}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var y$=class extends sU{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(U,e){return super.copy(U,e),U.background!==null&&(this.background=U.background.clone()),U.environment!==null&&(this.environment=U.environment.clone()),U.fog!==null&&(this.fog=U.fog.clone()),this.backgroundBlurriness=U.backgroundBlurriness,this.backgroundIntensity=U.backgroundIntensity,this.backgroundRotation.copy(U.backgroundRotation),this.environmentIntensity=U.environmentIntensity,this.environmentRotation.copy(U.environmentRotation),U.overrideMaterial!==null&&(this.overrideMaterial=U.overrideMaterial.clone()),this.matrixAutoUpdate=U.matrixAutoUpdate,this}toJSON(U){let e=super.toJSON(U);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(U,e){this.isInterleavedBuffer=!0,this.array=U,this.stride=e,this.count=U!==void 0?U.length/e:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.array=new U.array.constructor(U.array),this.count=U.count,this.stride=U.stride,this.usage=U.usage,this}copyAt(U,e,$){U*=this.stride,$*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[U+i]=e.array[$+i];return this}set(U,e=0){return this.array.set(U,e),this}clone(U){U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(U.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(e,this.stride);return $.setUsage(this.usage),$}onUpload(U){return this.onUploadCallback=U,this}toJSON(U){return U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ot()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},re=new F,ya=class t{constructor(U,e,$,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=U,this.itemSize=e,this.offset=$,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(U){this.data.needsUpdate=U}applyMatrix4(U){for(let e=0,$=this.data.count;e<$;e++)re.fromBufferAttribute(this,e),re.applyMatrix4(U),this.setXYZ(e,re.x,re.y,re.z);return this}applyNormalMatrix(U){for(let e=0,$=this.count;e<$;e++)re.fromBufferAttribute(this,e),re.applyNormalMatrix(U),this.setXYZ(e,re.x,re.y,re.z);return this}transformDirection(U){for(let e=0,$=this.count;e<$;e++)re.fromBufferAttribute(this,e),re.transformDirection(U),this.setXYZ(e,re.x,re.y,re.z);return this}getComponent(U,e){let $=this.array[U*this.data.stride+this.offset+e];return this.normalized&&($=st($,this.array)),$}setComponent(U,e,$){return this.normalized&&($=rU($,this.array)),this.data.array[U*this.data.stride+this.offset+e]=$,this}setX(U,e){return this.normalized&&(e=rU(e,this.array)),this.data.array[U*this.data.stride+this.offset]=e,this}setY(U,e){return this.normalized&&(e=rU(e,this.array)),this.data.array[U*this.data.stride+this.offset+1]=e,this}setZ(U,e){return this.normalized&&(e=rU(e,this.array)),this.data.array[U*this.data.stride+this.offset+2]=e,this}setW(U,e){return this.normalized&&(e=rU(e,this.array)),this.data.array[U*this.data.stride+this.offset+3]=e,this}getX(U){let e=this.data.array[U*this.data.stride+this.offset];return this.normalized&&(e=st(e,this.array)),e}getY(U){let e=this.data.array[U*this.data.stride+this.offset+1];return this.normalized&&(e=st(e,this.array)),e}getZ(U){let e=this.data.array[U*this.data.stride+this.offset+2];return this.normalized&&(e=st(e,this.array)),e}getW(U){let e=this.data.array[U*this.data.stride+this.offset+3];return this.normalized&&(e=st(e,this.array)),e}setXY(U,e,$){return U=U*this.data.stride+this.offset,this.normalized&&(e=rU(e,this.array),$=rU($,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this}setXYZ(U,e,$,i){return U=U*this.data.stride+this.offset,this.normalized&&(e=rU(e,this.array),$=rU($,this.array),i=rU(i,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this.data.array[U+2]=i,this}setXYZW(U,e,$,i,a){return U=U*this.data.stride+this.offset,this.normalized&&(e=rU(e,this.array),$=rU($,this.array),i=rU(i,this.array),a=rU(a,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this.data.array[U+2]=i,this.data.array[U+3]=a,this}clone(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new XU(new this.array.constructor(e),this.itemSize,this.normalized)}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.clone(U)),new t(U.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.toJSON(U)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var z_=new F,IH=new F,z$=class extends sU{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(U){super.copy(U,!1);let e=U.levels;for(let $=0,i=e.length;$<i;$++){let a=e[$];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=U.autoUpdate,this}addLevel(U,e=0,$=0){e=Math.abs(e);let i=this.levels,a;for(a=0;a<i.length&&!(e<i[a].distance);a++);return i.splice(a,0,{distance:e,hysteresis:$,object:U}),this.add(U),this}removeLevel(U){let e=this.levels;for(let $=0;$<e.length;$++)if(e[$].distance===U){let i=e.splice($,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(U){let e=this.levels;if(e.length>0){let $,i;for($=1,i=e.length;$<i;$++){let a=e[$].distance;if(e[$].object.visible&&(a-=a*e[$].hysteresis),U<a)break}return e[$-1].object}return null}raycast(U,e){if(this.levels.length>0){z_.setFromMatrixPosition(this.matrixWorld);let i=U.ray.origin.distanceTo(z_);this.getObjectForDistance(i).raycast(U,e)}}update(U){let e=this.levels;if(e.length>1){z_.setFromMatrixPosition(U.matrixWorld),IH.setFromMatrixPosition(this.matrixWorld);let $=z_.distanceTo(IH)/U.zoom;e[0].object.visible=!0;let i,a;for(i=1,a=e.length;i<a;i++){let _=e[i].distance;if(e[i].object.visible&&(_-=_*e[i].hysteresis),$>=_)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<a;i++)e[i].object.visible=!1}}toJSON(U){let e=super.toJSON(U);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let $=this.levels;for(let i=0,a=$.length;i<a;i++){let _=$[i];e.object.levels.push({object:_.object.uuid,distance:_.distance,hysteresis:_.hysteresis})}return e}},OH=new F,KH=new tU,xH=new tU,U8=new F,SH=new Z0,Us=new F,so=new ke,XH=new Z0,co=new v$,xs=class extends j0{constructor(U,e){super(U,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xr,this.bindMatrix=new Z0,this.bindMatrixInverse=new Z0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let U=this.geometry;this.boundingBox===null&&(this.boundingBox=new je),this.boundingBox.makeEmpty();let e=U.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,Us),this.boundingBox.expandByPoint(Us)}computeBoundingSphere(){let U=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ke),this.boundingSphere.makeEmpty();let e=U.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,Us),this.boundingSphere.expandByPoint(Us)}copy(U,e){return super.copy(U,e),this.bindMode=U.bindMode,this.bindMatrix.copy(U.bindMatrix),this.bindMatrixInverse.copy(U.bindMatrixInverse),this.skeleton=U.skeleton,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}raycast(U,e){let $=this.material,i=this.matrixWorld;$!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),U.ray.intersectsSphere(so)!==!1&&(XH.copy(i).invert(),co.copy(U.ray).applyMatrix4(XH),!(this.boundingBox!==null&&co.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(U,e,co)))}getVertexPosition(U,e){return super.getVertexPosition(U,e),this.applyBoneTransform(U,e),e}bind(U,e){this.skeleton=U,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let U=new tU,e=this.geometry.attributes.skinWeight;for(let $=0,i=e.count;$<i;$++){U.fromBufferAttribute(e,$);let a=1/U.manhattanLength();a!==1/0?U.multiplyScalar(a):U.set(1,0,0,0),e.setXYZW($,U.x,U.y,U.z,U.w)}}updateMatrixWorld(U){super.updateMatrixWorld(U),this.bindMode===xr?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fA?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(U,e){let $=this.skeleton,i=this.geometry;KH.fromBufferAttribute(i.attributes.skinIndex,U),xH.fromBufferAttribute(i.attributes.skinWeight,U),OH.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){let _=xH.getComponent(a);if(_!==0){let s=KH.getComponent(a);SH.multiplyMatrices($.bones[s].matrixWorld,$.boneInverses[s]),e.addScaledVector(U8.copy(OH).applyMatrix4(SH),_)}}return e.applyMatrix4(this.bindMatrixInverse)}},za=class extends sU{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ne=class extends zU{constructor(U=null,e=1,$=1,i,a,_,s,c,o=$e,n=$e,r,d){super(null,_,s,c,o,n,i,a,r,d),this.isDataTexture=!0,this.image={data:U,width:e,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},GH=new Z0,e8=new Z0,Ss=class t{constructor(U=[],e=[]){this.uuid=ot(),this.bones=U.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let U=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(U.length*16),e.length===0)this.calculateInverses();else if(U.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,i=this.bones.length;$<i;$++)this.boneInverses.push(new Z0)}}calculateInverses(){this.boneInverses.length=0;for(let U=0,e=this.bones.length;U<e;U++){let $=new Z0;this.bones[U]&&$.copy(this.bones[U].matrixWorld).invert(),this.boneInverses.push($)}}pose(){for(let U=0,e=this.bones.length;U<e;U++){let $=this.bones[U];$&&$.matrixWorld.copy(this.boneInverses[U]).invert()}for(let U=0,e=this.bones.length;U<e;U++){let $=this.bones[U];$&&($.parent&&$.parent.isBone?($.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld)):$.matrix.copy($.matrixWorld),$.matrix.decompose($.position,$.quaternion,$.scale))}}update(){let U=this.bones,e=this.boneInverses,$=this.boneMatrices,i=this.boneTexture;for(let a=0,_=U.length;a<_;a++){let s=U[a]?U[a].matrixWorld:e8;GH.multiplyMatrices(s,e[a]),GH.toArray($,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let U=Math.sqrt(this.bones.length*4);U=Math.ceil(U/4)*4,U=Math.max(U,4);let e=new Float32Array(U*U*4);e.set(this.boneMatrices);let $=new Ne(e,U,U,Ke,ct);return $.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=$,this}getBoneByName(U){for(let e=0,$=this.bones.length;e<$;e++){let i=this.bones[e];if(i.name===U)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(U,e){this.uuid=U.uuid;for(let $=0,i=U.bones.length;$<i;$++){let a=U.bones[$],_=e[a];_===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),_=new za),this.bones.push(_),this.boneInverses.push(new Z0().fromArray(U.boneInverses[$]))}return this.init(),this}toJSON(){let U={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};U.uuid=this.uuid;let e=this.bones,$=this.boneInverses;for(let i=0,a=e.length;i<a;i++){let _=e[i];U.bones.push(_.uuid);let s=$[i];U.boneInverses.push(s.toArray())}return U}},Ae=class extends XU{constructor(U,e,$,i=1){super(U,e,$),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(U){return super.copy(U),this.meshPerAttribute=U.meshPerAttribute,this}toJSON(){let U=super.toJSON();return U.meshPerAttribute=this.meshPerAttribute,U.isInstancedBufferAttribute=!0,U}},Li=new Z0,fH=new Z0,es=[],LH=new je,t8=new Z0,ma=new j0,Ca=new ke,xt=class extends j0{constructor(U,e,$){super(U,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ae(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<$;i++)this.setMatrixAt(i,t8)}computeBoundingBox(){let U=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new je),U.boundingBox===null&&U.computeBoundingBox(),this.boundingBox.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,Li),LH.copy(U.boundingBox).applyMatrix4(Li),this.boundingBox.union(LH)}computeBoundingSphere(){let U=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ke),U.boundingSphere===null&&U.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,Li),Ca.copy(U.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(Ca)}copy(U,e){return super.copy(U,e),this.instanceMatrix.copy(U.instanceMatrix),U.morphTexture!==null&&(this.morphTexture=U.morphTexture.clone()),U.instanceColor!==null&&(this.instanceColor=U.instanceColor.clone()),this.count=U.count,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}getColorAt(U,e){e.fromArray(this.instanceColor.array,U*3)}getMatrixAt(U,e){e.fromArray(this.instanceMatrix.array,U*16)}getMorphAt(U,e){let $=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=$.length+1,_=U*a+1;for(let s=0;s<$.length;s++)$[s]=i[_+s]}raycast(U,e){let $=this.matrixWorld,i=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ca.copy(this.boundingSphere),Ca.applyMatrix4($),U.ray.intersectsSphere(Ca)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,Li),fH.multiplyMatrices($,Li),ma.matrixWorld=fH,ma.raycast(U,es);for(let _=0,s=es.length;_<s;_++){let c=es[_];c.instanceId=a,c.object=this,e.push(c)}es.length=0}}setColorAt(U,e){this.instanceColor===null&&(this.instanceColor=new Ae(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,U*3)}setMatrixAt(U,e){e.toArray(this.instanceMatrix.array,U*16)}setMorphAt(U,e){let $=e.morphTargetInfluences,i=$.length+1;this.morphTexture===null&&(this.morphTexture=new Ne(new Float32Array(i*this.count),i,this.count,c_,ct));let a=this.morphTexture.source.data.data,_=0;for(let o=0;o<$.length;o++)_+=$[o];let s=this.geometry.morphTargetsRelative?1:1-_,c=i*U;a[c]=s,a.set($,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var U_=class extends he{static get type(){return"LineBasicMaterial"}constructor(U){super(),this.isLineBasicMaterial=!0,this.color=new C0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.linewidth=U.linewidth,this.linecap=U.linecap,this.linejoin=U.linejoin,this.fog=U.fog,this}},Xs=new F,Gs=new F,mH=new Z0,ka=new v$,ts=new ke,oo=new F,CH=new F,Ni=class extends sU{constructor(U=new eU,e=new U_){super(),this.isLine=!0,this.type="Line",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,$=[0];for(let i=1,a=e.count;i<a;i++)Xs.fromBufferAttribute(e,i-1),Gs.fromBufferAttribute(e,i),$[i]=$[i-1],$[i]+=Xs.distanceTo(Gs);U.setAttribute("lineDistance",new R0($,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(U,e){let $=this.geometry,i=this.matrixWorld,a=U.params.Line.threshold,_=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),ts.copy($.boundingSphere),ts.applyMatrix4(i),ts.radius+=a,U.ray.intersectsSphere(ts)===!1)return;mH.copy(i).invert(),ka.copy(U.ray).applyMatrix4(mH);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,o=this.isLineSegments?2:1,n=$.index,d=$.attributes.position;if(n!==null){let H=Math.max(0,_.start),h=Math.min(n.count,_.start+_.count);for(let D=H,A=h-1;D<A;D+=o){let l=n.getX(D),T=n.getX(D+1),B=$s(this,U,ka,c,l,T);B&&e.push(B)}if(this.isLineLoop){let D=n.getX(h-1),A=n.getX(H),l=$s(this,U,ka,c,D,A);l&&e.push(l)}}else{let H=Math.max(0,_.start),h=Math.min(d.count,_.start+_.count);for(let D=H,A=h-1;D<A;D+=o){let l=$s(this,U,ka,c,D,D+1);l&&e.push(l)}if(this.isLineLoop){let D=$s(this,U,ka,c,h-1,H);D&&e.push(D)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function $s(t,U,e,$,i,a){let _=t.geometry.attributes.position;if(Xs.fromBufferAttribute(_,i),Gs.fromBufferAttribute(_,a),e.distanceSqToSegment(Xs,Gs,oo,CH)>$)return;oo.applyMatrix4(t.matrixWorld);let c=U.ray.origin.distanceTo(oo);if(!(c<U.near||c>U.far))return{distance:c,point:CH.clone().applyMatrix4(t.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:t}}var kH=new F,FH=new F,fs=class extends Ni{constructor(U,e){super(U,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,$=[];for(let i=0,a=e.count;i<a;i+=2)kH.fromBufferAttribute(e,i),FH.fromBufferAttribute(e,i+1),$[i]=i===0?0:$[i-1],$[i+1]=$[i]+kH.distanceTo(FH);U.setAttribute("lineDistance",new R0($,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ls=class extends Ni{constructor(U,e){super(U,e),this.isLineLoop=!0,this.type="LineLoop"}},Ui=class extends he{static get type(){return"PointsMaterial"}constructor(U){super(),this.isPointsMaterial=!0,this.color=new C0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.alphaMap=U.alphaMap,this.size=U.size,this.sizeAttenuation=U.sizeAttenuation,this.fog=U.fog,this}},gH=new Z0,hn=new v$,is=new ke,as=new F,Yi=class extends sU{constructor(U=new eU,e=new Ui){super(),this.isPoints=!0,this.type="Points",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}raycast(U,e){let $=this.geometry,i=this.matrixWorld,a=U.params.Points.threshold,_=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),is.copy($.boundingSphere),is.applyMatrix4(i),is.radius+=a,U.ray.intersectsSphere(is)===!1)return;gH.copy(i).invert(),hn.copy(U.ray).applyMatrix4(gH);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=s*s,o=$.index,r=$.attributes.position;if(o!==null){let d=Math.max(0,_.start),H=Math.min(o.count,_.start+_.count);for(let h=d,D=H;h<D;h++){let A=o.getX(h);as.fromBufferAttribute(r,A),RH(as,A,c,i,U,e,this)}}else{let d=Math.max(0,_.start),H=Math.min(r.count,_.start+_.count);for(let h=d,D=H;h<D;h++)as.fromBufferAttribute(r,h),RH(as,h,c,i,U,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,_=i.length;a<_;a++){let s=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=a}}}}};function RH(t,U,e,$,i,a,_){let s=hn.distanceSqToPoint(t);if(s<e){let c=new F;hn.closestPointToPoint(t,c),c.applyMatrix4($);let o=i.ray.origin.distanceTo(c);if(o<i.near||o>i.far)return;a.push({distance:o,distanceToRay:Math.sqrt(s),point:c,index:U,face:null,faceIndex:null,barycoord:null,object:_})}}var rt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(U,e){let $=this.getUtoTmapping(U);return this.getPoint($,e)}getPoints(U=5){let e=[];for(let $=0;$<=U;$++)e.push(this.getPoint($/U));return e}getSpacedPoints(U=5){let e=[];for(let $=0;$<=U;$++)e.push(this.getPointAt($/U));return e}getLength(){let U=this.getLengths();return U[U.length-1]}getLengths(U=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===U+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],$,i=this.getPoint(0),a=0;e.push(0);for(let _=1;_<=U;_++)$=this.getPoint(_/U),a+=$.distanceTo(i),e.push(a),i=$;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(U,e){let $=this.getLengths(),i=0,a=$.length,_;e?_=e:_=U*$[a-1];let s=0,c=a-1,o;for(;s<=c;)if(i=Math.floor(s+(c-s)/2),o=$[i]-_,o<0)s=i+1;else if(o>0)c=i-1;else{c=i;break}if(i=c,$[i]===_)return i/(a-1);let n=$[i],d=$[i+1]-n,H=(_-n)/d;return(i+H)/(a-1)}getTangent(U,e){let i=U-1e-4,a=U+1e-4;i<0&&(i=0),a>1&&(a=1);let _=this.getPoint(i),s=this.getPoint(a),c=e||(_.isVector2?new K0:new F);return c.copy(s).sub(_).normalize(),c}getTangentAt(U,e){let $=this.getUtoTmapping(U);return this.getTangent($,e)}computeFrenetFrames(U,e){let $=new F,i=[],a=[],_=[],s=new F,c=new Z0;for(let H=0;H<=U;H++){let h=H/U;i[H]=this.getTangentAt(h,new F)}a[0]=new F,_[0]=new F;let o=Number.MAX_VALUE,n=Math.abs(i[0].x),r=Math.abs(i[0].y),d=Math.abs(i[0].z);n<=o&&(o=n,$.set(1,0,0)),r<=o&&(o=r,$.set(0,1,0)),d<=o&&$.set(0,0,1),s.crossVectors(i[0],$).normalize(),a[0].crossVectors(i[0],s),_[0].crossVectors(i[0],a[0]);for(let H=1;H<=U;H++){if(a[H]=a[H-1].clone(),_[H]=_[H-1].clone(),s.crossVectors(i[H-1],i[H]),s.length()>Number.EPSILON){s.normalize();let h=Math.acos(ZU(i[H-1].dot(i[H]),-1,1));a[H].applyMatrix4(c.makeRotationAxis(s,h))}_[H].crossVectors(i[H],a[H])}if(e===!0){let H=Math.acos(ZU(a[0].dot(a[U]),-1,1));H/=U,i[0].dot(s.crossVectors(a[0],a[U]))>0&&(H=-H);for(let h=1;h<=U;h++)a[h].applyMatrix4(c.makeRotationAxis(i[h],H*h)),_[h].crossVectors(i[h],a[h])}return{tangents:i,normals:a,binormals:_}}clone(){return new this.constructor().copy(this)}copy(U){return this.arcLengthDivisions=U.arcLengthDivisions,this}toJSON(){let U={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return U.arcLengthDivisions=this.arcLengthDivisions,U.type=this.type,U}fromJSON(U){return this.arcLengthDivisions=U.arcLengthDivisions,this}},ms=class extends rt{constructor(U=0,e=0,$=1,i=1,a=0,_=Math.PI*2,s=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=U,this.aY=e,this.xRadius=$,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=_,this.aClockwise=s,this.aRotation=c}getPoint(U,e=new K0){let $=e,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,_=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(_?a=0:a=i),this.aClockwise===!0&&!_&&(a===i?a=-i:a=a-i);let s=this.aStartAngle+U*a,c=this.aX+this.xRadius*Math.cos(s),o=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let n=Math.cos(this.aRotation),r=Math.sin(this.aRotation),d=c-this.aX,H=o-this.aY;c=d*n-H*r+this.aX,o=d*r+H*n+this.aY}return $.set(c,o)}copy(U){return super.copy(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}toJSON(){let U=super.toJSON();return U.aX=this.aX,U.aY=this.aY,U.xRadius=this.xRadius,U.yRadius=this.yRadius,U.aStartAngle=this.aStartAngle,U.aEndAngle=this.aEndAngle,U.aClockwise=this.aClockwise,U.aRotation=this.aRotation,U}fromJSON(U){return super.fromJSON(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}},An=class extends ms{constructor(U,e,$,i,a,_){super(U,e,$,$,i,a,_),this.isArcCurve=!0,this.type="ArcCurve"}};function Nn(){let t=0,U=0,e=0,$=0;function i(a,_,s,c){t=a,U=s,e=-3*a+3*_-2*s-c,$=2*a-2*_+s+c}return{initCatmullRom:function(a,_,s,c,o){i(_,s,o*(s-a),o*(c-_))},initNonuniformCatmullRom:function(a,_,s,c,o,n,r){let d=(_-a)/o-(s-a)/(o+n)+(s-_)/n,H=(s-_)/n-(c-_)/(n+r)+(c-s)/r;d*=n,H*=n,i(_,s,d,H)},calc:function(a){let _=a*a,s=_*a;return t+U*a+e*_+$*s}}}var _s=new F,no=new Nn,ro=new Nn,Ho=new Nn,e_=class extends rt{constructor(U=[],e=!1,$="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=U,this.closed=e,this.curveType=$,this.tension=i}getPoint(U,e=new F){let $=e,i=this.points,a=i.length,_=(a-(this.closed?0:1))*U,s=Math.floor(_),c=_-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:c===0&&s===a-1&&(s=a-2,c=1);let o,n;this.closed||s>0?o=i[(s-1)%a]:(_s.subVectors(i[0],i[1]).add(i[0]),o=_s);let r=i[s%a],d=i[(s+1)%a];if(this.closed||s+2<a?n=i[(s+2)%a]:(_s.subVectors(i[a-1],i[a-2]).add(i[a-1]),n=_s),this.curveType==="centripetal"||this.curveType==="chordal"){let H=this.curveType==="chordal"?.5:.25,h=Math.pow(o.distanceToSquared(r),H),D=Math.pow(r.distanceToSquared(d),H),A=Math.pow(d.distanceToSquared(n),H);D<1e-4&&(D=1),h<1e-4&&(h=D),A<1e-4&&(A=D),no.initNonuniformCatmullRom(o.x,r.x,d.x,n.x,h,D,A),ro.initNonuniformCatmullRom(o.y,r.y,d.y,n.y,h,D,A),Ho.initNonuniformCatmullRom(o.z,r.z,d.z,n.z,h,D,A)}else this.curveType==="catmullrom"&&(no.initCatmullRom(o.x,r.x,d.x,n.x,this.tension),ro.initCatmullRom(o.y,r.y,d.y,n.y,this.tension),Ho.initCatmullRom(o.z,r.z,d.z,n.z,this.tension));return $.set(no.calc(c),ro.calc(c),Ho.calc(c)),$}copy(U){super.copy(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(i.clone())}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,$=this.points.length;e<$;e++){let i=this.points[e];U.points.push(i.toArray())}return U.closed=this.closed,U.curveType=this.curveType,U.tension=this.tension,U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(new F().fromArray(i))}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}};function uH(t,U,e,$,i){let a=($-U)*.5,_=(i-e)*.5,s=t*t,c=t*s;return(2*e-2*$+a+_)*c+(-3*e+3*$-2*a-_)*s+a*t+e}function $8(t,U){let e=1-t;return e*e*U}function i8(t,U){return 2*(1-t)*t*U}function a8(t,U){return t*t*U}function Ma(t,U,e,$){return $8(t,U)+i8(t,e)+a8(t,$)}function _8(t,U){let e=1-t;return e*e*e*U}function s8(t,U){let e=1-t;return 3*e*e*t*U}function c8(t,U){return 3*(1-t)*t*t*U}function o8(t,U){return t*t*t*U}function Wa(t,U,e,$,i){return _8(t,U)+s8(t,e)+c8(t,$)+o8(t,i)}var bn=class extends rt{constructor(U=new K0,e=new K0,$=new K0,i=new K0){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=U,this.v1=e,this.v2=$,this.v3=i}getPoint(U,e=new K0){let $=e,i=this.v0,a=this.v1,_=this.v2,s=this.v3;return $.set(Wa(U,i.x,a.x,_.x,s.x),Wa(U,i.y,a.y,_.y,s.y)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},Dn=class extends rt{constructor(U=new F,e=new F,$=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=U,this.v1=e,this.v2=$,this.v3=i}getPoint(U,e=new F){let $=e,i=this.v0,a=this.v1,_=this.v2,s=this.v3;return $.set(Wa(U,i.x,a.x,_.x,s.x),Wa(U,i.y,a.y,_.y,s.y),Wa(U,i.z,a.z,_.z,s.z)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},Pn=class extends rt{constructor(U=new K0,e=new K0){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=U,this.v2=e}getPoint(U,e=new K0){let $=e;return U===1?$.copy(this.v2):($.copy(this.v2).sub(this.v1),$.multiplyScalar(U).add(this.v1)),$}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new K0){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Tn=class extends rt{constructor(U=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=U,this.v2=e}getPoint(U,e=new F){let $=e;return U===1?$.copy(this.v2):($.copy(this.v2).sub(this.v1),$.multiplyScalar(U).add(this.v1)),$}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Bn=class extends rt{constructor(U=new K0,e=new K0,$=new K0){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=U,this.v1=e,this.v2=$}getPoint(U,e=new K0){let $=e,i=this.v0,a=this.v1,_=this.v2;return $.set(Ma(U,i.x,a.x,_.x),Ma(U,i.y,a.y,_.y)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Cs=class extends rt{constructor(U=new F,e=new F,$=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=U,this.v1=e,this.v2=$}getPoint(U,e=new F){let $=e,i=this.v0,a=this.v1,_=this.v2;return $.set(Ma(U,i.x,a.x,_.x),Ma(U,i.y,a.y,_.y),Ma(U,i.z,a.z,_.z)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},pn=class extends rt{constructor(U=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=U}getPoint(U,e=new K0){let $=e,i=this.points,a=(i.length-1)*U,_=Math.floor(a),s=a-_,c=i[_===0?_:_-1],o=i[_],n=i[_>i.length-2?i.length-1:_+1],r=i[_>i.length-3?i.length-1:_+2];return $.set(uH(s,c.x,o.x,n.x,r.x),uH(s,c.y,o.y,n.y,r.y)),$}copy(U){super.copy(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(i.clone())}return this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,$=this.points.length;e<$;e++){let i=this.points[e];U.points.push(i.toArray())}return U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(new K0().fromArray(i))}return this}},n8=Object.freeze({__proto__:null,ArcCurve:An,CatmullRomCurve3:e_,CubicBezierCurve:bn,CubicBezierCurve3:Dn,EllipseCurve:ms,LineCurve:Pn,LineCurve3:Tn,QuadraticBezierCurve:Bn,QuadraticBezierCurve3:Cs,SplineCurve:pn});var ei=class t extends eU{constructor(U=1,e=1,$=1,i=32,a=1,_=!1,s=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:U,radiusBottom:e,height:$,radialSegments:i,heightSegments:a,openEnded:_,thetaStart:s,thetaLength:c};let o=this;i=Math.floor(i),a=Math.floor(a);let n=[],r=[],d=[],H=[],h=0,D=[],A=$/2,l=0;T(),_===!1&&(U>0&&B(!0),e>0&&B(!1)),this.setIndex(n),this.setAttribute("position",new R0(r,3)),this.setAttribute("normal",new R0(d,3)),this.setAttribute("uv",new R0(H,2));function T(){let b=new F,x=new F,O=0,K=(e-U)/$;for(let P=0;P<=a;P++){let p=[],I=P/a,S=I*(e-U)+U;for(let G=0;G<=i;G++){let m=G/i,C=m*c+s,E=Math.sin(C),k=Math.cos(C);x.x=S*E,x.y=-I*$+A,x.z=S*k,r.push(x.x,x.y,x.z),b.set(E,K,k).normalize(),d.push(b.x,b.y,b.z),H.push(m,1-I),p.push(h++)}D.push(p)}for(let P=0;P<i;P++)for(let p=0;p<a;p++){let I=D[p][P],S=D[p+1][P],G=D[p+1][P+1],m=D[p][P+1];(U>0||p!==0)&&(n.push(I,S,m),O+=3),(e>0||p!==a-1)&&(n.push(S,G,m),O+=3)}o.addGroup(l,O,0),l+=O}function B(b){let x=h,O=new K0,K=new F,P=0,p=b===!0?U:e,I=b===!0?1:-1;for(let G=1;G<=i;G++)r.push(0,A*I,0),d.push(0,I,0),H.push(.5,.5),h++;let S=h;for(let G=0;G<=i;G++){let C=G/i*c+s,E=Math.cos(C),k=Math.sin(C);K.x=p*k,K.y=A*I,K.z=p*E,r.push(K.x,K.y,K.z),d.push(0,I,0),O.x=E*.5+.5,O.y=k*.5*I+.5,H.push(O.x,O.y),h++}for(let G=0;G<i;G++){let m=x+G,C=S+G;b===!0?n.push(C,C+1,m):n.push(C+1,C,m),P+=3}o.addGroup(l,P,b===!0?1:2),l+=P}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radiusTop,U.radiusBottom,U.height,U.radialSegments,U.heightSegments,U.openEnded,U.thetaStart,U.thetaLength)}};var In=class t extends eU{constructor(U=[],e=[],$=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:U,indices:e,radius:$,detail:i};let a=[],_=[];s(i),o($),n(),this.setAttribute("position",new R0(a,3)),this.setAttribute("normal",new R0(a.slice(),3)),this.setAttribute("uv",new R0(_,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function s(T){let B=new F,b=new F,x=new F;for(let O=0;O<e.length;O+=3)H(e[O+0],B),H(e[O+1],b),H(e[O+2],x),c(B,b,x,T)}function c(T,B,b,x){let O=x+1,K=[];for(let P=0;P<=O;P++){K[P]=[];let p=T.clone().lerp(b,P/O),I=B.clone().lerp(b,P/O),S=O-P;for(let G=0;G<=S;G++)G===0&&P===O?K[P][G]=p:K[P][G]=p.clone().lerp(I,G/S)}for(let P=0;P<O;P++)for(let p=0;p<2*(O-P)-1;p++){let I=Math.floor(p/2);p%2===0?(d(K[P][I+1]),d(K[P+1][I]),d(K[P][I])):(d(K[P][I+1]),d(K[P+1][I+1]),d(K[P+1][I]))}}function o(T){let B=new F;for(let b=0;b<a.length;b+=3)B.x=a[b+0],B.y=a[b+1],B.z=a[b+2],B.normalize().multiplyScalar(T),a[b+0]=B.x,a[b+1]=B.y,a[b+2]=B.z}function n(){let T=new F;for(let B=0;B<a.length;B+=3){T.x=a[B+0],T.y=a[B+1],T.z=a[B+2];let b=A(T)/2/Math.PI+.5,x=l(T)/Math.PI+.5;_.push(b,1-x)}h(),r()}function r(){for(let T=0;T<_.length;T+=6){let B=_[T+0],b=_[T+2],x=_[T+4],O=Math.max(B,b,x),K=Math.min(B,b,x);O>.9&&K<.1&&(B<.2&&(_[T+0]+=1),b<.2&&(_[T+2]+=1),x<.2&&(_[T+4]+=1))}}function d(T){a.push(T.x,T.y,T.z)}function H(T,B){let b=T*3;B.x=U[b+0],B.y=U[b+1],B.z=U[b+2]}function h(){let T=new F,B=new F,b=new F,x=new F,O=new K0,K=new K0,P=new K0;for(let p=0,I=0;p<a.length;p+=9,I+=6){T.set(a[p+0],a[p+1],a[p+2]),B.set(a[p+3],a[p+4],a[p+5]),b.set(a[p+6],a[p+7],a[p+8]),O.set(_[I+0],_[I+1]),K.set(_[I+2],_[I+3]),P.set(_[I+4],_[I+5]),x.copy(T).add(B).add(b).divideScalar(3);let S=A(x);D(O,I+0,T,S),D(K,I+2,B,S),D(P,I+4,b,S)}}function D(T,B,b,x){x<0&&T.x===1&&(_[B]=T.x-1),b.x===0&&b.z===0&&(_[B]=x/2/Math.PI+.5)}function A(T){return Math.atan2(T.z,-T.x)}function l(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.vertices,U.indices,U.radius,U.details)}},ks=class t extends In{constructor(U=1,e=0){let $=(1+Math.sqrt(5))/2,i=1/$,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-$,0,-i,$,0,i,-$,0,i,$,-i,-$,0,-i,$,0,i,-$,0,i,$,0,-$,0,-i,$,0,-i,-$,0,i,$,0,i],_=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,_,U,e),this.type="DodecahedronGeometry",this.parameters={radius:U,detail:e}}static fromJSON(U){return new t(U.radius,U.detail)}};var d8={triangulate:function(t,U,e=2){let $=U&&U.length,i=$?U[0]*e:t.length,a=h4(t,0,i,e,!0),_=[];if(!a||a.next===a.prev)return _;let s,c,o,n,r,d,H;if($&&(a=A8(t,U,a,e)),t.length>80*e){s=o=t[0],c=n=t[1];for(let h=e;h<i;h+=e)r=t[h],d=t[h+1],r<s&&(s=r),d<c&&(c=d),r>o&&(o=r),d>n&&(n=d);H=Math.max(o-s,n-c),H=H!==0?32767/H:0}return t_(a,_,e,s,c,H,0),_}};function h4(t,U,e,$,i){let a,_;if(i===S8(t,U,e,$)>0)for(a=U;a<e;a+=$)_=JH(a,t[a],t[a+1],_);else for(a=e-$;a>=U;a-=$)_=JH(a,t[a],t[a+1],_);return _&&Ys(_,_.next)&&(i_(_),_=_.next),_}function ti(t,U){if(!t)return t;U||(U=t);let e=t,$;do if($=!1,!e.steiner&&(Ys(e,e.next)||GU(e.prev,e,e.next)===0)){if(i_(e),e=U=e.prev,e===e.next)break;$=!0}else e=e.next;while($||e!==U);return U}function t_(t,U,e,$,i,a,_){if(!t)return;!_&&a&&B8(t,$,i,a);let s=t,c,o;for(;t.prev!==t.next;){if(c=t.prev,o=t.next,a?H8(t,$,i,a):r8(t)){U.push(c.i/e|0),U.push(t.i/e|0),U.push(o.i/e|0),i_(t),t=o.next,s=o.next;continue}if(t=o,t===s){_?_===1?(t=l8(ti(t),U,e),t_(t,U,e,$,i,a,2)):_===2&&h8(t,U,e,$,i,a):t_(ti(t),U,e,$,i,a,1);break}}}function r8(t){let U=t.prev,e=t,$=t.next;if(GU(U,e,$)>=0)return!1;let i=U.x,a=e.x,_=$.x,s=U.y,c=e.y,o=$.y,n=i<a?i<_?i:_:a<_?a:_,r=s<c?s<o?s:o:c<o?c:o,d=i>a?i>_?i:_:a>_?a:_,H=s>c?s>o?s:o:c>o?c:o,h=$.next;for(;h!==U;){if(h.x>=n&&h.x<=d&&h.y>=r&&h.y<=H&&ki(i,s,a,c,_,o,h.x,h.y)&&GU(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function H8(t,U,e,$){let i=t.prev,a=t,_=t.next;if(GU(i,a,_)>=0)return!1;let s=i.x,c=a.x,o=_.x,n=i.y,r=a.y,d=_.y,H=s<c?s<o?s:o:c<o?c:o,h=n<r?n<d?n:d:r<d?r:d,D=s>c?s>o?s:o:c>o?c:o,A=n>r?n>d?n:d:r>d?r:d,l=On(H,h,U,e,$),T=On(D,A,U,e,$),B=t.prevZ,b=t.nextZ;for(;B&&B.z>=l&&b&&b.z<=T;){if(B.x>=H&&B.x<=D&&B.y>=h&&B.y<=A&&B!==i&&B!==_&&ki(s,n,c,r,o,d,B.x,B.y)&&GU(B.prev,B,B.next)>=0||(B=B.prevZ,b.x>=H&&b.x<=D&&b.y>=h&&b.y<=A&&b!==i&&b!==_&&ki(s,n,c,r,o,d,b.x,b.y)&&GU(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;B&&B.z>=l;){if(B.x>=H&&B.x<=D&&B.y>=h&&B.y<=A&&B!==i&&B!==_&&ki(s,n,c,r,o,d,B.x,B.y)&&GU(B.prev,B,B.next)>=0)return!1;B=B.prevZ}for(;b&&b.z<=T;){if(b.x>=H&&b.x<=D&&b.y>=h&&b.y<=A&&b!==i&&b!==_&&ki(s,n,c,r,o,d,b.x,b.y)&&GU(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function l8(t,U,e){let $=t;do{let i=$.prev,a=$.next.next;!Ys(i,a)&&A4(i,$,$.next,a)&&$_(i,a)&&$_(a,i)&&(U.push(i.i/e|0),U.push($.i/e|0),U.push(a.i/e|0),i_($),i_($.next),$=t=a),$=$.next}while($!==t);return ti($)}function h8(t,U,e,$,i,a){let _=t;do{let s=_.next.next;for(;s!==_.prev;){if(_.i!==s.i&&O8(_,s)){let c=b4(_,s);_=ti(_,_.next),c=ti(c,c.next),t_(_,U,e,$,i,a,0),t_(c,U,e,$,i,a,0);return}s=s.next}_=_.next}while(_!==t)}function A8(t,U,e,$){let i=[],a,_,s,c,o;for(a=0,_=U.length;a<_;a++)s=U[a]*$,c=a<_-1?U[a+1]*$:t.length,o=h4(t,s,c,$,!1),o===o.next&&(o.steiner=!0),i.push(I8(o));for(i.sort(b8),a=0;a<i.length;a++)e=D8(i[a],e);return e}function b8(t,U){return t.x-U.x}function D8(t,U){let e=P8(t,U);if(!e)return U;let $=b4(e,t);return ti($,$.next),ti(e,e.next)}function P8(t,U){let e=U,$=-1/0,i,a=t.x,_=t.y;do{if(_<=e.y&&_>=e.next.y&&e.next.y!==e.y){let d=e.x+(_-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=a&&d>$&&($=d,i=e.x<e.next.x?e:e.next,d===a))return i}e=e.next}while(e!==U);if(!i)return null;let s=i,c=i.x,o=i.y,n=1/0,r;e=i;do a>=e.x&&e.x>=c&&a!==e.x&&ki(_<o?a:$,_,c,o,_<o?$:a,_,e.x,e.y)&&(r=Math.abs(_-e.y)/(a-e.x),$_(e,t)&&(r<n||r===n&&(e.x>i.x||e.x===i.x&&T8(i,e)))&&(i=e,n=r)),e=e.next;while(e!==s);return i}function T8(t,U){return GU(t.prev,t,U.prev)<0&&GU(U.next,t,t.next)<0}function B8(t,U,e,$){let i=t;do i.z===0&&(i.z=On(i.x,i.y,U,e,$)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,p8(i)}function p8(t){let U,e,$,i,a,_,s,c,o=1;do{for(e=t,t=null,a=null,_=0;e;){for(_++,$=e,s=0,U=0;U<o&&(s++,$=$.nextZ,!!$);U++);for(c=o;s>0||c>0&&$;)s!==0&&(c===0||!$||e.z<=$.z)?(i=e,e=e.nextZ,s--):(i=$,$=$.nextZ,c--),a?a.nextZ=i:t=i,i.prevZ=a,a=i;e=$}a.nextZ=null,o*=2}while(_>1);return t}function On(t,U,e,$,i){return t=(t-e)*i|0,U=(U-$)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,U=(U|U<<8)&16711935,U=(U|U<<4)&252645135,U=(U|U<<2)&858993459,U=(U|U<<1)&1431655765,t|U<<1}function I8(t){let U=t,e=t;do(U.x<e.x||U.x===e.x&&U.y<e.y)&&(e=U),U=U.next;while(U!==t);return e}function ki(t,U,e,$,i,a,_,s){return(i-_)*(U-s)>=(t-_)*(a-s)&&(t-_)*($-s)>=(e-_)*(U-s)&&(e-_)*(a-s)>=(i-_)*($-s)}function O8(t,U){return t.next.i!==U.i&&t.prev.i!==U.i&&!K8(t,U)&&($_(t,U)&&$_(U,t)&&x8(t,U)&&(GU(t.prev,t,U.prev)||GU(t,U.prev,U))||Ys(t,U)&&GU(t.prev,t,t.next)>0&&GU(U.prev,U,U.next)>0)}function GU(t,U,e){return(U.y-t.y)*(e.x-U.x)-(U.x-t.x)*(e.y-U.y)}function Ys(t,U){return t.x===U.x&&t.y===U.y}function A4(t,U,e,$){let i=cs(GU(t,U,e)),a=cs(GU(t,U,$)),_=cs(GU(e,$,t)),s=cs(GU(e,$,U));return!!(i!==a&&_!==s||i===0&&ss(t,e,U)||a===0&&ss(t,$,U)||_===0&&ss(e,t,$)||s===0&&ss(e,U,$))}function ss(t,U,e){return U.x<=Math.max(t.x,e.x)&&U.x>=Math.min(t.x,e.x)&&U.y<=Math.max(t.y,e.y)&&U.y>=Math.min(t.y,e.y)}function cs(t){return t>0?1:t<0?-1:0}function K8(t,U){let e=t;do{if(e.i!==t.i&&e.next.i!==t.i&&e.i!==U.i&&e.next.i!==U.i&&A4(e,e.next,t,U))return!0;e=e.next}while(e!==t);return!1}function $_(t,U){return GU(t.prev,t,t.next)<0?GU(t,U,t.next)>=0&&GU(t,t.prev,U)>=0:GU(t,U,t.prev)<0||GU(t,t.next,U)<0}function x8(t,U){let e=t,$=!1,i=(t.x+U.x)/2,a=(t.y+U.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&($=!$),e=e.next;while(e!==t);return $}function b4(t,U){let e=new Kn(t.i,t.x,t.y),$=new Kn(U.i,U.x,U.y),i=t.next,a=U.prev;return t.next=U,U.prev=t,e.next=i,i.prev=e,$.next=e,e.prev=$,a.next=$,$.prev=a,$}function JH(t,U,e,$){let i=new Kn(t,U,e);return $?(i.next=$.next,i.prev=$,$.next.prev=i,$.next=i):(i.prev=i,i.next=i),i}function i_(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Kn(t,U,e){this.i=t,this.x=U,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function S8(t,U,e,$){let i=0;for(let a=U,_=e-$;a<e;a+=$)i+=(t[_]-t[a])*(t[a+1]+t[_+1]),_=a;return i}var a_=class t{static area(U){let e=U.length,$=0;for(let i=e-1,a=0;a<e;i=a++)$+=U[i].x*U[a].y-U[a].x*U[i].y;return $*.5}static isClockWise(U){return t.area(U)<0}static triangulateShape(U,e){let $=[],i=[],a=[];QH(U),EH($,U);let _=U.length;e.forEach(QH);for(let c=0;c<e.length;c++)i.push(_),_+=e[c].length,EH($,e[c]);let s=d8.triangulate($,i);for(let c=0;c<s.length;c+=3)a.push(s.slice(c,c+3));return a}};function QH(t){let U=t.length;U>2&&t[U-1].equals(t[0])&&t.pop()}function EH(t,U){for(let e=0;e<U.length;e++)t.push(U[e].x),t.push(U[e].y)}var vi=class t extends eU{constructor(U=1,e=32,$=16,i=0,a=Math.PI*2,_=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:U,widthSegments:e,heightSegments:$,phiStart:i,phiLength:a,thetaStart:_,thetaLength:s},e=Math.max(3,Math.floor(e)),$=Math.max(2,Math.floor($));let c=Math.min(_+s,Math.PI),o=0,n=[],r=new F,d=new F,H=[],h=[],D=[],A=[];for(let l=0;l<=$;l++){let T=[],B=l/$,b=0;l===0&&_===0?b=.5/e:l===$&&c===Math.PI&&(b=-.5/e);for(let x=0;x<=e;x++){let O=x/e;r.x=-U*Math.cos(i+O*a)*Math.sin(_+B*s),r.y=U*Math.cos(_+B*s),r.z=U*Math.sin(i+O*a)*Math.sin(_+B*s),h.push(r.x,r.y,r.z),d.copy(r).normalize(),D.push(d.x,d.y,d.z),A.push(O+b,1-B),T.push(o++)}n.push(T)}for(let l=0;l<$;l++)for(let T=0;T<e;T++){let B=n[l][T+1],b=n[l][T],x=n[l+1][T],O=n[l+1][T+1];(l!==0||_>0)&&H.push(B,b,O),(l!==$-1||c<Math.PI)&&H.push(b,x,O)}this.setIndex(H),this.setAttribute("position",new R0(h,3)),this.setAttribute("normal",new R0(D,3)),this.setAttribute("uv",new R0(A,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radius,U.widthSegments,U.heightSegments,U.phiStart,U.phiLength,U.thetaStart,U.thetaLength)}};var $i=class t extends eU{constructor(U=1,e=.4,$=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:U,tube:e,radialSegments:$,tubularSegments:i,arc:a},$=Math.floor($),i=Math.floor(i);let _=[],s=[],c=[],o=[],n=new F,r=new F,d=new F;for(let H=0;H<=$;H++)for(let h=0;h<=i;h++){let D=h/i*a,A=H/$*Math.PI*2;r.x=(U+e*Math.cos(A))*Math.cos(D),r.y=(U+e*Math.cos(A))*Math.sin(D),r.z=e*Math.sin(A),s.push(r.x,r.y,r.z),n.x=U*Math.cos(D),n.y=U*Math.sin(D),d.subVectors(r,n).normalize(),c.push(d.x,d.y,d.z),o.push(h/i),o.push(H/$)}for(let H=1;H<=$;H++)for(let h=1;h<=i;h++){let D=(i+1)*H+h-1,A=(i+1)*(H-1)+h-1,l=(i+1)*(H-1)+h,T=(i+1)*H+h;_.push(D,A,T),_.push(A,l,T)}this.setIndex(_),this.setAttribute("position",new R0(s,3)),this.setAttribute("normal",new R0(c,3)),this.setAttribute("uv",new R0(o,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radius,U.tube,U.radialSegments,U.tubularSegments,U.arc)}};var Fs=class t extends eU{constructor(U=new Cs(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,$=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:U,tubularSegments:e,radius:$,radialSegments:i,closed:a};let _=U.computeFrenetFrames(e,a);this.tangents=_.tangents,this.normals=_.normals,this.binormals=_.binormals;let s=new F,c=new F,o=new K0,n=new F,r=[],d=[],H=[],h=[];D(),this.setIndex(h),this.setAttribute("position",new R0(r,3)),this.setAttribute("normal",new R0(d,3)),this.setAttribute("uv",new R0(H,2));function D(){for(let B=0;B<e;B++)A(B);A(a===!1?e:0),T(),l()}function A(B){n=U.getPointAt(B/e,n);let b=_.normals[B],x=_.binormals[B];for(let O=0;O<=i;O++){let K=O/i*Math.PI*2,P=Math.sin(K),p=-Math.cos(K);c.x=p*b.x+P*x.x,c.y=p*b.y+P*x.y,c.z=p*b.z+P*x.z,c.normalize(),d.push(c.x,c.y,c.z),s.x=n.x+$*c.x,s.y=n.y+$*c.y,s.z=n.z+$*c.z,r.push(s.x,s.y,s.z)}}function l(){for(let B=1;B<=e;B++)for(let b=1;b<=i;b++){let x=(i+1)*(B-1)+(b-1),O=(i+1)*B+(b-1),K=(i+1)*B+b,P=(i+1)*(B-1)+b;h.push(x,O,P),h.push(O,K,P)}}function T(){for(let B=0;B<=e;B++)for(let b=0;b<=i;b++)o.x=B/e,o.y=b/i,H.push(o.x,o.y)}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}toJSON(){let U=super.toJSON();return U.path=this.parameters.path.toJSON(),U}static fromJSON(U){return new t(new n8[U.path.type]().fromJSON(U.path),U.tubularSegments,U.radius,U.radialSegments,U.closed)}};var yi=class extends he{static get type(){return"MeshStandardMaterial"}constructor(U){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new C0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new C0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.defines={STANDARD:""},this.color.copy(U.color),this.roughness=U.roughness,this.metalness=U.metalness,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.roughnessMap=U.roughnessMap,this.metalnessMap=U.metalnessMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.envMapIntensity=U.envMapIntensity,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}},ge=class extends yi{static get type(){return"MeshPhysicalMaterial"}constructor(U){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ZU(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new C0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new C0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new C0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(U)}get anisotropy(){return this._anisotropy}set anisotropy(U){this._anisotropy>0!=U>0&&this.version++,this._anisotropy=U}get clearcoat(){return this._clearcoat}set clearcoat(U){this._clearcoat>0!=U>0&&this.version++,this._clearcoat=U}get iridescence(){return this._iridescence}set iridescence(U){this._iridescence>0!=U>0&&this.version++,this._iridescence=U}get dispersion(){return this._dispersion}set dispersion(U){this._dispersion>0!=U>0&&this.version++,this._dispersion=U}get sheen(){return this._sheen}set sheen(U){this._sheen>0!=U>0&&this.version++,this._sheen=U}get transmission(){return this._transmission}set transmission(U){this._transmission>0!=U>0&&this.version++,this._transmission=U}copy(U){return super.copy(U),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=U.anisotropy,this.anisotropyRotation=U.anisotropyRotation,this.anisotropyMap=U.anisotropyMap,this.clearcoat=U.clearcoat,this.clearcoatMap=U.clearcoatMap,this.clearcoatRoughness=U.clearcoatRoughness,this.clearcoatRoughnessMap=U.clearcoatRoughnessMap,this.clearcoatNormalMap=U.clearcoatNormalMap,this.clearcoatNormalScale.copy(U.clearcoatNormalScale),this.dispersion=U.dispersion,this.ior=U.ior,this.iridescence=U.iridescence,this.iridescenceMap=U.iridescenceMap,this.iridescenceIOR=U.iridescenceIOR,this.iridescenceThicknessRange=[...U.iridescenceThicknessRange],this.iridescenceThicknessMap=U.iridescenceThicknessMap,this.sheen=U.sheen,this.sheenColor.copy(U.sheenColor),this.sheenColorMap=U.sheenColorMap,this.sheenRoughness=U.sheenRoughness,this.sheenRoughnessMap=U.sheenRoughnessMap,this.transmission=U.transmission,this.transmissionMap=U.transmissionMap,this.thickness=U.thickness,this.thicknessMap=U.thicknessMap,this.attenuationDistance=U.attenuationDistance,this.attenuationColor.copy(U.attenuationColor),this.specularIntensity=U.specularIntensity,this.specularIntensityMap=U.specularIntensityMap,this.specularColor.copy(U.specularColor),this.specularColorMap=U.specularColorMap,this}},Yt=class extends he{static get type(){return"MeshPhongMaterial"}constructor(U){super(),this.isMeshPhongMaterial=!0,this.color=new C0(16777215),this.specular=new C0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new C0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.specular.copy(U.specular),this.shininess=U.shininess,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}};var St=class extends he{static get type(){return"MeshLambertMaterial"}constructor(U){super(),this.isMeshLambertMaterial=!0,this.color=new C0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new C0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=ws,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}};function os(t,U,e){return!t||!e&&t.constructor===U?t:typeof U.BYTES_PER_ELEMENT=="number"?new U(t):Array.prototype.slice.call(t)}function X8(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function G8(t){function U(i,a){return t[i]-t[a]}let e=t.length,$=new Array(e);for(let i=0;i!==e;++i)$[i]=i;return $.sort(U),$}function MH(t,U,e){let $=t.length,i=new t.constructor($);for(let a=0,_=0;_!==$;++a){let s=e[a]*U;for(let c=0;c!==U;++c)i[_++]=t[s+c]}return i}function D4(t,U,e,$){let i=1,a=t[0];for(;a!==void 0&&a[$]===void 0;)a=t[i++];if(a===void 0)return;let _=a[$];if(_!==void 0)if(Array.isArray(_))do _=a[$],_!==void 0&&(U.push(a.time),e.push.apply(e,_)),a=t[i++];while(a!==void 0);else if(_.toArray!==void 0)do _=a[$],_!==void 0&&(U.push(a.time),_.toArray(e,e.length)),a=t[i++];while(a!==void 0);else do _=a[$],_!==void 0&&(U.push(a.time),e.push(_)),a=t[i++];while(a!==void 0)}var K$=class{constructor(U,e,$,i){this.parameterPositions=U,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor($),this.sampleValues=e,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(U){let e=this.parameterPositions,$=this._cachedIndex,i=e[$],a=e[$-1];t:{U:{let _;e:{$:if(!(U<i)){for(let s=$+2;;){if(i===void 0){if(U<a)break $;return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===s)break;if(a=i,i=e[++$],U<i)break U}_=e.length;break e}if(!(U>=a)){let s=e[1];U<s&&($=2,a=s);for(let c=$-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===c)break;if(i=a,a=e[--$-1],U>=a)break U}_=$,$=0;break e}break t}for(;$<_;){let s=$+_>>>1;U<e[s]?_=s:$=s+1}if(i=e[$],a=e[$-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,a,i)}return this.interpolate_($,a,U,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(U){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=U*i;for(let _=0;_!==i;++_)e[_]=$[a+_];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xn=class extends K${constructor(U,e,$,i){super(U,e,$,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sr,endingEnd:Sr}}intervalChanged_(U,e,$){let i=this.parameterPositions,a=U-2,_=U+1,s=i[a],c=i[_];if(s===void 0)switch(this.getSettings_().endingStart){case Xr:a=U,s=2*e-$;break;case Gr:a=i.length-2,s=e+i[a]-i[a+1];break;default:a=U,s=$}if(c===void 0)switch(this.getSettings_().endingEnd){case Xr:_=U,c=2*$-e;break;case Gr:_=1,c=$+i[1]-i[0];break;default:_=U-1,c=e}let o=($-e)*.5,n=this.valueSize;this._weightPrev=o/(e-s),this._weightNext=o/(c-$),this._offsetPrev=a*n,this._offsetNext=_*n}interpolate_(U,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=U*s,o=c-s,n=this._offsetPrev,r=this._offsetNext,d=this._weightPrev,H=this._weightNext,h=($-e)/(i-e),D=h*h,A=D*h,l=-d*A+2*d*D-d*h,T=(1+d)*A+(-1.5-2*d)*D+(-.5+d)*h+1,B=(-1-H)*A+(1.5+H)*D+.5*h,b=H*A-H*D;for(let x=0;x!==s;++x)a[x]=l*_[n+x]+T*_[o+x]+B*_[c+x]+b*_[r+x];return a}},Sn=class extends K${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=U*s,o=c-s,n=($-e)/(i-e),r=1-n;for(let d=0;d!==s;++d)a[d]=_[o+d]*r+_[c+d]*n;return a}},Xn=class extends K${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U){return this.copySampleValue_(U-1)}},Ye=class{constructor(U,e,$,i){if(U===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+U);this.name=U,this.times=os(e,this.TimeBufferType),this.values=os($,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(U){let e=U.constructor,$;if(e.toJSON!==this.toJSON)$=e.toJSON(U);else{$={name:U.name,times:os(U.times,Array),values:os(U.values,Array)};let i=U.getInterpolation();i!==U.DefaultInterpolation&&($.interpolation=i)}return $.type=U.ValueTypeName,$}InterpolantFactoryMethodDiscrete(U){return new Xn(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodLinear(U){return new Sn(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodSmooth(U){return new xn(this.times,this.values,this.getValueSize(),U)}setInterpolation(U){let e;switch(U){case wi:e=this.InterpolantFactoryMethodDiscrete;break;case Vi:e=this.InterpolantFactoryMethodLinear;break;case kc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(U!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wi;case this.InterpolantFactoryMethodLinear:return Vi;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(U){if(U!==0){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]+=U}return this}scale(U){if(U!==1){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]*=U}return this}trim(U,e){let $=this.times,i=$.length,a=0,_=i-1;for(;a!==i&&$[a]<U;)++a;for(;_!==-1&&$[_]>e;)--_;if(++_,a!==0||_!==i){a>=_&&(_=Math.max(_,1),a=_-1);let s=this.getValueSize();this.times=$.slice(a,_),this.values=this.values.slice(a*s,_*s)}return this}validate(){let U=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),U=!1);let $=this.times,i=this.values,a=$.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),U=!1);let _=null;for(let s=0;s!==a;s++){let c=$[s];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,c),U=!1;break}if(_!==null&&_>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,c,_),U=!1;break}_=c}if(i!==void 0&&X8(i))for(let s=0,c=i.length;s!==c;++s){let o=i[s];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,o),U=!1;break}}return U}optimize(){let U=this.times.slice(),e=this.values.slice(),$=this.getValueSize(),i=this.getInterpolation()===kc,a=U.length-1,_=1;for(let s=1;s<a;++s){let c=!1,o=U[s],n=U[s+1];if(o!==n&&(s!==1||o!==U[0]))if(i)c=!0;else{let r=s*$,d=r-$,H=r+$;for(let h=0;h!==$;++h){let D=e[r+h];if(D!==e[d+h]||D!==e[H+h]){c=!0;break}}}if(c){if(s!==_){U[_]=U[s];let r=s*$,d=_*$;for(let H=0;H!==$;++H)e[d+H]=e[r+H]}++_}}if(a>0){U[_]=U[a];for(let s=a*$,c=_*$,o=0;o!==$;++o)e[c+o]=e[s+o];++_}return _!==U.length?(this.times=U.slice(0,_),this.values=e.slice(0,_*$)):(this.times=U,this.values=e),this}clone(){let U=this.times.slice(),e=this.values.slice(),$=this.constructor,i=new $(this.name,U,e);return i.createInterpolant=this.createInterpolant,i}};Ye.prototype.TimeBufferType=Float32Array;Ye.prototype.ValueBufferType=Float32Array;Ye.prototype.DefaultInterpolation=Vi;var x$=class extends Ye{constructor(U,e,$){super(U,e,$)}};x$.prototype.ValueTypeName="bool";x$.prototype.ValueBufferType=Array;x$.prototype.DefaultInterpolation=wi;x$.prototype.InterpolantFactoryMethodLinear=void 0;x$.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Ye{};gs.prototype.ValueTypeName="color";var vt=class extends Ye{};vt.prototype.ValueTypeName="number";var Gn=class extends K${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=($-e)/(i-e),o=U*s;for(let n=o+s;o!==n;o+=4)Ue.slerpFlat(a,0,_,o-s,_,o,c);return a}},yt=class extends Ye{InterpolantFactoryMethodLinear(U){return new Gn(this.times,this.values,this.getValueSize(),U)}};yt.prototype.ValueTypeName="quaternion";yt.prototype.InterpolantFactoryMethodSmooth=void 0;var S$=class extends Ye{constructor(U,e,$){super(U,e,$)}};S$.prototype.ValueTypeName="string";S$.prototype.ValueBufferType=Array;S$.prototype.DefaultInterpolation=wi;S$.prototype.InterpolantFactoryMethodLinear=void 0;S$.prototype.InterpolantFactoryMethodSmooth=void 0;var zt=class extends Ye{};zt.prototype.ValueTypeName="vector";var Rs=class{constructor(U="",e=-1,$=[],i=LA){this.name=U,this.tracks=$,this.duration=e,this.blendMode=i,this.uuid=ot(),this.duration<0&&this.resetDuration()}static parse(U){let e=[],$=U.tracks,i=1/(U.fps||1);for(let _=0,s=$.length;_!==s;++_)e.push(L8($[_]).scale(i));let a=new this(U.name,U.duration,e,U.blendMode);return a.uuid=U.uuid,a}static toJSON(U){let e=[],$=U.tracks,i={name:U.name,duration:U.duration,tracks:e,uuid:U.uuid,blendMode:U.blendMode};for(let a=0,_=$.length;a!==_;++a)e.push(Ye.toJSON($[a]));return i}static CreateFromMorphTargetSequence(U,e,$,i){let a=e.length,_=[];for(let s=0;s<a;s++){let c=[],o=[];c.push((s+a-1)%a,s,(s+1)%a),o.push(0,1,0);let n=G8(c);c=MH(c,1,n),o=MH(o,1,n),!i&&c[0]===0&&(c.push(a),o.push(o[0])),_.push(new vt(".morphTargetInfluences["+e[s].name+"]",c,o).scale(1/$))}return new this(U,-1,_)}static findByName(U,e){let $=U;if(!Array.isArray(U)){let i=U;$=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<$.length;i++)if($[i].name===e)return $[i];return null}static CreateClipsFromMorphTargetSequences(U,e,$){let i={},a=/^([\w-]*?)([\d]+)$/;for(let s=0,c=U.length;s<c;s++){let o=U[s],n=o.name.match(a);if(n&&n.length>1){let r=n[1],d=i[r];d||(i[r]=d=[]),d.push(o)}}let _=[];for(let s in i)_.push(this.CreateFromMorphTargetSequence(s,i[s],e,$));return _}static parseAnimation(U,e){if(!U)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let $=function(r,d,H,h,D){if(H.length!==0){let A=[],l=[];D4(H,A,l,h),A.length!==0&&D.push(new r(d,A,l))}},i=[],a=U.name||"default",_=U.fps||30,s=U.blendMode,c=U.length||-1,o=U.hierarchy||[];for(let r=0;r<o.length;r++){let d=o[r].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let H={},h;for(h=0;h<d.length;h++)if(d[h].morphTargets)for(let D=0;D<d[h].morphTargets.length;D++)H[d[h].morphTargets[D]]=-1;for(let D in H){let A=[],l=[];for(let T=0;T!==d[h].morphTargets.length;++T){let B=d[h];A.push(B.time),l.push(B.morphTarget===D?1:0)}i.push(new vt(".morphTargetInfluence["+D+"]",A,l))}c=H.length*_}else{let H=".bones["+e[r].name+"]";$(zt,H+".position",d,"pos",i),$(yt,H+".quaternion",d,"rot",i),$(zt,H+".scale",d,"scl",i)}}return i.length===0?null:new this(a,c,i,s)}resetDuration(){let U=this.tracks,e=0;for(let $=0,i=U.length;$!==i;++$){let a=this.tracks[$];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].trim(0,this.duration);return this}validate(){let U=!0;for(let e=0;e<this.tracks.length;e++)U=U&&this.tracks[e].validate();return U}optimize(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].optimize();return this}clone(){let U=[];for(let e=0;e<this.tracks.length;e++)U.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,U,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function f8(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vt;case"vector":case"vector2":case"vector3":case"vector4":return zt;case"color":return gs;case"quaternion":return yt;case"bool":case"boolean":return x$;case"string":return S$}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function L8(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let U=f8(t.type);if(t.times===void 0){let e=[],$=[];D4(t.keys,e,$,"value"),t.times=e,t.values=$}return U.parse!==void 0?U.parse(t):new U(t.name,t.times,t.values,t.interpolation)}var T$={enabled:!1,files:{},add:function(t,U){this.enabled!==!1&&(this.files[t]=U)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},fn=class{constructor(U,e,$){let i=this,a=!1,_=0,s=0,c,o=[];this.onStart=void 0,this.onLoad=U,this.onProgress=e,this.onError=$,this.itemStart=function(n){s++,a===!1&&i.onStart!==void 0&&i.onStart(n,_,s),a=!0},this.itemEnd=function(n){_++,i.onProgress!==void 0&&i.onProgress(n,_,s),_===s&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(n){i.onError!==void 0&&i.onError(n)},this.resolveURL=function(n){return c?c(n):n},this.setURLModifier=function(n){return c=n,this},this.addHandler=function(n,r){return o.push(n,r),this},this.removeHandler=function(n){let r=o.indexOf(n);return r!==-1&&o.splice(r,2),this},this.getHandler=function(n){for(let r=0,d=o.length;r<d;r+=2){let H=o[r],h=o[r+1];if(H.global&&(H.lastIndex=0),H.test(n))return h}return null}}},vs=new fn,U$=class{constructor(U){this.manager=U!==void 0?U:vs,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(U,e){let $=this;return new Promise(function(i,a){$.load(U,i,e,a)})}parse(){}setCrossOrigin(U){return this.crossOrigin=U,this}setWithCredentials(U){return this.withCredentials=U,this}setPath(U){return this.path=U,this}setResourcePath(U){return this.resourcePath=U,this}setRequestHeader(U){return this.requestHeader=U,this}};U$.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wt={},Ln=class extends Error{constructor(U,e){super(U),this.response=e}},__=class extends U${constructor(U){super(U)}load(U,e,$,i){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=T$.get(U);if(a!==void 0)return this.manager.itemStart(U),setTimeout(()=>{e&&e(a),this.manager.itemEnd(U)},0),a;if(Wt[U]!==void 0){Wt[U].push({onLoad:e,onProgress:$,onError:i});return}Wt[U]=[],Wt[U].push({onLoad:e,onProgress:$,onError:i});let _=new Request(U,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),s=this.mimeType,c=this.responseType;fetch(_).then(o=>{if(o.status===200||o.status===0){if(o.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||o.body===void 0||o.body.getReader===void 0)return o;let n=Wt[U],r=o.body.getReader(),d=o.headers.get("X-File-Size")||o.headers.get("Content-Length"),H=d?parseInt(d):0,h=H!==0,D=0,A=new ReadableStream({start(l){T();function T(){r.read().then(({done:B,value:b})=>{if(B)l.close();else{D+=b.byteLength;let x=new ProgressEvent("progress",{lengthComputable:h,loaded:D,total:H});for(let O=0,K=n.length;O<K;O++){let P=n[O];P.onProgress&&P.onProgress(x)}l.enqueue(b),T()}},B=>{l.error(B)})}}});return new Response(A)}else throw new Ln(`fetch for "${o.url}" responded with ${o.status}: ${o.statusText}`,o)}).then(o=>{switch(c){case"arraybuffer":return o.arrayBuffer();case"blob":return o.blob();case"document":return o.text().then(n=>new DOMParser().parseFromString(n,s));case"json":return o.json();default:if(s===void 0)return o.text();{let r=/charset="?([^;"\s]*)"?/i.exec(s),d=r&&r[1]?r[1].toLowerCase():void 0,H=new TextDecoder(d);return o.arrayBuffer().then(h=>H.decode(h))}}}).then(o=>{T$.add(U,o);let n=Wt[U];delete Wt[U];for(let r=0,d=n.length;r<d;r++){let H=n[r];H.onLoad&&H.onLoad(o)}}).catch(o=>{let n=Wt[U];if(n===void 0)throw this.manager.itemError(U),o;delete Wt[U];for(let r=0,d=n.length;r<d;r++){let H=n[r];H.onError&&H.onError(o)}this.manager.itemError(U)}).finally(()=>{this.manager.itemEnd(U)}),this.manager.itemStart(U)}setResponseType(U){return this.responseType=U,this}setMimeType(U){return this.mimeType=U,this}};var mn=class extends U${constructor(U){super(U)}load(U,e,$,i){this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=this,_=T$.get(U);if(_!==void 0)return a.manager.itemStart(U),setTimeout(function(){e&&e(_),a.manager.itemEnd(U)},0),_;let s=qa("img");function c(){n(),T$.add(U,this),e&&e(this),a.manager.itemEnd(U)}function o(r){n(),i&&i(r),a.manager.itemError(U),a.manager.itemEnd(U)}function n(){s.removeEventListener("load",c,!1),s.removeEventListener("error",o,!1)}return s.addEventListener("load",c,!1),s.addEventListener("error",o,!1),U.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),a.manager.itemStart(U),s.src=U,s}};var zi=class extends U${constructor(U){super(U)}load(U,e,$,i){let a=new zU,_=new mn(this.manager);return _.setCrossOrigin(this.crossOrigin),_.setPath(this.path),_.load(U,function(s){a.image=s,a.needsUpdate=!0,e!==void 0&&e(a)},$,i),a}},Ua=class extends sU{constructor(U,e=1){super(),this.isLight=!0,this.type="Light",this.color=new C0(U),this.intensity=e}dispose(){}copy(U,e){return super.copy(U,e),this.color.copy(U.color),this.intensity=U.intensity,this}toJSON(U){let e=super.toJSON(U);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},us=class extends Ua{constructor(U,e,$){super(U,$),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sU.DEFAULT_UP),this.updateMatrix(),this.groundColor=new C0(e)}copy(U,e){return super.copy(U,e),this.groundColor.copy(U.groundColor),this}},lo=new Z0,WH=new F,wH=new F,s_=class{constructor(U){this.camera=U,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K0(512,512),this.map=null,this.mapPass=null,this.matrix=new Z0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Na,this._frameExtents=new K0(1,1),this._viewportCount=1,this._viewports=[new tU(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(U){let e=this.camera,$=this.matrix;WH.setFromMatrixPosition(U.matrixWorld),e.position.copy(WH),wH.setFromMatrixPosition(U.target.matrixWorld),e.lookAt(wH),e.updateMatrixWorld(),lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lo),$.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),$.multiply(lo)}getViewport(U){return this._viewports[U]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(U){return this.camera=U.camera.clone(),this.intensity=U.intensity,this.bias=U.bias,this.radius=U.radius,this.mapSize.copy(U.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let U={};return this.intensity!==1&&(U.intensity=this.intensity),this.bias!==0&&(U.bias=this.bias),this.normalBias!==0&&(U.normalBias=this.normalBias),this.radius!==1&&(U.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(U.mapSize=this.mapSize.toArray()),U.camera=this.camera.toJSON(!1).object,delete U.camera.matrix,U}},Cn=class extends s_{constructor(){super(new EU(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(U){let e=this.camera,$=qi*2*U.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=U.distance||e.far;($!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=$,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(U)}copy(U){return super.copy(U),this.focus=U.focus,this}},Js=class extends Ua{constructor(U,e,$=0,i=Math.PI/3,a=0,_=2){super(U,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sU.DEFAULT_UP),this.updateMatrix(),this.target=new sU,this.distance=$,this.angle=i,this.penumbra=a,this.decay=_,this.map=null,this.shadow=new Cn}get power(){return this.intensity*Math.PI}set power(U){this.intensity=U/Math.PI}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.angle=U.angle,this.penumbra=U.penumbra,this.decay=U.decay,this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}},VH=new Z0,Fa=new F,ho=new F,kn=class extends s_{constructor(){super(new EU(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K0(4,2),this._viewportCount=6,this._viewports=[new tU(2,1,1,1),new tU(0,1,1,1),new tU(3,1,1,1),new tU(1,1,1,1),new tU(3,0,1,1),new tU(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(U,e=0){let $=this.camera,i=this.matrix,a=U.distance||$.far;a!==$.far&&($.far=a,$.updateProjectionMatrix()),Fa.setFromMatrixPosition(U.matrixWorld),$.position.copy(Fa),ho.copy($.position),ho.add(this._cubeDirections[e]),$.up.copy(this._cubeUps[e]),$.lookAt(ho),$.updateMatrixWorld(),i.makeTranslation(-Fa.x,-Fa.y,-Fa.z),VH.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(VH)}},Qs=class extends Ua{constructor(U,e,$=0,i=2){super(U,e),this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=i,this.shadow=new kn}get power(){return this.intensity*4*Math.PI}set power(U){this.intensity=U/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.decay=U.decay,this.shadow=U.shadow.clone(),this}},Fn=class extends s_{constructor(){super(new O$(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Ua{constructor(U,e){super(U,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sU.DEFAULT_UP),this.updateMatrix(),this.target=new sU,this.shadow=new Fn}dispose(){this.shadow.dispose()}copy(U){return super.copy(U),this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}};var X$=class{static decodeText(U){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(U);let e="";for(let $=0,i=U.length;$<i;$++)e+=String.fromCharCode(U[$]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(U){let e=U.lastIndexOf("/");return e===-1?"./":U.slice(0,e+1)}static resolveURL(U,e){return typeof U!="string"||U===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(U)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(U)||/^data:.*,.*$/i.test(U)||/^blob:.*$/i.test(U)?U:e+U)}},Es=class extends eU{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(U){return super.copy(U),this.instanceCount=U.instanceCount,this}toJSON(){let U=super.toJSON();return U.instanceCount=this.instanceCount,U.isInstancedBufferGeometry=!0,U}};var Ms=class extends U${constructor(U){super(U),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(U){return this.options=U,this}load(U,e,$,i){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=this,_=T$.get(U);if(_!==void 0){if(a.manager.itemStart(U),_.then){_.then(o=>{e&&e(o),a.manager.itemEnd(U)}).catch(o=>{i&&i(o)});return}return setTimeout(function(){e&&e(_),a.manager.itemEnd(U)},0),_}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader;let c=fetch(U,s).then(function(o){return o.blob()}).then(function(o){return createImageBitmap(o,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(o){return T$.add(U,o),e&&e(o),a.manager.itemEnd(U),o}).catch(function(o){i&&i(o),T$.remove(U),a.manager.itemError(U),a.manager.itemEnd(U)});T$.add(U,c),a.manager.itemStart(U)}};var Yn="\\[\\]\\.:\\/",m8=new RegExp("["+Yn+"]","g"),vn="[^"+Yn+"]",C8="[^"+Yn.replace("\\.","")+"]",k8=/((?:WC+[\/:])*)/.source.replace("WC",vn),F8=/(WCOD+)?/.source.replace("WCOD",C8),g8=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vn),R8=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vn),u8=new RegExp("^"+k8+F8+g8+R8+"$"),J8=["material","materials","bones","map"],gn=class{constructor(U,e,$){let i=$||DU.parseTrackName(e);this._targetGroup=U,this._bindings=U.subscribe_(e,i)}getValue(U,e){this.bind();let $=this._targetGroup.nCachedObjects_,i=this._bindings[$];i!==void 0&&i.getValue(U,e)}setValue(U,e){let $=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=$.length;i!==a;++i)$[i].setValue(U,e)}bind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=U.length;e!==$;++e)U[e].bind()}unbind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=U.length;e!==$;++e)U[e].unbind()}},DU=class t{constructor(U,e,$){this.path=e,this.parsedPath=$||t.parseTrackName(e),this.node=t.findNode(U,this.parsedPath.nodeName),this.rootNode=U,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(U,e,$){return U&&U.isAnimationObjectGroup?new t.Composite(U,e,$):new t(U,e,$)}static sanitizeNodeName(U){return U.replace(/\s/g,"_").replace(m8,"")}static parseTrackName(U){let e=u8.exec(U);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+U);let $={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=$.nodeName&&$.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=$.nodeName.substring(i+1);J8.indexOf(a)!==-1&&($.nodeName=$.nodeName.substring(0,i),$.objectName=a)}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+U);return $}static findNode(U,e){if(e===void 0||e===""||e==="."||e===-1||e===U.name||e===U.uuid)return U;if(U.skeleton){let $=U.skeleton.getBoneByName(e);if($!==void 0)return $}if(U.children){let $=function(a){for(let _=0;_<a.length;_++){let s=a[_];if(s.name===e||s.uuid===e)return s;let c=$(s.children);if(c)return c}return null},i=$(U.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(U,e){U[e]=this.targetObject[this.propertyName]}_getValue_array(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)U[e++]=$[i]}_getValue_arrayElement(U,e){U[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(U,e){this.resolvedProperty.toArray(U,e)}_setValue_direct(U,e){this.targetObject[this.propertyName]=U[e]}_setValue_direct_setNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++]}_setValue_array_setNeedsUpdate(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(U,e){this.resolvedProperty[this.propertyIndex]=U[e]}_setValue_arrayElement_setNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(U,e){this.resolvedProperty.fromArray(U,e)}_setValue_fromArray_setNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(U,e){this.bind(),this.getValue(U,e)}_setValue_unbound(U,e){this.bind(),this.setValue(U,e)}bind(){let U=this.node,e=this.parsedPath,$=e.objectName,i=e.propertyName,a=e.propertyIndex;if(U||(U=t.findNode(this.rootNode,e.nodeName),this.node=U),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!U){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let o=e.objectIndex;switch($){case"materials":if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}U=U.material.materials;break;case"bones":if(!U.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}U=U.skeleton.bones;for(let n=0;n<U.length;n++)if(U[n].name===o){o=n;break}break;case"map":if("map"in U){U=U.map;break}if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}U=U.material.map;break;default:if(U[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}U=U[$]}if(o!==void 0){if(U[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,U);return}U=U[o]}}let _=U[i];if(_===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",U);return}let s=this.Versioning.None;this.targetObject=U,U.needsUpdate!==void 0?s=this.Versioning.NeedsUpdate:U.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!U.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!U.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}U.morphTargetDictionary[a]!==void 0&&(a=U.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=_,this.propertyIndex=a}else _.fromArray!==void 0&&_.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=_):Array.isArray(_)?(c=this.BindingType.EntireArray,this.resolvedProperty=_):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};DU.Composite=gn;DU.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};DU.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};DU.prototype.GetterByBindingType=[DU.prototype._getValue_direct,DU.prototype._getValue_array,DU.prototype._getValue_arrayElement,DU.prototype._getValue_toArray];DU.prototype.SetterByBindingTypeAndVersioning=[[DU.prototype._setValue_direct,DU.prototype._setValue_direct_setNeedsUpdate,DU.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[DU.prototype._setValue_array,DU.prototype._setValue_array_setNeedsUpdate,DU.prototype._setValue_array_setMatrixWorldNeedsUpdate],[DU.prototype._setValue_arrayElement,DU.prototype._setValue_arrayElement_setNeedsUpdate,DU.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[DU.prototype._setValue_fromArray,DU.prototype._setValue_fromArray_setNeedsUpdate,DU.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Np=new Float32Array(1);var qH=new Z0,Ws=class{constructor(U,e,$=0,i=1/0){this.ray=new v$(U,e),this.near=$,this.far=i,this.camera=null,this.layers=new Za,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(U,e){this.ray.set(U,e)}setFromCamera(U,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(U.x,U.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(U.x,U.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(U){return qH.identity().extractRotation(U.matrixWorld),this.ray.origin.setFromMatrixPosition(U.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qH),this}intersectObject(U,e=!0,$=[]){return Rn(U,this,$,e),$.sort(jH),$}intersectObjects(U,e=!0,$=[]){for(let i=0,a=U.length;i<a;i++)Rn(U[i],this,$,e);return $.sort(jH),$}};function jH(t,U){return t.distance-U.distance}function Rn(t,U,e,$){let i=!0;if(t.layers.test(U.layers)&&t.raycast(U,e)===!1&&(i=!1),i===!0&&$===!0){let a=t.children;for(let _=0,s=a.length;_<s;_++)Rn(a[_],U,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var ys=new Uint16Array([1311,1319,1324,1332,1312,1284,1326,1337,1334,1338,1341,1352,1352,1362,1366,1383,1383,1382,1378,1378,1378,1382,1384,1386,1386,1390,1393,1409,1409,1420,1434,1450,1440,1459,1450,1398,1429,1449,1465,1473,1463,1458,1456,1460,1465,1468,1473,1481,1490,1498,1504,1506,1510,1516,1522,1528,1543,1543,1552,1562,1578,1578,1580,1583,1590,1590,1591,1591,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1311,1319,1324,1332,1312,1284,1326,1334,1334,1338,1341,1352,1352,1362,1366,1375,1375,1372,1368,1370,1370,1366,1367,1371,1371,1374,1378,1385,1393,1404,1416,1427,1446,1456,1451,1439,1393,1400,1447,1464,1458,1454,1453,1455,1458,1463,1469,1478,1489,1494,1500,1504,1507,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1314,1284,1337,1295,1295,1345,1369,1368,1368,1370,1365,1358,1358,1356,1361,1358,1358,1353,1352,1356,1356,1358,1361,1363,1363,1367,1372,1379,1386,1395,1406,1416,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1500,1504,1510,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1577,1577,1577,1579,1582,1586,1582,1585,1584,1587,1593,1596,1599,1165,1146,1223,1251,1251,1346,1377,1377,1377,1377,1370,1361,1361,1355,1355,1349,1349,1345,1345,1348,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1498,1501,1504,1504,1506,1510,1516,1516,1521,1527,1535,1535,1540,1543,1548,1548,1550,1553,1557,1557,1560,1566,1570,1573,1574,1575,1574,1579,1582,1588,1591,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1349,1349,1345,1345,1347,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1416,1427,1435,1445,1456,1459,1444,1440,1443,1445,1446,1448,1450,1455,1460,1470,1485,1485,1489,1490,1490,1490,1493,1500,1509,1509,1514,1519,1528,1528,1531,1535,1539,1539,1542,1543,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1346,1340,1338,1338,1339,1341,1341,1342,1344,1347,1354,1358,1362,1367,1374,1382,1389,1397,1403,1412,1423,1431,1436,1436,1439,1438,1444,1448,1450,1456,1456,1460,1465,1478,1478,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1196,1169,1177,1347,1347,1347,1319,1359,1359,1365,1365,1351,1351,1340,1336,1332,1329,1327,1327,1330,1333,1336,1336,1341,1343,1351,1355,1358,1362,1371,1375,1382,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1535,1541,1546,1551,1555,1557,1547,1551,1553,1558,1560,1562,1564,1325,1342,1288,1361,1361,1300,1260,1346,1346,1364,1360,1355,1343,1334,1329,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1477,1477,1478,1478,1484,1488,1492,1492,1497,1501,1505,1508,1511,1512,1514,1516,1519,1519,1523,1528,1533,1536,1541,1541,1541,1544,1547,1552,1552,1554,1558,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1381,1389,1396,1403,1422,1422,1437,1449,1466,1466,1473,1475,1468,1468,1461,1457,1462,1462,1466,1469,1472,1472,1477,1479,1483,1487,1492,1496,1499,1502,1505,1507,1509,1510,1512,1514,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1320,1319,1316,1318,1322,1329,1343,1327,1326,1355,1370,1367,1365,1360,1363,1365,1368,1381,1381,1387,1397,1399,1399,1426,1461,1471,1471,1473,1454,1467,1467,1457,1454,1457,1457,1460,1468,1469,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1302,1314,1332,1339,1316,1285,1327,1377,1362,1302,1328,1337,1328,1318,1315,1313,1312,1312,1314,1321,1335,1356,1296,1244,1319,1370,1375,1372,1367,1367,1364,1367,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1453,1453,1460,1468,1468,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1516,1520,1521,1525,1525,1528,1525,1527,1529,1530,1530,1535,1538,1285,1329,1305,1315,1311,1360,1356,1354,1357,1337,1342,1337,1324,1314,1311,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1449,1453,1455,1464,1467,1469,1469,1471,1471,1475,1480,1484,1486,1490,1492,1494,1497,1499,1501,1505,1506,1509,1511,1513,1515,1516,1520,1521,1523,1525,1525,1529,1530,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1395,1396,1433,1433,1439,1439,1394,1394,1431,1451,1451,1451,1444,1441,1440,1445,1451,1456,1458,1460,1461,1466,1468,1471,1476,1480,1483,1486,1488,1491,1493,1497,1501,1502,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1308,1312,1320,1326,1292,1302,1302,1250,1241,1272,1272,1349,1397,1397,1397,1389,1383,1384,1384,1392,1406,1436,1436,1409,1430,1402,1402,1430,1451,1451,1447,1441,1438,1439,1443,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1282,1264,1235,1183,1184,1188,1244,1321,1317,1328,1333,1322,1315,1308,1309,1290,1319,1335,1361,1276,1294,1294,1193,1212,1308,1308,1375,1400,1406,1406,1403,1402,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1504,1506,1506,1506,1508,1512,1509,1509,1511,1512,1512,1512,1515,1172,1130,1149,1235,1221,1198,1235,1321,1311,1337,1323,1315,1311,1316,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1442,1445,1449,1453,1454,1457,1455,1461,1460,1463,1467,1474,1480,1484,1493,1508,1508,1485,1464,1504,1504,1510,1506,1504,1504,1507,1510,1509,1509,1510,1514,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1291,1300,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1397,1397,1394,1407,1388,1363,1393,1434,1438,1448,1447,1437,1437,1428,1426,1433,1430,1428,1431,1432,1435,1437,1441,1445,1449,1453,1455,1459,1461,1474,1474,1482,1490,1515,1515,1498,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1300,1300,1304,1316,1326,1326,1347,1345,1341,1341,1356,1330,1352,1352,1315,1334,1397,1397,1399,1400,1396,1383,1379,1390,1409,1422,1366,1426,1446,1448,1444,1442,1426,1415,1414,1416,1417,1418,1422,1424,1428,1431,1434,1438,1442,1446,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1288,1239,1246,1304,1287,1291,1302,1305,1300,1300,1294,1291,1269,1269,1286,1288,1295,1295,1299,1306,1318,1318,1328,1337,1348,1348,1341,1368,1393,1393,1392,1391,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1418,1422,1424,1428,1431,1434,1438,1442,1449,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1495,1505,1505,1508,1503,1502,1502,1507,1515,1518,1522,1525,1527,1277,1275,1283,1285,1282,1282,1281,1273,1256,1256,1254,1251,1254,1254,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1329,1329,1336,1347,1359,1368,1372,1364,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1410,1412,1415,1420,1424,1428,1431,1430,1436,1436,1442,1449,1461,1461,1465,1472,1485,1485,1493,1498,1502,1502,1496,1494,1499,1499,1505,1521,1511,1501,1507,1536,1252,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1321,1329,1336,1347,1359,1368,1372,1364,1353,1346,1346,1351,1360,1374,1361,1369,1374,1377,1378,1378,1378,1379,1382,1384,1388,1392,1396,1400,1404,1414,1414,1418,1422,1432,1432,1437,1443,1454,1454,1459,1466,1476,1476,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1246,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1238,1246,1253,1253,1261,1266,1262,1268,1269,1276,1281,1290,1293,1297,1302,1308,1310,1311,1313,1312,1316,1321,1328,1334,1342,1349,1353,1357,1359,1361,1366,1367,1370,1374,1378,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1225,1225,1226,1208,1208,1208,1209,1208,1206,1206,1204,1202,1205,1205,1208,1210,1217,1217,1228,1240,1248,1255,1256,1260,1268,1274,1275,1281,1285,1289,1292,1295,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1472,1476,1478,1481,1480,1483,1479,1482,1488,1495,1504,1512,1513,1511,1195,1195,1195,1192,1192,1192,1194,1192,1190,1190,1190,1188,1193,1193,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1378,1378,1383,1388,1400,1400,1404,1402,1414,1414,1420,1425,1434,1434,1441,1446,1451,1456,1457,1459,1463,1470,1473,1475,1476,1478,1480,1485,1489,1494,1497,1497,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1285,1286,1292,1298,1303,1308,1303,1307,1311,1322,1322,1328,1330,1342,1342,1343,1348,1359,1359,1365,1372,1384,1384,1389,1395,1407,1407,1412,1417,1422,1428,1433,1439,1445,1448,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1183,1187,1191,1197,1207,1214,1204,1212,1217,1221,1232,1235,1242,1245,1249,1251,1256,1260,1264,1268,1274,1278,1282,1291,1291,1295,1300,1313,1313,1316,1321,1333,1333,1335,1340,1350,1350,1355,1363,1374,1374,1382,1387,1398,1398,1404,1410,1417,1421,1427,1431,1437,1443,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1173,1173,1160,1158,1154,1154,1152,1151,1152,1153,1154,1157,1159,1163,1168,1173,1178,1183,1188,1191,1194,1202,1209,1214,1219,1225,1233,1235,1238,1245,1249,1253,1256,1261,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1350,1350,1355,1363,1374,1374,1382,1387,1394,1398,1404,1410,1417,1421,1427,1431,1437,1443,1447,1449,1457,1462,1468,1478,1516,1493,1476,1472,1468,1471,1473,1475,1153,1153,1150,1149,1147,1143,1141,1142,1141,1143,1146,1148,1152,1157,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1256,1265,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1344,1344,1349,1355,1361,1366,1373,1372,1378,1384,1389,1396,1401,1407,1413,1418,1424,1430,1436,1441,1447,1453,1462,1474,1498,1480,1475,1471,1467,1472,1473,1473,1146,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1249,1256,1256,1259,1264,1270,1262,1268,1277,1284,1284,1290,1295,1305,1305,1312,1318,1330,1330,1335,1340,1344,1351,1357,1364,1370,1376,1382,1387,1393,1399,1403,1409,1419,1426,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1147,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1158,1166,1173,1179,1181,1184,1195,1207,1200,1201,1200,1223,1223,1226,1228,1233,1233,1236,1237,1241,1241,1243,1247,1256,1256,1263,1272,1276,1276,1283,1288,1299,1299,1305,1309,1314,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1135,1137,1134,1133,1129,1125,1125,1129,1130,1135,1144,1166,1109,1055,1097,1141,1179,1148,1177,1189,1210,1224,1218,1135,1096,1225,1225,1228,1227,1227,1227,1229,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1428,1436,1443,1452,1465,1460,1439,1462,1462,1463,1466,1464,1464,1457,1120,1126,1128,1131,1130,1129,1129,1133,1137,1108,1096,1171,1046,924,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1313,1319,1325,1332,1337,1336,1342,1346,1353,1357,1362,1367,1375,1383,1388,1396,1404,1417,1430,1444,1453,1453,1414,1418,1457,1457,1447,1460,1460,1460,1475,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1223,1227,1227,1232,1236,1245,1243,1249,1246,1252,1260,1263,1268,1273,1279,1285,1292,1296,1301,1305,1311,1317,1322,1328,1334,1339,1345,1348,1353,1362,1366,1370,1378,1385,1410,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,936,897,1132,1192,1192,1217,1225,1106,1106,1087,1131,1197,1197,1231,1225,1210,1210,1210,1189,1219,1219,1224,1231,1232,1242,1244,1244,1249,1253,1257,1260,1269,1273,1280,1285,1291,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1357,1361,1368,1379,1400,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1104,1112,1121,1137,1117,1070,1098,1124,1174,1175,1118,1124,1058,986,986,1090,1176,1214,1214,1221,1221,1100,1100,1131,1229,1222,1222,1220,1216,1205,1205,1210,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1361,1361,1368,1379,1400,1400,1419,1446,1388,1388,1410,1440,1440,1440,1448,1457,1475,1475,1492,1090,1099,1113,1127,1141,1098,1125,1165,1185,1140,1140,1126,1123,1016,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1200,1200,1207,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1289,1295,1301,1305,1311,1309,1313,1316,1326,1326,1330,1333,1343,1343,1349,1356,1374,1374,1386,1402,1435,1435,1426,1439,1434,1434,1410,1448,1464,1464,1469,1087,1096,1107,1122,1138,1143,1163,1187,1178,1140,1140,1129,1143,1010,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1202,1200,1207,1207,1222,1215,1144,1161,1227,1231,1231,1235,1239,1241,1244,1250,1254,1261,1265,1269,1274,1280,1285,1288,1294,1300,1304,1306,1310,1318,1318,1320,1323,1334,1334,1339,1347,1361,1361,1370,1382,1406,1406,1418,1424,1426,1426,1411,1431,1451,1453,1451,1087,1096,1107,1122,1138,1163,1163,1187,1178,1140,1140,1129,1143,1010,1010,969,1048,1136,1136,1208,1222,1151,1151,1120,1199,1213,1203,1194,1188,1187,1192,1201,1198,1163,1206,1193,1177,1215,1225,1225,1228,1231,1234,1238,1245,1250,1256,1260,1263,1269,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1361,1370,1382,1406,1406,1418,1424,1422,1426,1411,1431,1451,1453,1451,1087,1094,1097,1128,1128,1119,1119,1115,1163,1049,1049,1105,1128,939,939,904,943,1126,1126,1205,1215,1195,1195,1182,1202,1200,1190,1183,1181,1184,1190,1192,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1349,1357,1364,1381,1381,1394,1383,1393,1403,1414,1402,1420,1423,1424,1050,1066,1066,1111,1139,1115,1115,1135,1128,994,994,1013,1089,914,914,826,896,1115,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1273,1273,1275,1283,1289,1282,1287,1295,1294,1294,1297,1296,1309,1309,1315,1316,1326,1326,1331,1338,1344,1350,1359,1365,1373,1383,1409,1412,1407,1408,1413,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,914,826,896,976,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1204,1221,1221,1221,1218,1214,1210,1211,1217,1220,1223,1229,1232,1235,1244,1244,1249,1253,1257,1257,1266,1270,1277,1277,1283,1288,1288,1288,1292,1292,1301,1301,1305,1307,1312,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,900,750,826,941,1063,1177,1191,1190,1192,1181,1174,1169,1165,1166,1181,1187,1198,1180,1212,1220,1208,1214,1213,1212,1210,1201,1200,1216,1223,1223,1226,1229,1238,1238,1242,1247,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1295,1295,1296,1300,1303,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1133,1093,1130,1127,1134,1140,1140,1126,907,816,816,782,828,1009,944,703,733,856,1007,1127,1181,1184,1182,1174,1173,1164,1167,1172,1188,1199,1204,1197,1192,1214,1204,1211,1213,1215,1214,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1291,1295,1296,1300,1303,1307,1310,1317,1325,1332,1337,1343,1351,1361,1367,1373,1379,1384,1392,1111,1144,1144,1142,1142,1137,1137,1104,882,737,785,804,876,990,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1197,1192,1214,1204,1211,1213,1215,1194,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1246,1246,1252,1258,1270,1267,1267,1265,1256,1210,1262,1276,1280,1278,1280,1284,1286,1292,1300,1306,1313,1319,1333,1342,1356,1371,1375,1356,1374,1382,1386,1106,1105,1105,1128,1141,1133,1133,1045,871,768,754,778,864,955,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1134,1127,1197,1210,1212,1193,1200,1207,1207,1193,1200,1208,1208,1209,1211,1215,1215,1221,1221,1227,1227,1234,1240,1254,1254,1258,1257,1260,1238,1261,1274,1273,1272,1277,1278,1283,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1106,1105,1105,1128,1141,1130,1133,1045,871,768,754,778,864,955,938,756,731,751,941,1075,1171,1170,1174,1182,1184,1189,1153,1129,1177,1183,1058,1058,1004,1145,1210,1210,1200,1195,1206,1206,1206,1202,1201,1201,1203,1205,1209,1209,1213,1215,1221,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1114,1116,1112,1110,1105,1125,1130,1036,851,684,667,799,937,968,943,941,760,728,887,1060,1171,1174,1163,1163,1188,1201,1192,1161,1144,1165,1057,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1215,1218,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1294,1297,1298,1300,1306,1320,1332,1348,1349,1323,1319,1326,1372,1372,1098,1091,1096,1099,1114,1121,1116,1054,850,619,617,764,943,1002,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1208,1211,1215,1218,1221,1226,1229,1238,1246,1253,1255,1257,1259,1255,1277,1272,1274,1214,1226,1291,1287,1296,1308,1320,1332,1346,1287,1287,1281,1277,1365,1365,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1003,1049,1136,1204,1204,1094,1056,1100,1100,1175,1188,1186,1186,1186,1185,1187,1189,1191,1194,1198,1201,1206,1211,1218,1227,1236,1246,1259,1265,1267,1257,1253,1274,1270,1269,1186,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,904,949,821,750,813,934,1132,1179,1193,1193,1151,1179,1118,1118,1100,1169,945,945,1065,1143,1184,1184,1105,1050,1076,1076,1154,1184,1184,1181,1182,1178,1180,1182,1184,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1004,1013,991,1004,1019,1038,1049,1014,835,689,682,738,869,914,765,875,919,812,1113,1113,1183,1191,1194,1194,1134,1158,1092,1092,1112,1186,972,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1119,1119,1055,1075,1298,1298,1346,1353,1273,1273,1220,1224,1355,1355,948,958,970,984,999,1015,1029,1019,916,817,769,799,868,891,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1182,1187,1191,1198,1207,1217,1232,1245,1259,1279,1224,1207,1282,1286,1298,1298,1264,1184,1098,1098,1103,1129,1324,1324,1339,1304,1313,1313,1292,1274,1357,1357,953,956,957,970,986,1e3,1014,1029,1009,890,788,824,866,860,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,1060,1149,1188,1182,1167,1060,1075,1146,1162,1163,1154,1168,1168,1166,1165,1163,1164,1165,1168,1173,1179,1189,1205,1223,1240,1245,1250,1259,1266,1271,1278,1276,1282,1282,1260,1219,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1349,1349,953,956,957,970,986,1e3,1014,1029,1009,890,824,824,866,860,830,830,916,976,1171,1171,1182,1184,1185,1185,1158,1181,1180,1180,1186,1186,1182,1181,1187,1189,1170,1087,1092,1095,1152,1089,1115,1029,1115,1159,1169,1161,1158,1158,1159,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1335,1349,969,966,978,993,1010,992,1007,1007,1016,1027,1045,1045,1033,1008,1031,1031,1092,1123,1161,1161,1179,1183,1179,1179,1070,1163,1166,1166,1178,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1257,1257,1231,1136,1291,1291,1264,1262,1322,1322,1329,1323,1320,1322,974,979,985,994,998,990,1006,1006,1026,1021,1061,1061,1093,1112,1116,1116,1120,1140,1165,1165,1174,1171,1176,1176,1018,1147,1184,1175,1181,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1154,1158,1162,1167,1181,1196,1190,1190,1203,1209,1231,1231,1243,1247,1260,1260,1258,1262,1274,1274,1275,1227,1226,1226,1237,1287,1286,1284,1309,1307,1305,1306,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1116,1116,1120,1140,1165,1165,1174,1171,1179,1176,1018,1147,1184,1175,1181,1179,1175,1178,1182,1179,1168,1162,1167,1162,1119,1057,880,875,1003,1131,1091,1139,1152,1147,1145,1143,1143,1144,1144,1149,1159,1174,1174,1183,1191,1214,1214,1229,1229,1254,1254,1258,1268,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1122,1122,1121,1119,1155,1155,1160,1158,1163,1164,1166,1171,1174,1175,1172,1170,1168,1170,1175,1164,1154,1160,1162,1149,1062,1044,899,895,1010,1086,1077,1114,1148,1139,1139,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,963,967,960,960,958,960,971,971,983,995,1021,1021,1036,1046,1060,1060,1087,1099,1112,1133,1141,1148,1158,1157,1158,1162,1165,1165,1161,1161,1163,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1101,1079,1120,1134,1131,1131,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1277,1265,1284,1257,1250,1251,1251,1261,1270,1263,1265,1267,1267,1270,951,952,948,948,946,949,959,959,970,981,1008,1008,1021,1032,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1079,1079,1120,1134,1131,1131,1129,1124,1125,1125,1127,1132,1133,1133,1138,1147,1160,1160,1171,1181,1187,1194,1204,1224,1242,1248,1258,1274,1253,1250,1241,1196,1248,1259,1254,1259,1259,1284,950,947,939,939,939,940,948,948,959,971,994,994,1006,1018,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1156,1154,1157,1153,1146,1143,1140,1141,1130,1130,1131,1136,1125,1125,1132,1137,1124,1124,1119,1116,1110,1110,1114,1113,1122,1122,1126,1133,1143,1143,1153,1160,1167,1173,1181,1194,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,950,947,939,939,939,940,948,948,959,971,982,994,1006,1018,1028,1038,1048,1055,1057,1040,1050,1065,1081,1111,1124,1119,1116,1123,1123,1125,1134,1138,1139,1138,1118,1131,1131,1135,1132,1130,1130,1129,1126,1129,1129,1125,1125,1117,1117,1111,1111,1106,1106,1108,1108,1115,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,946,938,920,920,925,930,935,941,950,958,964,973,983,994,1002,1009,1018,1029,1039,1034,1031,1044,1058,1081,1096,1089,1078,1082,1083,1085,1098,1113,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1111,1111,1106,1106,1108,1108,1111,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1177,1183,1190,1197,1244,1235,1225,1223,1192,1203,1260,1213,1213,1221,919,917,925,925,923,927,935,942,950,957,960,963,973,982,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1128,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1104,1102,1101,1102,1103,1110,1099,1105,1101,1105,1105,1104,1106,1112,1119,1125,1129,1132,1143,1147,1154,1162,1163,1178,1197,1203,1213,1195,1223,1227,1227,1221,923,925,932,932,928,931,939,947,952,956,958,959,965,971,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1099,1099,1112,1118,1122,1122,1117,1114,1115,1115,1111,1105,1094,1094,1089,1087,1081,1081,1083,1085,1081,1088,1092,1092,1096,1102,1095,1094,1098,1102,1097,1103,1106,1111,1116,1122,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,923,925,932,932,928,931,939,947,952,956,958,959,965,971,975,984,992,1001,1010,1003,1010,1015,1016,1025,1032,1031,1030,1024,1024,1030,1036,1052,1052,1063,1079,1094,1094,1090,1087,1090,1090,1094,1087,1078,1078,1076,1073,1069,1068,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,929,932,945,943,936,936,940,945,951,957,958,957,957,960,962,966,972,980,989,998,1007,1014,1015,1029,1029,1031,1025,1019,1019,1025,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1111,1116,1119,1124,1133,1140,1127,1134,1142,1154,1154,1159,1168,1179,933,944,955,944,931,927,933,940,946,952,954,955,957,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1059,1064,1069,1073,1078,1083,1078,1078,1078,1075,1076,1072,1072,1072,1074,1078,1084,1082,1084,1092,1092,1096,1105,1118,1118,1127,1135,1145,1145,1149,1159,1169,930,939,945,936,924,916,925,934,941,946,949,951,952,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1038,1038,1042,1048,1050,1050,1044,1042,1042,1045,1047,1048,1048,1048,1048,1047,1047,1047,1050,1053,1057,1063,1070,1070,1072,1073,1071,1068,1066,1063,1064,1065,1065,1069,1071,1070,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,930,939,945,936,924,916,925,934,941,946,949,951,952,951,950,955,955,963,974,973,973,977,988,1021,1021,1037,1036,965,965,1010,1039,1041,1041,1040,1042,1047,1050,1044,1040,1037,1037,1039,1041,1043,1044,1047,1044,1046,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,917,922,910,917,913,911,915,922,928,934,937,937,937,933,930,938,938,946,955,961,961,966,977,1003,1003,1013,1023,1029,1029,1037,1043,1007,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1063,1072,1072,1078,1084,1098,1098,1108,1113,1121,1121,1125,1134,1154,873,883,893,904,906,904,904,908,915,924,928,922,922,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1037,1037,1042,1036,1024,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1041,1044,1047,1045,1040,1018,1057,1056,1049,1049,1045,1045,1044,1044,1045,1046,1045,1045,1046,1050,1061,1061,1069,1073,1089,1089,1097,1102,1113,1113,1118,1128,1140,850,863,875,888,894,891,892,902,902,910,913,908,908,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1028,1037,1042,1036,1002,1007,1032,1034,1041,1042,1036,1006,1024,1034,1034,1036,1036,1029,1035,1040,1044,1046,1052,1054,1051,1027,1022,1044,1052,1045,1045,1042,1034,1040,1040,1042,1040,1039,1039,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,850,863,875,888,894,891,892,902,902,910,913,908,908,906,906,912,912,915,922,926,926,934,942,963,963,974,987,1004,1022,1030,1026,1028,1030,1014,976,1016,1033,1036,1031,1031,1035,1038,1035,1033,1030,1028,1030,1035,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,834,843,845,864,864,866,872,883,883,885,883,884,884,885,888,893,893,896,902,913,913,920,928,936,946,958,969,983,998,1008,1012,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1037,1041,1051,1051,1064,1071,1075,1077,1081,1093,1098,1055,1064,1061,1095,811,820,833,854,854,857,863,867,867,862,859,869,869,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,993,993,1028,1022,1022,1022,988,851,1028,1028,1034,1031,964,964,964,1025,1030,1030,1030,1017,1027,1045,1041,1062,1073,1076,1076,1082,1087,1064,1057,1058,1095,806,806,822,843,843,847,850,849,849,842,837,858,858,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,999,1006,1015,1020,1023,1026,1028,1027,1028,1028,1e3,1020,1017,1008,1008,1010,1017,919,919,813,916,907,907,901,855,1032,1032,1040,1034,881,881,894,1017,1031,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,806,806,822,843,843,847,850,849,849,842,837,858,858,864,867,871,876,879,880,873,878,885,892,898,904,910,918,928,935,943,954,966,975,981,984,992,1006,1015,1023,1028,1015,1015,1011,1003,1001,1001,1005,1012,799,799,761,848,905,905,913,924,1029,1029,1031,1031,856,856,857,999,1032,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,803,804,810,820,820,826,828,827,827,832,841,850,850,849,849,852,858,864,867,869,873,877,883,889,895,903,912,919,923,926,937,949,959,961,960,973,990,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,799,799,761,848,905,905,913,924,1029,1029,1031,1031,914,856,857,999,1032,1031,1028,1022,928,967,889,859,856,973,1057,1069,1065,1072,1085,1064,1093,800,799,802,808,808,816,823,823,823,825,834,841,844,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,949,959,961,960,973,1004,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,786,786,789,856,974,974,934,980,1006,1013,1016,1015,860,783,683,897,995,1025,1039,939,878,918,932,854,853,954,1048,1065,1065,1069,1083,1083,1098,798,794,794,798,798,809,819,822,819,819,825,831,836,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,933,946,949,953,963,995,985,1005,1009,992,992,985,981,975,975,982,989,996,996,995,991,1001,1001,995,993,1e3,1004,1007,1009,882,803,820,928,997,1021,1036,1006,949,933,951,870,893,972,1018,1057,1061,1065,1078,1087,1092]);function ia(t,U){let e=Math.max(0,Math.min(80,40+t/2)),$=Math.max(0,Math.min(80,40+U/2)),i=Math.min(79,Math.floor(e)),a=Math.min(79,Math.floor($)),_=a*81+i,s=e-i,c=$-a,o=ys[_]*(1-s)+ys[_+1]*s,n=ys[_+81]*(1-s)+ys[_+82]*s;return((1-c)*o+c*n)*.01}var Q8=[[80.3,.17,4.73,.47],[67.1,-.51,.73,.42],[55.1,.55,2.91,.91],[49.6,.14,5.84,1],[44.7,-.27,1.63,.93],[40.6,.32,3.56,.86],[37.8,1.52,.11,.65],[34.5,.67,2.29,.72],[32.4,-.85,5.18,.56],[28.9,.19,3.19,.65],[26.7,.43,4.82,.53],[24.2,1.21,2.56,.42],[20.6,-.19,.24,.48],[17.2,.32,4.44,.38],[15.9,1.64,1.35,.27],[13.5,-.58,2.24,.25],[12.1,.84,5.38,.24],[10.6,.21,.68,.21],[8.7,-.25,5.62,.21],[7.3,1.22,.42,.175],[5.9,.41,3.13,.15],[4.8,-1.09,4.14,.09],[3.71,.69,2.47,.083],[2.82,-.34,.3,.063],[2.21,1.57,5.75,.04],[1.56,.38,3.55,.035],[1.19,-.47,4.33,.024],[.86,2.15,2.43,.016]],uU=[];for(let[t,U,e,$]of Q8){let i=2*Math.PI/t,a=i*Math.cos(U),_=i*Math.sin(U),s=Math.sqrt(9.81*i);uU.push({kx:a,kz:_,omega:s,phase:e,a:$}),$>.7&&uU.push({kx:2*a,kz:2*_,omega:2*s,phase:2*e-Math.PI/2,a:.095*$})}var E8=Math.sqrt(8*uU.reduce((t,U)=>t+U.a*U.a,0));for(let t of uU)t.a/=E8,t.k=Math.hypot(t.kx,t.kz);var Re=t=>t.weather==="storm"?1:t.weather==="rain"?.45:0,yn=t=>t.weather==="storm"?3.6:t.weather==="rain"?1.15:.35,lt=t=>Number.isFinite(t.waveHeight)?Math.min(6,Math.max(.1,t.waveHeight)):yn(t),e$=lt;function YU(t,U,e,$,i=0){let a=0;for(let _ of uU){let s=i>0?Math.exp(-i*_.k):1;a+=s*_.a*Math.sin(U*_.kx+e*_.kz+_.phase-$*_.omega)}return a*e$(t)}function t$(t,U=0){let e=Math.exp(-Math.max(0,U)/6);return t.vis*(1-Re(t)*(.28+.34*e))}var _e=[{id:"hole",name:"Great Blue Hole",en:"Great Blue Hole",country:"Belize",region:"Lighthouse Reef",kind:"Limestone drop-off",lat:17.316,lon:-87.535,particles:.65,coverage:"Modeled from a geological profile",survey:"The upper rim follows a published 1998 profile and the roughly 300 m diameter of the hole. No local depth grid was available.",spawn:{x:0,z:0,depth:7,pitch:-.09},vis:31,flow:.08,temp:27,radius:42,brief:"Swim right along the shallow reef until the sand drops away into deep blue. Keep the limestone wall on your left and watch for Caribbean reef sharks in the open water.",accuracy:"The wall drops steeply at about 15 m. The model covers only the upper 40 m and excludes the deeper caves. Rock and coral locations are estimates.",source:"https://eo.belspo.be/en/news/great-blue-hole-belize"},{id:"kelp",name:"Kelp Forest",en:"Monterey Bay",country:"USA",region:"Monterey Bay, CA",kind:"Cold-water kelp canopy",lat:36.6288717,lon:-121.9159084,particles:1.3,coverage:"Surveyed seafloor \xB7 2 m grid",survey:"USGS and CSUMB published the survey in 2016. This 160 \xD7 160 m section has 6,561 valid samples spaced 2 m apart. Elevations use NAVD88 with no tidal correction.",spawn:{x:0,z:0,depth:7,pitch:-.07},vis:16,flow:.13,temp:13,radius:38,brief:"Swim between the kelp and look up at the gas bladders that hold the blades near the surface. Look for fish by the rocks. Stop kicking and watch the blades and drifting particles move out of sync in the surge.",accuracy:"The survey off Lovers Point defines the seafloor used for kelp anchoring, obstacle avoidance and collisions. The simulation places the extra rocks, kelp and animals.",source:"https://doi.org/10.5066/F70Z71C8"},{id:"wreck",name:"SS Thistlegorm",en:"SS Thistlegorm",country:"Egypt",region:"Strait of Gubal, Red Sea",kind:"Wreck bow and foredeck",lat:27.8085,lon:33.9187,particles:.8,coverage:"Modeled from ship dimensions",survey:"The model uses published diagrams from the 2017 and 2022 photogrammetry studies. The original point cloud and a seafloor grid were unavailable.",spawn:{x:-7,z:7,depth:15.5,yaw:.4,pitch:-.32},vis:26,flow:.17,temp:25,radius:52,brief:"Approach the bow from the port side and follow the anchor chain to the windlass. Swim above the foredeck to spot paired bollards, hatches and the mast. The current picks up alongside the hull.",accuracy:"The reconstruction follows the published bow layout, 17.7 m beam and approximate seafloor depth of 32 m. It covers the forward exterior only. The deck, anchor chain and marine growth are approximations.",source:"https://thethistlegormproject.com/3d-photogrammetry-survey/"},{id:"reef",name:"Coral Gardens",en:"Carrie Bow Cay",country:"Belize",region:"Carrie Bow Cay",kind:"Sandy reef channel",lat:16.8,lon:-88.08333,particles:1,coverage:"Museum scans \xB7 Modeled habitat",survey:"The grooved brain coral from near Carrie Bow Cay (USNM 74947) and the maze coral from the Bahamas (USNM 1174917) each use 150,000 triangles up close.",spawn:{x:0,z:0,depth:5,pitch:-.15},vis:23,flow:.05,temp:28,radius:38,brief:"Follow the white sand between two reef ridges. Watch a hawksbill turtle feed at the reef edge or see fish scatter if you approach too fast. Kick near the bottom and look back as the current carries the sand away.",accuracy:"No depth survey of the whole reef was available. The layout of the channel, coral patches and fish schools is an estimate based on the local habitat.",source:"https://3d.si.edu/object/3d/diploria-labyrinthiformis:87738412-3acd-45d1-bff4-3ab67093470e"},{id:"anemone",name:"Bunaken Island",en:"Bunaken Island",country:"Indonesia",region:"North Sulawesi",kind:"Shallow anemone reef",lat:1.62379,lon:124.76114,particles:1.7,coverage:"Modeled habitat",survey:"The scene draws on a 2010 survey of anemonefish and a 2018 remote sensing study of the reef. The pin marks the island area. No local depth grid was available.",spawn:{x:-.31,z:-1.1,depth:4.2,pitch:-.29,yaw:-.11},vis:24,flow:.11,temp:29,radius:38,brief:"Look for magnificent sea anemones on the ledge ahead. Stop kicking and wait for the ocellaris clownfish to peek out. Look left for a blue sea star and right for a bullmouth helmet shell in the sand.",accuracy:"The fringing reef and sandy slope are estimates. Museum scans provide the shapes of the corals, sea star and shell. The simulation sets their positions and colors.",source:"https://doi.org/10.1016/j.marpolbul.2017.10.067"}],V0=(t,U,e)=>Math.max(U,Math.min(e,t)),CU=(t,U,e)=>{let $=V0((e-t)/(U-t),0,1);return $*$*(3-2*$)};function cU(t){return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}var{sin:At,cos:$$,abs:ht,hypot:P4}=Math;function aa(t,U){return 154-P4(154-t,U)+.33*At(U*.76)+.18*$$(1.24*U)}function _a(t,U){return ht(t-1.8*At(U*.39)-.5*$$(U*.94))}function bt(t,U,e){let $=.18*At(U*1.9+.72*e)*$$(e*1.29)+.42*$$(.46*U+e*.7)*At(.31*e-U*.53)+.06*At(5.1*U+e)*$$(4.5*e);switch(t.id){case"hole":{let i=aa(U,e);return 7.8+CU(-12,4.3,i)*6.1+CU(3.9,5.1,i)*28.6+$+.6*At(e*.17)}case"kelp":return ia(U,e);case"anemone":return 5.94+.61*$+.41*At(U*.52-e*.27)+CU(5,27,-e+U*.24)*8.4;case"wreck":return 31.45+.48*$+.24*At(e*.22);default:return 8.45+$+.78*At(e*.23+U*.32)-CU(1,3.8,_a(U,e))*(1.25+1*$$(U*.77-e*.49))}}var Xt=t=>t>0||t<-48?0:8.85*Math.min(1,Math.pow(-t/17,.74)),JU=t=>17.2+2.5*CU(10.8,11,-t)-.018*t;function sa(t,U,e){if(t.id==="wreck"&&Math.abs(U)<Xt(e)){if(P4(U,e+23)<.52)return 11.8;if(ht(U)<2.1&&(ht(e+7.1)<.79||ht(e+24.4)<.79))return JU(e)-1.44;if(ht(U)>Xt(e)-.16&&(-e<10||-e>12&&-e<30))return JU(e)-.81;if(ht(ht(U)-Xt(e)+.87)<.35){for(let $ of[5.4,9.3,14.4,22,32])if(ht(ht(e+$)-.38)<.3)return JU(-$)-.82}if(ht(U)<3.29){for(let $ of[16,31,43])if(ht(e+$)<3.4)return JU(-$)-.46}return JU(e)}return bt(t,U,e)}function G$(t,U,e,$,i){let a=t.flow*(.68+.34*Math.sin(e*.22-U*.05+i*.053)+.26*Math.cos(i*.21+$*.37)),_=(t.id==="wreck"?1.18:t.id==="hole"?-.85:.4)+.48*Math.sin(e*.16+U*.27+i*.06)+.32*$$(i*.39),s=a*$$(_),c=a*At(_),o=0,n=e$(t);for(let r of uU){let d=r.k,H=U*r.kx+e*r.kz+r.phase-i*r.omega,h=n*r.a*r.omega*Math.exp(-d*Math.max(0,$)),D=h*At(H);s+=D*r.kx/d,c+=D*r.kz/d,o-=h*$$(H)}return{x:s,y:o,z:c}}var zn=`
uniform mat4 hullSpace;
uniform bool vessel;
float hullEdge(vec3 local){
 float bow=max(0.,-3.06-local.z);
 float w=1.485-bow*(.20+.14*bow);
 return max(abs(local.x)-w,max(local.z-4.17,-5.48-local.z));
}
`,T4=`
uniform vec4 impact; // drifting centre XZ, seconds from cylinder impact, energy
uniform float waterY,drain;
uniform vec2 maskRatio,entrySlope;

// Contact displaces the surface and leaves a moving, breaking ring of air.
// Calculate the radial derivative of a damped packet for the near normals.
vec2 contactSlope(vec2 w){
 vec2 d=w-impact.xy;
 float a=impact.z, r=length(d);
 float travel=.29+.97*a;
 float envelope=(r-travel)/(.19+.18*a);
 float energy=impact.w*exp(-1.53*a-envelope*envelope);
 float angle=(r-travel)*24.;
 vec2 cell=texture2D(wind,d*.86-a*.18).gb-.5;
 return energy*(d/(.045+r)*sin(angle+.53*cell.x)*.56+cell*.73);
}

float aeration(vec2 w){
 vec2 d=w-impact.xy;
 float a=impact.z;
 vec2 jitter=texture2D(surface,d*.68-vec2(.04,.025)*a).gb-.5;
 vec2 twist=d+jitter*.23;
 vec3 flecks=texture2D(wind,twist*1.26+.076*a).gba;
 vec2 film=texture2D(wind,twist*4.84+flecks.xy*.16).ba;
 float radius=length(twist*vec2(.94,1.15));
 float ring=(radius-.3-.56*a)/(.104+.165*a);
 float foam=exp(-ring*ring-a*1.4)*1.13;
 float footprint=length((twist-vec2(.27,0.))*vec2(1.14,1.59));
 foam+=exp(-2.85*footprint*footprint/(.52+a*.53)-a*.74);
 float holes=smoothstep(.16,.63,.78*flecks.x+.66*film.x);
 float lacy=(.09+film.x*.25+film.y*.82+flecks.y*.52)*holes;
 return clamp(impact.w*foam*lacy*(1.03+.69*jitter.x+.51*jitter.y),0.,1.);
}

// Ray length inside a short aerated volume. The narrow column initially
// follows the diver down, then rises and spreads. Resolve the intersection
// with the visible ray segment so the plume stops at the boat or wave.
float bubbleMist(vec3 eye,vec3 ray,float dist){
 float a=impact.z;
 float sinking=1.-exp(-max(a-.03,0.)*4.);
 vec3 centre=vec3(impact.x+.49*sinking,waterY-.52*sinking+.126*a,impact.y);
 vec3 scale=vec3(.26+.24*sinking+.12*a,.22+.42*sinking,.32+.15*a);
 vec3 e=eye-centre,v=ray;
 e.y-=dot(entrySlope,e.xz);
 v.y-=dot(entrySlope,v.xz);
 e/=scale;v/=scale;
 float axis=dot(v,v);
 float along=-dot(e,v)/axis;
 vec3 rel=e+v*along;
 float radial=dot(rel,rel);
 float h=sqrt(max(0.,2.52-radial)/axis);
 float from=max(0.,along-h), to=min(dist,along+h);
 if(to<=from)return 0.;
 vec3 tr=eye+ray*(from+to)*.5-centre;
 vec2 eddy=texture2D(surface,tr.zy*.52+tr.x*.46+a*vec2(.08,-.064)).gb-.5;
 vec2 turbulence=texture2D(surface,tr.xy*.79+tr.z*.42+eddy*.21+a*vec2(.18,-.21)).gb;
 float detail=.34+1.28*smoothstep(.19,.87,turbulence.x*.72+turbulence.y*.28+.84*eddy.x);
 float density=exp(-2.38*radial*max(.55,1.+.88*eddy.y))*detail;
 return impact.w*(1.-exp(-2.28*(to-from)*density))
   *smoothstep(.01,.18,a)*exp(-1.37*a);
}

// Refraction by residual drops on the *outside* of the mask, only after
// breaching. Pinned beads shrink while larger beads creep downward, with
// distinct release delays. The optical deflections are in display units.
vec4 beads(vec2 p, float age,float seed){
 vec2 cell=floor(p);
 float k=hash(cell+seed);
 float size=hash(cell-seed*2.7);
 vec2 q=fract(p)-.5;
 float run=max(0.,age-1.7*k);
 q+=vec2((k-.5)*.56,.16-.19*hash(cell+seed*1.42));
 q.y+=run*run*size*.205;
 q.x+=.029*sin(2.+q.y*8.+k*33.);
 float radius=(.045+.137*size*size)*(1.-smoothstep(.09,3.3,age)*.85);
 q.y*=1.-smoothstep(0.,1.,run)*.43;
 vec2 local=q/max(.009,radius);
 float r2=dot(local,local);
 float cap=(1.-smoothstep(.56,1.,r2))*smoothstep(.26,.52,k);
 float edge=cap*smoothstep(.24,.97,r2);
 float light=edge*(.021-.185*local.y)+.13*cap*exp(-24.*dot(local+vec2(.21,-.42),local+vec2(.21,-.42)));
 return vec4(local*cap*radius,light,edge);
}
vec4 maskFilm(vec2 uv){
 vec4 result=vec4(0.);
 if(drain<3.1){
  vec2 p=uv*maskRatio;
  vec4 biggest=beads(p*6.2,drain,8.);
  vec4 smallest=beads(p*18.3,drain*.87,41.);
  vec2 runoff=texture2D(surface,vec2(p.x*.86,p.y*.21+drain*.32)).gb-.5;
  result=vec4((biggest.xy*.19+smallest.xy*.078)/maskRatio,
     biggest.z+smallest.z*.66,biggest.w+smallest.w*.67);
  result.xy+=runoff*vec2(.053,.027)*exp(-7.*drain);
  result*=1.-smoothstep(1.75,3.1,drain);
 }
 if(impact.w>0.&&impact.z<.52){
  float wash=impact.w*smoothstep(.02,.145,impact.z)*(1.-smoothstep(.17,.52,impact.z));
  wash*=1.-smoothstep(.7,1.45,length(viewWorld[3].xz-impact.xy));
  vec2 q=uv*maskRatio+impact.z*vec2(.06,.72);
  vec2 rip=texture2D(surface,q*.61).gb-.5;
  vec2 lens=texture2D(wind,q*.35+rip*.15).rg-.5;
  result.xy+=(rip*.073+lens*.17)*wash/maskRatio;
  result.z+=wash*max(0.,.027+lens.g*.13);
 }
 return result;
}

// Approximate the geometry seen through Snell's window. The sampled ray
// must pass through the interface first. A nearby submerged object cannot
// be reflected into the sky or dragged across the air-water boundary.
vec3 throughSurface(vec3 skyColor,vec3 ray,vec3 bent,float ds,vec2 uv){
 vec3 ref=(ray*ds+bent*1.13)*mat3(viewWorld);
 vec2 proj=vec2(invProjection[0][0],invProjection[1][1]);
 vec2 other=.5-.5*ref.xy/(min(-.01,ref.z)*proj);
 vec2 q=uv+clamp(other-uv,-.122,.122);
 vec2 limit=min(q,1.-q);
 float edge=smoothstep(.0,.05,min(limit.x,limit.y));
 float z=texture2D(depthMap,q).x;
 float zw=texture2D(waveDepth,q).x;
 float d=metres(z);
 if(z<=zw || z>=.999999 || d>38.)return skyColor;
 float tr=edge*(1.-smoothstep(20.,38.,d));
 return mix(skyColor,texture2D(albedo,q).rgb,tr);
}

// A short reflected ray against the side of the boat. Confirm the candidate
// with the visible hull depth. Rays past the bow, beneath the water or off
// screen blend back to the environment rather than stretching edge pixels.
vec3 hullReflection(vec3 env,vec3 hit,vec3 ray){
 vec3 local=(hullSpace*vec4(hit,1.)).xyz;
 vec3 dir=mat3(hullSpace)*ray;
 vec2 safe=dir.xz+mix(vec2(-.0001),vec2(.0001),step(vec2(0.),dir.xz));
 vec2 ab=(vec2(-1.53,-4.28)-local.xz)/safe;
 vec2 cd=(vec2(1.53,4.19)-local.xz)/safe;
 vec2 start=min(ab,cd),finish=max(ab,cd);
 float u=max(start.x,start.y);
 if(u<0.||u>min(17.,min(finish.x,finish.y)))return env;
 float h=local.y+u*dir.y;
 if(h<-.2||h>3.72)return env;
 vec3 p=(hit+u*ray-viewWorld[3].xyz)*mat3(viewWorld);
 vec2 proj=vec2(invProjection[0][0],invProjection[1][1]);
 vec2 q=.5-.5*p.xy/(min(-.01,p.z)*proj);
 vec2 pad=min(q,1.-q);
 float edge=smoothstep(.0,.05,min(pad.x,pad.y));
 float z=texture2D(depthMap,q).x;
 if(z>=texture2D(waveDepth,q).x)return env;
 float facing=(1.-smoothstep(.32,1.33,abs(metres(z)+p.z)))*edge;
 return mix(env,texture2D(albedo,q).rgb,facing*.93);
}
`;function B4(){let U=cU(77291),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=new Float32Array(256*256),a=new Float32Array(256*256),_=new Float32Array(256),s=new Float32Array(256),c=96;for(let d=0;d<c;d++){let H=2*Math.PI*U(),h=(U()+U()-1)*1.38,D=3*Math.pow(15,d/c),A=Math.round(D*Math.cos(h)),l=Math.round(D*Math.sin(h));for(let x=0;x<256;x++){let O=2*Math.PI*A*x/256+H;_[x]=Math.sin(O),s[x]=Math.cos(O)}let T=A/D,B=l/D,b=6.7/D;for(let x=0;x<256;x++){let O=2*Math.PI*l*x/256,K=Math.sin(O),P=Math.cos(O);for(let p=0,I=x*256;p<256;p++,I++){let S=s[p]*P-_[p]*K;$[I]+=T*S,i[I]+=B*S,a[I]+=b*(_[p]*P+s[p]*K)}}}let o=d=>Math.max(0,Math.min(255,d+.5)),n=Float32Array.from({length:1024*2},()=>U());for(let d=0;d<256;d++)for(let H=0;H<256;H++){let h=H>>3,D=d>>3,A=d*256+H,l=10,T=10;for(let B=D-1;B<=D+1;B++)for(let b=h-1;b<=h+1;b++){let x=2*((b&31)+32*(B&31)),O=n[x]+b-H/8,K=n[x+1]+B-d/8,P=O*O+K*K;P<l?(T=l,l=P):P<T&&(T=P)}e[4*A]=o(127.5+$[A]*7.5),e[4*A+1]=o(127.5+i[A]*7.5),e[4*A+2]=o(127.5+a[A]*6),e[4*A+3]=o(255*Math.exp(-8*(Math.sqrt(T)-Math.sqrt(l))))}let r=new Ne(e,256,256);return r.magFilter=xU,r.minFilter=NU,r.anisotropy=4,r.generateMipmaps=!0,r.wrapS=r.wrapT=le,r.needsUpdate=!0,r}function M8(){let U=cU(945),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=Float32Array.from({length:256*256},()=>U()),a=(o,n)=>(o&255)+256*(n&255);function _(o,n,r){let d=Math.floor(o*r),H=Math.floor(n*r),h=o*r-d,D=n*r-H,A=(B,b)=>i[B%r+r*(b%r)],l=h*h*(3-2*h),T=D*D*(3-2*D);return((1-l)*A(d,H)+l*A(d+1,H))*(1-T)+((1-l)*A(d,H+1)+l*A(d+1,H+1))*T}let s=[[3,4],[5,-3],[2,6],[-7,1],[3,-8],[11,3],[-6,9],[4,13]];for(let o=0;o<256*2;o++)for(let n=0;n<256*2;n++){let r=n*.5,d=o*.5;for(let l=0;l<s.length;l++){let[T,B]=s[l],b=Math.sin(Math.PI/256*(T*n+B*o)+l*1.37)*36/(T*T+B*B);r+=b*T,d+=b*B}let H=Math.floor(r),h=Math.floor(d),D=r-H,A=d-h;$[a(H,h)]+=(1-D)*(1-A),$[a(H+1,h)]+=D*(1-A),$[a(H,h+1)]+=(1-D)*A,$[a(H+1,h+1)]+=D*A}for(let o=0;o<256;o++)for(let n=0;n<256;n++){let r=n/256,d=o/256,H=a(n,o)*4,h=$[H/4]*.6+.1*($[a(n+1,o)]+$[a(n-1,o)]+$[a(n,o-1)]+$[a(n,o+1)]);e[H]=Math.min(255,13*h),e[H+1]=255*(.56*_(r,d,4)+.27*_(r,d,8)+.17*_(r,d,16)),e[H+2]=255*(.52*_(r,d,16)+.31*_(r,d,32)+.17*_(r,d,64)),e[H+3]=255*U()}let c=new Ne(e,256,256);return c.magFilter=xU,c.minFilter=NU,c.generateMipmaps=!0,c.wrapS=c.wrapT=le,c.needsUpdate=!0,c}function W8(t,{hullSpace:U,vessel:e,wind:$,seaState:i,t:a}){let c=new Fe(1,1,256,156),o=c.attributes.position;for(let r=0;r<=156;r++)for(let d=0;d<=256;d++){let H=.71*Math.expm1(5.4*r/156),h=2*Math.PI*d/256;o.setXYZ(r*257+d,H*Math.cos(h),0,H*Math.sin(h))}let n=new j0(c,new MU({side:dU,uniforms:{harmonics:{value:t},hullSpace:U,vessel:e,wind:$,seaState:i,t:a},vertexShader:`
   varying vec3 local;
   uniform mat4 hullSpace;
   uniform sampler2D wind;
   uniform float t,seaState;
   uniform vec4 harmonics[${uU.length}];
   varying vec4 wave;
   void main(){
    vec2 xz=cameraPosition.xz+position.xz;
    vec2 slope=vec2(0.);
    float y=0.,squeeze=0.,wake=0.;
    // Taper wavelengths below the local sampling limit on the outer rings.
    float spacing=.035*length(position.xz);
    for(int i=0;i<${uU.length};i++){
     vec4 w=harmonics[i];
     float a=dot(w.xy,xz)+w.z,k=length(w.xy);
     float amp=w.w*(1.-smoothstep(.76,2.45,k*spacing));
     float h=amp*sin(a),diff=amp*cos(a);
     y+=h;
     slope+=w.xy*diff;
     // Compression of horizontal wave displacement. A lagged measure
     // leaves aerated water behind the steeper advancing fronts.
     squeeze+=k*h;
     wake+=k*(.5*h+diff)*inversesqrt(1.+k*.56);
    }
    wave=vec4(slope,squeeze,wake);
    // Short oblique wind chop affects the silhouette most at eye level.
    // Keep the near mask on the exact surface used by the simulator.
    float range=length(position.xz);
    float ripple=smoothstep(.09,.56,range)*(1.-smoothstep(7.,27.,range));
    if(ripple>0.){
     vec2 a=mat2(.95,-.312,.312,.95)*xz*.047-vec2(.086,.013)*t;
     vec2 b=mat2(.55,.835,-.835,.55)*xz*.082-vec2(.116,.009)*t;
     float lod=max(0.,log2(256.*spacing*.047));
     float h=(textureLod(wind,a,lod).b-.5)+.61*(textureLod(wind,b,lod+.8).b-.5);
     y+=h*ripple*min(.16,.034+.16*seaState);
    }
    vec4 world=vec4(xz.x,y,xz.y,1.);
    local=(hullSpace*world).xyz;
    gl_Position=projectionMatrix*viewMatrix*world;
   }`,fragmentShader:`
   varying vec4 wave;
   ${zn}
   varying vec3 local;
   void main(){
    if(vessel && hullEdge(local)<0.)discard;
    gl_FragColor=wave*vec4(.41,.41,.52,.52)+.5;
   }`}));return n.frustumCulled=!1,n}var w8=`
uniform sampler2D surface,wind,depthMap,albedo,waveData,waveDepth;
uniform float t,near,far,vis,lamp,haze,storm,eyeHeight,seaState,wetGain;
uniform vec2 slope;
uniform vec3 waterTint,extinction;
uniform mat4 viewWorld,invProjection;
varying vec2 uv0;
const vec3 sun=vec3(.3375,.8882,-.3108);
const vec2 sunSlope=vec2(.38,-.35);

float hash(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float metres(float z){return near*far/(far-z*(far-near));}

${zn}
${T4}

float volume(vec3 o,vec3 r,float d,float dither){
 // Sample sunlight shafts, jittered to hide the steps of the short integral.
 vec2 p=o.xz-o.y*sunSlope;
 vec2 dir=r.xz-r.y*sunSlope;
 float s=0.;
 for(int i=0;i<7;i++){
   vec2 q=(p+dir*(float(i)+dither)*d/7.)*.093;
   vec3 n=texture2D(surface,q+vec2(t*.012,-t*.008)).rgb;
   s+=smoothstep(.38,.77,n.g*.72+n.b*.28);
 }
 return s/7.;
}

float caustic(vec3 p){
 vec2 w=(p.xz-p.y*sunSlope)*.18;
 vec2 warp=texture2D(surface,w*.42+t*.007).gb-.5;
 float k=texture2D(surface,w+warp*.15+t*.021).r;
 float j=texture2D(surface,w*1.26-warp*.18-t*.017).r;
 float c=(k+j+2.5*k*j-.51);
 return c*exp(min(0.,p.y+4.)*.135)*(.72-.67*storm);
}

// A local horizon estimate from the opaque depth field. A flat seabed
// contributes nothing. Sample radius is in metres, not fixed screen pixels.
float crevices(vec2 uv,vec3 v,float distanceZ,vec3 normal,float jitter){
 vec2 proj=vec2(invProjection[0][0],invProjection[1][1]);
 float occluded=0.;
 vec2 dir=vec2(cos(6.28*jitter),sin(6.28*jitter));
 for(int i=0;i<8;i++){
  float radius=.033+.0048*float(i*i);
  vec2 offset=dir*radius/max(.94,distanceZ);
  float sampleZ=metres(texture2D(depthMap,uv+.5*offset/proj).x);
  vec3 diff=mat3(viewWorld)*(v*(sampleZ-distanceZ)+vec3(offset*sampleZ,0.));
  float len=length(diff);
  occluded+=max(0.,(dot(normal,diff)-.004)/max(.01,len)-.045)*(1.-smoothstep(.12,.51,len));
  dir=mat2(-.737,.6755,-.6755,-.737)*dir;
 }
 return 1.-min(.58,occluded*.24)*(1.-smoothstep(9.,23.,distanceZ));
}

vec3 sky(vec3 r){
 float h=max(r.y,0.);
 vec2 p=r.xz/(.085+h)*.12-vec2(.002,.001)*t*(1.+storm*3.);
 vec2 c=texture2D(surface,p).gb;
 vec2 m=texture2D(surface,p*2.27+.003*t).gb;
 vec2 n=texture2D(surface,p*8.1+m*.13).gb;
 float w=texture2D(surface,p*18.6+n*.24).b;
 float fleck=texture2D(surface,p*39.1+n*.34).b;
 float cloud=c.g*.17+c.r*.46+m.r*.19+m.g*.08+n.g*.03+n.r*.05+w*.02+(fleck-.5)*.021;
 float cover=smoothstep(.534-.21*storm,.614-.16*storm,cloud);
 float sheen=clamp(dot(sun,r),0.,1.);
 vec3 clear=mix(vec3(.52,.79,.98),vec3(.026,.206,.55),pow(h,.54));
 clear+=vec3(1.,.89,.59)*(.26*pow(sheen,12.)+.85*pow(sheen,160.)+6.*smoothstep(.9997,.99997,sheen));
 vec3 cloudColor=mix(vec3(1.,1.04,1.14),vec3(.088,.124,.166),storm);
 cloudColor*=max(.24,1.+(1.6+storm*2.1)*(.45-cloud)+.08*(.5-m.g));
 vec3 hazeColor=mix(vec3(.66,.85,.96),vec3(.26,.31,.34),storm);
 return mix(hazeColor,mix(mix(clear,cloudColor,storm*.81),cloudColor,cover),smoothstep(.0,.16,h));
}

// Project moving, wind-slanted streaks into the portion of the ray in air.
float rain(vec2 uv,float scale){
 vec2 p=vec2(uv.x+uv.y*(.016+.108*storm),uv.y)*vec2(216.,9.)*scale;
 float k=hash(vec2(floor(p.x),39.));
 p.y+=t*(4.+k*4.1)/scale+k;
 float h=hash(floor(p));
 vec2 q=fract(p)-.5;
 q.x+=q.y*(h*3.1-1.6);
 float strength=(1.-smoothstep(.013,.205,abs(q.x+h*.46-.23)))*
        (1.-smoothstep(.015,.15*h+.062,abs(q.y)));
 return smoothstep(.69-.16*storm,1.,h)*strength*(.028+k*.113);
}

// Transient expanding rain rings on the air-water interface.
vec2 rings(vec2 p){
 vec2 cell=floor(p),q=fract(p)-.5;
 float h=hash(cell);
 q+=(vec2(h,hash(cell+11.))-.5)*.25;
 float life=fract(h*7.+t*1.3);
 float d=length(q);
 float a=(d-.37*life)*38.;
 return q/(d+.001)*sin(a)*exp(-a*a*.19)*(1.-life)*smoothstep(0.,.07,life);
}
vec3 normalAt(vec3 p,vec4 data,float dist){
 vec2 w=p.xz;
 vec2 coarse=(data.xy-.5)/.41;
 mat2 rot=mat2(.95,-.312,.312,.95);
 mat2 crossDir=mat2(.55,.835,-.835,.55);
 vec2 windUV=rot*w;
 vec2 distortion=texture2D(surface,windUV*.085-vec2(.02,.007)*t).gb-.5;
 // The short waves ride on moving crests. Make the larger fronts steer
 // their short neighbours. Crossing wave trains travel at different phase
 // speeds and the leeward faces have much less small-scale structure.
 vec3 longFront=texture2D(wind,windUV*.047+distortion*.029-vec2(.086,.013)*t).rgb-.5;
 vec2 chop=texture2D(wind,crossDir*w*.082-vec2(.116,.009)*t+distortion*.068).rg-.5;
 vec2 sweep=.046*longFront.xy-.027*chop;
 vec3 swell=texture2D(wind,windUV*.143+distortion*.094+sweep-vec2(.152,.011)*t).rgb-.5;
 vec2 crossSea=texture2D(wind,crossDir*w*.305-swell.xy*.025-vec2(.23,.008)*t).rg-.5;
 vec2 riffle=texture2D(wind,windUV*.641+distortion*.212+crossSea*.042-vec2(.33,.022)*t).rg-.5;
 vec2 capillary=texture2D(wind,crossDir*w*1.82-swell.xy*.056-vec2(.58,.09)*t).rg-.5;
 float exposed=smoothstep(-.31,.42,longFront.z*.6+swell.z*.69+distortion.x*.75+coarse.x*.47);
 float gust=clamp(1.+distortion.y*1.73+longFront.z*.7,.24,1.69);
 float windStrength=.28+.25*smoothstep(.095,.43,seaState)+.11*smoothstep(.5,4.2,seaState);
 vec2 fronts=(1.12*longFront.xy+.83*swell.xy)*rot+(.96*chop+.46*crossSea)*crossDir;
 vec2 ripples=riffle*rot+.63*capillary*crossDir;
 vec2 s=coarse+windStrength*gust*(fronts+(.24+exposed*.74)*ripples);
 if(storm>.01 && dist<9.)s+=rings(w*3.2)*.24*storm*(1.-smoothstep(3.,9.,dist));
 if(impact.w>0.)s+=contactSlope(w);
 return normalize(vec3(-s.x,1.,-s.y));
}

// Foam first collects where the surface is being compressed. A thinner
// fringe lingers on the back of the crest.
float whitewater(vec2 w,vec4 data){
 if(seaState<.58)return 0.;
 vec2 squeeze=(data.zw-.5)/.52;
 vec2 a=w-vec2(.62,.18)*t;
 vec2 warp=texture2D(surface,a*.153).gb-.5;
 vec2 b=w+warp*.42-vec2(.43,.12)*t;
 vec3 spray=texture2D(wind,b*.277+warp*vec2(.15,-.13)).zwy;
 vec2 c=texture2D(surface,b*.83+warp*.18).gb-.5;
 vec2 spindrift=texture2D(wind,b*1.86+c*.085).ba;
 vec2 bubbles=texture2D(wind,b*4.42+spindrift.xy*.09).ba;
 float mist=(spindrift.x-.5)*.17+(bubbles.x-.5)*.115;
 float islands=warp.x*.29+warp.y*.36+c.x*.24+c.y*.31+(spray.z-.5)*.16;
 vec2 energy=squeeze/(1.+max(0.,seaState-3.3)*.25);
 float front=smoothstep(.282,.53,energy.x+islands+mist);
 float trail=smoothstep(.18,.53,energy.y+islands+mist)*.46;
 float lace=.145+.45*spindrift.y+.57*bubbles.y+.29*spray.z+.1*spray.y;
 return smoothstep(.58,2.75,seaState)*min(1.,max(front,trail)*(lace+.19*front));
}

void main(){
 vec4 veil=maskFilm(uv0);
 vec2 uv=clamp(uv0+veil.xy,.0001,.9999);
 vec3 o=viewWorld[3].xyz;
 vec3 v=(invProjection*vec4(uv*2.-1.,1.,1.)).xyz;
 vec3 r=normalize(mat3(viewWorld)*v);
 float ray=length(v);
 float z=texture2D(depthMap,uv).x;
 float zw=texture2D(waveDepth,uv).x;
 float d=metres(z)*ray,ds=metres(zw)*ray;
 bool wave=zw<min(.999999,z);
 float dist=min(75.,min(ds,d));
 vec3 p=o+r*dist;
 vec3 nd=cross(dFdx(p),dFdy(p));
 vec3 normal=nd*inversesqrt(max(1.e-16,dot(nd,nd)));
 float dither=texture2D(surface,gl_FragCoord.xy/256.).a;
 float sunDot=clamp(dot(r,sun),0.,1.);
 // At a crossing the top and bottom of the near plane can be in different
 // media. Use the tangent plane here rather than flashing the whole display.
 float aperture=eyeHeight+near*ray*(r.y-dot(slope,r.xz));
 // The water film sticks to the mask in an uneven, moving meniscus.
 float film=0.;
 if(abs(aperture)<.013){
  vec2 filmUV=vec2(uv.x*.53-.19*t,uv.y*.12+t*.076);
  vec2 ripple=texture2D(surface,filmUV).gb-.5;
  film=dot(ripple,vec2(.009,.004))*(1.-smoothstep(.006,.013,abs(aperture)));
  aperture+=film;
 }
 vec3 color;
 // A ray can start just inside the water when the moving film sits above
 // the clipped wave. Never show the raw, unattenuated floor through it.
 bool clippedFloor=!wave && aperture<.008 && z<.999999;
 if(aperture>0. && !clippedFloor){
  if(wave){
   vec4 data=texture2D(waveData,uv);
   vec3 n=normalAt(o+r*ds,data,ds);
   // At grazing angles sub-pixel facets can face away from the eye.
   // Mask glints there instead of painting long continuous mirror strips.
   float face=-dot(r,n);
   float incidence=clamp(face,0.,1.);
   float fresnel=.022+.93*pow(1.-incidence,5.);
   vec3 refl=reflect(r,n);
   vec3 reflected=sky(refl);
   vec3 atmosphere=sky(r);
   // Low glints face the dark slope of an adjacent wave. The lee side
   // admits green-blue backlight where a crest thins towards the sun.
   float facets=smoothstep(-.19,.085,refl.y)*smoothstep(-.126,.067,face);
   vec3 lee=mix(waterTint*.7,atmosphere,(.26+.31*smoothstep(-.4,.1,face))*(1.-.6*storm));
   reflected=mix(lee,reflected,facets);
   if(vessel&&ds<23.)reflected=hullReflection(reflected,p,refl);
   vec2 q=clamp(uv+vec2(dot(viewWorld[0].xyz,n),dot(viewWorld[1].xyz,n))*.059*min(1.,ds),.001,.999);
   if(vessel&&texture2D(depthMap,q).x<=texture2D(waveDepth,q).x)q=uv;
   float below=max(0.,metres(texture2D(depthMap,q).x)*ray-ds);
   vec3 bottom=texture2D(albedo,q).rgb*vec3(.59,.89,.97);
   vec3 trans=exp(-extinction*below*1.95/vis);
   vec3 sea=mix(waterTint*.52,bottom,trans)*(1.-.64*storm);
   float glow=smoothstep(-.16,1.6,(o+r*ds).y)*(.5+.5*dot(n,sun))*(.8+data.z*.6);
   sea+=vec3(.006,.053,.048)*glow;
   float foam=whitewater(p.xz,data);
   if(impact.w>0.)foam=max(foam,aeration(p.xz));
   if(vessel && ds<22.){
    vec3 local=(hullSpace*vec4(p,1.)).xyz;
    float edge=hullEdge(local);
    // Near the side of the boat the sky occupies less of the hemisphere.
    float shade=1.-smoothstep(.05,1.46,edge);
    sea*=1.-shade*.32;
    reflected*=1.-shade*.29;
    vec2 patches=texture2D(wind,p.xz*.43+t*.056).ba;
    foam=max(foam,(1.-smoothstep(.03,.36,edge))*(.12+.54*storm)*patches.x*patches.y);
   }
   color=mix(sea,reflected,fresnel);
   vec3 foamColor=mix(vec3(.9,.96,1.),vec3(.4,.5,.55),storm)*(.81+.22*dot(n,sun));
   color=mix(color,foamColor,foam);
   color+=vec3(.27,.37,.42)*storm*storm*smoothstep(2.,20.,ds)*
      (1.-smoothstep(20.,66.,ds))*(.08+.22*foam);
   color=mix(color,atmosphere,smoothstep(24.,100.,ds)*(.17+.7*storm));
  }else if(z<.999999) color=texture2D(albedo,uv).rgb;
  else color=sky(r);
  if(storm>.01){
   float wet=rain(uv,.72)+rain(uv+vec2(.7,0.),1.62);
   color+=wet*storm*.69*smoothstep(.5,5.,dist);
  }
 }else{
  float light=exp(min(0.,o.y+5.)*.05)*(1.-.52*storm);
  float shaft=volume(o,r,min(dist,20.),dither);
  float upper=pow(clamp(.56+.59*r.y,0.,1.),2.);
  vec3 scatter=waterTint*(.15+2.02*upper);
  vec3 milk=mix(waterTint*1.7,vec3(.58,.83,.82),.26);
  float beam=.12+pow(sunDot,7.)*.77;
  scatter+=milk*beam*(.13+1.1*shaft)*(1.-storm*.87);
  scatter+=milk*pow(sunDot,14.)*.22*(1.-storm);
  scatter*=light;
  color=scatter;
  if(wave && ds<68.){
   vec4 data=texture2D(waveData,uv);
   vec3 n=normalAt(p,data,ds);
   // Fresnel transmission from water into air. Beyond the critical angle
   // the underside mirrors the darker depths and broken horizon instead.
   float incidence=clamp(dot(r,n),0.,1.);
   float airCos=sqrt(max(0.,1.-1.333*1.333*(1.-incidence*incidence)));
   vec2 ratio=vec2(1.333*incidence-airCos,incidence-1.333*airCos)/
              max(vec2(.001),vec2(1.333*incidence+airCos,incidence+1.333*airCos));
   float window=airCos>0.?1.-.5*dot(ratio,ratio):0.;
   vec3 refracted=refract(r,-n,1.333);
   float glint=clamp(dot(sun,refracted),0.,1.);
   float sparkle=.13*pow(glint,27.)+.28*pow(glint,115.)+6.1*pow(glint,2080.);
   vec3 exterior=sky(refracted)*vec3(.66,.93,1.02)+vec3(1.75,1.68,1.37)*sparkle*(1.-storm*.98);
   if(vessel&&window>.0)exterior=throughSurface(exterior,r,refracted,ds,uv);
   vec3 internal=reflect(r,n);
   float flicker=texture2D(surface,p.xz*.12+vec2(t*.013,t*.007)).g;
   float horizon=smoothstep(-.81,.16,internal.y);
   float silver=pow(max(0.,dot(internal,sun)),4.);
   vec3 underside=waterTint*(.13+1.29*horizon+flicker*.49+1.65*silver);
   // In the lee of a steeper ripple the reflected ray bends up to the next
   // facet. A second sky glint can be seen outside the main sky window.
   underside+=vec3(.31,.36,.46)*smoothstep(.08,.6,internal.y)*(1.-storm*.65);
   float grazing=(1.-smoothstep(.015,.43,r.y))*(1.-smoothstep(.2,.69,incidence));
   underside=mix(underside,waterTint*1.56,grazing);
   underside*=light;
   vec3 surf=mix(underside,exterior,window);
   float foam=whitewater(p.xz,data);
   if(impact.w>0.)foam=max(foam,aeration(p.xz));
   surf=mix(surf,vec3(.49,.81,.85)*light,foam*.82);
   vec3 tr=exp(-ds*extinction*.68/vis)*(1.-smoothstep(37.,68.,ds));
   color=mix(scatter,surf,tr);
  }else if(z<.999999 && d<75.){
   vec3 c=texture2D(albedo,uv).rgb;
   float cloud=texture2D(surface,p.xz*.052-t*.008).g;
   float ao=crevices(uv,v,d/ray,normal,dither);
   float irradiance=(.69+cloud*.78+caustic(p))*(1.-.52*storm)*ao;
   vec3 lit=c*max(.18,irradiance)*exp(min(0.,p.y+.65)*vec3(.131,.058,.044));
   float torch=lamp*smoothstep(.89,.99,-normalize(v).z)/(1.+d*d*.17);
   lit+=c*torch*2.6;
   vec3 transmission=exp(-d*extinction/vis);
   color=mix(scatter,lit,transmission);
  }
  if(impact.w>0.){
   float mist=bubbleMist(o,r,dist);
   color=mix(color,vec3(.43,.77,.79)*light,mist*.88);
  }
  float smoke=1.-exp(-haze*min(dist,7.)*.78);
  color=mix(color,vec3(.315,.303,.199)*light,smoke*.93);
  color+=lamp*vec3(.073,.107,.093)*smoothstep(.92,1.,-normalize(v).z)*(.42+haze);
  // Adjust linear radiance before tone mapping. Only the submerged portion
  // of the mask changes when breaching a wave.
  color*=wetGain;
 }
 if(clippedFloor && aperture>0.)color=mix(color,vec3(.19,.27,.29)+film*18.,.68-.35*storm);
 float meniscus=1.-smoothstep(.00008,.00116,abs(aperture));
 color=mix(color,vec3(.29,.47,.5)+film*46.,meniscus*.55);
 color+=vec3(.21,.26,.24)*(1.-smoothstep(.0,.00041,abs(aperture-.00037)));
 color=color*(1.-veil.w*.105)+veil.z;
 vec2 corner=uv-.5;
 color*=1.06-.62*dot(corner,corner);
 color=color*1.21/(1.+color*.64);
 gl_FragColor=vec4(max(vec3(0.),color+(dither-.5)*.0016),1.);
 #include <colorspace_fragment>
}`,p4={kelp:[[.032,.157,.119],[4.4,2.13,3.4]],hole:[[.003,.128,.309],[4.6,2.36,1.82]],anemone:[[.017,.2,.203],[4.32,2.22,2.3]],wreck:[[.006,.149,.269],[4.55,2.34,1.91]],reef:[[.011,.19,.24],[4.39,2.27,2.01]]};function I4(t){let U=new Os({canvas:t,alpha:!1,powerPreference:"high-performance",antialias:!1});U.info.autoReset=!1,U.shadowMap.enabled=!0,U.shadowMap.type=un;let e=new EU(65,1,.055,110),$=U.extensions.has("EXT_color_buffer_float"),i=l=>new nt(4,4,{depthTexture:new Zi(4,4),type:l}),a=i($?ii:qe),_=i(qe),s=uU.map(()=>new tU),c=new y$,o,n=!1,r=-10,d={albedo:a.texture,depthMap:a.depthTexture,waveData:_.texture,waveDepth:_.depthTexture,surface:M8(),wind:B4(),seaState:0,t:0,near:e.near,far:e.far,vis:25,lamp:0,haze:0,storm:0,eyeHeight:0,hullSpace:new Z0,vessel:!1,wetGain:1,impact:new tU(0,0,0,0),entrySlope:new K0,waterY:0,drain:10,maskRatio:new K0,slope:new K0,waterTint:new F,extinction:new F,viewWorld:e.matrixWorld,invProjection:e.projectionMatrixInverse},H=Object.fromEntries(Object.entries(d).map(([l,T])=>[l,{value:T}]));c.add(W8(s,H)),e.userData.optics=H;let h=new y$,D=new O$(-1,1,1,-1,0,2);h.add(new j0(new Fe(2,2),new MU({uniforms:H,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:w8})));function A(l=1){let T=Math.max(1,t.clientWidth),B=Math.max(1,t.clientHeight),b=Math.min(devicePixelRatio,Math.sqrt(185e4/(T*B)),2)*l;U.setSize(Math.max(1,Math.floor(T*b)),Math.max(1,Math.floor(B*b)),!1),a.setSize(t.width,t.height),_.setSize(t.width,t.height),d.maskRatio.set(T/B,1),e.aspect=T/B,e.fov=T/B<.85?78:65,e.updateProjectionMatrix()}return A(),{camera:e,renderer:U,resize:A,draw(l,T,B,b,x,O,K){U.info.reset(),Br(e,B,b,K,T,innerWidth<innerHeight*.84);let{x:P,y:p,z:I}=e.position,[S,G]=p4[T.id]??p4.reef;d.waterTint.fromArray(S),d.extinction.fromArray(G),H.t.value=b,H.haze.value=x,H.lamp.value=O?1:0,H.vis.value=t$(T,B.depth),H.storm.value=Re(T),H.seaState.value=e$(T),H.wetGain.value=T.brightness??1,H.eyeHeight.value=p-YU(T,P,I,b);let m=l.userData.hull;H.vessel.value=!!m,m&&(m.updateWorldMatrix(!0,!1),d.hullSpace.copy(m.matrixWorld).invert()),(K||o!==B)&&(n=!1,r=-10),o=B,!K&&H.eyeHeight.value<-.065&&(n=!0),n&&H.eyeHeight.value>.015&&(r=b,n=!1),H.drain.value=n?10:b-r;let C=B.impact,E=C?b-C.time:-1;if(E>=0&&E<4.6){let{x:k,z:u,y:g,slopeX:v=0,slopeZ:j=0}=l.userData.entryCenter||C;d.impact.set(k,u,E,(C.strength??1)*Math.min(1,(4.6-E)*2)),d.entrySlope.set(v,j),H.waterY.value=g??YU(T,k,u,b)}else d.impact.w=0;d.slope.set(0,0);for(let k=0;k<uU.length;k++){let u=uU[k],g=u.phase-u.omega*b,v=u.a*H.seaState.value;s[k].set(u.kx,u.kz,g,v);let j=v*Math.cos(u.kx*P+u.kz*I+g);d.slope.x+=u.kx*j,d.slope.y+=u.kz*j}U.setRenderTarget(a),U.render(l,e),U.setRenderTarget(_),U.render(c,e),U.setRenderTarget(null),U.render(h,D),e.layers.set(1),U.autoClear=!1,U.render(l,e),U.autoClear=!0,e.layers.set(0)}}}var O4="./atlas-YEI4LZWR.jpg";var K4=[[-141,-9,"Pacific Ocean"],[-32,6,"Atlantic Ocean"],[78,-16,"Indian Ocean"],[160,32,"Pacific Ocean"]],q8={kelp:[-1,-1],hole:[1,-1],reef:[-1,1],wreck:[1,-1],anemone:[-1,-1]};function x4(t){let U=(e,$,i)=>Math.abs(e).toFixed(3)+"\xB0 "+(e<0?i:$);return U(t.lat,"N","S")+"   "+U(t.lon,"E","W")}function S4(t,U){let e=t.querySelector(".chart");e.style.backgroundImage='url("'+O4+'")';let $=K4.map(([H,h,D])=>{let A=document.createElement("span");return A.className="oceanLabel",A.textContent=D,e.append(A),A.style.cssText="left:"+(H+180)/3.6+"%;top:"+(90-h)/1.8+"%",A}),i=_e.map(H=>{let h=document.createElement("button");return h.dataset.site=H.id,h.className="site",h.setAttribute("aria-label",H.country+" \xB7 "+H.name),h.innerHTML='<span class="anchor"><svg preserveAspectRatio="none" viewBox="0 0 46 36"><path d="M0 36L36 0H46"/></svg><i></i></span><span class="pinText"><strong>'+H.name+"</strong><small>"+H.country+"</small></span>",h.onclick=D=>{D.target.tagName==="I"&&(H.id==="hole"||H.id==="reef")&&h.getAttribute("aria-pressed")==="true"?U(_e.find(A=>A.id===(H.id==="hole"?"reef":"hole"))):U(H)},e.append(h),h}),a=1,_=0,s=4,c,o=()=>Math.min(Math.max(t.clientWidth,t.clientHeight*2),t.clientWidth*1.11);function n(){let H=t.clientWidth,h=t.clientHeight;if(!H||!h)return;let D=H<=700&&window.innerHeight>490,A=o()*a,l=A/360,T=Math.min(0,h/(2*l)-90);s=V0(s,T,-T),_=V0(_,H/(2*l)-180,180-H/(2*l));let B=H/2-_*l,b=h/2+s*l;Object.assign(e.style,{width:A+"px",height:A/2+"px",left:B-A/2+"px",top:b-A/4+"px"}),$.forEach((x,O)=>{let K=B+K4[O][0]*l;x.hidden=a>2||D||K<64||K>H-64}),_e.forEach(({id:x,lat:O,lon:K},P)=>{let[p,I]=q8[x],S=i[P],G=B+K*l,m=b-O*l,C=window.innerHeight<=490?60:140,E=x==="kelp"?window.innerHeight<=490?100:H<=1060?136:168:164,k=D&&a===1?x==="anemone":G>H-168||p<0&&G>E,u=D&&a===1?x!=="anemone"&&x!=="reef":m>h-98||I<0&&m>(x==="kelp"?C:105);S.classList.toggle("left",k),S.classList.toggle("up",u),S.style.left=(180+K)*l+"px",S.style.top=(90-O)*l+"px",S.hidden=G<0||G>H||m<0||m>h}),document.getElementById("zoomOut").disabled=a<=1,document.getElementById("zoomIn").disabled=a>=5}function r(H,h=0,D=0){let A=V0(a*H,1,5),l=(1/a-1/A)*360/o();_+=h*l,s-=D*l,a=A,n()}function d(){_=0,s=4,a=1,n()}return t.onwheel=H=>{H.preventDefault();let h=t.getBoundingClientRect();r(Math.exp(-V0(H.deltaY,-120,120)*.0028),H.clientX-h.x-h.width/2,H.clientY-h.y-h.height/2)},t.onpointerdown=H=>{H.target.closest("button")||H.button!==0||(c={x:H.clientX,y:H.clientY,cx:_,cy:s},t.setPointerCapture(H.pointerId))},t.onpointermove=H=>{if(!c)return;let h=360/e.clientWidth;_=c.cx+(c.x-H.clientX)*h,s=c.cy+(H.clientY-c.y)*h,n()},t.onlostpointercapture=()=>c=null,document.getElementById("zoomIn").onclick=()=>r(1.4),document.getElementById("zoomOut").onclick=()=>r(1/1.4),document.getElementById("reset").onclick=d,addEventListener("resize",n),new ResizeObserver(n).observe(t),n(),H=>{i.forEach(D=>D.setAttribute("aria-pressed",String(D.dataset.site===H.id))),i[_e.findIndex(D=>D.id===H.id)].hidden&&(_=H.lon,s=H.lat,n())}}function j8(t,U,e=35){return 1448.96+t*(4.591+t*(-.05304+2374e-7*t))+(1.34-.01025*t)*(e-35)+U*(.0163+U*(1675e-10-7139e-16*t*U))}var Z8=t=>Math.max(0,Math.min(1,t)),Ud=.75;function N8(t,U){let e=Math.max(0,t.submersion),$=Math.max(0,t.clearance),i=j8(U.temp,t.depth),a=Z8((t.submersion+.075)/.15),_=a*a*(3-2*a),s=_/i+(1-_)/343,c=_*(U.damping??Ud),o=t.yaw??0,n=(U.spawn?.x??0)-2-(t.x??0),r=(U.spawn?.z??0)-5-(t.z??0);return{wet:_,damping:c,reefPan:.16*(n*Math.cos(o)+r*Math.sin(o))/Math.hypot(n,r,$,2),finPan:.17*Math.sin(o-(t.bodyYaw??o))+.084*Math.sin(2*Math.PI*(t.kickPhase??0)),mouth:.19*s,fins:1.63*s,reef:Math.hypot($,2)/i,waves:e/i,topReturn:Math.hypot(.19,2*e)/i,bedReturn:Math.hypot(.19,2*$)/i,topGain:-.29*_/(1+1.35*e),bedGain:(U.id==="wreck"?.37:.21)*_/(1+1.6*$)}}function X4(t,U){let e=[],$=[];function i(D){let A=t.createBiquadFilter(),l=t.createBiquadFilter();return A.type="highshelf",A.frequency.value=D?1680:970,l.type="lowpass",l.Q.value=-3,l.frequency.value=Math.min(19e3,.45*t.sampleRate),A.connect(l).connect(U),e.push({shelf:A.gain,low:l.frequency,near:D}),A}let a=i(!0),_=i(!1);function s(D,A,l=!1){let T=t.createDelay(.25);if(l){let B=t.createGain(),b=t.createBiquadFilter();B.gain.value=0,b.frequency.value=D==="topReturn"?3200:1480,b.Q.value=-3,T.connect(b).connect(B).connect(A),$.push({time:T.delayTime,key:D,gain:B.gain})}else T.connect(A),$.push({time:T.delayTime,key:D});return T}let c=t.createGain();c.connect(s("mouth",a)),c.connect(s("topReturn",_,!0)),c.connect(s("bedReturn",_,!0));let o=t.createStereoPanner(),n=t.createStereoPanner();o.connect(_),n.connect(_);let r=s("fins",o),d=s("waves",_),H=s("reef",n),h;return{mouth:c,fins:r,waves:d,reef:H,water:_,tick(D,A,l){let T=N8(D,A),B=h!==D;h=D;function b(x,O,K){B?(x.cancelScheduledValues(l),x.setValueAtTime(O,l)):x.setTargetAtTime(O,l,K)}b(o.pan,T.finPan,.048),b(n.pan,T.reefPan,.12);for(let{key:x,time:O,gain:K}of $)b(O,Math.min(.245,T[x]),.084),K&&b(K,x==="bedReturn"?T.bedGain:T.topGain,.046);for(let{shelf:x,low:O,near:K}of e){b(x,-(K?5.8:10.8)*T.damping,.052);let P=18500*Math.pow(K?.239:.119,T.damping);b(O,Math.min(P,t.sampleRate*.45),.046)}}}}var G4="da.preferences.v1",f4=()=>({height:{},density:1.25,brightness:1.1,sensitivity:1,damping:Ud});function L4(t){try{localStorage.setItem(G4,JSON.stringify(t))}catch{}}var Y8={BracketLeft:["density",-.25],BracketRight:["density",.25],Minus:["brightness",-.05],Equal:["brightness",.05]},ed={density:["Suspended particles",0,3],brightness:["Underwater brightness",.75,1.75]};function m4(t,U,e){let $=Y8[e];if(!$)return;let[i,a]=$,[_,s,c]=ed[i];return U[i]=V0(Math.round(100*(U[i]+a))/100,s,c),n_(t,U),L4(U),_+" \xB7 "+U[i].toFixed(2)+" \xD7"}function C4(){let t=f4();try{let U=JSON.parse(localStorage.getItem(G4));Number.isFinite(U?.sensitivity)&&(t.sensitivity=V0(U.sensitivity,.25,2.5)),Number.isFinite(U?.damping)&&(t.damping=V0(U.damping,0,1)),Number.isFinite(U?.brightness)&&(t.brightness=V0(U.brightness,.75,1.75)),Number.isFinite(U?.density)&&(t.density=V0(U.density,0,3));for(let e of["clear","rain","storm"]){let $=U?.height?.[e];Number.isFinite($)&&(t.height[e]=V0($,.1,6))}}catch{}return t}function n_(t,U){t.waveHeight=U.height[t.weather],t.particleDensity=U.density,t.damping=U.damping,t.brightness=U.brightness}function td(t,U,e,$){let i=(s,c,o,n,r)=>`<label for="${s}"><span>${c}</span><output for="${s}"></output>
   <input type="range" id="${s}" min="${o}" max="${n}" step="${r}"></label>`;t.innerHTML=i("waves","Significant wave height",.1,6,.05)+'<div class="note">Typical height of the larger waves. Individual waves can be higher. Each weather setting saves its own value.</div>'+i("density",...ed.density,.05)+i("brightness",...ed.brightness,.05)+'<div class="note">While diving, use [ and ] to vary particles or \u2212 and = to adjust brightness. These controls leave the visibility distance unchanged.</div>'+i("sensitivity","Mouse sensitivity",.25,2.5,.05)+i("damping","Underwater treble reduction",0,1,.05)+'<div class="note">Higher values soften high frequencies underwater. Sound clears at the surface. Set to 0% to turn this filter off.</div><button id="defaults" type="button">Reset to defaults</button>';let a=()=>{n_(U,e);for(let[s,c,o]of[["waves",lt(U)," m"],["density",e.density," \xD7"],["brightness",e.brightness," \xD7"],["sensitivity",e.sensitivity," \xD7"],["damping",e.damping,"%"]]){let n=t.querySelector("#"+s);n.value=c,n.previousElementSibling.value=(o==="%"?Math.round(c*100):c.toFixed(2))+o}};t.oninput=s=>{let c=s.target,o=c.valueAsNumber;c.id==="waves"?o===yn(U)?delete e.height[U.weather]:e.height[U.weather]=o:e[c.id]=o,_()};function _(){a(),L4(e),$()}t.querySelector("#defaults").onclick=()=>{delete e.height[U.weather],Object.assign(e,f4(),{height:e.height}),_()},a()}function k4(t,U,e,$){let i=!1,a=!1,_=!1,s=null,c=()=>document.pointerLockElement===t,o=()=>{a=!1,U()&&!c()&&(_=!0)};function n(){if(!(!U()||c()||a||!matchMedia("(any-pointer:fine)").matches)){if(!t.requestPointerLock){o();return}a=!0;try{t.requestPointerLock()?.catch(o)}catch{o()}}}function r(){_=!1,s=null,c()&&document.exitPointerLock()}return document.addEventListener("pointerlockerror",o),document.addEventListener("pointerlockchange",()=>{let d=i&&!c();if(i=c(),a=_=!1,!U()){r();return}d&&$()}),document.addEventListener("mousemove",d=>{U()&&(c()?e(d.movementX,d.movementY):_&&d.target===t&&!d.buttons?(s&&e(d.clientX-s.x,d.clientY-s.y),s={x:d.clientX,y:d.clientY}):s=null)}),t.addEventListener("mouseleave",()=>{s=null}),t.addEventListener("click",d=>{(!d.pointerType||d.pointerType==="mouse")&&n()}),{engage:n,release:r,locked:c,get fallback(){return _}}}var v8={tune:"M3 6h5m4 0h9M3 18h9m4 0h5M10 3v6M14 15v6M3 12h11m4 0h3M16 9v6",plus:"M4 12H20M12 4V20",minus:"M4 12H20",focus:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",sun:"M16.5 12A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 16.5 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5l1.4 1.4M19 19l-1.4-1.4M19 5l-1.4 1.4M5 19l1.4-1.4",rain:"M5 14A4 4 0 0 1 6 6a6 6 0 0 1 11.5 1A3.5 3.5 0 0 1 19 14M9 13l-2 5M13 15l-2 6M17 13l-2 5",storm:"M6 15A4.5 4.5 0 0 1 6 6a6 6 0 0 1 11.5 1A4 4 0 0 1 18 15M14 10l-5 7h5l-3 5",prev:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",arrow:"M3 12h17m-7-7 7 7-7 7",pin:"M20 10C20 16 12 22 12 22S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0",book:"M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",thermo:"M14 13.5V5a3 3 0 1 0-6 0v8.5a5 5 0 1 0 6 0M11 9V17M17 5h3M17 9h2",eye:"M1 12Q12-4 23 12Q12 28 1 12ZM15.3 12a3.3 3.3 0 1 0-6.6 0 3.3 3.3 0 1 0 6.6 0",flow:"M2 7H13a2.5 2.5 0 1 0-2.5-2.5M5 12h14a2.7 2.7 0 1 0-2.6-3.5M2 17h11a2.7 2.7 0 1 1-2.6 3",help:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M9 9a3 3 0 1 1 5 2.2L12 13v1M12 17h.01",info:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v6M12 7h.01",close:"M6 6L18 18M6 18L18 6",pause:"M8 5v14M16 5v14",torch:"M3 17l8-8V5l3-3 8 8-3 3h-4l-8 8zM11 9l4 4M12.5 4l7.5 7.5",mask:"M2 9q0-3 4-3H18q4 0 4 3l-1 7q-.5 2-3 2h-2q-1.5 0-2.5-2L12 13l-1.5 3q-1 2-2.5 2H6q-2.5 0-3-2zM6 12l2-2M16 12l2-2",on:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14",off:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6"};function $d(t){return'<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+v8[t]+'"/></svg>'}var R4=9.80665,ca=1.01325,u4=1.025,J4=R4*u4/100,id=12,Q4=200,E4=15,y8=.00119,zs=3.5,M4=1.2,f$=(t,U,e)=>Math.max(U,Math.min(e,t)),Gt=(t,U,e,$)=>t+(U-t)*-Math.expm1(-e/$),W4=t=>ca+t*J4,w4=t=>(t-.0627)*.79,V4=t=>3*(1-ca/t),F4=.85,ad=[[4,1.2599,.505],[8,1,.6514],[12.5,.8618,.7222],[18.5,.7562,.7825],[27,.62,.8126],[38.3,.5043,.8434],[54.3,.441,.8693],[77,.4,.891],[109,.375,.9092],[146,.35,.9222],[187,.3295,.9319],[239,.3065,.9403],[305,.2835,.9477],[390,.261,.9544],[498,.248,.9602],[635,.2327,.9653]].map(([t,U,e])=>{let $=F4*U,i=1+F4*(1/e-1);return{k:Math.LN2/(t*60),intercept:$,slope:i,surface:ca*i+$}});function q4(t,U){let e=w4(t.pressure),$=99,i=0;for(let a=0;a<ad.length;++a){let{k:_,intercept:s,slope:c,surface:o}=ad[a],n=t.n2[a]+=(e-t.n2[a])*-Math.expm1(-_*U);i=Math.max(i,((n-s)/c-ca)/J4),n>=o?$=0:e>o&&($=Math.min($,Math.log((e-n)/(e-o))/(60*_)))}t.ceiling=i,t.ndl=Math.floor($)}function _d({depth:t=6,x:U=0,z:e=0,yaw:$=0,pitch:i=0}={}){t=Math.max(0,t);let a=W4(t),_=2.6+V4(a),s={x:U,z:e,depth:t,yaw:$,pitch:i,vx:0,vz:0,vd:0,ascent:0,elapsed:0,pressure:a,ppo2:.21*a,maxDepth:t,clearance:1/0,phase:.2,lungs:zs,bias:0,rmv:12*M4,bpm:12,inhale:0,exhale:0,ventRate:0,fillRate:0,effort:0,work:0,recovery:0,speed:0,bodyYaw:$,bodyPitch:i,legForward:0,legSide:0,kickPhase:0,kick:0,surfaceY:0,heave:0,chest:0,eyeY:-t,submersion:t,submerged:t>0,bcd:_,bcdGas:_*a,initialBCDGas:_*a,buoyancy:0,bar:Q4,outOfGas:!1,ear:0,earPressure:a,alerts:[],trimDepth:t,n2:ad.map(()=>w4(ca))};return Z4(s,{},0,0),q4(s,0),s}function g4(t,U){let e=Math.max(0,t.bar+ca-t.pressure)*id,$=Math.min(e,U);return t.bar=Math.max(0,t.bar-$/id),$>=e&&(t.outOfGas=!0),$}function z8(t,U,e){let $=t.yaw-t.bodyYaw;t.bodyYaw+=Gt(0,Math.atan2(Math.sin($),Math.cos($)),e,.28),t.bodyPitch=Gt(t.bodyPitch,t.pitch,e,.32);let i=f$(U.forward||0,-1,1),a=f$(U.strafe||0,-1,1),_=Math.max(1,Math.hypot(i,a));t.legForward=Gt(t.legForward,i/_,e,i?.24:.11),t.legSide=Gt(t.legSide,a/_,e,a?.24:.11);let s=Math.hypot(t.legForward,t.legSide);if(s<.001)return t.kickPhase=t.kick=0,0;t.kickPhase=(t.kickPhase+e*(.5+.41*s))%1;let c=Math.sin(2*Math.PI*t.kickPhase)**2;return t.kick=s*c,2*c}function j4(t,U,e){let $=2*t.kick;t.work=Gt(t.work,$,e,2.8),t.recovery=Gt(t.recovery,t.work,e,t.work>t.recovery?8:24),t.effort=f$(.62*t.work+.38*t.recovery,0,1);let i=t.bpm=12+9*t.effort,a=M4+.75*t.effort;t.rmv=a*i,t.phase=(t.phase+e*i/60)%1;let _=t.phase<.4?-Math.cos(Math.PI*t.phase/.4):Math.cos(Math.PI*(t.phase-.4)/.6),s=f$(U.breath||0,-1,1);(U.vent||U.inflate||s||U.forward&&Math.abs(t.pitch)>.05)&&(t.trimDepth=t.depth);let c=f$((t.depth-t.trimDepth)*1.1+t.vd*1.25,-.18,.18);t.bias=Gt(t.bias,s?s*.92:c,e,.8);let o=zs+t.bias+.5*a*_,n=g4(t,Math.max(0,o-t.lungs)*t.pressure)/t.pressure,r=Math.max(0,t.lungs-o);if(t.inhale=n/e,t.exhale=r/e,t.lungs+=n-r,t.ventRate=t.fillRate=0,U.vent){let d=Math.min(t.bcdGas,1.75*t.pressure*e);t.ventRate=d/(t.pressure*e),t.bcdGas-=d}else if(U.inflate){let d=Math.max(0,E4*t.pressure-t.bcdGas),H=g4(t,Math.min(2.65*e,d));t.fillRate=H/(t.pressure*e),t.bcdGas+=H}}function d_(t){t.pressure=W4(t.depth),t.ppo2=t.pressure*.21,t.bcdGas=Math.min(t.bcdGas,E4*t.pressure),t.bcd=t.bcdGas/t.pressure;let U=y8*((Q4-t.bar)*id+t.initialBCDGas-t.bcdGas);t.buoyancy=u4*(t.bcd-2.6-V4(t.pressure)+t.lungs-zs)+U}function UB(t){let U=t.alerts;U.length=0,t.outOfGas&&U.push("Out of air"),t.depth<t.ceiling&&U.push("Above the simulated decompression ceiling"),t.ascent>9&&U.push("Ascending too fast"),t.ear>.09?U.push("High ear pressure difference"):t.ear>.04&&U.push("Ears not equalized"),t.ppo2>1.4&&U.push("High oxygen partial pressure"),t.bar<=50&&!t.outOfGas&&U.push("Low tank pressure"),t.ceiling>0?U.push("Simulated decompression required"):t.ndl<5&&U.push("Low no-decompression time")}function Z4(t,U,e,$){t.surfaceY=U.site?YU(U.site,t.x,t.z,e):0;let i=U.site&&t.depth>0?YU(U.site,t.x,t.z,e,t.depth):t.surfaceY,a=f$((t.clearance-.32)/2,0,1);t.heave=Gt(t.heave,i*a,$,.3);let _=(.14+.07*f$(t.buoyancy/5,0,1))*Math.exp(-3*t.depth),s=.095*(t.lungs-zs)*Math.cos(t.bodyPitch);t.chest=Gt(t.chest,s,$,.13);let c=_+t.heave+t.chest;t.eyeY=-t.depth+Math.max(.32-t.clearance,c),t.submersion=t.surfaceY-t.eyeY,t.submerged=t.submersion>0}function eB(t,U,e){let $=U.floor||$B,{radius:i,spawn:a}=U.site||{};if(i&&a){let H=t.x+e*t.vx-a.x,h=t.z+e*t.vz-a.z,D=Math.hypot(H,h);if(D>i){let A=(D-i)/(e*D);t.vx-=A*H,t.vz-=A*h}}let _=t.depth+.65-e*.35,s=t.x+e*t.vx,c=t.z+e*t.vz,o=(H,h)=>{if(i&&a&&Math.hypot(H-a.x,h-a.z)>i+1e-8)return!1;let D=Math.sign(H-t.x)*.085,A=Math.sign(h-t.z)*.085;return $(H,h)>=_&&$(H+D,h+A)>=t.depth+.12};o(s,c)?(t.x=s,t.z=c):t.vx&&o(s,t.z)?(t.x=s,t.vz=0):(t.vx=0,o(t.x,c)?t.z=c:t.vz=0);let n=$(t.x,t.z),r=Math.min(U.maxDepth??1/0,Math.max(0,n-.65)),d=t.depth;t.depth=f$(t.depth+e*t.vd,0,r),t.depth>=r&&(t.vd=Math.min(0,t.vd)),t.depth<=0&&(t.vd=Math.max(0,t.vd)),t.ascent=Gt(t.ascent,(d-t.depth)*60/e,e,.65),t.clearance=n-t.depth,t.maxDepth=Math.max(t.maxDepth,t.depth)}function tB(t,U,e,$,i){t.elapsed+=$;let a=z8(t,U,$);j4(t,U,$),d_(t);let _=(t.legForward<0?22:54)*t.legForward*a,s=27*t.legSide*a,c=Math.cos(t.bodyPitch)*_,o=Math.sin(t.bodyYaw),n=Math.cos(t.bodyYaw),r=e.current?.x||0,d=e.current?.z||0,H=t.vx-r,h=t.vz-d,D=15+65*Math.hypot(H,h),A=n*H+o*h,l=45*A*Math.abs(A),T=112;t.vx+=$*(o*c+n*(s-l)-H*D)/T,t.vz+=$*(-n*c+o*(s-l)-h*D)/T,t.vd+=$*(-t.buoyancy*R4-Math.sin(t.bodyPitch)*_-t.vd*(45+360*Math.abs(t.vd)))/T,eB(t,e,$),t.speed=Math.hypot(t.vx-r,t.vz-d,t.vd),d_(t),Z4(t,e,i??t.elapsed,$),sd(t,$,U.equalize)}function N4(t){d_(t),sd(t,0,!1)}function sd(t,U,e){t.earPressure=e?t.pressure:Math.min(t.earPressure,t.pressure),t.ear=t.pressure-t.earPressure,q4(t,U),UB(t)}var $B=()=>1/0;function Y4(t,U={},e={},$=1/60){if(!($>0&&Number.isFinite($)))return t;let i=Math.ceil($*60),a=$/i;for(let _=0;_<i&&!t.outOfGas;++_){let s=e.time==null?void 0:e.time-(i-1-_)*a;tB(t,U,e,a,s)}return t}function v4(t,U,e){t.ascent=t.speed=t.kick=t.legForward=t.legSide=0,t.vx=t.vz=t.vd=t.ventRate=t.fillRate=0,e?(t.elapsed+=U,d_(t),U>0&&j4(t,{},U),t.maxDepth=Math.max(t.depth,t.maxDepth)):(t.inhale=t.exhale=0,t.work*=Math.exp(-U/2.8),t.recovery*=Math.exp(-U/24)),d_(t),sd(t,U,!1)}var ve;function L$(){if(ve)return ve;let t=64,U=8,e=cU(4804),$=new Uint8Array(t*t*t*4),i=Float32Array.from({length:U**3*4},()=>e());for(let a=0,_=0;a<t;a++)for(let s=0;s<t;s++)for(let c=0;c<t;c++,_+=4){let o=c>>3,n=s>>3,r=a>>3,d=10,H=10,h=0,D=0;for(let A=r-1;A<=r+1;A++)for(let l=n-1;l<=n+1;l++)for(let T=o-1;T<=o+1;T++){let B=((A&7)*64+(l&7)*8+(T&7))*4,b=T+i[B]-c/8,x=l+i[B+1]-s/8,O=A+i[B+2]-a/8,K=b*b+x*x+O*O;K<d?(H=d,d=K):K<H&&(H=K);let P=Math.max(0,1.68-K)**3;h+=P,D+=i[B+3]*P}$[_]=Math.min(255,Math.sqrt(d)*228),$[_+1]=Math.min(255,(Math.sqrt(H)-Math.sqrt(d))*478),$[_+2]=255*D/Math.max(1e-4,h),$[_+3]=255*e()}return ve=new ja($,t,t,t),ve.format=Ke,ve.magFilter=xU,ve.minFilter=NU,ve.generateMipmaps=!0,ve.wrapS=ve.wrapT=ve.wrapR=le,ve.needsUpdate=!0,ve}var ai=`
 #include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec3 ax=cross(dy,normal),ay=cross(normal,dx);
 float det=dot(dx,ax);
 vec3 grad=sign(det)*(ax*dFdx(relief)+ay*dFdy(relief));
 normal=normalize(normal-grad/max(max(abs(det),.0000000001),length(grad)*.82));
`;function cd(t,U){if(U===a4)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(U===o_||U===qs){let e=t.getIndex();if(e===null){let _=[],s=t.getAttribute("position");if(s!==void 0){for(let c=0;c<s.count;c++)_.push(c);t.setIndex(_),e=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let $=e.count-2,i=[];if(U===o_)for(let _=1;_<=$;_++)i.push(e.getX(0)),i.push(e.getX(_)),i.push(e.getX(_+1));else for(let _=0;_<$;_++)_%2===0?(i.push(e.getX(_)),i.push(e.getX(_+1)),i.push(e.getX(_+2))):(i.push(e.getX(_+2)),i.push(e.getX(_+1)),i.push(e.getX(_)));i.length/3!==$&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=t.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",U),t}var Uc=class extends U${constructor(U){super(U),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new hd(e)}),this.register(function(e){return new Ad(e)}),this.register(function(e){return new Kd(e)}),this.register(function(e){return new xd(e)}),this.register(function(e){return new Sd(e)}),this.register(function(e){return new Dd(e)}),this.register(function(e){return new Pd(e)}),this.register(function(e){return new Td(e)}),this.register(function(e){return new Bd(e)}),this.register(function(e){return new ld(e)}),this.register(function(e){return new pd(e)}),this.register(function(e){return new bd(e)}),this.register(function(e){return new Od(e)}),this.register(function(e){return new Id(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new Xd(e)}),this.register(function(e){return new Gd(e)})}load(U,e,$,i){let a=this,_;if(this.resourcePath!=="")_=this.resourcePath;else if(this.path!==""){let o=X$.extractUrlBase(U);_=X$.resolveURL(o,this.path)}else _=X$.extractUrlBase(U);this.manager.itemStart(U);let s=function(o){i?i(o):console.error(o),a.manager.itemError(U),a.manager.itemEnd(U)},c=new __(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(U,function(o){try{a.parse(o,_,function(n){e(n),a.manager.itemEnd(U)},s)}catch(n){s(n)}},$,s)}setDRACOLoader(U){return this.dracoLoader=U,this}setKTX2Loader(U){return this.ktx2Loader=U,this}setMeshoptDecoder(U){return this.meshoptDecoder=U,this}register(U){return this.pluginCallbacks.indexOf(U)===-1&&this.pluginCallbacks.push(U),this}unregister(U){return this.pluginCallbacks.indexOf(U)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(U),1),this}parse(U,e,$,i){let a,_={},s={},c=new TextDecoder;if(typeof U=="string")a=JSON.parse(U);else if(U instanceof ArrayBuffer)if(c.decode(new Uint8Array(U,0,4))===tl){try{_[$U.KHR_BINARY_GLTF]=new fd(U)}catch(r){i&&i(r);return}a=JSON.parse(_[$U.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(U));else a=U;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let o=new Rd(a,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});o.fileLoader.setRequestHeader(this.requestHeader);for(let n=0;n<this.pluginCallbacks.length;n++){let r=this.pluginCallbacks[n](o);r.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[r.name]=r,_[r.name]=!0}if(a.extensionsUsed)for(let n=0;n<a.extensionsUsed.length;++n){let r=a.extensionsUsed[n],d=a.extensionsRequired||[];switch(r){case $U.KHR_MATERIALS_UNLIT:_[r]=new Hd;break;case $U.KHR_DRACO_MESH_COMPRESSION:_[r]=new Ld(a,this.dracoLoader);break;case $U.KHR_TEXTURE_TRANSFORM:_[r]=new md;break;case $U.KHR_MESH_QUANTIZATION:_[r]=new Cd;break;default:d.indexOf(r)>=0&&s[r]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+r+'".')}}o.setExtensions(_),o.setPlugins(s),o.parse($,i)}parseAsync(U,e){let $=this;return new Promise(function(i,a){$.parse(U,e,i,a)})}};function iB(){let t={};return{get:function(U){return t[U]},add:function(U,e){t[U]=e},remove:function(U){delete t[U]},removeAll:function(){t={}}}}var $U={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rd=class{constructor(U){this.parser=U,this.name=$U.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let U=this.parser,e=this.parser.json.nodes||[];for(let $=0,i=e.length;$<i;$++){let a=e[$];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&U._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(U){let e=this.parser,$="light:"+U,i=e.cache.get($);if(i)return i;let a=e.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[U],o,n=new C0(16777215);c.color!==void 0&&n.setRGB(c.color[0],c.color[1],c.color[2],ie);let r=c.range!==void 0?c.range:0;switch(c.type){case"directional":o=new ea(n),o.target.position.set(0,0,-1),o.add(o.target);break;case"point":o=new Qs(n),o.distance=r;break;case"spot":o=new Js(n),o.distance=r,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,o.angle=c.spot.outerConeAngle,o.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return o.position.set(0,0,0),o.decay=2,i$(o,c),c.intensity!==void 0&&(o.intensity=c.intensity),o.name=e.createUniqueName(c.name||"light_"+U),i=Promise.resolve(o),e.cache.add($,i),i}getDependency(U,e){if(U==="light")return this._loadLight(e)}createNodeAttachment(U){let e=this,$=this.parser,a=$.json.nodes[U],s=(a.extensions&&a.extensions[this.name]||{}).light;return s===void 0?null:this._loadLight(s).then(function(c){return $._getNodeRef(e.cache,s,c)})}},Hd=class{constructor(){this.name=$U.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(U,e,$){let i=[];U.color=new C0(1,1,1),U.opacity=1;let a=e.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let _=a.baseColorFactor;U.color.setRGB(_[0],_[1],_[2],ie),U.opacity=_[3]}a.baseColorTexture!==void 0&&i.push($.assignTexture(U,"map",a.baseColorTexture,RU))}return Promise.all(i)}},ld=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(e.emissiveIntensity=a),Promise.resolve()}},hd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_CLEARCOAT}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];if(_.clearcoatFactor!==void 0&&(e.clearcoat=_.clearcoatFactor),_.clearcoatTexture!==void 0&&a.push($.assignTexture(e,"clearcoatMap",_.clearcoatTexture)),_.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=_.clearcoatRoughnessFactor),_.clearcoatRoughnessTexture!==void 0&&a.push($.assignTexture(e,"clearcoatRoughnessMap",_.clearcoatRoughnessTexture)),_.clearcoatNormalTexture!==void 0&&(a.push($.assignTexture(e,"clearcoatNormalMap",_.clearcoatNormalTexture)),_.clearcoatNormalTexture.scale!==void 0)){let s=_.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new K0(s,s)}return Promise.all(a)}},Ad=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_DISPERSION}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},bd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_IRIDESCENCE}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.iridescenceFactor!==void 0&&(e.iridescence=_.iridescenceFactor),_.iridescenceTexture!==void 0&&a.push($.assignTexture(e,"iridescenceMap",_.iridescenceTexture)),_.iridescenceIor!==void 0&&(e.iridescenceIOR=_.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),_.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=_.iridescenceThicknessMinimum),_.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=_.iridescenceThicknessMaximum),_.iridescenceThicknessTexture!==void 0&&a.push($.assignTexture(e,"iridescenceThicknessMap",_.iridescenceThicknessTexture)),Promise.all(a)}},Dd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_SHEEN}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];e.sheenColor=new C0(0,0,0),e.sheenRoughness=0,e.sheen=1;let _=i.extensions[this.name];if(_.sheenColorFactor!==void 0){let s=_.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],ie)}return _.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=_.sheenRoughnessFactor),_.sheenColorTexture!==void 0&&a.push($.assignTexture(e,"sheenColorMap",_.sheenColorTexture,RU)),_.sheenRoughnessTexture!==void 0&&a.push($.assignTexture(e,"sheenRoughnessMap",_.sheenRoughnessTexture)),Promise.all(a)}},Pd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_TRANSMISSION}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.transmissionFactor!==void 0&&(e.transmission=_.transmissionFactor),_.transmissionTexture!==void 0&&a.push($.assignTexture(e,"transmissionMap",_.transmissionTexture)),Promise.all(a)}},Td=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_VOLUME}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];e.thickness=_.thicknessFactor!==void 0?_.thicknessFactor:0,_.thicknessTexture!==void 0&&a.push($.assignTexture(e,"thicknessMap",_.thicknessTexture)),e.attenuationDistance=_.attenuationDistance||1/0;let s=_.attenuationColor||[1,1,1];return e.attenuationColor=new C0().setRGB(s[0],s[1],s[2],ie),Promise.all(a)}},Bd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_IOR}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},pd=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_SPECULAR}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];e.specularIntensity=_.specularFactor!==void 0?_.specularFactor:1,_.specularTexture!==void 0&&a.push($.assignTexture(e,"specularIntensityMap",_.specularTexture));let s=_.specularColorFactor||[1,1,1];return e.specularColor=new C0().setRGB(s[0],s[1],s[2],ie),_.specularColorTexture!==void 0&&a.push($.assignTexture(e,"specularColorMap",_.specularColorTexture,RU)),Promise.all(a)}},Id=class{constructor(U){this.parser=U,this.name=$U.EXT_MATERIALS_BUMP}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return e.bumpScale=_.bumpFactor!==void 0?_.bumpFactor:1,_.bumpTexture!==void 0&&a.push($.assignTexture(e,"bumpMap",_.bumpTexture)),Promise.all(a)}},Od=class{constructor(U){this.parser=U,this.name=$U.KHR_MATERIALS_ANISOTROPY}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:ge}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],_=i.extensions[this.name];return _.anisotropyStrength!==void 0&&(e.anisotropy=_.anisotropyStrength),_.anisotropyRotation!==void 0&&(e.anisotropyRotation=_.anisotropyRotation),_.anisotropyTexture!==void 0&&a.push($.assignTexture(e,"anisotropyMap",_.anisotropyTexture)),Promise.all(a)}},Kd=class{constructor(U){this.parser=U,this.name=$U.KHR_TEXTURE_BASISU}loadTexture(U){let e=this.parser,$=e.json,i=$.textures[U];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],_=e.options.ktx2Loader;if(!_){if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(U,a.source,_)}},xd=class{constructor(U){this.parser=U,this.name=$U.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(U){let e=this.name,$=this.parser,i=$.json,a=i.textures[U];if(!a.extensions||!a.extensions[e])return null;let _=a.extensions[e],s=i.images[_.source],c=$.textureLoader;if(s.uri){let o=$.options.manager.getHandler(s.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return $.loadTextureImage(U,_.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return $.loadTexture(U)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(U){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){U(e.height===1)}})),this.isSupported}},Sd=class{constructor(U){this.parser=U,this.name=$U.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(U){let e=this.name,$=this.parser,i=$.json,a=i.textures[U];if(!a.extensions||!a.extensions[e])return null;let _=a.extensions[e],s=i.images[_.source],c=$.textureLoader;if(s.uri){let o=$.options.manager.getHandler(s.uri);o!==null&&(c=o)}return this.detectSupport().then(function(o){if(o)return $.loadTextureImage(U,_.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return $.loadTexture(U)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(U){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){U(e.height===1)}})),this.isSupported}},Xd=class{constructor(U){this.name=$U.EXT_MESHOPT_COMPRESSION,this.parser=U}loadBufferView(U){let e=this.parser.json,$=e.bufferViews[U];if($.extensions&&$.extensions[this.name]){let i=$.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),_=this.parser.options.meshoptDecoder;if(!_||!_.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(s){let c=i.byteOffset||0,o=i.byteLength||0,n=i.count,r=i.byteStride,d=new Uint8Array(s,c,o);return _.decodeGltfBufferAsync?_.decodeGltfBufferAsync(n,r,d,i.mode,i.filter).then(function(H){return H.buffer}):_.ready.then(function(){let H=new ArrayBuffer(n*r);return _.decodeGltfBuffer(new Uint8Array(H),n,r,d,i.mode,i.filter),H})})}else return null}},Gd=class{constructor(U){this.name=$U.EXT_MESH_GPU_INSTANCING,this.parser=U}createNodeMesh(U){let e=this.parser.json,$=e.nodes[U];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let i=e.meshes[$.mesh];for(let o of i.primitives)if(o.mode!==ye.TRIANGLES&&o.mode!==ye.TRIANGLE_STRIP&&o.mode!==ye.TRIANGLE_FAN&&o.mode!==void 0)return null;let _=$.extensions[this.name].attributes,s=[],c={};for(let o in _)s.push(this.parser.getDependency("accessor",_[o]).then(n=>(c[o]=n,c[o])));return s.length<1?null:(s.push(this.parser.createNodeMesh(U)),Promise.all(s).then(o=>{let n=o.pop(),r=n.isGroup?n.children:[n],d=o[0].count,H=[];for(let h of r){let D=new Z0,A=new F,l=new Ue,T=new F(1,1,1),B=new xt(h.geometry,h.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&A.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&l.fromBufferAttribute(c.ROTATION,b),c.SCALE&&T.fromBufferAttribute(c.SCALE,b),B.setMatrixAt(b,D.compose(A,l,T));for(let b in c)if(b==="_COLOR_0"){let x=c[b];B.instanceColor=new Ae(x.array,x.itemSize,x.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&h.geometry.setAttribute(b,c[b]);sU.prototype.copy.call(B,h),this.parser.assignFinalMaterial(B),H.push(B)}return n.isGroup?(n.clear(),n.add(...H),n):H[0]}))}},tl="glTF",r_=12,y4={JSON:1313821514,BIN:5130562},fd=class{constructor(U){this.name=$U.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(U,0,r_),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(U.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==tl)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-r_,a=new DataView(U,r_),_=0;for(;_<i;){let s=a.getUint32(_,!0);_+=4;let c=a.getUint32(_,!0);if(_+=4,c===y4.JSON){let o=new Uint8Array(U,r_+_,s);this.content=$.decode(o)}else if(c===y4.BIN){let o=r_+_;this.body=U.slice(o,o+s)}_+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Ld=class{constructor(U,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=$U.KHR_DRACO_MESH_COMPRESSION,this.json=U,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(U,e){let $=this.json,i=this.dracoLoader,a=U.extensions[this.name].bufferView,_=U.extensions[this.name].attributes,s={},c={},o={};for(let n in _){let r=Fd[n]||n.toLowerCase();s[r]=_[n]}for(let n in U.attributes){let r=Fd[n]||n.toLowerCase();if(_[n]!==void 0){let d=$.accessors[U.attributes[n]],H=oa[d.componentType];o[r]=H.name,c[r]=d.normalized===!0}}return e.getDependency("bufferView",a).then(function(n){return new Promise(function(r,d){i.decodeDracoFile(n,function(H){for(let h in H.attributes){let D=H.attributes[h],A=c[h];A!==void 0&&(D.normalized=A)}r(H)},s,o,ie,d)})})}},md=class{constructor(){this.name=$U.KHR_TEXTURE_TRANSFORM}extendTexture(U,e){return(e.texCoord===void 0||e.texCoord===U.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(U=U.clone(),e.texCoord!==void 0&&(U.channel=e.texCoord),e.offset!==void 0&&U.offset.fromArray(e.offset),e.rotation!==void 0&&(U.rotation=e.rotation),e.scale!==void 0&&U.repeat.fromArray(e.scale),U.needsUpdate=!0),U}},Cd=class{constructor(){this.name=$U.KHR_MESH_QUANTIZATION}},ec=class extends K${constructor(U,e,$,i){super(U,e,$,i)}copySampleValue_(U){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=U*i*3+i;for(let _=0;_!==i;_++)e[_]=$[a+_];return e}interpolate_(U,e,$,i){let a=this.resultBuffer,_=this.sampleValues,s=this.valueSize,c=s*2,o=s*3,n=i-e,r=($-e)/n,d=r*r,H=d*r,h=U*o,D=h-o,A=-2*H+3*d,l=H-d,T=1-A,B=l-d+r;for(let b=0;b!==s;b++){let x=_[D+b+s],O=_[D+b+c]*n,K=_[h+b+s],P=_[h+b]*n;a[b]=T*x+B*O+A*K+l*P}return a}},aB=new Ue,kd=class extends ec{interpolate_(U,e,$,i){let a=super.interpolate_(U,e,$,i);return aB.fromArray(a).normalize().toArray(a),a}},ye={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},oa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},z4={9728:$e,9729:xU,9984:Jn,9985:ua,9986:mi,9987:NU},Ul={33071:jt,33648:wa,10497:le},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Fd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},m$={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_B={CUBICSPLINE:void 0,LINEAR:Vi,STEP:wi},nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function sB(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new yi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ot})),t.DefaultMaterial}function _i(t,U,e){for(let $ in e.extensions)t[$]===void 0&&(U.userData.gltfExtensions=U.userData.gltfExtensions||{},U.userData.gltfExtensions[$]=e.extensions[$])}function i$(t,U){U.extras!==void 0&&(typeof U.extras=="object"?Object.assign(t.userData,U.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+U.extras))}function cB(t,U,e){let $=!1,i=!1,a=!1;for(let o=0,n=U.length;o<n;o++){let r=U[o];if(r.POSITION!==void 0&&($=!0),r.NORMAL!==void 0&&(i=!0),r.COLOR_0!==void 0&&(a=!0),$&&i&&a)break}if(!$&&!i&&!a)return Promise.resolve(t);let _=[],s=[],c=[];for(let o=0,n=U.length;o<n;o++){let r=U[o];if($){let d=r.POSITION!==void 0?e.getDependency("accessor",r.POSITION):t.attributes.position;_.push(d)}if(i){let d=r.NORMAL!==void 0?e.getDependency("accessor",r.NORMAL):t.attributes.normal;s.push(d)}if(a){let d=r.COLOR_0!==void 0?e.getDependency("accessor",r.COLOR_0):t.attributes.color;c.push(d)}}return Promise.all([Promise.all(_),Promise.all(s),Promise.all(c)]).then(function(o){let n=o[0],r=o[1],d=o[2];return $&&(t.morphAttributes.position=n),i&&(t.morphAttributes.normal=r),a&&(t.morphAttributes.color=d),t.morphTargetsRelative=!0,t})}function oB(t,U){if(t.updateMorphTargets(),U.weights!==void 0)for(let e=0,$=U.weights.length;e<$;e++)t.morphTargetInfluences[e]=U.weights[e];if(U.extras&&Array.isArray(U.extras.targetNames)){let e=U.extras.targetNames;if(t.morphTargetInfluences.length===e.length){t.morphTargetDictionary={};for(let $=0,i=e.length;$<i;$++)t.morphTargetDictionary[e[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nB(t){let U,e=t.extensions&&t.extensions[$U.KHR_DRACO_MESH_COMPRESSION];if(e?U="draco:"+e.bufferView+":"+e.indices+":"+dd(e.attributes):U=t.indices+":"+dd(t.attributes)+":"+t.mode,t.targets!==void 0)for(let $=0,i=t.targets.length;$<i;$++)U+=":"+dd(t.targets[$]);return U}function dd(t){let U="",e=Object.keys(t).sort();for(let $=0,i=e.length;$<i;$++)U+=e[$]+":"+t[e[$]]+";";return U}function gd(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dB(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rB=new Z0,Rd=class{constructor(U={},e={}){this.json=U,this.extensions={},this.plugins={},this.options=e,this.cache=new iB,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,i=-1,a=!1,_=-1;if(typeof navigator<"u"){let s=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(s)===!0;let c=s.match(/Version\/(\d+)/);i=$&&c?parseInt(c[1],10):-1,a=s.indexOf("Firefox")>-1,_=a?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||$&&i<17||a&&_<98?this.textureLoader=new zi(this.options.manager):this.textureLoader=new Ms(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new __(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(U){this.extensions=U}setPlugins(U){this.plugins=U}parse(U,e){let $=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(_){return _._markDefs&&_._markDefs()}),Promise.all(this._invokeAll(function(_){return _.beforeRoot&&_.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(_){let s={scene:_[0][i.scene||0],scenes:_[0],animations:_[1],cameras:_[2],asset:i.asset,parser:$,userData:{}};return _i(a,s,i),i$(s,i),Promise.all($._invokeAll(function(c){return c.afterRoot&&c.afterRoot(s)})).then(function(){for(let c of s.scenes)c.updateMatrixWorld();U(s)})}).catch(e)}_markDefs(){let U=this.json.nodes||[],e=this.json.skins||[],$=this.json.meshes||[];for(let i=0,a=e.length;i<a;i++){let _=e[i].joints;for(let s=0,c=_.length;s<c;s++)U[_[s]].isBone=!0}for(let i=0,a=U.length;i<a;i++){let _=U[i];_.mesh!==void 0&&(this._addNodeRef(this.meshCache,_.mesh),_.skin!==void 0&&($[_.mesh].isSkinnedMesh=!0)),_.camera!==void 0&&this._addNodeRef(this.cameraCache,_.camera)}}_addNodeRef(U,e){e!==void 0&&(U.refs[e]===void 0&&(U.refs[e]=U.uses[e]=0),U.refs[e]++)}_getNodeRef(U,e,$){if(U.refs[e]<=1)return $;let i=$.clone(),a=(_,s)=>{let c=this.associations.get(_);c!=null&&this.associations.set(s,c);for(let[o,n]of _.children.entries())a(n,s.children[o])};return a($,i),i.name+="_instance_"+U.uses[e]++,i}_invokeOne(U){let e=Object.values(this.plugins);e.push(this);for(let $=0;$<e.length;$++){let i=U(e[$]);if(i)return i}return null}_invokeAll(U){let e=Object.values(this.plugins);e.unshift(this);let $=[];for(let i=0;i<e.length;i++){let a=U(e[i]);a&&$.push(a)}return $}getDependency(U,e){let $=U+":"+e,i=this.cache.get($);if(!i){switch(U){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(e)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(U,e)}),!i)throw new Error("Unknown type: "+U);break}this.cache.add($,i)}return i}getDependencies(U){let e=this.cache.get(U);if(!e){let $=this,i=this.json[U+(U==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(a,_){return $.getDependency(U,_)})),this.cache.add(U,e)}return e}loadBuffer(U){let e=this.json.buffers[U],$=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&U===0)return Promise.resolve(this.extensions[$U.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,_){$.load(X$.resolveURL(e.uri,i.path),a,void 0,function(){_(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(U){let e=this.json.bufferViews[U];return this.getDependency("buffer",e.buffer).then(function($){let i=e.byteLength||0,a=e.byteOffset||0;return $.slice(a,a+i)})}loadAccessor(U){let e=this,$=this.json,i=this.json.accessors[U];if(i.bufferView===void 0&&i.sparse===void 0){let _=od[i.type],s=oa[i.componentType],c=i.normalized===!0,o=new s(i.count*_);return Promise.resolve(new XU(o,_,c))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(_){let s=_[0],c=od[i.type],o=oa[i.componentType],n=o.BYTES_PER_ELEMENT,r=n*c,d=i.byteOffset||0,H=i.bufferView!==void 0?$.bufferViews[i.bufferView].byteStride:void 0,h=i.normalized===!0,D,A;if(H&&H!==r){let l=Math.floor(d/H),T="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+l+":"+i.count,B=e.cache.get(T);B||(D=new o(s,l*H,i.count*H/n),B=new va(D,H/n),e.cache.add(T,B)),A=new ya(B,c,d%H/n,h)}else s===null?D=new o(i.count*c):D=new o(s,d,i.count*c),A=new XU(D,c,h);if(i.sparse!==void 0){let l=od.SCALAR,T=oa[i.sparse.indices.componentType],B=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,x=new T(_[1],B,i.sparse.count*l),O=new o(_[2],b,i.sparse.count*c);s!==null&&(A=new XU(A.array.slice(),A.itemSize,A.normalized)),A.normalized=!1;for(let K=0,P=x.length;K<P;K++){let p=x[K];if(A.setX(p,O[K*c]),c>=2&&A.setY(p,O[K*c+1]),c>=3&&A.setZ(p,O[K*c+2]),c>=4&&A.setW(p,O[K*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=h}return A})}loadTexture(U){let e=this.json,$=this.options,a=e.textures[U].source,_=e.images[a],s=this.textureLoader;if(_.uri){let c=$.manager.getHandler(_.uri);c!==null&&(s=c)}return this.loadTextureImage(U,a,s)}loadTextureImage(U,e,$){let i=this,a=this.json,_=a.textures[U],s=a.images[e],c=(s.uri||s.bufferView)+":"+_.sampler;if(this.textureCache[c])return this.textureCache[c];let o=this.loadImageSource(e,$).then(function(n){n.flipY=!1,n.name=_.name||s.name||"",n.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(n.name=s.uri);let d=(a.samplers||{})[_.sampler]||{};return n.magFilter=z4[d.magFilter]||xU,n.minFilter=z4[d.minFilter]||NU,n.wrapS=Ul[d.wrapS]||le,n.wrapT=Ul[d.wrapT]||le,n.generateMipmaps=!n.isCompressedTexture&&n.minFilter!==$e&&n.minFilter!==xU,i.associations.set(n,{textures:U}),n}).catch(function(){return null});return this.textureCache[c]=o,o}loadImageSource(U,e){let $=this,i=this.json,a=this.options;if(this.sourceCache[U]!==void 0)return this.sourceCache[U].then(r=>r.clone());let _=i.images[U],s=self.URL||self.webkitURL,c=_.uri||"",o=!1;if(_.bufferView!==void 0)c=$.getDependency("bufferView",_.bufferView).then(function(r){o=!0;let d=new Blob([r],{type:_.mimeType});return c=s.createObjectURL(d),c});else if(_.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+U+" is missing URI and bufferView");let n=Promise.resolve(c).then(function(r){return new Promise(function(d,H){let h=d;e.isImageBitmapLoader===!0&&(h=function(D){let A=new zU(D);A.needsUpdate=!0,d(A)}),e.load(X$.resolveURL(r,a.path),h,void 0,H)})}).then(function(r){return o===!0&&s.revokeObjectURL(c),i$(r,_),r.userData.mimeType=_.mimeType||dB(_.uri),r}).catch(function(r){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),r});return this.sourceCache[U]=n,n}assignTexture(U,e,$,i){let a=this;return this.getDependency("texture",$.index).then(function(_){if(!_)return null;if($.texCoord!==void 0&&$.texCoord>0&&(_=_.clone(),_.channel=$.texCoord),a.extensions[$U.KHR_TEXTURE_TRANSFORM]){let s=$.extensions!==void 0?$.extensions[$U.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let c=a.associations.get(_);_=a.extensions[$U.KHR_TEXTURE_TRANSFORM].extendTexture(_,s),a.associations.set(_,c)}}return i!==void 0&&(_.colorSpace=i),U[e]=_,_})}assignFinalMaterial(U){let e=U.geometry,$=U.material,i=e.attributes.tangent===void 0,a=e.attributes.color!==void 0,_=e.attributes.normal===void 0;if(U.isPoints){let s="PointsMaterial:"+$.uuid,c=this.cache.get(s);c||(c=new Ui,he.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,c.sizeAttenuation=!1,this.cache.add(s,c)),$=c}else if(U.isLine){let s="LineBasicMaterial:"+$.uuid,c=this.cache.get(s);c||(c=new U_,he.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,this.cache.add(s,c)),$=c}if(i||a||_){let s="ClonedMaterial:"+$.uuid+":";i&&(s+="derivative-tangents:"),a&&(s+="vertex-colors:"),_&&(s+="flat-shading:");let c=this.cache.get(s);c||(c=$.clone(),a&&(c.vertexColors=!0),_&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(s,c),this.associations.set(c,this.associations.get($))),$=c}U.material=$}getMaterialType(){return yi}loadMaterial(U){let e=this,$=this.json,i=this.extensions,a=$.materials[U],_,s={},c=a.extensions||{},o=[];if(c[$U.KHR_MATERIALS_UNLIT]){let r=i[$U.KHR_MATERIALS_UNLIT];_=r.getMaterialType(),o.push(r.extendParams(s,a,e))}else{let r=a.pbrMetallicRoughness||{};if(s.color=new C0(1,1,1),s.opacity=1,Array.isArray(r.baseColorFactor)){let d=r.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],ie),s.opacity=d[3]}r.baseColorTexture!==void 0&&o.push(e.assignTexture(s,"map",r.baseColorTexture,RU)),s.metalness=r.metallicFactor!==void 0?r.metallicFactor:1,s.roughness=r.roughnessFactor!==void 0?r.roughnessFactor:1,r.metallicRoughnessTexture!==void 0&&(o.push(e.assignTexture(s,"metalnessMap",r.metallicRoughnessTexture)),o.push(e.assignTexture(s,"roughnessMap",r.metallicRoughnessTexture))),_=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(U)}),o.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(U,s)})))}a.doubleSided===!0&&(s.side=dU);let n=a.alphaMode||nd.OPAQUE;if(n===nd.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,n===nd.MASK&&(s.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&_!==Kt&&(o.push(e.assignTexture(s,"normalMap",a.normalTexture)),s.normalScale=new K0(1,1),a.normalTexture.scale!==void 0)){let r=a.normalTexture.scale;s.normalScale.set(r,r)}if(a.occlusionTexture!==void 0&&_!==Kt&&(o.push(e.assignTexture(s,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&_!==Kt){let r=a.emissiveFactor;s.emissive=new C0().setRGB(r[0],r[1],r[2],ie)}return a.emissiveTexture!==void 0&&_!==Kt&&o.push(e.assignTexture(s,"emissiveMap",a.emissiveTexture,RU)),Promise.all(o).then(function(){let r=new _(s);return a.name&&(r.name=a.name),i$(r,a),e.associations.set(r,{materials:U}),a.extensions&&_i(i,r,a),r})}createUniqueName(U){let e=DU.sanitizeNodeName(U||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(U){let e=this,$=this.extensions,i=this.primitiveCache;function a(s){return $[$U.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(c){return el(c,s,e)})}let _=[];for(let s=0,c=U.length;s<c;s++){let o=U[s],n=nB(o),r=i[n];if(r)_.push(r.promise);else{let d;o.extensions&&o.extensions[$U.KHR_DRACO_MESH_COMPRESSION]?d=a(o):d=el(new eU,o,e),i[n]={primitive:o,promise:d},_.push(d)}}return Promise.all(_)}loadMesh(U){let e=this,$=this.json,i=this.extensions,a=$.meshes[U],_=a.primitives,s=[];for(let c=0,o=_.length;c<o;c++){let n=_[c].material===void 0?sB(this.cache):this.getDependency("material",_[c].material);s.push(n)}return s.push(e.loadGeometries(_)),Promise.all(s).then(function(c){let o=c.slice(0,c.length-1),n=c[c.length-1],r=[];for(let H=0,h=n.length;H<h;H++){let D=n[H],A=_[H],l,T=o[H];if(A.mode===ye.TRIANGLES||A.mode===ye.TRIANGLE_STRIP||A.mode===ye.TRIANGLE_FAN||A.mode===void 0)l=a.isSkinnedMesh===!0?new xs(D,T):new j0(D,T),l.isSkinnedMesh===!0&&l.normalizeSkinWeights(),A.mode===ye.TRIANGLE_STRIP?l.geometry=cd(l.geometry,qs):A.mode===ye.TRIANGLE_FAN&&(l.geometry=cd(l.geometry,o_));else if(A.mode===ye.LINES)l=new fs(D,T);else if(A.mode===ye.LINE_STRIP)l=new Ni(D,T);else if(A.mode===ye.LINE_LOOP)l=new Ls(D,T);else if(A.mode===ye.POINTS)l=new Yi(D,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);Object.keys(l.geometry.morphAttributes).length>0&&oB(l,a),l.name=e.createUniqueName(a.name||"mesh_"+U),i$(l,a),A.extensions&&_i(i,l,A),e.assignFinalMaterial(l),r.push(l)}for(let H=0,h=r.length;H<h;H++)e.associations.set(r[H],{meshes:U,primitives:H});if(r.length===1)return a.extensions&&_i(i,r[0],a),r[0];let d=new SU;a.extensions&&_i(i,d,a),e.associations.set(d,{meshes:U});for(let H=0,h=r.length;H<h;H++)d.add(r[H]);return d})}loadCamera(U){let e,$=this.json.cameras[U],i=$[$.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return $.type==="perspective"?e=new EU(ta.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):$.type==="orthographic"&&(e=new O$(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),$.name&&(e.name=this.createUniqueName($.name)),i$(e,$),Promise.resolve(e)}loadSkin(U){let e=this.json.skins[U],$=[];for(let i=0,a=e.joints.length;i<a;i++)$.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?$.push(this.getDependency("accessor",e.inverseBindMatrices)):$.push(null),Promise.all($).then(function(i){let a=i.pop(),_=i,s=[],c=[];for(let o=0,n=_.length;o<n;o++){let r=_[o];if(r){s.push(r);let d=new Z0;a!==null&&d.fromArray(a.array,o*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[o])}return new Ss(s,c)})}loadAnimation(U){let e=this.json,$=this,i=e.animations[U],a=i.name?i.name:"animation_"+U,_=[],s=[],c=[],o=[],n=[];for(let r=0,d=i.channels.length;r<d;r++){let H=i.channels[r],h=i.samplers[H.sampler],D=H.target,A=D.node,l=i.parameters!==void 0?i.parameters[h.input]:h.input,T=i.parameters!==void 0?i.parameters[h.output]:h.output;D.node!==void 0&&(_.push(this.getDependency("node",A)),s.push(this.getDependency("accessor",l)),c.push(this.getDependency("accessor",T)),o.push(h),n.push(D))}return Promise.all([Promise.all(_),Promise.all(s),Promise.all(c),Promise.all(o),Promise.all(n)]).then(function(r){let d=r[0],H=r[1],h=r[2],D=r[3],A=r[4],l=[];for(let T=0,B=d.length;T<B;T++){let b=d[T],x=H[T],O=h[T],K=D[T],P=A[T];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let p=$._createAnimationTracks(b,x,O,K,P);if(p)for(let I=0;I<p.length;I++)l.push(p[I])}return new Rs(a,void 0,l)})}createNodeMesh(U){let e=this.json,$=this,i=e.nodes[U];return i.mesh===void 0?null:$.getDependency("mesh",i.mesh).then(function(a){let _=$._getNodeRef($.meshCache,i.mesh,a);return i.weights!==void 0&&_.traverse(function(s){if(s.isMesh)for(let c=0,o=i.weights.length;c<o;c++)s.morphTargetInfluences[c]=i.weights[c]}),_})}loadNode(U){let e=this.json,$=this,i=e.nodes[U],a=$._loadNodeShallow(U),_=[],s=i.children||[];for(let o=0,n=s.length;o<n;o++)_.push($.getDependency("node",s[o]));let c=i.skin===void 0?Promise.resolve(null):$.getDependency("skin",i.skin);return Promise.all([a,Promise.all(_),c]).then(function(o){let n=o[0],r=o[1],d=o[2];d!==null&&n.traverse(function(H){H.isSkinnedMesh&&H.bind(d,rB)});for(let H=0,h=r.length;H<h;H++)n.add(r[H]);return n})}_loadNodeShallow(U){let e=this.json,$=this.extensions,i=this;if(this.nodeCache[U]!==void 0)return this.nodeCache[U];let a=e.nodes[U],_=a.name?i.createUniqueName(a.name):"",s=[],c=i._invokeOne(function(o){return o.createNodeMesh&&o.createNodeMesh(U)});return c&&s.push(c),a.camera!==void 0&&s.push(i.getDependency("camera",a.camera).then(function(o){return i._getNodeRef(i.cameraCache,a.camera,o)})),i._invokeAll(function(o){return o.createNodeAttachment&&o.createNodeAttachment(U)}).forEach(function(o){s.push(o)}),this.nodeCache[U]=Promise.all(s).then(function(o){let n;if(a.isBone===!0?n=new za:o.length>1?n=new SU:o.length===1?n=o[0]:n=new sU,n!==o[0])for(let r=0,d=o.length;r<d;r++)n.add(o[r]);if(a.name&&(n.userData.name=a.name,n.name=_),i$(n,a),a.extensions&&_i($,n,a),a.matrix!==void 0){let r=new Z0;r.fromArray(a.matrix),n.applyMatrix4(r)}else a.translation!==void 0&&n.position.fromArray(a.translation),a.rotation!==void 0&&n.quaternion.fromArray(a.rotation),a.scale!==void 0&&n.scale.fromArray(a.scale);return i.associations.has(n)||i.associations.set(n,{}),i.associations.get(n).nodes=U,n}),this.nodeCache[U]}loadScene(U){let e=this.extensions,$=this.json.scenes[U],i=this,a=new SU;$.name&&(a.name=i.createUniqueName($.name)),i$(a,$),$.extensions&&_i(e,a,$);let _=$.nodes||[],s=[];for(let c=0,o=_.length;c<o;c++)s.push(i.getDependency("node",_[c]));return Promise.all(s).then(function(c){for(let n=0,r=c.length;n<r;n++)a.add(c[n]);let o=n=>{let r=new Map;for(let[d,H]of i.associations)(d instanceof he||d instanceof zU)&&r.set(d,H);return n.traverse(d=>{let H=i.associations.get(d);H!=null&&r.set(d,H)}),r};return i.associations=o(a),a})}_createAnimationTracks(U,e,$,i,a){let _=[],s=U.name?U.name:U.uuid,c=[];m$[a.path]===m$.weights?U.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(s);let o;switch(m$[a.path]){case m$.weights:o=vt;break;case m$.rotation:o=yt;break;case m$.position:case m$.scale:o=zt;break;default:switch($.itemSize){case 1:o=vt;break;case 2:case 3:default:o=zt;break}break}let n=i.interpolation!==void 0?_B[i.interpolation]:Vi,r=this._getArrayFromAccessor($);for(let d=0,H=c.length;d<H;d++){let h=new o(c[d]+"."+m$[a.path],e.array,r,n);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(h),_.push(h)}return _}_getArrayFromAccessor(U){let e=U.array;if(U.normalized){let $=gd(e.constructor),i=new Float32Array(e.length);for(let a=0,_=e.length;a<_;a++)i[a]=e[a]*$;e=i}return e}_createCubicSplineTrackInterpolant(U){U.createInterpolant=function($){let i=this instanceof yt?kd:ec;return new i(this.times,this.values,this.getValueSize()/3,$)},U.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function HB(t,U,e){let $=U.attributes,i=new je;if($.POSITION!==void 0){let s=e.json.accessors[$.POSITION],c=s.min,o=s.max;if(c!==void 0&&o!==void 0){if(i.set(new F(c[0],c[1],c[2]),new F(o[0],o[1],o[2])),s.normalized){let n=gd(oa[s.componentType]);i.min.multiplyScalar(n),i.max.multiplyScalar(n)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=U.targets;if(a!==void 0){let s=new F,c=new F;for(let o=0,n=a.length;o<n;o++){let r=a[o];if(r.POSITION!==void 0){let d=e.json.accessors[r.POSITION],H=d.min,h=d.max;if(H!==void 0&&h!==void 0){if(c.setX(Math.max(Math.abs(H[0]),Math.abs(h[0]))),c.setY(Math.max(Math.abs(H[1]),Math.abs(h[1]))),c.setZ(Math.max(Math.abs(H[2]),Math.abs(h[2]))),d.normalized){let D=gd(oa[d.componentType]);c.multiplyScalar(D)}s.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(s)}t.boundingBox=i;let _=new ke;i.getCenter(_.center),_.radius=i.min.distanceTo(i.max)/2,t.boundingSphere=_}function el(t,U,e){let $=U.attributes,i=[];function a(_,s){return e.getDependency("accessor",_).then(function(c){t.setAttribute(s,c)})}for(let _ in $){let s=Fd[_]||_.toLowerCase();s in t.attributes||i.push(a($[_],s))}if(U.indices!==void 0&&!t.index){let _=e.getDependency("accessor",U.indices).then(function(s){t.setIndex(s)});i.push(_)}return iU.workingColorSpace!==ie&&"COLOR_0"in $&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${iU.workingColorSpace}" not supported.`),i$(t,U),HB(t,U,e),Promise.all(i).then(function(){return U.targets!==void 0?cB(t,U.targets,e):t})}var $l=(function(){"use strict";var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",U="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),$=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?U:t,a,_=WebAssembly.instantiate(s(i),{}).then(function(l){a=l.instance,a.exports.__wasm_call_ctors()});function s(l){for(var T=new Uint8Array(l.length),B=0;B<l.length;++B){var b=l.charCodeAt(B);T[B]=b>96?b-97:b>64?b-39:b+4}for(var x=0,B=0;B<l.length;++B)T[x++]=T[B]<60?$[T[B]]:(T[B]-60)*64+T[++B];return T.buffer.slice(0,x)}function c(l,T,B,b,x,O){var K=a.exports.sbrk,P=B+3&-4,p=K(P*b),I=K(x.length),S=new Uint8Array(a.exports.memory.buffer);S.set(x,I);var G=l(p,B,b,I,x.length);if(G==0&&O&&O(p,P,b),T.set(S.subarray(p,p+B*b)),K(p-K(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var o={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},n={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},r=[],d=0;function H(l){var T={object:new Worker(l),pending:0,requests:{}};return T.object.onmessage=function(B){var b=B.data;T.pending-=b.count,T.requests[b.id][b.action](b.value),delete T.requests[b.id]},T}function h(l){for(var T="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+A.toString(),B=new Blob([T],{type:"text/javascript"}),b=URL.createObjectURL(B),x=0;x<l;++x)r[x]=H(b);URL.revokeObjectURL(b)}function D(l,T,B,b,x){for(var O=r[0],K=1;K<r.length;++K)r[K].pending<O.pending&&(O=r[K]);return new Promise(function(P,p){var I=new Uint8Array(B),S=d++;O.pending+=l,O.requests[S]={resolve:P,reject:p},O.object.postMessage({id:S,count:l,size:T,source:I,mode:b,filter:x},[I.buffer])})}function A(l){_.then(function(){var T=l.data;try{var B=new Uint8Array(T.count*T.size);c(a.exports[T.mode],B,T.count,T.size,T.source,a.exports[T.filter]),self.postMessage({id:T.id,count:T.count,action:"resolve",value:B},[B.buffer])}catch(b){self.postMessage({id:T.id,count:T.count,action:"reject",value:b})}})}return{ready:_,supported:!0,useWorkers:function(l){h(l)},decodeVertexBuffer:function(l,T,B,b,x){c(a.exports.meshopt_decodeVertexBuffer,l,T,B,b,a.exports[o[x]])},decodeIndexBuffer:function(l,T,B,b){c(a.exports.meshopt_decodeIndexBuffer,l,T,B,b)},decodeIndexSequence:function(l,T,B,b){c(a.exports.meshopt_decodeIndexSequence,l,T,B,b)},decodeGltfBuffer:function(l,T,B,b,x,O){c(a.exports[n[x]],l,T,B,b,a.exports[o[O]])},decodeGltfBufferAsync:function(l,T,B,b,x){return r.length>0?D(l,T,B,n[b],o[x]):_.then(function(){var O=new Uint8Array(l*T);return c(a.exports[n[b]],O,l,T,B,a.exports[o[x]]),O})}}})();var il="./diploria-XM4MTMWV.glb";var al="./meandrina-JEVCDQLL.glb";var _l="./acropora-DVQPKMMU.glb";var sl="./pocillopora-J6R5OZ6I.glb";var cl="./damicornis-7UNPOVC2.glb";var ol="./linckia-EYXEC26R.glb";var nl="./cypraecassis-5PA4PP3P.glb";/*!
 * Meshoptimizer decoder, copyright (c) 2016-2022 Arseny Kapoulkine.
 * Permission is hereby granted, free of charge, to any person obtaining a
 * copy of this software and associated documentation files (the "Software"),
 * to deal in the Software without restriction, including without limitation
 * the rights to use, copy, modify, merge, publish, distribute, sublicense,
 * and/or sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included
 * in all copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
 * IN THE SOFTWARE.
 */var BB={diploria:il,meandrina:al,acropora:_l,pocillopora:sl,damicornis:cl,linckia:ol,cypraecassis:nl},tc=new Map,pB=new Uc().setMeshoptDecoder($l);function dl(t){let U=t?1024:1,e=new Uint8Array(U*U),$=new Ne(e,U,U,c_);$.magFilter=$.minFilter=xU,$.needsUpdate=!0;let i=`
  uniform sampler2D contactMask;
  float ambientContact(vec2 p){
   return 1.-.79*texture2D(contactMask,(p+vec2(4.,8.25))*.125).r;
  }
 `;function a(_,s,c,o){let{x:n,z:r,w:d,yaw:H}=_,h=d*Math.cos(H),D=d*Math.sin(H),A=s.attributes.position,l=Math.ceil((d*.78+.1)*U/8),T=Math.floor((n+4)*U/8),B=Math.floor((r+8.25)*U/8),b=2*l,x=new Float32Array(b*b);for(let K=0;K<A.count;K+=3){let P=A.getX(K),p=A.getZ(K),I=Math.floor((n+4+h*P+D*p)*U/8)-T+l,G=(Math.floor((r+8.25+h*p-D*P)*U/8)-B+l)*b+I,m=Math.max(0,o+A.getY(K)*d-c(P,p));x[G]=Math.max(x[G],Math.exp(-m/(d*.34)))}let O=new Float32Array(x.length);for(let K=0;K<3;K++){let P=K===0?1:Math.round(d*5);for(let I=P;I<x.length-P;I++)O[I]=(x[I-P]+x[I]+x[I+P])/3;let p=P*b;for(let I=p;I<x.length-p;I++)x[I]=(O[I-p]+O[I]+O[I+p])/3}for(let K=0;K<x.length;K++){let P=(B-l+Math.floor(K/b))*U+T-l+K%b;e[P]=Math.max(e[P],255*Math.sqrt(x[K]))}$.needsUpdate=!0}return{shader:i,imprint:a,texture:$}}function IB(t){return tc.has(t)||tc.set(t,pB.loadAsync(BB[t]).then(U=>{let e=U.scenes.map(i=>i.children[0]),$=e[0].material;return $.map.anisotropy=4,$.normalMap.anisotropy=4,{lod:e.map(i=>i.geometry),material:$}}).catch(U=>{throw tc.delete(t),U})),tc.get(t)}function rl(t,U,e){let $=t?[["pocillopora",.49,"#c77f71",.4],["damicornis",.34,"#d7a26a",1.7],["acropora",.32,"#a39b73",-.4],["pocillopora",.36,"#a09b65",2.5]]:[["diploria",.48,"#a6a964",.35],["meandrina",.51,"#c3a365",1.46],["meandrina",.36,"#a79a68",-.9],["diploria",.39,"#b69851",2.6]],i=[];function a(_,s,[c,o,n,r]){i.push({name:c,w:o,x:_,z:s,y:e(_,s),color:n,yaw:r,radius:o*.54})}for(let[_,s,c]of U)a(s,c,$[_]);return t&&(a(-2.29,-2.22,["linckia",.254,"#304eac",.73]),a(.57,-2.42,["cypraecassis",.166,"#fff1dc",-1.03])),i}function OB({x:t,z:U,w:e,yaw:$},i,a,_){let s=[];for(let[T,B,b,x,O,K]of i){if(Math.abs(t-T)>x+e||Math.abs(U-b)>K+e)continue;let P=new j0(_);P.position.set(T,B,b),P.scale.set(x,O,K),P.updateMatrixWorld(),s.push(P)}let{width:c,widthSegments:o}=a.parameters,n=a.attributes.position;function r(T,B){let b=(T/c+.5)*o,x=(B/c+.5)*o,O=b%1,K=x%1,P=Math.floor(b)+Math.floor(x)*(o+1);return O+K<=1?n.getY(P)*(1-O-K)+n.getY(P+1)*O+n.getY(P+o+1)*K:n.getY(P+o+2)*(O+K-1)+n.getY(P+1)*(1-K)+n.getY(P+o+1)*(1-O)}let d=new Ws;d.ray.direction.set(0,-1,0);let H=12,h=H+1,D=new Float32Array(h*h),A=e*Math.cos($),l=e*Math.sin($);for(let T=0;T<D.length;T++){let B=T%h/H-.5,b=Math.floor(T/h)/H-.5,x=t+A*B+l*b,O=U+A*b-l*B;d.ray.origin.set(x,1,O),D[T]=Math.max(r(x,O),d.intersectObjects(s,!1)[0]?.point.y??-100)}return(T,B)=>{let b=Math.min(H-1e-4,Math.max(0,(T+.5)*H)),x=Math.min(H-1e-4,Math.max(0,(B+.5)*H)),O=Math.floor(b)+Math.floor(x)*h;return ta.lerp(ta.lerp(D[O],D[O+1],b%1),ta.lerp(D[O+h],D[O+h+1],b%1),x%1)}}function KB(t,U,e,$){let i=t[0].attributes.position,a=32,_=new Float32Array(a*a).fill(1),s=o=>Math.min(a-1,Math.max(0,Math.floor((o+.5)*a))),c=new XU(new Float32Array(i.count*3),3);for(let o=0;o<i.count;o++){let n=s(i.getX(o))+a*s(i.getZ(o));_[n]=Math.min(_[n],i.getY(o))}for(let o=0;o<i.count;o++){let n=i.getX(o),r=i.getZ(o),d=s(n),H=s(r),h=0,D=0;for(let A=Math.max(0,H-1);A<=Math.min(a-1,H+1);A++)for(let l=Math.max(0,d-1);l<=Math.min(a-1,d+1);l++){let T=_[A*a+l];if(T===1)continue;let B=Math.max(0,1.5-Math.abs((n+.5)*a-l-.5))*Math.max(0,1.5-Math.abs((r+.5)*a-A-.5));h+=T*B,D+=B}c.setXYZ(o,n,(U(n,r)-e-.002)/$+i.getY(o)-h/D,r)}return t.map(o=>{let n=new eU;return n.setIndex(o.index),n.setAttribute("uv",o.attributes.uv),n.setAttribute("position",c),n.setAttribute("normal",o.attributes.normal),n})}function xB(t,U){let e=t.clone();return e.color.set(U.color),e.aoMapIntensity=.83,U.name==="cypraecassis"?(e.roughness=.51,e):U.name==="linckia"?(e.color.multiplyScalar(2.55),e.onBeforeCompile=$=>{$.uniforms.mottling={value:L$()},$.vertexShader=`varying vec3 arm;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
arm=position;`),$.fragmentShader=`varying vec3 arm;uniform highp sampler3D mottling;
`+$.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 pigment=texture(mottling,arm*2.85).rgb;
    vec3 pore=texture(mottling,arm*19.8+.027*pigment).rgb;
    diffuseColor.rgb*=vec3(.86+.38*pigment.r,.79+.41*pigment.b,.89+.22*pigment.g);
    diffuseColor.rgb*=.68+.69*pore.b-.38*smoothstep(.69,.90,pore.r);
   `)},e):(e.color.multiplyScalar(1.28),e.onBeforeCompile=$=>{$.uniforms.mottling={value:L$()},$.uniforms.branching={value:U.name==="diploria"||U.name==="meandrina"?0:1},$.uniforms.colonyWidth={value:U.w},$.vertexShader=`varying vec3 colony;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
colony=position;`),$.fragmentShader=`varying vec3 colony;uniform highp sampler3D mottling;uniform float branching,colonyWidth;
`+$.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 spot=texture(mottling,colony*1.57).rgb;
   vec3 grain=texture(mottling,colony*6.47+.031*spot).rgb;
   vec4 polyp=texture(mottling,colony*(colonyWidth*37.)+.05*grain);
   float cup=smoothstep(.08,.39,polyp.r);
   float rim=smoothstep(.1,.31,polyp.r)*(1.-smoothstep(.28,.53,polyp.r));
   float relief=(.00028*cup+.00041*rim+.00026*polyp.b)*mix(.3,1.,branching);
   float height=colony.y+.14*(spot.z-.5)+.054*(grain.x-.5);
   vec3 living=mix(vec3(.38,.32,.31),vec3(1.),smoothstep(.03,.38,height));
   vec3 tip=vec3(1.28,1.36,1.58);
   diffuseColor.rgb*=mix(living,tip,smoothstep(.38,.81,height))*(.57+.56*spot.z+.29*grain.x);
   diffuseColor.rgb*=mix(1.,.49+.37*cup+.22*rim+.25*polyp.b,branching);
   diffuseColor.rgb*=mix(vec3(.86,.97,.71),vec3(1.16,1.01,1.29),spot.z);
  `).replace("#include <normal_fragment_maps>",ai)},e)}function Hl(t,U,e,$,i,a,_,s){let c=[],o=!0;for(let n of U){let{x:r,z:d,w:H,name:h,yaw:D}=n,A=OB(n,e,$,i);IB(h).then(({lod:l,material:T})=>{if(!o)return;let B=h==="linckia",b=h==="cypraecassis",x=A(0,0);if(B)l=KB(l,A,x,H);else{let K=[],P=l[0].attributes.position;for(let I=0;I<P.count;I+=71)K.push(A(P.getX(I),P.getZ(I))-H*P.getY(I));K.sort((I,S)=>S-I);let p=h==="diploria"||h==="meandrina";x=K[Math.floor(K.length*(b?.09:p?.22:.12))]-(b?.005:.012)}_.imprint(n,l[0],A,x),s.stamp(l[0],[[r,x,d,H,H,H,null,D]]);let O=new j0(l[2],xB(T,n));O.name="Smithsonian "+h,O.position.set(r,x,d),O.scale.setScalar(H),O.rotation.y=D,O.castShadow=O.receiveShadow=!0,t.add(O),c.push({mesh:O,lod:l,slot:n,y:x,shell:b,level:2})}).catch(console.error)}return{update(n){for(let r of c){let{mesh:d,lod:H,slot:{w:h,x:D,z:A},y:l,shell:T,level:B}=r;T&&(d.position.y=l+a.elevation(D,A));let b=Math.hypot(n.x-D,n.depth+d.position.y+h*.25,n.z-A);if(d.visible=b<Math.min(17,42*h),!d.visible)continue;let x=Math.max(.85,3.45*h);r.level=b<x*(B===0?1.12:1)?0:b<h*(B===2?11:12.4)?1:2,d.geometry=H[r.level]}},dispose(){o=!1,_.texture.dispose();let n=new Set;for(let{mesh:r,lod:d}of c){t.remove(r),r.material.dispose();for(let H of d)n.add(H)}for(let r of n)r.dispose()}}}function ll(){let t=new Map,U=16;function e(i,a){let _=i.attributes.position,s=new Map;for(let c=0;c<_.count;++c){let o=Math.round(_.getX(c)*24),n=Math.round(_.getZ(c)*24),r=o*128+n,d=_.getY(c);d>(s.get(r)?.y??-1/0)&&s.set(r,{x:o/24,y:d,z:n/24})}for(let[c,o,n,r,d,H,,h]of a){let D=Math.cos(h),A=Math.sin(h);for(let l of s.values()){let T=Math.floor(U*(c+D*l.x*r+A*l.z*H)),B=Math.floor(U*(n+D*l.z*H-A*l.x*r)),b=-(o+l.y*d);for(let x=T-1;x<=T+1;++x)for(let O=B-1;O<=B+1;++O){let K=x*8192+O;(t.get(K)??1/0)>b&&t.set(K,b)}}}}function $(i,a){return t.get(Math.floor(U*i)*8192+Math.floor(U*a))??1/0}return{stamp:e,depthAt:$}}function hl(t,U,e){let $=U*(e?.68:.55),i=e?.1:.15,a=[],_=$/i+1;for(let o=-Math.floor(_);o<=_;o++)for(let n=-Math.floor(_);n<=_;n++)o*o+n*n<=_*_&&a.push([o,n]);let s=new Map,c=new Map;return(o,n,r)=>{let d=Math.round(o/i),H=Math.round(n/i),h=d*4096+H,D=c.get(h);if(D&&D.until>r)return D.depth;s.size>8192&&s.clear(),c.size>2048&&c.clear();let A=1/0;for(let[l,T]of a){let B=(d+l)*4096+H+T,b=s.get(B);(!b||b.until<=r)&&(b={depth:t((d+l)*i,(H+T)*i),until:r+.75},s.set(B,b)),A=Math.min(A,b.depth)}return c.set(h,{depth:A,until:r+.25}),A}}function ud(t,U,e){switch(t.id){case"kelp":return .53+.34*Math.sin(U*.86+e*.48);case"hole":return CU(2,4.1,aa(U,e))*.9+.42*Math.abs(Math.sin(U*.77+.34*e));case"reef":case"anemone":return CU(.9,3.8,_a(U,e));default:return .02}}function Al(t,U){let e=new Fe(160,160,320,320).rotateX(-Math.PI/2),$=e.attributes.position,i=[];for(let a=0;a<$.count;a++){let _=$.getX(a),s=$.getZ(a);$.setY(a,-bt(t,_,s)),i.push(Math.min(1,ud(t,_,s)),.72+.27*U(),0)}return e.setAttribute("color",new R0(i,3)),e.computeVertexNormals(),e}var si=16,ft=4,ue=si,SB=8192,bl=(t,U)=>t*SB+U,XB=.022,GB=.012;function Dl(t,U){return(e,$)=>{let i=ud(t,e,$);if(i>.58)return 0;let a=bt(t,e,$);if(U(e,$,sa(t,e,$))<a-.018)return 0;let _=Math.abs(bt(t,e+.12,$)-a)+Math.abs(bt(t,e,$+.12)-a);return(1-CU(.12,.58,i))*(1-CU(.045,.114,_))}}function Pl(t){let U=new Map,e=new Set,$=(_,s)=>U.get(bl(_,s))||0;function i(_,s){if(!U.size)return 0;let c=Math.floor(_*ue),o=Math.floor(s*ue),n=_*ue-c,r=s*ue-o;return n+r<=1?(1-n-r)*$(c,o)+n*$(c+1,o)+r*$(c,o+1):(n+r-1)*$(c+1,o+1)+(1-r)*$(c+1,o)+(1-n)*$(c,o+1)}function a(_,s,c,o,n,r){if(n<.045||r<=0||!t(_,s))return;let d=_+.33*c,H=s+.33*o,h=[],D=0,A=0;for(let T=Math.ceil(ue*(H-.76));T<=ue*(H+.76);T++)for(let B=Math.ceil(ue*(d-.76));B<=ue*(d+.76);B++){let b=B/ue-_,x=T/ue-s,O=b*c+x*o,K=b*o-x*c;if(O<-.23||O>1.03||Math.abs(K)>.49)continue;let P=K+.034*Math.sin(_*6.23+s*9.8+O*7.35),p=Math.max(0,1-((O-.15)/.38)**2-(P/(.177+.083*O))**2),I=Math.max(0,1-((O-.67)/.36)**2-(P/.31)**2),S=Math.max(0,1-((O-.31)/.49)**2-((Math.abs(P)-.26-.094*O)/.134)**2),G=I*I+.5*S*S-p*p;if(!G)continue;let m=$(B,T),C=G*n*r*.044*t(B/ue,T/ue),E=Math.min(GB-m,Math.max(-XB-m,C));E&&(E<0?D-=E:A+=E,h.push({i:B,j:T,h:m,delta:E}))}if(!D||!A)return;let l=ft*ue;for(let{i:T,j:B,h:b,delta:x}of h){let O=b+x*Math.min(1,x<0?A/D:D/A);U.set(bl(T,B),O);for(let K=Math.floor((T-1)/l);K<=Math.floor(T/l);K++)for(let P=Math.floor((B-1)/l);P<=Math.floor(B/l);P++)e.add(K+","+P)}}return{elevation:i,disturbBed:a,dirty:e,read:$}}function Tl(t,U,e,$){let i=new Map,a=new Map,_=si*ft,s=1/0,c=1/0,{width:o,widthSegments:n}=U.parameters,r=n/o,d=U.attributes;function H(D,A){let l=D*ft,T=A*ft,B=new Fe(ft,ft,_,_).rotateX(-Math.PI/2),b=B.attributes.position,x=B.attributes.normal,O=new R0(new Float32Array(b.count*3),3);B.setAttribute("color",O);let K=new Float32Array(b.count);for(let G=0;G<b.count;G++){let m=l+G%(_+1)/si,C=T+Math.floor(G/(_+1))/si,E=(m+o/2)*r,k=(C+o/2)*r,u=E-Math.floor(E),g=k-Math.floor(k),v=Math.floor(k)*(n+1)+Math.floor(E),j=v+1,$0=v+n+1,t0=(b0,W)=>{let z=I0=>b0.array[I0*3+W];return u+g<=1?z(v)*(1-u-g)+z(j)*u+z($0)*g:z($0+1)*(u+g-1)+z(j)*(1-g)+z($0)*(1-u)};b.setXYZ(G,m,K[G]=t0(d.position,1),C),O.setXYZ(G,t0(d.color,0),t0(d.color,1),0),x.setXYZ(G,t0(d.normal,0),t0(d.normal,1),t0(d.normal,2))}let P=U.index,p=ft*r,I=[];for(let G=0;G<p;G++){let m=6*(((T+o/2)*r+G)*n+(l+o/2)*r);I.push([m,P.array.slice(m,m+6*p)]),P.array.fill(P.array[m],m,m+6*p),P.addUpdateRange(m,6*p)}P.needsUpdate=!0;let S=new j0(B,e);return S.name="Disturbed sand",S.receiveShadow=!0,t.add(S),{height:K,pos:b,pigment:O,nrm:x,original:x.array.slice(),discard(){for(let[G,m]of I)P.array.set(m,G),P.addUpdateRange(G,m.length);P.needsUpdate=!0,t.remove(S),B.dispose()}}}function h(D){if(D&&(D.x-s)**2+(D.z-c)**2>1){s=D.x,c=D.z;for(let[A,[l,T]]of a){let B=(l-D.x)**2+(T-D.z)**2;B>18**2&&i.has(A)&&(i.get(A).discard(),i.delete(A)),B<14**2&&!i.has(A)&&$.dirty.add(A)}}for(let A of $.dirty){let[l,T]=A.split(",").map(Number);i.has(A)||(i.set(A,H(l,T)),a.set(A,[(l+.5)*ft,(T+.5)*ft]));let{pos:B,height:b,pigment:x,nrm:O,original:K}=i.get(A);for(let P=0;P<b.length;P++){let p=l*_+P%(_+1),I=T*_+Math.floor(P/(_+1)),S=$.read(p,I);B.setY(P,b[P]+S),x.setZ(P,S);let G=($.read(p-1,I)-$.read(p+1,I))*si*.5,m=($.read(p,I-1)-$.read(p,I+1))*si*.5,C=K[3*P]+G,E=K[3*P+1],k=K[3*P+2]+m,u=Math.sqrt(C*C+E*E+k*k);O.setXYZ(P,C/u,E/u,k/u)}B.needsUpdate=x.needsUpdate=O.needsUpdate=!0}$.dirty.clear()}return h}var Bl="./coral_ground_02-MN3CPHS6.jpg";var $c="./sand_02-FXKWHY5C.jpg";var ic="./rock_3-DAX2ZBXR.jpg";var Je=[{x:-.62,z:-2.55,r:.47},{x:2.84,z:-7.36,r:.39},{x:-4.8,z:-11.08,r:.43},{x:6.4,z:4.05,r:.32},{x:-8.7,z:6.42,r:.45}];var{sin:hU,cos:fU,PI:Ol,sqrt:Jd,max:pl,pow:CB}=Math,ac=2*Ol,be=(...t)=>new F(...t);function Qd(){let t=[],U=[],e=[],$=[];function i(c,o,n){let r=t.length/3;for(let d=0;d<c;d++){let[H,h,D=0]=n(ac*d/c);if(t.push(H.x,H.y,H.z),$.push(D),U.push(h[0],h[1],h[2]),o){let A=r+d,l=r+(d+1)%c;e.push(A-c,l-c,l,A-c,l,A)}}}function a(c,o,n,r,d,H,h,D=0,A=0){i(d,h,l=>{let T=r*(1+D*(hU(6*l+c.y*17)+fU(3*l+c.x*12)));return[c.clone().addScaledVector(o,T*fU(l)).addScaledVector(n,T*hU(l)),H,A]})}function _(c,o,n,r,d){let H=o.clone().sub(c).normalize(),h=H.clone().cross(be(.4,.26,1)).normalize(),D=H.cross(h);d.forEach(([A,l,T,B],b)=>a(c.clone().lerp(o,A),h,D,n*l,r,T,b,B))}function s(c=4){let o=new eU;return o.setAttribute("position",new R0(t,3)),o.setAttribute("color",new R0(U,3)),o.setAttribute("flex",new R0($,1)),o.setAttribute("tissue",new Ds(new Uint8Array($.length).fill(c),1)),o.setIndex(e),o.computeVertexNormals(),o}return{finish:s,tube:_,ring:a,loop:i}}var se=t=>[t,t,t];function Ed(t,U=!0){let{finish:e,tube:$,loop:i}=Qd(),a=cU(t+453);if(t===0){$(be(0,-.32,0),be(0,.073,0),.24,U?19:8,[[0,.49,se(.09)],[.55,.84,se(.23),.14],[.76,1,se(.4),.12],[.92,.72,se(.54),.16],[1,.04,se(.31)]]);for(let s=0;s<7;s++){let c=s*2.4,o=Jd(s/7)*.39,n=fU(c)*o,r=hU(c)*o,d=.29+.58*a(),H=.058+.05*a(),h=a()*ac,D=.045*a()+.025,A=U?[[0,.84,.13],[.19,.98,.28],[.41,1.03,.44],[.55,.96,.58],[.69,1.06,.75],[.81,1.07,.87],[.91,.94,.98],[.975,.93,1.06],[1,.91,1.36],[.997,.77,1.22],[.972,.7,.52],[.89,.69,.22],[.56,.42,.018],[.55,0,0]]:[[0,1,.15],[.56,.99,.6],[.91,1,1],[1,.93,1.32],[.975,.62,.58],[.64,0,.02]];for(let[l,T,B]of A){let b=hU(Ol*l)*D,x=.32+.68*l,O=n*x+b*fU(h),K=r*x+b*hU(h);i(U?17:6,l>0,P=>{let p=.115*hU(3*P+h+2*l)+.067*fU(5*P-3*l)+.045*hU(8*P+h+4*l),I=H*T*(1+p),S=H*T*(.24*hU(2*P+c)+.16*fU(P*4+h)+.078*hU(P*6+1));return[be(O+fU(P)*I,(d+.19)*l-.19+S,K-hU(P)*I*.88),se(B*(.94+p))]})}}}else if(t===1||t===2){let o=function(n,r,d,H,h,D){let A=D===c?H*(1+c*.48):H,l=n.clone().add(be(A*hU(r)*fU(d),A*fU(r),A*hU(r)*hU(d))),T=.31+pl(0,l.y)*.88;if(D>=c&&$(n,l,h,s||!U?3:6,[[-.155,1,se(T*.78),.047],...U?[[.75,D?.84:.76,se(T),.091]]:[],[1,D?.77:.52,D?se(T):[1.8,1.9,2.04],.06],...U&&!s?[[1.091,.03,D?se(T):[2.12,2.16,2.3]]]:[]]),!!D)for(let B of[-1,1]){let b=s?d+a()*.29-.145:d+B*(.7+a()*.83);o(l,r*.72+B*(.22+a()*.59),b,H*(.6+a()*.27),h*.74,D-1)}},s=t===1,c=U?0:s?2:1;for(let n=0;n<(s?3:11);n++){let r=n*2.4;o(be(.09*hU(r),-.095,.09*fU(r)),s?(n-1)*.87:a()*1.16,s?0:r,.24+a()*.14,s?.027:.051,s?6:3)}}else{let s=U?[[0,-.25,.19],[.34,-.066,.32],[.71,-.013,.54],[.9,-.01,.77],[.981,-.006,1.05],[1,.001,1.35],[.986,.009,1.49],[.93,.009,.97],[.77,.015,.87],[.57,.021,.72],[.29,.033,.59],[0,.041,.31]]:[[0,-.24,.17],[.74,-.02,.5],[1,-.004,1.18],[.97,.013,1.3],[.61,.02,.77],[0,.04,.33]];for(let c=0;c<7;c++){let o=2.4*c+a()*.52,n=.27+.106*a(),r=.21+.143*a(),d=c*.042-.07,H=.036+a()*.072,h=a()*ac,D=a()*.29+.7,A=fU(o),l=hU(o);for(let T=0;T<s.length;T++){let[B,b,x]=s[T];i(U?52:10,T>0,O=>{let K=.117*hU(3*O+h)+.056*fU(5*O-1.3)+.057*hU(8*O+h)+.018*fU(13*O-2*c),P=B*(1+B*K*D),p=n*(1+P*fU(O)),I=r*P*hU(O)*(.82+.18*fU(O)),S=B*B*(.034*fU(3*O+h)+.014*hU(6*O+h)+.012*hU(11*O)+.016*K),G=d+b+H*P*P+.167*p+S,m=be(p*A+I*l,G,p*l-I*A);T===0&&(m.x*=.18,m.z*=.18,m.y=-.21);let C=x*(.93+.13*fU(O+h)*B+.093*hU(6*O)*B);return[m,[C,C*(.83+.18*B),C*(.76+.39*B)]]})}}}let _=e(t);if(t===1){let{position:s,flex:c}=_.attributes;for(let o=0;o<s.count;o++)c.setX(o,pl(0,s.getY(o))**2)}return _}function Kl(){let t=new St({vertexColors:!0,side:dU}),U={value:0},e={value:new K0},$={value:new tU};return t.userData.step=(i,a,_,s)=>{U.value=i,e.value.set(a.x,a.z);let c=1.23*fU(_.bodyPitch),o=$.value.w+(_.kick-$.value.w)*-Math.expm1(-s*4);$.value.set(_.x-c*hU(_.bodyYaw),-_.depth-.14-1.23*hU(_.bodyPitch),_.z+c*fU(_.bodyYaw),o)},t.onBeforeCompile=i=>{Object.assign(i.uniforms,{time:U,flow:e,fin:$,reefTissue:{value:L$()}}),i.vertexShader=`varying vec3 colonyPos; varying float species; attribute float tissue; attribute float flex; uniform vec2 flow; uniform float time; uniform vec4 fin;
`+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   species=tissue;
   colonyPos=(instanceMatrix*vec4(position,1.)).xyz;
   // Individual tubes and fronds share a batch but differ in silhouette.
   vec3 offset=instanceMatrix[3].xyz;
   float growth=sin(dot(offset,vec3(2.75,1.63,5.91)));
   transformed.xz+=position.y*vec2(.092,.031)*growth;
   if(species<.5)transformed.y*=1.+.16*growth+.12*sin(8.*position.x+offset.z);
   if(species>2.5&&species<3.5)transformed.y+=growth*dot(position.xz,vec2(.08,.063));
   if(species>.5&&species<2.5){
    vec3 q=position*20.+offset;
    transformed+=vec3(sin(q.y+q.x*.51),sin(q.z+q.x),cos(q.y+q.z*.6))*.007;
   }
   if(flex>0.){
    vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
    vec3 arm=p-fin.xyz;
    float jet=fin.w*max(0.,1.-dot(arm,arm)*.52);
    float phase=time*1.15+dot(p,vec3(.68,-1.5,.42));
    vec2 current=.68*flow+vec2(.06*sin(phase),.08*cos(phase*.74))+.41*jet*arm.xz;
    transformed.z+=flex*dot(normalize(instanceMatrix[2].xz),current);
   }`),i.fragmentShader=`varying vec3 colonyPos; varying float species; uniform highp sampler3D reefTissue;
`+i.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec4 field=texture(reefTissue,colonyPos*1.77);
   vec4 fleck=texture(reefTissue,colonyPos*5.19+vec3(.7,.18,.01));
   vec3 p=colonyPos*(species<.5?9.5:14.2)+.061*fleck.rgb;
   vec4 bud=texture(reefTissue,p);
   float dip=smoothstep(.07,.35,bud.r);
   float crown=smoothstep(.095,.24,bud.r)*(1.-smoothstep(.25,.43,bud.r));
   float thin=smoothstep(.12,.58,bud.g);
   float open=smoothstep(.08,.28,fleck.r);
   float tissue=1.+(field.b-.5)*.53+(fleck.b-.5)*.39+(bud.a-.5)*.29;
   if(species<.5){
    // A sponge has a spongin mesh of small pores and larger canals.
    tissue*=.43+.58*dip+.15*crown;
    tissue*=.46+.59*open;
   }else{
    tissue*=.51+.46*dip+.24*crown+.12*thin;
   }
   diffuseColor.rgb*=tissue*mix(vec3(.83,.91,.72),vec3(1.21,1.06,1.27),field.b);
   float relief=.00135*field.b+.00082*fleck.b+.00065*crown+.00042*dip+
                .00028*(bud.a-.5)+.00021*thin+(species<.5?.0011*open:0.);
  `).replace("#include <normal_fragment_maps>",ai)},t}function Il(t){let U=cU(729),{tube:e,ring:$,finish:i}=Qd();e(be(0,-.31,0),be(0,.38,0),1,46,[[0,.43,[.12,.026,.032]],[.41,.61,[.21,.052,.063],.074],[.71,.72,[.29,.069,.108],.13],[.89,.82,[.36,.16,.11],.097],[.9,.67,[.21,.14,.06]],[.87,.06,[.1,.067,.025]],[.81,.01,[.04,.015,.001]]]);let a=t?1150:345,_=t?8:4;for(let s=0;s<a;s++){let c=s*2.39996+U()*.17,o=.07+.82*Jd(s/a),n=fU(c)*o,r=hU(c)*o,d=.234+.202*U(),H=ac*U(),h=(.014+U()*.013)*(t?1:1.45),D=.64+.52*U(),A=.255+.058*o+.045*hU(n*6+r*4);for(let[l,T,B]of[[0,1.16,.09],[.32,1,.32],[.65,.91,.64],[.86,.82,.83],[.958,.75,1.04],[1,.06,1.12]]){let b=l*l,x=be(n*(1+b*.22)+.058*l*hU(H+l*5),A+l*d-.208*b*o*o,r*(1+b*.22)+.053*l*fU(H+l*5)),O=CB(l,11),K=be(n*.43*l+.054*hU(H+l*5),d-.39*l*o*o,r*.43*l+.049*fU(H+l*5)).normalize(),{x:P,y:p,z:I}=K,S=1/(1+p),G=be(1-S*P*P,-P,-S*P*I),m=be(S*P*I,I,S*I*I-1);$(x,G,m,h*T,_,[D*B*(.51+.46*O),D*B*(.47+.25*O),D*B*(.116+.29*O)],l>0,0,b)}}return i()}function xl(t,U){let e=Il(!0),$=Il(!1),i=new St({vertexColors:!0,side:dU}),a={value:0},_={value:new K0};i.onBeforeCompile=s=>{Object.assign(s.uniforms,{time:a,flow:_,reefTissue:{value:L$()}}),s.vertexShader=`varying vec3 mantle;uniform float time; uniform vec2 flow; attribute float flex;
`+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   mantle=position;
   float phase=position.x*4.+position.z*3.-time*1.82;
   transformed.xz+=flex*(flow*.51+vec2(.09*sin(phase)+.05*sin(phase*1.6),.068*cos(phase+time*.32)));
   transformed.y+=flex*.032*cos(phase*.91);`),s.fragmentShader=`varying vec3 mantle;uniform highp sampler3D reefTissue;
`+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 pores=texture(reefTissue,mantle*2.4).rgb;
   vec3 ridges=texture(reefTissue,mantle*vec3(.81,.31,.81)+.042*pores).rgb;
   float foot=1.-smoothstep(.21,.39,mantle.y);
   diffuseColor.rgb*=1.+(ridges.b-.5)*(.17+.44*foot)+(pores.r-.5)*.21;
   float relief=foot*(.0005*pores.r+.0026*ridges.g);
  `).replace("#include <normal_fragment_maps>",ai)};for(let{x:s,z:c,r:o}of Je){let n=new z$;n.position.set(s,-U(s,c),c),n.scale.setScalar(o),n.addLevel(new j0(e,i),0),n.addLevel(new j0($,i),5,.12),n.addLevel(new SU,18,.1),t.add(n)}return{update(s,c){a.value=s,_.value.set(c.x,c.z)}}}function Sl(){let{tube:t,finish:U}=Qd(),e=cU(653);for(let $=0;$<13;$++){let i=$*2.4,a=Jd($/13)*.82,_=fU(i)*a,s=hU(i)*a,c=.17+e()*.47,o=.15+e()*.18;t(be(_*.83,-.36,s*.83),be(_,c,s),o,7,[[0,1,se(.26)],[.72,.84,se(.8),.096],[1,.62,se(1.45),.115],[.99,.39,se(1.02)],[.79,.32,se(.06)],[.81,.01,se(.03)]])}return U()}var{sin:a$,cos:k$,max:H_,min:C$,sqrt:_c,PI:kB,hypot:Dt}=Math,sc=2*kB,Md=new Map;function FB(t){let U=cU(5119),e=128,$=t===$c?[97,86,73]:t===ic?[114,95,78]:[151,120,89],i=new Uint8Array(e*e*4);for(let _=0;_<e*e;_++){let s=(U()+U()-1)*(t===$c?.24:.57)+1;for(let c=0;c<3;c++)i[4*_+c]=$[c]*s;i[4*_+3]=255}let a=new Ne(i,e,e);return a.minFilter=NU,a.magFilter=xU,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Wd(t){if(Md.has(t))return Md.get(t);let U=i=>(i.anisotropy=4,i.colorSpace=RU,i.wrapS=i.wrapT=le,i),e={value:U(FB(t))};Md.set(t,e);function $(i){new zi().load(t,a=>{e.value.dispose(),e.value=U(a)},void 0,()=>{i&&!t.startsWith("data:")&&setTimeout(()=>$(!1),1200)})}return $(!0),e}function Xl(t,U){return 1+.091*a$(6*t+U*4)*k$(5*U)+.084*a$(12*U-3*t)*k$(t*8)+.036*a$(25*t-13*U)}function wd(t){let U=t===13?23:t===6?7:4,e=new vi(1,U*2,U),$=e.attributes.position;for(let i=0;i<$.count;i++){let a=$.getX(i),_=$.getZ(i),s=$.getY(i);$.setY(i,s*Xl(a,_)*(t===4&&s<0?1.58:1))}return e.computeVertexNormals(),e}function gB(t,U,e){let $=new St;return $.onBeforeCompile=i=>{i.uniforms.stoneMap=t,i.uniforms.lithic=U,i.uniforms.grit={value:L$()},i.uniforms.contactMask={value:e.texture};let a=`uniform highp sampler3D grit; varying vec3 reefPos,reefN; varying float level;
`;i.vertexShader=a+i.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec3 q=(instanceMatrix*vec4(position,1.)).xyz;
   vec3 fault=textureLod(grit,q*vec3(.18,.25,.18),0.).rgb;
   vec3 pocket=textureLod(grit,q*.49+fault*.04,0.).rgb;
   float ledge=1.-smoothstep(.06,.33,fault.g);
   float shoulder=1.-smoothstep(.16,.84,position.y);
   float strata=fract(q.y*2.9+q.x*.25+q.z*.37+fault.b*.32);
   float notch=smoothstep(.09,.71,strata)*(1.-smoothstep(.71,.98,strata));
   float chips=scale.x<.43?1.:0.;
   // Cut into the exposed flank, leave upper contact points in place.
   float carve=(.071*ledge+.062*(.48-fault.b)+.091*(.58-pocket.b)+.109*notch)*shoulder;
   carve+=chips*.035*(.72-pocket.g);
   transformed.xz*=1.-clamp(carve/min(scale.x,scale.z),-.13,.29);
   transformed.y+=((.48-pocket.r)*.098+(.39-fault.g)*.082)*max(chips,shoulder)*min(1.,.52/scale.y);
   reefPos=(instanceMatrix*vec4(transformed,1.)).xyz;
   reefN=normalize(mat3(instanceMatrix)*(normal/(scale*scale)));
   level=position.y;`),i.fragmentShader=a+e.shader+`
   uniform sampler2D stoneMap,lithic;
   vec3 rockSample(sampler2D stone,vec3 p,vec3 w){
    return texture2D(stone,p.yz).rgb*w.x+texture2D(stone,p.xz).rgb*w.y+texture2D(stone,p.xy).rgb*w.z;
   }
  `+i.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 faceN=abs(normalize(cross(dFdx(reefPos),dFdy(reefPos))));
   vec3 w=pow(mix(abs(reefN),faceN,.19),vec3(3.));
   w/=max(.0001,w.x+w.y+w.z);
   // Broad erosional joint, scalloped carbonate, and a thin secondary
   // mosaic of coralline and turf growth. Blend all projections in metres.
   vec3 joint=texture(grit,reefPos*vec3(.18,.25,.18)).rgb;
   vec3 chip=texture(grit,reefPos*1.32+joint*.061).rgb;
   vec4 pore=texture(grit,reefPos*5.43+chip*.044);
   vec3 rock=rockSample(lithic,reefPos*.33+chip*.012,w);
   vec3 crust=rockSample(stoneMap,reefPos*.55+joint*.041,w);
   vec3 gritColor=rockSample(stoneMap,reefPos*1.89,w);
   float seam=smoothstep(.022,.21,joint.g+.28*(chip.b-.55)+.16*(pore.b-.5));
   float strata=fract(reefPos.y*2.9+reefPos.x*.25+reefPos.z*.37+joint.b*.32+chip.b*.13);
   float notch=smoothstep(.09,.65,strata)*(1.-smoothstep(.65,.98,strata));
   float hollow=smoothstep(.12,.43,chip.r+.31*(rock.g-.12));
   float pits=smoothstep(.06,.35,pore.r);
   vec3 hue=diffuseColor.rgb;
   vec3 base=(rock*.58+crust*.52+gritColor*.13)*(.66+hue*1.29);
   float algae=smoothstep(.48,.78,joint.b+.58*(chip.b-.5)+.82*(crust.g-.17));
   float rose=smoothstep(.686,.883,chip.b+.29*(pore.b-.55)+.17*(crust.r-crust.g));
   vec3 turf=vec3(.084,.094,.033)*(gritColor.g*3.1+rock.g*2.4+.38);
   vec3 coralline=vec3(.278,.119,.115)*(.45+2.3*gritColor.g);
   base=mix(base,turf,.64*algae);
   base=mix(base,coralline,.68*rose);
   float erosion=(.56+.44*seam)*(.52+.48*hollow)*(.59+.41*pits);
   erosion*=clamp(.24+3.7*rock.g+.93*gritColor.g,.31,1.64);
   erosion*=1.-notch*(1.-smoothstep(.14,.87,level))*.4;
   diffuseColor.rgb=base*erosion*(.46+.72*smoothstep(-.18,.87,level));
   diffuseColor.rgb*=ambientContact(reefPos.xz);
   float relief=.018*seam+.006*hollow+.00109*pits+.0021*(pore.b-.5)
       +.006*rock.g+.004*crust.g+.001*gritColor.g+.00044*(pore.a-.5);
  `).replace("#include <normal_fragment_maps>",ai)},$}function Gl(t,U){let e=cU(349),$=U.id==="hole",i=U.id==="anemone",a=U.id==="reef"||i,_=U.id==="kelp",s=$||a,c=(J,U0)=>bt(U,J,U0),o=Al(U,e),n=o.attributes.position,r=dl(s),d=Wd(_?ic:Bl),H=Wd($c),h=Wd(ic),D=new St({vertexColors:!0});D.onBeforeCompile=J=>{Object.assign(J.uniforms,{sand:H,rock:d}),J.vertexShader=`varying vec3 local;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;`),J.uniforms.contactMask={value:r.texture},J.fragmentShader=r.shader+`uniform sampler2D sand,rock; varying vec3 local;
`+J.fragmentShader.replace("#include <color_fragment>",`
   vec2 coord=local.xz+local.y*vec2(.48,.23);
   vec3 peat=texture2D(rock,coord*.42).rgb;
   vec3 beach=texture2D(sand,coord*.28).rgb*vec3(2.4,2.6,2.5);
   float ripples=sin(25.*local.z+sin(3.*local.x+local.z)*1.6+sin(local.x*5.+local.z*4.)*.56);
   float dark=texture2D(rock,coord*.083).g;
   // Scouring interrupts the existing ripples and uncovers darker grains.
   float scour=smoothstep(.0002,.008,-vColor.b);
   float lip=smoothstep(.0001,.004,vColor.b);
   beach*=1.+ripples*.085*(1.-max(scour,lip))-.29*scour+.15*lip;
   diffuseColor.rgb=mix(beach,peat*.78,smoothstep(.22,.95,vColor.r+dark*.32))*vColor.g*(.72+.78*dark);
   diffuseColor.rgb*=ambientContact(local.xz);
   `)};let A=new j0(o,D);A.receiveShadow=!0,t.add(A);let l=["#a07047","#908643","#765e40","#767546","#9d8159","#aa7352","#625952"],T=gB(d,h,r),B=Kl(),b=Array.from({length:9},()=>[]),x=[],O=new Map,K=[];function P(J,U0,N,_0,d0,h0,H0=0){let R=k$(H0),g0=a$(H0),n0={x:J,z:U0,y:N,w:_0,h:d0,d:h0,c:R,s:g0},x0=H0?Dt(_0*R,h0*g0):_0,S0=H0?Dt(h0*R,_0*g0):h0;s&&J*J+U0*U0<441&&K.push(n0);for(let M0=Math.floor(J-x0);M0<=J+x0;M0++)for(let X0=Math.floor(U0-S0);X0<=U0+S0;X0++){let L=M0*1e3+X0;O.has(L)||O.set(L,[]),O.get(L).push(n0)}}function p(J,U0,N){let _0=O.get(Math.floor(J)*1e3+Math.floor(U0));if(_0)for(let d0 of _0){let h0=J-d0.x,H0=U0-d0.z,R=(h0*d0.c-H0*d0.s)/d0.w,g0=(H0*d0.c+h0*d0.s)/d0.d,n0=1-R*R-g0*g0;n0>0&&(N=C$(N,d0.y-d0.h*_c(n0)*Xl(R,g0)))}return N}let I=[["#994051","#ed8b39","#ca5030","#c69834"],["#cf663b","#d49957","#a36e97","#b84835"],["#c6a060","#cf8d53","#c19b77","#929649"],["#977a44","#b69156","#b66548","#bf8c79"]],S=J=>J[Math.floor(e()*J.length)];function G(J,U0,N,_0,d0){for(let h0=0;h0<d0;h0++){let H0=e()*sc,R=e()*.54*_0,g0=Math.floor(e()*4),n0=(.16+.64*e())*C$(_0*1.55,1.24),x0=J+R*k$(H0),S0=N+R*a$(H0),M0=p(x0,S0,c(x0,S0));M0>U0+.62||M0<U0-.42||i&&Je.some(X0=>Dt(X0.x-x0,X0.z-S0)<X0.r+.36*n0)||b[2+g0].push([x0,-M0-.025*n0,S0,n0,n0*(.75+e()*.5),n0,S(I[g0]),H0])}}for(let J=0;J<(s?730:390);J++){let U0=e()*sc,N=2.9+42*e(),_0=N*k$(U0),d0=N*a$(U0);if($&&aa(_0,d0)>3.3||a&&_a(_0,d0)<1.55)continue;let h0=(.31+e()**2*1.75)*(s?1:.68),H0=h0*(1+e()),R=H0*(.62+e()*.49);if(i&&Je.some(n0=>Dt(n0.x-_0,n0.z-d0)<H_(H0,R)+n0.r)||a&&_a(_0,d0)<H0+.62)continue;U.id==="wreck"&&(h0*=.27);let g0=c(_0,d0)+h0*.31;b[N<15?0:1].push([_0,-g0,d0,H0,h0,R,S(l),0]),P(_0,d0,g0,H0,h0,R),s&&N<22&&e()<.78&&G(_0,g0-h0,d0,H0,N<10?5:1)}let m=b[1].length;if($)for(let J=0;J<650;J++){let U0=(e()-.5)*86,N=154-_c(150**2-U0*U0)+.94,_0=13+29*e(),d0=.36+e()*1.32;b[1].push([N,-_0,U0,d0,d0*.88,d0*1.36,S(l),e()])}if(s)for(let J=0;J<6;J++){let U0=J%2?2.34+J*.59:-2.52-J*.45,N=-2.9-J*1.69,_0=c(U0,N);if($&&aa(U0,N)>3.6)continue;let d0=($?2.85:1.24)+e()*.72;if(b[0].push([U0,-_0,N,1.93,d0,1.44,S(l),0]),P(U0,N,_0,1.93,d0,1.44),G(U0,_0-d0,N,1.3,6),J<=3){let h0=U0+Math.sign(-U0)*.75,H0=N+.37;x.push([J,h0,H0])}}if(i)for(let{x:J,z:U0,r:N}of Je){let _0=N*2.32,d0=N*2.08,h0=N*2.08,H0=c(J,U0)+.04;b[0].push([J,-H0,U0,_0,d0,h0,"#987754",0]),P(J,U0,H0,_0,d0,h0);for(let R=0;R<14;R++){let g0=R*2.4,n0=J+.71*_0*k$(g0),x0=U0+.71*h0*a$(g0);G(n0,p(n0,x0,c(n0,x0)),x0,.29,2)}}let C=cU(5763),E=["#716455","#9c7358","#877d49","#737f4b","#b4746a","#71585c"];for(let{x:J,z:U0,w:N,h:_0,d:d0}of K){let h0=Math.min(84,Math.ceil(N*d0*10));for(let H0=0;H0<h0;H0++){let R=C()*sc,g0=.98*_c(C()),n0=J+g0*N*k$(R),x0=U0+g0*d0*a$(R),S0=p(n0,x0,c(n0,x0));if(S0>c(n0,x0)-.08||i&&Je.some(A0=>Dt(A0.x-n0,A0.z-x0)<A0.r))continue;let M0=(.074+C()**2*.34)*C$(1,N),X0=E[Math.floor(C()*E.length)],L=C$(.16,M0*.67),X=(A0,L0)=>p(A0,L0,c(A0,L0)),V=X(n0+L,x0)-X(n0-L,x0),e0=X(n0,x0+L)-X(n0,x0-L),a0=Dt(V,e0),Q=i&&Je.some(A0=>Dt(n0-A0.x,x0-A0.z)<A0.r+.2),o0=Q?.012:C$(.12,.42*M0)*C$(1,a0/L),s0=n0-o0*V/H_(1e-4,a0),r0=x0-o0*e0/H_(1e-4,a0),k0=M0*(.51+C()*.43),c0=C$(-S0,-X(s0,r0))-(Q?.27:.57)*k0-($?.158:.021),B0=c0+k0;if(b[7].push([s0,c0,r0,M0,k0,M0*(.58+C()*.43),X0,R]),H0%5===0){let A0=C()<.4?3:C()<.65?2:4,L0=.21+M0*1.25;b[A0].push([s0,B0-.16*k0,r0,L0,L0*(.68+C()*.63),L0,S(I[A0-2]),R])}else if(C()<.23){let A0=.04+.048*C();b[8].push([s0,B0-.041*k0,r0,A0,A0,A0,"#c3b399",R])}}}let k=cU(44218);for(let{x:J,z:U0,w:N,h:_0,d:d0}of K){if(_0<.54||$)continue;let h0=Math.min(19,Math.ceil(5*N));for(let H0=0;H0<h0;H0++){let R=k()*sc,g0=k$(R),n0=a$(R),x0=.19+.44*k(),S0=_c(1-x0*x0),M0=.097+.188*k(),X0=.049+.104*k(),L=J+g0*S0*N,X=U0+n0*S0*d0,V=p(L,X,c(L,X));if(V>c(L,X)-.06||i&&Je.some(o0=>Dt(L-o0.x,X-o0.z)<o0.r+M0)||p(L+.12*g0,X+.12*n0,c(L,X))<V+.091)continue;let e0=E[Math.floor(k()*E.length)],a0=L-g0*M0*.74,Q=X-n0*M0*.74;b[7].push([a0,-V-X0*.74-.044,Q,M0,X0,M0*(.9+k()*.77),e0,-R])}}if(i)for(let J of b[2]){let[U0,,N,_0]=J;for(let d0 of Je){let h0=Dt(U0-d0.x,N-d0.z),H0=d0.r+.29*_0;h0<H0&&h0>d0.r&&(J[0]=d0.x+(U0-d0.x)*H0/h0,J[2]=d0.z+(N-d0.z)*H0/h0,J[1]=H_(J[1]-.075*_0,-p(J[0],J[2],c(J[0],J[2]))))}}let u=s?rl(i,x,(J,U0)=>-p(J,U0,c(J,U0))):[],g=u.map(({x:J,y:U0,z:N,w:_0,radius:d0})=>({x:J,y:U0-_0*.62,z:N,rad:d0,top:U0+_0}));for(let J of[7,8])b[J]=b[J].filter(([U0,N,_0,d0,h0,H0])=>!u.some(R=>Dt(U0-R.x,_0-R.z)<R.radius+.84*H_(d0,H0)));for(let J of[5,2,4,3]){let U0=[0,0,.209,.16,.274,.58][J];b[J]=b[J].sort((N,_0)=>_0[3]-N[3]).filter(([N,_0,d0,h0,H0])=>{let R=U0*h0,g0=_0+H0*(J===5?.48:.77);if(-p(N,d0,c(N,d0))>=g0-.02)return!1;if(J===5&&H0<.16){for(let[n0,x0]of[[R,0],[-R,0],[0,R],[0,-R]])if(-p(N+n0,d0+x0,c(N+n0,d0+x0))>g0)return!1}if(i&&Je.some(n0=>Dt(N-n0.x,d0-n0.z)<n0.r+R*.76))return!1;for(let n0 of g)if(!(g0<n0.y||n0.top<_0)&&(N-n0.x)**2+(d0-n0.z)**2<(R+n0.rad)**2)return!1;return g.push({x:N,y:_0,z:d0,rad:R,top:g0}),!0})}for(let J=0;J<n.count;J++){let U0=n.getX(J),N=n.getZ(J);p(U0,N,100)<-n.getY(J)+.24&&o.attributes.color.setY(J,.36)}function v(J,U0,N,_0=null){let d0=J===b[7]||J===b[8],h0=new Map,H0=_0?4:9;for(let g0 of J){let n0=Math.floor(g0[0]/H0)*1e3+Math.floor(g0[2]/H0);h0.has(n0)||h0.set(n0,[]),h0.get(n0).push(g0)}let R=new sU;for(let g0 of h0.values()){let n0=new xt(U0,N,g0.length);g0.forEach(([x0,S0,M0,X0,L,X,V,e0],a0)=>{R.position.set(x0,S0,M0),R.scale.set(X0,L,X),R.rotation.y=e0,R.updateMatrix(),n0.setMatrixAt(a0,R.matrix),n0.setColorAt(a0,new C0(V).multiplyScalar(N===T?1.32:1.21))}),n0.receiveShadow=!0,n0.castShadow=!d0,n0.computeBoundingSphere(),$0.push({mesh:n0,near:U0,coarse:_0,limit:d0?9:N===B?19:U.vis*1.68}),t.add(n0)}}let j=ll(),$0=[],t0=wd(13);b[7].length&&v(b[7],wd(4),T),b[8].length&&v(b[8],Sl(),B);for(let J=0;J<6;J++){if(!b[J].length)continue;let U0=J===0?t0:J===1?wd(6):Ed(J-2);v(b[J],U0,J<2?T:B,J<2?null:Ed(J-2,!1)),J>=2&&J!==3&&j.stamp(U0,b[J])}for(let[J,U0,N,_0,d0,h0,,H0]of b[1].slice(m))P(J,N,-U0,_0,d0,h0,H0);let b0=Dl(U,p),W=Pl(b0),z=Hl(t,u,b[0],o,t0,W,r,j),I0=Tl(t,o,D,W);return{disturbBed:W.disturbBed,looseSand:b0,support:(J,U0,N)=>C$(j.depthAt(J,U0),p(J,U0,N-W.elevation(J,U0))),update(J,U0,N,_0){I0(J),z.update(J),B.userData.step(U0,N,J,_0);for(let{mesh:d0,near:h0,coarse:H0,limit:R}of $0){let{center:g0,radius:n0}=d0.boundingSphere,x0=(J.x-g0.x)**2+(J.z-g0.z)**2+(J.depth+g0.y)**2;d0.visible=x0<(R+n0)**2,H0&&(d0.geometry=x0<(d0.geometry===h0?7.6:7.1)**2?h0:H0)}},dispose(){z.dispose();let J=new Set;for(let{mesh:U0,near:N,coarse:_0}of $0)J.add(N),_0&&J.add(_0),t.remove(U0),U0.dispose();for(let U0 of J)U0.dispose();for(let U0 of new Set($0.map(N=>N.mesh.material)))U0.dispose()}}}var{sin:ce,cos:Lt,PI:nc,max:cc,min:na,pow:Vd}=Math,oi=2*nc,dc=(t,U,e)=>new F(t,U,e),ci=(t,U,e)=>dc(Lt(t)*U,e,ce(t)*U);function oc(t,U,e=!1){let $=cU(t),i=cU(t+831),a=[],_=[],s=[],c=[];function o(H,h,D,A=0,l=0,T=-1){return a.push(H.x,H.y,H.z),c.push(h.r,h.g,h.b),_.push(D,A,l,T),c.length/3-1}function n(H,h,D,A,l=4){let T=dc(1,.01,.13);for(let B=0;B<H.length;B++){let b=H[B],x=H[na(B+1,H.length-1)].clone().sub(H[cc(0,B-1)]).normalize(),O=x.clone().cross(T).normalize();T=O.clone().cross(x).normalize();let K=a.length/3;for(let P=0;P<l;P++){let p=oi*P/l,I=Array.isArray(h)?h[B]:h,S=b.clone().addScaledVector(T,Lt(p)*I).addScaledVector(O,ce(p)*I),G=o(S,D,A??(b.y+6)/12),m=K+(P+1)%l;B&&s.push(G-l,m-l,G,G,m-l,m)}}}function r(H,h,D,A,l,T,B,b=!1){let x=$()*oi,O=$()-.5,K=3*($()-.5),P=($()-.5)*1.9,p=ci(h,1,0),I=ci(h+nc/2,1,0),S=(H.y+6)/12,G=U?8:3,m=U?3:2,C=e?.027:.094;function E(u){let g=D*u,v=1-Lt(4.9*u+x)*.18,j=H.clone().addScaledVector(p,C+g*(e?.48:.77)).addScaledVector(I,O*g*v+.031*ce(u*8+x)*u);return j.y+=C*l+g*(l-T*u)+.055*ce(u*6+x)*u,b&&(j.y=na(j.y,5.91-.05*ce(u*4+x))),j}let k=E(0);if(U&&!e){let u=H.clone().lerp(k,.59),g=B.clone().multiplyScalar(1.27);n([H,H.clone().lerp(k,.25),u,k],[.006,.015,.022,.009],g,S,5)}for(let u=0;u<=G;u++){let g=u/G,v=P+K*g+.52*ce(7.5*g+x),j=u===0&&!U?H:E(g),$0=A*(.065+Vd(cc(0,ce(nc*Vd(g,.82))),.72))*(.95+.13*Lt(x+22*g));for(let t0=0;t0<m;t0++){let b0=2*t0/(m-1)-1,W=j.clone().addScaledVector(I,b0*$0*Lt(v));W.y+=b0*$0*ce(v)+$0*(.24*b0*b0*ce(x+25*g)-.12*(1-b0*b0));let z=o(W,B,S,g,b0,x);u&&t0&&s.push(z-m-1,z-m,z,z,z-1,z-m-1)}}}if(e){let H=new C0(t%2?9601071:10699826);for(let h=0;h<11;h++){let D=$()*oi;r(ci(D,.08*$(),-6.04),D,.35+.6*$(),.045+.055*$(),1+$()*.3,.2+$()*.49,H.clone().multiplyScalar(.65+$()*.56))}}else{let H=new C0(9466661);if(U)for(let D=0;D<38;D++){let A=D*2.4,l=.19+i()*.35;n([dc(0,-5.6,0),ci(A,l*.28,-5.79),ci(A+.32,l*.64,-5.86),ci(A,l,-6.18)],[.035,.029,.019,.005],H.clone().multiplyScalar(.29+.34*i()),0)}let h=4+t%3;for(let D=0;D<h;D++){let A=D*2.4+$()*.37,l=.38+1.04*$(),T=$()*oi,B=D===h-1?5+5*$():13+2.5*$(),b=new C0().setHSL(.11+.079*$(),.67+.19*$(),.119+.097*$()),x=[];for(let O=0;O<=B;O+=.265+.165*$()){let K=na(1,O/12),P=l*Vd(K,.84),p=ci(A+.38*ce(O*.7+T),P,-6.05+na(O,11.83));p.x+=.23*ce(O*.89+T)*na(O,1)+.77*cc(0,O-11.58),p.z+=.18*Lt(O*.92+T)*na(O,1)+.47*cc(0,O-11.58),x.push(p)}n(x,U?.013:.019,H,void 0,U?5:3);for(let O=1;O<x.length;O++){let K=x[O],P=K.y>4.89,p=A+1.02*ce(O*.76+T)+O%2*nc+$()*.72,I=.59+$()*.86,S=b.clone().multiplyScalar((.71+$()*.67)*(.61+.045*(K.y+6)));r(K,p,I,.064+$()*.067,P?.15:.25+.78*$(),P?.33:.24+.65*$(),S,P)}}}let d=new eU;return d.setIndex(s),d.setAttribute("position",new R0(a,3)),d.setAttribute("pigment",new R0(c,3)),d.setAttribute("blade",new R0(_,4)),d.computeVertexNormals(),d.computeBoundingSphere(),d.boundingSphere.radius+=1.8,d}function RB(){return new MU({side:dU,uniforms:{clock:{value:0},flow:{value:new K0},foot:{value:dc(0,0,0)},jet:{value:new K0},swell:{value:uU.map(()=>new tU)}},vertexShader:`
      uniform float clock;
      uniform vec2 flow,jet;
      uniform vec3 foot;
      uniform vec4 swell[${uU.length}];
      attribute vec4 blade;
      attribute vec3 pigment;
      varying vec3 albedo;
      varying vec3 detail;
      varying vec3 nrm;
      varying vec3 ray;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        float h=clamp(blade.x,0.,1.);
        float wave=clock*.79+p.x*.28+p.z*.41-h*1.94;
        float drag=h*(1.18-.24*h);
        p.xz+=drag*(flow*4.3+vec2(.62*sin(wave)+.21*sin(1.63*wave+.55),.34*cos(wave*.74)));
        float tip=blade.y*blade.y;
        p.xz+=tip*(flow*.89+vec2(.125*sin(wave*1.48),.10*cos(.89*wave+blade.w)));
        p.y+=tip*.085*sin(2.26*wave+blade.w-3.2*blade.y);
        vec3 offset=p.xyz-foot;
        float wash=max(0.,1.-dot(offset,offset)*.52);
        p.xz+=jet*wash*wash*(.05*h+.16*tip);
        if(p.y>-5.){
          float surface=0.;
          for(int i=0;i<${uU.length};i++){
            vec4 w=swell[i];
            surface+=w.w*sin(dot(w.xy,p.xz)+w.z);
          }
          p.y=min(p.y+surface*smoothstep(-5.,-.23,p.y),surface-.09);
        }
        nrm=normalize(mat3(modelMatrix)*normal);
        ray=cameraPosition-p.xyz;
        albedo=pigment*(.59+.61*h)*(.92+.16*sin(.59*p.z+1.36*p.x+.43*p.y));
        detail=blade.yzw;
        gl_Position=projectionMatrix*viewMatrix*p;
      }
    `,fragmentShader:`
      varying vec3 albedo;
      varying vec3 detail;
      varying vec3 nrm;
      varying vec3 ray;
      void main(){
        vec3 N=normalize(nrm)*(gl_FrontFacing?1.:-1.);
        vec3 L=normalize(vec3(.46,.85,-.31)),V=normalize(ray);
        float sun=dot(N,L);
        float back=pow(max(dot(-V,L),0.),2.);
        vec3 light=vec3(.47,.53,.43)+vec3(1.21,.88,.59)*max(0.,sun);
        light+=vec3(1.33,.87,.32)*max(-sun,0.)*(.68+1.86*back);
        if(detail.z>=0.){
          float u=detail.x, v=detail.y;
          float wrinkle=sin(v*31.+sin(17.*u+detail.z)*2.+sin(29.*u+.5*v));
          float edge=smoothstep(.81,1.,abs(v));
          light*=.86+.13*wrinkle+.29*edge+.12*sin(64.*u+v*6.+detail.z);
          light+=vec3(.27,.23,.11)*exp(-abs(v)*18.);
        }
        gl_FragColor=vec4(albedo*light,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function fl(t,U){let e=cU(98374),$=new SU,i=RB(),a=[325,147,896,477].map(c=>[oc(c,!0),oc(c,!1)]),_=[oc(93,!1,!0),oc(42,!1,!0)],s=[[-2.67,-3.69],[3.47,-4.65],[-3.86,-7.46],[4.5,-8.12],[-.58,-10.15],[1.94,-13.7],[-5.8,-1.5],[5.4,-.99]];for(let c=0;c<670;c++){let o=oi*e(),n=Math.sqrt(e())*45,r=n*Lt(o),d=n*ce(o);n<5||Math.abs(r)<2.9&&d<0&&d>-9||.76*ce(.24*r+.09*d)+Lt(.39*d-.1*r)<-.84&&e()<.87||s.some(([H,h])=>(H-r)**2+(h-d)**2<10.45)||s.push([r,d])}s.push([-2.3,-6.65],[2.82,-8.3]);for(let[c,o]of s){let[n,r]=a[Math.floor(e()*a.length)],d=new z$,H=U(c,o);d.position.set(c,-H*.5,o),d.rotation.y=oi*e(),d.scale.set(1,H/12,1),d.addLevel(new j0(n,i),0),d.addLevel(new j0(r,i),8.6,.09),d.addLevel(new SU,20,.05),$.add(d);for(let h=0;h<3;h++){let D=c+e()*3-1.5,A=o+e()*3-1.5,l=new z$,T=.5+e()*.8;l.position.set(D,-U(D,A)-.02,A),l.rotation.y=oi*e();let B=new j0(_[h%2],i);B.position.y=6,l.scale.setScalar(T),l.addLevel(B,0),l.addLevel(new SU,9.5,.05),$.add(l)}}return t.add($),{update(c,o,n,r,d){let H=i.uniforms;H.clock.value=c;let h=G$(r,0,0,3.5,c);if(H.flow.value.lerp(new K0(h.x,h.z).clampLength(0,.49),1-Math.exp(-d*1.1)),!n)return;let D=ce(n.bodyYaw),A=-Lt(n.bodyYaw),l=1.23*Lt(n.bodyPitch);H.foot.value.set(n.x-D*l,-n.depth-.14-1.23*ce(n.bodyPitch),n.z-A*l);let T=-Math.expm1(-d*5);H.jet.value.x+=(-D*n.kick-H.jet.value.x)*T,H.jet.value.y+=(-A*n.kick-H.jet.value.y)*T,uU.forEach((B,b)=>H.swell.value[b].set(B.kx,B.kz,B.phase-B.omega*c,B.a*e$(r)))},dispose(){t.remove($),i.dispose();for(let c of[...a.flat(),..._])c.dispose()}}}function Ll(t){let U=new SU,e=cU(9401);U.name="Forecastle";let $=new St({side:dU});$.onBeforeCompile=O=>{O.vertexShader=`varying vec3 iron;
`+O.vertexShader.replace("#include <project_vertex>",`
   #ifdef USE_INSTANCING
    iron=(instanceMatrix*vec4(transformed,1.)).xyz;
   #else
    iron=transformed;
   #endif
   #include <project_vertex>`),O.fragmentShader=`
  varying vec3 iron;
  float mottling(vec3 p){
   vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
   vec4 j=dot(i,vec3(1.,37.,153.))+vec4(0.,37.,153.,190.);
   vec4 n=mix(fract(sin(j)*7432.36),fract(sin(j+1.)*7432.36),f.x);
   return mix(mix(n.x,n.y,f.y),mix(n.z,n.w,f.y),f.z);
  }
  `+O.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 p=iron;
   float peel=mottling(p*1.7)*.4+mottling(p*9.)*.23+mottling(p*33.)*.21+mottling(p*144.)*.16;
   float runs=mottling(p*vec3(14.,.57,14.));
   float rust=smoothstep(.45,.64,peel*.78+.22*runs);
   diffuseColor.rgb*=.58+.82*runs;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.44,.125,.038),rust*.78);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.35,.37,.18),smoothstep(.62,.73,peel));
   diffuseColor.rgb*=.44+1.05*mottling(p*97.);
  `)};let i=[],a=[];for(let O=0;O<=240;O++){let K=-O*.2,P=Xt(K),p=-JU(K),I=i.length/3;if(i.push(-P,-32.3,K,-P,p,K,P,p,K,P,-32.3,K),O)for(let S=I;S<I+3;S++)a.push(S-4,S,S+1,S-4,S+1,S-3)}let _=new eU;_.setAttribute("position",new R0(i,3)),_.setIndex(a),_.computeVertexNormals();let s=$.clone();s.color.set("#706255"),s.onBeforeCompile=$.onBeforeCompile,U.add(new j0(_,s));let c=new Map,o=(...O)=>new F(...O),n=o(0,1,0),r=new sU,d=new dt,H=new ei(1,1,1,12),h=new $i(1,.22,6,14),D=new ks,A=6577229,l=9863262,T=4143404;function B(O,K,P,p,I){r.position.set(...K),r.scale.set(...P),I?.isQuaternion?r.quaternion.copy(I):r.rotation.set(...I||[0,0,0]),r.updateMatrix(),c.has(O)||c.set(O,[]),c.get(O).push([r.matrix.clone(),new C0(p).multiplyScalar(.72+e()*.55)])}function b(O,K,P,p=A){let I=o(...K).sub(o(...O)),S=I.length();S<1e-4||B(H,o(...O).lerp(o(...K),.5).toArray(),[P,S,P],p,new Ue().setFromUnitVectors(n,I.normalize()))}function x(O,K,P,p,I=A,S=0){B(h,[O,K,P],[p,p,p],I,[0,S,0])}for(let O of[-1,1]){for(let P=0;P<48;P++){let p=-P,I=p-1,S=O*Xt(p),G=O*Xt(I);b([S,-JU(p),p],[G,-JU(I),I],.11,l);for(let m=1;m<=5;m++)b([S,-19.6-m*2,p],[G,-19.6-m*2,I],.032);if(P%4===1&&b([S,-JU(p),p],[S,-31,p],.027),P<10||P>12&&P<30&&P%7!==0){b([S,-JU(p),p],[S,-JU(p)+.78,p],.034);for(let m of[.39,.78])b([S,-JU(p)+m,p],[G,-JU(I)+m,I],.031,l)}for(let m=0;m<28;m++){let C=p-e(),E=O*Xt(C),k=-JU(C)-(m<12?e()*.2:e()**2*9),u=.035+e()**3*.15;if(B(D,[E,k,C],[u,u*.73,u*1.5],[9865577,11295797,9797960,9594713][m%4]),m<7){let g=u*.29;B(H,[E,k+u*.64,C],[g,g*1.4,g],14865073),B(H,[E,k+u*.64+g*.71,C],[g*.6,.003,g*.6],T)}}}let K=O*Xt(-3.8);x(K,-19.24,-3.8,.5,T,O*1.12),b([K,-19.24,-3.8],[K+O*.54,-22.6,-3.5],.122);for(let P of[-1,1])b([K+O*.54,-22.6,-3.5],[K+O*.75,-22.1,-3.5+P*.9],.15),B(d,[K+O*.75,-21.97,-3.5+P*.93],[.31,.76,.49],T,[P*.42,0,0]);for(let P=0;P<42;P++){let p=-2.05-P*.122,I=O*(.92+.16*Math.sin(P*.073));B(h,[I,-JU(p)+.12+Math.pow(P/41,6)*.83,p],[.066,.108,.076],T,[Math.PI/2,P%2*Math.PI/2,0])}for(let P of[5.4,9.3,14.4,22,32]){let p=O*(Xt(-P)-.87),I=-JU(-P);B(d,[p,I,-P],[.81,.27,1.64],A);for(let S of[-P-.38,-P+.38])b([p,I,S],[p,I+.75,S],.236,T),b([p,I+.68,S],[p,I+.82,S],.305,l)}for(let P of[-7.1,-24.4]){let p=-JU(P);B(d,[O*1.23,p+.37,P],[.32,.82,1.39],T),b([O*.08,p+.92,P],[O*2.02,p+.92,P],.34);for(let I of[.4,.85,1.41,1.83])b([O*I,p+.92,P],[O*(I+.09),p+.92,P],.52,l)}for(let P of[-13,-31])b([0,-12,-23],[O*6.4,-JU(P),P],.026)}for(let O of[-16,-31,-43]){let K=-JU(O);B(d,[0,K+.02,O],[6.2,.09,6.4],1776403);for(let P of[-1,1])B(d,[P*3.18,K+.17,O],[.18,.58,6.8],A),B(d,[0,K+.17,O+P*3.3],[6.46,.58,.18],l);for(let P=-2;P<=2;P++)b([-3.15,K+.23,O+1.18*P],[3.15,K+.23,O+1.18*P],.084)}b([0,-20.5,-23],[0,-11.8,-23],.37),b([-3.7,-12.8,-23],[3.7,-12.8,-23],.115);for(let O=0;O<17;O++)b([-.33,-19.8+O*.42,-22.62],[.33,-19.8+O*.42,-22.62],.046);B(d,[0,-26.1,-48],[17.7,11.5,.07],A);for(let[O,K]of c){let P=new xt(O,$,K.length);K.forEach(([p,I],S)=>{P.setMatrixAt(S,p),P.setColorAt(S,I)}),U.add(P)}return t.add(U),{dispose(){t.remove(U),_.dispose(),s.dispose(),$.dispose();for(let O of c.keys())O.dispose();for(let O of U.children)O.isInstancedMesh&&O.dispose()}}}var qd=[[0,.8,.45,-1.04,-.04,.73],[.2,-.63,.19,-1.04,.16,.22],[.39,-.4,-.27,0,-.44,0],[.58,0,.16,.47,-.68,.05],[.86,.72,.42,.47,-.24,0],[1,.8,.45,-1.04,-.04,0]],ml=Math.PI*2;function rc(t,U){let e=(t/ml+.6)%1,$=0;for(;qd[$+1][0]<=e;)$++;let i=qd[$],a=qd[$+1],_=a[0]-i[0],s=Math.PI*(e-i[0])/_;if(U){let c=.5-.5*Math.cos(s);for(let o=0;o<4;o++)U[o]=i[o+1]+c*(a[o+1]-i[o+1])}return 2*i[5]*Math.sin(s)**2/_}function Cl(t,U,e){let $=t([[.079,.233,.152,.011,.022],[.157,.269,.115,.009,.036],[.223,.287,.105,.012,.032],[.265,.296,.098,.013,.024],[.341,.278,.112,.009,.019],[.415,.252,.104,-.008,.016],[.489,.202,.076,-.026,.013],[.55,.142,.049,-.049,.011],[.588,.089,.038,-.069,.007],[.601,.054,.054,-.073,0]]),i=16;for(let a of[-1,1]){let _;for(let[s,c,o,n,r]of $){let d;for(let H=0;H<i;H++){let h=ml*H/i,D=Math.cos(h),A=r*(Math.sin(h)*(.92+.39*D)+.22*(1-D*D)),l=U(.5*(c+o+(c-o)*D),n+A,a*s,2,Math.sin(h));H===0&&(d=l)}if(_!==void 0)for(let H=0;H<i;H++){let h=(H+1)%i,D=_+H,A=_+h,l=d+H,T=d+h;a>0?e.push(D,A,l,A,T,l):e.push(D,l,A,A,l,T)}_=d}}}var kl=`
  if(part>1.5 && part<2.5){
    float side=sign(position.z);
    float span=abs(position.z);
    float base=smoothstep(.105,.212,span);
    float elbow=smoothstep(.206,.321,span);
    float muscle=min(1.11,flex)*(1.-.18*side*rudder);
    float lift=base*(paddle.x*muscle+.135*side*rudder);
    float sweep=base*(paddle.y*muscle-.14*side*rudder);
    float pitch=paddle.z*elbow*muscle;
    float bend=paddle.w*elbow*muscle;
    // Turn the paddle around its own centreline, followed by elbow flexion,
    // then shoulder sweep and elevation. Rotate the normals in the same order.
    float axis=.204-.15*smoothstep(.30,.60,span);
    mat2 twist=mat2(cos(pitch),sin(pitch),-sin(pitch),cos(pitch));
    posed.xy=twist*(posed.xy-vec2(axis,0.))+vec2(axis,0.);
    objectNormal.xy=twist*objectNormal.xy;
    mat2 fold=mat2(cos(bend),-side*sin(bend),side*sin(bend),cos(bend));
    posed.yz=fold*(posed.yz-vec2(.01,.264*side))+vec2(.01,.264*side);
    objectNormal.yz=fold*objectNormal.yz;
    mat2 reach=mat2(cos(sweep),-side*sin(sweep),side*sin(sweep),cos(sweep));
    mat2 roll=mat2(cos(lift),-side*sin(lift),side*sin(lift),cos(lift));
    vec3 joint=vec3(.20,.008,.14*side);
    posed-=joint;
    posed.xz=reach*posed.xz;
    posed.yz=roll*posed.yz;
    posed+=joint;
    objectNormal.xz=reach*objectNormal.xz;
    objectNormal.yz=roll*objectNormal.yz;
  }
`;var Qe={leopard:{length:1.85,speed:1.85*.47,frequency:.9,turn:.78},wrasse:{length:.227,speed:.311,frequency:1.79,turn:2.94},rockfish:{length:.392,speed:.243,frequency:1.42,turn:1.93},turtle:{length:1.045,speed:.29,frequency:.32,turn:.92},shark:{length:2.35,speed:2.35*.36,frequency:.526,headFrequency:.619,turn:.65},batfish:{length:.56,speed:.245,frequency:1.13,turn:1.61},angel:{length:.385,speed:.23,frequency:1.28,turn:1.76},grunt:{length:.316,speed:.34,frequency:1.52,turn:2.74},fusilier:{length:.194,speed:.436,frequency:1.94,turn:2.83},clown:{length:.098,speed:.139,frequency:3.6,turn:6.8},anthias:{length:.064,speed:.156,frequency:3.1,turn:5.6},hind:{length:.348,speed:.182,frequency:1.36,turn:2.6}},Hc=2*Math.PI;function Fl(t,U,e,$){let i=U===Qe.turtle,a=U===Qe.shark,_=a||U===Qe.leopard,s=_&&t.length?U.speed*t.length/U.length:U.speed,c=i?.29:U===Qe.shark?.614:U===Qe.leopard?.79:Math.min(3.3,1.9*U.frequency),o=i&&e===0?0:Math.max(.28,Math.pow(e,a?.26:.66)),n=o===0?0:Math.min(i?1.11:1.48,e/o),r=(i?.19:_?.206:.12)/t.rate,d=a?.21*Math.max(-1,Math.min(1,(t.angular||0)/U.turn)):0,H=1/Math.sqrt(1-d*d);a&&(t.headStroke??(t.headStroke=t.stroke));let h=Math.ceil($*120),D=$/h,A=-Math.expm1(-D/r),l=0;for(let T=0;T<h;T++){t.cadence+=(o-t.cadence)*A,t.flex+=(n-t.flex)*A;let B=Hc*t.rate*t.cadence*D,b=d?B*H*(1-d*Math.cos(t.stroke+.5*B)):B;a&&(t.headStroke=(t.headStroke+B*U.headFrequency/U.frequency)%Hc);let x=t.stroke+.5*b,O=b/(D*Hc*U.frequency)*t.flex,P=(i?rc(x):2*Math.cos(x)**2)*O*O,p=t.speed/s,I=p*(.17+.83*p),S=c*s*(P-I)*D;l+=(t.speed+.5*S)*D,t.speed+=S,t.stroke=(t.stroke+b)%Hc}return l}var{sin:_$,cos:mt,atan2:uB,hypot:jd,PI:gl}=Math,JB=(t,U,e)=>Math.max(U,Math.min(e,t)),QB={shark:[0,0,1],leopard:[0,0,.88],turtle:[1,4,.83],fusilier:[.5,2,1.14],grunt:[5,11,.68],angel:[1,4,.84],rockfish:[7,16,.62],wrasse:[1,3,1.07],batfish:[4,12,.64],hind:[3,10,.45],anthias:[5,11,.64]};function Rl(t,U){let e=cU(3683+U*89461),$=t.dir>0?gl:0;return{x:t.x,z:t.z,heading:$,velocity:0,leg:0,hold:0,cruise:0,rnd:e,first:!0}}function ul(t,U,e){let $=t.route;if(t.kind==="clown")return;let[i,a,_]=QB[t.kind],s=Qe[t.kind],c=$.rnd;if($.leg<=0){if($.hold>0){$.hold=Math.max(0,$.hold-U),$.velocity*=Math.exp(-3*U);return}let r=t.radius*(.45+.67*c()),d=-1/0,H=$.heading;for(let h=0;h<10;h++){let D=$.heading+($.first?.16*(c()-.5):2*gl*h/10+.25*(c()-.5)),A=$.x+r*mt(D),l=$.z+r*_$(D),T=jd(A-t.x,l-t.z)/t.radius,B=e(A,l),b=e(.5*($.x+A),.5*($.z+l)),x=Math.max(0,t.depth+.39*s.length-Math.min(B,b)),O=.61*mt(D-$.heading)-.81*T-4*Math.max(0,T-1)-Math.min(3.2,.73*x)+c()*.94;O>d&&(d=O,H=D)}$.first=!1,$.leg=r,$.bearing=H,$.cruise=s.speed*_*(.87+.26*c()),$.wait=i+(a-i)*c()}let o=$.bearing-$.heading,n=.69*s.turn*U;$.heading+=JB(uB(_$(o),mt(o)),-n,n),$.velocity+=($.cruise-$.velocity)*-Math.expm1(-1.6*U),$.x+=$.velocity*U*mt($.heading),$.z+=$.velocity*U*_$($.heading),$.leg-=$.velocity*U,$.leg<=0&&($.hold=$.wait)}var EB={wrasse:[3,8,1.39,1.1],anthias:[1.4,6,1.72,.63],fusilier:[4,10,1.29,.78],rockfish:[8,18,.94,1.87],angel:[6,13,1.49,13],turtle:[17,29,1.8,22]};function Zd(t,U,e){if(U<t.shut)return;let $=t.school.kind;t.open=U,t.shut=U+($==="turtle"?.45:$==="angel"?.29:.22),e.bites++}function Jl(t,U){if(!(U<t.shut))return 0;let e=(U-t.open)/(t.shut-t.open),$=e<.33?e/.33:(1-e)/.67;return $*$*(3-2*$)}function MB(t,U,e){let $=1.32,i;for(let a of U){if(a.alarm>.09||a.servicedUntil>e||a.speed>.24)continue;let _=a.x-t.x,s=a.z-t.z;if(_*mt(t.heading)+s*_$(t.heading)<0)continue;let c=jd(_,a.y-t.y,s);c<$&&($=c,i=a)}return i}function Ql(t,U,e,$,i){let a=t.school,_=EB[a.kind];if(!_)return;let s=a.kind==="turtle",c=s||a.kind==="angel",[o,n,r,d]=_,H=a.route.rnd,h=t.alarm>.12||s&&U>=t.nextBreath-5||t.food?.client?.alarm>.09;if(!t.food&&U>=t.nextFeed&&!h){let A=t.heading+(H()-.5)*1.92,l=r*(.65+.45*H())*t.length,T=t.x+l*mt(A),B=t.z+l*_$(A),b=c?-e(T,B)+.23*t.length:Math.max(-e(T,B)+.34,t.y+(.27+H()*.72)*t.length);t.food={x:T,y:b,z:B,until:U+d*(.73+.47*H()),bottom:c};let x=a.kind==="wrasse"&&H()<.21&&MB(t,i,U);if(x){let O=(t.z-x.z)*mt(x.heading)-(t.x-x.x)*_$(x.heading);t.food.client=x,t.food.side=O<0?-1:1,t.food.until=U+3.7,x.servicedUntil=U+15}else c?$.browses++:$.darts++}let D=t.food;if(D?.client){let A=D.client,l=.128*A.length*D.side;D.x=A.x-l*_$(A.heading),D.z=A.z+l*mt(A.heading),D.y=A.y}D&&(h||U>=D.until)&&(t.food=null,t.nextFeed=U+o+n*H())}function El(t,U,e){let $=t.food;if(!$||$.tasted||t.alarm>.12)return;let i=.48*t.length,a=i*mt(t.pitch);jd($.x-t.x-a*mt(t.heading),$.y-t.y-i*_$(t.pitch),$.z-t.z-a*_$(t.heading))>t.length*($.bottom?.33:.29)||($.tasted=!0,$.until=Math.min($.until,U+($.bottom?.92:.17)),Zd(t,U,e),$.client&&e.cleaning++)}function Ml(t,U,e,$){let i=H=>t.map(h=>h[H]),a=Math.max(...i(0)),_=Math.min(...i(0)),s=Math.max(...i(1)),c=Math.min(...i(1)),o=Math.min(...i(2)),n=Math.max(...i(2)),r=$?22:14,d=$?7:4;for(let H of[-1,1]){let h=t[0],D=t.at(-1);for(let A=0;A<=d;A++){let l=A/d;for(let T=0;T<=r;T++){let B=T/r,b=Math.sin(Math.PI*B),x=($?.59+.41*b**.62:.77+.23*b**.77)*(T%2?.988:1),O=a+(D[0]-a)*B*(1-l)-l*(a-_)*x+.012*l*B,K=$?B:.18+.82*B,P=(1-l)*(h[1]+(D[1]-h[1])*B)+l*(s+(c-s)*K)+.004*b*Math.sin(l*3.1),p=(o-.011)*(1-l)+l*(o+(n-o)*x)+.018*Math.sin(l*3.14)*b,I=U(O,P,p*H,2,Math.max(l**8,(2*B-1)**12));if(!T||!A)continue;let S=I-r-2,G=I-r-1;H>0?e.push(S,I-1,G,G,I-1,I):e.push(S,G,I-1,G,I,I-1)}}}}var WB={clown:[48,73],grunt:[60,97],hind:[87,135],angel:[32,45],batfish:[98,141],wrasse:[39,62],rockfish:[67,95],fusilier:[63,93],anthias:[44,64]};function Wl(t){let U=t==="batfish"||t==="angel",[e,$]=WB[t];return`
  float pores=noise1d(p.xy*vec2(281.,353.)+p.z*86.);
  if(id<.5){
    float yy=p.y*${U?".53":"1."};
    float width=${t==="wrasse"||t==="fusilier"?".097":".157"};
    float edge=length(vec2((p.x-.40)*.93,yy*.77))-.178;
    float cheek=smoothstep(.104,.213,p.x);
    float cover=smoothstep(-.012,.029,edge);
    float lobe=smoothstep(-width,-.041,yy)*(1.-smoothstep(.068,width,yy));
    c*=1.+lobe*cheek*(.205*exp(-18900.*(edge+.008)*(edge+.008))
        -.65*exp(-126000.*edge*edge)-.108*exp(-48000.*(edge+.041)*(edge+.041)));
    float lat=p.y-.038+.232*(p.x-.091)*(p.x-.091);
    float fine=noise1d(p.xy*57.+variation);
    float skin=noise1d(p.xy*vec2(12.,18.)+p.z*6.+variation*77.);
    vec2 st=vec2(p.x+.027*p.z,p.y-.031*cos(p.x*5.9)+p.y*max(0.,.17-p.x)*.26);
    st+=.0021*vec2(fine,skin)+.0013*sin(st.yx*39.+variation);
    st*=vec2(${e}.,${$}.);
    float fade=(1.-smoothstep(.31,1.5,length(fwidth(st))))*cover;
    st.x+=mod(floor(st.y),2.)*.5;
    vec2 cell=fract(st)-.5;
    float seed=hash22(floor(st)+variation+step(0.,p.z)*31.);
    float tile=fract(cell.x+.49+.794*cell.y*cell.y+.039*seed);
    float rim=smoothstep(.7,.93,tile)*(1.-smoothstep(.93,.997,tile));
    float flash=pow(max(0.,.5+.5*sin(8.9*normalize(vViewPosition).x+seed*7.+2.*fine)),7.);
    c*=.697+.34*skin+.17*fine+.084*pores;
    c*=1.+fade*(.122*(seed-.5)+.134*rim-.17*smoothstep(.903,1.,tile)+.19*flash*rim);
    ${t==="angel"?`
      float edgeGold=smoothstep(.756,.94,tile)*(1.-smoothstep(.956,1.,tile))*(1.-smoothstep(.23,.51,abs(cell.y)));
      c=mix(c,vec3(.89,.463,.064),cover*(fade*edgeGold*(.09+.96*seed)+.024*(1.-fade)));
    `:""}
    c*=1.-.29*exp(-101000.*lat*lat)*cover*(.4+pores);
    float cheekGrain=.003*(skin-.5);
    float nostril=length(vec2(p.x-.443,yy-.023+cheekGrain));
    c*=1.-.79*(1.-smoothstep(.001,.005,nostril));
    float hinge=${t==="grunt"?"-.021-.15*(.5-p.x)":t==="hind"?".009-.464*(.5-p.x)":t==="rockfish"?".008+.395*(p.x-.50)":t==="angel"||t==="batfish"?"-.003+.27*(p.x-.49)":"-.011+.038*(.483-p.x)"};
    float lip=p.y-hinge+cheekGrain;
    float snout=smoothstep(${["hind","rockfish"].includes(t)?".35,.392":".422,.471"},p.x);
    float gape=.0014+snout*(.00065+.012*jawOpen);
    c*=1.+snout*(.26*exp(-83000.*(lip-.006)*(lip-.006))-.91*exp(-lip*lip/(gape*gape)));
    c*=1.+cheek*(.24*pores-.134);
    c*=1.-.31*exp(-520.*(p.x-.164)*(p.x-.164)-580.*(p.y+.019)*(p.y+.019));
  }else if(id<2.5||id>5.5){
    // Finer, irregular branching rays break up the distal membrane.
    vec2 ray=(id>1.5?vec2(.24-p.x,p.y-.057*abs(p.z)):p.x<-.298?vec2(-.24-p.x,p.y):vec2(p.x,abs(p.y)));
    float a=atan(ray.y,ray.x)*(id>1.5 ? 12.6 : p.x<-.29 ? 8.6 : 11.8)+.41*noise1d(p.xy*11.);
    float fade=1.-smoothstep(.16,1.,fwidth(a));
    float bone=1.-smoothstep(.015,.127,abs(fract(a)-.5));
    float fork=1.-smoothstep(.01,.153,abs(fract(a*2.)-.5));
    c*=.631+.171*edgeMask+.31*pores+.185*noise1d(p.xy*32.+variation);
    c*=1.+fade*(.42*bone+.21*fork-.125*cos(6.28*a));
    // A hint of the shaded flank seen through the pectoral membrane.
    if(id>1.5&&id<2.5)c*=.62+.27*smoothstep(.098,.177,abs(p.z))+.12*pores;
    c+=vec3(.055,.081,.072)*smoothstep(.017,.193,length(ray))*(1.-bone*fade);
  }`}var{sin:wl,cos:wB,abs:da,PI:VB,exp:qB}=Math,Ee=(t,U,e)=>{let $=Math.max(0,Math.min(1,(e-t)/(U-t)));return $*$*(3-2*$)},Se=(t,U)=>qB(-(t*t)/(U*U)),jB=[[.5,-.002,-.002,0],[.497,.005,-.007,.015],[.487,.013,-.014,.031],[.467,.021,-.018,.046],[.437,.029,-.024,.055],[.414,.035,-.035,.06],[.391,.04,-.042,.062],[.35,.05,-.05,.065],[.314,.055,-.056,.068],[.269,.062,-.064,.073],[.205,.067,-.07,.074],[.129,.068,-.068,.071],[.042,.063,-.06,.063],[-.045,.051,-.046,.051],[-.129,.037,-.032,.035],[-.204,.026,-.019,.022],[-.244,.022,-.014,.018],[-.277,.023,-.013,.017],[-.316,.045,.004,.011],[-.363,.082,.052,.006],[-.409,.112,.112,0]],ZB=[[.5,-.004,-.004,0],[.496,.003,-.01,.025],[.481,.011,-.015,.044],[.458,.02,-.018,.052],[.431,.027,-.022,.057],[.403,.033,-.029,.059],[.35,.041,-.037,.06],[.265,.049,-.048,.061],[.138,.056,-.055,.061],[.015,.05,-.043,.052],[-.085,.039,-.03,.037],[-.16,.031,-.022,.027],[-.239,.023,-.014,.017],[-.276,.024,-.011,.015],[-.329,.037,.014,.01],[-.393,.062,.042,.005],[-.459,.08,.08,0]];function Vl(t,U,e){for(let $=0;$<t.length-1;$++){let n=function(r,d,H,h){if(r===d||d===H)return 0;let D=(d[h]-r[h])/(d[0]-r[0]),A=(H[h]-d[h])/(H[0]-d[0]);return D*A>0?c*2*D*A/(D+A):0},i=t[$-1]||t[$],a=t[$],_=t[$+1],s=t[$+2]||_,c=_[0]-a[0],o=Math.max(3,Math.ceil(da(c)/U(_[0])));for(let r=0;r<o;r++){let d=r/o,H=1-d;e(...a.map((h,D)=>D===0?h+d*c:h*H*H*(1+2*d)+_[D]*d*d*(3-2*d)+H*H*d*n(i,a,_,D)-d*d*H*n(a,_,s,D)))}}e(...t.at(-1))}function ql(t){let U=t==="leopard",e=[],$=[],i=[],a=[];function _(l,T=!1){let B;return b=>{let x=$.length;for(let O=0;O<l;O++){let K=O*2*VB/l,[P,p,I,S,G=0]=b(wB(K),wl(K));if(e.push(P,p,I),$.push(S),i.push(G),B!==void 0){let m=(O+1)%l,C=B+O,E=B+m,k=x+O,u=x+m;T?a.push(C,k,E,k,u,E):a.push(C,E,k,k,E,u)}}B=x}}let s=_(64),c=U?.431:.419,o=U?.0558:.058,n=U?.009:-.002,r=U?.0064:.0076;Vl(U?ZB:jB,l=>l>.24?.0018:.011,(l,T,B,b)=>{s((x,O)=>{let K=Ee(.322,.438,l),P=.5*(T+B+(T-B)*O),p=b*x;if(O<0&&K>0){P-=K*.004*x*x*-O;let I=(l-.431+23*p*p)/Math.sqrt(1+2116*p*p);P-=.0054*Se(l-.393,.019)*Se(-O-.66,.23)+.0023*Se(l-.405,.024)*Se(-O-.89,.31);let S=Ee(.11,.42,-O)*Ee(.384,.402,l);P+=S*(.0012*Se(I,.0049)-67e-5*Se(I+.006,.005))}if(l>.37){let I=Math.hypot((l-c)*.91,(P-n)*1.16),S=Se(I-.0088,.0036);p+=x*((.0014+.0016*Ee(n-.002,n+.004,P))*S-.0016*Se(I,.007)+.0013*Se(l-c,.017)*Se(P-n-.011,.006)),p+=x*(.0018*Se(l-.407,.018)*Se(P+.013,.012))}else if(l>.224){let I=(P+.007)*(U?49:40),S=(l-(U?.294:.306))*(U?78:72)+.228*I+.32*I*I+.008*wl(139*l),G=S-Math.round(S),m=1-Ee(.58,1,da(I)+.056*Math.max(0,-S));da(S)<2.5&&(p+=x*m*(62e-5*Se(G-.16,.17)-54e-5*Se(G,.1)))}if(!U){let I=Ee(-.175,-.095,l)*(1-Ee(-.047,.031,l));P+=.0036*I*Ee(.964,1,O)}return[l,P,p,0]})});function d(l,T=!1){for(let B of T?[-1,1]:[1]){let b=_(18,T?B<0:l[0][0]<l[1][0]);Vl(l,()=>.009,(x,O,K,P,p=0)=>{b((I,S)=>{let G=.5*(O+K+I*(O-K)),m=P*S*(.93+.49*I),C=P*(1-I*I)*.24;return T?[G,p+m+C+.4*I*P,B*x,2,S]:[G,x,m,1,-I]})})}}U?(d([[.037,.188,-.051,.016],[.056,.155,-.043,.012],[.078,.121,-.008,.009],[.113,.072,.009,.006],[.134,.039,.007,.003],[.138,.014,.014,0]]),d([[.012,-.104,-.248,.013],[.03,-.125,-.242,.01],[.051,-.147,-.216,.007],[.077,-.177,-.21,.004],[.089,-.205,-.205,0]]),d([[-.01,-.163,-.249,.009],[-.026,-.18,-.225,.006],[-.049,-.222,-.222,0]]),d([[.029,.294,.088,.015,-.024],[.057,.272,.082,.012,-.027],[.096,.249,.105,.01,-.038],[.148,.202,.115,.007,-.05],[.181,.158,.1,.004,-.061],[.197,.112,.112,0,-.068]],!0),d([[-.054,-.367,-.367,0],[-.036,-.326,-.363,.003],[-.009,-.286,-.344,.008],[.013,-.26,-.36,.013],[.034,-.295,-.401,.01],[.058,-.354,-.455,.006],[.064,-.374,-.447,.006],[.07,-.395,-.478,.004],[.087,-.46,-.496,.002],[.089,-.5,-.5,0]])):(d([[.044,.187,-.013,.017],[.061,.17,-.018,.016],[.073,.147,.008,.013],[.098,.127,.024,.01],[.131,.099,.029,.006],[.152,.067,.029,.003],[.159,.036,.036,0]]),d([[.017,-.112,-.212,.011],[.028,-.124,-.214,.008],[.045,-.148,-.189,.005],[.062,-.171,-.189,.002],[.064,-.19,-.19,0]]),d([[-.01,-.136,-.228,.01],[-.022,-.155,-.224,.007],[-.036,-.17,-.201,.004],[-.053,-.207,-.207,0]]),d([[.034,.332,.153,.019,-.022],[.065,.308,.145,.016,-.033],[.088,.285,.167,.012,-.04],[.121,.257,.169,.01,-.052],[.158,.225,.149,.008,-.063],[.193,.18,.116,.005,-.077],[.215,.143,.093,.003,-.09],[.234,.091,.079,.001,-.105],[.235,.08,.08,0,-.106]],!0),d([[-.106,-.413,-.413,0],[-.098,-.378,-.404,.0026],[-.076,-.34,-.38,.005],[-.039,-.308,-.352,.007],[-.008,-.268,-.342,.012],[.02,-.25,-.358,.016],[.051,-.296,-.386,.011],[.083,-.333,-.414,.008],[.102,-.359,-.44,.006],[.11,-.37,-.436,.005],[.116,-.38,-.458,.004],[.14,-.434,-.49,.0024],[.157,-.5,-.5,0]])),d([[.012,-.008,-.124,.01,-.031],[.035,-.024,-.115,.008,-.039],[.052,-.044,-.114,.005,-.045],[.068,-.076,-.104,.003,-.055],[.072,-.098,-.098,0,-.057]],!0);for(let l of[-1,1]){let T=_(26,l===1);for(let[B,b]of[[0,.4],[.6,.31],[.81,.21],[1,0],[1.18,-.53]])T((x,O)=>{let K=B*r*x,P=B*r*O;return[c+K,n+P,l*(o+r*b-K*.254-P*.148),3+B*.8]})}let H=new eU;H.setAttribute("position",new R0(e,3)),H.setAttribute("part",new R0($,1)),H.setAttribute("rim",new R0(i,1)),H.setIndex(a),H.computeVertexNormals();let h=H.getAttribute("normal"),D=new F,A=new F;for(let l=0;l<$.length;l++){let T=e[l*3],B=e[l*3+1],b=e[l*3+2],x=0;$[l]===2&&T>.05?(x=.9*(1-Ee(.057,.099,da(b))),A.set(.05,B/.066,b/.071)):T<-.236&&($[l]===0||$[l]===1)&&(x=Ee(.236,.284,-T)*(1-Ee(.31,.374,-T))*(1-Ee(.01,.045,da(B-.011)))*Ee(.001,.006,da(b)),A.set(-.122,.17*(B-.011)/.02,Math.sign(b))),x>0&&(D.fromBufferAttribute(h,l).lerp(A.normalize(),x).normalize(),h.setXYZ(l,D.x,D.y,D.z))}return H}function Nd(t){let U=t==="leopard";return`
    float side=abs(p.z);
    float seed=variation*41.+step(0.,p.z)*11.;
    vec2 hide=vec2(p.x+.19*p.z,p.y-.54*side);
    vec2 grain=hide*vec2(394.,740.);
    float detail=1.-smoothstep(.21,1.82,length(fwidth(grain)));
    float tooth=mix(.5,noise1d(grain),detail);
    float cloud=noise1d(hide*vec2(16.,35.)+variation*19.);
    float mottling=noise1d(hide*vec2(77.,115.)+variation*32.);
    float flank=1.-smoothstep(.19,.294,-p.x);
    float waist=smoothstep(-.33,.176,p.x)*(1.-smoothstep(.28,.475,p.x));
    float pale=p.y+.017*waist+.009+.005*sin(p.x*14.+variation)+.003*(mottling-.5)+.003*(cloud-.5);
    pale-=.008*smoothstep(.265,.385,p.x)*(1.-smoothstep(.424,.476,p.x));
    float blend=smoothstep(-.013,.019,pale);
    vec3 back=${U?"vec3(.313,.279,.216)":"mix(vec3(.12,.143,.154),vec3(.175,.151,.122),variation)"};
    vec3 c=mix(vec3(.91,.884,.818),back,.46*blend+.54*smoothstep(-.035,.056,pale));
    // A narrow dusky mask at eye height merges into the dark upper jaw.
    float mask=abs(p.y+.002+.004*sin(23.*p.x));
    c=mix(c,back*.8,.6*(1.-smoothstep(.003,.017,mask))*smoothstep(.287,.422,p.x));
    c*=1.-.19*smoothstep(.029,.079,p.y);
    if(id>.5){
      float darkEdge=smoothstep(.28,1.,edgeMask);
      if(id<1.5){
        float lower=smoothstep(.00,.075,-p.y);
        c=back*(1.-.13*darkEdge-.36*lower);
        c*=1.-.26*smoothstep(.082,.157,p.y);
        c+=.019*exp(-1450.*(p.y-.103)*(p.y-.103))*(1.-darkEdge);
      }else{
        vec3 wing=mix(back,vec3(.62,.6,.535),.59*(1.-smoothstep(-.58,.22,edgeMask)));
        wing*=1.-.36*smoothstep(.119,.223,side)-.132*darkEdge;
        float rootBlend=p.x<0.? .93:.32+.68*smoothstep(.048,.098,side);
        c=mix(c,wing,rootBlend);
      }
    }
    // Carry the same dusky tone through the peduncle into the upper lobe.
    float joint=smoothstep(.19,.282,-p.x)*(1.-smoothstep(.319,.377,-p.x));
    c=mix(c,back*(.97+.42*(1.-smoothstep(-.024,.014,p.y))),joint);
    ${U?`
      // Bronze saddles wrap the dorsum. Smaller pale-centred ovals lie
      // below them, with independent offsets and sizes on the two flanks.
      vec2 uv=p.xy+vec2(.009*(cloud-.5)+.003*(mottling-.5),.004*sin(p.x*68.)+.005*(mottling-.5));
      float u=uv.x*10.72+.15*sin(11.*uv.x)+.29;
      float cut=.13*sin(7.3*u)+.08*(cloud-.5);
      float arch=length(vec2((fract(u)-.49)*(2.55+cut),max(0.,.98+cut-smoothstep(-.006,.049,uv.y+.008*sin(u*2.)))));
      float spot=arch;
      for(int row=0;row<2;row++){
        float v=uv.x*(14.+8.*float(row))+.37*seed;
        float n=hash22(vec2(floor(v),seed+float(row)));
        vec2 shape=vec2(fract(v)-.37-.249*n,(uv.y+.019*float(row)-.02*(n-.52))*12.);
        shape.y+=.31*shape.x*(n-.43);
        float d=length(shape)/(.109+.127*n);
        spot=min(spot,d+1.-smoothstep(.003,.015,side));
      }
      if(id>.5){
        float border=smoothstep(.055,.092,abs(p.y)+.47*side);
        float blotch=noise1d(vec2(u*1.84,(p.y+side)*16.)+variation)+.11*mottling;
        spot=mix(spot,.37+.84*blotch,border);
      }
      float pattern=(1.-smoothstep(.72,.92,spot))*(1.-smoothstep(.22,.327,p.x));
      c*=1.-pattern*(.78-.23*(1.-smoothstep(.08,.68,spot)));
    `:`
      // Low-contrast healed abrasions. No identical stripe on opposite sides.
      vec2 q=p.xy-vec2(.076+.178*sin(seed),.016+.024*cos(seed));
      float score=abs(q.y+.42*q.x+.002*(mottling-.5));
      float wear=smoothstep(.038,.063,side);
      c+=.091*(1.-smoothstep(.0005,.0019,score))*(1.-smoothstep(.009,.025,abs(q.x)))*wear;
      vec2 nick=p.xy-vec2(.147-.102*variation,.023);
      float abrasion=abs(nick.y-.26*nick.x+.003*(mottling-.5));
      c+=.068*(1.-smoothstep(.0002,.0021,abrasion))*(1.-smoothstep(.004,.016,abs(nick.x)))*wear;
      c*=1.-.056*(1.-smoothstep(.003,.012,abs(pale+.004)))*flank;
    `}
    c*=.679+.207*cloud+.233*mottling+.202*tooth;
    float fleck=noise1d(hide*vec2(196.,269.)+variation*31.);
    float fade=1.-smoothstep(.51,1.74,length(fwidth(hide*193.)));
    c+=.032*fade*smoothstep(.857,.973,fleck)*(.25+.75*mottling);
    if(id<.5){
      vec2 root=vec2(p.x-.235,p.y+.033);
      float shadow=length(vec2(root.x*.24,root.y-.087*root.x));
      c*=1.-.26*(1.-smoothstep(.014,.035,shadow));
      float line=abs(p.y-.008-.008*sin(8.*p.x));
      c*=1.-.095*(1.-smoothstep(.0007,.0035,line))*(1.-smoothstep(.205,.33,p.x))*flank;
      // Five recessed gill folds with shorter posterior slits.
      float v=(p.y+.007)*${U?"49.":"40."};
      float u=(p.x-${U?".294":".306"})*${U?"78.":"72."}+.228*v+.32*v*v+.008*sin(139.*p.x);
      float slit=fract(u+.5)-.5;
      float fade=(1.-smoothstep(.58,1.,abs(v)+.056*max(0.,-u)))*(1.-step(2.5,abs(u)));
      c*=1.+fade*(.29*exp(-33.*(slit-.16)*(slit-.16))-.61*exp(-118.*slit*slit));
      c*=1.-.155*fade*exp(-14.*(slit+.125)*(slit+.125));
      if(p.x>.373){
        vec2 delta=p.xy-${U?"vec2(.431,.009)":"vec2(.419,-.002)"};
        float orbit=length(delta*vec2(.91,1.16));
        c*=.29+.71*smoothstep(.006,.01,orbit)+.29*exp(-291000.*(orbit-.012)*(orbit-.012));
        float lid=abs(delta.y-.008+.34*abs(delta.x));
        c*=1.-.33*(1.-smoothstep(.0008,.0031,lid))*(1.-smoothstep(.008,.016,abs(delta.x)));
        float trough=abs(delta.y+.008-.31*delta.x-.001*cloud);
        c*=1.-.26*(1.-smoothstep(.001,.004,trough))*(1.-smoothstep(.012,.038,abs(delta.x)));
        float lip=p.x-.431+23.*side*side;
        float hinge=smoothstep(.384,.407,p.x)*(1.-smoothstep(-.024,-.017,p.y));
        float gap=abs(lip)/sqrt(1.+2116.*side*side);
        c*=1.-.83*hinge*(1.-smoothstep(.0005,.0021,gap));
        float fold=abs(p.y+.03-.12*(p.x-.388));
        c*=1.-.18*(1.-smoothstep(.0004,.0034,fold))*(1.-smoothstep(.004,.02,abs(p.x-.391)));
        c*=1.+.24*hinge*exp(-377000.*(gap-.0033)*(gap-.0033));
        vec2 nose=vec2(p.x-.47,side-.036);
        float r=length(vec2(nose.x+.4*nose.y,nose.y*.62));
        c*=1.-.93*(1.-smoothstep(.001,.0039,r))*(1.-smoothstep(-.01,-.004,p.y));
        vec2 snout=vec2(p.x-.36*side,p.y+.56*side);
        float pores=min(noise1d(snout*427.),noise1d(hide*278.)+.13);
        c*=1.-.49*smoothstep(.757,.952,pores)*smoothstep(.403,.474,p.x)*detail;
        // Faint rows of sensory pores around the rostrum.
        float row=abs(p.y+.011-.008*cos((p.x-.47)*46.))+.001*mottling;
        float pit=length(vec2(fract(p.x*186.)-.5,row*166.));
        c*=1.-.37*(1.-smoothstep(.09,.32,pit))*smoothstep(.432,.462,p.x)*detail;
      }
    }
  `}function jl(t){let U=t==="leopard";return`
  float lever=.222-position.x;
  float ax=0.,az=0.,s=0.,c=1.;
  float snout=${U?".112*sin(stroke+1.04)":".271*sin(headStroke)"};
  const float pivot=${U?".722":".482"};
  const float wave=${U?"8.16":"5.6"};
  for(int i=0;i<=8;i++){
    float u=lever*(i==8?1.:(float(i)+.5)/8.);
    // A(u) sin(phase). A grows quadratically behind the shoulder, then
    // flattens across the extended upper lobe. Use dZ/ds for local yaw.
    float q=max(0.,u)/pivot;
    float r=max(0.,q-1.);
    float amplitude=.1*(q*q-2.8*r*r);
    float slope=.2*(q-2.8*r)/pivot;
    float phase=stroke+wave*(pivot-u);
    float dz=slope*sin(phase)-wave*amplitude*cos(phase);
    // The skull yaws with the flexible gill region but stays rigid ahead.
    dz-=snout*smoothstep(0.,.15,-u);
    float lateral=clamp(dz*flex,-.94,.94);
    float along=sqrt(1.-lateral*lateral);
    float turn=clamp(u,-.23,.55)*rudder*1.09;
    s=lateral*cos(turn)+along*sin(turn);
    c=along*cos(turn)-lateral*sin(turn);
    if(i<8){
      ax+=1.-c;
      az+=s;
    }
  }
  posed.x+=lever*ax/8.+position.z*s;
  posed.z=lever*az/8.+position.z*c;
  objectNormal.xz=mat2(c,-s,s,c)*objectNormal.xz;
  if(part>1.5&&part<2.5){
    float tip=max(0.,abs(position.z)-.071);
    float side=sign(position.z);
    float sweep=.035*flex*sin(stroke-4.8*tip)+.018*ventilate-.19*side*rudder;
    float twist=(position.x-.184)*smoothstep(.0,.113,tip);
    posed.y+=tip*sin(sweep)+twist*(.067*flex*cos(stroke)+.12*side*rudder);
    posed.z+=side*tip*(cos(sweep)-1.);
    objectNormal.yz=mat2(cos(sweep),-side*sin(sweep),side*sin(sweep),cos(sweep))*objectNormal.yz;
  }
  if(part<.5){
    float gill=1.-smoothstep(.016,.063,abs(position.x-.304));
    posed.z+=position.z*gill*ventilate*.014;
    float chin=smoothstep(.355,.397,position.x)*(1.-smoothstep(.409,.446,position.x));
    posed.y-=chin*(1.-smoothstep(-.034,-.01,position.y))*.0017*(ventilate+1.);
  }
`}var{sin:ra,cos:lc,PI:Zl}=Math;function Nl(t){if(t==="shark"||t==="leopard")return ql(t);let U=[],e=[],$=[],i=[],a=(D,A,l,T,B=0)=>(U.push(D,A,l),i.push(B),e.push(T)-1),_=t==="turtle",s=_||t==="batfish"||t==="angel"||t==="clown"||t==="hind";function c(D){let A=[];for(let l=0;l<D.length-1;l++){let T=D[Math.max(0,l-1)],B=D[l],b=D[l+1],x=D[Math.min(l+2,D.length-1)],O=s?5:3;for(let K=0;K<O;K++){let P=K/O,p=1-P,I=(S,G)=>S*G<=0?0:2*S*G/(S+G);A.push(B.map((S,G)=>G===0?S*p+b[G]*P:S*p*p*(1+2*P)+b[G]*P*P*(3-2*P)+p*p*P*I(S-T[G],b[G]-S)-p*P*P*I(b[G]-S,x[G]-b[G])))}}return A.concat([D.at(-1)])}function o(D,A=0,l=16,T=0){_||(l+=6),D=c(D);let B=e.length;for(let b=0;b<D.length;b++){let[x,O,K,P]=D[b],p=e.length;for(let I=0;I<l;I++){let S=Math.PI*2*I/l,m=_&&A===0&&x<-.153?Math.max(0,Math.cos(S*12+x*73))*.027:0,C=(O+K)*.5,E=!_&&!b?.33:1,k=C+(O-K)*ra(S)*E*.5,u=T+P*(1+m)*lc(S);if(!_){let g=t==="angel"||t==="batfish"?.53*k:k,v=Math.hypot((x-.4)*.93,g*.77)-.178;x>.12&&x<.31&&(u*=1+.058*Math.exp(-2600*(v+.011)**2)-.036*Math.exp(-3100*(v-.009)**2))}if(a(x,k,u,A),b){let g=p+I,v=p+(I+1)%l;$.push(g-l,v-l,g,g,v-l,v)}}}if(!_){let[b,x,O]=D[0],K=a(b-.014,(x+O)*.5,0,4);for(let P=0;P<l;P++){let p=3*(B+P);a(b,U[p+1],U[p+2],4),$.push(K+1+P,K+1+(P+1)%l,K)}}}function n(D,A=!1,l=A?2:1){if(!_&&l===2)return Ml(D,a,$,s);D=D.flatMap((K,P)=>{let[p,I]=K;if(p<-.48||(t==="rockfish"||t==="clown"||t==="hind")&&I>.144&&!A)return[K];let S=A?.23:.188;return[-1,1].map(G=>K.map((m,C)=>m*(1-S)+S*D[(P+G+D.length)%D.length][C]))});let T=D.map(([K,P,p])=>new K0(K,A?p:P)),B=a_.triangulateShape(T,[]),b=D.length,x=a_.isClockWise(T),O=_?.019:s?.004:.0028;for(let K of A?[-1,1]:[1]){let P=e.length;for(let[p,I,S=0]of D)a(p,I,S*K,l,1);for(let p of[1,-1]){let S=function(G,m,C){(A?-K:1)*p===1?$.push(G,m,C):$.push(G,C,m)},I=e.length;for(let G=0;G<b;G++){let[m,C,E=0]=D[G],k=T[(G+1)%b].clone().sub(T[G]),u=T[G].clone().sub(T[(G+b-1)%b]),g=Math.min(.28*k.length(),.28*u.length(),O*1.78),v=k.normalize().add(u.normalize()).normalize().multiplyScalar(x?-g:g),j=p*O*(A?Math.max(.21,1.16-Math.abs(E)*(_?1.6:4.3)):.83);a(m-v.y,C+(A?j:v.x),K*(E+(A?v.x:j)),l)}for(let[G,m,C]of B)S(I+G,I+m,I+C);for(let G=0;G<b;G++){let m=(G+1)%b,C=x?m:G,E=x?G:m;S(P+C,P+E,I+C),S(I+C,P+E,I+E)}}}}function r(D,A,l,T){let B=s?32:22;for(let b of[-1,1]){let x=!0;for(let[O,K]of[[.001,.405],[.32,.394],[.57,.35],[.85,.206],[.94,.142],[1,.086],[1.09,.065],[1.22,-.38]]){let P=e.length;for(let p=0;p<B;p++){let I=p*2*Zl/B,S=O*T*lc(I),G=O*T*ra(I);if(a(D+S,A+G,(l+T*K-S*.164-G*.177)*b,3+O*.8),x)continue;let m=P+p,C=P+(p+1)%B;b===1?$.push(m-B,m,C,C,C-B,m-B):$.push(m-B,C,m,C,m-B,C-B)}x=!1}}}if(t==="turtle"){o([[.267,.048,.04,.001],[.24,.086,-.023,.12],[.15,.142,-.06,.216],[.04,.176,-.082,.259],[-.08,.18,-.086,.266],[-.2,.148,-.07,.243],[-.32,.087,-.043,.187],[-.416,.033,-.022,.095],[-.468,.006,.005,.001]],0,40);for(let[D,A,l]of[[18,13,.014],[19,13,.009],[20,6,.011],[13,14,.007],[20,7,.006]]){let T=(D*40+A)*3,B=new F().fromArray(U,T),b=new F().fromArray(U,T-120).sub(B).normalize(),x=new F().fromArray(U,T+3).sub(B).cross(b).normalize();x.y<0&&x.negate();let O=x.clone().cross(b),K;for(let[P,p,I]of[[1.1,-.3,9],[.8,.43,9],[.46,.7,9],[.33,.64,10],[.01,.41,10]]){let S=e.length;for(let G=0;G<18;G++){let m=G*Zl/9,C=P*l*(G%3===0?.901:1),E=B.clone().addScaledVector(b,lc(m)*C).addScaledVector(O,ra(m)*C).addScaledVector(x,p*l*(1+.067*lc(5*m)));if(a(E.x,E.y,E.z,I),K!==void 0){let k=(G+1)%18;$.push(K+G,K+k,S+G,S+G,K+k,S+k)}}K=S}}o([[.541,.004,.001,.004],[.538,.029,.001,.014],[.528,.05,.013,.028],[.503,.079,.008,.049],[.482,.096,-.005,.064],[.424,.104,-.023,.076],[.376,.087,-.027,.069],[.34,.061,-.024,.058],[.26,.058,-.026,.07],[.17,.078,-.047,.09]],7,28),r(.461,.057,.068,.0133),Cl(c,a,$),n([[-.24,-.02,.08],[-.285,-.02,.179],[-.378,-.045,.255],[-.438,-.067,.269],[-.47,-.077,.232],[-.444,-.056,.163],[-.34,-.026,.071]],!0,7)}else if(t==="clown"){o([[.5,-.002,-.014,.008],[.486,.025,-.028,.03],[.443,.072,-.067,.057],[.39,.112,-.099,.075],[.321,.139,-.133,.088],[.202,.169,-.158,.094],[.071,.168,-.146,.081],[-.09,.135,-.123,.06],[-.197,.083,-.077,.039],[-.258,.057,-.054,.025],[-.302,.053,-.046,.009]],0,24),r(.387,.038,.075,.033);let D=[[.249,.149]];for(let A=0;A<11;A++){let l=.229-.024*A,T=.198+.036*ra(.48*A);D.push([l,T],[l-.006,T-.009])}n(D.concat([[-.045,.185],[-.098,.197],[-.152,.194],[-.208,.17],[-.24,.133],[-.237,.091],[-.183,.064],[.063,.125]])),n([[.019,-.134],[-.035,-.169],[-.133,-.17],[-.204,-.14],[-.231,-.112],[-.212,-.076],[-.157,-.065]]),n([[-.271,.05],[-.338,.092],[-.413,.116],[-.454,.1],[-.481,.069],[-.5,.014],[-.496,-.042],[-.476,-.079],[-.444,-.104],[-.397,-.107],[-.35,-.089],[-.269,-.043]]),n([[.228,.022,.08],[.154,.046,.129],[.075,.046,.178],[.043,.015,.187],[.045,-.032,.181],[.083,-.073,.153],[.186,-.043,.088]],!0),n([[.205,-.122,.033],[.139,-.198,.084],[.062,-.201,.089],[.098,-.164,.059],[.173,-.121,.032]],!0,6)}else if(t==="hind"){o([[.5,.013,-.018,.013],[.482,.03,-.044,.042],[.417,.065,-.074,.073],[.337,.098,-.108,.089],[.216,.143,-.131,.093],[.077,.156,-.127,.085],[-.091,.122,-.089,.065],[-.205,.073,-.047,.044],[-.277,.051,-.045,.023],[-.319,.046,-.041,.004]],0,20),r(.372,.046,.073,.026);let D=[[.25,.125]];for(let A=0;A<9;A++){let l=.214-.032*A,T=.171+.048*ra(A*.4);D.push([l,T],[l-.006,T-.017])}n(D.concat([[-.086,.18],[-.154,.187],[-.22,.173],[-.247,.149],[-.25,.107],[-.193,.061],[.014,.094]])),n([[-.059,-.069],[-.127,-.117],[-.187,-.122],[-.236,-.093],[-.227,-.048],[-.166,-.039]]),n([[-.275,.043],[-.369,.096],[-.435,.106],[-.472,.087],[-.496,.042],[-.5,-.007],[-.484,-.065],[-.452,-.095],[-.39,-.101],[-.278,-.041]]),n([[.197,.019,.078],[.104,.026,.131],[.025,.026,.173],[-.012,.005,.185],[-.018,-.038,.183],[.021,-.068,.164],[.067,-.08,.147],[.173,-.053,.077]],!0),n([[.206,-.09,.037],[.119,-.154,.088],[.057,-.159,.073],[.076,-.126,.025]],!0,6)}else if(t==="anthias")o([[.5,.011,-.007,.005],[.465,.035,-.028,.032],[.38,.081,-.071,.053],[.231,.128,-.119,.067],[.113,.134,-.113,.063],[-.063,.102,-.073,.043],[-.19,.043,-.029,.022],[-.265,.03,-.024,.012]],0,14),r(.379,.034,.052,.039),n([[.246,.115],[.202,.182],[.164,.16],[.136,.169],[.022,.143],[-.089,.15],[-.183,.118],[-.171,.057],[-.089,.068]]),n([[-.033,-.066],[-.115,-.123],[-.195,-.083],[-.133,-.037]]),n([[-.217,.033],[-.329,.114],[-.5,.176],[-.407,.094],[-.369,.01],[-.394,-.077],[-.488,-.151],[-.352,-.107],[-.226,-.019]]),n([[.249,-.007,.047],[.163,.014,.103],[.077,-.015,.141],[.111,-.063,.119],[.21,-.043,.047]],!0),n([[.213,-.092,.031],[.098,-.164,.082],[.094,-.126,.057],[.145,-.083,.021]],!0,6);else if(t==="batfish"||t==="angel"){let D=t==="batfish";o([[.5,.008,-.012,.009],[.493,.012,-.022,.022],[.472,.016,-.026,.024],[.45,.052,-.063,.04],[.41,D?.152:.095,-.102,.053],[.383,D?.197:.14,-.13,.064],[.325,D?.222:.198,D?-.199:-.17,.073],[.19,.282,-.27,.086],[.043,.306,-.28,.092],[-.118,.266,-.226,.08],[-.24,.145,-.128,.047],[-.291,.068,-.054,.026],[-.344,.04,-.039,.006]],0,24),r(.365,.055,.063,.027),n([[.219,.25],[.116,.326],[.019,.365],[-.091,.391],[-.184,.384],[D?-.295:-.45,D?.353:.306],[-.267,.28],[-.32,.217],[-.315,.145],[-.274,.057],[-.19,.071],[.01,.16]]),n([[.066,-.242],[-.029,-.321],[-.183,-.352],[D?-.304:-.423,D?-.31:-.247],[-.279,-.249],[-.317,-.224],[-.306,-.129],[-.249,-.058],[-.14,-.106]]),n([[-.28,.04],[-.396,.111],[-.45,.119],[-.488,.099],[-.498,.055],[-.5,-.033],[-.488,-.092],[-.461,-.117],[-.419,-.113],[-.284,-.035]]),n([[.196,-.214,.03],[.162,-.337,.086],[.036,-.39,.116],[.084,-.274,.051]],!0,6),n([[.207,.028,.069],[.134,.051,.121],[.068,.046,.147],[.008,.012,.169],[-.004,-.046,.158],[.014,-.079,.139],[.038,-.083,.139],[.117,-.064,.119],[.18,-.049,.074]],!0)}else if(t==="grunt")o([[.5,-.014,-.027,.005],[.476,.007,-.034,.026],[.399,.066,-.069,.056],[.316,.12,-.113,.068],[.184,.169,-.139,.081],[.051,.162,-.121,.069],[-.117,.096,-.067,.048],[-.245,.037,-.032,.021],[-.318,.024,-.023,.005]],0,14),r(.373,.022,.058,.026),n([[.24,.131],[.215,.19],[.196,.178],[.168,.211],[.156,.188],[.129,.226],[.112,.198],[.084,.219],[.072,.191],[.019,.189],[-.029,.151],[-.072,.156],[-.13,.141],[-.201,.095],[-.219,.08],[-.166,.045],[.026,.089]]),n([[-.052,-.077],[-.082,-.143],[-.112,-.126],[-.163,-.119],[-.218,-.075],[-.156,-.034]]),n([[-.265,.029],[-.381,.113],[-.5,.147],[-.446,.095],[-.4,.011],[-.421,-.043],[-.493,-.133],[-.438,-.115],[-.381,-.088],[-.269,-.028]]),n([[.207,.008,.062],[.112,-.005,.114],[.019,-.037,.143],[.033,-.063,.133],[.133,-.059,.081],[.19,-.025,.059]],!0),n([[.16,-.103,.029],[.083,-.178,.089],[.055,-.185,.083],[.082,-.112,.022]],!0,6);else if(t==="rockfish"){o([[.5,.013,.004,.014],[.485,.024,-.021,.031],[.451,.044,-.046,.046],[.401,.084,-.086,.065],[.305,.117,-.116,.082],[.139,.161,-.142,.088],[.011,.143,-.118,.073],[-.119,.1,-.078,.062],[-.228,.05,-.034,.04],[-.305,.029,-.03,.006]],0,16),r(.389,.046,.062,.032);let D=[[.262,.085]];for(let A=0;A<12;A++){let l=.217+.024*ra(.4*A)-.0033*A;D.push([.24-A*.026,l],[.233-A*.026,l-.028])}n(D.concat([[-.064,.121],[-.094,.154],[-.12,.172],[-.173,.161],[-.209,.129],[-.239,.053],[-.085,.056]])),n([[-.083,-.062],[-.133,-.125],[-.212,-.113],[-.189,-.026]]),n([[-.238,.034],[-.405,.095],[-.48,.102],[-.5,.076],[-.488,.005],[-.494,-.085],[-.45,-.101],[-.34,-.073],[-.242,-.031]]),n([[.212,.004,.063],[.137,-.018,.117],[.063,-.032,.171],[.036,-.061,.188],[.035,-.092,.173],[.071,-.112,.141],[.166,-.049,.057]],!0),n([[.151,-.117,.035],[.062,-.18,.089],[.038,-.177,.069],[.063,-.137,.02]],!0,6)}else t==="wrasse"?(o([[.5,-.009,-.014,.006],[.48,.003,-.017,.013],[.42,.039,-.052,.041],[.3,.083,-.073,.067],[.134,.095,-.078,.071],[.011,.083,-.069,.064],[-.137,.059,-.053,.048],[-.251,.042,-.037,.033],[-.325,.024,-.018,.009]],0,14),r(.368,.023,.05,.022),n([[.262,.052],[.189,.115],[.09,.123],[-.086,.103],[-.173,.096],[-.242,.076],[-.255,.034],[.035,.032]]),n([[-.031,-.052],[-.181,-.082],[-.246,-.042],[-.159,-.014]]),n([[-.24,.031],[-.414,.075],[-.463,.068],[-.484,.055],[-.501,.02],[-.498,-.033],[-.478,-.064],[-.436,-.072],[-.239,-.026]]),n([[.251,.006,.054],[.182,.005,.094],[.11,-.014,.122],[.119,-.049,.117],[.178,-.052,.062]],!0),n([[.165,-.061,.035],[.106,-.102,.073],[.083,-.101,.061],[.121,-.069,.029]],!0,6)):(o([[.5,-.009,-.018,.005],[.473,.011,-.036,.024],[.407,.054,-.063,.042],[.305,.089,-.08,.065],[.139,.117,-.098,.079],[.011,.103,-.081,.068],[-.137,.065,-.052,.042],[-.248,.031,-.022,.022],[-.318,.028,-.02,.005]],0,14),r(.373,.02,.05,.029),n([[.224,.084],[.111,.162],[.035,.146],[-.113,.115],[-.166,.092],[-.206,.043],[-.069,.031]]),n([[-.04,-.064],[-.128,-.096],[-.192,-.076],[-.219,-.036],[-.115,-.034]]),n([[-.268,.028],[-.404,.104],[-.5,.132],[-.426,.059],[-.398,.001],[-.424,-.053],[-.491,-.119],[-.425,-.098],[-.268,-.022]]),n([[.214,-.012,.061],[.094,-.04,.112],[.023,-.063,.121],[.17,-.051,.06]],!0),n([[.151,-.068,.028],[.078,-.119,.078],[.057,-.121,.057],[.104,-.073,.02]],!0,6));let d=1/0,H=-1/0;for(let D=0;D<U.length;D+=3)d=Math.min(d,U[D]),H=Math.max(H,U[D]);for(let D=0;D<U.length;D++)U[D]/=H-d;let h=new eU;return h.setAttribute("position",new R0(U,3)),h.setAttribute("part",new R0(e,1)),h.setAttribute("rim",new R0(i,1)),h.setIndex($),h.computeVertexNormals(),h}var NB={clown:`
    vec3 c=mix(vec3(1.,.354,.042),vec3(.827,.102,.009),smoothstep(-.14,.13,p.y));
    float first=abs(p.x-.274+.14*p.y+.76*p.y*p.y)-.046;
    float mid=abs(p.x+.065-.045*exp(-171.*p.y*p.y)+.13*p.y)-.044-.014*exp(-205.*p.y*p.y);
    float last=abs(p.x+.252-.075*p.y)-.035;
    float boundary=min(first,min(mid,last))+.003*sin(52.*p.y+variation*PI);
    if(id<1.5){
      c=mix(c,vec3(.037,.012,.005),.68*(1.-smoothstep(.001,.011,boundary)));
      c=mix(c,vec3(.97,.944,.805),1.-smoothstep(-.005,.001,boundary));
    }
    if(id>.5){
      if(id>1.5)c=mix(c,vec3(.84,.223,.015),.56);
      c=mix(c,vec3(.02,.009,.004),smoothstep(.04,.54,edgeMask));
      c=mix(c,vec3(.82,.77,.63),smoothstep(.82,1.,edgeMask));
    }
    c*=.843+.187*noise1d(p.xy*25.+variation)+.097*noise1d(p.xy*74.);
  `,hind:`
    vec3 c=mix(vec3(.87,.266,.088),vec3(.358,.037,.008),smoothstep(-.14,.07,p.y));
    c*=1.+.22*sin(37.*p.x-11.*p.y+noise1d(p.xy*17.)*1.92);
    if(id<1.5) {
      vec2 st=(p.xy+vec2(p.z*.06,p.z*.19))*29.+variation*8.;
      st+=vec2(noise1d(st*.63),noise1d(st*.45+variation))*.33;
      vec2 cell=floor(st);
      vec2 centre=.26+.48*vec2(hash22(cell),hash22(cell+.8));
      float spot=length(fract(st)-centre)*(.85+.61*hash22(cell+3.56));
      float fade=1.-smoothstep(.46,1.6,length(fwidth(st)));
      c*=1.-.71*(1.-smoothstep(.142,.24,spot))*fade;
      c=mix(c,vec3(.052,.51,.91),fade*(1.-smoothstep(.105,.173,spot))*smoothstep(.02,.36,hash22(cell+.92)));
    }

  `,anthias:`
    vec3 c=mix(vec3(1.,.639,.195),vec3(.976,.17,.023),smoothstep(-.099,.075,p.y));
    float dash=abs(p.y-.006+.284*(.39-p.x));
    c=mix(c,vec3(.566,.104,.415),smoothstep(.19,.228,p.x)*(1.-smoothstep(.006,.015,dash)));
    if(id>.5)c=mix(c,vec3(.967,.23,.131),.59);
  `,leopard:Nd("leopard"),rockfish:`
    vec3 c=mix(vec3(.535,.606,.593),vec3(.04,.097,.133),smoothstep(-.132,.103,p.y));
    float blotch=noise1d(p.xy*22.+variation)+.31*noise1d(p.xy*56.);
    c*=.55+.56*smoothstep(.44,.76,blotch);
    float bars=min(abs(p.y-.046-.43*(p.x-.389)),abs(p.y-.046-1.029*(p.x-.389)));
    c*=1.-.56*smoothstep(.204,.271,p.x)*(1.-smoothstep(.005,.026,bars));

    if(id>.5) c=vec3(.115,.208,.215)*(.68+.48*blotch);`,wrasse:`
    vec3 c=mix(vec3(.98,.63,.216),vec3(.93,.162,.043),smoothstep(-.073,.035,p.y));
    c*=.915+.084*cos(147.*p.x+sin(219.*p.y)*.83);
    if(id>.5) c*=.83;
    c=mix(vec3(.029,.019,.015),c,smoothstep(.059,.07,length(vec2(p.x+.346,p.y*1.29))));`,shark:Nd("shark"),turtle:`
    float shell=1.-step(.5,id);
    // Wrap scutes around the dome. A planar projection stretches the
    // markings into vertical bands along the sides of the carapace.
    float crossSection=atan(abs(p.z),max(.005,p.y+.029));
    vec2 uv = shell>.5 ? vec2((p.x+.073)*6.85-.163*crossSection*crossSection,
        p.z*4.36+sign(p.z)*crossSection*.88) :
      (id>6.5 && p.x>.15 ? vec2(p.x*37.,2.38*atan(p.y-.038,abs(p.z)+.0001)) : vec2(p.x,p.z)*29.);
    uv+=vec2(sin(uv.y*5.+uv.x*1.7),sin(uv.x*3.7-uv.y*2.2))*.047
       +vec2(noise1d(uv*1.94),noise1d(uv*1.53+.29))*.234;
    vec2 grid=vec2(1.,1.732);
    vec2 a=mod(uv,grid)-.5*grid,b=mod(uv+.5*grid,grid)-.5*grid;
    vec2 cell=dot(a,a)<dot(b,b)?a:b;
    float shade=hash22(floor((uv-cell)*2.+.1)+variation);
    vec2 dist=abs(cell);
    float edge=max(dist.x,dot(dist,vec2(.5,.866)))+.023*noise1d(uv*9.);
    float fleck=noise1d(uv*vec2(13.,7.)+shade)+.34*noise1d(uv*38.);
    vec3 c=mix(vec3(.023,.016,.008),vec3(.64,.276,.036),smoothstep(.38,1.41,.18+shade*.41+fleck*.63));
    c*=.89+.167*sin(edge*34.+fleck*2.);
    c=mix(c,vec3(.058,.028,.009),smoothstep(.43,.5,edge));
    if (shell<.5) {
      float boundary=smoothstep(.397,.46,edge+fleck*.023);
      c=mix(c*.63,vec3(.473,.354,.174),boundary);
      c*=.65+.46*noise1d(p.xy*58.+p.z*71.)+.19*noise1d(p.xz*207.+p.y*158.);
      if(id>1.5 && id<2.5){
        // Pale underside with dark islands, visible as the paddle feathers.
        float ventral=1.-smoothstep(-.43,.12,edgeMask);
        vec3 cream=vec3(.66,.55,.321)*(.7+.35*fleck);
        c=mix(c,cream,ventral*smoothstep(.24,.39,edge+.14*(shade-.43)));
      }
      if(id>6.5 && p.x>.145) {
        float crown=smoothstep(.004,.028,p.y)*smoothstep(.325,.394,p.x);
        c=mix(vec3(.545,.402,.196)*(.63+.49*fleck),c,crown);
        float eye=length((p.xy-vec2(.461,.057))*vec2(.92,1.03));
        c=mix(c,vec3(.073,.034,.012),1.-smoothstep(.016,.023,eye));
        float seam=.018+.026*smoothstep(.46,.525,p.x)-.025*smoothstep(.519,.541,p.x);
        float bill=smoothstep(.452,.505,p.x)*(1.-smoothstep(.042,.051,p.y));
        c=mix(c,vec3(.332,.204,.087),bill);
        c*=1.-.92*smoothstep(.43,.468,p.x)*(1.-smoothstep(.0006,.0032,abs(p.y-seam)));
        c*=1.-.94*(1.-smoothstep(.002,.004,length(p.xy-vec2(.518,.051))));
        c*=1.-.27*(1.-smoothstep(.320,.402,p.x))*sin(354.*p.x+sin(112.*p.y)+1.6*fleck);
      }
      c*=.74+.32*fleck+.13*noise1d(p.xy*271.+p.z*57.);
    } else {
      // Tortoiseshell striae, dark marginal scutes, patchy algal film.
      float striae=noise1d(vec2(edge*80.,dot(uv,vec2(8.,2.)))+.36*fleck);
      float wear=noise1d(uv*vec2(7.,17.)+.43*fleck);
      float grooves=noise1d(vec2(uv.x*150.,uv.y*97.)+1.8*wear);
      c*=.34+.52*striae+.25*wear+.27*grooves;
      c*=.82+.29*smoothstep(.0,.14,p.y);
      float flecks=noise1d(uv*vec2(22.,15.)+shade*7.)+.47*noise1d(uv*5.);
      c=mix(c,vec3(.765,.516,.184)*(.29+.82*grooves),.61*smoothstep(.88,1.3,flecks));
      float margin=length(vec2((p.x+.096)*2.96,p.z*3.74));
      float rimAngle=atan(p.z,p.x+.095)*3.66;
      float rimBand=smoothstep(.79,.82,margin);
      c=mix(c,c*.65+vec3(.104,.047,.009),rimBand);
      c*=1.-.69*rimBand*(1.-smoothstep(.018,.09,abs(fract(rimAngle+.04*fleck)-.5)));
      float mat=noise1d(uv*1.7+variation*12.)+.28*noise1d(uv*6.);
      c=mix(c,vec3(.119,.144,.021)*(.52+striae),.73*smoothstep(.73,1.011,mat));
      c=mix(vec3(.58,.45,.225)*(.68+.49*wear+.23*grooves),c,smoothstep(-.015,.015,p.y));
    }
    if(id>8.5) c=mix(vec3(.62,.524,.323)*(.54+.64*noise1d(p.xz*181.)),vec3(.054,.035,.012),smoothstep(9.,9.8,id));`,batfish:`
    vec3 c=mix(vec3(.695,.666,.538),vec3(.187,.191,.159),smoothstep(-.3,.33,p.y));
    float band=min(abs(p.x-.358+p.y*.18),abs(p.x-.154+p.y*.19)-.019)+.012*noise1d(p.xy*24.);
    c=mix(c,vec3(.03,.057,.068),1.-smoothstep(.035,.063,band));
    c*=1.-.86*(1.-smoothstep(.038,.058,length(p.xy-vec2(.082,-.134))));
    c*=.82+.257*noise1d(p.xy*12.)+.105*noise1d(p.xy*53.);
    if (id>.5) {
      c=mix(c,vec3(.213,.159,.036),.54);
      if (id>1.5 || p.x<-.34) c=mix(c,vec3(.779,.478,.046),id>5.5 ? .87:.34);
      if (id>1.5 && id<2.5)c=mix(c,vec3(.25,.235,.138),smoothstep(.05,.16,abs(p.z)));
      float ray=atan(p.y,p.x+.08);
      c*=.88+.091*cos(ray*117.)+.069*sin(ray*66.);
      c*=1.-.85*max(smoothstep(.345,.378,abs(p.y)),smoothstep(.446,.499,-p.x));
    }
    `,angel:`
    vec3 c=vec3(.023,.052,.068);
    if(id<.5){
      c=mix(c,vec3(.68,.718,.676),smoothstep(.441,.489,p.x));
      float orbit=length(p.xy-vec2(.365,.055));
      c=mix(c,vec3(.893,.539,.021),1.-smoothstep(.032,.038,orbit));
    }
    if(id>1.5 && id<2.5)c=mix(c,vec3(1.,.49,.02),smoothstep(.123,.151,p.x-.091*p.y));
    if(id>.5 && p.y>.286)c=mix(c,vec3(1.,.672,.073),smoothstep(.28,.397,-p.x));
    if(id<.5)c+=vec3(.42,.48,.53)*smoothstep(.22,.54,p.x-p.y*.45);
    c+=vec3(.017,.118,.137)*(1.-smoothstep(.031,.059,length(p.xy-vec2(.364,.058)))); `,grunt:`
    vec3 c=vec3(.89,.533,.075);
    if(id<.5) {
      float cheek=length((p.xy-vec2(.373,.022))*vec2(.69,1.12));
      float pattern=p.y+p.x*p.x*.21+.003*noise1d(p.xy*41.);
      float line=smoothstep(.29,.79,sin(pattern*187.+variation));
      line=mix(line,1.-smoothstep(.003,.009,abs(cheek-.042)),(1.-smoothstep(.051,.078,cheek))*(1.-smoothstep(.009,.03,p.y)));
      c=mix(c,vec3(.114,.413,.671),line);
      c=mix(c,vec3(.89,.783,.537),smoothstep(.037,.14,-p.y));
      c*=.81+.137*noise1d(p.xy*42.)+.17*noise1d(p.xy*10.);

    } else if(id>1.5) c=vec3(.632,.574,.373);
    else if(p.x<-.248||p.x<-.039&&p.y>.03)c=vec3(.133,.116,.052);
    else c*=.71;`,fusilier:`
    vec3 c=mix(vec3(.813,.876,.91),vec3(.066,.262,.429),smoothstep(-.032,.079,p.y));
    c=mix(c,vec3(.965,.671,.075),1.-smoothstep(.009,.019,abs(p.y-.014+.072*p.x*p.x)));
    if(id>.5) c=abs(p.y)>.103&&p.x<-.32?vec3(.04,.062,.08):vec3(.31,.46,.475);`};function Yl(t,U,e=!1){let $=U==="shark"||U==="leopard",i=U==="turtle",a=`
      attribute float part;
      attribute float feeding;
      attribute float rim;
      attribute float stroke;
      ${U==="shark"?"attribute float headStroke;":""}
      ${i?"attribute vec4 paddle;":""}
      attribute vec4 action;
      varying vec4 animal;
      varying float edgeMask;
      varying float variation;
      varying float jawOpen;
    `,_=`
      #include <beginnormal_vertex>
      animal=vec4(position,part);
      edgeMask=rim;
      variation=action.z;
      jawOpen=feeding;
      vec3 posed=position;
      float flex=action.x, rudder=action.y, ventilate=action.w;
      ${$?jl(U):i?`
        ${kl}
        if (part>6.5 && part<7.5 && position.x<0.) {
          posed.z+=(-position.x)*(.04*flex*sin(stroke)-.11*rudder);
        }
        if (part>2.5 && part<8.5 && position.x>.2) {
          float neck=max(0.,position.x-.24);
          posed.x+=.174*neck*feeding;
          posed.y-=.194*neck*feeding;
          posed.y+=neck*(.043*ventilate+.014*flex*cos(stroke));
          posed.z+=neck*.16*rudder;
        }
      `:`
        // Phase at the caudal tip (x = -.5) is exactly the phase used
        // by strokeStep. Integrate the local tangent from head to tail.
        float lever=max(0.,.27-position.x);
        float bend=${U==="clown"?".236":".194"}*flex;
        float offset=stroke+.77*4.8;
        float ax=0., az=0.;
        for(int i=0;i<4;i++){
          float u=(float(i)+.5)*lever*.25;
          float phase=offset-u*4.8;
          float yaw=u*(bend*(2.*sin(phase)-4.8*u*cos(phase))+.64*rudder);
          ax+=.25*(1.-cos(yaw));
          az+=.25*sin(yaw);
        }
        float phase=offset-lever*4.8;
        float yaw=lever*(bend*(2.*sin(phase)-4.8*lever*cos(phase))+.64*rudder);
        float s=sin(yaw), c=cos(yaw);
        posed.x+=lever*ax+position.z*s;
        posed.z=lever*az+position.z*c;
        objectNormal.xz=mat2(c,-s,s,c)*objectNormal.xz;
        if(part>1.5 && part<2.5) {
          float tip=max(0.,abs(position.z)-.063);
          float side=sign(position.z);
          // Splay the pectorals on the inside of a turn. Smaller species
          // continue trimming with them while the caudal fin coasts.
          float sweep=.473*(flex*sin(stroke)+.32*ventilate)+.34*side*rudder;
          posed.y+=tip*sin(sweep);
          posed.z+=side*tip*(cos(sweep)-1.);
          posed.x+=tip*.318*cos(stroke)*flex;
          objectNormal.yz=mat2(cos(sweep),-side*sin(sweep),side*sin(sweep),cos(sweep))*objectNormal.yz;
        }
        if(part<.5||part==4.){
          float gill=1.-smoothstep(.0,.072,abs(position.x-.244));
          posed.z+=sign(position.z)*gill*ventilate*.003;
          float gap=smoothstep(.409,.5,position.x);
          float jaw=1.-smoothstep(-.018,.0,position.y);
          posed.y-=gap*jaw*(.0034*(ventilate+1.)+.021*feeding);
          posed.y+=gap*feeding*clamp((position.y+${U==="grunt"?".0205":U==="rockfish"?"-.008":U==="hind"?".0025":".009"})*384.,-1.,1.)*.011;
          posed.z+=position.z*gill*.084*feeding;
          posed.x+=max(0.,position.x-.404)*feeding*.17;
        }
      `}
    `,s=t.vertexShader;t.vertexShader=a+(e?s.replace("#include <begin_vertex>",_+`
vec3 transformed=posed;`):s.replace("#include <beginnormal_vertex>",_).replace("#include <begin_vertex>","vec3 transformed=posed;"))}function vl(t){let U=new Ya({depthPacking:qn,side:dU});return U.customProgramCacheKey=()=>t+"Depth",U.onBeforeCompile=e=>Yl(e,t,!0),U}function yl(t){let U=t==="shark"||t==="leopard",e=new Yt({shininess:U?10:21,specular:U?2239276:t==="turtle"?2695958:3098190,side:dU});return e.customProgramCacheKey=()=>t,e.onBeforeCompile=$=>{let i=t==="turtle";Yl($,t),$.fragmentShader=`
      varying vec4 animal;
      varying float edgeMask;
      varying float variation;
      varying float jawOpen;
      float hash22(vec2 v) {
        vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noise1d(vec2 v) {
        vec2 i=floor(v), f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(hash22(i),hash22(i+vec2(1,0)),f.x),
          mix(hash22(i+vec2(0,1)),hash22(i+vec2(1,1)),f.x),f.y);
      }
    `+$.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 p=animal.xyz;
      float id=animal.w;
      ${NB[t]}
      c*=mix(vec3(.845,.884,.902),vec3(1.04,1.02,.993),variation);
      ${U||i?"":Wl(t)}
      ${U||i?"":"if(id==4.)c=vec3(.037,.013,.011);"}
      if(id>2.9 && id<3.95) {
        vec3 iris=${t==="clown"?"vec3(.492,.12,.017)":U?"vec3(.077,.085,.058)":"vec3(.22,.171,.072)"};
        iris*=.52+.68*noise1d(p.xy*328.)+.24*noise1d(p.xy*624.+variation);
        c=mix(vec3(.002,.004,.006),iris,smoothstep(3.493,3.534,id));
        c=mix(c,vec3(.021,.027,.022),smoothstep(3.682,3.819,id));
      }
      diffuseColor.rgb=c;
    `).replace("#include <opaque_fragment>",`
      if(id>2.9 && id<3.95) {
        float sparkle=pow(max(0.,dot(normal,normalize(vec3(.25,.36,.9)))),143.);
        outgoingLight*=.683;
        outgoingLight+=vec3(.29,.405,.41)*sparkle;
        outgoingLight+=vec3(.011,.036,.046)*smoothstep(-.06,.63,normal.y);
      }
      ${i||U?"":`
        float fresnel=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float pearl=pow(fresnel,3.)*(.61+.39*noise1d(p.xy*84.));
        outgoingLight+=vec3(.025,.074,.09)*pearl;
      `}
      #include <opaque_fragment>
    `)},e}var{sin:kU,cos:vU,atan2:Yd,hypot:Pt,PI:s$}=Math,ze=(t,U)=>Math.max(-U,Math.min(U,t)),zl=t=>Yd(kU(t),vU(t));function YB(t,U,e,$,i,a){if(e<t.ready)return;if(!t.target&&t.alarm<.2){let r=1.9;for(let d of U.all){let H=d.x-t.x,h=d.z-t.z,D=Pt(H,h,d.y-t.y);if(D>=r||H*vU(t.heading)+h*kU(t.heading)<.2*D)continue;let A=!0;for(let l=1;l<6;l++){let T=l/6;if($(t.x+T*H,t.z+T*h)+t.y+T*(d.y-t.y)<.11){A=!1;break}}A&&(r=D,t.target=d)}if(!t.target){t.ready=e+.7;return}i.pursuits++,t.until=e+2.3}let _=t.target;if(!_)return;if(!U.all.includes(_)){t.target=null,t.ready=e+49+a()*90;return}let s=.5*t.length,c=s*vU(t.pitch),o=Pt(_.x-t.x-c*vU(t.heading),_.y-t.y-s*kU(t.pitch),_.z-t.z-c*kU(t.heading));o<.149&&Zd(t,e,i);let n=o<.052;n&&(U.all.splice(U.all.indexOf(_),1),_.school.members.splice(_.school.members.indexOf(_),1),U.mesh.count=U.all.length,i.captures++),(n||t.alarm>.38||e>t.until)&&(t.target=null,t.ready=e+(n?135:49)+a()*90)}function vB(t,U,e,$,i){let a=570+$()*890,_,s=0,c=[...e.values()].flatMap(r=>r.all).filter(r=>r.length>.13&&r.length<.6);function o(){_&&(t.remove(_),_.geometry.dispose(),_.material.dispose(),_=void 0)}function n(r,d,H){if(d>=a&&c.length){let D=c[Math.floor($()*c.length)],A=new eU;A.setAttribute("position",new R0([0,0,0,.003,-.004,.002,-.002,-.009,0],3)),_=new Yi(A,new Ui({size:.006,color:8413501,transparent:!0,depthWrite:!1})),_.position.set(D.x-.07*D.length*vU(D.heading),D.y-.14*D.length,D.z-.07*D.length*kU(D.heading)),t.add(_),s=0,a=d+780+$()*950,i.detritus++}if(!_)return;s+=r;let h=_.position;h.x+=H.x*r,h.z+=H.z*r,h.y-=r*.026,_.scale.setScalar(1+.21*s),_.material.opacity=.65-.065*s,(s>=10||h.y<=-U(h.x,h.z))&&o()}return{update:n,clear:o}}function Uh(t,U,e){let $=U.id==="wreck",i=U.id==="hole",a=U.id==="kelp",_=2087,s=()=>(_=Math.imul(_,1664525)+1013904223>>>0)/4294967296,c=new Map,o=[],n={pursuits:0,captures:0,detritus:0,surfaceVisits:0,browses:0,darts:0,alerts:0,bites:0,cleaning:0},r=(P,p,I,S,G,m,C=1,E=!1)=>{let k=Qe[P],u={x:I,z:G,depth:S,radius:m,dir:C,members:[],kind:P};u.route=Rl(u,o.length),o.push(u),c.has(P)||c.set(P,{all:[]});let g=c.get(P).all,v=k.length*1.47;for(let j=0;j<p;j++){let $0=E&&j===0,t0=j%2===0?-1:1,b0=P==="clown",W=b0?t0*m*.36:$0?0:v*t0*(.98+s())*(1+j*.117),z=b0?m*.16:$0?0:(s()-.55)*v*(1.71+Math.sqrt(p)*.7),I0=b0?j===0?.129:.068:$0?0:(s()-.5)*v*(1.42+Math.sqrt(p)*.35),J=P==="turtle"?.26:P==="fusilier"?.29:.34,U0=k.length*(b0?j===0?1:.71:$0?1:.74+s()*J),N={school:u,x:I+W,z:G+z,y:Math.max(-S+I0,-e(I+W,G+z)+U0*.54),sx:W,sy:I0,sz:z,length:U0,heading:C>0?s$-($0?P==="turtle"?.63:.36:s()*.24):-.167,pitch:P==="turtle"?-.115:0,roll:P==="turtle"?-.57:P==="shark"||P==="leopard"?-.15:0,speed:k.speed,phase:$0?.48:s()*s$*2,rate:k.frequency*($0?1:.8+s()*.35),alarm:0,angular:0,flex:1,cadence:1,variation:s(),ready:6+g.length*23+s()*13,target:null};if(N.stroke=N.phase,N.nextFeed=(P==="turtle"?5:1)+N.variation*5,N.coast=0,N.beats=.53+N.variation*2.7,(P==="shark"||P==="leopard")&&(N.heading=C>0?s$-.27:-.19,N.speed*=N.length/k.length,N.headStroke=N.phase+1.2),b0&&(N.heading=j===0?.19:s$-.23),P==="turtle"&&(N.nextBreath=145+N.variation*670),P==="shark"||P==="leopard"||P==="turtle"){if(N.room=hl(e,U0,P==="turtle"),i&&S>14){for(;N.x<I+3&&N.room(N.x,N.z,0)<S+.6*U0;)N.x+=.33;N.sx=N.x-I}N.y=Math.max(-S+I0,-N.room(N.x,N.z,0)+U0*.54)}u.members.push(N),g.push(N)}},{x:d=0,z:H=0,depth:h=5}=U.spawn||{};if(U.id==="anemone"){for(let{x:P,z:p,r:I}of Je)r("clown",2,P,e(P,p)-.65*I,p,I);for(let[P,p,I]of[[1.31,-4.2,1],[-3.34,-8.47,-1],[5.84,-12.64,1],[-6.31,3.1,1]]){let S=e(P,p);r("anthias",21,P,S-1.12,p,.76,I),r("hind",1,P+.89*I,S-.49,p-.25,.97,I,!0)}}else if(a)r("leopard",1,d+1.52,h+.65,H-3.95,5.72,1,!0),r("wrasse",18,d-1.86,h-.22,H-3.92,3.61,-1),r("wrasse",16,d+4.95,h+1.73,H-9.65,2.85),r("rockfish",15,d-.91,h+.74,H-7.06,3.34),r("rockfish",13,-5.87,6.16,6.4,4.12,-1),r("rockfish",11,7.47,4.12,-17.7,2.6),r("wrasse",14,-5.34,8.7,-12.4,3.16,-1);else{r($?"batfish":i?"shark":"turtle",$?3:1,d+1.52,h+.65,H-3.95,i?8:3.3,1,!0);let P=$?"fusilier":"grunt",p=$?"batfish":"angel";r(P,24,d-1.47,h+.07,H-6.1,4.2,-1),r(P,18,d+3.25,h+2.83,H-14,5.1),r(p,2,d-1.66,h+1.35,H-3.3,2.46,-1),r(p,3,d+4.4,h+3.45,H-9.42,2.8),r(P,15,d-8.55,h+3.56,H+5.2,3.61,-1),i?(r("shark",1,8.65,19.52,-13.7,8.9,-1),r("shark",1,10.4,28.7,4.67,6),r(P,21,7.9,15,-4.4,3.61,-1)):$?(r(P,23,-11.96,24.55,-17.68,3),r(P,19,1.68,16.9,-27.6,5.27),r(p,4,5.3,16,-17.4,5.41)):(r(P,23,7.42,5.64,8.47,4),r(p,2,-6.17,5.62,-12.36,3),r("turtle",1,-11,5.4,-14.7,3.4,-1))}for(let[P,p]of c){let I=Nl(P);p.stroke=new Ae(new Float32Array(p.all.length),1),I.setAttribute("stroke",p.stroke.setUsage(Ht)),P==="turtle"&&(p.paddle=new Ae(new Float32Array(4*p.all.length),4),I.setAttribute("paddle",p.paddle.setUsage(Ht))),Qe[P].headFrequency&&(p.headStroke=new Ae(new Float32Array(p.all.length),1),I.setAttribute("headStroke",p.headStroke.setUsage(Ht))),p.feeding=new Ae(new Float32Array(p.all.length),1),I.setAttribute("feeding",p.feeding.setUsage(Ht)),p.action=new Ae(new Float32Array(4*p.all.length),4),I.setAttribute("action",p.action.setUsage(Ht)),p.mesh=new xt(I,yl(P),p.all.length),p.mesh.instanceMatrix.setUsage(Ht),p.mesh.frustumCulled=!1,p.mesh.name=P,p.mesh.receiveShadow=!0,Qe[P].length>.3&&(p.mesh.castShadow=!0,p.mesh.customDepthMaterial=vl(P)),t.add(p.mesh)}let D=[];a&&t.traverse(P=>{P.isLOD&&P.levels.length===3&&D.push(P.getWorldPosition(new F))});let A=vB(t,e,c,s,n),l=c.get("hind")?.all,T=c.get("rockfish")?.all,B=c.get("shark")?.all||c.get("leopard")?.all,b=new sU,x=0;function O(P,p,I,S,G,m){let C=P.school,E=C.current,k=C.kind==="shark"||C.kind==="leopard",u=C.kind==="turtle",g=C.kind==="clown",v=C.kind==="hind",j=C.kind==="anthias",$0=P.room||e,t0=$0(P.x,P.z,S),b0=g?.054:v?.186:j?.24:u?.46*P.length:C.kind==="angel"?.22:k?.333*P.length:$?.42:a?.51:.61,W=P.x-G.x,z=P.y+G.depth,I0=P.z-G.z,J=Math.max(.01,Pt(W,z,I0)),U0=m*Math.max(0,1-J/5),N=Math.max(0,((G.vx||0)*W-(G.vd||0)*z+(G.vz||0)*I0)/J),_0=1.52*(G.effort||0)+.74*(G.kick||0)+.78*N+.082*(G.exhale||0),d0=(g?.62:k?.95:1.39)+.92*P.length+1.8*U0+_0,h0=Math.max(0,1-J/d0);P.alarm=Math.max(h0,P.alarm*Math.exp(-I*(g?.53:.97))),Ql(P,S,e,n,T);let H0=C.route,R=H0.velocity/p.speed,g0=C.kind==="leopard"?.82+.098*vU(.117*S):v?.89:0,n0=k?.33*kU(S*.174+P.phase):.085*kU(.47*S+P.phase),x0=-(1-g0)*C.depth+g0*(-t0+b0+.281)+n0+P.sy,S0=H0.x+P.sx-P.x,M0=H0.z+P.sz-P.z,X0=k?.36:j?1.83:.87,L=vU(H0.heading)*R+ze(S0*X0,1.56),X=kU(H0.heading)*R+ze(M0*X0,1.56),V=ze((x0-P.y)*.87,k?.43:1.44),e0=Pt(S0,M0),a0=!k&&H0.hold>0,Q=k?.96+.106*kU(.59*S+P.phase)+ze((e0-.71)*.095,.19):R+ze((e0-.23)*.65,.61);if(P.food){let G0=P.food,AU=Pt(G0.x-P.x,G0.z-P.z,G0.y-P.y),HU=G0.bottom?.59:G0.client?1.43:2.26;L=(G0.x-P.x)*HU/p.speed,X=(G0.z-P.z)*HU/p.speed,V=(G0.y-P.y)*HU/p.speed,Q=G0.bottom?Math.max(.13,Math.min(1.02,AU-.23*P.length)):Math.min(2.35,AU*HU/p.speed),G0.bottom&&AU<.79*P.length&&(V-=.31+.29*kU(S*4.9+P.phase),G0.until=Math.min(G0.until,S+1.72))}if(S>P.beats&&(!u||P.stroke>5&&P.stroke<5.68)){let G0=k?.21:u?3.2:v?1.29:.48;P.coast=S+G0*(.5+H0.rnd()),P.beats=P.coast+(.61+H0.rnd()*2.14)*(k?2:u?1.6:1)}if(v&&(Q*=.79),g){let G0=Math.min(1,2.16*P.alarm);if(!P.watch||S>=P.watch.until){let mU=2*s$*H0.rnd();P.watch={until:S+.48+1.55*H0.rnd(),x:vU(mU),z:kU(mU),raise:.116*(H0.rnd()-.5)}}let AU=C.radius*(.51-.39*G0),HU=(1-G0)*(P.sy+P.watch.raise)-.037*G0;L=C.x+AU*P.watch.x+.39*P.sx-P.x,X=C.z+.75*AU*P.watch.z-P.z,V=1.47*(-C.depth+HU-P.y),Q=Math.min(2.47,Pt(L,X,V)*6.8),L*=4.1,X*=4.1,V*=4.1}else if(h0>0){let G0=h0*(k?4.21:11)/J;L+=G0*W,V+=G0*(z+.45*U0),X+=G0*I0}let o0=0,s0=0,r0=0;for(let G0 of C.members){if(G0===P)continue;let AU=P.x-G0.x,HU=P.z-G0.z,mU=P.y-G0.y,QU=AU*AU+HU*HU+mU*mU;if(QU>3.5)continue;o0++,s0+=vU(G0.heading),r0+=kU(G0.heading);let yU=(g?1.19:1.78)*.5*(P.length+G0.length);if(QU<yU*yU){let de=(yU/Math.sqrt(QU+1e-4)-1)/P.length;L+=AU*de,V+=mU*de,X+=HU*de}}if(!g){if(o0){let G0=P.food?.08:a0?.19:.49;L+=G0*s0/o0,X+=G0*r0/o0}if(!k&&B)for(let G0 of B){let AU=P.x-G0.x,HU=P.z-G0.z,mU=P.y-G0.y,QU=AU*vU(G0.heading)+HU*kU(G0.heading),yU=ze(QU,.4*G0.length),de=AU-yU*vU(G0.heading),tt=HU-yU*kU(G0.heading),m_=mU-yU*kU(G0.pitch),Ka=Pt(de,m_,tt),f=G0.length*(QU>.12?1.08:.56);if(Ka>=f)continue;let w=1-Ka/f,Z=5.7*w/Math.max(.05,Ka);L+=de*Z,V+=m_*Z,X+=tt*Z,.72*w>.19&&P.alarm<=.19&&n.alerts++,P.alarm=Math.max(P.alarm,.72*w)}if(j)for(let G0 of l){let AU=P.x-G0.x,HU=P.z-G0.z,mU=P.y-G0.y,QU=Pt(AU,mU,HU),yU=G0.target?.89:.41;if(QU>yU)continue;let de=1-QU/yU,tt=9*de/Math.max(.01,QU);L+=AU*tt,V+=mU*tt,X+=HU*tt,P.alarm=Math.max(P.alarm,de)}if(Q=Math.max(0,Q)+P.alarm*(k?1.11:3.22),P.target){let G0=P.target,AU=Math.min(.41,Pt(G0.x-P.x,G0.z-P.z)/.85);L=5*(G0.x-P.x+AU*G0.speed*vU(G0.heading)),X=5*(G0.z-P.z+AU*G0.speed*kU(G0.heading)),V=6*(G0.y-P.y+AU*G0.speed*kU(G0.pitch)),Q=4.4}}let k0=g?.22:v?.48:.78,c0=E.x*k0,B0=E.z*k0,A0=(E.y||0)*k0,L0=k0/p.speed;L-=C.driftX*L0,X-=C.driftZ*L0,a0&&!P.food&&!P.target&&P.alarm<.18&&(Q=Math.min(1.35,Pt(L,V,X))),S<P.coast&&!P.target&&!g&&P.alarm<.07&&!P.food&&(Q*=k?.46:u?0:a0?.62:.08);let l0=kU(P.heading),F0=vU(P.heading),m0=P.length*.74+1.07*P.speed;if(a){let G0=P.x+F0*m0*.51,AU=P.z+l0*m0*.51,HU=k?1.56:.72;for(let mU of D){let QU=G0-mU.x,yU=AU-mU.z,de=QU*QU+yU*yU;if(de>HU*HU)continue;let tt=3.9*(1/Math.sqrt(.001+de)-1/HU);L+=QU*tt,X+=yU*tt}}let Y0=$0(P.x+F0*m0,P.z+l0*m0,S),M=g?.008:v||P.food?.bottom?.059:.27,P0=P.room?$0(P.x+F0*m0*.43,P.z+l0*m0*.43,S):Y0,y=-P.y+b0+M-Math.min(P0,Y0);if(y>0){let G0=$0(P.x+(F0+l0)*m0*.71,P.z+(l0-F0)*m0*.71,S),AU=$0(P.x+(F0-l0)*m0*.71,P.z+(l0+F0)*m0*.71,S),HU=ze(G0-AU,1.6),mU=Math.min(1,y/(k?.95:.24));V+=mU*(k?1.06:1.94),L+=mU*(l0*HU-F0*.72),X-=mU*(F0*HU+l0*.72),Q=Math.max(.84*mU,Q)}let T0=P.y>-(1.4+lt(U))?YU(U,P.x,P.z,S):0;u&&S>=P.nextBreath?(P.breathUntil===void 0&&P.y>=T0-.31*P.length&&(n.surfaceVisits++,P.breathUntil=S+37+27*s()),P.breathUntil!==void 0&&S>=P.breathUntil?(P.nextBreath=S+60*(19+7*s()),P.breathUntil=void 0):(V=3.2,Q=P.breathUntil?.18:1.23)):P.y>Math.min(0,T0)-.91&&(V-=1.62);let w0=(k?Math.min(1,.24+.83*P.speed/p.speed):1)*p.turn*(1+P.alarm+(P.target?.83:0)),KU=ze(zl(Yd(X,L)-P.heading)*(g?7:k?1.37:3.42),w0);P.angular+=(KU-P.angular)*-Math.expm1(-I*(g?13:k?2.51:3.6+1.45*p.turn)),P.heading=zl(P.heading+P.angular*I);let qU=P.breathUntil?.33+.14*vU(1.17*S):ze(Yd(V,Math.max(.12,Pt(L,X))),g?.96:k?.38:.75);P.pitch+=ze((qU-P.pitch)*(g?8:k?1.21:3),g?4.1:k?.29:1.73)*I,P.roll+=(ze(P.angular*(k?.293:.102),.42)-P.roll)*-Math.expm1(-I*(k?2:4));let aU=Fl(P,p,Q,I),Be=aU*vU(P.pitch),pe=P.x+vU(P.heading)*Be+c0*I,Q$=P.z+kU(P.heading)*Be+B0*I,Ia=$0(pe,Q$,S),Ie=P.y+kU(P.pitch)*aU+A0*I;if(P.breathUntil){let G0=T0-(.236-.029*vU(1.17*S))*P.length;Ie+=(G0-Ie)*-Math.expm1(-I*6)}Ia+Ie>b0-.008||Ia>=t0?(P.x=pe,P.z=Q$):(P.room&&($0(pe,P.z,S)+Ie>=b0?P.x=pe:$0(P.x,Q$,S)+Ie>=b0&&(P.z=Q$)),P.speed*=Math.exp(-3*I));let Oa=u?T0-.18*P.length:Math.min(0,T0)-.73;P.y=Math.max(-$0(P.x,P.z,S)+b0,Math.min(Oa,Ie)),El(P,S,n)}function K(P,p,I,S={x:0,z:0},G=0){let m=Math.ceil(P/.1),C=m>0?P/m:0;for(let E=0;E<m;E++){x+=C;for(let k of o){let u=k.members[0];if(!u)continue;ul(k,C,e),k.current=G$(U,u.x,u.z,Math.max(0,-u.y),x);let g=-Math.expm1(-C*.69);k.driftX=(k.driftX??k.current.x)*(1-g)+g*k.current.x,k.driftZ=(k.driftZ??k.current.z)*(1-g)+g*k.current.z}if(l)for(let k of l)YB(k,c.get("anthias"),x,e,n,s);A.update(C,x,S);for(let[k,u]of c)for(let g of u.all)O(g,Qe[k],C,x,I,G)}for(let[E,k]of c){let u=Qe[E],g=E==="shark"||E==="leopard";for(let v=0;v<k.all.length;v++){let j=k.all[v],$0=x>0?j.stroke:(j.phase+p*j.rate*2*s$)%(2*s$),t0=kU((x||p)*(2.9+j.rate*2.8)+j.phase);k.stroke.setX(v,$0),k.paddle&&rc($0,k.paddle.array.subarray(v*4,v*4+4)),k.headStroke&&k.headStroke.setX(v,x>0?j.headStroke:(j.headStroke+p*j.rate*2*s$*u.headFrequency/u.frequency)%(2*s$)),k.feeding.setX(v,Jl(j,x)),k.action.setXYZW(v,j.flex,ze(j.angular/u.turn,1),j.variation,t0),b.position.set(j.x,j.y,j.z),b.rotation.set(j.roll+.017*j.flex*vU($0),-j.heading+(g?0:.016*j.flex*kU($0)),j.pitch,"YZX"),b.scale.setScalar(j.length),b.updateMatrix(),k.mesh.setMatrixAt(v,b.matrix)}k.mesh.instanceMatrix.needsUpdate=!0,k.stroke.needsUpdate=!0,k.paddle&&(k.paddle.needsUpdate=!0),k.headStroke&&(k.headStroke.needsUpdate=!0),k.feeding.needsUpdate=!0,k.action.needsUpdate=!0}}return K(0,0),{update:K,events:n,dispose(){A.clear();for(let{mesh:P}of c.values())t.remove(P),P.dispose(),P.geometry.dispose(),P.customDepthMaterial?.dispose(),P.material.dispose();c.clear()}}}var yB=`
 attribute vec3 center,trajectory;
 attribute float size,strength,kind,seed,reach;
 uniform vec2 resolution,slope;
 uniform float t,vis,lamp,haze,eyeHeight,near,ambient;
 uniform vec3 waterTint,extinction;
 uniform sampler2D surface;
 varying vec2 q;
 varying vec4 info;
 varying vec2 extra;
 varying vec4 flake;
 void main(){
  if(strength<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec4 p=modelViewMatrix*vec4(center,1.);
  float d=length(p.xyz);
  float z=max(.05,-p.z);
  float alpha=strength*(1.-smoothstep(reach*.56,reach,d))*smoothstep(.06,.16,z);
  vec3 r=center-cameraPosition;
  float aperture=eyeHeight+near*(r.y-dot(slope,r.xz))/z;
  alpha*=kind>3.5 ? smoothstep(-.003,.007,aperture) : 1.-smoothstep(-.008,-.001,aperture);
  if(alpha<.001){gl_Position=vec4(2.,2.,2.,1.);return;}
  float beam=lamp*smoothstep(.895,.992,z/max(.01,d))/(1.+d*d*.17);
  float diameter=resolution.y*projectionMatrix[1][1]*.5*size/z;
  float blur=resolution.y*.0024*max(0.,1./z-1.12);
  float spin=seed*47.+t*(seed-.47)*1.74;
  if(kind<.5){
   // A fragment often covers less than one pixel. Spread its light over a
   // soft footprint, with additional defocus near the mask.
   float solid=diameter;
   float coc=resolution.y*.0045*max(0.,1./z-.86);
   diameter=sqrt(solid*solid+6.4+coc*coc);
   float coverage=solid/diameter;
   float focus=coverage*smoothstep(.18,.76,z);
   spin*=.54;
   float face=.5+.5*sin(spin+seed*23.);
   vec2 sky=(center.xz-vec2(.38,-.35)*center.y)*.093+vec2(.012,-.008)*t;
   vec2 shade=texture2D(surface,sky).gb;
   float shaft=smoothstep(.34,.78,dot(shade,vec2(.72,.28)));
   float forward=max(0.,dot(r,vec3(.3375,.8882,-.3108))/d);
   float scatter=ambient*(.84+1.14*shaft+1.76*pow(forward,4.));
   float pigment=fract(seed*17.27);
   vec3 matter=mix(vec3(.45,.52,.42),vec3(1.,.99,.89),pigment);
   if(pigment<.14) matter=vec3(.063,.094,.079);
   // Light reaching the mask depends on both the illumination depth
   // and the travel back through the site's coloured water.
   vec3 transmission=exp(-extinction*d/vis);
   vec3 lit=matter*scatter*exp(min(0.,center.y)*vec3(.081,.021,.013));
   lit+=beam*(matter*.86+vec3(.24,.3,.32))*(1.+haze);
   flake=vec4(mix(waterTint,lit,transmission),focus);
   // Slowly rotating platelets catch the light. Use coherent patches of
   // detritus within a parcel to avoid a uniform veil across the view.
   vec2 parcel=texture2D(surface,center.xy*.092+center.z*.057-t*vec2(.004,.002)).gb;
   float floc=.62+.77*smoothstep(.22,.76,dot(parcel,vec2(.63,.37)));
   float profile=coverage*(1.35-.44*coverage)*(.62+.59*face);
   alpha*=profile*floc*(1.16+.36*shaft+.48*beam+.24*forward);
  }else if(kind>3.5){
   // Drag falling droplets along their projected trajectory. Never stretch
   // a jet that's pointing at the viewer, even in the middle of a roll.
   vec3 delta=mat3(viewMatrix)*trajectory;
   vec2 motion=delta.xy+p.xy*delta.z/z;
   float len=length(motion);
   float exposure=min(size*2.6,len*.004);
   float solid=diameter;
   diameter=sqrt(solid*solid+3.2+.87*blur*blur);
   float focus=solid/diameter;
   alpha*=focus;
   spin=atan(motion.y,motion.x+.0001);
   flake=vec4(p.xyz/d,1.+exposure*focus/size);
   diameter*=flake.w;
  }else if(kind>2.5){
   float solid=diameter;
   diameter=max(2.55,diameter+blur);
   alpha*=clamp(solid/diameter,.08,1.)*(.64+beam*1.48+haze*.5);
  }else if(kind<1.5){
   // Fresh exhaust is too close to focus. Spread small bubbles instead
   // of drawing a crisp ring at the minimum visible diameter.
   float solid=diameter;
   float spread=sqrt(4.+2.31*blur*blur);
   diameter+=spread;
   float focus=solid/diameter;
   flake=vec4(p.xyz/d,focus);
   alpha*=sqrt(focus)*(.87+.12*focus);
  }
  alpha*=exp(-d*1.83/vis);
  q=position.xy;
  extra=vec2(cos(spin),sin(spin));
  info=vec4(alpha,kind,seed,z);
  gl_Position=projectionMatrix*p;
  gl_Position.xy+=q*min(diameter,resolution.y*1.6)/resolution*gl_Position.w;
  if(alpha<.001)gl_Position=vec4(2.,2.,2.,1.);
 }`,zB=`
 uniform sampler2D depthMap,waveDepth,surface;
 uniform vec2 resolution;
 uniform float near,far,ambient,t,lamp,wetGain;
 uniform vec3 waterTint;
 varying vec2 q,extra;
 varying vec4 info;
 varying vec4 flake;
 void main(){
  float typ=info.y,s=info.z,alpha=info.x;
  vec2 uv=gl_FragCoord.xy/resolution;
  float z=min(texture2D(depthMap,uv).x,texture2D(waveDepth,uv).x);
  float dz=near*far/(far-z*(far-near))-info.w;
  vec2 u=vec2(dot(q,extra),dot(q,vec2(-extra.y,extra.x)));
  vec3 color;
  if(typ<.5){
   // Thin strands and torn leaflets resolve progressively as they move
   // into focus. Closer to the eye the aperture dominates the silhouette.
   float f=.13+.87*flake.w;
   u.x+=f*u.y*(.38*u.y+.21)*(s*2.-1.);
   u.x*=1.+f*(.3+3.2*s*s*s);
   float shape=length(u)+f*(u.y*.17*sin(s*24.)+.13*sin(u.y*7.+s*12.)*cos(5.*u.x));
   float core=.14+.4*f;
   alpha*=(1.-smoothstep(core,1.,shape))*smoothstep(.0,.03,dz);
   color=flake.rgb;
  }else if(typ>3.5){
   u.y*=flake.w;
   u.y*=1.+u.x*.37*(s-.5);
   float r=length(u);
   // A falling bead lenses the dark sea and the bright sky into a moving
   // crescent. Keep a clear centre when projected against a cloud.
   vec2 gravity=vec2(viewMatrix[1].xy);
   float l=dot(q,gravity)+.37*r-.22;
   float glint=exp(-42.*(l-.22)*(l-.22))*smoothstep(.23,.73,r);
   vec3 shadow=mix(waterTint*.51,vec3(.48,.69,.83),smoothstep(-.41,.22,l));
   color=shadow+glint*vec3(.87,.86,.78);
   alpha*=(1.-smoothstep(.39,.99,r))*smoothstep(.0,.009,dz)*(.15+.56*r+glint*.86+s*.12);
  }else if(typ>2.5){
   u.x*=1.+s*s*1.2*smoothstep(.23,.75,info.w);
   u.y+=u.x*u.x*(s-.5)*.48;
   float r=length(u);
   float focus=smoothstep(.23,.78,info.w);
   alpha*=1.-smoothstep(.04+.38*focus,.99,r);
   alpha*=smoothstep(0.,.024,dz);
   color=vec3(.83,.77,.54);
  }else if(typ<1.5){
   // Rising pockets flatten across gravity and look rounder from below.
   // A rolling normal samples a simple environment gradient. The bright
   // arc can pass across the silhouette when the viewer turns or rolls.
   vec3 ray=flake.xyz;
   float up=dot(ray,viewMatrix[1].xyz);
   float side=1.-up*up,focus=flake.w;
   float phase=91.*s+t*(8.+3.*s);
   float flutter=s*s*(.5+.5*side);
   float tilt=.51*flutter*sin(phase*.79);
   vec2 v=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*q;
   float squash=1.+side*s*(.63+.35*sin(phase));
   v.y*=squash;
   v.y+=flutter*v.x*v.x*(.48+.28*cos(phase*.6));
   v.x*=1.+v.y*.27*flutter*sin(phase*.45);
   vec2 ripples=texture2D(surface,v*.155+vec2(s*13.+t*.083,s+t*.17)).gb-.5;
   v+=ripples*flutter*vec2(.46,.37);
   float r=length(v);
   float width=max(.045,.42*(1.-focus));
   float edge=1.-smoothstep(.83-1.24*width,min(1.,.83+width),r);
   vec2 cap=v/.83+ripples*flutter*.93;
   vec3 right=normalize(cross(ray,vec3(0.,1.,0.)));
   vec3 top=cross(right,ray);
   vec3 n=normalize(right*cap.x+top*cap.y*squash-ray*sqrt(max(.005,1.-dot(cap,cap))));
   vec3 bounce=reflect(ray,n)*mat3(viewMatrix);
   float sky=smoothstep(.56-width,.79+width,bounce.y);
   float sun=max(0.,dot(bounce,vec3(.3375,.8882,-.3108)));
   float sparkle=pow(sun,42.)*focus;
   float torch=lamp*pow(max(0.,-ray.z),16.)*pow(max(0.,-dot(ray,n)),16.);
   vec3 water=waterTint*(.12+.88*smoothstep(-.88,.51,bounce.y));
   color=water+sky*vec3(.52,.73,.81)+sparkle*vec3(1.7,1.56,1.21)+torch*.84;
   float reflected=smoothstep(.52-width,.65+width,r);
   // A broken secondary glint where light reflects within the lower lip.
   float lip=exp(-abs(r-.49-.28*ripples.y)*23.)*smoothstep(.25,.85,-bounce.y);
   color+=vec3(.61,.74,.58)*lip;
   float shine=.065+reflected*.43+sky*.57+sparkle+torch*.43+lip*.72;
   alpha*=edge*shine*smoothstep(0.,.018,dz);
  }else{
   vec2 curl=texture2D(surface,u*.46+s*7.+t*.027).gb;
   float cloud=dot(q,q)+.47*(curl.x-.5)+.21*(curl.y-.5);
   alpha*=exp(-3.2*max(0.,cloud))*(1.-smoothstep(.55,.99,cloud))*smoothstep(-.16,.21,dz);
   color=mix(vec3(.19,.194,.137),vec3(.45,.418,.283),s);
  }
  if(alpha<.002)discard;
  if(typ<3.5)color*=wetGain;
  gl_FragColor=vec4(typ<.5?color:color*ambient,min(.96,alpha));
  #include <colorspace_fragment>
 }`;function er(t,U,e){let $=new Es;$.setIndex([0,1,2,2,3,0]),$.setAttribute("position",new R0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));for(let[s,c]of Object.entries(U)){let o=new Ae(c,s==="center"||s==="trajectory"?3:1);["center","size","strength","trajectory"].includes(s)&&o.setUsage(Ht),$.setAttribute(s,o)}$.instanceCount=e;let i={resolution:{value:new K0},t:{value:0},vis:{value:25},lamp:{value:0},ambient:{value:1},near:{value:.055},far:{value:110},depthMap:{value:null},waveDepth:{value:null},surface:{value:null},haze:{value:0},slope:{value:new K0},eyeHeight:{value:0},wetGain:{value:1},waterTint:{value:null},extinction:{value:null}},a=new MU({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:yB,fragmentShader:zB});a.defaultAttributeValues.trajectory=[0,0,0];let _=new j0($,a);return _.layers.set(1),_.frustumCulled=!1,_.onBeforeRender=(s,c,o)=>{s.getDrawingBufferSize(i.resolution.value);for(let n of["depthMap","waveDepth","near","far","surface","slope","eyeHeight","waterTint","extinction","wetGain"])i[n].value=o.userData.optics[n].value},t.add(_),_}var{sin:c$,cos:Ct,abs:hc,max:ni,min:vd,exp:yd}=Math,eh=1680,th=1400,zd=(t,U)=>t>U||t<-U?t-2*U*Math.floor((t+U)/(2*U)):t,Up=uU.reduce((t,U)=>t+U.a,0);function Ur(t,U,e,$,i){let a=t[U]*(1-e)+t[U+1]*e,_=t[U+7]*(1-e)+t[U+8]*e,s=t[U+49]*(1-e)+t[U+50]*e,c=t[U+56]*(1-e)+t[U+57]*e;return(a*(1-$)+_*$)*(1-i)+(s*(1-$)+c*$)*i}function $h(t,U,e=(a,_)=>sa(U,a,_),$,i){let a=cU(841),_=V0(U.particles??1,0,2),s=3*Math.round(1920*_),c=s+3*Math.round(2950*_),o=c+3*Math.round(2550*_),n=o+th,r=n+eh,d=new Float32Array(r*3),H=new Float32Array(r),h=new Float32Array(r),D=new Float32Array(r),A=new Float32Array(r),l=new Float32Array(r),T=new Float32Array(r),B=new Float32Array(r),b=new Float32Array(r),x=new Float32Array(r),O=new Float32Array(r),K=new Float32Array(343),P=new Float32Array(343),p=new Float32Array(343),I=new Float32Array(r),S=new Float32Array(r),G=new Float32Array(o),m;function C(){let t0=V0(U.particleDensity??1,0,3);if(m!==t0){m=t0;for(let[b0,W]of[[0,s],[s,c],[c,o]]){let z=b0+Math.round((W-b0)*t0/3);h.set(G.subarray(b0,z),b0),h.fill(0,z,W)}}}for(let t0=0;t0<r;t0++){let b0=A[t0]=a();if(t0<o){let W=l[t0]=t0<s?1.55:t0<c?4.6:11.5,z=t0*3;t0%13>8&&l[t0-1]===W?(d[z]=d[z-3]+W*(a()-.5)*.13,d[z+1]=d[z-2]+W*(a()-.5)*.047,d[z+2]=d[z-1]+W*(a()-.5)*.12):(d[z]=U.spawn.x+W*(2*a()-1),d[z+1]=-U.spawn.depth+W*(2*a()-1),d[z+2]=U.spawn.z+W*(2*a()-1)),H[t0]=(.0022+.0029*a()+.0057*a()**5)*(t0<s?1:t0<c?1.91:2.87),G[t0]=.42+.38*a()**2}else t0<n?(D[t0]=t0%5===0?2:3,l[t0]=10):(D[t0]=1,l[t0]=8,B[t0]=.0011+.005*b0*b0+.012*b0**8)}C();let E=er(t,{center:d,size:H,strength:h,kind:D,seed:A,reach:l},r),k=E.material.uniforms,u=0,g=0,v=0,j=0,$0=0;return(t0,b0,W,z,I0,J,U0,N=!1)=>{let _0=W.eyeY??-W.depth,d0=W.bodyYaw??W.yaw,h0=W.bodyPitch??W.pitch,H0=c$(d0),R=-Ct(d0),g0=J&&W.kick||0,n0=W.x-H0*1.23*Ct(h0),x0=W.z-R*1.23*Ct(h0),S0=-W.depth-.14-1.23*c$(h0),M0=J&&W.speed||0;C(),k.t.value=b0,k.vis.value=t$(U,W.depth),k.lamp.value=N?1:0,k.ambient.value=yd(-W.depth*.045)*(1-.46*Re(U)),E.visible=_0<YU(U,W.x,W.z,b0)+.12;let X0=J&&W.submerged!==!1&&W.exhale||0,L=J&&W.ventRate||0;for(u+=t0*(X0+L)*396;u>=1;){u--;let Q=n+v++%eh,o0=3*Q,s0=a()*(X0+L)<L,r0=s0||a()<.5+.28*c$(b0*12.8+.7*c$(b0*5))?-1:1,k0=c$(22*b0+r0*2.1+Ct(b0*9.7)),c0=s0?d0:W.yaw,B0=s0?-.15:.127+.062*a()+.022*k0,A0=r0*(s0?.25:.079+.046*a()),L0=c$(c0),l0=-Ct(c0);d[o0]=W.x+L0*B0-l0*A0,d[o0+1]=_0-(s0?.18:.105)+.028*(a()-.5),d[o0+2]=W.z+l0*B0+L0*A0;let F0=r0*(.18+.28*a()+.115*k0),m0=.17*Ct(12.1*b0-r0)-.037;b[Q]=-l0*F0+.38*W.vx+L0*m0,O[Q]=L0*F0+.38*W.vz+l0*m0,x[Q]=.1+a()*.21+.065*k0,S[Q]=W.depth,T[Q]=.001}if(g0>.005&&W.clearance<3.4){let Q=(W.kickPhase??0)<.5?-1:1,o0=n0-R*.19*Q,s0=x0+H0*.19*Q,r0=-e(o0,s0),k0=S0-r0,c0=i?i(o0,s0):+(bt(U,o0,s0)+r0<.2);if(k0<1.34&&k0>-.55&&c0>0){let B0=V0((1.34-k0)/.98,0,1);for(t0>0&&$?.(o0,s0,-H0,-R,g0*B0,t0),g+=t0*410*g0*B0*c0;g>=1;){g--;let A0=o+j++%th,L0=3*A0,l0=A[A0],F0=o0+.48*(a()-.5),m0=s0+.48*(a()-.5);if(I[A0]=-e(F0,m0),hc(I[A0]-r0)>.29){T[A0]=h[A0]=0;continue}d[L0]=F0,d[L0+1]=I[A0]+.025+.055*a(),d[L0+2]=m0;let Y0=(a()-.5)*1.37+Q*.18,M=(.13+.76*a())*B0;b[A0]=-H0*M-R*Y0,O[A0]=-R*M+H0*Y0,x[A0]=(.44+1.04*l0)*(.65+.35*g0)*B0,T[A0]=.001}}}let X=0;if(t0>0){let Q=0;for(let o0=-12;o0<=12;o0+=4)for(let s0=-12;s0<=12;s0+=4)for(let r0=-12;r0<=12;r0+=4){let k0=G$(U,W.x+r0,W.z+o0,ni(0,-_0-s0),b0);K[Q]=k0.x,P[Q]=k0.y||0,p[Q++]=k0.z}}let V=-Up*e$(U),e0=yd(-2.7*t0),a0=$0++%9;for(let Q=0;Q<r;Q++){if(Q<o?!h[Q]:!T[Q])continue;let o0=Q*3,s0=A[Q],r0=d[o0],k0=d[o0+1],c0=d[o0+2],B0=z.x,A0=z.y||0,L0=z.z;if(Q>=s){let F0=V0(3+(r0-W.x)*.25,0,5.9999),m0=V0(3+(k0-_0)*.25,0,5.9999),Y0=V0(3+(c0-W.z)*.25,0,5.9999),M=F0|0,P0=m0|0,y=Y0|0,i0=M+P0*7+y*49,T0=F0-M,p0=m0-P0,w0=Y0-y;B0=Ur(K,i0,T0,p0,w0),A0=Ur(P,i0,T0,p0,w0),L0=Ur(p,i0,T0,p0,w0)}if(Q<o){let F0=c$(b0*.85+c0*.69+k0*.51+r0*.31),m0=l[Q];if((M0>.04||g0>.02)&&hc(k0-_0)<2.3&&hc(r0-W.x)<2.5&&hc(c0-W.z)<2.5){let Y0=r0-W.x,M=k0-_0+.25,P0=c0-W.z,y=ni(0,1-(Y0*Y0+M*M+P0*P0)/.84)*M0*4*t0,i0=r0-n0,T0=k0-S0,p0=c0-x0,w0=ni(0,1-(i0*i0+T0*T0+p0*p0)/1.08)*g0*3.7*t0;b[Q]+=y*Y0+w0*(i0-H0*.82),x[Q]+=y*M+w0*(T0-.34),O[Q]+=y*P0+w0*(p0-R*.82)}b[Q]*=e0,x[Q]*=e0,O[Q]*=e0,d[o0]=W.x+zd(r0-W.x+t0*(B0+.017*F0+b[Q]),m0),d[o0+1]=_0+zd(k0-_0+t0*(A0+.026*F0-.009*s0+x[Q]),m0),d[o0+2]=W.z+zd(c0-W.z+t0*(L0+.019*Ct(b0*.48+r0*.92)+O[Q]),m0);continue}let l0=T[Q]+=t0;if(D[Q]===1){let F0=l0*(6+5*s0)+Q,m0=.037+.099*s0*s0;d[o0]+=t0*(B0+b[Q]+m0*c$(F0)),d[o0+2]+=t0*(L0+O[Q]+m0*Ct(F0*.87)),d[o0+1]+=t0*(A0+x[Q]+.187+.199*s0+.047*Ct(F0*.39)),b[Q]*=e0,O[Q]*=e0,x[Q]*=e0,H[Q]=B[Q]*Math.cbrt((10+S[Q])/(10+ni(0,-k0))),h[Q]=V0(1.2-l0*.163,0,.94),d[o0+1]>=V&&d[o0+1]>=YU(U,d[o0],d[o0+2],b0)&&(h[Q]=0)}else{let F0=D[Q]===2,m0=F0?.029+.049*s0:.071+.166*s0,Y0=yd(-t0*(F0?.98:1.62));d[o0]+=t0*(B0+b[Q]+.077*c$(l0*1.4+Q)),d[o0+2]+=t0*(L0+O[Q]+.074*Ct(l0*1.7+Q)),d[o0+1]+=t0*(x[Q]-m0),b[Q]*=Y0,x[Q]*=Y0,O[Q]*=Y0,Q%9===a0&&(I[Q]=-e(d[o0],d[o0+2]));let M=V0((d[o0+1]-I[Q])/.085,0,1);if(F0){H[Q]=(.26+.73*s0)*vd(1.68,.21+l0*.86),h[Q]=M*.29*ni(0,1-l0/14)**1.5;let P0=(W.x-r0)**2+(_0-k0)**2+(W.z-c0)**2;X+=h[Q]*ni(0,1-P0/2.9)*.042}else H[Q]=.0035+.009*s0*s0,h[Q]=M*.79*ni(0,1-l0/5)}h[Q]<=0&&(T[Q]=0,h[Q]=0)}for(let Q of["center","size","strength"])E.geometry.attributes[Q].needsUpdate=!0;return k.haze.value=vd(1,X),vd(1,X)}}var l_=new F;function Ut(t,U,e,$,i,a){let _=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;l_.copy(U),l_[$]=0,l_.normalize();let o=.5*_/(_+s),n=1-l_.angleTo(t)/c;return Math.sign(l_[e])===1?n*o:s/(_+s)+o+o*(1-n)}var Ac=class extends dt{constructor(U=1,e=1,$=1,i=2,a=.1){if(i=i*2+1,a=Math.min(U/2,e/2,$/2,a),super(1,1,1,i,i,i),i===1)return;let _=this.toNonIndexed();this.index=null,this.attributes.position=_.attributes.position,this.attributes.normal=_.attributes.normal,this.attributes.uv=_.attributes.uv;let s=new F,c=new F,o=new F(U,e,$).divideScalar(2).subScalar(a),n=this.attributes.position.array,r=this.attributes.normal.array,d=this.attributes.uv.array,H=n.length/6,h=new F,D=.5/i;for(let A=0,l=0;A<n.length;A+=3,l+=2)switch(s.fromArray(n,A),c.copy(s),c.x-=Math.sign(c.x)*D,c.y-=Math.sign(c.y)*D,c.z-=Math.sign(c.z)*D,c.normalize(),n[A+0]=o.x*Math.sign(s.x)+c.x*a,n[A+1]=o.y*Math.sign(s.y)+c.y*a,n[A+2]=o.z*Math.sign(s.z)+c.z*a,r[A+0]=c.x,r[A+1]=c.y,r[A+2]=c.z,Math.floor(A/H)){case 0:h.set(1,0,0),d[l+0]=Ut(h,c,"z","y",a,$),d[l+1]=1-Ut(h,c,"y","z",a,e);break;case 1:h.set(-1,0,0),d[l+0]=1-Ut(h,c,"z","y",a,$),d[l+1]=1-Ut(h,c,"y","z",a,e);break;case 2:h.set(0,1,0),d[l+0]=1-Ut(h,c,"x","z",a,U),d[l+1]=Ut(h,c,"z","x",a,$);break;case 3:h.set(0,-1,0),d[l+0]=1-Ut(h,c,"x","z",a,U),d[l+1]=1-Ut(h,c,"z","x",a,$);break;case 4:h.set(0,0,1),d[l+0]=1-Ut(h,c,"x","y",a,U),d[l+1]=1-Ut(h,c,"y","x",a,e);break;case 5:h.set(0,0,-1),d[l+0]=Ut(h,c,"x","y",a,U),d[l+1]=1-Ut(h,c,"y","x",a,e);break}}};function tr(){let t=new SU;t.name="North Sulawesi horizon";let U=cU(17701),e=[],$=[],i=[],{cos:a,sin:_,PI:s,exp:c}=Math,o=(h,D,A,l)=>(e.push(A*_(h),D,-A*a(h)),$.push(...l),e.length/3-1);function n(h,D,A,l,T){let B=O=>T(O)+.077*_(129*O+1.8)+.038*_(322*O)+.091*a(61*O),b=l===1?12:7,x;for(let O=0;O<=A;O++){let K=h+(D-h)*O/A,P=B(K),p=_(K*51)*a(K*13.3)+.45*a(K*97),I=l===1?74+a(K*9.1)+3.2*_(K*7.8):l===3?84.5+1.4*a(K*6.7):93+1.4*_(K*11.5),S=e.length/3;for(let k=0;k<=b;k++){let u=k/b,g=(P+.29)*u-.29,v=I+u*(l?4.72:7.3)+p*(.7+u*.62),j=l&&k===b?U()*.26:0,$0=o(K,g+j,v,[l,u,p]);k&&O&&i.push(x+k-1,x+k,$0,$0,$0-1,x+k-1)}if(x=S,l!==1||O%3||P<1.38||U()>.3+.24*_(K*22.4))continue;let G=I+3.93,m=(U()-.5)*.011,C=P+.18+U()*1.48,E=o(K-96e-5,P-.63,G,[2,0,.28]);o(K+96e-5,P-.63,G,[2,0,.33]),o(K+m-67e-5,C,G,[2,0,.78]),o(K+m+67e-5,C,G,[2,0,.69]),i.push(E,E+1,E+2,E+2,E+1,E+3);for(let k=0;k<10;k++){let u=(.47+.6*U())/G,g=k*2*s/10,v=.13+U()*.77,j=K+m,$0=o(j,C,G,[2,1,.57]),t0=j+a(g)*u,b0=(j+t0)*.5;o(b0,C+v*.46+.08,G+_(g)*u*41,[2,1,U()]),o(b0,C+v*.46-.166,G+_(g)*u*41,[2,1,U()]),o(t0,C-.46+U()*.42,G+_(g)*u*74,[2,1,.56]),i.push($0,$0+1,$0+2,$0+1,$0+2,$0+3)}}}n(-.9,2.45,570,0,h=>-.69+3.6*c(-((h-.25)**2)*3)+18.6*c(-5.2*Math.abs(h-.907)**1.66)+5.8*c(-((h-1.55)**2)*5.8)+.47*_(h*18.2)+.32*a(h*31.31)),n(-.44,1.98,810,1,h=>-.48+3.33*c(-((h-.61)**2)*3.62)+2.35*c(-((h-1.28)**2)*6.75)+.3*_(24.6*h)+.275*a(11.6*h)+.17*_(8*h)),n(-2.93,-.72,386,0,h=>-.47+6.81*c(-((h+1.58)**2)*2.8)+.647*_(10.37*h)+.45*_(19*h)),n(-2.61,-1.37,405,1,h=>-.61+3.74*c(-((h+2.1)**2)*9)+.22*_(h*19)+.21*a(18.81*h)),n(-.39,2.19,536,3,h=>-.91+5.38*c(-((h-.27)**2)*7.92)+2.44*c(-((h-.9)**2)*5.31)+6.84*c(-((h-1.42)**2)*8.17)+.56*_(19.1*h)+.35*_(28.5*h)+.77*a(10.8*h));let r=new eU;r.setAttribute("position",new R0(e,3)),r.setAttribute("shade",new R0($,3)),r.setIndex(i);let d=new MU({side:dU,uniforms:{storm:{value:0}},vertexShader:`
    attribute vec3 shade;
    varying vec3 params,pt;
    void main(){
      params=shade;
      pt=position;
      vec3 far=position;
      // Bearer-relative horizon, with reduced parallax from head motion.
      far.xz+=cameraPosition.xz*.921;
      gl_Position=projectionMatrix*viewMatrix*vec4(far,1.);
    }
  `,fragmentShader:`
    uniform float storm;
    varying vec3 params,pt;
    float h(vec2 p){return fract(sin(dot(p,vec2(43.31,17.927)))*7946.2);}
    float n(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.)),f.x),f.y);
    }
    void main(){
      float along=atan(pt.x,-pt.z)*83.;
      vec2 q=vec2(along,pt.y);
      vec3 air=mix(vec3(.66,.84,.94),vec3(.25,.31,.35),storm);
      float haze=.0;
      vec3 c;
      if(params.x<.5){
        vec2 v=q*vec2(.74,.21);
        v.x+=1.31*sin(q.y*.17)*sin(q.x*.251);
        float fold=.62+.22*params.z+.38*n(v*1.36)+.261*n(v*3.76)+.164*n(v*15.);
        c=mix(vec3(.055,.129,.109),vec3(.099,.176,.195),params.y)*fold;
        haze=.279+.257*(1.-params.y)+.348*storm;
        float mist=n(q*vec2(.16,.6))*.66+n(q*.61)*.24+n(q*1.842)*.1;
        haze+=smoothstep(.398,.752,mist)*smoothstep(8.,15.,pt.y)*.214;
      }else{
        float canopy=.69*n(q*2.35)+.24*n(q*5.7)+.19*n(q*10.);
        float bush=.38*n(q*.87)+.471*canopy+.15*n(q*24.);
        c=mix(vec3(.014,.052,.031),vec3(.157,.264,.092),smoothstep(.4,.77,bush));
        c*=.73+.32*params.y+.18*params.z+.17*canopy;
        float shore=smoothstep(.31,.53,n(q*.23)+.13*n(q*.37))*(1.-smoothstep(.07,.31,pt.y+.15*canopy));
        c=mix(c,vec3(.56,.473,.334),shore);
        if(params.x>1.5&&params.x<2.5)c=vec3(.031,.082,.043)*(.53+.8*params.z);
        haze=.087+.51*storm;
        if(params.x>2.5){
          c=c*.74+vec3(.026,.043,.051);
          haze+=.145+.117*(1.-params.y);
        }
      }
      c*=1.-.72*storm;
      gl_FragColor=vec4(mix(c,air,clamp(haze,0.,.916)),1.);
    }
  `}),H=new j0(r,d);return H.onBeforeRender=(h,D,A)=>{d.uniforms.storm.value=A.userData.optics?.storm.value||0},H.frustumCulled=!1,t.add(H),t}var{PI:Ge,sin:o$,cos:bc}=Math,et=(t,U,e)=>new F(t,U,e),De=14802894,b_=10332579,PU=11384245,VU=1647658,Xe=2503225,A_=1922677,Dc=1587538,Ha=14636838,di=15774516,g$=11903356,F$=10976083;function $r(){let t=[],U=[],e=[],$=[],i=[],a=et(0,0,0),_=et(0,0,0),s=new C0,c=new sU,o=new v0,n=new dt,r=et(0,1,0),d=new Map;function H(O,K,P,p){t.push(O.x,O.y,O.z),U.push(K.x,K.y,K.z),e.push(P.r,P.g,P.b),$.push(p)}function h(O,K,P=0,p=[0,0,0],I=[1,1,1],S){c.position.fromArray(p),c.scale.fromArray(I),S?.isQuaternion?c.quaternion.copy(S):c.rotation.set(...S||[0,0,0]),c.updateMatrix(),o.getNormalMatrix(c.matrix);let G=$.length,m=O.attributes;s.set(K);for(let C=0;C<m.position.count;C++)a.fromBufferAttribute(m.position,C).applyMatrix4(c.matrix),_.fromBufferAttribute(m.normal,C).applyNormalMatrix(o),H(a,_,s,P);if(O.index)for(let C of O.index.array)i.push(C+G);else for(let C=0;C<m.position.count;C++)i.push(C+G)}function D(O,K,P,p,I,S=0){let G=$.length,m=et(...O),C=et(...K),E=et(...P),k=et(...p);qt.getNormal(m,C,E,_),s.set(I);for(let u of[m,C,E,k])H(u,_,s,S);i.push(G,G+1,G+2,G+2,G+3,G)}function A(O,K,P,p=0,I=0,S){I?h(new Ac(...K,1,I),P,p,O,[1,1,1],S):h(n,P,p,O,K,S)}function l(O,K,P,p=PU,I=2,S=10,G=P){let m=et(...K).sub(et(...O)),C=m.length();if(C<1e-4)return;d.has(S)||d.set(S,new ei(1,1,1,S));let E=P===G?d.get(S):new ei(G/P,1,1,S);h(E,p,I,et(...O).lerp(et(...K),.5).toArray(),[P,C,P],new Ue().setFromUnitVectors(r,m.normalize()))}function T(O,K,P=PU,p=2,I=4,S=8){let G=new e_(O.map(m=>et(...m)));h(new Fs(G,I*(O.length-1),K,S),P,p)}function B(O,K,P,p=PU,I=2,S=[0,0,0],G=32){h(new $i(K,P,8,G),p,I,O,[1,1,1],S)}function b(O,K,P,p=0){h(new vi(1,16,10),P,p,O,K)}function x(){let O=new eU;for(let[K,P]of Object.entries({position:t,normal:U,color:e,finish:$}))O.setAttribute(K,new R0(P,K==="finish"?1:3));return O.setIndex(i),O}return{add:h,quad:D,box:A,rod:l,tube:T,ring:B,ball:b,geometry:x}}var h_=[[-5.6,.05],[-5.15,.55],[-4.6,.96],[-3.9,1.27],[-3.1,1.46],[-2.15,1.55],[-1.8,1.55],[.45,1.55],[1.85,1.55],[2.48,1.55],[3.4,1.55],[3.8,1.55],[4.2,1.52]];function ep({quad:t,box:U,rod:e,ring:$,tube:i},a){let _=[[-.57,.01,2370867],[-.37,.64,2504510],[-.22,.84,3488832],[-.06,.9,1521998],[.1,.94,A_],[.145,.951,De],[.56,.992,A_],[.625,.996,De],[.72,1]];for(let s=1;s<h_.length;s++){let[c,o]=h_[s-1],[n,r]=h_[s];t([-o,.72,c],[-r,.72,n],[r,.72,n],[o,.72,c],s<6?De:4274482),t([-o*.01,-.57,c],[o*.01,-.57,c],[r*.01,-.57,n],[-r*.01,-.57,n],2370867);for(let d of[-1,1]){for(let b=1;b<_.length;b++){let[x,O,K]=_[b-1],[P,p]=_[b];t([d*o*O,x,c],[d*r*O,x,n],[d*r*p,P,n],[d*o*p,P,c],K)}let H=d*o,h=d*r;if(e([H,.675,c],[h,.675,n],.029,Xe,3),s===10&&d===1)continue;let D=b=>1.18+Math.max(0,-b-2)*.105,A=D(c),l=D(n),T=d*Math.max(0,o-.18),B=d*Math.max(0,r-.18);t([H,.72,c],[h,.72,n],[h,l,n],[H,A,c],De),t([T,.72,c],[B,.72,n],[B,l,n],[T,A,c],b_),t([H,A,c],[h,l,n],[B,l,n],[T,A,c],F$,1),s===11&&d===1&&t([H,.72,c],[H,A,c],[T,A,c],[T,.72,c],De),s===9&&d===1&&t([h,.72,n],[h,l,n],[B,l,n],[B,.72,n],De),e([H,A-.04,c],[h,l-.04,n],.035,A_,0),e([H,A-.155,c],[h,l-.155,n],.017,3376524,0),e([T,A,c],[B,l,n],.025,F$,1),c>=-2.15&&(e([H,1.16,c],[h,1.16,n],.033,VU,3),U([d*1.342,.921,c+.085],[.066,.4,.058],De,0,.011))}}for(let[s,c]of[h_[0],h_.at(-1)])for(let o=1;o<_.length;o++){let[n,r,d]=_[o-1],[H,h]=_[o];t([-c*r,n,s],[c*r,n,s],[c*h,H,s],[-c*h,H,s],d)}U([0,1.095,-5.61],[.105,.827,.069],A_,0,.023),U([0,.95,4.125],[3.03,.46,.15],De,0,.024),U([0,1.188,4.125],[3.04,.045,.17],F$,1,.016),U([0,.782,3.97],[2.76,.145,.24],b_,0,.022);for(let s=-10;s<=10;s++){let c=.128*s,o=-1.7+4.85*a();for(let[n,r]of[[-2.15,o],[o,4.06]]){let d=new C0(F$).multiplyScalar(.78+a()*.41);U([c,.713,(n+r)/2],[.124,.023,r-n-.005],d,1,.003);for(let H of[n+.054,r-.054])e([c,.724,H],[c,.7252,H],.0075,4797993,0,7)}}for(let s of[-.93,1.91]){U([0,.727,s],[.76,.006,.57],VU,3);for(let c=-2;c<=2;c++)U([c*.146,.731,s],[.142,.007,.545],11042905,1);for(let c of[-.263,.263])U([c,.738,s],[.068,.013,.119],PU,2,.004),e([c,.744,s-.044],[c,.744,s+.044],.016,VU,3),$([c,.747,s],.021,.004,PU,2,[Ge/2,0,0],12)}for(let s of[-1,1])for(let c of[-2.65,-1.29,.52,2.17,3.8]){if(s===1&&c===.52)continue;let o=1.437*s,n=c<-2.15?1.246:1.184;U([o,n,c],[.096,.016,.223],PU,2,.005);for(let r of[-1,1])e([o,n,c+r*.05],[o,n+.064,c+r*.072],.014);e([o,n+.064,c-.15],[o,n+.064,c+.15],.016)}for(let s=0;s<8;s++)$([-.34,.75+s*.012,-3.88],.235+s%3*.037,.016,g$,4,[Ge/2,0,0]);i([[-.5,.846,-3.71],[-.57,.85,-4],[-.47,.766,-4.3],[-.18,.805,-4.5],[0,1.58,-5.55],[0,.48,-5.76]],.016,g$,4)}function tp({box:t,tube:U,rod:e,ring:$}){t([1.365,1.181,1.15],[.37,.064,1.4],F$,1,.016),t([1.365,1.22,1.15],[.37,.04,1.4],1923164,3,.017);for(let i of[.48,1.82])t([1.365,1.221,i],[.374,.042,.056],di,3,.006);for(let i of[.57,1.73])U([[1.315,.77,i],[1.22,.895,i],[1.215,1.02,i],[1.215,1.153,i]],.015),e([1.186,1.15,i],[1.19,1.15,i],.012);t([1.3,.725,2.94],[.5,.016,.915],VU,3,.007);for(let i of[2.515,3.365])t([1.3,.737,i],[.5,.011,.049],di,3,.004);for(let i=0;i<6;i++)t([1.12+i*.075,.737,2.94],[.026,.009,.76],4674386,3,.003);for(let i of[-1,1]){let a=2.94+i*.366;e([1.77,-1.11,a],[1.77,1.472,a],.025,PU,2,16);for(let _ of[.31,.67])e([1.47,_,a],[1.77,_,a],.022);U([[1.77,1.47,a],[1.75,1.565,a],[1.65,1.619,a],[1.51,1.608,a],[1.43,1.554,a],[1.403,1.466,a],[1.4,1.19,a+i*.122]],.025,PU,2,5,12);for(let _ of[.709,1.146])e([1.77,_,a],[1.77,_+.049,a],.032,PU),e([1.74,_+.023,a],[1.805,_+.023,a],.013,PU,2,6);e([1.77,1.194,a],[1.77,1.46,a],.027,di,3,16);for(let _=0;_<10;_++)$([1.77,1.207+.025*_,a],.024,.004,9857332,3,[Ge/2,0,0],12)}for(let i=0;i<7;i++){let a=.688-i*.287;t([1.77,a,2.94],[.141,.05,.736],PU,2,.01);for(let _ of[1.73,1.77,1.81])t([_,a+.026,2.94],[.028,.012,.638],VU,3,.005);t([1.842,a,2.94],[.011,.045,.513],i%2===0?di:Xe,3)}}function $p({box:t,rod:U,ball:e,quad:$}){for(let i of[-.56,.56]){t([i,1.1,4.25],[.342,.21,.36],Xe,3,.037),t([i,1.17,4.52],[.62,.674,.686],3556688,5,.153),t([i,1.098,4.52],[.635,.116,.7],Dc,0,.05),t([i,1.058,4.52],[.64,.028,.704],10396576,2,.013);for(let a=0;a<5;a++)t([i,1.237+.032*a,4.184],[.27,.012,.023],VU,3);U([i,.89,4.51],[i,-.56,4.53],.19,3490123,0,14,.088),t([i,-.28,4.59],[.29,.025,.49],3030084,0,.012),e([i,-.61,4.56],[.083,.094,.24],3359821,5),U([i,-.61,4.67],[i,-.61,4.821],.059,PU);for(let a=0;a<3;a++){let _=(s,c,o)=>[i+s*o$(2*Ge*a/3+c),-.61+s*bc(2*Ge*a/3+c),o];$(_(.04,0,4.75),_(.24,.1,4.71),_(.23,.75,4.8),_(.04,.67,4.8),PU,2)}}}function ip({rod:t,box:U,ball:e,tube:$,ring:i},a){for(let _ of[-1,1]){let c=_===1?.206:2.42,o=1.204*_;U([o,.889,(-1.93+c)*.5],[.31,.299,c- -1.93],b_,0,.021),U([o,1.042,(-1.93+c)*.5],[.321,.044,c- -1.93+.02],F$,1,.009),U([o,1.067,(-1.93+c)*.5],[.293,.013,c- -1.93-.065],Xe,3);for(let r of[-1.93+.08,c-.08])t([_*1.318,1.046,r],[_*1.318,1.58,r],.016),t([_*1.059,.872,r],[_*1.02,.872,r],.011);t([1.318*_,1.58,-1.93+.08],[1.318*_,1.58,c-.08],.017);let n=_===1?4:5;for(let r=0;r<n;r++){let d=1.226*_,H=-1.68+r*.466,h=new C0(11383988).multiplyScalar(.8+.18*a()),D=(T,B,b,x,O=2,K=b)=>t([d,T,H],[d,T+B,H],b,x,O,20,K);D(1.067,.08,.106,VU,3),D(1.12,.517,.092,h,5),e([d,1.633,H],[.092,.085,.092],h,5),D(1.613,.031,.094,r%3===1?di:5672826,0),D(1.709,.019,.041,PU),D(1.711,.087,.02,PU),t([d,1.774,H],[d,1.774,H+.08],.016,PU),t([d,1.774,H+.046],[d,1.774,H+.086],.034,Xe,3),t([d,1.774,H+.086],[d,1.774,H+.089],.014,PU);for(let T of[1.277,1.52])D(T,.034,.095,VU,3),U([d-_*.09,T+.017,H],[.018,.041,.065],PU,2,.004);if(r===0&&_===1||r===2||r===4)continue;let A=r===1?1864824:Ha;t([d+.02*_,1.774,H],[d-.106*_,1.774,H],.026,PU),U([1.102*_,1.386,H],[.083,.44,.282],VU,3,.038),U([1.047*_,1.368,H],[.033,.391,.13],Xe,4,.013);for(let T=0;T<8;T++)U([1.029*_,1.238+T*.035,H],[.013,.008,.098],VU,3);for(let T of[-1,1]){let B=H+.155*T;U([1.155*_,1.354,B],[.196,.377,.088],Xe,3,.034),$([[1.174*_,1.601,B],[1.124*_,1.665,B],[1.058*_,1.63,B],[1.05*_,1.424,H+.14*T]],.026,VU,3),U([1.047*_,1.33,B],[.028,.106,.063],A,4,.007),U([1.044*_,1.311,B],[.039,.029,.061],PU,2,.006)}for(let T of[-1,1]){let B=T===1?1.79:1.752;$([[1.12*_,B,H],[1.089*_,B+.023,H+.136*T],[1.076*_,1.62,H+.21*T],[1.081*_,1.124,H+.208*T],[1.056*_,1.11,H+.152*T],[1.069*_,1.25,H+.098*T]],.008,T===1?di:VU,3),t([1.105*_,1.25,H+.098*T],[1.034*_,1.25,H+.098*T],.039,Xe,3,16),t([1.034*_,1.25,H+.098*T],[1.03*_,1.25,H+.098*T],.028,T===1?di:PU,2,16)}let l=H+.086*_;$([[1.166*_,1.531,l],[1.131*_,1.67,l],[1.067*_,1.631,l],[1.049*_,1.477,l]],.016,VU,3);for(let T=0;T<13;T++){let B=1.455+.011*T,b=1.048+T*79e-5;t([_*b,B,l],[_*b,B+.007,l],.02,4211784,3,8)}U([1.05*_,1.431,l],[.035,.071,.051],Xe,3,.008),t([_*1.036,1.415,l],[_*1.026,1.415,l],.011,Ha,3)}}U([-1.213,1.21,.967],[.32,.29,.51],Ha,0,.039),U([-1.213,1.316,.967],[.328,.02,.52],VU,3,.01);for(let _ of[.814,1.12])U([-1.036,1.307,_],[.027,.063,.066],Xe,3,.008);U([-1.047,1.206,.967],[.01,.146,.047],De),U([-1.045,1.206,.967],[.011,.047,.146],De);for(let _=0;_<6;_++)i([-1.215,1.082+_*.021,1.925],.115+.022*o$(_*1.7),.011,g$,4,[Ge/2,0,0],20);$([[-1.313,1.19,1.96],[-1.263,1.17,2.196],[-1.257,1.188,2.27],[-1.473,1.268,2.28],[-1.554,1.2,2.23],[-1.589,.64,2.27]],.012,g$,4);for(let _ of[-1.51,.26,2.27]){let c=.62+.036*a();$([[-1.44,1.242,_],[-1.58,1.21,_],[-1.655,c+.25,_]],.011,g$,4),t([-1.655,c-.19,_],[-1.655,c+.19,_],.106,De,3,16);for(let o of[-1,1])e([-1.655,c+.179*o,_],[.107,.109,.107],A_,3),i([-1.655,c+.247*o,_],.039,.014,Dc,3,[0,Ge/2,0])}}function ap({box:t,quad:U,rod:e,ring:$,tube:i,ball:a}){t([0,1.13,-2.723],[1.33,.82,.835],De,0,.05),t([0,1.17,-2.29],[1.16,.411,.045],F$,1,.015),t([0,1.53,-2.685],[1.393,.128,.871],F$,1,.041),t([0,1.48,-2.234],[1.338,.062,.056],Dc,0,.011),t([0,1.17,-2.265],[.008,.4,.008],VU,3);for(let _ of[-1,1]){let s=_*.087;$([s,1.26,-2.258],.022,.005,PU,2,[0,0,0],14),e([s,1.26,-2.264],[s,1.26,-2.251],.016,VU,3),e([s-.014,1.26,-2.248],[s+.014,1.26,-2.248],.004);for(let c of[1.053,1.294])t([_*.546,c,-2.255],[.072,.026,.018],PU,2,.004);for(let c=0;c<6;c++)t([_*.314,1.109+.028*c,-2.266],[.277,.012,.009],3680284,3,.004)}for(let _ of[-.56,.56]){e([_,1.49,-2.185],[_,1.49,-2.23],.017),t([_*.71,1.655,-2.71],[.255,.12,.135],VU,3,.017),t([_*.71,1.66,-2.64],[.205,.073,.009],5011322,2);for(let s=0;s<5;s++){let c=_*.71+(s-2)*.038;t([c,1.608,-2.636],[.019,.012,.011],s===4?Ha:b_,3,.003);let o=.018+.024*(.5+.5*o$(s*3.85+_));t([c,1.632+o*.5,-2.634],[.018,o,.005],10861226,0)}}for(let _ of[-.67,.67])e([_,1.53,-3.1],[_,2.23,-2.832],.023),e([_,2.23,-2.832],[_,1.58,-2.385],.015);e([-.67,2.23,-2.832],[.67,2.23,-2.832],.022),U([-.654,1.59,-3.07],[-.654,2.22,-2.836],[.654,2.22,-2.836],[.654,1.59,-3.07],7577257,6),e([-.181,1.59,-3.063],[-.181,2.22,-2.83],.01),e([0,1.59,-2.81],[0,1.631,-2.81],.078,Xe,3),a([0,1.625,-2.81],[.067,.056,.067],Dc,2),$([0,1.644,-2.81],.067,.006,PU,2,[Ge/2,0,0]),e([0,1.566,-2.56],[0,1.721,-2.295],.049);for(let _=0;_<5;_++){let s=2*Ge*_/5;e([0,1.721,-2.295],[.203*bc(s),1.721+.174*o$(s),-2.295-.105*o$(s)],.011)}$([0,1.721,-2.295],.201,.022,Xe,3,[-.542,0,0]),a([0,1.72,-2.295],[.062,.062,.062],PU,2),i([[.42,1.54,-2.39],[.425,1.67,-2.385],[.425,1.726,-2.33]],.011),a([.425,1.726,-2.33],[.043,.036,.049],Xe,3)}function _p({add:t,box:U,rod:e,tube:$,ring:i,quad:a}){let _=[-2.96,-1.59,-.15,2.216,3.696];for(let H of _){let D=H>0?1.004:1.41;for(let A of[-1,1]){let l=A===-1?-1.402:D,T=(H<-2.5?1.316:1.41)*A;e([T,H<-2.5?1.274:1.186,H],[l,2.991-.078*l*l,H],.021),e([T,H<-2.5?1.27:1.18,H],[T+(l-T)*.156,H<-2.5?1.517:1.437,H],.029),e([l+(T-l)*.178,2.547,H],[l-A*.423,2.991-.079*(l-A*.423)**2,H],.015);for(let B of[-1,1]){if(H===_.at(-1)&&B===1||H===_[0]&&B===-1)continue;let b=H===-.15&&B===1&&A===1?1.202:l;e([l+(T-l)*.16,2.562,H],[b,2.991-.078*b*b,H+B*.25],.014)}}$([[-1.405,2.84,H],[-.67,2.952,H],[0,2.991,H],[.61,2.963,H],[D,2.995-.079*D*D,H]],.016)}for(let H of[-1.401,0,.997]){let h=2.991-.078*H*H;e([H,h,-3.18],[H,h,3.84],.017)}e([1.41,2.839,-3.18],[1.41,2.839,-.16],.019),e([1.41,2.839,-.16],[1,2.909,.311],.019);let s=new Fe(1,1,32,68),c=s.attributes.position;for(let H=0;H<c.count;H++){let h=c.getY(H)*7.22+.34,D=(c.getX(H)+.5)*(2.57+.404*Math.max(0,Math.min(1,(.297-h)*2.144)))-1.482,A=o$(31*D+o$(h*3))*.005+o$(55*D+h*6)*.002-.019*(1-bc(h*4.43+.82));c.setXYZ(H,D,3.063-.084*D*D+A,h)}s.computeVertexNormals(),t(s,3171712,4);for(let H of[-1.456,1.074]){let h=3.024-.084*H*H,D=H<0?-3.26:.309;U([H,h-.046,(D+3.942)/2],[.019,.14,3.942-D],2182244,4),e([H,h-.104,D],[H,h-.104,3.93],.01,De,4);for(let A=D+.111;A<3.93;A+=.366)i([H-Math.sign(H)*.01,h-.058,A],.011,.003,PU,2,[0,Ge/2,0],9),$([[H,h-.06,A],[H-.05*Math.sign(H),h-.097,A],[H-.068*Math.sign(H),h-.017,A]],.004,g$,4,2,5)}let o=[[1.467,-3.26],[1.467,-.17],[1.074,.309]];for(let H=1;H<o.length;H++){let[h,D]=o[H-1],[A,l]=o[H],T=3.024-.084*h*h,B=3.024-.084*A*A;a([h,T-.117,D],[h,T+.024,D],[A,B+.024,l],[A,B-.117,l],2182244,4),e([h,T-.104,D],[A,B-.104,l],.01,De,4)}for(let H of[-1.76,-1.43,-1.1,-.77]){U([-.74,2.806,H],[.74,.151,.301],Ha,4,.065);for(let h of[-1.017,-.459])U([h,2.727,H],[.068,.01,.144],b_,4,.004);for(let h of[-.931,-.549])e([h,2.857,H],[h,2.953,H],.02,VU,4),U([h,2.8,H],[.054,.166,.301],VU,4,.02),U([h,2.72,H],[.068,.012,.084],Xe,3)}let n=-1.32,r=1.978,d=2.34;$([[n,2.24,d-.072],[-1.403,2.431,2.21],[-1.402,2.492,2.239],[n,2.293,d+.072]],.012,g$,4),i([n,r,d],.273,.082,Ha,3,[0,Ge/2,0],54);for(let H=0;H<4;H++){let h=Ge*H*.5+.77,D=(l,T,B=0)=>[n+B,r+T*o$(l),d+T*bc(l)],A=new $i(.273,.084,12,6,.305);A.rotateZ(h-.1525),A.rotateY(-Ge*.5),t(A,De,4,[n,r,d]),$([D(h,.322,.036),D(h+.425,.393,.023),D(h+1.02,.415,.014),D(h+Ge*.5,.322,.033)],.009,g$,4)}}function ih(){let t=new SU,U=$r(),e=cU(6221);t.name="Bunaken dive boat",ep(U,e),tp(U),$p(U),ap(U),ip(U,e),_p(U);let $=new j0(U.geometry(),ir());return $.name="Timber, cylinders, entry rail and boarding ladder",$.castShadow=!0,$.receiveShadow=!0,t.add($),t}function ir(){let t=new Yt({vertexColors:!0,shininess:49,specular:4212552,side:dU});return t.onBeforeCompile=U=>{let e=`varying vec3 local;varying float style;
`;U.vertexShader=e+`attribute float finish;
`+U.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    local=position;
    style=finish;
  `),U.fragmentShader=e+`
   float salt(vec2 p){
    vec3 v=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
    v+=dot(v,v.yzx+33.33);
    return fract((v.x+v.y)*v.z);
   }
   float grain(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(salt(i),salt(i+vec2(1.,0.)),f.x),mix(salt(i+vec2(0.,1.)),salt(i+vec2(1.)),f.x),f.y);
   }
  `+U.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 face=cross(dFdx(local),dFdy(local));
    vec3 weight=abs(face)/(length(face)+.0000001);
    vec2 p=weight.x>.81 ? local.zy : weight.z>.81 ? local.xy:local.xz+local.y*vec2(.463,1.261);
    float detail=grain(p*146.);
    float blotch=grain(p*8.6);
    float fleck=grain(p*435.);
    float wear=grain(p*51.)*.43+blotch*.34+detail*.23;
    float dirt=grain(p*vec2(16.,2.5));
    float keep=1.-smoothstep(.001,.009,length(fwidth(p)));
    diffuseColor.rgb*=.81+.192*blotch+.136*detail+.053*fleck;
    if(style<.5){
     float chip=smoothstep(.758,.844,wear+.05*fleck);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.207,.128,.074),chip*.67);
     diffuseColor.rgb*=.79+.16*dirt+.072*smoothstep(.01,.29,abs(local.y-.89));
     diffuseColor.rgb*=1.-.39*(1.-smoothstep(.01,.21,abs(local.y)));
    }else if(style<1.5){
     vec2 f=vec2(p.x+.017*grain(p*4.)+.018*sin(p.y*3.1),p.y);
     float grainA=grain(f*vec2(187.,4.6));
     float grainB=grain(f*vec2(436.,9.));
     float sun=grain(p*vec2(4.,3.));
     diffuseColor.rgb*=.49+.19*sun+.47*grainA+.23*grainB+.072*detail;
     diffuseColor.rgb+=.036*smoothstep(.62,.83,wear+.076*detail);
     diffuseColor.rgb*=.72+.28*smoothstep(.92,1.17,1.95-abs(local.x));
    }else if(style<2.5||style>4.5){
     diffuseColor.rgb*=.78+.118*dirt+.126*detail;
    }else if(style<3.5){
     float stipple=grain(p*338.)-.5;
     diffuseColor.rgb*=.8+.19*wear+.27*stipple*keep;
    }else{
     float weave=sin(p.x*1374.)*sin(p.y*2146.);
     diffuseColor.rgb*=.78+.15*blotch+.193*detail+.116*weave*keep;
    }
    // Subtle proximity shading under ledges, below seats and along the coaming.
    float deck=1.-smoothstep(0.,.34,abs(local.y-.72));
    float lip=1.-smoothstep(.0,.24,abs(abs(local.x)-1.345));
    diffuseColor.rgb*=1.-deck*lip*.45;
    if(style>.5&&style<1.5&&local.y<.75){
      float seam=abs(fract(local.x/.128+.5)-.5);
      float along=smoothstep(.44,.496,seam);
      diffuseColor.rgb*=1.-.62*along;
      float wet=smoothstep(.55,.82,.68*grain(p*1.21)+.22*grain(p*5.92)+.1*detail);
      diffuseColor.rgb*=1.-.27*wet;
    }
    diffuseColor.rgb*=1.-.21*deck*(1.-smoothstep(0.,.28,abs(local.z+2.245)));
   `).replace("#include <specularmap_fragment>",`
    #include <specularmap_fragment>
    specularStrength*=style>1.5&&style<2.5 ? 1.75 : style<1.5 ? .53*wear+.132 : .183;
   `).replace("#include <opaque_fragment>",`
    if(style>5.5){
     vec3 dir=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
     float sky=smoothstep(-.16,.37,dir.y);
     vec3 glass=mix(vec3(.134,.257,.289),vec3(.048,.179,.194),sky);
     float rim=max(abs(local.x/.654),abs((local.y-1.905)/.315));
     float drop=smoothstep(.75,.93,detail*.63+.37*fleck);
     float shine=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
     outgoingLight=glass*(1.-.59*smoothstep(.931,1.,rim))+.042*blotch+.057*drop+.351*shine;
    }else if(style>1.5&&style<2.5||style>4.5){
     vec3 ref=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
     vec3 h=mix(vec3(.035,.16,.149),vec3(.62,.774,.903),smoothstep(-.025,.17,ref.y));
     h*=1.-.77*smoothstep(.44,.57,ref.y);
     h*=.31+.69*smoothstep(-.352,-.161,ref.y);
     h+=vec3(.279,.26,.198)*(1.-smoothstep(0.,.085,abs(ref.y+.474)));
     h+=vec3(.811)*pow(max(0.,dot(ref,vec3(.3375,.8882,-.3108))),37.);
     float gloss=style>4.5 ? .22 : .64;
     outgoingLight=outgoingLight*(1.-gloss)+h*gloss*sqrt(diffuseColor.rgb);
    }
    #include <opaque_fragment>
   `)},t}var{PI:Tc,cos:n$,sin:P_,max:ah,min:_h,atan2:sp,acos:cp,hypot:op}=Math,oe=(t,U,e)=>t+(U-t)*e,Pc=t=>_h(1,ah(0,t)),D_=[[-.19,.043,.038,0],[-.13,.084,.091,-.001],[-.07,.103,.105,-.011],[0,.103,.102,-.008],[.15,.096,.101,-.005],[.33,.091,.096,0],[.54,.081,.091,.006],[.68,.073,.079,.005],[.76,.066,.072,.003],[.79,.064,.07,.002],[.84,.061,.068,.004],[.9,.059,.072,.005],[.96,.06,.074,.006],[1,.062,.073,.008],[1.05,.061,.068,.004],[1.105,.057,.065,-.001],[1.15,.056,.064,-.004],[1.24,.061,.071,-.009],[1.36,.064,.076,-.013],[1.45,.063,.074,-.015],[1.56,.057,.066,-.011],[1.71,.048,.051,-.004],[1.8,.044,.047,0],[1.875,.041,.046,0],[1.92,.041,.043,0],[1.98,.04,.043,0],[2,.038,.041,0]],FU=36;function np(t){let U=new eU,e=new XU(new Float32Array(D_.length*FU*3),3);e.setUsage(Ht);let $=[],i=[];for(let s=0;s<D_.length;s++)for(let c=0;c<FU;c++){let o=c*2*Tc/FU;if(i.push(o,D_[s][0]),!s)continue;let n=s*FU+c,r=s*FU+(c+1)%FU;$.push(n-FU,r-FU,n,n,r-FU,r)}U.setIndex($),U.setAttribute("position",e),U.setAttribute("uv",new R0(i,2));let a=dp();function _(s,c,o){let n=P_(s)*c,r=ah(0,n$(s))*c,d=oe(1.637+.016*c*n$(s*2),1.339,o),H=oe(.113,.052,o),h=.825+.089*r,D=oe(.045-.211*n,-.48,o),A=op(d-h,H-D),l=sp(H-D,d-h),T=cp(_h(.999,A/.852)),B=l+T,b=l-T,x=d-.5*A/n$(T)*n$(B),O=H-.5*A/n$(T)*P_(B),K=t*.106,P=t*oe(.107+.009*r,.17,o),p=t*oe(.125,.142,o);for(let I=0;I<D_.length;I++){let[S,G,m,C]=D_[I],E=oe(B,b,Pc((S-.83)/.34)),k=Pc(1-Math.abs(1-S)*4),u=S<1?oe(K,P,S):oe(P,p,S-1),g=S<1?oe(d,x,S):oe(x,h,S-1),v=S<1?oe(H,O,S):oe(O,D,S-1);for(let j=0;j<FU;j++){let $0=j*2*Tc/FU,t0=n$($0),b0=P_($0),W=Pc((t0-.31)*5)*k,z=t0*(m+.0045*W)+C;e.setXYZ(I*FU+j,u+G*b0,g+P_(E)*z,v-n$(E)*z)}}e.needsUpdate=!0,U.computeVertexNormals(),a.position.set(p,h-.099,D),a.rotation.set(.11*r,-t*oe(.046,.138,o),0)}return{mesh:U,shoe:a,pose:_}}function dp(){let t=[[.077,.021,.103,.035],[.068,.044,.147,.006],[.041,.051,.206,0],[.029,.053,.211,0],[-.018,.052,.211,0],[-.044,.051,.19,0],[-.063,.047,.141,.001],[-.088,.049,.108,.001],[-.128,.054,.085,0],[-.158,.055,.077,0],[-.186,.051,.073,0],[-.208,.041,.068,.002],[-.221,.029,.056,.009],[-.227,.007,.043,.017]],U=[],e=[],$=[],i=new C0,a=o=>Math.sign(o)*Math.abs(o)**.51;for(let o=0;o<t.length;o++){let[n,r,d,H]=t[o];for(let h=0;h<FU;h++){let D=2*Tc*h/FU,A=oe(H,d,.5+.5*a(P_(D)));U.push(r*a(n$(D)),A,n);let l=A<.027||n<-.181||n>.042;if(i.set(l?1252643:A>.185?2174518:3161671),$.push(i.r,i.g,i.b),o){let T=o*FU+h,B=o*FU+(h+1)%FU;e.push(T-FU,T,B-FU,B-FU,T,B)}}}for(let o=1;o<FU-1;o++){let n=(t.length-1)*FU;e.push(0,o,o+1,n,n+o+1,n+o)}let _=new eU;_.setAttribute("position",new R0(U,3)),_.setAttribute("color",new R0($,3)),_.setIndex(e),_.computeVertexNormals();let s=new Yt({vertexColors:!0,specular:2503992,shininess:29,side:dU});s.onBeforeCompile=o=>{o.vertexShader=`varying vec3 shoe;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shoe=position;`),o.fragmentShader=`varying vec3 shoe;
`+o.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   if(shoe.y<.034)diffuseColor.rgb*=.87+.56*step(.47,fract(shoe.z*57.));
   if(shoe.y>.155&&shoe.y<.174)diffuseColor.rgb*=.51;
   if(shoe.z<-.082&&shoe.z>-.181&&shoe.y>.045){
    float seam=smoothstep(.001,.003,abs(abs(shoe.x)-.032));
    diffuseColor.rgb*=.4+.6*seam;
    diffuseColor.rgb*=.79+.21*smoothstep(.05,.24,abs(fract(shoe.z*72.+shoe.x*shoe.x*44.)-.5));
   }
  `)};let c=new j0(_,s);return c.name="Reinforced neoprene dive boot",c.castShadow=c.receiveShadow=!0,c}function rp(){let t=new Yt({color:16777215,side:dU,specular:2303784,shininess:18});return t.onBeforeCompile=U=>{U.vertexShader=`varying vec3 weave;
`+U.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   weave=vec3(sin(uv.x),cos(uv.x),uv.y);
  `),U.fragmentShader=`varying vec3 weave;
`+U.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float u=weave.z;
   float x=abs(weave.x),y=weave.y;
   float arc=x+.44*u-.094*sin(u*4.);
   float thread=sin(641.*u)*.46+sin(x*538.)*.42;
   float pad=length(vec2(x*.98,(u-.99)*3.67));
   vec3 neoprene=mix(vec3(.012,.021,.024),vec3(.023,.039,.05),smoothstep(.67,.71,arc));
   if(y>0.){
    if(arc>.674&&arc<.692)neoprene=vec3(.061,.24,.247);
    if(arc>.727&&arc<.757&&fract(u*108.)>.38)neoprene=vec3(.093,.139,.146);
    float plate=1.-smoothstep(.771,.811,pad);
    float grooves=sin(u*132.+pow(x,2.)*4.71);
    neoprene=mix(neoprene,vec3(.016,.023,.027)*(.8+.39*grooves),plate);
    if(abs(pad-.852)<.026)neoprene*=.29;
    if(abs(pad-.92)<.013&&sin(u*313.+x*133.)>0.)neoprene*=2.24;
    if(u>1.39&&abs(x-.66)<.021)neoprene*=.53;
   }
   float keep=1.-smoothstep(.002,.012,length(fwidth(weave)));
   diffuseColor.rgb=neoprene*(.93+.172*thread*keep);
  `)},t}function Hp(){let{box:t,rod:U,ball:e,ring:$,tube:i,geometry:a}=$r(),_=1713193,s=3227202,c=11252917;e([0,.075,0],[.2,.156,.137],2240571,3),t([0,.267,.028],[.349,.438,.209],_,3,.066),t([0,.124,-.048],[.401,.094,.228],s,4,.046);for(let n of[-1,1]){let r=n*.137;t([r,.324,-.078],[.109,.379,.133],_,3,.039,[0,0,n*.13]),t([r,.321,-.14],[.059,.32,.026],s,4,.011,[0,0,n*.13]),t([r,.29,-.15],[.072,.051,.022],_,3,.01),t([r,.289,-.164],[.047,.025,.008],s,4,.003),$([r,.263,-.171],.028,.004,c,2,[.087,0,0],18),U([r-.026,.283,-.172],[r+.026,.283,-.172],.005,c,2),t([r,.124,-.154],[.076,.065,.025],_,3,.012)}t([0,.127,-.156],[.28,.05,.028],_,4,.009),t([0,.127,-.169],[.094,.067,.029],4739929,3,.009),t([0,.127,-.177],[.069,.051,.024],_,3,.009);for(let n=-1;n<=1;n++)t([.012*n,.127,-.192],[.004,.036,.008],s,4,.002);i([[.178,.463,-.025],[.211,.348,-.112],[.208,.143,-.152],[.17,.071,-.135],[.154,.114,-.1]],.008,13083191,3);let o=new j0(a(),ir());return o.name="BCD harness and buckle",o.castShadow=o.receiveShadow=!0,o}function sh(t){let U=new SU,e=rp();U.name="Diver on deck",U.visible=!1,t.add(U);let $=Hp();U.add($);let i=[-1,1].map(c=>{let o=np(c),n=new j0(o.mesh,e);return n.castShadow=n.receiveShadow=!0,n.frustumCulled=!1,U.add(n,o.shoe),o}),a,_,s;return c=>{let o=c.onDeck;if(U.visible=!!o,!o)return;let{x:n,z:r,yaw:d,stride:H=0,speed:h=0,sitting:D=0}=o;U.position.set(n,0,r),U.rotation.y=-d;let A=Pc(h/.98)*(1-D);if(!(a===D&&_===A&&(!A||s===H))){a=D,_=A,s=H,$.position.set(0,oe(1.637+.016*A*n$(H*2),1.339,D),oe(.196,.142,D));for(let l=0;l<i.length;l++)i[l].pose(H+Tc*l,A,D)}}}var ch=-3.6,oh=.45,Bc=1.15,ar=2.94,R$=-Math.PI/2,{sin:kt,cos:B_,hypot:pc,min:lp,max:p_,PI:la}=Math,Pe=(t,U,e)=>t+(U-t)*e,cr=t=>Math.atan2(kt(t),B_(t)),T_=(t,U,e)=>t+cr(U-t)*e,_r=Math.atan2(1.18,1.75);function hp(t,U,e){let $=(r,d)=>YU(U,ch+r,oh+d,e,.58),i=$(0,-3.6),a=$(0,3.6),_=$(-1.4,0),s=$(1.4,0),c=.19*(i+a)+.31*(_+s),o=V0(Math.atan((s-_)/2.8),-.34,.34),n=V0(Math.atan((i-a)/7.2),-.23,.23);t.position.set(ch,c,oh),t.rotation.set(n,0,o,"ZXY"),t.updateMatrixWorld()}var sr=[[-5.6,.05],[-5.15,.55],[-4.6,.96],[-3.9,1.27],[-3.1,1.46],[-2.15,1.55]];function Ap(t){for(let U=1;U<sr.length;U++){let[e,$]=sr[U-1],[i,a]=sr[U];if(t<i)return Pe($,a,V0((t-e)/(i-e),0,1))}return 1.55}function bp(t,U){if(U>4.18&&U<5.02&&Math.abs(t)<1.19)return[-1.19,1.19,-1.27];if(U<-5.83||U>4.44)return null;let e=Ap(U)+.25;return U>2.28&&U<3.6&&t>1.23?[-e,2.1,-1.36]:[-e,e,-.94]}var LU=new F;function nh(t,U){LU.set(U.x,U.eyeY,U.z),t.worldToLocal(LU);let e=bp(LU.x,LU.z);if(!(!e||LU.x<=e[0]||LU.x>=e[1]||LU.y<=e[2]))if(LU.y<e[2]+.21){let $=(LU.y-e[2])/t.matrixWorld.elements[5];U.eyeY-=$,U.depth+=$,U.vd=p_(0,U.vd),U.clearance-=$,U.maxDepth=p_(U.maxDepth,U.depth),U.ascent=lp(0,U.ascent),U.submersion=U.surfaceY-U.eyeY,U.submerged=!0,N4(U)}else{let $=LU.z<0?-5.83:Math.abs(LU.x)<1.19?5.02:4.44,i=LU.x<0?e[0]:e[1];Math.abs(LU.z-$)<Math.abs(LU.x-i)?(LU.z=$,U.vz=0):(LU.x=i,U.vx=0),t.localToWorld(LU),U.x=LU.x,U.z=LU.z}}function dh(t,U,e,$){let i={x:0,z:2.9,yaw:_r,stride:0,speed:0,sitting:0},a=new Ue,_=new F,s=new F,c=0,o=0,n=0,r=0,d=0,H=0,h=0;U.mode="swim",U.impact=U.onDeck=U.rig=null,U.steps=0,U.impactAge=1/0;function D(p){r=U.yaw,d=U.pitch,_.set(U.x,U.eyeY,U.z),e.worldToLocal(_),c=0,o=n=0,U.mode=p}function A(p,I,S,G=1){LU.set(p,I,S).applyMatrix4(e.matrixWorld),U.x=LU.x,U.z=LU.z,U.eyeY=LU.y,U.surfaceY=YU(t,U.x,U.z,h),U.submersion=U.surfaceY-U.eyeY,U.heave=U.surfaceY,U.submerged=U.submersion>0,U.depth=p_(0,U.submersion),U.clearance=$(U.x,U.z)-U.depth,U.rig=a.identity().slerp(e.quaternion,G)}function l(){Object.assign(i,{x:0,z:2.9,yaw:_r,speed:0,stride:0,sitting:0}),U.yaw=_r,U.pitch=-.32,U.bodyYaw=U.yaw,U.bodyPitch=0,U.mode="deck",c=0,U.onDeck=i,U.submerged=!1,P(0,{},h)}function T(){if(U.mode==="deck"){let p=pc(i.x-1.18,i.z-Bc);return{action:p<.83?"Sit down":"",distance:p}}if(U.mode==="seat")return{action:"Roll back"};if(U.mode==="swim"){s.set(1.91,.08,ar).applyMatrix4(e.matrixWorld);let p=s.x-U.x,I=s.z-U.z,S=pc(p,I),G=cr(Math.atan2(p,-I)-U.yaw);return{action:S<=1.23&&U.depth<=.82&&U.submersion<1.05&&U.x>e.position.x+1.18?"Climb aboard":"",distance:S,dir:G}}return{}}function B(p=!1){if(p){if(U.mode!=="seat")return!1;D("rise")}else{if(!T().action)return!1;D({deck:"sit",seat:"roll",swim:"climb"}[U.mode]),U.mode==="roll"&&(U.impact=null,U.onDeck=i)}return!0}function b(p,I){let S=U.yaw,G=I.forward||0,m=I.strafe||0,C=.96/p_(1,pc(G,m)),E=1-Math.exp(-p/(G||m?.14:.084));o=Pe(o,(kt(S)*G+B_(S)*m)*C,E),n=Pe(n,(-B_(S)*G+kt(S)*m)*C,E);let k=i.x,u=i.z;i.x=V0(k+o*p,-.72,u>.45&&u<1.85?.84:.72),i.z=V0(u+n*p,-1.69,3.24);let g=pc(i.x-k,i.z-u);i.speed=p>0?g/p:0,i.yaw=T_(i.yaw,S,1-Math.exp(-p*6)),i.stride+=g*la/.52;let v=Math.floor(i.stride/la+.5);v!==H&&(H=v,U.steps++);let j=.023*i.speed;A(i.x+j*B_(S)*kt(i.stride),2.36+j*B_(i.stride*2),i.z+j*kt(S)*kt(i.stride))}function x(){let p=U.mode==="seat"?1:U.mode==="sit"?CU(0,.92,c):1-CU(0,.76,c);U.mode==="sit"?(i.x=Pe(_.x,1.34,p),i.z=Pe(_.z,Bc,p),i.yaw=T_(r,R$,p),U.yaw=i.yaw,U.pitch=Pe(d,-.54,p)-.16*kt(la*p)):U.mode==="rise"?(i.x=Pe(.7,1.34,p),i.z=Bc,i.yaw=R$,U.yaw=T_(r,R$,1-p),U.pitch=Pe(-.21,d,p)):(U.yaw=R$+V0(cr(U.yaw-R$),-1.28,1.28),U.pitch=V0(U.pitch,-1.39,1.12)),i.sitting=p,i.speed=0,A(i.x,2.36-.39*p,i.z),U.mode==="sit"&&p===1&&(U.mode="seat"),U.mode==="rise"&&p===0&&(U.mode="deck")}function O(){let p=CU(0,.29,c),I=V0((c-.23)/.68,0,1);c>.4&&(U.onDeck=null);let S=p_(0,c-.91),G=CU(0,.93,S),m=1.34-.061*p+.98*I**1.77+.83*(1-Math.exp(-2.3*S));A(m,1.97-.066*p,Bc,1-I);let C=1.28*(1-Math.exp(-4.3*S))-.2*G;U.eyeY=Pe(U.eyeY,U.surfaceY,I**2)-C,U.submersion=U.surfaceY-U.eyeY,U.submerged=U.submersion>0,U.depth=C,U.clearance=$(U.x,U.z)-C,U.yaw=T_(r,R$,p),U.pitch=Pe(d,-.65,p)+3.07*CU(.27,1.085,c)-2.56*CU(1.09,1.91,c),!U.impact&&c>=.78&&(U.impactAge=c-.78,U.impact={x:U.x,y:U.surfaceY,z:U.z,time:h-c+.78,strength:1})}function K(){let p=CU(0,.74,c),I=CU(.54,2.89,c),S=CU(2.43,3.68,c),G=kt(I*la*10)*kt(I*la),m=Pe(_.x,2.18,p)-1.53*S,C=Pe(_.z,ar,p)+.037*G,E=Pe(Pe(_.y,.31,p),2.36,I)+.048*G-.14*kt(S*la);A(m,E,C,p),U.yaw=T_(r,R$,p),U.pitch=Pe(d,.37,p)-1.06*CU(.83,2.69,c)+.43*S;let k=Math.floor(I*5);k>H&&(U.steps++,H=k),c>=3.68&&(Object.assign(i,{x:.65,z:ar,yaw:R$,speed:0,stride:0,sitting:0}),U.mode="deck",U.onDeck=i,H=0)}function P(p,I,S){if(h=S,U.impactAge=U.impact?S-U.impact.time:1/0,hp(e,t,S),U.mode==="swim")return!1;c+=p;let G=U.mode==="roll"||U.mode==="climb";return U.mode==="deck"?b(p,I):U.mode==="climb"?(c<=p&&(H=0),K()):U.mode==="roll"?O():x(),U.bodyPitch=0,U.bodyYaw=U.yaw,v4(U,p,G),U.mode==="roll"&&c>=1.91&&(U.mode="swim",U.rig=null,U.vx=.2,U.vd=-.235,U.bodyPitch=U.pitch,U.trimDepth=0,U.chest=0),!0}return{step:P,interact:B,info:T,stand:l}}var{cos:rh,sin:Hh,exp:Ic,min:Oc}=Math,or=1560,Dp=5680,Me=or+Dp,nr=4.6;function Pp(t){let e=new Float32Array(289);return{update($,i,a){for(let _=0;_<17;_++)for(let s=0;s<17;s++)e[_*17+s]=YU(t,$+s*.25-2,i+_*.25-2,a)},at($,i){let a=V0($*4+8,0,15.999),_=V0(i*4+8,0,15.999),s=a|0,c=_|0,o=c*17+s,n=a-s,r=_-c,d=e[o]+(e[o+1]-e[o])*n,H=e[o+17]+(e[o+17+1]-e[o+17])*n;return d+(H-d)*r}}}function Tp(t,U){let e=new Float32Array(3*Me),$=new Float32Array(3*Me),i=new Float32Array(Me),a=new Float32Array(Me),_=new Float32Array(Me),s=new Float32Array(Me),c=new Float32Array(Me),o=er(t,{center:e,trajectory:$,size:i,strength:a,seed:s,kind:_,reach:c},Me);o.name="Backward roll \xB7 spray and entrained air",o.renderOrder=2;let n=o.material.uniforms,r=new Float32Array(Me),d=new Float32Array(Me),H=new Float32Array(5*Me),h=Pp(U),D,A=0,l=0;function T(B){D=B,A=l=0;let b=cU(Math.floor(1973+B*157)),x,O,K,P,p;for(let I=0;I<Me;I++){let S=I<or,G=I<230;I%10===0&&(x=b()*Math.PI*2,O=.17+.22*b(),K=.4+b()*1.42,P=.75+b()**1.26*2.88,p=b()**1.95*.25,G&&(x=(b()-.5)*1.44,O=.195+.122*b(),K=.39+.57*b(),P=2.44+1.95*b(),p*=.115,I<100&&(O*=.59,p*=.19,P=4.35+b())));let m=s[I]=b(),C=x+(b()-.5)*(G?.38:S?.13:.54),E=rh(C),k=Hh(C),u=O*(G?.876+.248*b():S?.965+.07*b():.13+b()*.96),g=5*I;H[g]=E*u+.89*p,H[g+1]=k*u*1.17,H[g+2]=E*K+.53,H[g+3]=k*K,H[g+4]=P*(.76+.34*b()),r[I]=p+b()*(G?.01:S?.045:.19),_[I]=S?4:1,c[I]=6,d[I]=S?.002+.013*m**3:.0017+.0048*m+.021*m**14,G&&(d[I]*=.45)}for(let I of["seed","kind","reach"])o.geometry.attributes[I].needsUpdate=!0}return{cloud:o,update(B,b,x,O){let K=B.impact,P=b-K.time;D!==K.time&&T(K.time);let p=V0(K.strength??1,.55,1.55),I=Oc(P,x);A+=O.x*I,l+=O.z*I;let S=K.x+A,G=K.z+l;h.update(S,G,b);let m=.49*(1-Ic(-Math.max(P-.03,0)*4)),C=h.at(m,0),E=(h.at(m+.25,0)-h.at(m-.25,0))*2,k=(h.at(m,.25)-h.at(m,-.25))*2;t.userData.entryCenter={x:S,z:G,y:C,slopeX:E,slopeZ:k};for(let u=0;u<Me;u++){let g=P-r[u],v=s[u],j=5*u,$0=3*u;if(a[u]=0,!(g<=0))if(u<or){if(g>.93)continue;let t0=H[j+4]*p,b0=t0*g-4.905*g*g;if(b0<=0)continue;let W=Ic(-g*1.63),z=(1-W)/1.63*p,I0=H[j]+H[j+2]*z,J=H[j+1]+H[j+3]*z;e[$0]=S+I0,e[$0+1]=h.at(I0,J)+b0,e[$0+2]=G+J,$[$0]=H[j+2]*p*W,$[$0+1]=t0-9.81*g,$[$0+2]=H[j+3]*p*W,i[u]=d[u]*(1+.71*W),a[u]=Oc(1,b0*21)*(.94-.27*g)}else{let t0=1-Ic(-g*3.85),b0=(.102+.27*v)*g,W=(.08+.276*H[j+4])*t0*p-b0+.018;if(W<0||g>nr)continue;let z=u*73.57+9*g,I0=(.073+.047*g)*t0,J=H[j]+H[j+2]*I0+.52*t0+.053*Hh(z),U0=H[j+1]+H[j+3]*I0+.095*rh(z*.71);e[$0]=S+J,e[$0+1]=h.at(J,U0)-W,e[$0+2]=G+U0;let N=V0((nr-P)*.79,0,1);a[u]=Oc(1,W*27)*Oc(1,g*49)*N*(.99-.15*g),i[u]=d[u]*(1+.56*(1-t0))}}for(let u of["center","size","strength","trajectory"])o.geometry.attributes[u].needsUpdate=!0;n.t.value=b,n.vis.value=t$(U,B.depth),n.ambient.value=Ic(-B.depth*.045)*(1-.46*Re(U))}}}function lh(t,U){let e;return{update($,i,a,_){let s=$.impact?i-$.impact.time:1/0;if(s<0||s>=nr){e?.cloud.visible&&(e.cloud.visible=!1,delete t.userData.entryCenter);return}e??(e=Tp(t,U)),e.cloud.visible=!0,e.update($,i,a,_)},dispose(){e&&(delete t.userData.entryCenter,t.remove(e.cloud),e.cloud.geometry.dispose(),e.cloud.material.dispose(),e=null)}}}function hh(t,U){let e=new y$;e.fog=new Ks(27553,0);let $=new ea(16775398,2.25),i=new F(.38,1,-.35).multiplyScalar(32);$.castShadow=!0,$.shadow.mapSize.set(1024,1024),Object.assign($.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:74}),$.shadow.camera.updateProjectionMatrix(),$.shadow.normalBias=.018,$.shadow.bias=-18e-5,e.add($.target),e.add(new us(13957887,6654616,1.83),$);let a=Gl(e,t),_=(B,b)=>a.support(B,b,sa(t,B,b)),s=t.id==="kelp"?fl(e,_):t.id==="wreck"?Ll(e,_):t.id==="anemone"?xl(e,_):null,c=Uh(e,t,_),o=$h(e,t,_,a.disturbBed,a.looseSand),n=0,r=0,d=_d(t.spawn);d.clearance=_(d.x,d.z)-d.depth;let H=t.id==="anemone"?ih():null,h=H&&tr(),D=H&&dh(t,d,H,_),A=H&&sh(H),l=H&&lh(e,t);H&&(e.add(H,h),e.userData.hull=H);let T={d,site:t,vessel:D,haze:r,edge:!1,lamp:!1,flow:{x:0,z:0},floor:_};return T.surfaceStart=()=>{Object.assign(d,_d({...t.spawn,depth:0,pitch:0})),d.bcd+=2.4,d.initialBCDGas=d.bcdGas=d.bcd*d.pressure,d.buoyancy=2.4*1.025,d.surfaceY=d.heave=YU(t,d.x,d.z,n),d.eyeY=d.surfaceY+.174,d.submersion=-.174,d.clearance=_(d.x,d.z)},D&&(T.boatStart=()=>{T.surfaceStart(),D.stand()}),T.tick=(B,b,x)=>{n+=B;let O=G$(t,d.x,d.z,d.depth,n);T.flow=O;let K=D?.step(x?B:0,b,n);if(x){K||(Y4(d,b,{current:O,floor:_,site:t,time:n,maxDepth:40},B),H&&nh(H,d));let p=d.x-t.spawn.x,I=d.z-t.spawn.z,S=Math.hypot(p,I);T.edge=S>=t.radius-.4||d.depth>=39.95}H&&($.intensity=2.25*(1-.68*Re(t)*Math.min(1,Math.max(0,1-d.submersion*.5))),h.visible=d.submersion<1.75,A(d),l.update(d,n,B,O)),T.haze=r=o(B,n,d,O,b,x,U.renderer.domElement.height,T.lamp),a.update(d,n,O,B);let P=p=>Math.round(p*44)/44;$.target.position.set(P(d.x),-P(d.depth+2),P(d.z)),$.position.copy($.target.position).add(i),c.update(x?B:0,n,d,O,r),s?.update?.(n,O,d,t,B),U.draw(e,t,d,n,r,T.lamp,!x)},T.dispose=()=>{l?.dispose(),$.shadow.dispose(),c.dispose(),s?.dispose?.(),a.dispose(),e.traverse(B=>{B.geometry?.dispose(),B.material?.dispose(),B.isInstancedMesh&&B.dispose()})},T}var Bp={reef:"keys",hole:"keys",anemone:"gardner",kelp:"pinos",wreck:"shelf"},pp=t=>Math.max(0,Math.min(1,t));function Ip(t,U){let e=pp((t.submersion+.08)/.15),$=Math.exp(-Math.max(0,t.submersion)/7),i=Math.exp(-Math.max(0,t.clearance)/6),a=Re(U),_=Math.sqrt(lt(U)/3.6),s=Bp[U.id],c={kelp:.76,hole:.78,wreck:.84}[U.id]??1,o={[s]:[e*c*(.13+.25*i),1950+5300*i],waves:[e*_*(.06+.32*$),1100+3500*$]};return a&&(o.rain=[e*Math.sqrt(a)*(.06+.34*$),1250+6200*$]),U.weather==="storm"&&(o.storm=[e*_*(.17+.23*$),430+780*$]),{mix:o,wet:e,bed:s}}function Op(t,U){let e=U.getChannelData(0),$=U.sampleRate,i=Math.round(.12*$),a=Math.round(1.85*$),_=e.length-2*i-a;if(_<=a)throw new RangeError("Short hydrophone recording");let s=t.createBuffer(1,_,$),c=s.getChannelData(0);c.set(e.subarray(i,i+_));for(let o=0;o<a;o++){let n=Math.PI*.5*o/(a-1);c[o]=e[i+_+o]*Math.cos(n)+c[o]*Math.sin(n)}return s}async function dr(t){if(t.startsWith("data:")){let e=atob(t.slice(t.indexOf(",")+1)),$=new Uint8Array(e.length);for(let i=0;i<e.length;i++)$[i]=e.charCodeAt(i);return $.buffer}let U=await fetch(t);if(!U.ok)throw new Error("HTTP "+U.status);return U.arrayBuffer()}function Ah(t,U,e,$=U){let i=new Map;async function a(_,s){try{let c=await t.decodeAudioData(await dr(e[_]));if(i.get(_)!==s)return;let o=t.createBufferSource(),n=t.createBiquadFilter(),r=t.createGain();o.buffer=Op(t,c),o.loop=!0,n.frequency.value=s.cutoff,n.Q.value=-3,r.gain.value=0;let d=_==="waves"||_==="rain"||_==="storm";o.connect(n).connect(r).connect(d?$:U),o.start(0,Math.random()*o.buffer.duration),o.onended=()=>{o.disconnect(),n.disconnect(),r.disconnect()},Object.assign(s,{source:o,gain:r.gain,frequency:n.frequency})}catch(c){console.warn("Hydrophone recording unavailable",_,c)}}return(_,s,c,o)=>{let{mix:n,wet:r,bed:d}=Ip(_,s);for(let[H,h]of i)H in n||(i.delete(H),h.gain?.setTargetAtTime(0,o,.055),h.source?.stop(o+.4));for(let[H,[h,D]]of Object.entries(n)){if(!e[H])continue;let A=i.get(H);if(A)A.source&&(A.gain.setTargetAtTime(h,o,.065),A.frequency.setTargetAtTime(D,o,.14));else{let l={cutoff:D};i.set(H,l),a(H,l)}}i.get(d)?.source&&(c.deep*=.4,c.snaps=0),i.get("waves")?.source&&(c.surf*=1-.7*r),i.get("rain")?.source&&(c.rain*=1-.84*r)}}var Kc=t=>Math.max(0,Math.min(1,t)),{sin:ri,cos:rr,PI:Hr,exp:O_,sqrt:I_,random:Te}=Math;function Kp(t,U={}){let e=t.elapsed,$=Re(U),i=Kc((t.submersion+.08)/.15),a=1-i,_=O_(-t.depth/4.5),s=.8+.12*ri(.77*e)+.08*ri(1.32*e+.4),c=.75+.25*ri(.26*e+.41*rr(.7*e)),o=Math.min(1.3,Math.sqrt(lt(U)/3.6)),n=Kc((.18-Math.abs(t.submersion))/.18)*Kc(Math.abs(t.surfaceY-t.heave)*4),r=I_(Math.min(2.8,t.inhale)),d=I_(Math.min(2,t.exhale)),H=Kc(t.speed)*(.6+.4*s);return{deep:i*(.023+.012*c+_*$*.021),current:i*(.006+.024*H),fins:(.32+.68*i)*.054*t.kick,regulator:.046*r*(.87+.13*ri(33*e)),intake:(.031+.011*a)*r,exhaust:(.034+.031*i)*d*(.8+.2*ri(41*e+rr(23*e))),fill:.046*I_(t.fillRate),vent:.051*I_(t.ventRate),surf:(.012+.075*o)*s*(a+.55*_*i)+.039*n,wind:(.017+.059*$)*c*a,rain:$*(.064*a+.029*_*i)*s,bubbles:i*(t.exhale*11+t.ventRate*5),snaps:i*(U.id==="kelp"?.25:.95)*O_(-t.clearance/7)}}var xp={deep:[104,.86,-.15,.21],current:[359,.7,.23,.11],fins:[177,1.2,0,.042],regulator:[750,1.8,-.07,.036],intake:[2310,.91,.1,.041],exhaust:[253,1.36,.12,.033],fill:[2990,1.12,-.48,.02],vent:[537,.84,-.43,.024],surf:[432,.58,-.31,.13],wind:[148,.65,.27,.15],rain:[3590,.74,.15,.08]};function bh(t,U){let e=t.sampleRate,$=t.createBuffer(2,Math.ceil(e*(U?.042:.17)),e),i=$.getChannelData(0),a=$.getChannelData(1),_=Te();for(let s=0;s<(U?1:8);++s){let c=Math.floor(s*(.007+.006*Te())*e),o=U?2100+1700*Te():129+615*Te()**2,n=U?.0025:.005+2.3/o,r=.5*Hr*(.73*_+.27*Te()),d=rr(r),H=ri(r);for(let h=c;h<i.length;++h){let D=(h-c)/e,A=D/n;if(A>6)break;let l=(1-O_(-22*A))*O_(-A),T=ri(2*Hr*o*D*(1+.063*A)),B=2*Te()-1,b=l*(U?B+.2*T:.36*T+.11*B);i[h]+=d*b,a[h]+=H*b}}return $}function Sp(t){let U=t.createGain(),e=t.createDynamicsCompressor();U.gain.value=0,e.threshold.value=-9,e.knee.value=7,e.ratio.value=8,e.attack.value=.003,e.release.value=.19,U.connect(e).connect(t.destination);let $=X4(t,U),i={deep:$.water,current:$.water,fins:$.fins,surf:$.waves,wind:$.water,rain:$.waves},a=t.createBuffer(1,t.sampleRate*5,t.sampleRate),_=a.getChannelData(0);for(let r=0;r<_.length;r++)_[r]=2*Te()-1;let s=Object.entries(xp).map(([r,[d,H,h,D]])=>{let A=t.createBufferSource(),l=t.createBiquadFilter(),T=t.createStereoPanner(),B=t.createGain();return A.buffer=a,A.loop=!0,A.playbackRate.value=.94+.12*Te(),T.pan.value=h,l.type="bandpass",l.frequency.value=d,l.Q.value=H,B.gain.value=0,A.connect(l).connect(T).connect(B).connect(i[r]||$.mouth),A.start(0,Te()*a.duration),{key:r,gain:B.gain,tau:D,scale:I_(3*t.sampleRate*H/(Hr*d))}}),c=Array.from({length:12},()=>bh(t,!1)),o=Array.from({length:5},()=>bh(t,!0));function n(r,d,H){let h=t.createBufferSource(),D=t.createGain();h.buffer=r[Math.floor(Te()*r.length)],h.playbackRate.value=.82+.38*Te(),D.gain.value=H,h.connect(D).connect(r===o?$.reef:$.mouth),h.onended=()=>{h.disconnect(),D.disconnect()},h.start(d)}return{master:U,ears:$,channels:s,play:n,bubbles:c,snaps:o}}function Dh(t,U){let e,$,i,a,_,s,c,o=!1,n=0,r=0,d=1;return{enable(H){if(H&&!e){let h=globalThis.AudioContext||globalThis.webkitAudioContext;if(!h)return;e=new h,$=Sp(e),t&&(i=Ah(e,$.ears.reef,t,$.ears.waves)),a=U?.(e,$.ears.mouth,$.ears)}e&&(clearTimeout(_),o=H,s=e.currentTime,c=void 0,n=r=0,H?e.resume().catch(()=>{}):(a?.reset(s),_=setTimeout(()=>e.suspend().catch(()=>{}),280)),$.master.gain.setTargetAtTime(H?.73:0,s,.045))},tick(H,h,D){if(!o||e.state!=="running")return;let A=e.currentTime,l=Math.min(.25,Math.max(0,A-s));s=A,$.ears.tick(H,D,A);let T=Kp(H,D);i?.(H,D,T,A),a?.tick(H,D,T,A,l),c==null&&(c=H.submerged),(c?H.submersion<-.04:H.submersion>.04)&&(c=!c,r=H.impactAge<.6?.018:.11,n+=2),r*=O_(-l/.27),T.surf+=r,T.rain+=r*.36;for(let{key:B,gain:b,tau:x,scale:O}of $.channels)b.setTargetAtTime(T[B]*O,A,x);for(n+=T.bubbles*l;n>=1;)$.play($.bubbles,A+Te()*.046,.19+Te()*.17),n--;d-=T.snaps*l,d<=0&&($.play($.snaps,A,.026+.059*Te()),d=.17-Math.log(1-Te()))}}}var Ph="./pinos-7ITHK5IG.mp3";var Th="./keys-JMGU4XMP.mp3";var Bh="./shelf-NLFAHQKD.mp3";var ph="./gardner-6LXVBP6C.mp3";var Ih="./waves-NGH5W6MC.mp3";var Oh="./rain-CRQI27WN.mp3";var Kh="./storm-RU7XV24X.mp3";var xh={pinos:Ph,keys:Th,shelf:Bh,gardner:ph,waves:Ih,rain:Oh,storm:Kh};var Sh="./regulator-NZJXX3CF.mp3";var Xh={inhale:[[.1,1.84],[2.04,1.8],[3.94,1.9],[5.94,1.13],[7.17,1.54],[8.81,1.37]],exhale:[[10.28,3],[13.38,2.87],[16.35,2.83],[19.28,2.77],[22.15,2.76],[25.01,2.17],[27.28,1.76],[29.14,2.02]]};var Gh="./entry-O3HOMBCH.mp3";var ha={foot:[[.1,.33],[.53,.35]],rung:[[.98,.31],[1.39,.39]],impact:[[1.88,2.442]],air:[[4.422,1.93501],[6.45701,1.83701]]};var K_=(t,U,e)=>Math.max(U,Math.min(e,t));function fh(t,U,e){let $,i=1/0;for(let a of t){if(e===a)continue;let _=Math.abs(Math.log(a[1]/U))+.3*Math.random();_<i&&(i=_,$=a)}return $}function Lh(t,U,e={}){let $,i,a,_,s,c,o,n,r={},d=new Set,H=b=>dr(b).then(x=>t.decodeAudioData(x)),h=Promise.all([H(Sh).then(b=>{$=b}).catch(b=>console.warn("Regulator recording unavailable",b)),H(Gh).then(b=>{i=b}).catch(b=>console.warn("Entry recording unavailable",b))]);function D(b,[x,O],K,P,p=U,I=0,S=0){let G=O*S,m=t.createBufferSource(),C=t.createGain();m.buffer=b,m.playbackRate.value=P,C.gain.value=I,m.connect(C).connect(p);let E={source:m,gain:C.gain};return d.add(E),m.onended=()=>{m.disconnect(),C.disconnect(),d.delete(E),E.finished=!0},m.start(K,x+G,O-G),E}function A(b,x){!b||b.finished||b.released||(b.gain.setTargetAtTime(0,x,.022),b.source.stop(x+.12),b.released=!0)}function l(b){for(let x of d)A(x,b);a=_=null,s=null}function T(b,x){if(b===s&&i&&b.steps>o){let O=b.mode==="climb"?ha.rung:ha.foot;D(i,O[b.steps%O.length],x,.91+.16*Math.random(),e.fins,.68)}i&&b.impact&&b.impact!==n&&b.impactAge<.24&&D(i,ha.impact[0],x,1,e.waves,1.46,b.impactAge/ha.impact[0][1]),o=b.steps,n=b.impact}function B(b,x,O){let K=x==="inhale",P=(K?24:36)/b.bpm,p=fh(Xh[x],P,r[x]);r[x]=p;let I=K_(K?b.phase/.4:(b.phase-.4)/.6,0,1),S=I<.98?I:0;if(a=D($,p,O,K_(p[1]/P,.88,1.12),U,0,S),a.direction=x,!K&&i&&b.submersion<1.5){let G=r.air=fh(ha.air,P,r.air);_=D(i,G,O,K_(G[1]/P,.84,1.12),U,0,S)}}return{ready:h,reset:l,tick(b,x,O,K){if(b!==s&&l(K),T(b,K),s=b,!$)return;let P=K_((b.submersion+.06)/.13,0,1),p=Math.max(b.inhale,b.exhale),I=b.inhale>b.exhale?"inhale":"exhale";if((K-c>.23||I!==a?.direction||!p)&&(A(a,K),A(_,K),a=_=null),c=K,!a&&p>.028&&B(b,I,K),!a)return;let S=I==="inhale",G=Math.min(2.35,p)**.36;a.gain.setTargetAtTime((S?.94:1.12*P)*G,K,.023),_?.gain.setTargetAtTime(.82*(1-P)*G,K,.026),!a.finished&&(S?(O.regulator*=.13,O.intake*=.15):(O.exhaust*=_&&!_.finished?.13:1-.87*P,O.bubbles-=P*.9*b.exhale*11*K_((b.submersion+.08)/.15,0,1)))}}}function mh(t,U){t.innerHTML=`<canvas width="481" height="481" tabindex="0" aria-label="Seafloor survey. Move the pointer or use the arrow keys to sample depths."></canvas>
 <div><strong>Lovers Point</strong><p>North up \xB7 160 \xD7 160 m<br>The dashed circle marks the dive area.</p><output></output>
 <small>Survey grid only.<br>Point or use the arrow keys to check depth.</small></div>`;let e=t.querySelector("canvas"),$=t.querySelector("output"),i=e.getContext("2d"),a=i.createImageData(481,481);for(let o=0;o<=480;o++)for(let n=0;n<=480;n++){let r=(n-240)/3,d=(o-240)/3,H=ia(r,d),h=V0((16.2-H)/10.6,0,1),D=V0(1+(ia(r+1,d+1)-H)*.79,.48,1.35),A=(1-V0(Math.abs(H-Math.round(H))*26,0,1))*29,l=(o*481+n)*4;a.data[l]=(6+125*h*h)*D+A,a.data[l+1]=(43+202*h)*D+A,a.data[l+2]=(67+139*h)*D+A,a.data[l+3]=255}let _=0,s=0;function c(){_=V0(_,-80,80),s=V0(s,-80,80),i.putImageData(a,0,0),i.lineWidth=2,i.strokeStyle="#ecffffcc",i.setLineDash([8,7]),i.beginPath(),i.arc(240,240,U.radius*3,0,2*Math.PI),i.stroke(),i.setLineDash([]),i.strokeStyle="#ffdea6",i.lineWidth=4;let o=_*3+240,n=s*3+240;i.beginPath(),i.moveTo(o-15,n),i.lineTo(o+15,n),i.moveTo(o,n-15),i.lineTo(o,n+15),i.stroke(),$.textContent="E "+(596926.663+_).toFixed(1)+` m
N `+(4054250322e-3-s).toFixed(1)+` m
Depth `+ia(_,s).toFixed(2)+" m"}e.onpointermove=o=>{let n=e.getBoundingClientRect();_=Math.round(80*(o.clientX-n.left)/n.width-40)*2,s=Math.round(80*(o.clientY-n.top)/n.height-40)*2,c()},e.onkeydown=o=>{o.code.startsWith("Arrow")&&(o.preventDefault(),_+=2*((o.code==="ArrowRight")-(o.code==="ArrowLeft")),s+=2*((o.code==="ArrowDown")-(o.code==="ArrowUp")),c())},c()}var ne=(t,U)=>'<a href="'+t+'" target="_blank" rel="noreferrer">'+U+"</a>",Jp=ne("https://creativecommons.org/publicdomain/zero/1.0/","CC0"),Aa=(t,U,e,$=Jp)=>"<li>"+t+" \xB7 "+ne("https://freesound.org/people/"+t+"/sounds/"+U+"/",e)+" \xB7 "+$+"</li>";function Ch(){return`<article class="sources">
    <h3>Scuba breathing and boat entry</h3>
    <p>We cut, filtered and mixed four dive recordings with a breath performed through a funnel. We adjusted its pitch and timing to follow the airflow. A boat recording supplies the steps, ladder and splash.</p>
    <ul>
    ${Aa("klankbeeld","734301","240426 Scuba diving breathing apparatus bubbles 02",ne("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0"))}
    ${Aa("timsc","274491","Under water sounds while scuba diving")}
    ${Aa("sbvitug","634225","Scuba_bubbles.mp3")}
    ${Aa("TheScarlettWitch89","414940","Scuba Diver Breathing.m4a",ne("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0"))}
    ${Aa("davi-sh","490661","Underwater scuba diver")}
    ${Aa("Mixigodo","553563","Diver going underwater")}
    </ul>
    <h3>Ocean soundscapes</h3>
    <p>We filtered and mixed excerpts from seven hydrophone recordings from Monterey Bay, the Florida Keys and the Hawaiian Islands. The kelp forest uses recordings from elsewhere in Monterey Bay. Other sites use audio from similar habitats.</p>
    <p lang="en">NOAA Office of National Marine Sanctuaries and U.S. Navy (2020). ${ne("https://doi.org/10.25921/saca-sp25","SanctSound Raw Passive Acoustic Data")}. NOAA NCEI. Accessed 2026-12-29.</p>
    <h3>Seafloor specimens</h3>
    <p>We simplified and colored seven public domain scans from the ${ne("https://3d.si.edu/corals","Smithsonian National Museum of Natural History")} and The Hydrous. Colors and placement are estimates. At Bunaken Island, look left for a blue sea star and right for a bullmouth helmet shell in the sandy channel.</p>
    <p>USNM 74947, 1174917, 47056, 81450, 93379, E15868, 1127926.</p>
    <h3>Swimming motion</h3>
    <p>Rico Singleton \xB7 ${ne("https://commons.wikimedia.org/wiki/File:Shark_diving.webm","Shark diving")} \xB7 ${ne("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0")}. We measured tail beats frame by frame in footage from Nassau. We calibrated our models using these measurements and studies of ${ne("https://par.nsf.gov/servlets/purl/10328655","Caribbean reef sharks")} and ${ne("https://spo.nmfs.noaa.gov/sites/default/files/pdf-content/1982/804/webb.pdf","leopard sharks")}.</p>
    <p>Alexander R. Jenner \xB7 ${ne("https://commons.wikimedia.org/wiki/File:Hawksbill_Turtle_on_the_GBR.webm","Hawksbill Turtle on the GBR")} \xB7 ${ne("https://creativecommons.org/licenses/by-sa/4.0/","CC BY-SA 4.0")}. We estimated flipper stroke rates from hawksbill footage and modeled stroke phases using a ${ne("https://pmc.ncbi.nlm.nih.gov/articles/PMC9622894/","green turtle study")}. Both videos were used only for analysis.</p>
    <h3>Maps and depth surveys</h3>
    <p>${ne("https://doi.org/10.1029/2019EA000658","SRTM15+")} \xB7 GMT \xB7 ${ne("https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/","Natural Earth")}. The kelp forest uses measured seafloor depths from ${ne("https://cmgds.marine.usgs.gov/data/csmp/OffshoreMonterey/metadata/Bathymetry_2m_OffshoreMonterey_metadata.faq.html","USGS Offshore Monterey")}.</p>
    <p class="note">All simulation assets are available offline. You need an internet connection to open these source links.</p>
  </article>`}var hr="dive-atlas/survey/1";function Tt(t,U){if(!t)throw new Error(U)}var ba=(t,U,e)=>Number.isFinite(t)&&t>=U&&t<=e;function Fh(t){Tt(Array.isArray(t)&&t.length>=2&&t.length<=5e4,"Use a profile with 2 to 50,000 samples.");let U=-1;return t.map((e,$)=>(Tt(Array.isArray(e)&&e.length===2&&ba(e[0],0,86400)&&e[0]>U&&ba(e[1],0,500),"Check sample "+($+1)+". Times must increase and depths must be in meters."),U=e[0],[U,e[1]]))}function Qp(t){let U=t.trim().split(/\r?\n/).filter(_=>_.trim()),e=_=>_.split(/[,;\t]/).map(s=>s.trim().replace(/^"(.*)"$/,"$1").trim()),$=e(U[0]||"").map(_=>_.toLowerCase().replace(/[\s_()[\]]/g,"")),i=$.findIndex(_=>["time","times","elapsed","elapseds","seconds","\u65F6\u95F4","\u65F6\u95F4\u79D2","\u79D2"].includes(_)),a=$.findIndex(_=>["depth","depthm","\u6DF1\u5EA6","\u6DF1\u5EA6\u7C73"].includes(_));return i!==-1&&a!==-1?U.shift():(i=0,a=1),Fh(U.map(_=>{let s=e(_),c=s[i]||"",o=c.split(":");return[o.length<=3&&o.every((d,H)=>/^\d+(\.\d+)?$/.test(d)&&(!H||+d<60))?o.reduce((d,H)=>d*60+Number(H),0):NaN,/^\d+(\.\d+)?$/.test(s[a])?Number(s[a]):NaN]}))}function gh(t,U){let e=0,$=t.length-1;for(;$-e>1;){let c=e+$>>1;t[c][0]<=U?e=c:$=c}let[i,a]=t[e],[_,s]=t[$];return a+(s-a)*Math.max(0,Math.min(1,(U-i)/(_-i)))}function kh(t,U){Tt(t?.schema===hr&&t.site===U,"Choose a field survey JSON file for this site. Simulated dive logs cannot be imported.");let e=Fh(t.profile),$=(a,_)=>typeof a=="string"&&a.trim()&&a.length<=_&&!/[\u0000-\u0008]/.test(a);Tt($(t.source,150),"Enter the creator or data source."),Tt(typeof t.date=="string"&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&Number.isFinite(Date.parse(t.date))&&new Date(t.date).toISOString().slice(0,10)===t.date,"Enter a valid survey date."),Tt(["private","CC BY 4.0","CC0 1.0"].includes(t.license)&&t.consent===!0,"Select a license and confirm that you have permission to use this record."),Tt(ba(t.offset,-86400,86400),"Enter a video offset between \u221286,400 and 86,400 seconds."),Tt(Array.isArray(t.observations)&&t.observations.length<=300,"A survey can have up to 300 observations.");let i=t.observations.map(a=>(Tt(ba(a?.time,e[0][0],e.at(-1)[0])&&$(a.note,280),"Check that each observation falls within the profile and has a note of 1 to 280 characters."),{time:a.time,depth:+gh(e,a.time).toFixed(2),note:a.note.trim()}));return{schema:hr,site:U,source:t.source.trim(),date:t.date,license:t.license,consent:!0,offset:t.offset,profile:e,observations:i}}function lr(t){return Math.floor(t/60)+" min "+(t%60).toFixed(1)+" s"}function Rh(t,U){t.innerHTML=`
  <style>
  .record-input{margin:0 0 16px;font-size:15px;color-scheme:dark}
  .record-input :is(input:not([type=checkbox]),textarea,select,video,svg){width:100%;margin-top:6px;accent-color:var(--mint);font-size:16px}
  .record-input .picker{display:block;position:relative;padding:12px 14px;border:1px solid var(--line);border-radius:8px;color:var(--mint);background:#092d3c}
  .record-input .picker input[type=file]{position:absolute;inset:0;height:100%;margin:0;opacity:0;cursor:pointer}
  .record-input .picker:focus-within{outline:2px solid var(--mint);outline-offset:3px}
  .record-input video{max-height:240px}
  .record-input svg{height:94px;background:#031722;border-radius:9px;touch-action:pan-y}
  .record-input [role=status]{color:var(--mint);font-size:14px;overflow-wrap:anywhere}
  .record-input [data-notes] div{display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--line)}
  .record-input [data-notes] button{white-space:normal;overflow-wrap:anywhere;text-align:left;padding:9px 2px;min-height:40px}
  .record-input [data-notes] button:first-child{flex:1;justify-content:start}
  .record-input button:disabled{opacity:.48}
  </style>
  <section class="record-input">
    <small>Review dive computer data on this device. Video stays local and out of the JSON file. Export your draft before closing or importing another file.</small>
    <label class="picker">Open depth CSV or survey JSON<input data-file type="file" accept=".csv,.json,text/csv,application/json"></label>
    <small>Use seconds or mm:ss for time and meters for depth. The CSV header <code>time_s,depth_m</code> is optional.</small>
    <div role="status" data-info></div>
    <div data-editor hidden>
      <label class="picker">Choose a dive video to sync (optional)<input data-video type="file" accept="video/*"></label>
      <video hidden playsinline controls></video>
      <label>Dive time when the video starts (seconds)<input data-offset type="number" min="-86400" max="86400" step="any" value="0"></label>
      <small data-sync></small>
      <svg viewBox="0 0 400 90" preserveAspectRatio="none" aria-label="Dive profile with depth increasing downward">
        <path fill="#85ffdf22" stroke="var(--mint)" stroke-width="1.5"/>
        <line stroke="#ffce8b" stroke-width="2" y1="0" y2="90"/>
      </svg>
      <input data-slider type="range" aria-label="Dive time in seconds" step="any">
      <div data-read role="status"></div>
      <label>Observation<textarea rows="2" data-note maxlength="280" placeholder="Red algae in a crevice on the right"></textarea></label>
      <button type="button" data-add class="outline">Add note at this time</button>
      <div data-notes></div>
      <label>Survey date<input type="date" data-date></label>
      <label>Credit and data source<input data-source maxlength="150" placeholder="Creator, project or record ID"></label>
      <label>Survey license<select data-license><option value="private">Private use only</option><option>CC BY 4.0</option><option>CC0 1.0</option></select></label>
      <label><input type="checkbox" data-consent> I have permission to use this record under the selected terms and have checked it for personal information.</label>
      <div role="status" data-result></div>
      <div class="buttons"><button type="button" class="primary" data-save>Export survey JSON</button></div>
    </div>
  </section>`;let e=t.querySelector(".record-input"),$=T=>e.querySelector("[data-"+T+"]"),i=e.querySelector("video"),a=$("slider"),_=$("offset"),s,c=0,o=[],n=[],r,d,H;function h(){i.pause(),i.removeAttribute("src"),i.load(),i.hidden=!0,s&&URL.revokeObjectURL(s),s=null,$("sync").textContent=""}function D(T,B=!0){H=Math.min(d,Math.max(r,T));let b=400*(H-r)/(d-r),x=e.querySelector("line");if(x.setAttribute("x1",b),x.setAttribute("x2",b),a.value=H,$("read").textContent=lr(H)+" \xB7 "+gh(o,H).toFixed(2)+" m",B&&s&&Number.isFinite(i.duration)){let O=H-_.valueAsNumber,K=ba(O,0,i.duration);$("sync").textContent=K?"Video synced to profile":"Selected time is outside the video",K?i.currentTime=O:i.pause()}}let A=e.querySelector("svg");A.onclick=T=>D(r+(d-r)*(T.clientX-A.getBoundingClientRect().left)/A.clientWidth),a.oninput=()=>D(+a.value),_.oninput=()=>D(H),$("video").onchange=T=>{let B=T.target.files[0];B&&(h(),i.src=s=URL.createObjectURL(B),i.hidden=!1,T.target.value="")},i.onloadedmetadata=()=>{s&&D(H)},i.onerror=()=>{s&&($("sync").textContent="This browser cannot play the video. Try another format.")},i.ontimeupdate=()=>{let T=i.currentTime+_.valueAsNumber;s&&ba(T,r,d)&&!i.seeking&&(D(T,!1),$("sync").textContent="Video synced to profile")};function l(){let T=$("notes");T.replaceChildren();for(let B of n){let b=document.createElement("div"),x=document.createElement("button"),O=document.createElement("button");O.type=x.type="button",x.textContent=lr(B.time)+" \xB7 "+B.note,x.onclick=()=>{i.pause(),D(B.time)},O.textContent="Delete",O.onclick=()=>{n=n.filter(K=>K!==B),l()},b.append(x,O),T.append(b)}}return $("add").onclick=()=>{let T=$("note").value.trim();if(!T){$("note").focus();return}if(n.length>=300){$("result").textContent="A survey can have up to 300 observations.";return}n.push({time:Math.max(r,Math.min(d,+H.toFixed(3))),note:T}),n.sort((B,b)=>B.time-b.time),$("note").value="",l()},$("file").onchange=async T=>{let B=T.target.files[0];if(!B)return;let b=++c;T.target.value="";try{Tt(B.size<=4*1024*1024,"Choose a CSV or JSON file no larger than 4 MB.");let x=await B.text();if(b!==c)return;let O=/\.json$/i.test(B.name)?kh(JSON.parse(x),U.id):{profile:Qp(x)};h(),o=O.profile,n=O.observations||[];for(let p of["source","date","note","license"])$(p).value=O[p]??(p==="license"?"private":"");$("consent").checked=!1,$("result").textContent="",_.value=O.offset??0,a.min=r=o[0][0],a.max=d=o.at(-1)[0];let K=o.reduce((p,I)=>Math.max(p,I[1]),0),P=o.map(([p,I])=>(400*(p-r)/(d-r)).toFixed(2)+" "+(3+84*I/(K||1)).toFixed(2));A.querySelector("path").setAttribute("d","M"+P.join(" L")+" L400 0 L0 0 Z"),$("info").textContent=o.length+" samples \xB7 Max depth "+K+" m \xB7 "+lr(d-r),$("editor").hidden=!1,l(),D(r)}catch(x){$("info").textContent=x instanceof SyntaxError?"Invalid JSON file.":x.message}},$("save").onclick=()=>{try{Tt(!$("note").value.trim(),"Add or clear your pending note before exporting.");let T=kh({schema:hr,site:U.id,profile:o,observations:n,source:$("source").value,date:$("date").value,license:$("license").value,consent:$("consent").checked,offset:_.valueAsNumber},U.id),B=document.createElement("a");B.download="survey-"+U.id+"-"+T.date+".json",B.href=URL.createObjectURL(new Blob([JSON.stringify(T)],{type:"application/json"})),B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),3e4),$("result").textContent="Survey exported. Review your notes and credits before sharing."}catch(T){$("result").textContent=T.message}},()=>{c++,h(),e.remove()}}var q0=t=>document.getElementById(t),TU=(t,U)=>q0(t).onclick=U,IU=(t,U)=>q0(t).textContent=U,gt=q0("panel"),Mh=Dh(xh,Lh),OU,z0,W0,fe=!1,u$=!1,Bt=!1,S_=performance.now(),xc=0,x_=1,Sc=[],Hi=[],Ar=!1,X_,Da=0,fc=new Set,Ft={x:0,y:0},Xc=new Map,Pa=C4(),uh;function Wh(t,U,e=.0026*Pa.sensitivity){W0.mode&&!["deck","seat","swim"].includes(W0.mode)||(W0.yaw+=t*e,W0.pitch=V0(W0.pitch-U*e,-1.52,1.52))}var Ta=k4(q0("look"),()=>fe&&!Bt,Wh,L_),Ba,li="clear",Jh;q0("preview").append(q0("ocean"));try{Ba=I4(q0("ocean"))}catch(t){throw IU("boot","WebGL 2 is unavailable. Enable hardware acceleration or try a recent version of Chrome or Safari."),t}try{Hi=JSON.parse(localStorage.getItem("da.logs.v1")||"[]")}catch{}var br=t=>[Math.floor(t/60),Math.floor(t%60)].map(U=>String(U).padStart(2,"0")).join(":"),Ep=t=>(Math.round(t/Math.PI*180)%360+360)%360;document.querySelectorAll("[data-icon]").forEach(t=>t.insertAdjacentHTML("afterbegin",$d(t.dataset.icon)));var Mp=S4(q0("map"),t=>{!fe&&!Bt&&wh(t)}),Gc={clear:"Clear",rain:"Rain",storm:"Storm"};function Lc(){cancelAnimationFrame(Jh),Jh=requestAnimationFrame(()=>{!fe&&OU&&q0("preview").clientWidth&&(Ba.resize(),OU.tick(0,{},!1))})}vs.onLoad=Lc;vs.onProgress=t=>{!fe&&(t.startsWith("data:image/jpeg")||/\.jpg(?:\?|$)/i.test(t))&&Lc()};function Dr(){z0.weather=li,n_(z0,Pa),IU("vis",Math.round(t$(z0,z0.spawn.depth)));for(let t of q0("weather").children)t.setAttribute("aria-pressed",t.dataset.sky===li);Lc()}function mc(t){OU?.dispose(),z0={...t,weather:li},n_(z0,Pa),OU=hh(z0,Ba),W0=OU.d,IU("name",t.name),IU("eng",t.kind),IU("place",t.country+"  /  "+t.region),IU("flow",t.flow.toFixed(2)),IU("temp",t.temp),IU("ordinal",String(_e.findIndex(U=>U.id===t.id)+1).padStart(2,"0")+" / "+String(_e.length).padStart(2,"0")),IU("position",x4(t)),q0("start").firstChild.nodeValue=OU.vessel?"Start on boat":"Start dive",Mp(z0),Dr(),S_=performance.now()}function wh(t){t.id!==z0.id&&mc(t),window.history.replaceState(null,"","#"+z0.id)}function Pr(t){let U=_e.findIndex(e=>e.id===z0.id);wh(_e[(U+t+_e.length)%_e.length])}TU("settings",()=>{J$(z0.name+" \xB7 "+Gc[li],"Settings",'<div class="tuning"></div><div class="buttons"><button id="apply" class="primary">Done</button><button id="surface" class="outline">Start at surface</button></div>'),td(gt.querySelector(".tuning"),z0,Pa,Dr),OU.vessel&&(q0("surface").insertAdjacentHTML("afterend",'<button id="underwater" class="outline">Start underwater</button>'),TU("underwater",()=>G_("underwater"))),TU("apply",hi),TU("surface",()=>G_("surface"))});TU("prev",()=>Pr(-1));TU("next",()=>Pr(1));for(let t of q0("weather").children)t.onclick=()=>{li=t.dataset.sky,Dr()};onhashchange=()=>{let t=_e.find(U=>U.id===location.hash.slice(1));t&&!fe&&!Bt&&t.id!==z0.id&&mc(t)};function pa(){q0("sound").innerHTML=$d(u$?"off":"on"),q0("sound").setAttribute("aria-pressed",!u$),Mh.enable(Ar&&!u$&&!Bt&&!document.hidden)}TU("sound",()=>{u$=!u$,pa()});function Cc(){fc.clear(),Xc.clear(),Ft.x=Ft.y=0,q0("stick").firstChild.style.transform="",document.querySelectorAll(".pressed").forEach(t=>t.classList.remove("pressed"))}function hi(){X_?.(),X_=null,gt.close(),Bt=!1,S_=performance.now(),Cc(),pa(),fe&&Ta.engage()}function J$(t,U,e){X_?.(),X_=null,Cc(),Bt=!0,Ta.release(),pa(),q0("dialogBody").innerHTML='<div class="eyebrow">'+t+"</div><h2>"+U+"</h2>"+e,gt.open||gt.showModal(),gt.scrollTop=0}TU("close",hi);gt.oncancel=t=>{t.preventDefault(),hi()};gt.onclick=t=>{if(t.target===gt){let U=gt.getBoundingClientRect();(t.clientX<U.left||t.clientX>U.right||t.clientY<U.top||t.clientY>U.bottom)&&hi()}};var Vh='<p class="note">Simulation only. Conditions, gas supply and nitrogen loading are estimates. Do not use this simulation for dive planning, training or navigation.</p>',qh=`<p>At Bunaken Island, walk to the yellow-edged seat on the right with WASD. Press G to sit, then G again to roll back into the sea. Press X to stand up instead. Swim to the yellow ladder at the surface and press G to climb aboard. Other sites start underwater. For a different entry, open Settings on the map. Look down and kick to descend. You keep gliding after you stop kicking, and the current can carry you.</p>
 <div class="row"><span>Swim</span><b>WASD</b></div>
 <div class="row"><span>Look around</span><b>Mouse or arrow keys</b></div>
 <div class="row"><span>Inflate / vent BCD</span><b>E / Q</b></div>
 <div class="row"><span>Inhale / exhale more</span><b>Space / C</b></div>
 <div class="row"><span>Equalize / dive light</span><b>R / F</b></div>
 <div class="row"><span>Particles / brightness</span><b>[ ] / \u2212 =</b></div>
 <div class="row"><span>Pause / hide gauges</span><b>Esc or P / H</b></div>
 <p>Esc releases the pointer and pauses the dive. Click the scene to recapture it, or drag to look around. On a touchscreen, use the left stick to swim and drag on the right to look around.</p>
 <p>Tap E or Q for a small buoyancy change, or hold for a larger one. Space and C shift your average lung volume while breathing continues.</p>
 <p>The simulation starts with a 12 L tank of air at 200 bar and 21% oxygen. Depth and exertion increase air use. NDL is a simplified estimate of time remaining before a decompression stop would be required.</p>
 <p>Try kicking near sand, then turn to watch the cloud drift away. You can swim at the surface. To descend again, hold Q, look down and kick. As your tank gets lighter, adjust the BCD to compensate. Choose End dive in the pause menu to see your depth profile.</p>`+Vh,jh=()=>J$("FIELD SOURCES","Recordings and specimens",Ch());TU("credits",jh);TU("help",()=>{J$("FIELD MANUAL","Controls",qh+'<button id="manualCredits" class="outline">Credits</button>'),TU("manualCredits",jh)});var Wp={hole:["Caribbean reef sharks, bluestriped grunts and French angelfish","https://www.travelbelize.org/attraction/blue-hole/"],kelp:["leopard sharks, blue rockfish and se\xF1orita wrasses","https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest"],wreck:["longfin batfish and goldband fusiliers","https://fishesofaustralia.net.au/home/species/542"],anemone:["ocellaris clownfish, coral hinds and anthias","https://doi.org/10.1007/s10641-010-9606-0"],reef:["hawksbill turtles, bluestriped grunts and French angelfish","https://naturalhistory.si.edu/research/ccre"]},Qh=(t,U)=>'<a href="'+t+'" target="_blank" rel="noreferrer">'+U+"</a>";function wp(){let[t,U]=Wp[z0.id];J$(z0.kind,z0.name,(OU.vessel?"<p>Walk to the yellow-edged seat on the right. Press G to sit, then G again to roll back into the sea. Swim to the yellow ladder at the surface and press G to climb aboard.</p>":"")+"<p>"+z0.brief+'</p><div class="row"><span>Entry</span><b>'+(OU.vessel?"Boat \xB7 backward roll":z0.spawn.depth+" m \xB7 neutral buoyancy")+'</b></div><div class="row"><span>Temp / visibility / current</span><b>'+z0.temp+" \xB0C \xB7 "+Math.round(t$(z0,z0.spawn.depth))+" m \xB7 "+z0.flow+" m/s</b></div><p>Look for "+t+".</p><b>"+z0.coverage+"</b>"+(z0.id==="kelp"?'<div id="survey"></div>':"")+"<p>"+z0.survey+" "+z0.accuracy+'</p><p class="note">Fish locations and numbers, weather, temperature and currents are simulated. No live data is used. '+Qh(z0.source,"Site source")+"\u2002"+Qh(U,"Wildlife source")+"</p>"+Vh+'<div class="buttons"><button class="primary" id="begin">Start dive</button><button class="outline" id="submit">Add field notes</button></div>'),z0.id==="kelp"&&mh(q0("survey"),z0),OU.vessel&&IU("begin","Start on boat"),TU("begin",()=>G_()),TU("submit",Zh)}function Zh(){J$("FIELD NOTES",z0.name,'<div id="records"></div>'),X_=Rh(q0("records"),z0)}TU("brief",wp);function Vp(t){let U=t.profile,e=U.reduce((i,a)=>Math.max(i,a),1),$=U.map((i,a)=>(a?"L":"M")+(a*400/Math.max(1,U.length-1)).toFixed(1)+","+(i*78/e+4).toFixed(1)).join(" ");return'<svg class="profile" viewBox="0 0 400 90" preserveAspectRatio="none"><path d="'+$+' L400 0H0Z" fill="#7effe218"/><path d="'+$+'" stroke="#85ffdf" stroke-width="2" fill="none"/></svg>'}function Nh(t){return'<div class="row"><b>'+_e.find(U=>U.id===t.site)?.name+(Gc[t.weather]?" \xB7 "+Gc[t.weather]:"")+(t.waveHeight?" \xB7 "+t.waveHeight+" m waves":"")+"</b><small>"+new Date(t.date).toLocaleString("en",{dateStyle:"medium",timeStyle:"short"})+"</small></div>"+Vp(t)+'<div class="row"><span>'+br(t.time)+"</span><span>Max depth "+t.depth+" m</span><span>Air used "+t.gas+" bar</span></div>"}TU("logs",()=>{J$("LOCAL HISTORY","Dive log",'<p class="note">This browser keeps your 30 most recent simulated dives on this device.</p>'+(Hi.length?Hi.map(Nh).join(""):"<p>Finish your first dive to see your depth profile, time underwater and air use here.</p>")+'<div class="buttons"><button class="outline" id="submit">Add field notes for '+z0.name+"</button></div>"),TU("submit",Zh)});function G_(t){fe||(t==="surface"?OU.surfaceStart():OU.vessel&&t!=="underwater"&&OU.boatStart(),fe=!0,Ar=!0,Sc=[W0.depth],xc=0,x_=1,Da=0,document.body.prepend(q0("ocean")),Ba.resize(),IU("tuningStatus",""),q0("game").dataset.mode=W0.mode||"swim",q0("menu").hidden=!0,q0("game").hidden=!1,q0("game").classList.remove("minimal"),q0("torch").classList.remove("active"),IU("area",z0.name+" \xB7 "+Gc[li]),hi(),OU.tick(0,{},!0),zh(),S_=performance.now())}TU("start",()=>G_());function Yh(t){let U={site:z0.id,weather:li,waveHeight:lt(z0),date:Date.now(),time:W0.elapsed,depth:W0.maxDepth.toFixed(1),gas:(200-W0.bar).toFixed(1),profile:Sc.concat([+W0.depth.toFixed(2)])};Hi.unshift(U),Hi=Hi.slice(0,30);try{localStorage.setItem("da.logs.v1",JSON.stringify(Hi))}catch{}fe=!1,Ar=!1,q0("game").hidden=!0,q0("menu").hidden=!1,q0("preview").append(q0("ocean")),mc(z0),J$("DIVE LOG",t,Nh(U)+'<div class="buttons"><button id="again" class="primary">Dive again</button><button class="outline" id="return">Back to map</button></div>'),TU("again",()=>G_()),TU("return",hi)}var Eh=()=>u$?"Unmute":"Mute";function L_(){!fe||Bt||(J$("OCEAN","Dive paused",'<div class="row"><span>'+z0.name+"\u2002"+br(W0.elapsed)+"</span><b>"+W0.depth.toFixed(1)+" m \xB7 "+W0.bar.toFixed(1)+' bar</b></div><div class="row"><span>Oxygen / ambient pressure</span><b>'+W0.ppo2.toFixed(2)+" / "+W0.pressure.toFixed(2)+' bar</b></div><div class="row"><span>Ventilation / net buoyancy</span><b>'+W0.rmv.toFixed(1)+" L/min \xB7 "+W0.buoyancy.toFixed(2)+' kg</b></div><div class="row"><span>Current / bottom clearance</span><b>'+Math.hypot(OU.flow.x,OU.flow.z).toFixed(2)+" m/s \xB7 "+W0.clearance.toFixed(1)+' m</b></div><div class="buttons"><button class="primary" id="resume">Resume</button><button class="outline" id="end">End dive</button><button class="outline" id="toggleSound">'+Eh()+'</button></div><div class="tuning"></div><details><summary style="margin-top:24px;cursor:pointer">Controls</summary>'+qh+"</details>"),td(gt.querySelector(".tuning"),z0,Pa,()=>{}),TU("resume",hi),TU("end",()=>Yh("Dive complete")),TU("toggleSound",()=>{u$=!u$,IU("toggleSound",Eh()),pa()}))}TU("pause",L_);function vh(){OU.lamp=!OU.lamp,q0("torch").classList.toggle("active",OU.lamp)}TU("torch",vh);function f_(t=!1){return!fe||Bt||!OU.vessel?.interact(t)?!1:(Cc(),xc=0,!0)}TU("interact",()=>f_());TU("standUp",()=>f_(!0));q0("look").addEventListener("pointerdown",t=>{t.button===0&&Ta.locked()&&f_()});addEventListener("keydown",t=>{if(Bt)return;if(!fe){!t.repeat&&(t.code==="ArrowRight"||t.code==="ArrowLeft")&&(t.preventDefault(),Pr(t.code==="ArrowRight"?1:-1));return}if(t.code==="Escape"||t.code==="KeyP"){t.preventDefault(),L_();return}if((t.code==="Space"||t.code.startsWith("Arrow"))&&t.preventDefault(),t.repeat||t.ctrlKey||t.altKey||t.metaKey)return;let U=m4(z0,Pa,t.code);if(U){t.preventDefault(),IU("tuningStatus",U),clearTimeout(uh),uh=setTimeout(()=>IU("tuningStatus",""),1550);return}if(["KeyG","Enter"].includes(t.code)||t.code==="KeyE"&&W0.onDeck){t.preventDefault(),f_();return}if(t.code==="KeyX"){f_(!0);return}t.code==="KeyF"&&vh(),t.code==="KeyH"&&q0("game").classList.toggle("minimal"),fc.add(t.code)});addEventListener("keyup",t=>fc.delete(t.code));addEventListener("blur",()=>{Cc(),L_()});document.onvisibilitychange=()=>{document.hidden&&L_(),pa()};var We=t=>fc.has(t)||[...Xc.values()].includes(t);for(let t of document.querySelectorAll("[data-act]"))t.onpointerdown=U=>{t.setPointerCapture(U.pointerId),Xc.set(U.pointerId,t.dataset.act),t.classList.add("pressed")},t.onlostpointercapture=U=>{Xc.delete(U.pointerId),t.classList.remove("pressed")};function yh(t,U,e){let $,i,a;t.onpointerdown=_=>{$!=null||t===q0("look")&&Ta.locked()||($=_.pointerId,i=_.clientX,a=_.clientY,t.setPointerCapture($),U(0,0,i,a))},t.onpointermove=_=>{$===_.pointerId&&(U(_.clientX-i,_.clientY-a,_.clientX,_.clientY),i=_.clientX,a=_.clientY)},t.onlostpointercapture=_=>{_.pointerId===$&&($=null,e?.())}}yh(q0("look"),(t,U)=>{!Ta.locked()&&!Bt&&Wh(t,U,.005)});yh(q0("stick"),(t,U,e,$)=>{let i=q0("stick").getBoundingClientRect(),a=e-i.left-i.width/2,_=$-i.top-i.height/2,s=Math.max(36,Math.hypot(a,_));Ft.x=a/s,Ft.y=-_/s,q0("stick").firstChild.style.transform="translate("+Ft.x*36+"px,"+-Ft.y*36+"px)"},()=>{Ft.x=Ft.y=0,q0("stick").firstChild.style.transform=""});function qp(t){return(!W0.mode||["deck","seat","swim"].includes(W0.mode))&&(W0.yaw+=(We("ArrowRight")-We("ArrowLeft"))*1.33*t,W0.pitch=V0(W0.pitch+(We("ArrowUp")-We("ArrowDown"))*t,-1.52,1.52)),{forward:Ft.y+We("KeyW")-We("KeyS"),strafe:Ft.x+We("KeyD")-We("KeyA"),inflate:We("KeyE"),vent:We("KeyQ"),equalize:We("KeyR"),breath:We("Space")-We("KeyC")}}function jp(){let t=W0.mode||"swim",{action:U,distance:e,dir:$}=OU.vessel?.info()||{};q0("game").dataset.mode=t,q0("entryPanel").hidden=!U&&t!=="deck",q0("interact").hidden=!U,q0("standUp").hidden=t!=="seat",q0("interact").lastElementChild.textContent=U||"",IU("deckNote",t==="deck"?"Starboard seat \xB7 "+e.toFixed(1)+" m":t==="seat"?"Seated":"");let i="";if(OU.vessel&&t==="swim"&&!U&&W0.depth<1.45&&e<18){let a=Math.round($*180/Math.PI);i=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(a/45)+8)%8]+" Ladder \xB7 "+e.toFixed(1)+" m",e<1.24&&W0.depth>.82&&(i+=" \xB7 Surface to climb")}return IU("ladder",i),!!U}function zh(){let t=Ep(W0.yaw);IU("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round(t/45)%8]+"  "+String(t).padStart(3,0)+"\xB0"),q0("ticks").style.backgroundPositionX=-t*1.2+"px",IU("depth",W0.depth.toFixed(1)),IU("bar",W0.bar.toFixed(1)),IU("ndl",W0.ndl>=99?"99+":W0.ndl),IU("timer",br(W0.elapsed)),q0("air").style.width=W0.bar/2+"%",q0("lungs").firstChild.style.width=V0(100*(W0.lungs-1.5)/4,2,100)+"%",IU("detail","BCD "+W0.bcd.toFixed(1)+" L\u2002"+(W0.ascent>=0?"Up ":"Down ")+Math.abs(W0.ascent).toFixed(1)+" m/min\u2002"+(W0.inhale>0?"Inhale":"Exhale")+" "+Math.round(W0.bpm)+" breaths/min");let U=W0.alerts.slice();OU.haze>.085&&U.push("Stirred-up sand \xB7 Reduced visibility"),OU.edge&&U.push("Edge of the dive site \xB7 Turn back"),IU("warning",U.join(" \xB7 "));let e="",$=jp();W0.mode==="deck"&&!$?e="WASD to walk \xB7 Approach the yellow-edged seat":$||W0.mode&&W0.mode!=="swim"?e="":W0.depth<.35?e="Surface \xB7 Hold Q, look down and kick to descend \xB7 Esc to pause":W0.elapsed<6?matchMedia("(pointer:coarse)").matches?e="Left stick to swim \xB7 Drag to look around":e=Ta.fallback?"Move the mouse to look \xB7 Click to recapture \xB7 Esc to pause":"Mouse to look \xB7 W to swim \xB7 Esc to pause":W0.elapsed<11&&(e="Tap E or Q to adjust buoyancy \xB7 R to equalize"),IU("hint",e)}function UA(t){let U=(t-S_)*.001,e=V0(U,0,.25);if(S_=t,fe&&!Bt&&!document.hidden){let $=qp(e);OU.tick(e,$,!0),Mh.tick(W0,$,z0),t>=xc&&(zh(),xc=t+80),W0.elapsed>=Sc.length&&Sc.push(+W0.depth.toFixed(2)),W0.outOfGas&&Yh("Out of air"),Da=U>.043?Da+1:Math.max(0,Da-1),Da>24&&x_>.61&&(x_*=.8,Ba.resize(x_),Da=0)}requestAnimationFrame(UA)}addEventListener("resize",()=>fe?Ba.resize(x_):Lc());mc(_e.find(t=>t.id===location.hash.slice(1))||_e[0]);pa();q0("boot").hidden=!0;requestAnimationFrame(UA);})();
