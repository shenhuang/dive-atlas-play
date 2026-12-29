(()=>{function Cd(t,U,e,$,i,a){let s=$?a?-.295:-.043:0,_=$?Math.sin(e*.21)*.025+(a&&i.id!=="wreck"?.325:0):0;if(t.position.set(U.x,U.eyeY??-U.depth,U.z),U.explore){t.rotation.set(U.pitch,-U.yaw,0,"YXZ");return}t.rotation.set(U.pitch+(U.entryPitch||0)+.003*Math.cos(e*.88)+s,-U.yaw-_,(U.entryBank||0)+.005*Math.sin(e*.81)-.009*U.vx,"YXZ"),U.rig&&t.quaternion.premultiply(U.rig)}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var uA=0,Jd=1,kA=2;var ol=1,No=2,zt=3,xt=0,fe=1,TU=2,G$=0,Wi=1,gd=2,Qd=3,Md=4,CA=5,Ui=100,JA=101,gA=102,QA=103,MA=104,EA=200,WA=201,VA=202,qA=203,Rn=204,Gn=205,jA=206,wA=207,ZA=208,YA=209,NA=210,yA=211,vA=212,zA=213,UT=214,Xn=0,xn=1,fn=2,wi=3,Ln=4,Fn=5,un=6,kn=7,z_=0,eT=1,tT=2,X$=0,$T=1,iT=2,aT=3,sT=4,_T=5,cT=6,nT=7,Ed="attached",oT="detached",rl=300,Zi=301,Yi=302,Cn=303,Jn=304,Uc=306,De=1e3,t$=1001,ya=1002,ne=1003,yo=1004;var Qi=1005;var LU=1006,qa=1007;var ee=1008;var Ne=1009,dl=1010,Hl=1011,va=1012,vo=1013,ti=1014,dt=1015,oi=1016,zo=1017,Ur=1018,Ni=1020,ll=35902,hl=1021,Al=1022,xe=1023,Tl=1024,bl=1025,Vi=1026,yi=1027,hs=1028,er=1029,Il=1030,tr=1031;var $r=1033,I_=33776,P_=33777,D_=33778,B_=33779,gn=35840,Qn=35841,Mn=35842,En=35843,Wn=36196,Vn=37492,qn=37496,jn=37808,wn=37809,Zn=37810,Yn=37811,Nn=37812,yn=37813,vn=37814,zn=37815,Uo=37816,eo=37817,to=37818,$o=37819,io=37820,ao=37821,p_=36492,so=36494,_o=36495,Pl=36283,co=36284,no=36285,oo=36286;var vi=2300,zi=2301,jc=2302,Wd=2400,Vd=2401,qd=2402,rT=2500;var Dl=0,ec=1,As=2,dT=3200,ir=3201;var tc=0,HT=1,S$="",gU="srgb",oe="srgb-linear",$c="linear",BU="srgb";var Ki=7680;var jd=519,lT=512,hT=513,AT=514,Bl=515,TT=516,bT=517,IT=518,PT=519,ro=35044,Tt=35048;var wd="300 es",$$=2e3,O_=2001,x$=class{addEventListener(U,e){this._listeners===void 0&&(this._listeners={});let $=this._listeners;$[U]===void 0&&($[U]=[]),$[U].indexOf(e)===-1&&$[U].push(e)}hasEventListener(U,e){if(this._listeners===void 0)return!1;let $=this._listeners;return $[U]!==void 0&&$[U].indexOf(e)!==-1}removeEventListener(U,e){if(this._listeners===void 0)return;let i=this._listeners[U];if(i!==void 0){let a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(U){if(this._listeners===void 0)return;let $=this._listeners[U.type];if($!==void 0){U.target=this;let i=$.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,U);U.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zd=1234567,ja=Math.PI/180,Ua=180/Math.PI;function Ht(){let t=Math.random()*4294967295|0,U=Math.random()*4294967295|0,e=Math.random()*4294967295|0,$=Math.random()*4294967295|0;return(_e[t&255]+_e[t>>8&255]+_e[t>>16&255]+_e[t>>24&255]+"-"+_e[U&255]+_e[U>>8&255]+"-"+_e[U>>16&15|64]+_e[U>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[$&255]+_e[$>>8&255]+_e[$>>16&255]+_e[$>>24&255]).toLowerCase()}function Ue(t,U,e){return Math.max(U,Math.min(e,t))}function ar(t,U){return(t%U+U)%U}function DT(t,U,e,$,i){return $+(t-U)*(i-$)/(e-U)}function BT(t,U,e){return t!==U?(e-t)/(U-t):0}function wa(t,U,e){return(1-e)*t+e*U}function pT(t,U,e,$){return wa(t,U,1-Math.exp(-e*$))}function OT(t,U=1){return U-Math.abs(ar(t,U*2)-U)}function KT(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*(3-2*t))}function mT(t,U,e){return t<=U?0:t>=e?1:(t=(t-U)/(e-U),t*t*t*(t*(t*6-15)+10))}function ST(t,U){return t+Math.floor(Math.random()*(U-t+1))}function RT(t,U){return t+Math.random()*(U-t)}function GT(t){return t*(.5-Math.random())}function XT(t){t!==void 0&&(Zd=t);let U=Zd+=1831565813;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296}function xT(t){return t*ja}function fT(t){return t*Ua}function LT(t){return(t&t-1)===0&&t!==0}function FT(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function uT(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function kT(t,U,e,$,i){let a=Math.cos,s=Math.sin,_=a(e/2),c=s(e/2),n=a((U+$)/2),o=s((U+$)/2),d=a((U-$)/2),H=s((U-$)/2),r=a(($-U)/2),h=s(($-U)/2);switch(i){case"XYX":t.set(_*o,c*d,c*H,_*n);break;case"YZY":t.set(c*H,_*o,c*d,_*n);break;case"ZXZ":t.set(c*d,c*H,_*o,_*n);break;case"XZX":t.set(_*o,c*h,c*r,_*n);break;case"YXY":t.set(c*r,_*o,c*h,_*n);break;case"ZYZ":t.set(c*h,c*r,_*o,_*n);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rt(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function bU(t,U){switch(U.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var oa={DEG2RAD:ja,RAD2DEG:Ua,generateUUID:Ht,clamp:Ue,euclideanModulo:ar,mapLinear:DT,inverseLerp:BT,lerp:wa,damp:pT,pingpong:OT,smoothstep:KT,smootherstep:mT,randInt:ST,randFloat:RT,randFloatSpread:GT,seededRandom:XT,degToRad:xT,radToDeg:fT,isPowerOfTwo:LT,ceilPowerOfTwo:FT,floorPowerOfTwo:uT,setQuaternionFromProperEuler:kT,normalize:bU,denormalize:rt},K0=class t{constructor(U=0,e=0){t.prototype.isVector2=!0,this.x=U,this.y=e}get width(){return this.x}set width(U){this.x=U}get height(){return this.y}set height(U){this.y=U}set(U,e){return this.x=U,this.y=e,this}setScalar(U){return this.x=U,this.y=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y)}copy(U){return this.x=U.x,this.y=U.y,this}add(U){return this.x+=U.x,this.y+=U.y,this}addScalar(U){return this.x+=U,this.y+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this}subScalar(U){return this.x-=U,this.y-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this}multiply(U){return this.x*=U.x,this.y*=U.y,this}multiplyScalar(U){return this.x*=U,this.y*=U,this}divide(U){return this.x/=U.x,this.y/=U.y,this}divideScalar(U){return this.multiplyScalar(1/U)}applyMatrix3(U){let e=this.x,$=this.y,i=U.elements;return this.x=i[0]*e+i[3]*$+i[6],this.y=i[1]*e+i[4]*$+i[7],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(U){return this.x*U.x+this.y*U.y}cross(U){return this.x*U.y-this.y*U.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(U)/e;return Math.acos(Ue($,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,$=this.y-U.y;return e*e+$*$}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this}equals(U){return U.x===this.x&&U.y===this.y}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this}rotateAround(U,e){let $=Math.cos(e),i=Math.sin(e),a=this.x-U.x,s=this.y-U.y;return this.x=a*$-s*i+U.x,this.y=a*i+s*$+U.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},z0=class t{constructor(U,e,$,i,a,s,_,c,n){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],U!==void 0&&this.set(U,e,$,i,a,s,_,c,n)}set(U,e,$,i,a,s,_,c,n){let o=this.elements;return o[0]=U,o[1]=i,o[2]=_,o[3]=e,o[4]=a,o[5]=c,o[6]=$,o[7]=s,o[8]=n,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(U){let e=this.elements,$=U.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],this}extractBasis(U,e,$){return U.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),$.setFromMatrix3Column(this,2),this}setFromMatrix4(U){let e=U.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let $=U.elements,i=e.elements,a=this.elements,s=$[0],_=$[3],c=$[6],n=$[1],o=$[4],d=$[7],H=$[2],r=$[5],h=$[8],T=i[0],A=i[3],l=i[6],P=i[1],D=i[4],b=i[7],m=i[2],O=i[5],K=i[8];return a[0]=s*T+_*P+c*m,a[3]=s*A+_*D+c*O,a[6]=s*l+_*b+c*K,a[1]=n*T+o*P+d*m,a[4]=n*A+o*D+d*O,a[7]=n*l+o*b+d*K,a[2]=H*T+r*P+h*m,a[5]=H*A+r*D+h*O,a[8]=H*l+r*b+h*K,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[3]*=U,e[6]*=U,e[1]*=U,e[4]*=U,e[7]*=U,e[2]*=U,e[5]*=U,e[8]*=U,this}determinant(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],s=U[4],_=U[5],c=U[6],n=U[7],o=U[8];return e*s*o-e*_*n-$*a*o+$*_*c+i*a*n-i*s*c}invert(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],s=U[4],_=U[5],c=U[6],n=U[7],o=U[8],d=o*s-_*n,H=_*c-o*a,r=n*a-s*c,h=e*d+$*H+i*r;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/h;return U[0]=d*T,U[1]=(i*n-o*$)*T,U[2]=(_*$-i*s)*T,U[3]=H*T,U[4]=(o*e-i*c)*T,U[5]=(i*a-_*e)*T,U[6]=r*T,U[7]=($*c-n*e)*T,U[8]=(s*e-$*a)*T,this}transpose(){let U,e=this.elements;return U=e[1],e[1]=e[3],e[3]=U,U=e[2],e[2]=e[6],e[6]=U,U=e[5],e[5]=e[7],e[7]=U,this}getNormalMatrix(U){return this.setFromMatrix4(U).invert().transpose()}transposeIntoArray(U){let e=this.elements;return U[0]=e[0],U[1]=e[3],U[2]=e[6],U[3]=e[1],U[4]=e[4],U[5]=e[7],U[6]=e[2],U[7]=e[5],U[8]=e[8],this}setUvTransform(U,e,$,i,a,s,_){let c=Math.cos(a),n=Math.sin(a);return this.set($*c,$*n,-$*(c*s+n*_)+s+U,-i*n,i*c,-i*(-n*s+c*_)+_+e,0,0,1),this}scale(U,e){return this.premultiply(wc.makeScale(U,e)),this}rotate(U){return this.premultiply(wc.makeRotation(-U)),this}translate(U,e){return this.premultiply(wc.makeTranslation(U,e)),this}makeTranslation(U,e){return U.isVector2?this.set(1,0,U.x,0,1,U.y,0,0,1):this.set(1,0,U,0,1,e,0,0,1),this}makeRotation(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,-$,0,$,e,0,0,0,1),this}makeScale(U,e){return this.set(U,0,0,0,e,0,0,0,1),this}equals(U){let e=this.elements,$=U.elements;for(let i=0;i<9;i++)if(e[i]!==$[i])return!1;return!0}fromArray(U,e=0){for(let $=0;$<9;$++)this.elements[$]=U[$+e];return this}toArray(U=[],e=0){let $=this.elements;return U[e]=$[0],U[e+1]=$[1],U[e+2]=$[2],U[e+3]=$[3],U[e+4]=$[4],U[e+5]=$[5],U[e+6]=$[6],U[e+7]=$[7],U[e+8]=$[8],U}clone(){return new this.constructor().fromArray(this.elements)}},wc=new z0;function pl(t){for(let U=t.length-1;U>=0;--U)if(t[U]>=65535)return!0;return!1}function za(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function CT(){let t=za("canvas");return t.style.display="block",t}var Yd={};function Wa(t){t in Yd||(Yd[t]=!0,console.warn(t))}function JT(t,U,e){return new Promise(function($,i){function a(){switch(t.clientWaitSync(U,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:$()}}setTimeout(a,e)})}function gT(t){let U=t.elements;U[2]=.5*U[2]+.5*U[3],U[6]=.5*U[6]+.5*U[7],U[10]=.5*U[10]+.5*U[11],U[14]=.5*U[14]+.5*U[15]}function QT(t){let U=t.elements;U[11]===-1?(U[10]=-U[10]-1,U[14]=-U[14]):(U[10]=-U[10],U[14]=-U[14]+1)}var cU={enabled:!0,workingColorSpace:oe,spaces:{},convert:function(t,U,e){return this.enabled===!1||U===e||!U||!e||(this.spaces[U].transfer===BU&&(t.r=i$(t.r),t.g=i$(t.g),t.b=i$(t.b)),this.spaces[U].primaries!==this.spaces[e].primaries&&(t.applyMatrix3(this.spaces[U].toXYZ),t.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===BU&&(t.r=qi(t.r),t.g=qi(t.g),t.b=qi(t.b))),t},fromWorkingColorSpace:function(t,U){return this.convert(t,this.workingColorSpace,U)},toWorkingColorSpace:function(t,U){return this.convert(t,U,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===S$?$c:this.spaces[t].transfer},getLuminanceCoefficients:function(t,U=this.workingColorSpace){return t.fromArray(this.spaces[U].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,U,e){return t.copy(this.spaces[U].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function i$(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qi(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Nd=[.64,.33,.3,.6,.15,.06],yd=[.2126,.7152,.0722],vd=[.3127,.329],zd=new z0().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),UH=new z0().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);cU.define({[oe]:{primaries:Nd,whitePoint:vd,transfer:$c,toXYZ:zd,fromXYZ:UH,luminanceCoefficients:yd,workingColorSpaceConfig:{unpackColorSpace:gU},outputColorSpaceConfig:{drawingBufferColorSpace:gU}},[gU]:{primaries:Nd,whitePoint:vd,transfer:BU,toXYZ:zd,fromXYZ:UH,luminanceCoefficients:yd,outputColorSpaceConfig:{drawingBufferColorSpace:gU}}});var mi,Ho=class{static getDataURL(U){if(/^data:/i.test(U.src)||typeof HTMLCanvasElement>"u")return U.src;let e;if(U instanceof HTMLCanvasElement)e=U;else{mi===void 0&&(mi=za("canvas")),mi.width=U.width,mi.height=U.height;let $=mi.getContext("2d");U instanceof ImageData?$.putImageData(U,0,0):$.drawImage(U,0,0,U.width,U.height),e=mi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",U),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(U){if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap){let e=za("canvas");e.width=U.width,e.height=U.height;let $=e.getContext("2d");$.drawImage(U,0,0,U.width,U.height);let i=$.getImageData(0,0,U.width,U.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=i$(a[s]/255)*255;return $.putImageData(i,0,0),e}else if(U.data){let e=U.data.slice(0);for(let $=0;$<e.length;$++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[$]=Math.floor(i$(e[$]/255)*255):e[$]=i$(e[$]);return{data:e,width:U.width,height:U.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),U}},MT=0,K_=class{constructor(U=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=Ht(),this.data=U,this.dataReady=!0,this.version=0}set needsUpdate(U){U===!0&&this.version++}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.images[this.uuid]!==void 0)return U.images[this.uuid];let $={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,_=i.length;s<_;s++)i[s].isDataTexture?a.push(Zc(i[s].image)):a.push(Zc(i[s]))}else a=Zc(i);$.url=a}return e||(U.images[this.uuid]=$),$}};function Zc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ho.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ET=0,te=class t extends x${constructor(U=t.DEFAULT_IMAGE,e=t.DEFAULT_MAPPING,$=t$,i=t$,a=LU,s=ee,_=xe,c=Ne,n=t.DEFAULT_ANISOTROPY,o=S$){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=Ht(),this.name="",this.source=new K_(U),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=$,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=n,this.format=_,this.internalFormat=null,this.type=c,this.offset=new K0(0,0),this.repeat=new K0(1,1),this.center=new K0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new z0,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(U=null){this.source.data=U}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(U){return this.name=U.name,this.source=U.source,this.mipmaps=U.mipmaps.slice(0),this.mapping=U.mapping,this.channel=U.channel,this.wrapS=U.wrapS,this.wrapT=U.wrapT,this.magFilter=U.magFilter,this.minFilter=U.minFilter,this.anisotropy=U.anisotropy,this.format=U.format,this.internalFormat=U.internalFormat,this.type=U.type,this.offset.copy(U.offset),this.repeat.copy(U.repeat),this.center.copy(U.center),this.rotation=U.rotation,this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrix.copy(U.matrix),this.generateMipmaps=U.generateMipmaps,this.premultiplyAlpha=U.premultiplyAlpha,this.flipY=U.flipY,this.unpackAlignment=U.unpackAlignment,this.colorSpace=U.colorSpace,this.userData=JSON.parse(JSON.stringify(U.userData)),this.needsUpdate=!0,this}toJSON(U){let e=U===void 0||typeof U=="string";if(!e&&U.textures[this.uuid]!==void 0)return U.textures[this.uuid];let $={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(U).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&($.userData=this.userData),e||(U.textures[this.uuid]=$),$}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(U){if(this.mapping!==rl)return U;if(U.applyMatrix3(this.matrix),U.x<0||U.x>1)switch(this.wrapS){case De:U.x=U.x-Math.floor(U.x);break;case t$:U.x=U.x<0?0:1;break;case ya:Math.abs(Math.floor(U.x)%2)===1?U.x=Math.ceil(U.x)-U.x:U.x=U.x-Math.floor(U.x);break}if(U.y<0||U.y>1)switch(this.wrapT){case De:U.y=U.y-Math.floor(U.y);break;case t$:U.y=U.y<0?0:1;break;case ya:Math.abs(Math.floor(U.y)%2)===1?U.y=Math.ceil(U.y)-U.y:U.y=U.y-Math.floor(U.y);break}return this.flipY&&(U.y=1-U.y),U}set needsUpdate(U){U===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(U){U===!0&&this.pmremVersion++}};te.DEFAULT_IMAGE=null;te.DEFAULT_MAPPING=rl;te.DEFAULT_ANISOTROPY=1;var sU=class t{constructor(U=0,e=0,$=0,i=1){t.prototype.isVector4=!0,this.x=U,this.y=e,this.z=$,this.w=i}get width(){return this.z}set width(U){this.z=U}get height(){return this.w}set height(U){this.w=U}set(U,e,$,i){return this.x=U,this.y=e,this.z=$,this.w=i,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this.w=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setW(U){return this.w=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this.w=U.w!==void 0?U.w:1,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this.w+=U.w,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this.w+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this.w=U.w+e.w,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this.w+=U.w*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this.w-=U.w,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this.w-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this.w=U.w-e.w,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this.w*=U.w,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this.w*=U,this}applyMatrix4(U){let e=this.x,$=this.y,i=this.z,a=this.w,s=U.elements;return this.x=s[0]*e+s[4]*$+s[8]*i+s[12]*a,this.y=s[1]*e+s[5]*$+s[9]*i+s[13]*a,this.z=s[2]*e+s[6]*$+s[10]*i+s[14]*a,this.w=s[3]*e+s[7]*$+s[11]*i+s[15]*a,this}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this.w/=U.w,this}divideScalar(U){return this.multiplyScalar(1/U)}setAxisAngleFromQuaternion(U){this.w=2*Math.acos(U.w);let e=Math.sqrt(1-U.w*U.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=U.x/e,this.y=U.y/e,this.z=U.z/e),this}setAxisAngleFromRotationMatrix(U){let e,$,i,a,c=U.elements,n=c[0],o=c[4],d=c[8],H=c[1],r=c[5],h=c[9],T=c[2],A=c[6],l=c[10];if(Math.abs(o-H)<.01&&Math.abs(d-T)<.01&&Math.abs(h-A)<.01){if(Math.abs(o+H)<.1&&Math.abs(d+T)<.1&&Math.abs(h+A)<.1&&Math.abs(n+r+l-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(n+1)/2,b=(r+1)/2,m=(l+1)/2,O=(o+H)/4,K=(d+T)/4,I=(h+A)/4;return D>b&&D>m?D<.01?($=0,i=.707106781,a=.707106781):($=Math.sqrt(D),i=O/$,a=K/$):b>m?b<.01?($=.707106781,i=0,a=.707106781):(i=Math.sqrt(b),$=O/i,a=I/i):m<.01?($=.707106781,i=.707106781,a=0):(a=Math.sqrt(m),$=K/a,i=I/a),this.set($,i,a,e),this}let P=Math.sqrt((A-h)*(A-h)+(d-T)*(d-T)+(H-o)*(H-o));return Math.abs(P)<.001&&(P=1),this.x=(A-h)/P,this.y=(d-T)/P,this.z=(H-o)/P,this.w=Math.acos((n+r+l-1)/2),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this.w=Math.min(this.w,U.w),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this.w=Math.max(this.w,U.w),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this.z=Math.max(U.z,Math.min(e.z,this.z)),this.w=Math.max(U.w,Math.min(e.w,this.w)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this.z=Math.max(U,Math.min(e,this.z)),this.w=Math.max(U,Math.min(e,this.w)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z+this.w*U.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this.w+=(U.w-this.w)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this.z=U.z+(e.z-U.z)*$,this.w=U.w+(e.w-U.w)*$,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z&&U.w===this.w}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this.w=U[e+3],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U[e+3]=this.w,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this.w=U.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lo=class extends x${constructor(U=1,e=1,$={}){super(),this.isRenderTarget=!0,this.width=U,this.height=e,this.depth=1,this.scissor=new sU(0,0,U,e),this.scissorTest=!1,this.viewport=new sU(0,0,U,e);let i={width:U,height:e,depth:1};$=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:LU,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},$);let a=new te(i,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace);a.flipY=!1,a.generateMipmaps=$.generateMipmaps,a.internalFormat=$.internalFormat,this.textures=[];let s=$.count;for(let _=0;_<s;_++)this.textures[_]=a.clone(),this.textures[_].isRenderTargetTexture=!0;this.depthBuffer=$.depthBuffer,this.stencilBuffer=$.stencilBuffer,this.resolveDepthBuffer=$.resolveDepthBuffer,this.resolveStencilBuffer=$.resolveStencilBuffer,this.depthTexture=$.depthTexture,this.samples=$.samples}get texture(){return this.textures[0]}set texture(U){this.textures[0]=U}setSize(U,e,$=1){if(this.width!==U||this.height!==e||this.depth!==$){this.width=U,this.height=e,this.depth=$;for(let i=0,a=this.textures.length;i<a;i++)this.textures[i].image.width=U,this.textures[i].image.height=e,this.textures[i].image.depth=$;this.dispose()}this.viewport.set(0,0,U,e),this.scissor.set(0,0,U,e)}clone(){return new this.constructor().copy(this)}copy(U){this.width=U.width,this.height=U.height,this.depth=U.depth,this.scissor.copy(U.scissor),this.scissorTest=U.scissorTest,this.viewport.copy(U.viewport),this.textures.length=0;for(let $=0,i=U.textures.length;$<i;$++)this.textures[$]=U.textures[$].clone(),this.textures[$].isRenderTargetTexture=!0;let e=Object.assign({},U.texture.image);return this.texture.source=new K_(e),this.depthBuffer=U.depthBuffer,this.stencilBuffer=U.stencilBuffer,this.resolveDepthBuffer=U.resolveDepthBuffer,this.resolveStencilBuffer=U.resolveStencilBuffer,U.depthTexture!==null&&(this.depthTexture=U.depthTexture.clone()),this.samples=U.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},lt=class extends lo{constructor(U=1,e=1,$={}){super(U,e,$),this.isWebGLRenderTarget=!0}},m_=class extends te{constructor(U=null,e=1,$=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:U,width:e,height:$,depth:i},this.magFilter=ne,this.minFilter=ne,this.wrapR=t$,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(U){this.layerUpdates.add(U)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends te{constructor(U=null,e=1,$=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:U,width:e,height:$,depth:i},this.magFilter=ne,this.minFilter=ne,this.wrapR=t$,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ie=class{constructor(U=0,e=0,$=0,i=1){this.isQuaternion=!0,this._x=U,this._y=e,this._z=$,this._w=i}static slerpFlat(U,e,$,i,a,s,_){let c=$[i+0],n=$[i+1],o=$[i+2],d=$[i+3],H=a[s+0],r=a[s+1],h=a[s+2],T=a[s+3];if(_===0){U[e+0]=c,U[e+1]=n,U[e+2]=o,U[e+3]=d;return}if(_===1){U[e+0]=H,U[e+1]=r,U[e+2]=h,U[e+3]=T;return}if(d!==T||c!==H||n!==r||o!==h){let A=1-_,l=c*H+n*r+o*h+d*T,P=l>=0?1:-1,D=1-l*l;if(D>Number.EPSILON){let m=Math.sqrt(D),O=Math.atan2(m,l*P);A=Math.sin(A*O)/m,_=Math.sin(_*O)/m}let b=_*P;if(c=c*A+H*b,n=n*A+r*b,o=o*A+h*b,d=d*A+T*b,A===1-_){let m=1/Math.sqrt(c*c+n*n+o*o+d*d);c*=m,n*=m,o*=m,d*=m}}U[e]=c,U[e+1]=n,U[e+2]=o,U[e+3]=d}static multiplyQuaternionsFlat(U,e,$,i,a,s){let _=$[i],c=$[i+1],n=$[i+2],o=$[i+3],d=a[s],H=a[s+1],r=a[s+2],h=a[s+3];return U[e]=_*h+o*d+c*r-n*H,U[e+1]=c*h+o*H+n*d-_*r,U[e+2]=n*h+o*r+_*H-c*d,U[e+3]=o*h-_*d-c*H-n*r,U}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get w(){return this._w}set w(U){this._w=U,this._onChangeCallback()}set(U,e,$,i){return this._x=U,this._y=e,this._z=$,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(U){return this._x=U.x,this._y=U.y,this._z=U.z,this._w=U.w,this._onChangeCallback(),this}setFromEuler(U,e=!0){let $=U._x,i=U._y,a=U._z,s=U._order,_=Math.cos,c=Math.sin,n=_($/2),o=_(i/2),d=_(a/2),H=c($/2),r=c(i/2),h=c(a/2);switch(s){case"XYZ":this._x=H*o*d+n*r*h,this._y=n*r*d-H*o*h,this._z=n*o*h+H*r*d,this._w=n*o*d-H*r*h;break;case"YXZ":this._x=H*o*d+n*r*h,this._y=n*r*d-H*o*h,this._z=n*o*h-H*r*d,this._w=n*o*d+H*r*h;break;case"ZXY":this._x=H*o*d-n*r*h,this._y=n*r*d+H*o*h,this._z=n*o*h+H*r*d,this._w=n*o*d-H*r*h;break;case"ZYX":this._x=H*o*d-n*r*h,this._y=n*r*d+H*o*h,this._z=n*o*h-H*r*d,this._w=n*o*d+H*r*h;break;case"YZX":this._x=H*o*d+n*r*h,this._y=n*r*d+H*o*h,this._z=n*o*h-H*r*d,this._w=n*o*d-H*r*h;break;case"XZY":this._x=H*o*d-n*r*h,this._y=n*r*d-H*o*h,this._z=n*o*h+H*r*d,this._w=n*o*d+H*r*h;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(U,e){let $=e/2,i=Math.sin($);return this._x=U.x*i,this._y=U.y*i,this._z=U.z*i,this._w=Math.cos($),this._onChangeCallback(),this}setFromRotationMatrix(U){let e=U.elements,$=e[0],i=e[4],a=e[8],s=e[1],_=e[5],c=e[9],n=e[2],o=e[6],d=e[10],H=$+_+d;if(H>0){let r=.5/Math.sqrt(H+1);this._w=.25/r,this._x=(o-c)*r,this._y=(a-n)*r,this._z=(s-i)*r}else if($>_&&$>d){let r=2*Math.sqrt(1+$-_-d);this._w=(o-c)/r,this._x=.25*r,this._y=(i+s)/r,this._z=(a+n)/r}else if(_>d){let r=2*Math.sqrt(1+_-$-d);this._w=(a-n)/r,this._x=(i+s)/r,this._y=.25*r,this._z=(c+o)/r}else{let r=2*Math.sqrt(1+d-$-_);this._w=(s-i)/r,this._x=(a+n)/r,this._y=(c+o)/r,this._z=.25*r}return this._onChangeCallback(),this}setFromUnitVectors(U,e){let $=U.dot(e)+1;return $<Number.EPSILON?($=0,Math.abs(U.x)>Math.abs(U.z)?(this._x=-U.y,this._y=U.x,this._z=0,this._w=$):(this._x=0,this._y=-U.z,this._z=U.y,this._w=$)):(this._x=U.y*e.z-U.z*e.y,this._y=U.z*e.x-U.x*e.z,this._z=U.x*e.y-U.y*e.x,this._w=$),this.normalize()}angleTo(U){return 2*Math.acos(Math.abs(Ue(this.dot(U),-1,1)))}rotateTowards(U,e){let $=this.angleTo(U);if($===0)return this;let i=Math.min(1,e/$);return this.slerp(U,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(U){return this._x*U._x+this._y*U._y+this._z*U._z+this._w*U._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let U=this.length();return U===0?(this._x=0,this._y=0,this._z=0,this._w=1):(U=1/U,this._x=this._x*U,this._y=this._y*U,this._z=this._z*U,this._w=this._w*U),this._onChangeCallback(),this}multiply(U){return this.multiplyQuaternions(this,U)}premultiply(U){return this.multiplyQuaternions(U,this)}multiplyQuaternions(U,e){let $=U._x,i=U._y,a=U._z,s=U._w,_=e._x,c=e._y,n=e._z,o=e._w;return this._x=$*o+s*_+i*n-a*c,this._y=i*o+s*c+a*_-$*n,this._z=a*o+s*n+$*c-i*_,this._w=s*o-$*_-i*c-a*n,this._onChangeCallback(),this}slerp(U,e){if(e===0)return this;if(e===1)return this.copy(U);let $=this._x,i=this._y,a=this._z,s=this._w,_=s*U._w+$*U._x+i*U._y+a*U._z;if(_<0?(this._w=-U._w,this._x=-U._x,this._y=-U._y,this._z=-U._z,_=-_):this.copy(U),_>=1)return this._w=s,this._x=$,this._y=i,this._z=a,this;let c=1-_*_;if(c<=Number.EPSILON){let r=1-e;return this._w=r*s+e*this._w,this._x=r*$+e*this._x,this._y=r*i+e*this._y,this._z=r*a+e*this._z,this.normalize(),this}let n=Math.sqrt(c),o=Math.atan2(n,_),d=Math.sin((1-e)*o)/n,H=Math.sin(e*o)/n;return this._w=s*d+this._w*H,this._x=$*d+this._x*H,this._y=i*d+this._y*H,this._z=a*d+this._z*H,this._onChangeCallback(),this}slerpQuaternions(U,e,$){return this.copy(U).slerp(e,$)}random(){let U=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),$=Math.random(),i=Math.sqrt(1-$),a=Math.sqrt($);return this.set(i*Math.sin(U),i*Math.cos(U),a*Math.sin(e),a*Math.cos(e))}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._w===this._w}fromArray(U,e=0){return this._x=U[e],this._y=U[e+1],this._z=U[e+2],this._w=U[e+3],this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._w,U}fromBufferAttribute(U,e){return this._x=U.getX(e),this._y=U.getY(e),this._z=U.getZ(e),this._w=U.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},u=class t{constructor(U=0,e=0,$=0){t.prototype.isVector3=!0,this.x=U,this.y=e,this.z=$}set(U,e,$){return $===void 0&&($=this.z),this.x=U,this.y=e,this.z=$,this}setScalar(U){return this.x=U,this.y=U,this.z=U,this}setX(U){return this.x=U,this}setY(U){return this.y=U,this}setZ(U){return this.z=U,this}setComponent(U,e){switch(U){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+U)}return this}getComponent(U){switch(U){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+U)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(U){return this.x=U.x,this.y=U.y,this.z=U.z,this}add(U){return this.x+=U.x,this.y+=U.y,this.z+=U.z,this}addScalar(U){return this.x+=U,this.y+=U,this.z+=U,this}addVectors(U,e){return this.x=U.x+e.x,this.y=U.y+e.y,this.z=U.z+e.z,this}addScaledVector(U,e){return this.x+=U.x*e,this.y+=U.y*e,this.z+=U.z*e,this}sub(U){return this.x-=U.x,this.y-=U.y,this.z-=U.z,this}subScalar(U){return this.x-=U,this.y-=U,this.z-=U,this}subVectors(U,e){return this.x=U.x-e.x,this.y=U.y-e.y,this.z=U.z-e.z,this}multiply(U){return this.x*=U.x,this.y*=U.y,this.z*=U.z,this}multiplyScalar(U){return this.x*=U,this.y*=U,this.z*=U,this}multiplyVectors(U,e){return this.x=U.x*e.x,this.y=U.y*e.y,this.z=U.z*e.z,this}applyEuler(U){return this.applyQuaternion(eH.setFromEuler(U))}applyAxisAngle(U,e){return this.applyQuaternion(eH.setFromAxisAngle(U,e))}applyMatrix3(U){let e=this.x,$=this.y,i=this.z,a=U.elements;return this.x=a[0]*e+a[3]*$+a[6]*i,this.y=a[1]*e+a[4]*$+a[7]*i,this.z=a[2]*e+a[5]*$+a[8]*i,this}applyNormalMatrix(U){return this.applyMatrix3(U).normalize()}applyMatrix4(U){let e=this.x,$=this.y,i=this.z,a=U.elements,s=1/(a[3]*e+a[7]*$+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*$+a[8]*i+a[12])*s,this.y=(a[1]*e+a[5]*$+a[9]*i+a[13])*s,this.z=(a[2]*e+a[6]*$+a[10]*i+a[14])*s,this}applyQuaternion(U){let e=this.x,$=this.y,i=this.z,a=U.x,s=U.y,_=U.z,c=U.w,n=2*(s*i-_*$),o=2*(_*e-a*i),d=2*(a*$-s*e);return this.x=e+c*n+s*d-_*o,this.y=$+c*o+_*n-a*d,this.z=i+c*d+a*o-s*n,this}project(U){return this.applyMatrix4(U.matrixWorldInverse).applyMatrix4(U.projectionMatrix)}unproject(U){return this.applyMatrix4(U.projectionMatrixInverse).applyMatrix4(U.matrixWorld)}transformDirection(U){let e=this.x,$=this.y,i=this.z,a=U.elements;return this.x=a[0]*e+a[4]*$+a[8]*i,this.y=a[1]*e+a[5]*$+a[9]*i,this.z=a[2]*e+a[6]*$+a[10]*i,this.normalize()}divide(U){return this.x/=U.x,this.y/=U.y,this.z/=U.z,this}divideScalar(U){return this.multiplyScalar(1/U)}min(U){return this.x=Math.min(this.x,U.x),this.y=Math.min(this.y,U.y),this.z=Math.min(this.z,U.z),this}max(U){return this.x=Math.max(this.x,U.x),this.y=Math.max(this.y,U.y),this.z=Math.max(this.z,U.z),this}clamp(U,e){return this.x=Math.max(U.x,Math.min(e.x,this.x)),this.y=Math.max(U.y,Math.min(e.y,this.y)),this.z=Math.max(U.z,Math.min(e.z,this.z)),this}clampScalar(U,e){return this.x=Math.max(U,Math.min(e,this.x)),this.y=Math.max(U,Math.min(e,this.y)),this.z=Math.max(U,Math.min(e,this.z)),this}clampLength(U,e){let $=this.length();return this.divideScalar($||1).multiplyScalar(Math.max(U,Math.min(e,$)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(U){return this.x*U.x+this.y*U.y+this.z*U.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(U){return this.normalize().multiplyScalar(U)}lerp(U,e){return this.x+=(U.x-this.x)*e,this.y+=(U.y-this.y)*e,this.z+=(U.z-this.z)*e,this}lerpVectors(U,e,$){return this.x=U.x+(e.x-U.x)*$,this.y=U.y+(e.y-U.y)*$,this.z=U.z+(e.z-U.z)*$,this}cross(U){return this.crossVectors(this,U)}crossVectors(U,e){let $=U.x,i=U.y,a=U.z,s=e.x,_=e.y,c=e.z;return this.x=i*c-a*_,this.y=a*s-$*c,this.z=$*_-i*s,this}projectOnVector(U){let e=U.lengthSq();if(e===0)return this.set(0,0,0);let $=U.dot(this)/e;return this.copy(U).multiplyScalar($)}projectOnPlane(U){return Yc.copy(this).projectOnVector(U),this.sub(Yc)}reflect(U){return this.sub(Yc.copy(U).multiplyScalar(2*this.dot(U)))}angleTo(U){let e=Math.sqrt(this.lengthSq()*U.lengthSq());if(e===0)return Math.PI/2;let $=this.dot(U)/e;return Math.acos(Ue($,-1,1))}distanceTo(U){return Math.sqrt(this.distanceToSquared(U))}distanceToSquared(U){let e=this.x-U.x,$=this.y-U.y,i=this.z-U.z;return e*e+$*$+i*i}manhattanDistanceTo(U){return Math.abs(this.x-U.x)+Math.abs(this.y-U.y)+Math.abs(this.z-U.z)}setFromSpherical(U){return this.setFromSphericalCoords(U.radius,U.phi,U.theta)}setFromSphericalCoords(U,e,$){let i=Math.sin(e)*U;return this.x=i*Math.sin($),this.y=Math.cos(e)*U,this.z=i*Math.cos($),this}setFromCylindrical(U){return this.setFromCylindricalCoords(U.radius,U.theta,U.y)}setFromCylindricalCoords(U,e,$){return this.x=U*Math.sin(e),this.y=$,this.z=U*Math.cos(e),this}setFromMatrixPosition(U){let e=U.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(U){let e=this.setFromMatrixColumn(U,0).length(),$=this.setFromMatrixColumn(U,1).length(),i=this.setFromMatrixColumn(U,2).length();return this.x=e,this.y=$,this.z=i,this}setFromMatrixColumn(U,e){return this.fromArray(U.elements,e*4)}setFromMatrix3Column(U,e){return this.fromArray(U.elements,e*3)}setFromEuler(U){return this.x=U._x,this.y=U._y,this.z=U._z,this}setFromColor(U){return this.x=U.r,this.y=U.g,this.z=U.b,this}equals(U){return U.x===this.x&&U.y===this.y&&U.z===this.z}fromArray(U,e=0){return this.x=U[e],this.y=U[e+1],this.z=U[e+2],this}toArray(U=[],e=0){return U[e]=this.x,U[e+1]=this.y,U[e+2]=this.z,U}fromBufferAttribute(U,e){return this.x=U.getX(e),this.y=U.getY(e),this.z=U.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let U=Math.random()*Math.PI*2,e=Math.random()*2-1,$=Math.sqrt(1-e*e);return this.x=$*Math.cos(U),this.y=e,this.z=$*Math.sin(U),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new u,eH=new ie,ye=class{constructor(U=new u(1/0,1/0,1/0),e=new u(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=U,this.max=e}set(U,e){return this.min.copy(U),this.max.copy(e),this}setFromArray(U){this.makeEmpty();for(let e=0,$=U.length;e<$;e+=3)this.expandByPoint(ct.fromArray(U,e));return this}setFromBufferAttribute(U){this.makeEmpty();for(let e=0,$=U.count;e<$;e++)this.expandByPoint(ct.fromBufferAttribute(U,e));return this}setFromPoints(U){this.makeEmpty();for(let e=0,$=U.length;e<$;e++)this.expandByPoint(U[e]);return this}setFromCenterAndSize(U,e){let $=ct.copy(e).multiplyScalar(.5);return this.min.copy(U).sub($),this.max.copy(U).add($),this}setFromObject(U,e=!1){return this.makeEmpty(),this.expandByObject(U,e)}clone(){return new this.constructor().copy(this)}copy(U){return this.min.copy(U.min),this.max.copy(U.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(U){return this.isEmpty()?U.set(0,0,0):U.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(U){return this.isEmpty()?U.set(0,0,0):U.subVectors(this.max,this.min)}expandByPoint(U){return this.min.min(U),this.max.max(U),this}expandByVector(U){return this.min.sub(U),this.max.add(U),this}expandByScalar(U){return this.min.addScalar(-U),this.max.addScalar(U),this}expandByObject(U,e=!1){U.updateWorldMatrix(!1,!1);let $=U.geometry;if($!==void 0){let a=$.getAttribute("position");if(e===!0&&a!==void 0&&U.isInstancedMesh!==!0)for(let s=0,_=a.count;s<_;s++)U.isMesh===!0?U.getVertexPosition(s,ct):ct.fromBufferAttribute(a,s),ct.applyMatrix4(U.matrixWorld),this.expandByPoint(ct);else U.boundingBox!==void 0?(U.boundingBox===null&&U.computeBoundingBox(),Es.copy(U.boundingBox)):($.boundingBox===null&&$.computeBoundingBox(),Es.copy($.boundingBox)),Es.applyMatrix4(U.matrixWorld),this.union(Es)}let i=U.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],e);return this}containsPoint(U){return U.x>=this.min.x&&U.x<=this.max.x&&U.y>=this.min.y&&U.y<=this.max.y&&U.z>=this.min.z&&U.z<=this.max.z}containsBox(U){return this.min.x<=U.min.x&&U.max.x<=this.max.x&&this.min.y<=U.min.y&&U.max.y<=this.max.y&&this.min.z<=U.min.z&&U.max.z<=this.max.z}getParameter(U,e){return e.set((U.x-this.min.x)/(this.max.x-this.min.x),(U.y-this.min.y)/(this.max.y-this.min.y),(U.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(U){return U.max.x>=this.min.x&&U.min.x<=this.max.x&&U.max.y>=this.min.y&&U.min.y<=this.max.y&&U.max.z>=this.min.z&&U.min.z<=this.max.z}intersectsSphere(U){return this.clampPoint(U.center,ct),ct.distanceToSquared(U.center)<=U.radius*U.radius}intersectsPlane(U){let e,$;return U.normal.x>0?(e=U.normal.x*this.min.x,$=U.normal.x*this.max.x):(e=U.normal.x*this.max.x,$=U.normal.x*this.min.x),U.normal.y>0?(e+=U.normal.y*this.min.y,$+=U.normal.y*this.max.y):(e+=U.normal.y*this.max.y,$+=U.normal.y*this.min.y),U.normal.z>0?(e+=U.normal.z*this.min.z,$+=U.normal.z*this.max.z):(e+=U.normal.z*this.max.z,$+=U.normal.z*this.min.z),e<=-U.constant&&$>=-U.constant}intersectsTriangle(U){if(this.isEmpty())return!1;this.getCenter(ua),Ws.subVectors(this.max,ua),Si.subVectors(U.a,ua),Ri.subVectors(U.b,ua),Gi.subVectors(U.c,ua),D$.subVectors(Ri,Si),B$.subVectors(Gi,Ri),w$.subVectors(Si,Gi);let e=[0,-D$.z,D$.y,0,-B$.z,B$.y,0,-w$.z,w$.y,D$.z,0,-D$.x,B$.z,0,-B$.x,w$.z,0,-w$.x,-D$.y,D$.x,0,-B$.y,B$.x,0,-w$.y,w$.x,0];return!Nc(e,Si,Ri,Gi,Ws)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,Si,Ri,Gi,Ws))?!1:(Vs.crossVectors(D$,B$),e=[Vs.x,Vs.y,Vs.z],Nc(e,Si,Ri,Gi,Ws))}clampPoint(U,e){return e.copy(U).clamp(this.min,this.max)}distanceToPoint(U){return this.clampPoint(U,ct).distanceTo(U)}getBoundingSphere(U){return this.isEmpty()?U.makeEmpty():(this.getCenter(U.center),U.radius=this.getSize(ct).length()*.5),U}intersect(U){return this.min.max(U.min),this.max.min(U.max),this.isEmpty()&&this.makeEmpty(),this}union(U){return this.min.min(U.min),this.max.max(U.max),this}applyMatrix4(U){return this.isEmpty()?this:(wt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(U),wt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(U),wt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(U),wt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(U),wt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(U),wt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(U),wt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(U),wt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(U),this.setFromPoints(wt),this)}translate(U){return this.min.add(U),this.max.add(U),this}equals(U){return U.min.equals(this.min)&&U.max.equals(this.max)}},wt=[new u,new u,new u,new u,new u,new u,new u,new u],ct=new u,Es=new ye,Si=new u,Ri=new u,Gi=new u,D$=new u,B$=new u,w$=new u,ua=new u,Ws=new u,Vs=new u,Z$=new u;function Nc(t,U,e,$,i){for(let a=0,s=t.length-3;a<=s;a+=3){Z$.fromArray(t,a);let _=i.x*Math.abs(Z$.x)+i.y*Math.abs(Z$.y)+i.z*Math.abs(Z$.z),c=U.dot(Z$),n=e.dot(Z$),o=$.dot(Z$);if(Math.max(-Math.max(c,n,o),Math.min(c,n,o))>_)return!1}return!0}var WT=new ye,ka=new u,yc=new u,Me=class{constructor(U=new u,e=-1){this.isSphere=!0,this.center=U,this.radius=e}set(U,e){return this.center.copy(U),this.radius=e,this}setFromPoints(U,e){let $=this.center;e!==void 0?$.copy(e):WT.setFromPoints(U).getCenter($);let i=0;for(let a=0,s=U.length;a<s;a++)i=Math.max(i,$.distanceToSquared(U[a]));return this.radius=Math.sqrt(i),this}copy(U){return this.center.copy(U.center),this.radius=U.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(U){return U.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(U){return U.distanceTo(this.center)-this.radius}intersectsSphere(U){let e=this.radius+U.radius;return U.center.distanceToSquared(this.center)<=e*e}intersectsBox(U){return U.intersectsSphere(this)}intersectsPlane(U){return Math.abs(U.distanceToPoint(this.center))<=this.radius}clampPoint(U,e){let $=this.center.distanceToSquared(U);return e.copy(U),$>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(U){return this.isEmpty()?(U.makeEmpty(),U):(U.set(this.center,this.center),U.expandByScalar(this.radius),U)}applyMatrix4(U){return this.center.applyMatrix4(U),this.radius=this.radius*U.getMaxScaleOnAxis(),this}translate(U){return this.center.add(U),this}expandByPoint(U){if(this.isEmpty())return this.center.copy(U),this.radius=0,this;ka.subVectors(U,this.center);let e=ka.lengthSq();if(e>this.radius*this.radius){let $=Math.sqrt(e),i=($-this.radius)*.5;this.center.addScaledVector(ka,i/$),this.radius+=i}return this}union(U){return U.isEmpty()?this:this.isEmpty()?(this.copy(U),this):(this.center.equals(U.center)===!0?this.radius=Math.max(this.radius,U.radius):(yc.subVectors(U.center,this.center).setLength(U.radius),this.expandByPoint(ka.copy(U.center).add(yc)),this.expandByPoint(ka.copy(U.center).sub(yc))),this)}equals(U){return U.center.equals(this.center)&&U.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zt=new u,vc=new u,qs=new u,p$=new u,zc=new u,js=new u,Un=new u,$i=class{constructor(U=new u,e=new u(0,0,-1)){this.origin=U,this.direction=e}set(U,e){return this.origin.copy(U),this.direction.copy(e),this}copy(U){return this.origin.copy(U.origin),this.direction.copy(U.direction),this}at(U,e){return e.copy(this.origin).addScaledVector(this.direction,U)}lookAt(U){return this.direction.copy(U).sub(this.origin).normalize(),this}recast(U){return this.origin.copy(this.at(U,Zt)),this}closestPointToPoint(U,e){e.subVectors(U,this.origin);let $=e.dot(this.direction);return $<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,$)}distanceToPoint(U){return Math.sqrt(this.distanceSqToPoint(U))}distanceSqToPoint(U){let e=Zt.subVectors(U,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(U):(Zt.copy(this.origin).addScaledVector(this.direction,e),Zt.distanceToSquared(U))}distanceSqToSegment(U,e,$,i){vc.copy(U).add(e).multiplyScalar(.5),qs.copy(e).sub(U).normalize(),p$.copy(this.origin).sub(vc);let a=U.distanceTo(e)*.5,s=-this.direction.dot(qs),_=p$.dot(this.direction),c=-p$.dot(qs),n=p$.lengthSq(),o=Math.abs(1-s*s),d,H,r,h;if(o>0)if(d=s*c-_,H=s*_-c,h=a*o,d>=0)if(H>=-h)if(H<=h){let T=1/o;d*=T,H*=T,r=d*(d+s*H+2*_)+H*(s*d+H+2*c)+n}else H=a,d=Math.max(0,-(s*H+_)),r=-d*d+H*(H+2*c)+n;else H=-a,d=Math.max(0,-(s*H+_)),r=-d*d+H*(H+2*c)+n;else H<=-h?(d=Math.max(0,-(-s*a+_)),H=d>0?-a:Math.min(Math.max(-a,-c),a),r=-d*d+H*(H+2*c)+n):H<=h?(d=0,H=Math.min(Math.max(-a,-c),a),r=H*(H+2*c)+n):(d=Math.max(0,-(s*a+_)),H=d>0?a:Math.min(Math.max(-a,-c),a),r=-d*d+H*(H+2*c)+n);else H=s>0?-a:a,d=Math.max(0,-(s*H+_)),r=-d*d+H*(H+2*c)+n;return $&&$.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(vc).addScaledVector(qs,H),r}intersectSphere(U,e){Zt.subVectors(U.center,this.origin);let $=Zt.dot(this.direction),i=Zt.dot(Zt)-$*$,a=U.radius*U.radius;if(i>a)return null;let s=Math.sqrt(a-i),_=$-s,c=$+s;return c<0?null:_<0?this.at(c,e):this.at(_,e)}intersectsSphere(U){return this.distanceSqToPoint(U.center)<=U.radius*U.radius}distanceToPlane(U){let e=U.normal.dot(this.direction);if(e===0)return U.distanceToPoint(this.origin)===0?0:null;let $=-(this.origin.dot(U.normal)+U.constant)/e;return $>=0?$:null}intersectPlane(U,e){let $=this.distanceToPlane(U);return $===null?null:this.at($,e)}intersectsPlane(U){let e=U.distanceToPoint(this.origin);return e===0||U.normal.dot(this.direction)*e<0}intersectBox(U,e){let $,i,a,s,_,c,n=1/this.direction.x,o=1/this.direction.y,d=1/this.direction.z,H=this.origin;return n>=0?($=(U.min.x-H.x)*n,i=(U.max.x-H.x)*n):($=(U.max.x-H.x)*n,i=(U.min.x-H.x)*n),o>=0?(a=(U.min.y-H.y)*o,s=(U.max.y-H.y)*o):(a=(U.max.y-H.y)*o,s=(U.min.y-H.y)*o),$>s||a>i||((a>$||isNaN($))&&($=a),(s<i||isNaN(i))&&(i=s),d>=0?(_=(U.min.z-H.z)*d,c=(U.max.z-H.z)*d):(_=(U.max.z-H.z)*d,c=(U.min.z-H.z)*d),$>c||_>i)||((_>$||$!==$)&&($=_),(c<i||i!==i)&&(i=c),i<0)?null:this.at($>=0?$:i,e)}intersectsBox(U){return this.intersectBox(U,Zt)!==null}intersectTriangle(U,e,$,i,a){zc.subVectors(e,U),js.subVectors($,U),Un.crossVectors(zc,js);let s=this.direction.dot(Un),_;if(s>0){if(i)return null;_=1}else if(s<0)_=-1,s=-s;else return null;p$.subVectors(this.origin,U);let c=_*this.direction.dot(js.crossVectors(p$,js));if(c<0)return null;let n=_*this.direction.dot(zc.cross(p$));if(n<0||c+n>s)return null;let o=-_*p$.dot(Un);return o<0?null:this.at(o/s,a)}applyMatrix4(U){return this.origin.applyMatrix4(U),this.direction.transformDirection(U),this}equals(U){return U.origin.equals(this.origin)&&U.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},N0=class t{constructor(U,e,$,i,a,s,_,c,n,o,d,H,r,h,T,A){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],U!==void 0&&this.set(U,e,$,i,a,s,_,c,n,o,d,H,r,h,T,A)}set(U,e,$,i,a,s,_,c,n,o,d,H,r,h,T,A){let l=this.elements;return l[0]=U,l[4]=e,l[8]=$,l[12]=i,l[1]=a,l[5]=s,l[9]=_,l[13]=c,l[2]=n,l[6]=o,l[10]=d,l[14]=H,l[3]=r,l[7]=h,l[11]=T,l[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(U){let e=this.elements,$=U.elements;return e[0]=$[0],e[1]=$[1],e[2]=$[2],e[3]=$[3],e[4]=$[4],e[5]=$[5],e[6]=$[6],e[7]=$[7],e[8]=$[8],e[9]=$[9],e[10]=$[10],e[11]=$[11],e[12]=$[12],e[13]=$[13],e[14]=$[14],e[15]=$[15],this}copyPosition(U){let e=this.elements,$=U.elements;return e[12]=$[12],e[13]=$[13],e[14]=$[14],this}setFromMatrix3(U){let e=U.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(U,e,$){return U.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),$.setFromMatrixColumn(this,2),this}makeBasis(U,e,$){return this.set(U.x,e.x,$.x,0,U.y,e.y,$.y,0,U.z,e.z,$.z,0,0,0,0,1),this}extractRotation(U){let e=this.elements,$=U.elements,i=1/Xi.setFromMatrixColumn(U,0).length(),a=1/Xi.setFromMatrixColumn(U,1).length(),s=1/Xi.setFromMatrixColumn(U,2).length();return e[0]=$[0]*i,e[1]=$[1]*i,e[2]=$[2]*i,e[3]=0,e[4]=$[4]*a,e[5]=$[5]*a,e[6]=$[6]*a,e[7]=0,e[8]=$[8]*s,e[9]=$[9]*s,e[10]=$[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(U){let e=this.elements,$=U.x,i=U.y,a=U.z,s=Math.cos($),_=Math.sin($),c=Math.cos(i),n=Math.sin(i),o=Math.cos(a),d=Math.sin(a);if(U.order==="XYZ"){let H=s*o,r=s*d,h=_*o,T=_*d;e[0]=c*o,e[4]=-c*d,e[8]=n,e[1]=r+h*n,e[5]=H-T*n,e[9]=-_*c,e[2]=T-H*n,e[6]=h+r*n,e[10]=s*c}else if(U.order==="YXZ"){let H=c*o,r=c*d,h=n*o,T=n*d;e[0]=H+T*_,e[4]=h*_-r,e[8]=s*n,e[1]=s*d,e[5]=s*o,e[9]=-_,e[2]=r*_-h,e[6]=T+H*_,e[10]=s*c}else if(U.order==="ZXY"){let H=c*o,r=c*d,h=n*o,T=n*d;e[0]=H-T*_,e[4]=-s*d,e[8]=h+r*_,e[1]=r+h*_,e[5]=s*o,e[9]=T-H*_,e[2]=-s*n,e[6]=_,e[10]=s*c}else if(U.order==="ZYX"){let H=s*o,r=s*d,h=_*o,T=_*d;e[0]=c*o,e[4]=h*n-r,e[8]=H*n+T,e[1]=c*d,e[5]=T*n+H,e[9]=r*n-h,e[2]=-n,e[6]=_*c,e[10]=s*c}else if(U.order==="YZX"){let H=s*c,r=s*n,h=_*c,T=_*n;e[0]=c*o,e[4]=T-H*d,e[8]=h*d+r,e[1]=d,e[5]=s*o,e[9]=-_*o,e[2]=-n*o,e[6]=r*d+h,e[10]=H-T*d}else if(U.order==="XZY"){let H=s*c,r=s*n,h=_*c,T=_*n;e[0]=c*o,e[4]=-d,e[8]=n*o,e[1]=H*d+T,e[5]=s*o,e[9]=r*d-h,e[2]=h*d-r,e[6]=_*o,e[10]=T*d+H}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(U){return this.compose(VT,U,qT)}lookAt(U,e,$){let i=this.elements;return ge.subVectors(U,e),ge.lengthSq()===0&&(ge.z=1),ge.normalize(),O$.crossVectors($,ge),O$.lengthSq()===0&&(Math.abs($.z)===1?ge.x+=1e-4:ge.z+=1e-4,ge.normalize(),O$.crossVectors($,ge)),O$.normalize(),ws.crossVectors(ge,O$),i[0]=O$.x,i[4]=ws.x,i[8]=ge.x,i[1]=O$.y,i[5]=ws.y,i[9]=ge.y,i[2]=O$.z,i[6]=ws.z,i[10]=ge.z,this}multiply(U){return this.multiplyMatrices(this,U)}premultiply(U){return this.multiplyMatrices(U,this)}multiplyMatrices(U,e){let $=U.elements,i=e.elements,a=this.elements,s=$[0],_=$[4],c=$[8],n=$[12],o=$[1],d=$[5],H=$[9],r=$[13],h=$[2],T=$[6],A=$[10],l=$[14],P=$[3],D=$[7],b=$[11],m=$[15],O=i[0],K=i[4],I=i[8],p=i[12],B=i[1],S=i[5],G=i[9],X=i[13],f=i[2],Q=i[6],F=i[10],J=i[14],k=i[3],Y=i[7],j=i[11],$0=i[15];return a[0]=s*O+_*B+c*f+n*k,a[4]=s*K+_*S+c*Q+n*Y,a[8]=s*I+_*G+c*F+n*j,a[12]=s*p+_*X+c*J+n*$0,a[1]=o*O+d*B+H*f+r*k,a[5]=o*K+d*S+H*Q+r*Y,a[9]=o*I+d*G+H*F+r*j,a[13]=o*p+d*X+H*J+r*$0,a[2]=h*O+T*B+A*f+l*k,a[6]=h*K+T*S+A*Q+l*Y,a[10]=h*I+T*G+A*F+l*j,a[14]=h*p+T*X+A*J+l*$0,a[3]=P*O+D*B+b*f+m*k,a[7]=P*K+D*S+b*Q+m*Y,a[11]=P*I+D*G+b*F+m*j,a[15]=P*p+D*X+b*J+m*$0,this}multiplyScalar(U){let e=this.elements;return e[0]*=U,e[4]*=U,e[8]*=U,e[12]*=U,e[1]*=U,e[5]*=U,e[9]*=U,e[13]*=U,e[2]*=U,e[6]*=U,e[10]*=U,e[14]*=U,e[3]*=U,e[7]*=U,e[11]*=U,e[15]*=U,this}determinant(){let U=this.elements,e=U[0],$=U[4],i=U[8],a=U[12],s=U[1],_=U[5],c=U[9],n=U[13],o=U[2],d=U[6],H=U[10],r=U[14],h=U[3],T=U[7],A=U[11],l=U[15];return h*(+a*c*d-i*n*d-a*_*H+$*n*H+i*_*r-$*c*r)+T*(+e*c*r-e*n*H+a*s*H-i*s*r+i*n*o-a*c*o)+A*(+e*n*d-e*_*r-a*s*d+$*s*r+a*_*o-$*n*o)+l*(-i*_*o-e*c*d+e*_*H+i*s*d-$*s*H+$*c*o)}transpose(){let U=this.elements,e;return e=U[1],U[1]=U[4],U[4]=e,e=U[2],U[2]=U[8],U[8]=e,e=U[6],U[6]=U[9],U[9]=e,e=U[3],U[3]=U[12],U[12]=e,e=U[7],U[7]=U[13],U[13]=e,e=U[11],U[11]=U[14],U[14]=e,this}setPosition(U,e,$){let i=this.elements;return U.isVector3?(i[12]=U.x,i[13]=U.y,i[14]=U.z):(i[12]=U,i[13]=e,i[14]=$),this}invert(){let U=this.elements,e=U[0],$=U[1],i=U[2],a=U[3],s=U[4],_=U[5],c=U[6],n=U[7],o=U[8],d=U[9],H=U[10],r=U[11],h=U[12],T=U[13],A=U[14],l=U[15],P=d*A*n-T*H*n+T*c*r-_*A*r-d*c*l+_*H*l,D=h*H*n-o*A*n-h*c*r+s*A*r+o*c*l-s*H*l,b=o*T*n-h*d*n+h*_*r-s*T*r-o*_*l+s*d*l,m=h*d*c-o*T*c-h*_*H+s*T*H+o*_*A-s*d*A,O=e*P+$*D+i*b+a*m;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/O;return U[0]=P*K,U[1]=(T*H*a-d*A*a-T*i*r+$*A*r+d*i*l-$*H*l)*K,U[2]=(_*A*a-T*c*a+T*i*n-$*A*n-_*i*l+$*c*l)*K,U[3]=(d*c*a-_*H*a-d*i*n+$*H*n+_*i*r-$*c*r)*K,U[4]=D*K,U[5]=(o*A*a-h*H*a+h*i*r-e*A*r-o*i*l+e*H*l)*K,U[6]=(h*c*a-s*A*a-h*i*n+e*A*n+s*i*l-e*c*l)*K,U[7]=(s*H*a-o*c*a+o*i*n-e*H*n-s*i*r+e*c*r)*K,U[8]=b*K,U[9]=(h*d*a-o*T*a-h*$*r+e*T*r+o*$*l-e*d*l)*K,U[10]=(s*T*a-h*_*a+h*$*n-e*T*n-s*$*l+e*_*l)*K,U[11]=(o*_*a-s*d*a-o*$*n+e*d*n+s*$*r-e*_*r)*K,U[12]=m*K,U[13]=(o*T*i-h*d*i+h*$*H-e*T*H-o*$*A+e*d*A)*K,U[14]=(h*_*i-s*T*i-h*$*c+e*T*c+s*$*A-e*_*A)*K,U[15]=(s*d*i-o*_*i+o*$*c-e*d*c-s*$*H+e*_*H)*K,this}scale(U){let e=this.elements,$=U.x,i=U.y,a=U.z;return e[0]*=$,e[4]*=i,e[8]*=a,e[1]*=$,e[5]*=i,e[9]*=a,e[2]*=$,e[6]*=i,e[10]*=a,e[3]*=$,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){let U=this.elements,e=U[0]*U[0]+U[1]*U[1]+U[2]*U[2],$=U[4]*U[4]+U[5]*U[5]+U[6]*U[6],i=U[8]*U[8]+U[9]*U[9]+U[10]*U[10];return Math.sqrt(Math.max(e,$,i))}makeTranslation(U,e,$){return U.isVector3?this.set(1,0,0,U.x,0,1,0,U.y,0,0,1,U.z,0,0,0,1):this.set(1,0,0,U,0,1,0,e,0,0,1,$,0,0,0,1),this}makeRotationX(U){let e=Math.cos(U),$=Math.sin(U);return this.set(1,0,0,0,0,e,-$,0,0,$,e,0,0,0,0,1),this}makeRotationY(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,0,$,0,0,1,0,0,-$,0,e,0,0,0,0,1),this}makeRotationZ(U){let e=Math.cos(U),$=Math.sin(U);return this.set(e,-$,0,0,$,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(U,e){let $=Math.cos(e),i=Math.sin(e),a=1-$,s=U.x,_=U.y,c=U.z,n=a*s,o=a*_;return this.set(n*s+$,n*_-i*c,n*c+i*_,0,n*_+i*c,o*_+$,o*c-i*s,0,n*c-i*_,o*c+i*s,a*c*c+$,0,0,0,0,1),this}makeScale(U,e,$){return this.set(U,0,0,0,0,e,0,0,0,0,$,0,0,0,0,1),this}makeShear(U,e,$,i,a,s){return this.set(1,$,a,0,U,1,s,0,e,i,1,0,0,0,0,1),this}compose(U,e,$){let i=this.elements,a=e._x,s=e._y,_=e._z,c=e._w,n=a+a,o=s+s,d=_+_,H=a*n,r=a*o,h=a*d,T=s*o,A=s*d,l=_*d,P=c*n,D=c*o,b=c*d,m=$.x,O=$.y,K=$.z;return i[0]=(1-(T+l))*m,i[1]=(r+b)*m,i[2]=(h-D)*m,i[3]=0,i[4]=(r-b)*O,i[5]=(1-(H+l))*O,i[6]=(A+P)*O,i[7]=0,i[8]=(h+D)*K,i[9]=(A-P)*K,i[10]=(1-(H+T))*K,i[11]=0,i[12]=U.x,i[13]=U.y,i[14]=U.z,i[15]=1,this}decompose(U,e,$){let i=this.elements,a=Xi.set(i[0],i[1],i[2]).length(),s=Xi.set(i[4],i[5],i[6]).length(),_=Xi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),U.x=i[12],U.y=i[13],U.z=i[14],nt.copy(this);let n=1/a,o=1/s,d=1/_;return nt.elements[0]*=n,nt.elements[1]*=n,nt.elements[2]*=n,nt.elements[4]*=o,nt.elements[5]*=o,nt.elements[6]*=o,nt.elements[8]*=d,nt.elements[9]*=d,nt.elements[10]*=d,e.setFromRotationMatrix(nt),$.x=a,$.y=s,$.z=_,this}makePerspective(U,e,$,i,a,s,_=$$){let c=this.elements,n=2*a/(e-U),o=2*a/($-i),d=(e+U)/(e-U),H=($+i)/($-i),r,h;if(_===$$)r=-(s+a)/(s-a),h=-2*s*a/(s-a);else if(_===O_)r=-s/(s-a),h=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+_);return c[0]=n,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=o,c[9]=H,c[13]=0,c[2]=0,c[6]=0,c[10]=r,c[14]=h,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(U,e,$,i,a,s,_=$$){let c=this.elements,n=1/(e-U),o=1/($-i),d=1/(s-a),H=(e+U)*n,r=($+i)*o,h,T;if(_===$$)h=(s+a)*d,T=-2*d;else if(_===O_)h=a*d,T=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+_);return c[0]=2*n,c[4]=0,c[8]=0,c[12]=-H,c[1]=0,c[5]=2*o,c[9]=0,c[13]=-r,c[2]=0,c[6]=0,c[10]=T,c[14]=-h,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(U){let e=this.elements,$=U.elements;for(let i=0;i<16;i++)if(e[i]!==$[i])return!1;return!0}fromArray(U,e=0){for(let $=0;$<16;$++)this.elements[$]=U[$+e];return this}toArray(U=[],e=0){let $=this.elements;return U[e]=$[0],U[e+1]=$[1],U[e+2]=$[2],U[e+3]=$[3],U[e+4]=$[4],U[e+5]=$[5],U[e+6]=$[6],U[e+7]=$[7],U[e+8]=$[8],U[e+9]=$[9],U[e+10]=$[10],U[e+11]=$[11],U[e+12]=$[12],U[e+13]=$[13],U[e+14]=$[14],U[e+15]=$[15],U}},Xi=new u,nt=new N0,VT=new u(0,0,0),qT=new u(1,1,1),O$=new u,ws=new u,ge=new u,tH=new N0,$H=new ie,ve=class t{constructor(U=0,e=0,$=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=U,this._y=e,this._z=$,this._order=i}get x(){return this._x}set x(U){this._x=U,this._onChangeCallback()}get y(){return this._y}set y(U){this._y=U,this._onChangeCallback()}get z(){return this._z}set z(U){this._z=U,this._onChangeCallback()}get order(){return this._order}set order(U){this._order=U,this._onChangeCallback()}set(U,e,$,i=this._order){return this._x=U,this._y=e,this._z=$,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(U){return this._x=U._x,this._y=U._y,this._z=U._z,this._order=U._order,this._onChangeCallback(),this}setFromRotationMatrix(U,e=this._order,$=!0){let i=U.elements,a=i[0],s=i[4],_=i[8],c=i[1],n=i[5],o=i[9],d=i[2],H=i[6],r=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(-o,r),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(H,n),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(_,r),this._z=Math.atan2(c,n)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(H,-1,1)),Math.abs(H)<.9999999?(this._y=Math.atan2(-d,r),this._z=Math.atan2(-s,n)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(H,r),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,n));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-o,n),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(_,r));break;case"XZY":this._z=Math.asin(-Ue(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(H,n),this._y=Math.atan2(_,a)):(this._x=Math.atan2(-o,r),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,$===!0&&this._onChangeCallback(),this}setFromQuaternion(U,e,$){return tH.makeRotationFromQuaternion(U),this.setFromRotationMatrix(tH,e,$)}setFromVector3(U,e=this._order){return this.set(U.x,U.y,U.z,e)}reorder(U){return $H.setFromEuler(this),this.setFromQuaternion($H,U)}equals(U){return U._x===this._x&&U._y===this._y&&U._z===this._z&&U._order===this._order}fromArray(U){return this._x=U[0],this._y=U[1],this._z=U[2],U[3]!==void 0&&(this._order=U[3]),this._onChangeCallback(),this}toArray(U=[],e=0){return U[e]=this._x,U[e+1]=this._y,U[e+2]=this._z,U[e+3]=this._order,U}_onChange(U){return this._onChangeCallback=U,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ve.DEFAULT_ORDER="XYZ";var es=class{constructor(){this.mask=1}set(U){this.mask=(1<<U|0)>>>0}enable(U){this.mask|=1<<U|0}enableAll(){this.mask=-1}toggle(U){this.mask^=1<<U|0}disable(U){this.mask&=~(1<<U|0)}disableAll(){this.mask=0}test(U){return(this.mask&U.mask)!==0}isEnabled(U){return(this.mask&(1<<U|0))!==0}},jT=0,iH=new u,xi=new ie,Yt=new N0,Zs=new u,Ca=new u,wT=new u,ZT=new ie,aH=new u(1,0,0),sH=new u(0,1,0),_H=new u(0,0,1),cH={type:"added"},YT={type:"removed"},fi={type:"childadded",child:null},en={type:"childremoved",child:null},HU=class t extends x${constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jT++}),this.uuid=Ht(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let U=new u,e=new ve,$=new ie,i=new u(1,1,1);function a(){$.setFromEuler(e,!1)}function s(){e.setFromQuaternion($,void 0,!1)}e._onChange(a),$._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:U},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:$},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new N0},normalMatrix:{value:new z0}}),this.matrix=new N0,this.matrixWorld=new N0,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(U){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(U),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(U){return this.quaternion.premultiply(U),this}setRotationFromAxisAngle(U,e){this.quaternion.setFromAxisAngle(U,e)}setRotationFromEuler(U){this.quaternion.setFromEuler(U,!0)}setRotationFromMatrix(U){this.quaternion.setFromRotationMatrix(U)}setRotationFromQuaternion(U){this.quaternion.copy(U)}rotateOnAxis(U,e){return xi.setFromAxisAngle(U,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(U,e){return xi.setFromAxisAngle(U,e),this.quaternion.premultiply(xi),this}rotateX(U){return this.rotateOnAxis(aH,U)}rotateY(U){return this.rotateOnAxis(sH,U)}rotateZ(U){return this.rotateOnAxis(_H,U)}translateOnAxis(U,e){return iH.copy(U).applyQuaternion(this.quaternion),this.position.add(iH.multiplyScalar(e)),this}translateX(U){return this.translateOnAxis(aH,U)}translateY(U){return this.translateOnAxis(sH,U)}translateZ(U){return this.translateOnAxis(_H,U)}localToWorld(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(this.matrixWorld)}worldToLocal(U){return this.updateWorldMatrix(!0,!1),U.applyMatrix4(Yt.copy(this.matrixWorld).invert())}lookAt(U,e,$){U.isVector3?Zs.copy(U):Zs.set(U,e,$);let i=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yt.lookAt(Ca,Zs,this.up):Yt.lookAt(Zs,Ca,this.up),this.quaternion.setFromRotationMatrix(Yt),i&&(Yt.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(Yt),this.quaternion.premultiply(xi.invert()))}add(U){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return U===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",U),this):(U&&U.isObject3D?(U.removeFromParent(),U.parent=this,this.children.push(U),U.dispatchEvent(cH),fi.child=U,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",U),this)}remove(U){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.remove(arguments[$]);return this}let e=this.children.indexOf(U);return e!==-1&&(U.parent=null,this.children.splice(e,1),U.dispatchEvent(YT),en.child=U,this.dispatchEvent(en),en.child=null),this}removeFromParent(){let U=this.parent;return U!==null&&U.remove(this),this}clear(){return this.remove(...this.children)}attach(U){return this.updateWorldMatrix(!0,!1),Yt.copy(this.matrixWorld).invert(),U.parent!==null&&(U.parent.updateWorldMatrix(!0,!1),Yt.multiply(U.parent.matrixWorld)),U.applyMatrix4(Yt),U.removeFromParent(),U.parent=this,this.children.push(U),U.updateWorldMatrix(!1,!0),U.dispatchEvent(cH),fi.child=U,this.dispatchEvent(fi),fi.child=null,this}getObjectById(U){return this.getObjectByProperty("id",U)}getObjectByName(U){return this.getObjectByProperty("name",U)}getObjectByProperty(U,e){if(this[U]===e)return this;for(let $=0,i=this.children.length;$<i;$++){let s=this.children[$].getObjectByProperty(U,e);if(s!==void 0)return s}}getObjectsByProperty(U,e,$=[]){this[U]===e&&$.push(this);let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(U,e,$);return $}getWorldPosition(U){return this.updateWorldMatrix(!0,!1),U.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,U,wT),U}getWorldScale(U){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,ZT,U),U}getWorldDirection(U){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return U.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(U){U(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverse(U)}traverseVisible(U){if(this.visible===!1)return;U(this);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].traverseVisible(U)}traverseAncestors(U){let e=this.parent;e!==null&&(U(e),e.traverseAncestors(U))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(U){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||U)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,U=!0);let e=this.children;for(let $=0,i=e.length;$<i;$++)e[$].updateMatrixWorld(U)}updateWorldMatrix(U,e){let $=this.parent;if(U===!0&&$!==null&&$.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(U){let e=U===void 0||typeof U=="string",$={};e&&(U={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},$.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(_=>({boxInitialized:_.boxInitialized,boxMin:_.box.min.toArray(),boxMax:_.box.max.toArray(),sphereInitialized:_.sphereInitialized,sphereRadius:_.sphere.radius,sphereCenter:_.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(U),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(U)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(_,c){return _[c.uuid]===void 0&&(_[c.uuid]=c.toJSON(U)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(U).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(U).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(U.geometries,this.geometry);let _=this.geometry.parameters;if(_!==void 0&&_.shapes!==void 0){let c=_.shapes;if(Array.isArray(c))for(let n=0,o=c.length;n<o;n++){let d=c[n];a(U.shapes,d)}else a(U.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(U.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let _=[];for(let c=0,n=this.material.length;c<n;c++)_.push(a(U.materials,this.material[c]));i.material=_}else i.material=a(U.materials,this.material);if(this.children.length>0){i.children=[];for(let _=0;_<this.children.length;_++)i.children.push(this.children[_].toJSON(U).object)}if(this.animations.length>0){i.animations=[];for(let _=0;_<this.animations.length;_++){let c=this.animations[_];i.animations.push(a(U.animations,c))}}if(e){let _=s(U.geometries),c=s(U.materials),n=s(U.textures),o=s(U.images),d=s(U.shapes),H=s(U.skeletons),r=s(U.animations),h=s(U.nodes);_.length>0&&($.geometries=_),c.length>0&&($.materials=c),n.length>0&&($.textures=n),o.length>0&&($.images=o),d.length>0&&($.shapes=d),H.length>0&&($.skeletons=H),r.length>0&&($.animations=r),h.length>0&&($.nodes=h)}return $.object=i,$;function s(_){let c=[];for(let n in _){let o=_[n];delete o.metadata,c.push(o)}return c}}clone(U){return new this.constructor().copy(this,U)}copy(U,e=!0){if(this.name=U.name,this.up.copy(U.up),this.position.copy(U.position),this.rotation.order=U.rotation.order,this.quaternion.copy(U.quaternion),this.scale.copy(U.scale),this.matrix.copy(U.matrix),this.matrixWorld.copy(U.matrixWorld),this.matrixAutoUpdate=U.matrixAutoUpdate,this.matrixWorldAutoUpdate=U.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=U.matrixWorldNeedsUpdate,this.layers.mask=U.layers.mask,this.visible=U.visible,this.castShadow=U.castShadow,this.receiveShadow=U.receiveShadow,this.frustumCulled=U.frustumCulled,this.renderOrder=U.renderOrder,this.animations=U.animations.slice(),this.userData=JSON.parse(JSON.stringify(U.userData)),e===!0)for(let $=0;$<U.children.length;$++){let i=U.children[$];this.add(i.clone())}return this}};HU.DEFAULT_UP=new u(0,1,0);HU.DEFAULT_MATRIX_AUTO_UPDATE=!0;HU.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ot=new u,Nt=new u,tn=new u,yt=new u,Li=new u,Fi=new u,nH=new u,$n=new u,an=new u,sn=new u,_n=new sU,cn=new sU,nn=new sU,e$=class t{constructor(U=new u,e=new u,$=new u){this.a=U,this.b=e,this.c=$}static getNormal(U,e,$,i){i.subVectors($,e),ot.subVectors(U,e),i.cross(ot);let a=i.lengthSq();return a>0?i.multiplyScalar(1/Math.sqrt(a)):i.set(0,0,0)}static getBarycoord(U,e,$,i,a){ot.subVectors(i,e),Nt.subVectors($,e),tn.subVectors(U,e);let s=ot.dot(ot),_=ot.dot(Nt),c=ot.dot(tn),n=Nt.dot(Nt),o=Nt.dot(tn),d=s*n-_*_;if(d===0)return a.set(0,0,0),null;let H=1/d,r=(n*c-_*o)*H,h=(s*o-_*c)*H;return a.set(1-r-h,h,r)}static containsPoint(U,e,$,i){return this.getBarycoord(U,e,$,i,yt)===null?!1:yt.x>=0&&yt.y>=0&&yt.x+yt.y<=1}static getInterpolation(U,e,$,i,a,s,_,c){return this.getBarycoord(U,e,$,i,yt)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,yt.x),c.addScaledVector(s,yt.y),c.addScaledVector(_,yt.z),c)}static getInterpolatedAttribute(U,e,$,i,a,s){return _n.setScalar(0),cn.setScalar(0),nn.setScalar(0),_n.fromBufferAttribute(U,e),cn.fromBufferAttribute(U,$),nn.fromBufferAttribute(U,i),s.setScalar(0),s.addScaledVector(_n,a.x),s.addScaledVector(cn,a.y),s.addScaledVector(nn,a.z),s}static isFrontFacing(U,e,$,i){return ot.subVectors($,e),Nt.subVectors(U,e),ot.cross(Nt).dot(i)<0}set(U,e,$){return this.a.copy(U),this.b.copy(e),this.c.copy($),this}setFromPointsAndIndices(U,e,$,i){return this.a.copy(U[e]),this.b.copy(U[$]),this.c.copy(U[i]),this}setFromAttributeAndIndices(U,e,$,i){return this.a.fromBufferAttribute(U,e),this.b.fromBufferAttribute(U,$),this.c.fromBufferAttribute(U,i),this}clone(){return new this.constructor().copy(this)}copy(U){return this.a.copy(U.a),this.b.copy(U.b),this.c.copy(U.c),this}getArea(){return ot.subVectors(this.c,this.b),Nt.subVectors(this.a,this.b),ot.cross(Nt).length()*.5}getMidpoint(U){return U.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(U){return t.getNormal(this.a,this.b,this.c,U)}getPlane(U){return U.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(U,e){return t.getBarycoord(U,this.a,this.b,this.c,e)}getInterpolation(U,e,$,i,a){return t.getInterpolation(U,this.a,this.b,this.c,e,$,i,a)}containsPoint(U){return t.containsPoint(U,this.a,this.b,this.c)}isFrontFacing(U){return t.isFrontFacing(this.a,this.b,this.c,U)}intersectsBox(U){return U.intersectsTriangle(this)}closestPointToPoint(U,e){let $=this.a,i=this.b,a=this.c,s,_;Li.subVectors(i,$),Fi.subVectors(a,$),$n.subVectors(U,$);let c=Li.dot($n),n=Fi.dot($n);if(c<=0&&n<=0)return e.copy($);an.subVectors(U,i);let o=Li.dot(an),d=Fi.dot(an);if(o>=0&&d<=o)return e.copy(i);let H=c*d-o*n;if(H<=0&&c>=0&&o<=0)return s=c/(c-o),e.copy($).addScaledVector(Li,s);sn.subVectors(U,a);let r=Li.dot(sn),h=Fi.dot(sn);if(h>=0&&r<=h)return e.copy(a);let T=r*n-c*h;if(T<=0&&n>=0&&h<=0)return _=n/(n-h),e.copy($).addScaledVector(Fi,_);let A=o*h-r*d;if(A<=0&&d-o>=0&&r-h>=0)return nH.subVectors(a,i),_=(d-o)/(d-o+(r-h)),e.copy(i).addScaledVector(nH,_);let l=1/(A+T+H);return s=T*l,_=H*l,e.copy($).addScaledVector(Li,s).addScaledVector(Fi,_)}equals(U){return U.a.equals(this.a)&&U.b.equals(this.b)&&U.c.equals(this.c)}},Ol={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},K$={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function on(t,U,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?t+(U-t)*6*e:e<1/2?U:e<2/3?t+(U-t)*6*(2/3-e):t}var f0=class{constructor(U,e,$){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(U,e,$)}set(U,e,$){if(e===void 0&&$===void 0){let i=U;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(U,e,$);return this}setScalar(U){return this.r=U,this.g=U,this.b=U,this}setHex(U,e=gU){return U=Math.floor(U),this.r=(U>>16&255)/255,this.g=(U>>8&255)/255,this.b=(U&255)/255,cU.toWorkingColorSpace(this,e),this}setRGB(U,e,$,i=cU.workingColorSpace){return this.r=U,this.g=e,this.b=$,cU.toWorkingColorSpace(this,i),this}setHSL(U,e,$,i=cU.workingColorSpace){if(U=ar(U,1),e=Ue(e,0,1),$=Ue($,0,1),e===0)this.r=this.g=this.b=$;else{let a=$<=.5?$*(1+e):$+e-$*e,s=2*$-a;this.r=on(s,a,U+1/3),this.g=on(s,a,U),this.b=on(s,a,U-1/3)}return cU.toWorkingColorSpace(this,i),this}setStyle(U,e=gU){function $(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+U+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(U)){let a,s=i[1],_=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(_))return $(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(_))return $(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(_))return $(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+U)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(U)){let a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+U)}else if(U&&U.length>0)return this.setColorName(U,e);return this}setColorName(U,e=gU){let $=Ol[U.toLowerCase()];return $!==void 0?this.setHex($,e):console.warn("THREE.Color: Unknown color "+U),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(U){return this.r=U.r,this.g=U.g,this.b=U.b,this}copySRGBToLinear(U){return this.r=i$(U.r),this.g=i$(U.g),this.b=i$(U.b),this}copyLinearToSRGB(U){return this.r=qi(U.r),this.g=qi(U.g),this.b=qi(U.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(U=gU){return cU.fromWorkingColorSpace(ce.copy(this),U),Math.round(Ue(ce.r*255,0,255))*65536+Math.round(Ue(ce.g*255,0,255))*256+Math.round(Ue(ce.b*255,0,255))}getHexString(U=gU){return("000000"+this.getHex(U).toString(16)).slice(-6)}getHSL(U,e=cU.workingColorSpace){cU.fromWorkingColorSpace(ce.copy(this),e);let $=ce.r,i=ce.g,a=ce.b,s=Math.max($,i,a),_=Math.min($,i,a),c,n,o=(_+s)/2;if(_===s)c=0,n=0;else{let d=s-_;switch(n=o<=.5?d/(s+_):d/(2-s-_),s){case $:c=(i-a)/d+(i<a?6:0);break;case i:c=(a-$)/d+2;break;case a:c=($-i)/d+4;break}c/=6}return U.h=c,U.s=n,U.l=o,U}getRGB(U,e=cU.workingColorSpace){return cU.fromWorkingColorSpace(ce.copy(this),e),U.r=ce.r,U.g=ce.g,U.b=ce.b,U}getStyle(U=gU){cU.fromWorkingColorSpace(ce.copy(this),U);let e=ce.r,$=ce.g,i=ce.b;return U!==gU?`color(${U} ${e.toFixed(3)} ${$.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round($*255)},${Math.round(i*255)})`}offsetHSL(U,e,$){return this.getHSL(K$),this.setHSL(K$.h+U,K$.s+e,K$.l+$)}add(U){return this.r+=U.r,this.g+=U.g,this.b+=U.b,this}addColors(U,e){return this.r=U.r+e.r,this.g=U.g+e.g,this.b=U.b+e.b,this}addScalar(U){return this.r+=U,this.g+=U,this.b+=U,this}sub(U){return this.r=Math.max(0,this.r-U.r),this.g=Math.max(0,this.g-U.g),this.b=Math.max(0,this.b-U.b),this}multiply(U){return this.r*=U.r,this.g*=U.g,this.b*=U.b,this}multiplyScalar(U){return this.r*=U,this.g*=U,this.b*=U,this}lerp(U,e){return this.r+=(U.r-this.r)*e,this.g+=(U.g-this.g)*e,this.b+=(U.b-this.b)*e,this}lerpColors(U,e,$){return this.r=U.r+(e.r-U.r)*$,this.g=U.g+(e.g-U.g)*$,this.b=U.b+(e.b-U.b)*$,this}lerpHSL(U,e){this.getHSL(K$),U.getHSL(Ys);let $=wa(K$.h,Ys.h,e),i=wa(K$.s,Ys.s,e),a=wa(K$.l,Ys.l,e);return this.setHSL($,i,a),this}setFromVector3(U){return this.r=U.x,this.g=U.y,this.b=U.z,this}applyMatrix3(U){let e=this.r,$=this.g,i=this.b,a=U.elements;return this.r=a[0]*e+a[3]*$+a[6]*i,this.g=a[1]*e+a[4]*$+a[7]*i,this.b=a[2]*e+a[5]*$+a[8]*i,this}equals(U){return U.r===this.r&&U.g===this.g&&U.b===this.b}fromArray(U,e=0){return this.r=U[e],this.g=U[e+1],this.b=U[e+2],this}toArray(U=[],e=0){return U[e]=this.r,U[e+1]=this.g,U[e+2]=this.b,U}fromBufferAttribute(U,e){return this.r=U.getX(e),this.g=U.getY(e),this.b=U.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ce=new f0;f0.NAMES=Ol;var NT=0,Be=class extends x${static get type(){return"Material"}get type(){return this.constructor.type}set type(U){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:NT++}),this.uuid=Ht(),this.name="",this.blending=Wi,this.side=xt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rn,this.blendDst=Gn,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new f0(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(U){this._alphaTest>0!=U>0&&this.version++,this._alphaTest=U}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(U){if(U!==void 0)for(let e in U){let $=U[e];if($===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set($):i&&i.isVector3&&$&&$.isVector3?i.copy($):this[e]=$}}toJSON(U){let e=U===void 0||typeof U=="string";e&&(U={textures:{},images:{}});let $={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};$.uuid=this.uuid,$.type=this.type,this.name!==""&&($.name=this.name),this.color&&this.color.isColor&&($.color=this.color.getHex()),this.roughness!==void 0&&($.roughness=this.roughness),this.metalness!==void 0&&($.metalness=this.metalness),this.sheen!==void 0&&($.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&($.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&($.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&($.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&($.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&($.specular=this.specular.getHex()),this.specularIntensity!==void 0&&($.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&($.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&($.shininess=this.shininess),this.clearcoat!==void 0&&($.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&($.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&($.clearcoatMap=this.clearcoatMap.toJSON(U).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&($.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(U).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&($.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(U).uuid,$.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&($.dispersion=this.dispersion),this.iridescence!==void 0&&($.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&($.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&($.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&($.iridescenceMap=this.iridescenceMap.toJSON(U).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&($.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(U).uuid),this.anisotropy!==void 0&&($.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&($.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&($.anisotropyMap=this.anisotropyMap.toJSON(U).uuid),this.map&&this.map.isTexture&&($.map=this.map.toJSON(U).uuid),this.matcap&&this.matcap.isTexture&&($.matcap=this.matcap.toJSON(U).uuid),this.alphaMap&&this.alphaMap.isTexture&&($.alphaMap=this.alphaMap.toJSON(U).uuid),this.lightMap&&this.lightMap.isTexture&&($.lightMap=this.lightMap.toJSON(U).uuid,$.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&($.aoMap=this.aoMap.toJSON(U).uuid,$.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&($.bumpMap=this.bumpMap.toJSON(U).uuid,$.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&($.normalMap=this.normalMap.toJSON(U).uuid,$.normalMapType=this.normalMapType,$.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&($.displacementMap=this.displacementMap.toJSON(U).uuid,$.displacementScale=this.displacementScale,$.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&($.roughnessMap=this.roughnessMap.toJSON(U).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&($.metalnessMap=this.metalnessMap.toJSON(U).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&($.emissiveMap=this.emissiveMap.toJSON(U).uuid),this.specularMap&&this.specularMap.isTexture&&($.specularMap=this.specularMap.toJSON(U).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&($.specularIntensityMap=this.specularIntensityMap.toJSON(U).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&($.specularColorMap=this.specularColorMap.toJSON(U).uuid),this.envMap&&this.envMap.isTexture&&($.envMap=this.envMap.toJSON(U).uuid,this.combine!==void 0&&($.combine=this.combine)),this.envMapRotation!==void 0&&($.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&($.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&($.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&($.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&($.gradientMap=this.gradientMap.toJSON(U).uuid),this.transmission!==void 0&&($.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&($.transmissionMap=this.transmissionMap.toJSON(U).uuid),this.thickness!==void 0&&($.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&($.thicknessMap=this.thicknessMap.toJSON(U).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&($.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&($.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&($.size=this.size),this.shadowSide!==null&&($.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&($.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&($.blending=this.blending),this.side!==xt&&($.side=this.side),this.vertexColors===!0&&($.vertexColors=!0),this.opacity<1&&($.opacity=this.opacity),this.transparent===!0&&($.transparent=!0),this.blendSrc!==Rn&&($.blendSrc=this.blendSrc),this.blendDst!==Gn&&($.blendDst=this.blendDst),this.blendEquation!==Ui&&($.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&($.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&($.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&($.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&($.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&($.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&($.depthFunc=this.depthFunc),this.depthTest===!1&&($.depthTest=this.depthTest),this.depthWrite===!1&&($.depthWrite=this.depthWrite),this.colorWrite===!1&&($.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&($.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jd&&($.stencilFunc=this.stencilFunc),this.stencilRef!==0&&($.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&($.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&($.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&($.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&($.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&($.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&($.rotation=this.rotation),this.polygonOffset===!0&&($.polygonOffset=!0),this.polygonOffsetFactor!==0&&($.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&($.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&($.linewidth=this.linewidth),this.dashSize!==void 0&&($.dashSize=this.dashSize),this.gapSize!==void 0&&($.gapSize=this.gapSize),this.scale!==void 0&&($.scale=this.scale),this.dithering===!0&&($.dithering=!0),this.alphaTest>0&&($.alphaTest=this.alphaTest),this.alphaHash===!0&&($.alphaHash=!0),this.alphaToCoverage===!0&&($.alphaToCoverage=!0),this.premultipliedAlpha===!0&&($.premultipliedAlpha=!0),this.forceSinglePass===!0&&($.forceSinglePass=!0),this.wireframe===!0&&($.wireframe=!0),this.wireframeLinewidth>1&&($.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&($.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&($.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&($.flatShading=!0),this.visible===!1&&($.visible=!1),this.toneMapped===!1&&($.toneMapped=!1),this.fog===!1&&($.fog=!1),Object.keys(this.userData).length>0&&($.userData=this.userData);function i(a){let s=[];for(let _ in a){let c=a[_];delete c.metadata,s.push(c)}return s}if(e){let a=i(U.textures),s=i(U.images);a.length>0&&($.textures=a),s.length>0&&($.images=s)}return $}clone(){return new this.constructor().copy(this)}copy(U){this.name=U.name,this.blending=U.blending,this.side=U.side,this.vertexColors=U.vertexColors,this.opacity=U.opacity,this.transparent=U.transparent,this.blendSrc=U.blendSrc,this.blendDst=U.blendDst,this.blendEquation=U.blendEquation,this.blendSrcAlpha=U.blendSrcAlpha,this.blendDstAlpha=U.blendDstAlpha,this.blendEquationAlpha=U.blendEquationAlpha,this.blendColor.copy(U.blendColor),this.blendAlpha=U.blendAlpha,this.depthFunc=U.depthFunc,this.depthTest=U.depthTest,this.depthWrite=U.depthWrite,this.stencilWriteMask=U.stencilWriteMask,this.stencilFunc=U.stencilFunc,this.stencilRef=U.stencilRef,this.stencilFuncMask=U.stencilFuncMask,this.stencilFail=U.stencilFail,this.stencilZFail=U.stencilZFail,this.stencilZPass=U.stencilZPass,this.stencilWrite=U.stencilWrite;let e=U.clippingPlanes,$=null;if(e!==null){let i=e.length;$=new Array(i);for(let a=0;a!==i;++a)$[a]=e[a].clone()}return this.clippingPlanes=$,this.clipIntersection=U.clipIntersection,this.clipShadows=U.clipShadows,this.shadowSide=U.shadowSide,this.colorWrite=U.colorWrite,this.precision=U.precision,this.polygonOffset=U.polygonOffset,this.polygonOffsetFactor=U.polygonOffsetFactor,this.polygonOffsetUnits=U.polygonOffsetUnits,this.dithering=U.dithering,this.alphaTest=U.alphaTest,this.alphaHash=U.alphaHash,this.alphaToCoverage=U.alphaToCoverage,this.premultipliedAlpha=U.premultipliedAlpha,this.forceSinglePass=U.forceSinglePass,this.visible=U.visible,this.toneMapped=U.toneMapped,this.userData=JSON.parse(JSON.stringify(U.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(U){U===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ft=class extends Be{static get type(){return"MeshBasicMaterial"}constructor(U){super(),this.isMeshBasicMaterial=!0,this.color=new f0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ve,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.fog=U.fog,this}};var jU=new u,Ns=new K0,uU=class{constructor(U,e,$=!1){if(Array.isArray(U))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=U,this.itemSize=e,this.count=U!==void 0?U.length/e:0,this.normalized=$,this.usage=ro,this.updateRanges=[],this.gpuType=dt,this.version=0}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.name=U.name,this.array=new U.array.constructor(U.array),this.itemSize=U.itemSize,this.count=U.count,this.normalized=U.normalized,this.usage=U.usage,this.gpuType=U.gpuType,this}copyAt(U,e,$){U*=this.itemSize,$*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[U+i]=e.array[$+i];return this}copyArray(U){return this.array.set(U),this}applyMatrix3(U){if(this.itemSize===2)for(let e=0,$=this.count;e<$;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(U),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,$=this.count;e<$;e++)jU.fromBufferAttribute(this,e),jU.applyMatrix3(U),this.setXYZ(e,jU.x,jU.y,jU.z);return this}applyMatrix4(U){for(let e=0,$=this.count;e<$;e++)jU.fromBufferAttribute(this,e),jU.applyMatrix4(U),this.setXYZ(e,jU.x,jU.y,jU.z);return this}applyNormalMatrix(U){for(let e=0,$=this.count;e<$;e++)jU.fromBufferAttribute(this,e),jU.applyNormalMatrix(U),this.setXYZ(e,jU.x,jU.y,jU.z);return this}transformDirection(U){for(let e=0,$=this.count;e<$;e++)jU.fromBufferAttribute(this,e),jU.transformDirection(U),this.setXYZ(e,jU.x,jU.y,jU.z);return this}set(U,e=0){return this.array.set(U,e),this}getComponent(U,e){let $=this.array[U*this.itemSize+e];return this.normalized&&($=rt($,this.array)),$}setComponent(U,e,$){return this.normalized&&($=bU($,this.array)),this.array[U*this.itemSize+e]=$,this}getX(U){let e=this.array[U*this.itemSize];return this.normalized&&(e=rt(e,this.array)),e}setX(U,e){return this.normalized&&(e=bU(e,this.array)),this.array[U*this.itemSize]=e,this}getY(U){let e=this.array[U*this.itemSize+1];return this.normalized&&(e=rt(e,this.array)),e}setY(U,e){return this.normalized&&(e=bU(e,this.array)),this.array[U*this.itemSize+1]=e,this}getZ(U){let e=this.array[U*this.itemSize+2];return this.normalized&&(e=rt(e,this.array)),e}setZ(U,e){return this.normalized&&(e=bU(e,this.array)),this.array[U*this.itemSize+2]=e,this}getW(U){let e=this.array[U*this.itemSize+3];return this.normalized&&(e=rt(e,this.array)),e}setW(U,e){return this.normalized&&(e=bU(e,this.array)),this.array[U*this.itemSize+3]=e,this}setXY(U,e,$){return U*=this.itemSize,this.normalized&&(e=bU(e,this.array),$=bU($,this.array)),this.array[U+0]=e,this.array[U+1]=$,this}setXYZ(U,e,$,i){return U*=this.itemSize,this.normalized&&(e=bU(e,this.array),$=bU($,this.array),i=bU(i,this.array)),this.array[U+0]=e,this.array[U+1]=$,this.array[U+2]=i,this}setXYZW(U,e,$,i,a){return U*=this.itemSize,this.normalized&&(e=bU(e,this.array),$=bU($,this.array),i=bU(i,this.array),a=bU(a,this.array)),this.array[U+0]=e,this.array[U+1]=$,this.array[U+2]=i,this.array[U+3]=a,this}onUpload(U){return this.onUploadCallback=U,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let U={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(U.name=this.name),this.usage!==ro&&(U.usage=this.usage),U}};var S_=class extends uU{constructor(U,e,$){super(new Uint8Array(U),e,$)}};var R_=class extends uU{constructor(U,e,$){super(new Uint16Array(U),e,$)}};var G_=class extends uU{constructor(U,e,$){super(new Uint32Array(U),e,$)}};var F0=class extends uU{constructor(U,e,$){super(new Float32Array(U),e,$)}},yT=0,Ye=new N0,rn=new HU,ui=new u,Qe=new ye,Ja=new ye,zU=new u,iU=class t extends x${constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=Ht(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(U){return Array.isArray(U)?this.index=new(pl(U)?G_:R_)(U,1):this.index=U,this}setIndirect(U){return this.indirect=U,this}getIndirect(){return this.indirect}getAttribute(U){return this.attributes[U]}setAttribute(U,e){return this.attributes[U]=e,this}deleteAttribute(U){return delete this.attributes[U],this}hasAttribute(U){return this.attributes[U]!==void 0}addGroup(U,e,$=0){this.groups.push({start:U,count:e,materialIndex:$})}clearGroups(){this.groups=[]}setDrawRange(U,e){this.drawRange.start=U,this.drawRange.count=e}applyMatrix4(U){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(U),e.needsUpdate=!0);let $=this.attributes.normal;if($!==void 0){let a=new z0().getNormalMatrix(U);$.applyNormalMatrix(a),$.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(U),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(U){return Ye.makeRotationFromQuaternion(U),this.applyMatrix4(Ye),this}rotateX(U){return Ye.makeRotationX(U),this.applyMatrix4(Ye),this}rotateY(U){return Ye.makeRotationY(U),this.applyMatrix4(Ye),this}rotateZ(U){return Ye.makeRotationZ(U),this.applyMatrix4(Ye),this}translate(U,e,$){return Ye.makeTranslation(U,e,$),this.applyMatrix4(Ye),this}scale(U,e,$){return Ye.makeScale(U,e,$),this.applyMatrix4(Ye),this}lookAt(U){return rn.lookAt(U),rn.updateMatrix(),this.applyMatrix4(rn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ui).negate(),this.translate(ui.x,ui.y,ui.z),this}setFromPoints(U){let e=this.getAttribute("position");if(e===void 0){let $=[];for(let i=0,a=U.length;i<a;i++){let s=U[i];$.push(s.x,s.y,s.z||0)}this.setAttribute("position",new F0($,3))}else{for(let $=0,i=e.count;$<i;$++){let a=U[$];e.setXYZ($,a.x,a.y,a.z||0)}U.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ye);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new u(-1/0,-1/0,-1/0),new u(1/0,1/0,1/0));return}if(U!==void 0){if(this.boundingBox.setFromBufferAttribute(U),e)for(let $=0,i=e.length;$<i;$++){let a=e[$];Qe.setFromBufferAttribute(a),this.morphTargetsRelative?(zU.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(zU),zU.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(zU)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Me);let U=this.attributes.position,e=this.morphAttributes.position;if(U&&U.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new u,1/0);return}if(U){let $=this.boundingSphere.center;if(Qe.setFromBufferAttribute(U),e)for(let a=0,s=e.length;a<s;a++){let _=e[a];Ja.setFromBufferAttribute(_),this.morphTargetsRelative?(zU.addVectors(Qe.min,Ja.min),Qe.expandByPoint(zU),zU.addVectors(Qe.max,Ja.max),Qe.expandByPoint(zU)):(Qe.expandByPoint(Ja.min),Qe.expandByPoint(Ja.max))}Qe.getCenter($);let i=0;for(let a=0,s=U.count;a<s;a++)zU.fromBufferAttribute(U,a),i=Math.max(i,$.distanceToSquared(zU));if(e)for(let a=0,s=e.length;a<s;a++){let _=e[a],c=this.morphTargetsRelative;for(let n=0,o=_.count;n<o;n++)zU.fromBufferAttribute(_,n),c&&(ui.fromBufferAttribute(U,n),zU.add(ui)),i=Math.max(i,$.distanceToSquared(zU))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let U=this.index,e=this.attributes;if(U===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let $=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new uU(new Float32Array(4*$.count),4));let s=this.getAttribute("tangent"),_=[],c=[];for(let I=0;I<$.count;I++)_[I]=new u,c[I]=new u;let n=new u,o=new u,d=new u,H=new K0,r=new K0,h=new K0,T=new u,A=new u;function l(I,p,B){n.fromBufferAttribute($,I),o.fromBufferAttribute($,p),d.fromBufferAttribute($,B),H.fromBufferAttribute(a,I),r.fromBufferAttribute(a,p),h.fromBufferAttribute(a,B),o.sub(n),d.sub(n),r.sub(H),h.sub(H);let S=1/(r.x*h.y-h.x*r.y);isFinite(S)&&(T.copy(o).multiplyScalar(h.y).addScaledVector(d,-r.y).multiplyScalar(S),A.copy(d).multiplyScalar(r.x).addScaledVector(o,-h.x).multiplyScalar(S),_[I].add(T),_[p].add(T),_[B].add(T),c[I].add(A),c[p].add(A),c[B].add(A))}let P=this.groups;P.length===0&&(P=[{start:0,count:U.count}]);for(let I=0,p=P.length;I<p;++I){let B=P[I],S=B.start,G=B.count;for(let X=S,f=S+G;X<f;X+=3)l(U.getX(X+0),U.getX(X+1),U.getX(X+2))}let D=new u,b=new u,m=new u,O=new u;function K(I){m.fromBufferAttribute(i,I),O.copy(m);let p=_[I];D.copy(p),D.sub(m.multiplyScalar(m.dot(p))).normalize(),b.crossVectors(O,p);let S=b.dot(c[I])<0?-1:1;s.setXYZW(I,D.x,D.y,D.z,S)}for(let I=0,p=P.length;I<p;++I){let B=P[I],S=B.start,G=B.count;for(let X=S,f=S+G;X<f;X+=3)K(U.getX(X+0)),K(U.getX(X+1)),K(U.getX(X+2))}}computeVertexNormals(){let U=this.index,e=this.getAttribute("position");if(e!==void 0){let $=this.getAttribute("normal");if($===void 0)$=new uU(new Float32Array(e.count*3),3),this.setAttribute("normal",$);else for(let H=0,r=$.count;H<r;H++)$.setXYZ(H,0,0,0);let i=new u,a=new u,s=new u,_=new u,c=new u,n=new u,o=new u,d=new u;if(U)for(let H=0,r=U.count;H<r;H+=3){let h=U.getX(H+0),T=U.getX(H+1),A=U.getX(H+2);i.fromBufferAttribute(e,h),a.fromBufferAttribute(e,T),s.fromBufferAttribute(e,A),o.subVectors(s,a),d.subVectors(i,a),o.cross(d),_.fromBufferAttribute($,h),c.fromBufferAttribute($,T),n.fromBufferAttribute($,A),_.add(o),c.add(o),n.add(o),$.setXYZ(h,_.x,_.y,_.z),$.setXYZ(T,c.x,c.y,c.z),$.setXYZ(A,n.x,n.y,n.z)}else for(let H=0,r=e.count;H<r;H+=3)i.fromBufferAttribute(e,H+0),a.fromBufferAttribute(e,H+1),s.fromBufferAttribute(e,H+2),o.subVectors(s,a),d.subVectors(i,a),o.cross(d),$.setXYZ(H+0,o.x,o.y,o.z),$.setXYZ(H+1,o.x,o.y,o.z),$.setXYZ(H+2,o.x,o.y,o.z);this.normalizeNormals(),$.needsUpdate=!0}}normalizeNormals(){let U=this.attributes.normal;for(let e=0,$=U.count;e<$;e++)zU.fromBufferAttribute(U,e),zU.normalize(),U.setXYZ(e,zU.x,zU.y,zU.z)}toNonIndexed(){function U(_,c){let n=_.array,o=_.itemSize,d=_.normalized,H=new n.constructor(c.length*o),r=0,h=0;for(let T=0,A=c.length;T<A;T++){_.isInterleavedBufferAttribute?r=c[T]*_.data.stride+_.offset:r=c[T]*o;for(let l=0;l<o;l++)H[h++]=n[r++]}return new uU(H,o,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new t,$=this.index.array,i=this.attributes;for(let _ in i){let c=i[_],n=U(c,$);e.setAttribute(_,n)}let a=this.morphAttributes;for(let _ in a){let c=[],n=a[_];for(let o=0,d=n.length;o<d;o++){let H=n[o],r=U(H,$);c.push(r)}e.morphAttributes[_]=c}e.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let _=0,c=s.length;_<c;_++){let n=s[_];e.addGroup(n.start,n.count,n.materialIndex)}return e}toJSON(){let U={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(U.uuid=this.uuid,U.type=this.type,this.name!==""&&(U.name=this.name),Object.keys(this.userData).length>0&&(U.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let n in c)c[n]!==void 0&&(U[n]=c[n]);return U}U.data={attributes:{}};let e=this.index;e!==null&&(U.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let $=this.attributes;for(let c in $){let n=$[c];U.data.attributes[c]=n.toJSON(U.data)}let i={},a=!1;for(let c in this.morphAttributes){let n=this.morphAttributes[c],o=[];for(let d=0,H=n.length;d<H;d++){let r=n[d];o.push(r.toJSON(U.data))}o.length>0&&(i[c]=o,a=!0)}a&&(U.data.morphAttributes=i,U.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(U.data.groups=JSON.parse(JSON.stringify(s)));let _=this.boundingSphere;return _!==null&&(U.data.boundingSphere={center:_.center.toArray(),radius:_.radius}),U}clone(){return new this.constructor().copy(this)}copy(U){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=U.name;let $=U.index;$!==null&&this.setIndex($.clone(e));let i=U.attributes;for(let n in i){let o=i[n];this.setAttribute(n,o.clone(e))}let a=U.morphAttributes;for(let n in a){let o=[],d=a[n];for(let H=0,r=d.length;H<r;H++)o.push(d[H].clone(e));this.morphAttributes[n]=o}this.morphTargetsRelative=U.morphTargetsRelative;let s=U.groups;for(let n=0,o=s.length;n<o;n++){let d=s[n];this.addGroup(d.start,d.count,d.materialIndex)}let _=U.boundingBox;_!==null&&(this.boundingBox=_.clone());let c=U.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=U.drawRange.start,this.drawRange.count=U.drawRange.count,this.userData=U.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oH=new N0,Y$=new $i,ys=new Me,rH=new u,vs=new u,zs=new u,U_=new u,dn=new u,e_=new u,dH=new u,t_=new u,Y0=class extends HU{constructor(U=new iU,e=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),U.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=U.morphTargetInfluences.slice()),U.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},U.morphTargetDictionary)),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let _=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[_]=a}}}}getVertexPosition(U,e){let $=this.geometry,i=$.attributes.position,a=$.morphAttributes.position,s=$.morphTargetsRelative;e.fromBufferAttribute(i,U);let _=this.morphTargetInfluences;if(a&&_){e_.set(0,0,0);for(let c=0,n=a.length;c<n;c++){let o=_[c],d=a[c];o!==0&&(dn.fromBufferAttribute(d,U),s?e_.addScaledVector(dn,o):e_.addScaledVector(dn.sub(e),o))}e.add(e_)}return e}raycast(U,e){let $=this.geometry,i=this.material,a=this.matrixWorld;i!==void 0&&($.boundingSphere===null&&$.computeBoundingSphere(),ys.copy($.boundingSphere),ys.applyMatrix4(a),Y$.copy(U.ray).recast(U.near),!(ys.containsPoint(Y$.origin)===!1&&(Y$.intersectSphere(ys,rH)===null||Y$.origin.distanceToSquared(rH)>(U.far-U.near)**2))&&(oH.copy(a).invert(),Y$.copy(U.ray).applyMatrix4(oH),!($.boundingBox!==null&&Y$.intersectsBox($.boundingBox)===!1)&&this._computeIntersections(U,e,Y$)))}_computeIntersections(U,e,$){let i,a=this.geometry,s=this.material,_=a.index,c=a.attributes.position,n=a.attributes.uv,o=a.attributes.uv1,d=a.attributes.normal,H=a.groups,r=a.drawRange;if(_!==null)if(Array.isArray(s))for(let h=0,T=H.length;h<T;h++){let A=H[h],l=s[A.materialIndex],P=Math.max(A.start,r.start),D=Math.min(_.count,Math.min(A.start+A.count,r.start+r.count));for(let b=P,m=D;b<m;b+=3){let O=_.getX(b),K=_.getX(b+1),I=_.getX(b+2);i=$_(this,l,U,$,n,o,d,O,K,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let h=Math.max(0,r.start),T=Math.min(_.count,r.start+r.count);for(let A=h,l=T;A<l;A+=3){let P=_.getX(A),D=_.getX(A+1),b=_.getX(A+2);i=$_(this,s,U,$,n,o,d,P,D,b),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(s))for(let h=0,T=H.length;h<T;h++){let A=H[h],l=s[A.materialIndex],P=Math.max(A.start,r.start),D=Math.min(c.count,Math.min(A.start+A.count,r.start+r.count));for(let b=P,m=D;b<m;b+=3){let O=b,K=b+1,I=b+2;i=$_(this,l,U,$,n,o,d,O,K,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=A.materialIndex,e.push(i))}}else{let h=Math.max(0,r.start),T=Math.min(c.count,r.start+r.count);for(let A=h,l=T;A<l;A+=3){let P=A,D=A+1,b=A+2;i=$_(this,s,U,$,n,o,d,P,D,b),i&&(i.faceIndex=Math.floor(A/3),e.push(i))}}}};function vT(t,U,e,$,i,a,s,_){let c;if(U.side===fe?c=$.intersectTriangle(s,a,i,!0,_):c=$.intersectTriangle(i,a,s,U.side===xt,_),c===null)return null;t_.copy(_),t_.applyMatrix4(t.matrixWorld);let n=e.ray.origin.distanceTo(t_);return n<e.near||n>e.far?null:{distance:n,point:t_.clone(),object:t}}function $_(t,U,e,$,i,a,s,_,c,n){t.getVertexPosition(_,vs),t.getVertexPosition(c,zs),t.getVertexPosition(n,U_);let o=vT(t,U,e,$,vs,zs,U_,dH);if(o){let d=new u;e$.getBarycoord(dH,vs,zs,U_,d),i&&(o.uv=e$.getInterpolatedAttribute(i,_,c,n,d,new K0)),a&&(o.uv1=e$.getInterpolatedAttribute(a,_,c,n,d,new K0)),s&&(o.normal=e$.getInterpolatedAttribute(s,_,c,n,d,new u),o.normal.dot($.direction)>0&&o.normal.multiplyScalar(-1));let H={a:_,b:c,c:n,normal:new u,materialIndex:0};e$.getNormal(vs,zs,U_,H.normal),o.face=H,o.barycoord=d}return o}var ht=class t extends iU{constructor(U=1,e=1,$=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:U,height:e,depth:$,widthSegments:i,heightSegments:a,depthSegments:s};let _=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);let c=[],n=[],o=[],d=[],H=0,r=0;h("z","y","x",-1,-1,$,e,U,s,a,0),h("z","y","x",1,-1,$,e,-U,s,a,1),h("x","z","y",1,1,U,$,e,i,s,2),h("x","z","y",1,-1,U,$,-e,i,s,3),h("x","y","z",1,-1,U,e,$,i,a,4),h("x","y","z",-1,-1,U,e,-$,i,a,5),this.setIndex(c),this.setAttribute("position",new F0(n,3)),this.setAttribute("normal",new F0(o,3)),this.setAttribute("uv",new F0(d,2));function h(T,A,l,P,D,b,m,O,K,I,p){let B=b/K,S=m/I,G=b/2,X=m/2,f=O/2,Q=K+1,F=I+1,J=0,k=0,Y=new u;for(let j=0;j<F;j++){let $0=j*S-X;for(let I0=0;I0<Q;I0++){let S0=I0*B-G;Y[T]=S0*P,Y[A]=$0*D,Y[l]=f,n.push(Y.x,Y.y,Y.z),Y[T]=0,Y[A]=0,Y[l]=O>0?1:-1,o.push(Y.x,Y.y,Y.z),d.push(I0/K),d.push(1-j/I),J+=1}}for(let j=0;j<I;j++)for(let $0=0;$0<K;$0++){let I0=H+$0+Q*j,S0=H+$0+Q*(j+1),N=H+($0+1)+Q*(j+1),e0=H+($0+1)+Q*j;c.push(I0,S0,e0),c.push(S0,N,e0),k+=6}_.addGroup(r,k,p),r+=k,H+=J}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.depth,U.widthSegments,U.heightSegments,U.depthSegments)}};function ea(t){let U={};for(let e in t){U[e]={};for(let $ in t[e]){let i=t[e][$];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),U[e][$]=null):U[e][$]=i.clone():Array.isArray(i)?U[e][$]=i.slice():U[e][$]=i}}return U}function Pe(t){let U={};for(let e=0;e<t.length;e++){let $=ea(t[e]);for(let i in $)U[i]=$[i]}return U}function zT(t){let U=[];for(let e=0;e<t.length;e++)U.push(t[e].clone());return U}function Kl(t){let U=t.getRenderTarget();return U===null?t.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:cU.workingColorSpace}var U1={clone:ea,merge:Pe},e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,EU=class extends Be{static get type(){return"ShaderMaterial"}constructor(U){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,U!==void 0&&this.setValues(U)}copy(U){return super.copy(U),this.fragmentShader=U.fragmentShader,this.vertexShader=U.vertexShader,this.uniforms=ea(U.uniforms),this.uniformsGroups=zT(U.uniformsGroups),this.defines=Object.assign({},U.defines),this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.fog=U.fog,this.lights=U.lights,this.clipping=U.clipping,this.extensions=Object.assign({},U.extensions),this.glslVersion=U.glslVersion,this}toJSON(U){let e=super.toJSON(U);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?e.uniforms[i]={type:"t",value:s.toJSON(U).uuid}:s&&s.isColor?e.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?e.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?e.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?e.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?e.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?e.uniforms[i]={type:"m4",value:s.toArray()}:e.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let $={};for(let i in this.extensions)this.extensions[i]===!0&&($[i]=!0);return Object.keys($).length>0&&(e.extensions=$),e}},X_=class extends HU{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new N0,this.projectionMatrix=new N0,this.projectionMatrixInverse=new N0,this.coordinateSystem=$$}copy(U,e){return super.copy(U,e),this.matrixWorldInverse.copy(U.matrixWorldInverse),this.projectionMatrix.copy(U.projectionMatrix),this.projectionMatrixInverse.copy(U.projectionMatrixInverse),this.coordinateSystem=U.coordinateSystem,this}getWorldDirection(U){return super.getWorldDirection(U).negate()}updateMatrixWorld(U){super.updateMatrixWorld(U),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(U,e){super.updateWorldMatrix(U,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},m$=new u,HH=new K0,lH=new K0,YU=class extends X_{constructor(U=50,e=1,$=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=U,this.zoom=1,this.near=$,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.fov=U.fov,this.zoom=U.zoom,this.near=U.near,this.far=U.far,this.focus=U.focus,this.aspect=U.aspect,this.view=U.view===null?null:Object.assign({},U.view),this.filmGauge=U.filmGauge,this.filmOffset=U.filmOffset,this}setFocalLength(U){let e=.5*this.getFilmHeight()/U;this.fov=Ua*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let U=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/U}getEffectiveFOV(){return Ua*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(U,e,$){m$.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(m$.x,m$.y).multiplyScalar(-U/m$.z),m$.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),$.set(m$.x,m$.y).multiplyScalar(-U/m$.z)}getViewSize(U,e){return this.getViewBounds(U,HH,lH),e.subVectors(lH,HH)}setViewOffset(U,e,$,i,a,s){this.aspect=U/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=this.near,e=U*Math.tan(ja*.5*this.fov)/this.zoom,$=2*e,i=this.aspect*$,a=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let c=s.fullWidth,n=s.fullHeight;a+=s.offsetX*i/c,e-=s.offsetY*$/n,i*=s.width/c,$*=s.height/n}let _=this.filmOffset;_!==0&&(a+=U*_/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+i,e,e-$,U,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ki=-90,Ci=1,ho=class extends HU{constructor(U,e,$){super(),this.type="CubeCamera",this.renderTarget=$,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new YU(ki,Ci,U,e);i.layers=this.layers,this.add(i);let a=new YU(ki,Ci,U,e);a.layers=this.layers,this.add(a);let s=new YU(ki,Ci,U,e);s.layers=this.layers,this.add(s);let _=new YU(ki,Ci,U,e);_.layers=this.layers,this.add(_);let c=new YU(ki,Ci,U,e);c.layers=this.layers,this.add(c);let n=new YU(ki,Ci,U,e);n.layers=this.layers,this.add(n)}updateCoordinateSystem(){let U=this.coordinateSystem,e=this.children.concat(),[$,i,a,s,_,c]=e;for(let n of e)this.remove(n);if(U===$$)$.up.set(0,1,0),$.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),_.up.set(0,1,0),_.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(U===O_)$.up.set(0,-1,0),$.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),_.up.set(0,-1,0),_.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+U);for(let n of e)this.add(n),n.updateMatrixWorld()}update(U,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:$,activeMipmapLevel:i}=this;this.coordinateSystem!==U.coordinateSystem&&(this.coordinateSystem=U.coordinateSystem,this.updateCoordinateSystem());let[a,s,_,c,n,o]=this.children,d=U.getRenderTarget(),H=U.getActiveCubeFace(),r=U.getActiveMipmapLevel(),h=U.xr.enabled;U.xr.enabled=!1;let T=$.texture.generateMipmaps;$.texture.generateMipmaps=!1,U.setRenderTarget($,0,i),U.render(e,a),U.setRenderTarget($,1,i),U.render(e,s),U.setRenderTarget($,2,i),U.render(e,_),U.setRenderTarget($,3,i),U.render(e,c),U.setRenderTarget($,4,i),U.render(e,n),$.texture.generateMipmaps=T,U.setRenderTarget($,5,i),U.render(e,o),U.setRenderTarget(d,H,r),U.xr.enabled=h,$.texture.needsPMREMUpdate=!0}},x_=class extends te{constructor(U,e,$,i,a,s,_,c,n,o){U=U!==void 0?U:[],e=e!==void 0?e:Zi,super(U,e,$,i,a,s,_,c,n,o),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(U){this.image=U}},Ao=class extends lt{constructor(U=1,e={}){super(U,U,e),this.isWebGLCubeRenderTarget=!0;let $={width:U,height:U,depth:1},i=[$,$,$,$,$,$];this.texture=new x_(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:LU}fromEquirectangularTexture(U,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let $={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ht(5,5,5),a=new EU({name:"CubemapFromEquirect",uniforms:ea($.uniforms),vertexShader:$.vertexShader,fragmentShader:$.fragmentShader,side:fe,blending:G$});a.uniforms.tEquirect.value=e;let s=new Y0(i,a),_=e.minFilter;return e.minFilter===ee&&(e.minFilter=LU),new ho(1,10,this).update(U,s),e.minFilter=_,s.geometry.dispose(),s.material.dispose(),this}clear(U,e,$,i){let a=U.getRenderTarget();for(let s=0;s<6;s++)U.setRenderTarget(this,s),U.clear(e,$,i);U.setRenderTarget(a)}},Hn=new u,$1=new u,i1=new z0,U$=class{constructor(U=new u(1,0,0),e=0){this.isPlane=!0,this.normal=U,this.constant=e}set(U,e){return this.normal.copy(U),this.constant=e,this}setComponents(U,e,$,i){return this.normal.set(U,e,$),this.constant=i,this}setFromNormalAndCoplanarPoint(U,e){return this.normal.copy(U),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(U,e,$){let i=Hn.subVectors($,e).cross($1.subVectors(U,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,U),this}copy(U){return this.normal.copy(U.normal),this.constant=U.constant,this}normalize(){let U=1/this.normal.length();return this.normal.multiplyScalar(U),this.constant*=U,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(U){return this.normal.dot(U)+this.constant}distanceToSphere(U){return this.distanceToPoint(U.center)-U.radius}projectPoint(U,e){return e.copy(U).addScaledVector(this.normal,-this.distanceToPoint(U))}intersectLine(U,e){let $=U.delta(Hn),i=this.normal.dot($);if(i===0)return this.distanceToPoint(U.start)===0?e.copy(U.start):null;let a=-(U.start.dot(this.normal)+this.constant)/i;return a<0||a>1?null:e.copy(U.start).addScaledVector($,a)}intersectsLine(U){let e=this.distanceToPoint(U.start),$=this.distanceToPoint(U.end);return e<0&&$>0||$<0&&e>0}intersectsBox(U){return U.intersectsPlane(this)}intersectsSphere(U){return U.intersectsPlane(this)}coplanarPoint(U){return U.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(U,e){let $=e||i1.getNormalMatrix(U),i=this.coplanarPoint(Hn).applyMatrix4(U),a=this.normal.applyMatrix3($).normalize();return this.constant=-i.dot(a),this}translate(U){return this.constant-=U.dot(this.normal),this}equals(U){return U.normal.equals(this.normal)&&U.constant===this.constant}clone(){return new this.constructor().copy(this)}},N$=new Me,i_=new u,ts=class{constructor(U=new U$,e=new U$,$=new U$,i=new U$,a=new U$,s=new U$){this.planes=[U,e,$,i,a,s]}set(U,e,$,i,a,s){let _=this.planes;return _[0].copy(U),_[1].copy(e),_[2].copy($),_[3].copy(i),_[4].copy(a),_[5].copy(s),this}copy(U){let e=this.planes;for(let $=0;$<6;$++)e[$].copy(U.planes[$]);return this}setFromProjectionMatrix(U,e=$$){let $=this.planes,i=U.elements,a=i[0],s=i[1],_=i[2],c=i[3],n=i[4],o=i[5],d=i[6],H=i[7],r=i[8],h=i[9],T=i[10],A=i[11],l=i[12],P=i[13],D=i[14],b=i[15];if($[0].setComponents(c-a,H-n,A-r,b-l).normalize(),$[1].setComponents(c+a,H+n,A+r,b+l).normalize(),$[2].setComponents(c+s,H+o,A+h,b+P).normalize(),$[3].setComponents(c-s,H-o,A-h,b-P).normalize(),$[4].setComponents(c-_,H-d,A-T,b-D).normalize(),e===$$)$[5].setComponents(c+_,H+d,A+T,b+D).normalize();else if(e===O_)$[5].setComponents(_,d,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(U){if(U.boundingSphere!==void 0)U.boundingSphere===null&&U.computeBoundingSphere(),N$.copy(U.boundingSphere).applyMatrix4(U.matrixWorld);else{let e=U.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),N$.copy(e.boundingSphere).applyMatrix4(U.matrixWorld)}return this.intersectsSphere(N$)}intersectsSprite(U){return N$.center.set(0,0,0),N$.radius=.7071067811865476,N$.applyMatrix4(U.matrixWorld),this.intersectsSphere(N$)}intersectsSphere(U){let e=this.planes,$=U.center,i=-U.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint($)<i)return!1;return!0}intersectsBox(U){let e=this.planes;for(let $=0;$<6;$++){let i=e[$];if(i_.x=i.normal.x>0?U.max.x:U.min.x,i_.y=i.normal.y>0?U.max.y:U.min.y,i_.z=i.normal.z>0?U.max.z:U.min.z,i.distanceToPoint(i_)<0)return!1}return!0}containsPoint(U){let e=this.planes;for(let $=0;$<6;$++)if(e[$].distanceToPoint(U)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ml(){let t=null,U=!1,e=null,$=null;function i(a,s){e(a,s),$=t.requestAnimationFrame(i)}return{start:function(){U!==!0&&e!==null&&($=t.requestAnimationFrame(i),U=!0)},stop:function(){t.cancelAnimationFrame($),U=!1},setAnimationLoop:function(a){e=a},setContext:function(a){t=a}}}function a1(t){let U=new WeakMap;function e(_,c){let n=_.array,o=_.usage,d=n.byteLength,H=t.createBuffer();t.bindBuffer(c,H),t.bufferData(c,n,o),_.onUploadCallback();let r;if(n instanceof Float32Array)r=t.FLOAT;else if(n instanceof Uint16Array)_.isFloat16BufferAttribute?r=t.HALF_FLOAT:r=t.UNSIGNED_SHORT;else if(n instanceof Int16Array)r=t.SHORT;else if(n instanceof Uint32Array)r=t.UNSIGNED_INT;else if(n instanceof Int32Array)r=t.INT;else if(n instanceof Int8Array)r=t.BYTE;else if(n instanceof Uint8Array)r=t.UNSIGNED_BYTE;else if(n instanceof Uint8ClampedArray)r=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+n);return{buffer:H,type:r,bytesPerElement:n.BYTES_PER_ELEMENT,version:_.version,size:d}}function $(_,c,n){let o=c.array,d=c.updateRanges;if(t.bindBuffer(n,_),d.length===0)t.bufferSubData(n,0,o);else{d.sort((r,h)=>r.start-h.start);let H=0;for(let r=1;r<d.length;r++){let h=d[H],T=d[r];T.start<=h.start+h.count+1?h.count=Math.max(h.count,T.start+T.count-h.start):(++H,d[H]=T)}d.length=H+1;for(let r=0,h=d.length;r<h;r++){let T=d[r];t.bufferSubData(n,T.start*o.BYTES_PER_ELEMENT,o,T.start,T.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(_){return _.isInterleavedBufferAttribute&&(_=_.data),U.get(_)}function a(_){_.isInterleavedBufferAttribute&&(_=_.data);let c=U.get(_);c&&(t.deleteBuffer(c.buffer),U.delete(_))}function s(_,c){if(_.isInterleavedBufferAttribute&&(_=_.data),_.isGLBufferAttribute){let o=U.get(_);(!o||o.version<_.version)&&U.set(_,{buffer:_.buffer,type:_.type,bytesPerElement:_.elementSize,version:_.version});return}let n=U.get(_);if(n===void 0)U.set(_,e(_,c));else if(n.version<_.version){if(n.size!==_.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");$(n.buffer,_,c),n.version=_.version}}return{get:i,remove:a,update:s}}var Le=class t extends iU{constructor(U=1,e=1,$=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:U,height:e,widthSegments:$,heightSegments:i};let a=U/2,s=e/2,_=Math.floor($),c=Math.floor(i),n=_+1,o=c+1,d=U/_,H=e/c,r=[],h=[],T=[],A=[];for(let l=0;l<o;l++){let P=l*H-s;for(let D=0;D<n;D++){let b=D*d-a;h.push(b,-P,0),T.push(0,0,1),A.push(D/_),A.push(1-l/c)}}for(let l=0;l<c;l++)for(let P=0;P<_;P++){let D=P+n*l,b=P+n*(l+1),m=P+1+n*(l+1),O=P+1+n*l;r.push(D,b,O),r.push(b,m,O)}this.setIndex(r),this.setAttribute("position",new F0(h,3)),this.setAttribute("normal",new F0(T,3)),this.setAttribute("uv",new F0(A,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.width,U.height,U.widthSegments,U.heightSegments)}},s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_1=`#ifdef USE_ALPHAHASH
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
#endif`,c1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d1=`#ifdef USE_AOMAP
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
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l1=`#ifdef USE_BATCHING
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
#endif`,h1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I1=`#ifdef USE_IRIDESCENCE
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
#endif`,P1=`#ifdef USE_BUMPMAP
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
#endif`,D1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,p1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,G1=`#define PI 3.141592653589793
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
} // validated`,X1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x1=`vec3 transformedNormal = objectNormal;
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
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,u1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k1="gl_FragColor = linearToOutputTexel( gl_FragColor );",C1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J1=`#ifdef USE_ENVMAP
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
#endif`,g1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q1=`#ifdef USE_ENVMAP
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
#endif`,M1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,V1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y1=`uniform bool receiveShadow;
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
#endif`,v1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$b=`PhysicalMaterial material;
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
#endif`,ib=`struct PhysicalMaterial {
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
}`,ab=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,_b=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,db=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ib=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Db=`#ifdef USE_MORPHTARGETS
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
#endif`,Bb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rb=`#ifdef USE_NORMALMAP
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
#endif`,Gb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vb=`float getShadowMask() {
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
}`,qb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zb=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zb=`#ifdef USE_TRANSMISSION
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
#endif`,UI=`#ifdef USE_TRANSMISSION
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
#endif`,eI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tI=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$I=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iI=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,aI=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sI=`uniform sampler2D t2D;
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
}`,_I=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cI=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oI=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rI=`#include <common>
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
}`,dI=`#if DEPTH_PACKING == 3200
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
}`,HI=`#define DISTANCE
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
}`,lI=`#define DISTANCE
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
}`,hI=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AI=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TI=`uniform float scale;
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
}`,bI=`uniform vec3 diffuse;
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
}`,II=`#include <common>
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
}`,PI=`uniform vec3 diffuse;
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
}`,DI=`#define LAMBERT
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
}`,BI=`#define LAMBERT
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
}`,pI=`#define MATCAP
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
}`,OI=`#define MATCAP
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
}`,KI=`#define NORMAL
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
}`,mI=`#define NORMAL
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
}`,SI=`#define PHONG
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
}`,RI=`#define PHONG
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
}`,GI=`#define STANDARD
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
}`,XI=`#define STANDARD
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
}`,xI=`#define TOON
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
}`,fI=`#define TOON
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
}`,LI=`uniform float size;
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
}`,FI=`uniform vec3 diffuse;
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
}`,uI=`#include <common>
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
}`,kI=`uniform vec3 color;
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
}`,CI=`uniform float rotation;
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
}`,JI=`uniform vec3 diffuse;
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
}`,tU={alphahash_fragment:s1,alphahash_pars_fragment:_1,alphamap_fragment:c1,alphamap_pars_fragment:n1,alphatest_fragment:o1,alphatest_pars_fragment:r1,aomap_fragment:d1,aomap_pars_fragment:H1,batching_pars_vertex:l1,batching_vertex:h1,begin_vertex:A1,beginnormal_vertex:T1,bsdfs:b1,iridescence_fragment:I1,bumpmap_pars_fragment:P1,clipping_planes_fragment:D1,clipping_planes_pars_fragment:B1,clipping_planes_pars_vertex:p1,clipping_planes_vertex:O1,color_fragment:K1,color_pars_fragment:m1,color_pars_vertex:S1,color_vertex:R1,common:G1,cube_uv_reflection_fragment:X1,defaultnormal_vertex:x1,displacementmap_pars_vertex:f1,displacementmap_vertex:L1,emissivemap_fragment:F1,emissivemap_pars_fragment:u1,colorspace_fragment:k1,colorspace_pars_fragment:C1,envmap_fragment:J1,envmap_common_pars_fragment:g1,envmap_pars_fragment:Q1,envmap_pars_vertex:M1,envmap_physical_pars_fragment:v1,envmap_vertex:E1,fog_vertex:W1,fog_pars_vertex:V1,fog_fragment:q1,fog_pars_fragment:j1,gradientmap_pars_fragment:w1,lightmap_pars_fragment:Z1,lights_lambert_fragment:Y1,lights_lambert_pars_fragment:N1,lights_pars_begin:y1,lights_toon_fragment:z1,lights_toon_pars_fragment:Ub,lights_phong_fragment:eb,lights_phong_pars_fragment:tb,lights_physical_fragment:$b,lights_physical_pars_fragment:ib,lights_fragment_begin:ab,lights_fragment_maps:sb,lights_fragment_end:_b,logdepthbuf_fragment:cb,logdepthbuf_pars_fragment:nb,logdepthbuf_pars_vertex:ob,logdepthbuf_vertex:rb,map_fragment:db,map_pars_fragment:Hb,map_particle_fragment:lb,map_particle_pars_fragment:hb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Tb,morphinstance_vertex:bb,morphcolor_vertex:Ib,morphnormal_vertex:Pb,morphtarget_pars_vertex:Db,morphtarget_vertex:Bb,normal_fragment_begin:pb,normal_fragment_maps:Ob,normal_pars_fragment:Kb,normal_pars_vertex:mb,normal_vertex:Sb,normalmap_pars_fragment:Rb,clearcoat_normal_fragment_begin:Gb,clearcoat_normal_fragment_maps:Xb,clearcoat_pars_fragment:xb,iridescence_pars_fragment:fb,opaque_fragment:Lb,packing:Fb,premultiplied_alpha_fragment:ub,project_vertex:kb,dithering_fragment:Cb,dithering_pars_fragment:Jb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:Qb,shadowmap_pars_fragment:Mb,shadowmap_pars_vertex:Eb,shadowmap_vertex:Wb,shadowmask_pars_fragment:Vb,skinbase_vertex:qb,skinning_pars_vertex:jb,skinning_vertex:wb,skinnormal_vertex:Zb,specularmap_fragment:Yb,specularmap_pars_fragment:Nb,tonemapping_fragment:yb,tonemapping_pars_fragment:vb,transmission_fragment:zb,transmission_pars_fragment:UI,uv_pars_fragment:eI,uv_pars_vertex:tI,uv_vertex:$I,worldpos_vertex:iI,background_vert:aI,background_frag:sI,backgroundCube_vert:_I,backgroundCube_frag:cI,cube_vert:nI,cube_frag:oI,depth_vert:rI,depth_frag:dI,distanceRGBA_vert:HI,distanceRGBA_frag:lI,equirect_vert:hI,equirect_frag:AI,linedashed_vert:TI,linedashed_frag:bI,meshbasic_vert:II,meshbasic_frag:PI,meshlambert_vert:DI,meshlambert_frag:BI,meshmatcap_vert:pI,meshmatcap_frag:OI,meshnormal_vert:KI,meshnormal_frag:mI,meshphong_vert:SI,meshphong_frag:RI,meshphysical_vert:GI,meshphysical_frag:XI,meshtoon_vert:xI,meshtoon_frag:fI,points_vert:LI,points_frag:FI,shadow_vert:uI,shadow_frag:kI,sprite_vert:CI,sprite_frag:JI},O0={common:{diffuse:{value:new f0(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new z0},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new z0}},envmap:{envMap:{value:null},envMapRotation:{value:new z0},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new z0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new z0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new z0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new z0},normalScale:{value:new K0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new z0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new z0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new z0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new z0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new f0(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new f0(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0},uvTransform:{value:new z0}},sprite:{diffuse:{value:new f0(16777215)},opacity:{value:1},center:{value:new K0(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new z0},alphaMap:{value:null},alphaMapTransform:{value:new z0},alphaTest:{value:0}}},Xt={basic:{uniforms:Pe([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.fog]),vertexShader:tU.meshbasic_vert,fragmentShader:tU.meshbasic_frag},lambert:{uniforms:Pe([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new f0(0)}}]),vertexShader:tU.meshlambert_vert,fragmentShader:tU.meshlambert_frag},phong:{uniforms:Pe([O0.common,O0.specularmap,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,O0.lights,{emissive:{value:new f0(0)},specular:{value:new f0(1118481)},shininess:{value:30}}]),vertexShader:tU.meshphong_vert,fragmentShader:tU.meshphong_frag},standard:{uniforms:Pe([O0.common,O0.envmap,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.roughnessmap,O0.metalnessmap,O0.fog,O0.lights,{emissive:{value:new f0(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tU.meshphysical_vert,fragmentShader:tU.meshphysical_frag},toon:{uniforms:Pe([O0.common,O0.aomap,O0.lightmap,O0.emissivemap,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.gradientmap,O0.fog,O0.lights,{emissive:{value:new f0(0)}}]),vertexShader:tU.meshtoon_vert,fragmentShader:tU.meshtoon_frag},matcap:{uniforms:Pe([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,O0.fog,{matcap:{value:null}}]),vertexShader:tU.meshmatcap_vert,fragmentShader:tU.meshmatcap_frag},points:{uniforms:Pe([O0.points,O0.fog]),vertexShader:tU.points_vert,fragmentShader:tU.points_frag},dashed:{uniforms:Pe([O0.common,O0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tU.linedashed_vert,fragmentShader:tU.linedashed_frag},depth:{uniforms:Pe([O0.common,O0.displacementmap]),vertexShader:tU.depth_vert,fragmentShader:tU.depth_frag},normal:{uniforms:Pe([O0.common,O0.bumpmap,O0.normalmap,O0.displacementmap,{opacity:{value:1}}]),vertexShader:tU.meshnormal_vert,fragmentShader:tU.meshnormal_frag},sprite:{uniforms:Pe([O0.sprite,O0.fog]),vertexShader:tU.sprite_vert,fragmentShader:tU.sprite_frag},background:{uniforms:{uvTransform:{value:new z0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tU.background_vert,fragmentShader:tU.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new z0}},vertexShader:tU.backgroundCube_vert,fragmentShader:tU.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tU.cube_vert,fragmentShader:tU.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tU.equirect_vert,fragmentShader:tU.equirect_frag},distanceRGBA:{uniforms:Pe([O0.common,O0.displacementmap,{referencePosition:{value:new u},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tU.distanceRGBA_vert,fragmentShader:tU.distanceRGBA_frag},shadow:{uniforms:Pe([O0.lights,O0.fog,{color:{value:new f0(0)},opacity:{value:1}}]),vertexShader:tU.shadow_vert,fragmentShader:tU.shadow_frag}};Xt.physical={uniforms:Pe([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new z0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new z0},clearcoatNormalScale:{value:new K0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new z0},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new z0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new z0},sheen:{value:0},sheenColor:{value:new f0(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new z0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new z0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new z0},transmissionSamplerSize:{value:new K0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new z0},attenuationDistance:{value:0},attenuationColor:{value:new f0(0)},specularColor:{value:new f0(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new z0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new z0},anisotropyVector:{value:new K0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new z0}}]),vertexShader:tU.meshphysical_vert,fragmentShader:tU.meshphysical_frag};var a_={r:0,b:0,g:0},y$=new ve,gI=new N0;function QI(t,U,e,$,i,a,s){let _=new f0(0),c=a===!0?0:1,n,o,d=null,H=0,r=null;function h(P){let D=P.isScene===!0?P.background:null;return D&&D.isTexture&&(D=(P.backgroundBlurriness>0?e:U).get(D)),D}function T(P){let D=!1,b=h(P);b===null?l(_,c):b&&b.isColor&&(l(b,1),D=!0);let m=t.xr.getEnvironmentBlendMode();m==="additive"?$.buffers.color.setClear(0,0,0,1,s):m==="alpha-blend"&&$.buffers.color.setClear(0,0,0,0,s),(t.autoClear||D)&&($.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function A(P,D){let b=h(D);b&&(b.isCubeTexture||b.mapping===Uc)?(o===void 0&&(o=new Y0(new ht(1,1,1),new EU({name:"BackgroundCubeMaterial",uniforms:ea(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:fe,depthTest:!1,depthWrite:!1,fog:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(m,O,K){this.matrixWorld.copyPosition(K.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(o)),y$.copy(D.backgroundRotation),y$.x*=-1,y$.y*=-1,y$.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(y$.y*=-1,y$.z*=-1),o.material.uniforms.envMap.value=b,o.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,o.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(gI.makeRotationFromEuler(y$)),o.material.toneMapped=cU.getTransfer(b.colorSpace)!==BU,(d!==b||H!==b.version||r!==t.toneMapping)&&(o.material.needsUpdate=!0,d=b,H=b.version,r=t.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null)):b&&b.isTexture&&(n===void 0&&(n=new Y0(new Le(2,2),new EU({name:"BackgroundMaterial",uniforms:ea(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:xt,depthTest:!1,depthWrite:!1,fog:!1})),n.geometry.deleteAttribute("normal"),Object.defineProperty(n.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(n)),n.material.uniforms.t2D.value=b,n.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,n.material.toneMapped=cU.getTransfer(b.colorSpace)!==BU,b.matrixAutoUpdate===!0&&b.updateMatrix(),n.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||H!==b.version||r!==t.toneMapping)&&(n.material.needsUpdate=!0,d=b,H=b.version,r=t.toneMapping),n.layers.enableAll(),P.unshift(n,n.geometry,n.material,0,0,null))}function l(P,D){P.getRGB(a_,Kl(t)),$.buffers.color.setClear(a_.r,a_.g,a_.b,D,s)}return{getClearColor:function(){return _},setClearColor:function(P,D=1){_.set(P),c=D,l(_,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,l(_,c)},render:T,addToRenderList:A}}function MI(t,U){let e=t.getParameter(t.MAX_VERTEX_ATTRIBS),$={},i=H(null),a=i,s=!1;function _(B,S,G,X,f){let Q=!1,F=d(X,G,S);a!==F&&(a=F,n(a.object)),Q=r(B,X,G,f),Q&&h(B,X,G,f),f!==null&&U.update(f,t.ELEMENT_ARRAY_BUFFER),(Q||s)&&(s=!1,b(B,S,G,X),f!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,U.get(f).buffer))}function c(){return t.createVertexArray()}function n(B){return t.bindVertexArray(B)}function o(B){return t.deleteVertexArray(B)}function d(B,S,G){let X=G.wireframe===!0,f=$[B.id];f===void 0&&(f={},$[B.id]=f);let Q=f[S.id];Q===void 0&&(Q={},f[S.id]=Q);let F=Q[X];return F===void 0&&(F=H(c()),Q[X]=F),F}function H(B){let S=[],G=[],X=[];for(let f=0;f<e;f++)S[f]=0,G[f]=0,X[f]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:G,attributeDivisors:X,object:B,attributes:{},index:null}}function r(B,S,G,X){let f=a.attributes,Q=S.attributes,F=0,J=G.getAttributes();for(let k in J)if(J[k].location>=0){let j=f[k],$0=Q[k];if($0===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&($0=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&($0=B.instanceColor)),j===void 0||j.attribute!==$0||$0&&j.data!==$0.data)return!0;F++}return a.attributesNum!==F||a.index!==X}function h(B,S,G,X){let f={},Q=S.attributes,F=0,J=G.getAttributes();for(let k in J)if(J[k].location>=0){let j=Q[k];j===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(j=B.instanceColor));let $0={};$0.attribute=j,j&&j.data&&($0.data=j.data),f[k]=$0,F++}a.attributes=f,a.attributesNum=F,a.index=X}function T(){let B=a.newAttributes;for(let S=0,G=B.length;S<G;S++)B[S]=0}function A(B){l(B,0)}function l(B,S){let G=a.newAttributes,X=a.enabledAttributes,f=a.attributeDivisors;G[B]=1,X[B]===0&&(t.enableVertexAttribArray(B),X[B]=1),f[B]!==S&&(t.vertexAttribDivisor(B,S),f[B]=S)}function P(){let B=a.newAttributes,S=a.enabledAttributes;for(let G=0,X=S.length;G<X;G++)S[G]!==B[G]&&(t.disableVertexAttribArray(G),S[G]=0)}function D(B,S,G,X,f,Q,F){F===!0?t.vertexAttribIPointer(B,S,G,f,Q):t.vertexAttribPointer(B,S,G,X,f,Q)}function b(B,S,G,X){T();let f=X.attributes,Q=G.getAttributes(),F=S.defaultAttributeValues;for(let J in Q){let k=Q[J];if(k.location>=0){let Y=f[J];if(Y===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Y=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Y=B.instanceColor)),Y!==void 0){let j=Y.normalized,$0=Y.itemSize,I0=U.get(Y);if(I0===void 0)continue;let S0=I0.buffer,N=I0.type,e0=I0.bytesPerElement,U0=N===t.INT||N===t.UNSIGNED_INT||Y.gpuType===vo;if(Y.isInterleavedBufferAttribute){let g=Y.data,E=g.stride,w=Y.offset;if(g.isInstancedInterleavedBuffer){for(let c0=0;c0<k.locationSize;c0++)l(k.location+c0,g.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=g.meshPerAttribute*g.count)}else for(let c0=0;c0<k.locationSize;c0++)A(k.location+c0);t.bindBuffer(t.ARRAY_BUFFER,S0);for(let c0=0;c0<k.locationSize;c0++)D(k.location+c0,$0/k.locationSize,N,j,E*e0,(w+$0/k.locationSize*c0)*e0,U0)}else{if(Y.isInstancedBufferAttribute){for(let g=0;g<k.locationSize;g++)l(k.location+g,Y.meshPerAttribute);B.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let g=0;g<k.locationSize;g++)A(k.location+g);t.bindBuffer(t.ARRAY_BUFFER,S0);for(let g=0;g<k.locationSize;g++)D(k.location+g,$0/k.locationSize,N,j,$0*e0,$0/k.locationSize*g*e0,U0)}}else if(F!==void 0){let j=F[J];if(j!==void 0)switch(j.length){case 2:t.vertexAttrib2fv(k.location,j);break;case 3:t.vertexAttrib3fv(k.location,j);break;case 4:t.vertexAttrib4fv(k.location,j);break;default:t.vertexAttrib1fv(k.location,j)}}}}P()}function m(){I();for(let B in $){let S=$[B];for(let G in S){let X=S[G];for(let f in X)o(X[f].object),delete X[f];delete S[G]}delete $[B]}}function O(B){if($[B.id]===void 0)return;let S=$[B.id];for(let G in S){let X=S[G];for(let f in X)o(X[f].object),delete X[f];delete S[G]}delete $[B.id]}function K(B){for(let S in $){let G=$[S];if(G[B.id]===void 0)continue;let X=G[B.id];for(let f in X)o(X[f].object),delete X[f];delete G[B.id]}}function I(){p(),s=!0,a!==i&&(a=i,n(a.object))}function p(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:_,reset:I,resetDefaultState:p,dispose:m,releaseStatesOfGeometry:O,releaseStatesOfProgram:K,initAttributes:T,enableAttribute:A,disableUnusedAttributes:P}}function EI(t,U,e){let $;function i(n){$=n}function a(n,o){t.drawArrays($,n,o),e.update(o,$,1)}function s(n,o,d){d!==0&&(t.drawArraysInstanced($,n,o,d),e.update(o,$,d))}function _(n,o,d){if(d===0)return;U.get("WEBGL_multi_draw").multiDrawArraysWEBGL($,n,0,o,0,d);let r=0;for(let h=0;h<d;h++)r+=o[h];e.update(r,$,1)}function c(n,o,d,H){if(d===0)return;let r=U.get("WEBGL_multi_draw");if(r===null)for(let h=0;h<n.length;h++)s(n[h],o[h],H[h]);else{r.multiDrawArraysInstancedWEBGL($,n,0,o,0,H,0,d);let h=0;for(let T=0;T<d;T++)h+=o[T]*H[T];e.update(h,$,1)}}this.setMode=i,this.render=a,this.renderInstances=s,this.renderMultiDraw=_,this.renderMultiDrawInstances=c}function WI(t,U,e,$){let i;function a(){if(i!==void 0)return i;if(U.has("EXT_texture_filter_anisotropic")===!0){let K=U.get("EXT_texture_filter_anisotropic");i=t.getParameter(K.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(K){return!(K!==xe&&$.convert(K)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function _(K){let I=K===oi&&(U.has("EXT_color_buffer_half_float")||U.has("EXT_color_buffer_float"));return!(K!==Ne&&$.convert(K)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&K!==dt&&!I)}function c(K){if(K==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";K="mediump"}return K==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let n=e.precision!==void 0?e.precision:"highp",o=c(n);o!==n&&(console.warn("THREE.WebGLRenderer:",n,"not supported, using",o,"instead."),n=o);let d=e.logarithmicDepthBuffer===!0,H=e.reverseDepthBuffer===!0&&U.has("EXT_clip_control"),r=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=t.getParameter(t.MAX_TEXTURE_SIZE),A=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),l=t.getParameter(t.MAX_VERTEX_ATTRIBS),P=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),D=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),m=h>0,O=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:_,precision:n,logarithmicDepthBuffer:d,reverseDepthBuffer:H,maxTextures:r,maxVertexTextures:h,maxTextureSize:T,maxCubemapSize:A,maxAttributes:l,maxVertexUniforms:P,maxVaryings:D,maxFragmentUniforms:b,vertexTextures:m,maxSamples:O}}function VI(t){let U=this,e=null,$=0,i=!1,a=!1,s=new U$,_=new z0,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,H){let r=d.length!==0||H||$!==0||i;return i=H,$=d.length,r},this.beginShadows=function(){a=!0,o(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,H){e=o(d,H,0)},this.setState=function(d,H,r){let h=d.clippingPlanes,T=d.clipIntersection,A=d.clipShadows,l=t.get(d);if(!i||h===null||h.length===0||a&&!A)a?o(null):n();else{let P=a?0:$,D=P*4,b=l.clippingState||null;c.value=b,b=o(h,H,D,r);for(let m=0;m!==D;++m)b[m]=e[m];l.clippingState=b,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function n(){c.value!==e&&(c.value=e,c.needsUpdate=$>0),U.numPlanes=$,U.numIntersection=0}function o(d,H,r,h){let T=d!==null?d.length:0,A=null;if(T!==0){if(A=c.value,h!==!0||A===null){let l=r+T*4,P=H.matrixWorldInverse;_.getNormalMatrix(P),(A===null||A.length<l)&&(A=new Float32Array(l));for(let D=0,b=r;D!==T;++D,b+=4)s.copy(d[D]).applyMatrix4(P,_),s.normal.toArray(A,b),A[b+3]=s.constant}c.value=A,c.needsUpdate=!0}return U.numPlanes=T,U.numIntersection=0,A}}function qI(t){let U=new WeakMap;function e(s,_){return _===Cn?s.mapping=Zi:_===Jn&&(s.mapping=Yi),s}function $(s){if(s&&s.isTexture){let _=s.mapping;if(_===Cn||_===Jn)if(U.has(s)){let c=U.get(s).texture;return e(c,s.mapping)}else{let c=s.image;if(c&&c.height>0){let n=new Ao(c.height);return n.fromEquirectangularTexture(t,s),U.set(s,n),s.addEventListener("dispose",i),e(n.texture,s.mapping)}else return null}}return s}function i(s){let _=s.target;_.removeEventListener("dispose",i);let c=U.get(_);c!==void 0&&(U.delete(_),c.dispose())}function a(){U=new WeakMap}return{get:$,dispose:a}}var f$=class extends X_{constructor(U=-1,e=1,$=1,i=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=U,this.right=e,this.top=$,this.bottom=i,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(U,e){return super.copy(U,e),this.left=U.left,this.right=U.right,this.top=U.top,this.bottom=U.bottom,this.near=U.near,this.far=U.far,this.zoom=U.zoom,this.view=U.view===null?null:Object.assign({},U.view),this}setViewOffset(U,e,$,i,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=U,this.view.fullHeight=e,this.view.offsetX=$,this.view.offsetY=i,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let U=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),$=(this.right+this.left)/2,i=(this.top+this.bottom)/2,a=$-U,s=$+U,_=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let n=(this.right-this.left)/this.view.fullWidth/this.zoom,o=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=n*this.view.offsetX,s=a+n*this.view.width,_-=o*this.view.offsetY,c=_-o*this.view.height}this.projectionMatrix.makeOrthographic(a,s,_,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(U){let e=super.toJSON(U);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mi=4,hH=[.125,.215,.35,.446,.526,.582],ei=20,ln=new f$,AH=new f0,hn=null,An=0,Tn=0,bn=!1,z$=(1+Math.sqrt(5))/2,Ji=1/z$,TH=[new u(-z$,Ji,0),new u(z$,Ji,0),new u(-Ji,0,z$),new u(Ji,0,z$),new u(0,z$,-Ji),new u(0,z$,Ji),new u(-1,1,-1),new u(1,1,-1),new u(-1,1,1),new u(1,1,1)],f_=class{constructor(U){this._renderer=U,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(U,e=0,$=.1,i=100){hn=this._renderer.getRenderTarget(),An=this._renderer.getActiveCubeFace(),Tn=this._renderer.getActiveMipmapLevel(),bn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(U,$,i,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(U,e=null){return this._fromTexture(U,e)}fromCubemap(U,e=null){return this._fromTexture(U,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=PH(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=IH(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(U){this._lodMax=Math.floor(Math.log2(U)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let U=0;U<this._lodPlanes.length;U++)this._lodPlanes[U].dispose()}_cleanup(U){this._renderer.setRenderTarget(hn,An,Tn),this._renderer.xr.enabled=bn,U.scissorTest=!1,s_(U,0,0,U.width,U.height)}_fromTexture(U,e){U.mapping===Zi||U.mapping===Yi?this._setSize(U.image.length===0?16:U.image[0].width||U.image[0].image.width):this._setSize(U.image.width/4),hn=this._renderer.getRenderTarget(),An=this._renderer.getActiveCubeFace(),Tn=this._renderer.getActiveMipmapLevel(),bn=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let $=e||this._allocateTargets();return this._textureToCubeUV(U,$),this._applyPMREM($),this._cleanup($),$}_allocateTargets(){let U=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,$={magFilter:LU,minFilter:LU,generateMipmaps:!1,type:oi,format:xe,colorSpace:oe,depthBuffer:!1},i=bH(U,e,$);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==U||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bH(U,e,$);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jI(a)),this._blurMaterial=wI(a,U,e)}return i}_compileMaterial(U){let e=new Y0(this._lodPlanes[0],U);this._renderer.compile(e,ln)}_sceneToCubeUV(U,e,$,i){let _=new YU(90,1,e,$),c=[1,-1,1,1,1,1],n=[1,1,1,-1,-1,-1],o=this._renderer,d=o.autoClear,H=o.toneMapping;o.getClearColor(AH),o.toneMapping=X$,o.autoClear=!1;let r=new ft({name:"PMREM.Background",side:fe,depthWrite:!1,depthTest:!1}),h=new Y0(new ht,r),T=!1,A=U.background;A?A.isColor&&(r.color.copy(A),U.background=null,T=!0):(r.color.copy(AH),T=!0);for(let l=0;l<6;l++){let P=l%3;P===0?(_.up.set(0,c[l],0),_.lookAt(n[l],0,0)):P===1?(_.up.set(0,0,c[l]),_.lookAt(0,n[l],0)):(_.up.set(0,c[l],0),_.lookAt(0,0,n[l]));let D=this._cubeSize;s_(i,P*D,l>2?D:0,D,D),o.setRenderTarget(i),T&&o.render(h,_),o.render(U,_)}h.geometry.dispose(),h.material.dispose(),o.toneMapping=H,o.autoClear=d,U.background=A}_textureToCubeUV(U,e){let $=this._renderer,i=U.mapping===Zi||U.mapping===Yi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=PH()),this._cubemapMaterial.uniforms.flipEnvMap.value=U.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=IH());let a=i?this._cubemapMaterial:this._equirectMaterial,s=new Y0(this._lodPlanes[0],a),_=a.uniforms;_.envMap.value=U;let c=this._cubeSize;s_(e,0,0,3*c,2*c),$.setRenderTarget(e),$.render(s,ln)}_applyPMREM(U){let e=this._renderer,$=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let a=1;a<i;a++){let s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),_=TH[(i-a-1)%TH.length];this._blur(U,a-1,a,s,_)}e.autoClear=$}_blur(U,e,$,i,a){let s=this._pingPongRenderTarget;this._halfBlur(U,s,e,$,i,"latitudinal",a),this._halfBlur(s,U,$,$,i,"longitudinal",a)}_halfBlur(U,e,$,i,a,s,_){let c=this._renderer,n=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let o=3,d=new Y0(this._lodPlanes[i],n),H=n.uniforms,r=this._sizeLods[$]-1,h=isFinite(a)?Math.PI/(2*r):2*Math.PI/(2*ei-1),T=a/h,A=isFinite(a)?1+Math.floor(o*T):ei;A>ei&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${A} samples when the maximum is set to ${ei}`);let l=[],P=0;for(let K=0;K<ei;++K){let I=K/T,p=Math.exp(-I*I/2);l.push(p),K===0?P+=p:K<A&&(P+=2*p)}for(let K=0;K<l.length;K++)l[K]=l[K]/P;H.envMap.value=U.texture,H.samples.value=A,H.weights.value=l,H.latitudinal.value=s==="latitudinal",_&&(H.poleAxis.value=_);let{_lodMax:D}=this;H.dTheta.value=h,H.mipInt.value=D-$;let b=this._sizeLods[i],m=3*b*(i>D-Mi?i-D+Mi:0),O=4*(this._cubeSize-b);s_(e,m,O,3*b,2*b),c.setRenderTarget(e),c.render(d,ln)}};function jI(t){let U=[],e=[],$=[],i=t,a=t-Mi+1+hH.length;for(let s=0;s<a;s++){let _=Math.pow(2,i);e.push(_);let c=1/_;s>t-Mi?c=hH[s-t+Mi-1]:s===0&&(c=0),$.push(c);let n=1/(_-2),o=-n,d=1+n,H=[o,o,d,o,d,d,o,o,d,d,o,d],r=6,h=6,T=3,A=2,l=1,P=new Float32Array(T*h*r),D=new Float32Array(A*h*r),b=new Float32Array(l*h*r);for(let O=0;O<r;O++){let K=O%3*2/3-1,I=O>2?0:-1,p=[K,I,0,K+2/3,I,0,K+2/3,I+1,0,K,I,0,K+2/3,I+1,0,K,I+1,0];P.set(p,T*h*O),D.set(H,A*h*O);let B=[O,O,O,O,O,O];b.set(B,l*h*O)}let m=new iU;m.setAttribute("position",new uU(P,T)),m.setAttribute("uv",new uU(D,A)),m.setAttribute("faceIndex",new uU(b,l)),U.push(m),i>Mi&&i--}return{lodPlanes:U,sizeLods:e,sigmas:$}}function bH(t,U,e){let $=new lt(t,U,e);return $.texture.mapping=Uc,$.texture.name="PMREM.cubeUv",$.scissorTest=!0,$}function s_(t,U,e,$,i){t.viewport.set(U,e,$,i),t.scissor.set(U,e,$,i)}function wI(t,U,e){let $=new Float32Array(ei),i=new u(0,1,0);return new EU({name:"SphericalGaussianBlur",defines:{n:ei,CUBEUV_TEXEL_WIDTH:1/U,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:$},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:sr(),fragmentShader:`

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
		`,blending:G$,depthTest:!1,depthWrite:!1})}function IH(){return new EU({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sr(),fragmentShader:`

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
		`,blending:G$,depthTest:!1,depthWrite:!1})}function PH(){return new EU({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:G$,depthTest:!1,depthWrite:!1})}function sr(){return`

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
	`}function ZI(t){let U=new WeakMap,e=null;function $(_){if(_&&_.isTexture){let c=_.mapping,n=c===Cn||c===Jn,o=c===Zi||c===Yi;if(n||o){let d=U.get(_),H=d!==void 0?d.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==H)return e===null&&(e=new f_(t)),d=n?e.fromEquirectangular(_,d):e.fromCubemap(_,d),d.texture.pmremVersion=_.pmremVersion,U.set(_,d),d.texture;if(d!==void 0)return d.texture;{let r=_.image;return n&&r&&r.height>0||o&&r&&i(r)?(e===null&&(e=new f_(t)),d=n?e.fromEquirectangular(_):e.fromCubemap(_),d.texture.pmremVersion=_.pmremVersion,U.set(_,d),_.addEventListener("dispose",a),d.texture):null}}}return _}function i(_){let c=0,n=6;for(let o=0;o<n;o++)_[o]!==void 0&&c++;return c===n}function a(_){let c=_.target;c.removeEventListener("dispose",a);let n=U.get(c);n!==void 0&&(U.delete(c),n.dispose())}function s(){U=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:$,dispose:s}}function YI(t){let U={};function e($){if(U[$]!==void 0)return U[$];let i;switch($){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension($)}return U[$]=i,i}return{has:function($){return e($)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function($){let i=e($);return i===null&&Wa("THREE.WebGLRenderer: "+$+" extension not supported."),i}}}function NI(t,U,e,$){let i={},a=new WeakMap;function s(d){let H=d.target;H.index!==null&&U.remove(H.index);for(let h in H.attributes)U.remove(H.attributes[h]);for(let h in H.morphAttributes){let T=H.morphAttributes[h];for(let A=0,l=T.length;A<l;A++)U.remove(T[A])}H.removeEventListener("dispose",s),delete i[H.id];let r=a.get(H);r&&(U.remove(r),a.delete(H)),$.releaseStatesOfGeometry(H),H.isInstancedBufferGeometry===!0&&delete H._maxInstanceCount,e.memory.geometries--}function _(d,H){return i[H.id]===!0||(H.addEventListener("dispose",s),i[H.id]=!0,e.memory.geometries++),H}function c(d){let H=d.attributes;for(let h in H)U.update(H[h],t.ARRAY_BUFFER);let r=d.morphAttributes;for(let h in r){let T=r[h];for(let A=0,l=T.length;A<l;A++)U.update(T[A],t.ARRAY_BUFFER)}}function n(d){let H=[],r=d.index,h=d.attributes.position,T=0;if(r!==null){let P=r.array;T=r.version;for(let D=0,b=P.length;D<b;D+=3){let m=P[D+0],O=P[D+1],K=P[D+2];H.push(m,O,O,K,K,m)}}else if(h!==void 0){let P=h.array;T=h.version;for(let D=0,b=P.length/3-1;D<b;D+=3){let m=D+0,O=D+1,K=D+2;H.push(m,O,O,K,K,m)}}else return;let A=new(pl(H)?G_:R_)(H,1);A.version=T;let l=a.get(d);l&&U.remove(l),a.set(d,A)}function o(d){let H=a.get(d);if(H){let r=d.index;r!==null&&H.version<r.version&&n(d)}else n(d);return a.get(d)}return{get:_,update:c,getWireframeAttribute:o}}function yI(t,U,e){let $;function i(H){$=H}let a,s;function _(H){a=H.type,s=H.bytesPerElement}function c(H,r){t.drawElements($,r,a,H*s),e.update(r,$,1)}function n(H,r,h){h!==0&&(t.drawElementsInstanced($,r,a,H*s,h),e.update(r,$,h))}function o(H,r,h){if(h===0)return;U.get("WEBGL_multi_draw").multiDrawElementsWEBGL($,r,0,a,H,0,h);let A=0;for(let l=0;l<h;l++)A+=r[l];e.update(A,$,1)}function d(H,r,h,T){if(h===0)return;let A=U.get("WEBGL_multi_draw");if(A===null)for(let l=0;l<H.length;l++)n(H[l]/s,r[l],T[l]);else{A.multiDrawElementsInstancedWEBGL($,r,0,a,H,0,T,0,h);let l=0;for(let P=0;P<h;P++)l+=r[P]*T[P];e.update(l,$,1)}}this.setMode=i,this.setIndex=_,this.render=c,this.renderInstances=n,this.renderMultiDraw=o,this.renderMultiDrawInstances=d}function vI(t){let U={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function $(a,s,_){switch(e.calls++,s){case t.TRIANGLES:e.triangles+=_*(a/3);break;case t.LINES:e.lines+=_*(a/2);break;case t.LINE_STRIP:e.lines+=_*(a-1);break;case t.LINE_LOOP:e.lines+=_*a;break;case t.POINTS:e.points+=_*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:U,render:e,programs:null,autoReset:!0,reset:i,update:$}}function zI(t,U,e){let $=new WeakMap,i=new sU;function a(s,_,c){let n=s.morphTargetInfluences,o=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,d=o!==void 0?o.length:0,H=$.get(_);if(H===void 0||H.count!==d){let p=function(){K.dispose(),$.delete(_),_.removeEventListener("dispose",p)};H!==void 0&&H.texture.dispose();let r=_.morphAttributes.position!==void 0,h=_.morphAttributes.normal!==void 0,T=_.morphAttributes.color!==void 0,A=_.morphAttributes.position||[],l=_.morphAttributes.normal||[],P=_.morphAttributes.color||[],D=0;r===!0&&(D=1),h===!0&&(D=2),T===!0&&(D=3);let b=_.attributes.position.count*D,m=1;b>U.maxTextureSize&&(m=Math.ceil(b/U.maxTextureSize),b=U.maxTextureSize);let O=new Float32Array(b*m*4*d),K=new m_(O,b,m,d);K.type=dt,K.needsUpdate=!0;let I=D*4;for(let B=0;B<d;B++){let S=A[B],G=l[B],X=P[B],f=b*m*4*B;for(let Q=0;Q<S.count;Q++){let F=Q*I;r===!0&&(i.fromBufferAttribute(S,Q),O[f+F+0]=i.x,O[f+F+1]=i.y,O[f+F+2]=i.z,O[f+F+3]=0),h===!0&&(i.fromBufferAttribute(G,Q),O[f+F+4]=i.x,O[f+F+5]=i.y,O[f+F+6]=i.z,O[f+F+7]=0),T===!0&&(i.fromBufferAttribute(X,Q),O[f+F+8]=i.x,O[f+F+9]=i.y,O[f+F+10]=i.z,O[f+F+11]=X.itemSize===4?i.w:1)}}H={count:d,texture:K,size:new K0(b,m)},$.set(_,H),_.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",s.morphTexture,e);else{let r=0;for(let T=0;T<n.length;T++)r+=n[T];let h=_.morphTargetsRelative?1:1-r;c.getUniforms().setValue(t,"morphTargetBaseInfluence",h),c.getUniforms().setValue(t,"morphTargetInfluences",n)}c.getUniforms().setValue(t,"morphTargetsTexture",H.texture,e),c.getUniforms().setValue(t,"morphTargetsTextureSize",H.size)}return{update:a}}function UP(t,U,e,$){let i=new WeakMap;function a(c){let n=$.render.frame,o=c.geometry,d=U.get(c,o);if(i.get(d)!==n&&(U.update(d),i.set(d,n)),c.isInstancedMesh&&(c.hasEventListener("dispose",_)===!1&&c.addEventListener("dispose",_),i.get(c)!==n&&(e.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,t.ARRAY_BUFFER),i.set(c,n))),c.isSkinnedMesh){let H=c.skeleton;i.get(H)!==n&&(H.update(),i.set(H,n))}return d}function s(){i=new WeakMap}function _(c){let n=c.target;n.removeEventListener("dispose",_),e.remove(n.instanceMatrix),n.instanceColor!==null&&e.remove(n.instanceColor)}return{update:a,dispose:s}}var ta=class extends te{constructor(U,e,$,i,a,s,_,c,n,o=Vi){if(o!==Vi&&o!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");$===void 0&&o===Vi&&($=ti),$===void 0&&o===yi&&($=Ni),super(null,i,a,s,_,c,o,$,n),this.isDepthTexture=!0,this.image={width:U,height:e},this.magFilter=_!==void 0?_:ne,this.minFilter=c!==void 0?c:ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(U){return super.copy(U),this.compareFunction=U.compareFunction,this}toJSON(U){let e=super.toJSON(U);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sl=new te,DH=new ta(1,1),Rl=new m_,Gl=new Us,Xl=new x_,BH=[],pH=[],OH=new Float32Array(16),KH=new Float32Array(9),mH=new Float32Array(4);function ra(t,U,e){let $=t[0];if($<=0||$>0)return t;let i=U*e,a=BH[i];if(a===void 0&&(a=new Float32Array(i),BH[i]=a),U!==0){$.toArray(a,0);for(let s=1,_=0;s!==U;++s)_+=e,t[s].toArray(a,_)}return a}function NU(t,U){if(t.length!==U.length)return!1;for(let e=0,$=t.length;e<$;e++)if(t[e]!==U[e])return!1;return!0}function yU(t,U){for(let e=0,$=U.length;e<$;e++)t[e]=U[e]}function ic(t,U){let e=pH[U];e===void 0&&(e=new Int32Array(U),pH[U]=e);for(let $=0;$!==U;++$)e[$]=t.allocateTextureUnit();return e}function eP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1f(this.addr,U),e[0]=U)}function tP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2f(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(NU(e,U))return;t.uniform2fv(this.addr,U),yU(e,U)}}function $P(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3f(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else if(U.r!==void 0)(e[0]!==U.r||e[1]!==U.g||e[2]!==U.b)&&(t.uniform3f(this.addr,U.r,U.g,U.b),e[0]=U.r,e[1]=U.g,e[2]=U.b);else{if(NU(e,U))return;t.uniform3fv(this.addr,U),yU(e,U)}}function iP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4f(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(NU(e,U))return;t.uniform4fv(this.addr,U),yU(e,U)}}function aP(t,U){let e=this.cache,$=U.elements;if($===void 0){if(NU(e,U))return;t.uniformMatrix2fv(this.addr,!1,U),yU(e,U)}else{if(NU(e,$))return;mH.set($),t.uniformMatrix2fv(this.addr,!1,mH),yU(e,$)}}function sP(t,U){let e=this.cache,$=U.elements;if($===void 0){if(NU(e,U))return;t.uniformMatrix3fv(this.addr,!1,U),yU(e,U)}else{if(NU(e,$))return;KH.set($),t.uniformMatrix3fv(this.addr,!1,KH),yU(e,$)}}function _P(t,U){let e=this.cache,$=U.elements;if($===void 0){if(NU(e,U))return;t.uniformMatrix4fv(this.addr,!1,U),yU(e,U)}else{if(NU(e,$))return;OH.set($),t.uniformMatrix4fv(this.addr,!1,OH),yU(e,$)}}function cP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1i(this.addr,U),e[0]=U)}function nP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2i(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(NU(e,U))return;t.uniform2iv(this.addr,U),yU(e,U)}}function oP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3i(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(NU(e,U))return;t.uniform3iv(this.addr,U),yU(e,U)}}function rP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4i(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(NU(e,U))return;t.uniform4iv(this.addr,U),yU(e,U)}}function dP(t,U){let e=this.cache;e[0]!==U&&(t.uniform1ui(this.addr,U),e[0]=U)}function HP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y)&&(t.uniform2ui(this.addr,U.x,U.y),e[0]=U.x,e[1]=U.y);else{if(NU(e,U))return;t.uniform2uiv(this.addr,U),yU(e,U)}}function lP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z)&&(t.uniform3ui(this.addr,U.x,U.y,U.z),e[0]=U.x,e[1]=U.y,e[2]=U.z);else{if(NU(e,U))return;t.uniform3uiv(this.addr,U),yU(e,U)}}function hP(t,U){let e=this.cache;if(U.x!==void 0)(e[0]!==U.x||e[1]!==U.y||e[2]!==U.z||e[3]!==U.w)&&(t.uniform4ui(this.addr,U.x,U.y,U.z,U.w),e[0]=U.x,e[1]=U.y,e[2]=U.z,e[3]=U.w);else{if(NU(e,U))return;t.uniform4uiv(this.addr,U),yU(e,U)}}function AP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i);let a;this.type===t.SAMPLER_2D_SHADOW?(DH.compareFunction=Bl,a=DH):a=Sl,e.setTexture2D(U||a,i)}function TP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTexture3D(U||Gl,i)}function bP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTextureCube(U||Xl,i)}function IP(t,U,e){let $=this.cache,i=e.allocateTextureUnit();$[0]!==i&&(t.uniform1i(this.addr,i),$[0]=i),e.setTexture2DArray(U||Rl,i)}function PP(t){switch(t){case 5126:return eP;case 35664:return tP;case 35665:return $P;case 35666:return iP;case 35674:return aP;case 35675:return sP;case 35676:return _P;case 5124:case 35670:return cP;case 35667:case 35671:return nP;case 35668:case 35672:return oP;case 35669:case 35673:return rP;case 5125:return dP;case 36294:return HP;case 36295:return lP;case 36296:return hP;case 35678:case 36198:case 36298:case 36306:case 35682:return AP;case 35679:case 36299:case 36307:return TP;case 35680:case 36300:case 36308:case 36293:return bP;case 36289:case 36303:case 36311:case 36292:return IP}}function DP(t,U){t.uniform1fv(this.addr,U)}function BP(t,U){let e=ra(U,this.size,2);t.uniform2fv(this.addr,e)}function pP(t,U){let e=ra(U,this.size,3);t.uniform3fv(this.addr,e)}function OP(t,U){let e=ra(U,this.size,4);t.uniform4fv(this.addr,e)}function KP(t,U){let e=ra(U,this.size,4);t.uniformMatrix2fv(this.addr,!1,e)}function mP(t,U){let e=ra(U,this.size,9);t.uniformMatrix3fv(this.addr,!1,e)}function SP(t,U){let e=ra(U,this.size,16);t.uniformMatrix4fv(this.addr,!1,e)}function RP(t,U){t.uniform1iv(this.addr,U)}function GP(t,U){t.uniform2iv(this.addr,U)}function XP(t,U){t.uniform3iv(this.addr,U)}function xP(t,U){t.uniform4iv(this.addr,U)}function fP(t,U){t.uniform1uiv(this.addr,U)}function LP(t,U){t.uniform2uiv(this.addr,U)}function FP(t,U){t.uniform3uiv(this.addr,U)}function uP(t,U){t.uniform4uiv(this.addr,U)}function kP(t,U,e){let $=this.cache,i=U.length,a=ic(e,i);NU($,a)||(t.uniform1iv(this.addr,a),yU($,a));for(let s=0;s!==i;++s)e.setTexture2D(U[s]||Sl,a[s])}function CP(t,U,e){let $=this.cache,i=U.length,a=ic(e,i);NU($,a)||(t.uniform1iv(this.addr,a),yU($,a));for(let s=0;s!==i;++s)e.setTexture3D(U[s]||Gl,a[s])}function JP(t,U,e){let $=this.cache,i=U.length,a=ic(e,i);NU($,a)||(t.uniform1iv(this.addr,a),yU($,a));for(let s=0;s!==i;++s)e.setTextureCube(U[s]||Xl,a[s])}function gP(t,U,e){let $=this.cache,i=U.length,a=ic(e,i);NU($,a)||(t.uniform1iv(this.addr,a),yU($,a));for(let s=0;s!==i;++s)e.setTexture2DArray(U[s]||Rl,a[s])}function QP(t){switch(t){case 5126:return DP;case 35664:return BP;case 35665:return pP;case 35666:return OP;case 35674:return KP;case 35675:return mP;case 35676:return SP;case 5124:case 35670:return RP;case 35667:case 35671:return GP;case 35668:case 35672:return XP;case 35669:case 35673:return xP;case 5125:return fP;case 36294:return LP;case 36295:return FP;case 36296:return uP;case 35678:case 36198:case 36298:case 36306:case 35682:return kP;case 35679:case 36299:case 36307:return CP;case 35680:case 36300:case 36308:case 36293:return JP;case 36289:case 36303:case 36311:case 36292:return gP}}var To=class{constructor(U,e,$){this.id=U,this.addr=$,this.cache=[],this.type=e.type,this.setValue=PP(e.type)}},bo=class{constructor(U,e,$){this.id=U,this.addr=$,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=QP(e.type)}},Io=class{constructor(U){this.id=U,this.seq=[],this.map={}}setValue(U,e,$){let i=this.seq;for(let a=0,s=i.length;a!==s;++a){let _=i[a];_.setValue(U,e[_.id],$)}}},In=/(\w+)(\])?(\[|\.)?/g;function SH(t,U){t.seq.push(U),t.map[U.id]=U}function MP(t,U,e){let $=t.name,i=$.length;for(In.lastIndex=0;;){let a=In.exec($),s=In.lastIndex,_=a[1],c=a[2]==="]",n=a[3];if(c&&(_=_|0),n===void 0||n==="["&&s+2===i){SH(e,n===void 0?new To(_,t,U):new bo(_,t,U));break}else{let d=e.map[_];d===void 0&&(d=new Io(_),SH(e,d)),e=d}}}var ji=class{constructor(U,e){this.seq=[],this.map={};let $=U.getProgramParameter(e,U.ACTIVE_UNIFORMS);for(let i=0;i<$;++i){let a=U.getActiveUniform(e,i),s=U.getUniformLocation(e,a.name);MP(a,s,this)}}setValue(U,e,$,i){let a=this.map[e];a!==void 0&&a.setValue(U,$,i)}setOptional(U,e,$){let i=e[$];i!==void 0&&this.setValue(U,$,i)}static upload(U,e,$,i){for(let a=0,s=e.length;a!==s;++a){let _=e[a],c=$[_.id];c.needsUpdate!==!1&&_.setValue(U,c.value,i)}}static seqWithValue(U,e){let $=[];for(let i=0,a=U.length;i!==a;++i){let s=U[i];s.id in e&&$.push(s)}return $}};function RH(t,U,e){let $=t.createShader(U);return t.shaderSource($,e),t.compileShader($),$}var EP=37297,WP=0;function VP(t,U){let e=t.split(`
`),$=[],i=Math.max(U-6,0),a=Math.min(U+6,e.length);for(let s=i;s<a;s++){let _=s+1;$.push(`${_===U?">":" "} ${_}: ${e[s]}`)}return $.join(`
`)}var GH=new z0;function qP(t){cU._getMatrix(GH,cU.workingColorSpace,t);let U=`mat3( ${GH.elements.map(e=>e.toFixed(4))} )`;switch(cU.getTransfer(t)){case $c:return[U,"LinearTransferOETF"];case BU:return[U,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[U,"LinearTransferOETF"]}}function XH(t,U,e){let $=t.getShaderParameter(U,t.COMPILE_STATUS),i=t.getShaderInfoLog(U).trim();if($&&i==="")return"";let a=/ERROR: 0:(\d+)/.exec(i);if(a){let s=parseInt(a[1]);return e.toUpperCase()+`

`+i+`

`+VP(t.getShaderSource(U),s)}else return i}function jP(t,U){let e=qP(U);return[`vec4 ${t}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wP(t,U){let e;switch(U){case $T:e="Linear";break;case iT:e="Reinhard";break;case aT:e="Cineon";break;case sT:e="ACESFilmic";break;case cT:e="AgX";break;case nT:e="Neutral";break;case _T:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",U),e="Linear"}return"vec3 "+t+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var __=new u;function ZP(){cU.getLuminanceCoefficients(__);let t=__.x.toFixed(4),U=__.y.toFixed(4),e=__.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${U}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YP(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function NP(t){let U=[];for(let e in t){let $=t[e];$!==!1&&U.push("#define "+e+" "+$)}return U.join(`
`)}function yP(t,U){let e={},$=t.getProgramParameter(U,t.ACTIVE_ATTRIBUTES);for(let i=0;i<$;i++){let a=t.getActiveAttrib(U,i),s=a.name,_=1;a.type===t.FLOAT_MAT2&&(_=2),a.type===t.FLOAT_MAT3&&(_=3),a.type===t.FLOAT_MAT4&&(_=4),e[s]={type:a.type,location:t.getAttribLocation(U,s),locationSize:_}}return e}function Va(t){return t!==""}function xH(t,U){let e=U.numSpotLightShadows+U.numSpotLightMaps-U.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,U.numDirLights).replace(/NUM_SPOT_LIGHTS/g,U.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,U.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,U.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,U.numPointLights).replace(/NUM_HEMI_LIGHTS/g,U.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,U.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,U.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,U.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,U.numPointLightShadows)}function fH(t,U){return t.replace(/NUM_CLIPPING_PLANES/g,U.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,U.numClippingPlanes-U.numClipIntersection)}var vP=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(t){return t.replace(vP,UD)}var zP=new Map;function UD(t,U){let e=tU[U];if(e===void 0){let $=zP.get(U);if($!==void 0)e=tU[$],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',U,$);else throw new Error("Can not resolve #include <"+U+">")}return Po(e)}var eD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function LH(t){return t.replace(eD,tD)}function tD(t,U,e,$){let i="";for(let a=parseInt(U);a<parseInt(e);a++)i+=$.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return i}function FH(t){let U=`precision ${t.precision} float;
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
#define LOW_PRECISION`),U}function $D(t){let U="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ol?U="SHADOWMAP_TYPE_PCF":t.shadowMapType===No?U="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===zt&&(U="SHADOWMAP_TYPE_VSM"),U}function iD(t){let U="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Zi:case Yi:U="ENVMAP_TYPE_CUBE";break;case Uc:U="ENVMAP_TYPE_CUBE_UV";break}return U}function aD(t){let U="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Yi:U="ENVMAP_MODE_REFRACTION";break}return U}function sD(t){let U="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case z_:U="ENVMAP_BLENDING_MULTIPLY";break;case eT:U="ENVMAP_BLENDING_MIX";break;case tT:U="ENVMAP_BLENDING_ADD";break}return U}function _D(t){let U=t.envMapCubeUVHeight;if(U===null)return null;let e=Math.log2(U)-2,$=1/U;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:$,maxMip:e}}function cD(t,U,e,$){let i=t.getContext(),a=e.defines,s=e.vertexShader,_=e.fragmentShader,c=$D(e),n=iD(e),o=aD(e),d=sD(e),H=_D(e),r=YP(e),h=NP(a),T=i.createProgram(),A,l,P=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Va).join(`
`),A.length>0&&(A+=`
`),l=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h].filter(Va).join(`
`),l.length>0&&(l+=`
`)):(A=[FH(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+o:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),l=[FH(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,h,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+n:"",e.envMap?"#define "+o:"",e.envMap?"#define "+d:"",H?"#define CUBEUV_TEXEL_WIDTH "+H.texelWidth:"",H?"#define CUBEUV_TEXEL_HEIGHT "+H.texelHeight:"",H?"#define CUBEUV_MAX_MIP "+H.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==X$?"#define TONE_MAPPING":"",e.toneMapping!==X$?tU.tonemapping_pars_fragment:"",e.toneMapping!==X$?wP("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",tU.colorspace_pars_fragment,jP("linearToOutputTexel",e.outputColorSpace),ZP(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Va).join(`
`)),s=Po(s),s=xH(s,e),s=fH(s,e),_=Po(_),_=xH(_,e),_=fH(_,e),s=LH(s),_=LH(_),e.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,A=[r,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,l=["#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);let D=P+A+s,b=P+l+_,m=RH(i,i.VERTEX_SHADER,D),O=RH(i,i.FRAGMENT_SHADER,b);i.attachShader(T,m),i.attachShader(T,O),e.index0AttributeName!==void 0?i.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(T,0,"position"),i.linkProgram(T);function K(S){if(t.debug.checkShaderErrors){let G=i.getProgramInfoLog(T).trim(),X=i.getShaderInfoLog(m).trim(),f=i.getShaderInfoLog(O).trim(),Q=!0,F=!0;if(i.getProgramParameter(T,i.LINK_STATUS)===!1)if(Q=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,T,m,O);else{let J=XH(i,m,"vertex"),k=XH(i,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(T,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+J+`
`+k)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(X===""||f==="")&&(F=!1);F&&(S.diagnostics={runnable:Q,programLog:G,vertexShader:{log:X,prefix:A},fragmentShader:{log:f,prefix:l}})}i.deleteShader(m),i.deleteShader(O),I=new ji(i,T),p=yP(i,T)}let I;this.getUniforms=function(){return I===void 0&&K(this),I};let p;this.getAttributes=function(){return p===void 0&&K(this),p};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(T,EP)),B},this.destroy=function(){$.releaseStatesOfProgram(this),i.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WP++,this.cacheKey=U,this.usedTimes=1,this.program=T,this.vertexShader=m,this.fragmentShader=O,this}var nD=0,Do=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(U){let e=U.vertexShader,$=U.fragmentShader,i=this._getShaderStage(e),a=this._getShaderStage($),s=this._getShaderCacheForMaterial(U);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(U){let e=this.materialCache.get(U);for(let $ of e)$.usedTimes--,$.usedTimes===0&&this.shaderCache.delete($.code);return this.materialCache.delete(U),this}getVertexShaderID(U){return this._getShaderStage(U.vertexShader).id}getFragmentShaderID(U){return this._getShaderStage(U.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(U){let e=this.materialCache,$=e.get(U);return $===void 0&&($=new Set,e.set(U,$)),$}_getShaderStage(U){let e=this.shaderCache,$=e.get(U);return $===void 0&&($=new Bo(U),e.set(U,$)),$}},Bo=class{constructor(U){this.id=nD++,this.code=U,this.usedTimes=0}};function oD(t,U,e,$,i,a,s){let _=new es,c=new Do,n=new Set,o=[],d=i.logarithmicDepthBuffer,H=i.vertexTextures,r=i.precision,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(p){return n.add(p),p===0?"uv":`uv${p}`}function A(p,B,S,G,X){let f=G.fog,Q=X.geometry,F=p.isMeshStandardMaterial?G.environment:null,J=(p.isMeshStandardMaterial?e:U).get(p.envMap||F),k=J&&J.mapping===Uc?J.image.height:null,Y=h[p.type];p.precision!==null&&(r=i.getMaxPrecision(p.precision),r!==p.precision&&console.warn("THREE.WebGLProgram.getParameters:",p.precision,"not supported, using",r,"instead."));let j=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,$0=j!==void 0?j.length:0,I0=0;Q.morphAttributes.position!==void 0&&(I0=1),Q.morphAttributes.normal!==void 0&&(I0=2),Q.morphAttributes.color!==void 0&&(I0=3);let S0,N,e0,U0;if(Y){let j0=Xt[Y];S0=j0.vertexShader,N=j0.fragmentShader}else S0=p.vertexShader,N=p.fragmentShader,c.update(p),e0=c.getVertexShaderID(p),U0=c.getFragmentShaderID(p);let g=t.getRenderTarget(),E=t.state.buffers.depth.getReversed(),w=X.isInstancedMesh===!0,c0=X.isBatchedMesh===!0,o0=!!p.map,h0=!!p.matcap,A0=!!J,C=!!p.aoMap,k0=!!p.lightMap,_0=!!p.bumpMap,m0=!!p.normalMap,P0=!!p.displacementMap,C0=!!p.emissiveMap,B0=!!p.metalnessMap,L=!!p.roughnessMap,R=p.anisotropy>0,V=p.clearcoat>0,a0=p.dispersion>0,s0=p.iridescence>0,z=p.sheen>0,R0=p.transmission>0,T0=R&&!!p.anisotropyMap,D0=V&&!!p.clearcoatMap,Z0=V&&!!p.clearcoatNormalMap,r0=V&&!!p.clearcoatRoughnessMap,G0=s0&&!!p.iridescenceMap,X0=s0&&!!p.iridescenceThicknessMap,u0=z&&!!p.sheenColorMap,p0=z&&!!p.sheenRoughnessMap,w0=!!p.specularMap,t0=!!p.specularColorMap,L0=!!p.specularIntensityMap,M=R0&&!!p.transmissionMap,n0=R0&&!!p.thicknessMap,Z=!!p.gradientMap,i0=!!p.alphaMap,H0=p.alphaTest>0,d0=!!p.alphaHash,E0=!!p.extensions,$U=X$;p.toneMapped&&(g===null||g.isXRRenderTarget===!0)&&($U=t.toneMapping);let aU={shaderID:Y,shaderType:p.type,shaderName:p.name,vertexShader:S0,fragmentShader:N,defines:p.defines,customVertexShaderID:e0,customFragmentShaderID:U0,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:r,batching:c0,batchingColor:c0&&X._colorsTexture!==null,instancing:w,instancingColor:w&&X.instanceColor!==null,instancingMorph:w&&X.morphTexture!==null,supportsVertexTextures:H,outputColorSpace:g===null?t.outputColorSpace:g.isXRRenderTarget===!0?g.texture.colorSpace:oe,alphaToCoverage:!!p.alphaToCoverage,map:o0,matcap:h0,envMap:A0,envMapMode:A0&&J.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:k0,bumpMap:_0,normalMap:m0,displacementMap:H&&P0,emissiveMap:C0,normalMapObjectSpace:m0&&p.normalMapType===HT,normalMapTangentSpace:m0&&p.normalMapType===tc,metalnessMap:B0,roughnessMap:L,anisotropy:R,anisotropyMap:T0,clearcoat:V,clearcoatMap:D0,clearcoatNormalMap:Z0,clearcoatRoughnessMap:r0,dispersion:a0,iridescence:s0,iridescenceMap:G0,iridescenceThicknessMap:X0,sheen:z,sheenColorMap:u0,sheenRoughnessMap:p0,specularMap:w0,specularColorMap:t0,specularIntensityMap:L0,transmission:R0,transmissionMap:M,thicknessMap:n0,gradientMap:Z,opaque:p.transparent===!1&&p.blending===Wi&&p.alphaToCoverage===!1,alphaMap:i0,alphaTest:H0,alphaHash:d0,combine:p.combine,mapUv:o0&&T(p.map.channel),aoMapUv:C&&T(p.aoMap.channel),lightMapUv:k0&&T(p.lightMap.channel),bumpMapUv:_0&&T(p.bumpMap.channel),normalMapUv:m0&&T(p.normalMap.channel),displacementMapUv:P0&&T(p.displacementMap.channel),emissiveMapUv:C0&&T(p.emissiveMap.channel),metalnessMapUv:B0&&T(p.metalnessMap.channel),roughnessMapUv:L&&T(p.roughnessMap.channel),anisotropyMapUv:T0&&T(p.anisotropyMap.channel),clearcoatMapUv:D0&&T(p.clearcoatMap.channel),clearcoatNormalMapUv:Z0&&T(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:r0&&T(p.clearcoatRoughnessMap.channel),iridescenceMapUv:G0&&T(p.iridescenceMap.channel),iridescenceThicknessMapUv:X0&&T(p.iridescenceThicknessMap.channel),sheenColorMapUv:u0&&T(p.sheenColorMap.channel),sheenRoughnessMapUv:p0&&T(p.sheenRoughnessMap.channel),specularMapUv:w0&&T(p.specularMap.channel),specularColorMapUv:t0&&T(p.specularColorMap.channel),specularIntensityMapUv:L0&&T(p.specularIntensityMap.channel),transmissionMapUv:M&&T(p.transmissionMap.channel),thicknessMapUv:n0&&T(p.thicknessMap.channel),alphaMapUv:i0&&T(p.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(m0||R),vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!Q.attributes.uv&&(o0||i0),fog:!!f,useFog:p.fog===!0,fogExp2:!!f&&f.isFogExp2,flatShading:p.flatShading===!0,sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:E,skinning:X.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:$0,morphTextureStride:I0,numDirLights:B.directional.length,numPointLights:B.point.length,numSpotLights:B.spot.length,numSpotLightMaps:B.spotLightMap.length,numRectAreaLights:B.rectArea.length,numHemiLights:B.hemi.length,numDirLightShadows:B.directionalShadowMap.length,numPointLightShadows:B.pointShadowMap.length,numSpotLightShadows:B.spotShadowMap.length,numSpotLightShadowsWithMaps:B.numSpotLightShadowsWithMaps,numLightProbes:B.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:t.shadowMap.enabled&&S.length>0,shadowMapType:t.shadowMap.type,toneMapping:$U,decodeVideoTexture:o0&&p.map.isVideoTexture===!0&&cU.getTransfer(p.map.colorSpace)===BU,decodeVideoTextureEmissive:C0&&p.emissiveMap.isVideoTexture===!0&&cU.getTransfer(p.emissiveMap.colorSpace)===BU,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===TU,flipSided:p.side===fe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:E0&&p.extensions.clipCullDistance===!0&&$.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(E0&&p.extensions.multiDraw===!0||c0)&&$.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:$.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return aU.vertexUv1s=n.has(1),aU.vertexUv2s=n.has(2),aU.vertexUv3s=n.has(3),n.clear(),aU}function l(p){let B=[];if(p.shaderID?B.push(p.shaderID):(B.push(p.customVertexShaderID),B.push(p.customFragmentShaderID)),p.defines!==void 0)for(let S in p.defines)B.push(S),B.push(p.defines[S]);return p.isRawShaderMaterial===!1&&(P(B,p),D(B,p),B.push(t.outputColorSpace)),B.push(p.customProgramCacheKey),B.join()}function P(p,B){p.push(B.precision),p.push(B.outputColorSpace),p.push(B.envMapMode),p.push(B.envMapCubeUVHeight),p.push(B.mapUv),p.push(B.alphaMapUv),p.push(B.lightMapUv),p.push(B.aoMapUv),p.push(B.bumpMapUv),p.push(B.normalMapUv),p.push(B.displacementMapUv),p.push(B.emissiveMapUv),p.push(B.metalnessMapUv),p.push(B.roughnessMapUv),p.push(B.anisotropyMapUv),p.push(B.clearcoatMapUv),p.push(B.clearcoatNormalMapUv),p.push(B.clearcoatRoughnessMapUv),p.push(B.iridescenceMapUv),p.push(B.iridescenceThicknessMapUv),p.push(B.sheenColorMapUv),p.push(B.sheenRoughnessMapUv),p.push(B.specularMapUv),p.push(B.specularColorMapUv),p.push(B.specularIntensityMapUv),p.push(B.transmissionMapUv),p.push(B.thicknessMapUv),p.push(B.combine),p.push(B.fogExp2),p.push(B.sizeAttenuation),p.push(B.morphTargetsCount),p.push(B.morphAttributeCount),p.push(B.numDirLights),p.push(B.numPointLights),p.push(B.numSpotLights),p.push(B.numSpotLightMaps),p.push(B.numHemiLights),p.push(B.numRectAreaLights),p.push(B.numDirLightShadows),p.push(B.numPointLightShadows),p.push(B.numSpotLightShadows),p.push(B.numSpotLightShadowsWithMaps),p.push(B.numLightProbes),p.push(B.shadowMapType),p.push(B.toneMapping),p.push(B.numClippingPlanes),p.push(B.numClipIntersection),p.push(B.depthPacking)}function D(p,B){_.disableAll(),B.supportsVertexTextures&&_.enable(0),B.instancing&&_.enable(1),B.instancingColor&&_.enable(2),B.instancingMorph&&_.enable(3),B.matcap&&_.enable(4),B.envMap&&_.enable(5),B.normalMapObjectSpace&&_.enable(6),B.normalMapTangentSpace&&_.enable(7),B.clearcoat&&_.enable(8),B.iridescence&&_.enable(9),B.alphaTest&&_.enable(10),B.vertexColors&&_.enable(11),B.vertexAlphas&&_.enable(12),B.vertexUv1s&&_.enable(13),B.vertexUv2s&&_.enable(14),B.vertexUv3s&&_.enable(15),B.vertexTangents&&_.enable(16),B.anisotropy&&_.enable(17),B.alphaHash&&_.enable(18),B.batching&&_.enable(19),B.dispersion&&_.enable(20),B.batchingColor&&_.enable(21),p.push(_.mask),_.disableAll(),B.fog&&_.enable(0),B.useFog&&_.enable(1),B.flatShading&&_.enable(2),B.logarithmicDepthBuffer&&_.enable(3),B.reverseDepthBuffer&&_.enable(4),B.skinning&&_.enable(5),B.morphTargets&&_.enable(6),B.morphNormals&&_.enable(7),B.morphColors&&_.enable(8),B.premultipliedAlpha&&_.enable(9),B.shadowMapEnabled&&_.enable(10),B.doubleSided&&_.enable(11),B.flipSided&&_.enable(12),B.useDepthPacking&&_.enable(13),B.dithering&&_.enable(14),B.transmission&&_.enable(15),B.sheen&&_.enable(16),B.opaque&&_.enable(17),B.pointsUvs&&_.enable(18),B.decodeVideoTexture&&_.enable(19),B.decodeVideoTextureEmissive&&_.enable(20),B.alphaToCoverage&&_.enable(21),p.push(_.mask)}function b(p){let B=h[p.type],S;if(B){let G=Xt[B];S=U1.clone(G.uniforms)}else S=p.uniforms;return S}function m(p,B){let S;for(let G=0,X=o.length;G<X;G++){let f=o[G];if(f.cacheKey===B){S=f,++S.usedTimes;break}}return S===void 0&&(S=new cD(t,B,p,a),o.push(S)),S}function O(p){if(--p.usedTimes===0){let B=o.indexOf(p);o[B]=o[o.length-1],o.pop(),p.destroy()}}function K(p){c.remove(p)}function I(){c.dispose()}return{getParameters:A,getProgramCacheKey:l,getUniforms:b,acquireProgram:m,releaseProgram:O,releaseShaderCache:K,programs:o,dispose:I}}function rD(){let t=new WeakMap;function U(s){return t.has(s)}function e(s){let _=t.get(s);return _===void 0&&(_={},t.set(s,_)),_}function $(s){t.delete(s)}function i(s,_,c){t.get(s)[_]=c}function a(){t=new WeakMap}return{has:U,get:e,remove:$,update:i,dispose:a}}function dD(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.material.id!==U.material.id?t.material.id-U.material.id:t.z!==U.z?t.z-U.z:t.id-U.id}function uH(t,U){return t.groupOrder!==U.groupOrder?t.groupOrder-U.groupOrder:t.renderOrder!==U.renderOrder?t.renderOrder-U.renderOrder:t.z!==U.z?U.z-t.z:t.id-U.id}function kH(){let t=[],U=0,e=[],$=[],i=[];function a(){U=0,e.length=0,$.length=0,i.length=0}function s(d,H,r,h,T,A){let l=t[U];return l===void 0?(l={id:d.id,object:d,geometry:H,material:r,groupOrder:h,renderOrder:d.renderOrder,z:T,group:A},t[U]=l):(l.id=d.id,l.object=d,l.geometry=H,l.material=r,l.groupOrder=h,l.renderOrder=d.renderOrder,l.z=T,l.group=A),U++,l}function _(d,H,r,h,T,A){let l=s(d,H,r,h,T,A);r.transmission>0?$.push(l):r.transparent===!0?i.push(l):e.push(l)}function c(d,H,r,h,T,A){let l=s(d,H,r,h,T,A);r.transmission>0?$.unshift(l):r.transparent===!0?i.unshift(l):e.unshift(l)}function n(d,H){e.length>1&&e.sort(d||dD),$.length>1&&$.sort(H||uH),i.length>1&&i.sort(H||uH)}function o(){for(let d=U,H=t.length;d<H;d++){let r=t[d];if(r.id===null)break;r.id=null,r.object=null,r.geometry=null,r.material=null,r.group=null}}return{opaque:e,transmissive:$,transparent:i,init:a,push:_,unshift:c,finish:o,sort:n}}function HD(){let t=new WeakMap;function U($,i){let a=t.get($),s;return a===void 0?(s=new kH,t.set($,[s])):i>=a.length?(s=new kH,a.push(s)):s=a[i],s}function e(){t=new WeakMap}return{get:U,dispose:e}}function lD(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={direction:new u,color:new f0};break;case"SpotLight":e={position:new u,direction:new u,color:new f0,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new u,color:new f0,distance:0,decay:0};break;case"HemisphereLight":e={direction:new u,skyColor:new f0,groundColor:new f0};break;case"RectAreaLight":e={color:new f0,position:new u,halfWidth:new u,halfHeight:new u};break}return t[U.id]=e,e}}}function hD(){let t={};return{get:function(U){if(t[U.id]!==void 0)return t[U.id];let e;switch(U.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K0,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[U.id]=e,e}}}var AD=0;function TD(t,U){return(U.castShadow?2:0)-(t.castShadow?2:0)+(U.map?1:0)-(t.map?1:0)}function bD(t){let U=new lD,e=hD(),$={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let n=0;n<9;n++)$.probe.push(new u);let i=new u,a=new N0,s=new N0;function _(n){let o=0,d=0,H=0;for(let p=0;p<9;p++)$.probe[p].set(0,0,0);let r=0,h=0,T=0,A=0,l=0,P=0,D=0,b=0,m=0,O=0,K=0;n.sort(TD);for(let p=0,B=n.length;p<B;p++){let S=n[p],G=S.color,X=S.intensity,f=S.distance,Q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)o+=G.r*X,d+=G.g*X,H+=G.b*X;else if(S.isLightProbe){for(let F=0;F<9;F++)$.probe[F].addScaledVector(S.sh.coefficients[F],X);K++}else if(S.isDirectionalLight){let F=U.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let J=S.shadow,k=e.get(S);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,$.directionalShadow[r]=k,$.directionalShadowMap[r]=Q,$.directionalShadowMatrix[r]=S.shadow.matrix,P++}$.directional[r]=F,r++}else if(S.isSpotLight){let F=U.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(G).multiplyScalar(X),F.distance=f,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,$.spot[T]=F;let J=S.shadow;if(S.map&&($.spotLightMap[m]=S.map,m++,J.updateMatrices(S),S.castShadow&&O++),$.spotLightMatrix[T]=J.matrix,S.castShadow){let k=e.get(S);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,$.spotShadow[T]=k,$.spotShadowMap[T]=Q,b++}T++}else if(S.isRectAreaLight){let F=U.get(S);F.color.copy(G).multiplyScalar(X),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),$.rectArea[A]=F,A++}else if(S.isPointLight){let F=U.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let J=S.shadow,k=e.get(S);k.shadowIntensity=J.intensity,k.shadowBias=J.bias,k.shadowNormalBias=J.normalBias,k.shadowRadius=J.radius,k.shadowMapSize=J.mapSize,k.shadowCameraNear=J.camera.near,k.shadowCameraFar=J.camera.far,$.pointShadow[h]=k,$.pointShadowMap[h]=Q,$.pointShadowMatrix[h]=S.shadow.matrix,D++}$.point[h]=F,h++}else if(S.isHemisphereLight){let F=U.get(S);F.skyColor.copy(S.color).multiplyScalar(X),F.groundColor.copy(S.groundColor).multiplyScalar(X),$.hemi[l]=F,l++}}A>0&&(t.has("OES_texture_float_linear")===!0?($.rectAreaLTC1=O0.LTC_FLOAT_1,$.rectAreaLTC2=O0.LTC_FLOAT_2):($.rectAreaLTC1=O0.LTC_HALF_1,$.rectAreaLTC2=O0.LTC_HALF_2)),$.ambient[0]=o,$.ambient[1]=d,$.ambient[2]=H;let I=$.hash;(I.directionalLength!==r||I.pointLength!==h||I.spotLength!==T||I.rectAreaLength!==A||I.hemiLength!==l||I.numDirectionalShadows!==P||I.numPointShadows!==D||I.numSpotShadows!==b||I.numSpotMaps!==m||I.numLightProbes!==K)&&($.directional.length=r,$.spot.length=T,$.rectArea.length=A,$.point.length=h,$.hemi.length=l,$.directionalShadow.length=P,$.directionalShadowMap.length=P,$.pointShadow.length=D,$.pointShadowMap.length=D,$.spotShadow.length=b,$.spotShadowMap.length=b,$.directionalShadowMatrix.length=P,$.pointShadowMatrix.length=D,$.spotLightMatrix.length=b+m-O,$.spotLightMap.length=m,$.numSpotLightShadowsWithMaps=O,$.numLightProbes=K,I.directionalLength=r,I.pointLength=h,I.spotLength=T,I.rectAreaLength=A,I.hemiLength=l,I.numDirectionalShadows=P,I.numPointShadows=D,I.numSpotShadows=b,I.numSpotMaps=m,I.numLightProbes=K,$.version=AD++)}function c(n,o){let d=0,H=0,r=0,h=0,T=0,A=o.matrixWorldInverse;for(let l=0,P=n.length;l<P;l++){let D=n[l];if(D.isDirectionalLight){let b=$.directional[d];b.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(A),d++}else if(D.isSpotLight){let b=$.spot[r];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(A),b.direction.setFromMatrixPosition(D.matrixWorld),i.setFromMatrixPosition(D.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(A),r++}else if(D.isRectAreaLight){let b=$.rectArea[h];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(A),s.identity(),a.copy(D.matrixWorld),a.premultiply(A),s.extractRotation(a),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),h++}else if(D.isPointLight){let b=$.point[H];b.position.setFromMatrixPosition(D.matrixWorld),b.position.applyMatrix4(A),H++}else if(D.isHemisphereLight){let b=$.hemi[T];b.direction.setFromMatrixPosition(D.matrixWorld),b.direction.transformDirection(A),T++}}}return{setup:_,setupView:c,state:$}}function CH(t){let U=new bD(t),e=[],$=[];function i(o){n.camera=o,e.length=0,$.length=0}function a(o){e.push(o)}function s(o){$.push(o)}function _(){U.setup(e)}function c(o){U.setupView(e,o)}let n={lightsArray:e,shadowsArray:$,camera:null,lights:U,transmissionRenderTarget:{}};return{init:i,state:n,setupLights:_,setupLightsView:c,pushLight:a,pushShadow:s}}function ID(t){let U=new WeakMap;function e(i,a=0){let s=U.get(i),_;return s===void 0?(_=new CH(t),U.set(i,[_])):a>=s.length?(_=new CH(t),s.push(_)):_=s[a],_}function $(){U=new WeakMap}return{get:e,dispose:$}}var $s=class extends Be{static get type(){return"MeshDepthMaterial"}constructor(U){super(),this.isMeshDepthMaterial=!0,this.depthPacking=dT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(U)}copy(U){return super.copy(U),this.depthPacking=U.depthPacking,this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this}},po=class extends Be{static get type(){return"MeshDistanceMaterial"}constructor(U){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(U)}copy(U){return super.copy(U),this.map=U.map,this.alphaMap=U.alphaMap,this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this}},PD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DD=`uniform sampler2D shadow_pass;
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
}`;function BD(t,U,e){let $=new ts,i=new K0,a=new K0,s=new sU,_=new $s({depthPacking:ir}),c=new po,n={},o=e.maxTextureSize,d={[xt]:fe,[fe]:xt,[TU]:TU},H=new EU({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K0},radius:{value:4}},vertexShader:PD,fragmentShader:DD}),r=H.clone();r.defines.HORIZONTAL_PASS=1;let h=new iU;h.setAttribute("position",new uU(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Y0(h,H),A=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let l=this.type;this.render=function(O,K,I){if(A.enabled===!1||A.autoUpdate===!1&&A.needsUpdate===!1||O.length===0)return;let p=t.getRenderTarget(),B=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),G=t.state;G.setBlending(G$),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let X=l!==zt&&this.type===zt,f=l===zt&&this.type!==zt;for(let Q=0,F=O.length;Q<F;Q++){let J=O[Q],k=J.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let Y=k.getFrameExtents();if(i.multiply(Y),a.copy(k.mapSize),(i.x>o||i.y>o)&&(i.x>o&&(a.x=Math.floor(o/Y.x),i.x=a.x*Y.x,k.mapSize.x=a.x),i.y>o&&(a.y=Math.floor(o/Y.y),i.y=a.y*Y.y,k.mapSize.y=a.y)),k.map===null||X===!0||f===!0){let $0=this.type!==zt?{minFilter:ne,magFilter:ne}:{};k.map!==null&&k.map.dispose(),k.map=new lt(i.x,i.y,$0),k.map.texture.name=J.name+".shadowMap",k.camera.updateProjectionMatrix()}t.setRenderTarget(k.map),t.clear();let j=k.getViewportCount();for(let $0=0;$0<j;$0++){let I0=k.getViewport($0);s.set(a.x*I0.x,a.y*I0.y,a.x*I0.z,a.y*I0.w),G.viewport(s),k.updateMatrices(J,$0),$=k.getFrustum(),b(K,I,k.camera,J,this.type)}k.isPointLightShadow!==!0&&this.type===zt&&P(k,I),k.needsUpdate=!1}l=this.type,A.needsUpdate=!1,t.setRenderTarget(p,B,S)};function P(O,K){let I=U.update(T);H.defines.VSM_SAMPLES!==O.blurSamples&&(H.defines.VSM_SAMPLES=O.blurSamples,r.defines.VSM_SAMPLES=O.blurSamples,H.needsUpdate=!0,r.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new lt(i.x,i.y)),H.uniforms.shadow_pass.value=O.map.texture,H.uniforms.resolution.value=O.mapSize,H.uniforms.radius.value=O.radius,t.setRenderTarget(O.mapPass),t.clear(),t.renderBufferDirect(K,null,I,H,T,null),r.uniforms.shadow_pass.value=O.mapPass.texture,r.uniforms.resolution.value=O.mapSize,r.uniforms.radius.value=O.radius,t.setRenderTarget(O.map),t.clear(),t.renderBufferDirect(K,null,I,r,T,null)}function D(O,K,I,p){let B=null,S=I.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(S!==void 0)B=S;else if(B=I.isPointLight===!0?c:_,t.localClippingEnabled&&K.clipShadows===!0&&Array.isArray(K.clippingPlanes)&&K.clippingPlanes.length!==0||K.displacementMap&&K.displacementScale!==0||K.alphaMap&&K.alphaTest>0||K.map&&K.alphaTest>0){let G=B.uuid,X=K.uuid,f=n[G];f===void 0&&(f={},n[G]=f);let Q=f[X];Q===void 0&&(Q=B.clone(),f[X]=Q,K.addEventListener("dispose",m)),B=Q}if(B.visible=K.visible,B.wireframe=K.wireframe,p===zt?B.side=K.shadowSide!==null?K.shadowSide:K.side:B.side=K.shadowSide!==null?K.shadowSide:d[K.side],B.alphaMap=K.alphaMap,B.alphaTest=K.alphaTest,B.map=K.map,B.clipShadows=K.clipShadows,B.clippingPlanes=K.clippingPlanes,B.clipIntersection=K.clipIntersection,B.displacementMap=K.displacementMap,B.displacementScale=K.displacementScale,B.displacementBias=K.displacementBias,B.wireframeLinewidth=K.wireframeLinewidth,B.linewidth=K.linewidth,I.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let G=t.properties.get(B);G.light=I}return B}function b(O,K,I,p,B){if(O.visible===!1)return;if(O.layers.test(K.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&B===zt)&&(!O.frustumCulled||$.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,O.matrixWorld);let X=U.update(O),f=O.material;if(Array.isArray(f)){let Q=X.groups;for(let F=0,J=Q.length;F<J;F++){let k=Q[F],Y=f[k.materialIndex];if(Y&&Y.visible){let j=D(O,Y,p,B);O.onBeforeShadow(t,O,K,I,X,j,k),t.renderBufferDirect(I,null,X,j,O,k),O.onAfterShadow(t,O,K,I,X,j,k)}}}else if(f.visible){let Q=D(O,f,p,B);O.onBeforeShadow(t,O,K,I,X,Q,null),t.renderBufferDirect(I,null,X,Q,O,null),O.onAfterShadow(t,O,K,I,X,Q,null)}}let G=O.children;for(let X=0,f=G.length;X<f;X++)b(G[X],K,I,p,B)}function m(O){O.target.removeEventListener("dispose",m);for(let I in n){let p=n[I],B=O.target.uuid;B in p&&(p[B].dispose(),delete p[B])}}}var pD={[Xn]:xn,[fn]:un,[Ln]:kn,[wi]:Fn,[xn]:Xn,[un]:fn,[kn]:Ln,[Fn]:wi};function OD(t,U){function e(){let M=!1,n0=new sU,Z=null,i0=new sU(0,0,0,0);return{setMask:function(H0){Z!==H0&&!M&&(t.colorMask(H0,H0,H0,H0),Z=H0)},setLocked:function(H0){M=H0},setClear:function(H0,d0,E0,$U,aU){aU===!0&&(H0*=$U,d0*=$U,E0*=$U),n0.set(H0,d0,E0,$U),i0.equals(n0)===!1&&(t.clearColor(H0,d0,E0,$U),i0.copy(n0))},reset:function(){M=!1,Z=null,i0.set(-1,0,0,0)}}}function $(){let M=!1,n0=!1,Z=null,i0=null,H0=null;return{setReversed:function(d0){if(n0!==d0){let E0=U.get("EXT_clip_control");n0?E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.ZERO_TO_ONE_EXT):E0.clipControlEXT(E0.LOWER_LEFT_EXT,E0.NEGATIVE_ONE_TO_ONE_EXT);let $U=H0;H0=null,this.setClear($U)}n0=d0},getReversed:function(){return n0},setTest:function(d0){d0?g(t.DEPTH_TEST):E(t.DEPTH_TEST)},setMask:function(d0){Z!==d0&&!M&&(t.depthMask(d0),Z=d0)},setFunc:function(d0){if(n0&&(d0=pD[d0]),i0!==d0){switch(d0){case Xn:t.depthFunc(t.NEVER);break;case xn:t.depthFunc(t.ALWAYS);break;case fn:t.depthFunc(t.LESS);break;case wi:t.depthFunc(t.LEQUAL);break;case Ln:t.depthFunc(t.EQUAL);break;case Fn:t.depthFunc(t.GEQUAL);break;case un:t.depthFunc(t.GREATER);break;case kn:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}i0=d0}},setLocked:function(d0){M=d0},setClear:function(d0){H0!==d0&&(n0&&(d0=1-d0),t.clearDepth(d0),H0=d0)},reset:function(){M=!1,Z=null,i0=null,H0=null,n0=!1}}}function i(){let M=!1,n0=null,Z=null,i0=null,H0=null,d0=null,E0=null,$U=null,aU=null;return{setTest:function(j0){M||(j0?g(t.STENCIL_TEST):E(t.STENCIL_TEST))},setMask:function(j0){n0!==j0&&!M&&(t.stencilMask(j0),n0=j0)},setFunc:function(j0,OU,GU){(Z!==j0||i0!==OU||H0!==GU)&&(t.stencilFunc(j0,OU,GU),Z=j0,i0=OU,H0=GU)},setOp:function(j0,OU,GU){(d0!==j0||E0!==OU||$U!==GU)&&(t.stencilOp(j0,OU,GU),d0=j0,E0=OU,$U=GU)},setLocked:function(j0){M=j0},setClear:function(j0){aU!==j0&&(t.clearStencil(j0),aU=j0)},reset:function(){M=!1,n0=null,Z=null,i0=null,H0=null,d0=null,E0=null,$U=null,aU=null}}}let a=new e,s=new $,_=new i,c=new WeakMap,n=new WeakMap,o={},d={},H=new WeakMap,r=[],h=null,T=!1,A=null,l=null,P=null,D=null,b=null,m=null,O=null,K=new f0(0,0,0),I=0,p=!1,B=null,S=null,G=null,X=null,f=null,Q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,J=0,k=t.getParameter(t.VERSION);k.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=J>=1):k.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=J>=2);let Y=null,j={},$0=t.getParameter(t.SCISSOR_BOX),I0=t.getParameter(t.VIEWPORT),S0=new sU().fromArray($0),N=new sU().fromArray(I0);function e0(M,n0,Z,i0){let H0=new Uint8Array(4),d0=t.createTexture();t.bindTexture(M,d0),t.texParameteri(M,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(M,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let E0=0;E0<Z;E0++)M===t.TEXTURE_3D||M===t.TEXTURE_2D_ARRAY?t.texImage3D(n0,0,t.RGBA,1,1,i0,0,t.RGBA,t.UNSIGNED_BYTE,H0):t.texImage2D(n0+E0,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,H0);return d0}let U0={};U0[t.TEXTURE_2D]=e0(t.TEXTURE_2D,t.TEXTURE_2D,1),U0[t.TEXTURE_CUBE_MAP]=e0(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),U0[t.TEXTURE_2D_ARRAY]=e0(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),U0[t.TEXTURE_3D]=e0(t.TEXTURE_3D,t.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),_.setClear(0),g(t.DEPTH_TEST),s.setFunc(wi),_0(!1),m0(Jd),g(t.CULL_FACE),C(G$);function g(M){o[M]!==!0&&(t.enable(M),o[M]=!0)}function E(M){o[M]!==!1&&(t.disable(M),o[M]=!1)}function w(M,n0){return d[M]!==n0?(t.bindFramebuffer(M,n0),d[M]=n0,M===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=n0),M===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=n0),!0):!1}function c0(M,n0){let Z=r,i0=!1;if(M){Z=H.get(n0),Z===void 0&&(Z=[],H.set(n0,Z));let H0=M.textures;if(Z.length!==H0.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let d0=0,E0=H0.length;d0<E0;d0++)Z[d0]=t.COLOR_ATTACHMENT0+d0;Z.length=H0.length,i0=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,i0=!0);i0&&t.drawBuffers(Z)}function o0(M){return h!==M?(t.useProgram(M),h=M,!0):!1}let h0={[Ui]:t.FUNC_ADD,[JA]:t.FUNC_SUBTRACT,[gA]:t.FUNC_REVERSE_SUBTRACT};h0[QA]=t.MIN,h0[MA]=t.MAX;let A0={[EA]:t.ZERO,[WA]:t.ONE,[VA]:t.SRC_COLOR,[Rn]:t.SRC_ALPHA,[NA]:t.SRC_ALPHA_SATURATE,[ZA]:t.DST_COLOR,[jA]:t.DST_ALPHA,[qA]:t.ONE_MINUS_SRC_COLOR,[Gn]:t.ONE_MINUS_SRC_ALPHA,[YA]:t.ONE_MINUS_DST_COLOR,[wA]:t.ONE_MINUS_DST_ALPHA,[yA]:t.CONSTANT_COLOR,[vA]:t.ONE_MINUS_CONSTANT_COLOR,[zA]:t.CONSTANT_ALPHA,[UT]:t.ONE_MINUS_CONSTANT_ALPHA};function C(M,n0,Z,i0,H0,d0,E0,$U,aU,j0){if(M===G$){T===!0&&(E(t.BLEND),T=!1);return}if(T===!1&&(g(t.BLEND),T=!0),M!==CA){if(M!==A||j0!==p){if((l!==Ui||b!==Ui)&&(t.blendEquation(t.FUNC_ADD),l=Ui,b=Ui),j0)switch(M){case Wi:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gd:t.blendFunc(t.ONE,t.ONE);break;case Qd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Md:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}else switch(M){case Wi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case gd:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Qd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Md:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",M);break}P=null,D=null,m=null,O=null,K.set(0,0,0),I=0,A=M,p=j0}return}H0=H0||n0,d0=d0||Z,E0=E0||i0,(n0!==l||H0!==b)&&(t.blendEquationSeparate(h0[n0],h0[H0]),l=n0,b=H0),(Z!==P||i0!==D||d0!==m||E0!==O)&&(t.blendFuncSeparate(A0[Z],A0[i0],A0[d0],A0[E0]),P=Z,D=i0,m=d0,O=E0),($U.equals(K)===!1||aU!==I)&&(t.blendColor($U.r,$U.g,$U.b,aU),K.copy($U),I=aU),A=M,p=!1}function k0(M,n0){M.side===TU?E(t.CULL_FACE):g(t.CULL_FACE);let Z=M.side===fe;n0&&(Z=!Z),_0(Z),M.blending===Wi&&M.transparent===!1?C(G$):C(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),s.setFunc(M.depthFunc),s.setTest(M.depthTest),s.setMask(M.depthWrite),a.setMask(M.colorWrite);let i0=M.stencilWrite;_.setTest(i0),i0&&(_.setMask(M.stencilWriteMask),_.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),_.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),C0(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?g(t.SAMPLE_ALPHA_TO_COVERAGE):E(t.SAMPLE_ALPHA_TO_COVERAGE)}function _0(M){B!==M&&(M?t.frontFace(t.CW):t.frontFace(t.CCW),B=M)}function m0(M){M!==uA?(g(t.CULL_FACE),M!==S&&(M===Jd?t.cullFace(t.BACK):M===kA?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):E(t.CULL_FACE),S=M}function P0(M){M!==G&&(F&&t.lineWidth(M),G=M)}function C0(M,n0,Z){M?(g(t.POLYGON_OFFSET_FILL),(X!==n0||f!==Z)&&(t.polygonOffset(n0,Z),X=n0,f=Z)):E(t.POLYGON_OFFSET_FILL)}function B0(M){M?g(t.SCISSOR_TEST):E(t.SCISSOR_TEST)}function L(M){M===void 0&&(M=t.TEXTURE0+Q-1),Y!==M&&(t.activeTexture(M),Y=M)}function R(M,n0,Z){Z===void 0&&(Y===null?Z=t.TEXTURE0+Q-1:Z=Y);let i0=j[Z];i0===void 0&&(i0={type:void 0,texture:void 0},j[Z]=i0),(i0.type!==M||i0.texture!==n0)&&(Y!==Z&&(t.activeTexture(Z),Y=Z),t.bindTexture(M,n0||U0[M]),i0.type=M,i0.texture=n0)}function V(){let M=j[Y];M!==void 0&&M.type!==void 0&&(t.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)}function a0(){try{t.compressedTexImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function s0(){try{t.compressedTexImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function z(){try{t.texSubImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function R0(){try{t.texSubImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function T0(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function D0(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function Z0(){try{t.texStorage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function r0(){try{t.texStorage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function G0(){try{t.texImage2D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function X0(){try{t.texImage3D.apply(t,arguments)}catch(M){console.error("THREE.WebGLState:",M)}}function u0(M){S0.equals(M)===!1&&(t.scissor(M.x,M.y,M.z,M.w),S0.copy(M))}function p0(M){N.equals(M)===!1&&(t.viewport(M.x,M.y,M.z,M.w),N.copy(M))}function w0(M,n0){let Z=n.get(n0);Z===void 0&&(Z=new WeakMap,n.set(n0,Z));let i0=Z.get(M);i0===void 0&&(i0=t.getUniformBlockIndex(n0,M.name),Z.set(M,i0))}function t0(M,n0){let i0=n.get(n0).get(M);c.get(n0)!==i0&&(t.uniformBlockBinding(n0,i0,M.__bindingPointIndex),c.set(n0,i0))}function L0(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),o={},Y=null,j={},d={},H=new WeakMap,r=[],h=null,T=!1,A=null,l=null,P=null,D=null,b=null,m=null,O=null,K=new f0(0,0,0),I=0,p=!1,B=null,S=null,G=null,X=null,f=null,S0.set(0,0,t.canvas.width,t.canvas.height),N.set(0,0,t.canvas.width,t.canvas.height),a.reset(),s.reset(),_.reset()}return{buffers:{color:a,depth:s,stencil:_},enable:g,disable:E,bindFramebuffer:w,drawBuffers:c0,useProgram:o0,setBlending:C,setMaterial:k0,setFlipSided:_0,setCullFace:m0,setLineWidth:P0,setPolygonOffset:C0,setScissorTest:B0,activeTexture:L,bindTexture:R,unbindTexture:V,compressedTexImage2D:a0,compressedTexImage3D:s0,texImage2D:G0,texImage3D:X0,updateUBOMapping:w0,uniformBlockBinding:t0,texStorage2D:Z0,texStorage3D:r0,texSubImage2D:z,texSubImage3D:R0,compressedTexSubImage2D:T0,compressedTexSubImage3D:D0,scissor:u0,viewport:p0,reset:L0}}function JH(t,U,e,$){let i=KD($);switch(e){case hl:return t*U;case Tl:return t*U;case bl:return t*U*2;case hs:return t*U/i.components*i.byteLength;case er:return t*U/i.components*i.byteLength;case Il:return t*U*2/i.components*i.byteLength;case tr:return t*U*2/i.components*i.byteLength;case Al:return t*U*3/i.components*i.byteLength;case xe:return t*U*4/i.components*i.byteLength;case $r:return t*U*4/i.components*i.byteLength;case I_:case P_:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case D_:case B_:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case Qn:case En:return Math.max(t,16)*Math.max(U,8)/4;case gn:case Mn:return Math.max(t,8)*Math.max(U,8)/2;case Wn:case Vn:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*8;case qn:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case jn:return Math.floor((t+3)/4)*Math.floor((U+3)/4)*16;case wn:return Math.floor((t+4)/5)*Math.floor((U+3)/4)*16;case Zn:return Math.floor((t+4)/5)*Math.floor((U+4)/5)*16;case Yn:return Math.floor((t+5)/6)*Math.floor((U+4)/5)*16;case Nn:return Math.floor((t+5)/6)*Math.floor((U+5)/6)*16;case yn:return Math.floor((t+7)/8)*Math.floor((U+4)/5)*16;case vn:return Math.floor((t+7)/8)*Math.floor((U+5)/6)*16;case zn:return Math.floor((t+7)/8)*Math.floor((U+7)/8)*16;case Uo:return Math.floor((t+9)/10)*Math.floor((U+4)/5)*16;case eo:return Math.floor((t+9)/10)*Math.floor((U+5)/6)*16;case to:return Math.floor((t+9)/10)*Math.floor((U+7)/8)*16;case $o:return Math.floor((t+9)/10)*Math.floor((U+9)/10)*16;case io:return Math.floor((t+11)/12)*Math.floor((U+9)/10)*16;case ao:return Math.floor((t+11)/12)*Math.floor((U+11)/12)*16;case p_:case so:case _o:return Math.ceil(t/4)*Math.ceil(U/4)*16;case Pl:case co:return Math.ceil(t/4)*Math.ceil(U/4)*8;case no:case oo:return Math.ceil(t/4)*Math.ceil(U/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function KD(t){switch(t){case Ne:case dl:return{byteLength:1,components:1};case va:case Hl:case oi:return{byteLength:2,components:1};case zo:case Ur:return{byteLength:2,components:4};case ti:case vo:case dt:return{byteLength:4,components:1};case ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function mD(t,U,e,$,i,a,s){let _=U.has("WEBGL_multisampled_render_to_texture")?U.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),n=new K0,o=new WeakMap,d,H=new WeakMap,r=!1;try{r=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(L,R){return r?new OffscreenCanvas(L,R):za("canvas")}function T(L,R,V){let a0=1,s0=B0(L);if((s0.width>V||s0.height>V)&&(a0=V/Math.max(s0.width,s0.height)),a0<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let z=Math.floor(a0*s0.width),R0=Math.floor(a0*s0.height);d===void 0&&(d=h(z,R0));let T0=R?h(z,R0):d;return T0.width=z,T0.height=R0,T0.getContext("2d").drawImage(L,0,0,z,R0),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+s0.width+"x"+s0.height+") to ("+z+"x"+R0+")."),T0}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+s0.width+"x"+s0.height+")."),L;return L}function A(L){return L.generateMipmaps}function l(L){t.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function D(L,R,V,a0,s0=!1){if(L!==null){if(t[L]!==void 0)return t[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let z=R;if(R===t.RED&&(V===t.FLOAT&&(z=t.R32F),V===t.HALF_FLOAT&&(z=t.R16F),V===t.UNSIGNED_BYTE&&(z=t.R8)),R===t.RED_INTEGER&&(V===t.UNSIGNED_BYTE&&(z=t.R8UI),V===t.UNSIGNED_SHORT&&(z=t.R16UI),V===t.UNSIGNED_INT&&(z=t.R32UI),V===t.BYTE&&(z=t.R8I),V===t.SHORT&&(z=t.R16I),V===t.INT&&(z=t.R32I)),R===t.RG&&(V===t.FLOAT&&(z=t.RG32F),V===t.HALF_FLOAT&&(z=t.RG16F),V===t.UNSIGNED_BYTE&&(z=t.RG8)),R===t.RG_INTEGER&&(V===t.UNSIGNED_BYTE&&(z=t.RG8UI),V===t.UNSIGNED_SHORT&&(z=t.RG16UI),V===t.UNSIGNED_INT&&(z=t.RG32UI),V===t.BYTE&&(z=t.RG8I),V===t.SHORT&&(z=t.RG16I),V===t.INT&&(z=t.RG32I)),R===t.RGB_INTEGER&&(V===t.UNSIGNED_BYTE&&(z=t.RGB8UI),V===t.UNSIGNED_SHORT&&(z=t.RGB16UI),V===t.UNSIGNED_INT&&(z=t.RGB32UI),V===t.BYTE&&(z=t.RGB8I),V===t.SHORT&&(z=t.RGB16I),V===t.INT&&(z=t.RGB32I)),R===t.RGBA_INTEGER&&(V===t.UNSIGNED_BYTE&&(z=t.RGBA8UI),V===t.UNSIGNED_SHORT&&(z=t.RGBA16UI),V===t.UNSIGNED_INT&&(z=t.RGBA32UI),V===t.BYTE&&(z=t.RGBA8I),V===t.SHORT&&(z=t.RGBA16I),V===t.INT&&(z=t.RGBA32I)),R===t.RGB&&V===t.UNSIGNED_INT_5_9_9_9_REV&&(z=t.RGB9_E5),R===t.RGBA){let R0=s0?$c:cU.getTransfer(a0);V===t.FLOAT&&(z=t.RGBA32F),V===t.HALF_FLOAT&&(z=t.RGBA16F),V===t.UNSIGNED_BYTE&&(z=R0===BU?t.SRGB8_ALPHA8:t.RGBA8),V===t.UNSIGNED_SHORT_4_4_4_4&&(z=t.RGBA4),V===t.UNSIGNED_SHORT_5_5_5_1&&(z=t.RGB5_A1)}return(z===t.R16F||z===t.R32F||z===t.RG16F||z===t.RG32F||z===t.RGBA16F||z===t.RGBA32F)&&U.get("EXT_color_buffer_float"),z}function b(L,R){let V;return L?R===null||R===ti||R===Ni?V=t.DEPTH24_STENCIL8:R===dt?V=t.DEPTH32F_STENCIL8:R===va&&(V=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ti||R===Ni?V=t.DEPTH_COMPONENT24:R===dt?V=t.DEPTH_COMPONENT32F:R===va&&(V=t.DEPTH_COMPONENT16),V}function m(L,R){return A(L)===!0||L.isFramebufferTexture&&L.minFilter!==ne&&L.minFilter!==LU?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function O(L){let R=L.target;R.removeEventListener("dispose",O),I(R),R.isVideoTexture&&o.delete(R)}function K(L){let R=L.target;R.removeEventListener("dispose",K),B(R)}function I(L){let R=$.get(L);if(R.__webglInit===void 0)return;let V=L.source,a0=H.get(V);if(a0){let s0=a0[R.__cacheKey];s0.usedTimes--,s0.usedTimes===0&&p(L),Object.keys(a0).length===0&&H.delete(V)}$.remove(L)}function p(L){let R=$.get(L);t.deleteTexture(R.__webglTexture);let V=L.source,a0=H.get(V);delete a0[R.__cacheKey],s.memory.textures--}function B(L){let R=$.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),$.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let a0=0;a0<6;a0++){if(Array.isArray(R.__webglFramebuffer[a0]))for(let s0=0;s0<R.__webglFramebuffer[a0].length;s0++)t.deleteFramebuffer(R.__webglFramebuffer[a0][s0]);else t.deleteFramebuffer(R.__webglFramebuffer[a0]);R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer[a0])}else{if(Array.isArray(R.__webglFramebuffer))for(let a0=0;a0<R.__webglFramebuffer.length;a0++)t.deleteFramebuffer(R.__webglFramebuffer[a0]);else t.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&t.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&t.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let a0=0;a0<R.__webglColorRenderbuffer.length;a0++)R.__webglColorRenderbuffer[a0]&&t.deleteRenderbuffer(R.__webglColorRenderbuffer[a0]);R.__webglDepthRenderbuffer&&t.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let V=L.textures;for(let a0=0,s0=V.length;a0<s0;a0++){let z=$.get(V[a0]);z.__webglTexture&&(t.deleteTexture(z.__webglTexture),s.memory.textures--),$.remove(V[a0])}$.remove(L)}let S=0;function G(){S=0}function X(){let L=S;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),S+=1,L}function f(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function Q(L,R){let V=$.get(L);if(L.isVideoTexture&&P0(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){let a0=L.image;if(a0===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(a0.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(V,L,R);return}}e.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+R)}function F(L,R){let V=$.get(L);if(L.version>0&&V.__version!==L.version){N(V,L,R);return}e.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+R)}function J(L,R){let V=$.get(L);if(L.version>0&&V.__version!==L.version){N(V,L,R);return}e.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+R)}function k(L,R){let V=$.get(L);if(L.version>0&&V.__version!==L.version){e0(V,L,R);return}e.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+R)}let Y={[De]:t.REPEAT,[t$]:t.CLAMP_TO_EDGE,[ya]:t.MIRRORED_REPEAT},j={[ne]:t.NEAREST,[yo]:t.NEAREST_MIPMAP_NEAREST,[Qi]:t.NEAREST_MIPMAP_LINEAR,[LU]:t.LINEAR,[qa]:t.LINEAR_MIPMAP_NEAREST,[ee]:t.LINEAR_MIPMAP_LINEAR},$0={[lT]:t.NEVER,[PT]:t.ALWAYS,[hT]:t.LESS,[Bl]:t.LEQUAL,[AT]:t.EQUAL,[IT]:t.GEQUAL,[TT]:t.GREATER,[bT]:t.NOTEQUAL};function I0(L,R){if(R.type===dt&&U.has("OES_texture_float_linear")===!1&&(R.magFilter===LU||R.magFilter===qa||R.magFilter===Qi||R.magFilter===ee||R.minFilter===LU||R.minFilter===qa||R.minFilter===Qi||R.minFilter===ee)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Y[R.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Y[R.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Y[R.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,j[R.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,j[R.minFilter]),R.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,$0[R.compareFunction])),U.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ne||R.minFilter!==Qi&&R.minFilter!==ee||R.type===dt&&U.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||$.get(R).__currentAnisotropy){let V=U.get("EXT_texture_filter_anisotropic");t.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),$.get(R).__currentAnisotropy=R.anisotropy}}}function S0(L,R){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",O));let a0=R.source,s0=H.get(a0);s0===void 0&&(s0={},H.set(a0,s0));let z=f(R);if(z!==L.__cacheKey){s0[z]===void 0&&(s0[z]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,V=!0),s0[z].usedTimes++;let R0=s0[L.__cacheKey];R0!==void 0&&(s0[L.__cacheKey].usedTimes--,R0.usedTimes===0&&p(R)),L.__cacheKey=z,L.__webglTexture=s0[z].texture}return V}function N(L,R,V){let a0=t.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(a0=t.TEXTURE_2D_ARRAY),R.isData3DTexture&&(a0=t.TEXTURE_3D);let s0=S0(L,R),z=R.source;e.bindTexture(a0,L.__webglTexture,t.TEXTURE0+V);let R0=$.get(z);if(z.version!==R0.__version||s0===!0){e.activeTexture(t.TEXTURE0+V);let T0=cU.getPrimaries(cU.workingColorSpace),D0=R.colorSpace===S$?null:cU.getPrimaries(R.colorSpace),Z0=R.colorSpace===S$||T0===D0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z0);let r0=T(R.image,!1,i.maxTextureSize);r0=C0(R,r0);let G0=a.convert(R.format,R.colorSpace),X0=a.convert(R.type),u0=D(R.internalFormat,G0,X0,R.colorSpace,R.isVideoTexture);I0(a0,R);let p0,w0=R.mipmaps,t0=R.isVideoTexture!==!0,L0=R0.__version===void 0||s0===!0,M=z.dataReady,n0=m(R,r0);if(R.isDepthTexture)u0=b(R.format===yi,R.type),L0&&(t0?e.texStorage2D(t.TEXTURE_2D,1,u0,r0.width,r0.height):e.texImage2D(t.TEXTURE_2D,0,u0,r0.width,r0.height,0,G0,X0,null));else if(R.isDataTexture)if(w0.length>0){t0&&L0&&e.texStorage2D(t.TEXTURE_2D,n0,u0,w0[0].width,w0[0].height);for(let Z=0,i0=w0.length;Z<i0;Z++)p0=w0[Z],t0?M&&e.texSubImage2D(t.TEXTURE_2D,Z,0,0,p0.width,p0.height,G0,X0,p0.data):e.texImage2D(t.TEXTURE_2D,Z,u0,p0.width,p0.height,0,G0,X0,p0.data);R.generateMipmaps=!1}else t0?(L0&&e.texStorage2D(t.TEXTURE_2D,n0,u0,r0.width,r0.height),M&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,r0.width,r0.height,G0,X0,r0.data)):e.texImage2D(t.TEXTURE_2D,0,u0,r0.width,r0.height,0,G0,X0,r0.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){t0&&L0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,n0,u0,w0[0].width,w0[0].height,r0.depth);for(let Z=0,i0=w0.length;Z<i0;Z++)if(p0=w0[Z],R.format!==xe)if(G0!==null)if(t0){if(M)if(R.layerUpdates.size>0){let H0=JH(p0.width,p0.height,R.format,R.type);for(let d0 of R.layerUpdates){let E0=p0.data.subarray(d0*H0/p0.data.BYTES_PER_ELEMENT,(d0+1)*H0/p0.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,d0,p0.width,p0.height,1,G0,E0)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,p0.width,p0.height,r0.depth,G0,p0.data)}else e.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Z,u0,p0.width,p0.height,r0.depth,0,p0.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else t0?M&&e.texSubImage3D(t.TEXTURE_2D_ARRAY,Z,0,0,0,p0.width,p0.height,r0.depth,G0,X0,p0.data):e.texImage3D(t.TEXTURE_2D_ARRAY,Z,u0,p0.width,p0.height,r0.depth,0,G0,X0,p0.data)}else{t0&&L0&&e.texStorage2D(t.TEXTURE_2D,n0,u0,w0[0].width,w0[0].height);for(let Z=0,i0=w0.length;Z<i0;Z++)p0=w0[Z],R.format!==xe?G0!==null?t0?M&&e.compressedTexSubImage2D(t.TEXTURE_2D,Z,0,0,p0.width,p0.height,G0,p0.data):e.compressedTexImage2D(t.TEXTURE_2D,Z,u0,p0.width,p0.height,0,p0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):t0?M&&e.texSubImage2D(t.TEXTURE_2D,Z,0,0,p0.width,p0.height,G0,X0,p0.data):e.texImage2D(t.TEXTURE_2D,Z,u0,p0.width,p0.height,0,G0,X0,p0.data)}else if(R.isDataArrayTexture)if(t0){if(L0&&e.texStorage3D(t.TEXTURE_2D_ARRAY,n0,u0,r0.width,r0.height,r0.depth),M)if(R.layerUpdates.size>0){let Z=JH(r0.width,r0.height,R.format,R.type);for(let i0 of R.layerUpdates){let H0=r0.data.subarray(i0*Z/r0.data.BYTES_PER_ELEMENT,(i0+1)*Z/r0.data.BYTES_PER_ELEMENT);e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,i0,r0.width,r0.height,1,G0,X0,H0)}R.clearLayerUpdates()}else e.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,r0.width,r0.height,r0.depth,G0,X0,r0.data)}else e.texImage3D(t.TEXTURE_2D_ARRAY,0,u0,r0.width,r0.height,r0.depth,0,G0,X0,r0.data);else if(R.isData3DTexture)t0?(L0&&e.texStorage3D(t.TEXTURE_3D,n0,u0,r0.width,r0.height,r0.depth),M&&e.texSubImage3D(t.TEXTURE_3D,0,0,0,0,r0.width,r0.height,r0.depth,G0,X0,r0.data)):e.texImage3D(t.TEXTURE_3D,0,u0,r0.width,r0.height,r0.depth,0,G0,X0,r0.data);else if(R.isFramebufferTexture){if(L0)if(t0)e.texStorage2D(t.TEXTURE_2D,n0,u0,r0.width,r0.height);else{let Z=r0.width,i0=r0.height;for(let H0=0;H0<n0;H0++)e.texImage2D(t.TEXTURE_2D,H0,u0,Z,i0,0,G0,X0,null),Z>>=1,i0>>=1}}else if(w0.length>0){if(t0&&L0){let Z=B0(w0[0]);e.texStorage2D(t.TEXTURE_2D,n0,u0,Z.width,Z.height)}for(let Z=0,i0=w0.length;Z<i0;Z++)p0=w0[Z],t0?M&&e.texSubImage2D(t.TEXTURE_2D,Z,0,0,G0,X0,p0):e.texImage2D(t.TEXTURE_2D,Z,u0,G0,X0,p0);R.generateMipmaps=!1}else if(t0){if(L0){let Z=B0(r0);e.texStorage2D(t.TEXTURE_2D,n0,u0,Z.width,Z.height)}M&&e.texSubImage2D(t.TEXTURE_2D,0,0,0,G0,X0,r0)}else e.texImage2D(t.TEXTURE_2D,0,u0,G0,X0,r0);A(R)&&l(a0),R0.__version=z.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function e0(L,R,V){if(R.image.length!==6)return;let a0=S0(L,R),s0=R.source;e.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+V);let z=$.get(s0);if(s0.version!==z.__version||a0===!0){e.activeTexture(t.TEXTURE0+V);let R0=cU.getPrimaries(cU.workingColorSpace),T0=R.colorSpace===S$?null:cU.getPrimaries(R.colorSpace),D0=R.colorSpace===S$||R0===T0?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,D0);let Z0=R.isCompressedTexture||R.image[0].isCompressedTexture,r0=R.image[0]&&R.image[0].isDataTexture,G0=[];for(let i0=0;i0<6;i0++)!Z0&&!r0?G0[i0]=T(R.image[i0],!0,i.maxCubemapSize):G0[i0]=r0?R.image[i0].image:R.image[i0],G0[i0]=C0(R,G0[i0]);let X0=G0[0],u0=a.convert(R.format,R.colorSpace),p0=a.convert(R.type),w0=D(R.internalFormat,u0,p0,R.colorSpace),t0=R.isVideoTexture!==!0,L0=z.__version===void 0||a0===!0,M=s0.dataReady,n0=m(R,X0);I0(t.TEXTURE_CUBE_MAP,R);let Z;if(Z0){t0&&L0&&e.texStorage2D(t.TEXTURE_CUBE_MAP,n0,w0,X0.width,X0.height);for(let i0=0;i0<6;i0++){Z=G0[i0].mipmaps;for(let H0=0;H0<Z.length;H0++){let d0=Z[H0];R.format!==xe?u0!==null?t0?M&&e.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0,0,0,d0.width,d0.height,u0,d0.data):e.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0,w0,d0.width,d0.height,0,d0.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):t0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0,0,0,d0.width,d0.height,u0,p0,d0.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0,w0,d0.width,d0.height,0,u0,p0,d0.data)}}}else{if(Z=R.mipmaps,t0&&L0){Z.length>0&&n0++;let i0=B0(G0[0]);e.texStorage2D(t.TEXTURE_CUBE_MAP,n0,w0,i0.width,i0.height)}for(let i0=0;i0<6;i0++)if(r0){t0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,0,0,G0[i0].width,G0[i0].height,u0,p0,G0[i0].data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,w0,G0[i0].width,G0[i0].height,0,u0,p0,G0[i0].data);for(let H0=0;H0<Z.length;H0++){let E0=Z[H0].image[i0].image;t0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0+1,0,0,E0.width,E0.height,u0,p0,E0.data):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0+1,w0,E0.width,E0.height,0,u0,p0,E0.data)}}else{t0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,0,0,u0,p0,G0[i0]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,0,w0,u0,p0,G0[i0]);for(let H0=0;H0<Z.length;H0++){let d0=Z[H0];t0?M&&e.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0+1,0,0,u0,p0,d0.image[i0]):e.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+i0,H0+1,w0,u0,p0,d0.image[i0])}}}A(R)&&l(t.TEXTURE_CUBE_MAP),z.__version=s0.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function U0(L,R,V,a0,s0,z){let R0=a.convert(V.format,V.colorSpace),T0=a.convert(V.type),D0=D(V.internalFormat,R0,T0,V.colorSpace),Z0=$.get(R),r0=$.get(V);if(r0.__renderTarget=R,!Z0.__hasExternalTextures){let G0=Math.max(1,R.width>>z),X0=Math.max(1,R.height>>z);s0===t.TEXTURE_3D||s0===t.TEXTURE_2D_ARRAY?e.texImage3D(s0,z,D0,G0,X0,R.depth,0,R0,T0,null):e.texImage2D(s0,z,D0,G0,X0,0,R0,T0,null)}e.bindFramebuffer(t.FRAMEBUFFER,L),m0(R)?_.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,a0,s0,r0.__webglTexture,0,_0(R)):(s0===t.TEXTURE_2D||s0>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&s0<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,a0,s0,r0.__webglTexture,z),e.bindFramebuffer(t.FRAMEBUFFER,null)}function g(L,R,V){if(t.bindRenderbuffer(t.RENDERBUFFER,L),R.depthBuffer){let a0=R.depthTexture,s0=a0&&a0.isDepthTexture?a0.type:null,z=b(R.stencilBuffer,s0),R0=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,T0=_0(R);m0(R)?_.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,T0,z,R.width,R.height):V?t.renderbufferStorageMultisample(t.RENDERBUFFER,T0,z,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,z,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,R0,t.RENDERBUFFER,L)}else{let a0=R.textures;for(let s0=0;s0<a0.length;s0++){let z=a0[s0],R0=a.convert(z.format,z.colorSpace),T0=a.convert(z.type),D0=D(z.internalFormat,R0,T0,z.colorSpace),Z0=_0(R);V&&m0(R)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Z0,D0,R.width,R.height):m0(R)?_.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Z0,D0,R.width,R.height):t.renderbufferStorage(t.RENDERBUFFER,D0,R.width,R.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function E(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(t.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let a0=$.get(R.depthTexture);a0.__renderTarget=R,(!a0.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Q(R.depthTexture,0);let s0=a0.__webglTexture,z=_0(R);if(R.depthTexture.format===Vi)m0(R)?_.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s0,0,z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,s0,0);else if(R.depthTexture.format===yi)m0(R)?_.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s0,0,z):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,s0,0);else throw new Error("Unknown depthTexture format")}function w(L){let R=$.get(L),V=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let a0=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),a0){let s0=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,a0.removeEventListener("dispose",s0)};a0.addEventListener("dispose",s0),R.__depthDisposeCallback=s0}R.__boundDepthTexture=a0}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");E(R.__webglFramebuffer,L)}else if(V){R.__webglDepthbuffer=[];for(let a0=0;a0<6;a0++)if(e.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer[a0]),R.__webglDepthbuffer[a0]===void 0)R.__webglDepthbuffer[a0]=t.createRenderbuffer(),g(R.__webglDepthbuffer[a0],L,!1);else{let s0=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,z=R.__webglDepthbuffer[a0];t.bindRenderbuffer(t.RENDERBUFFER,z),t.framebufferRenderbuffer(t.FRAMEBUFFER,s0,t.RENDERBUFFER,z)}}else if(e.bindFramebuffer(t.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=t.createRenderbuffer(),g(R.__webglDepthbuffer,L,!1);else{let a0=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,s0=R.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,s0),t.framebufferRenderbuffer(t.FRAMEBUFFER,a0,t.RENDERBUFFER,s0)}e.bindFramebuffer(t.FRAMEBUFFER,null)}function c0(L,R,V){let a0=$.get(L);R!==void 0&&U0(a0.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),V!==void 0&&w(L)}function o0(L){let R=L.texture,V=$.get(L),a0=$.get(R);L.addEventListener("dispose",K);let s0=L.textures,z=L.isWebGLCubeRenderTarget===!0,R0=s0.length>1;if(R0||(a0.__webglTexture===void 0&&(a0.__webglTexture=t.createTexture()),a0.__version=R.version,s.memory.textures++),z){V.__webglFramebuffer=[];for(let T0=0;T0<6;T0++)if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer[T0]=[];for(let D0=0;D0<R.mipmaps.length;D0++)V.__webglFramebuffer[T0][D0]=t.createFramebuffer()}else V.__webglFramebuffer[T0]=t.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){V.__webglFramebuffer=[];for(let T0=0;T0<R.mipmaps.length;T0++)V.__webglFramebuffer[T0]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(R0)for(let T0=0,D0=s0.length;T0<D0;T0++){let Z0=$.get(s0[T0]);Z0.__webglTexture===void 0&&(Z0.__webglTexture=t.createTexture(),s.memory.textures++)}if(L.samples>0&&m0(L)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let T0=0;T0<s0.length;T0++){let D0=s0[T0];V.__webglColorRenderbuffer[T0]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[T0]);let Z0=a.convert(D0.format,D0.colorSpace),r0=a.convert(D0.type),G0=D(D0.internalFormat,Z0,r0,D0.colorSpace,L.isXRRenderTarget===!0),X0=_0(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,X0,G0,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+T0,t.RENDERBUFFER,V.__webglColorRenderbuffer[T0])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=t.createRenderbuffer(),g(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(t.FRAMEBUFFER,null)}}if(z){e.bindTexture(t.TEXTURE_CUBE_MAP,a0.__webglTexture),I0(t.TEXTURE_CUBE_MAP,R);for(let T0=0;T0<6;T0++)if(R.mipmaps&&R.mipmaps.length>0)for(let D0=0;D0<R.mipmaps.length;D0++)U0(V.__webglFramebuffer[T0][D0],L,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+T0,D0);else U0(V.__webglFramebuffer[T0],L,R,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+T0,0);A(R)&&l(t.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(R0){for(let T0=0,D0=s0.length;T0<D0;T0++){let Z0=s0[T0],r0=$.get(Z0);e.bindTexture(t.TEXTURE_2D,r0.__webglTexture),I0(t.TEXTURE_2D,Z0),U0(V.__webglFramebuffer,L,Z0,t.COLOR_ATTACHMENT0+T0,t.TEXTURE_2D,0),A(Z0)&&l(t.TEXTURE_2D)}e.unbindTexture()}else{let T0=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(T0=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),e.bindTexture(T0,a0.__webglTexture),I0(T0,R),R.mipmaps&&R.mipmaps.length>0)for(let D0=0;D0<R.mipmaps.length;D0++)U0(V.__webglFramebuffer[D0],L,R,t.COLOR_ATTACHMENT0,T0,D0);else U0(V.__webglFramebuffer,L,R,t.COLOR_ATTACHMENT0,T0,0);A(R)&&l(T0),e.unbindTexture()}L.depthBuffer&&w(L)}function h0(L){let R=L.textures;for(let V=0,a0=R.length;V<a0;V++){let s0=R[V];if(A(s0)){let z=P(L),R0=$.get(s0).__webglTexture;e.bindTexture(z,R0),l(z),e.unbindTexture()}}}let A0=[],C=[];function k0(L){if(L.samples>0){if(m0(L)===!1){let R=L.textures,V=L.width,a0=L.height,s0=t.COLOR_BUFFER_BIT,z=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,R0=$.get(L),T0=R.length>1;if(T0)for(let D0=0;D0<R.length;D0++)e.bindFramebuffer(t.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+D0,t.RENDERBUFFER,null),e.bindFramebuffer(t.FRAMEBUFFER,R0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+D0,t.TEXTURE_2D,null,0);e.bindFramebuffer(t.READ_FRAMEBUFFER,R0.__webglMultisampledFramebuffer),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,R0.__webglFramebuffer);for(let D0=0;D0<R.length;D0++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(s0|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(s0|=t.STENCIL_BUFFER_BIT)),T0){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,R0.__webglColorRenderbuffer[D0]);let Z0=$.get(R[D0]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Z0,0)}t.blitFramebuffer(0,0,V,a0,0,0,V,a0,s0,t.NEAREST),c===!0&&(A0.length=0,C.length=0,A0.push(t.COLOR_ATTACHMENT0+D0),L.depthBuffer&&L.resolveDepthBuffer===!1&&(A0.push(z),C.push(z),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,C)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,A0))}if(e.bindFramebuffer(t.READ_FRAMEBUFFER,null),e.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),T0)for(let D0=0;D0<R.length;D0++){e.bindFramebuffer(t.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+D0,t.RENDERBUFFER,R0.__webglColorRenderbuffer[D0]);let Z0=$.get(R[D0]).__webglTexture;e.bindFramebuffer(t.FRAMEBUFFER,R0.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+D0,t.TEXTURE_2D,Z0,0)}e.bindFramebuffer(t.DRAW_FRAMEBUFFER,R0.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let R=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[R])}}}function _0(L){return Math.min(i.maxSamples,L.samples)}function m0(L){let R=$.get(L);return L.samples>0&&U.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function P0(L){let R=s.render.frame;o.get(L)!==R&&(o.set(L,R),L.update())}function C0(L,R){let V=L.colorSpace,a0=L.format,s0=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==oe&&V!==S$&&(cU.getTransfer(V)===BU?(a0!==xe||s0!==Ne)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),R}function B0(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(n.width=L.naturalWidth||L.width,n.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(n.width=L.displayWidth,n.height=L.displayHeight):(n.width=L.width,n.height=L.height),n}this.allocateTextureUnit=X,this.resetTextureUnits=G,this.setTexture2D=Q,this.setTexture2DArray=F,this.setTexture3D=J,this.setTextureCube=k,this.rebindTextures=c0,this.setupRenderTarget=o0,this.updateRenderTargetMipmap=h0,this.updateMultisampleRenderTarget=k0,this.setupDepthRenderbuffer=w,this.setupFrameBufferTexture=U0,this.useMultisampledRTT=m0}function SD(t,U){function e($,i=S$){let a,s=cU.getTransfer(i);if($===Ne)return t.UNSIGNED_BYTE;if($===zo)return t.UNSIGNED_SHORT_4_4_4_4;if($===Ur)return t.UNSIGNED_SHORT_5_5_5_1;if($===ll)return t.UNSIGNED_INT_5_9_9_9_REV;if($===dl)return t.BYTE;if($===Hl)return t.SHORT;if($===va)return t.UNSIGNED_SHORT;if($===vo)return t.INT;if($===ti)return t.UNSIGNED_INT;if($===dt)return t.FLOAT;if($===oi)return t.HALF_FLOAT;if($===hl)return t.ALPHA;if($===Al)return t.RGB;if($===xe)return t.RGBA;if($===Tl)return t.LUMINANCE;if($===bl)return t.LUMINANCE_ALPHA;if($===Vi)return t.DEPTH_COMPONENT;if($===yi)return t.DEPTH_STENCIL;if($===hs)return t.RED;if($===er)return t.RED_INTEGER;if($===Il)return t.RG;if($===tr)return t.RG_INTEGER;if($===$r)return t.RGBA_INTEGER;if($===I_||$===P_||$===D_||$===B_)if(s===BU)if(a=U.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if($===I_)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if($===P_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if($===D_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if($===B_)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=U.get("WEBGL_compressed_texture_s3tc"),a!==null){if($===I_)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if($===P_)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if($===D_)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if($===B_)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if($===gn||$===Qn||$===Mn||$===En)if(a=U.get("WEBGL_compressed_texture_pvrtc"),a!==null){if($===gn)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if($===Qn)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if($===Mn)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if($===En)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if($===Wn||$===Vn||$===qn)if(a=U.get("WEBGL_compressed_texture_etc"),a!==null){if($===Wn||$===Vn)return s===BU?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if($===qn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if($===jn||$===wn||$===Zn||$===Yn||$===Nn||$===yn||$===vn||$===zn||$===Uo||$===eo||$===to||$===$o||$===io||$===ao)if(a=U.get("WEBGL_compressed_texture_astc"),a!==null){if($===jn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if($===wn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if($===Zn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if($===Yn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if($===Nn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if($===yn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if($===vn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if($===zn)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if($===Uo)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if($===eo)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if($===to)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if($===$o)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if($===io)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if($===ao)return s===BU?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if($===p_||$===so||$===_o)if(a=U.get("EXT_texture_compression_bptc"),a!==null){if($===p_)return s===BU?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if($===so)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if($===_o)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if($===Pl||$===co||$===no||$===oo)if(a=U.get("EXT_texture_compression_rgtc"),a!==null){if($===p_)return a.COMPRESSED_RED_RGTC1_EXT;if($===co)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if($===no)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if($===oo)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return $===Ni?t.UNSIGNED_INT_24_8:t[$]!==void 0?t[$]:null}return{convert:e}}var Oo=class extends YU{constructor(U=[]){super(),this.isArrayCamera=!0,this.cameras=U}},FU=class extends HU{constructor(){super(),this.isGroup=!0,this.type="Group"}},RD={type:"move"},Za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new FU,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new FU,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new u,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new u),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new FU,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new u,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new u),this._grip}dispatchEvent(U){return this._targetRay!==null&&this._targetRay.dispatchEvent(U),this._grip!==null&&this._grip.dispatchEvent(U),this._hand!==null&&this._hand.dispatchEvent(U),this}connect(U){if(U&&U.hand){let e=this._hand;if(e)for(let $ of U.hand.values())this._getHandJoint(e,$)}return this.dispatchEvent({type:"connected",data:U}),this}disconnect(U){return this.dispatchEvent({type:"disconnected",data:U}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(U,e,$){let i=null,a=null,s=null,_=this._targetRay,c=this._grip,n=this._hand;if(U&&e.session.visibilityState!=="visible-blurred"){if(n&&U.hand){s=!0;for(let T of U.hand.values()){let A=e.getJointPose(T,$),l=this._getHandJoint(n,T);A!==null&&(l.matrix.fromArray(A.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=A.radius),l.visible=A!==null}let o=n.joints["index-finger-tip"],d=n.joints["thumb-tip"],H=o.position.distanceTo(d.position),r=.02,h=.005;n.inputState.pinching&&H>r+h?(n.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:U.handedness,target:this})):!n.inputState.pinching&&H<=r-h&&(n.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:U.handedness,target:this}))}else c!==null&&U.gripSpace&&(a=e.getPose(U.gripSpace,$),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));_!==null&&(i=e.getPose(U.targetRaySpace,$),i===null&&a!==null&&(i=a),i!==null&&(_.matrix.fromArray(i.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,i.linearVelocity?(_.hasLinearVelocity=!0,_.linearVelocity.copy(i.linearVelocity)):_.hasLinearVelocity=!1,i.angularVelocity?(_.hasAngularVelocity=!0,_.angularVelocity.copy(i.angularVelocity)):_.hasAngularVelocity=!1,this.dispatchEvent(RD)))}return _!==null&&(_.visible=i!==null),c!==null&&(c.visible=a!==null),n!==null&&(n.visible=s!==null),this}_getHandJoint(U,e){if(U.joints[e.jointName]===void 0){let $=new FU;$.matrixAutoUpdate=!1,$.visible=!1,U.joints[e.jointName]=$,U.add($)}return U.joints[e.jointName]}},GD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XD=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(U,e,$){if(this.texture===null){let i=new te,a=U.properties.get(i);a.__webglTexture=e.texture,(e.depthNear!=$.depthNear||e.depthFar!=$.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(U){if(this.texture!==null&&this.mesh===null){let e=U.cameras[0].viewport,$=new EU({vertexShader:GD,fragmentShader:XD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Y0(new Le(20,20),$)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mo=class extends x${constructor(U,e){super();let $=this,i=null,a=1,s=null,_="local-floor",c=1,n=null,o=null,d=null,H=null,r=null,h=null,T=new Ko,A=e.getContextAttributes(),l=null,P=null,D=[],b=[],m=new K0,O=null,K=new YU;K.viewport=new sU;let I=new YU;I.viewport=new sU;let p=[K,I],B=new Oo,S=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let e0=D[N];return e0===void 0&&(e0=new Za,D[N]=e0),e0.getTargetRaySpace()},this.getControllerGrip=function(N){let e0=D[N];return e0===void 0&&(e0=new Za,D[N]=e0),e0.getGripSpace()},this.getHand=function(N){let e0=D[N];return e0===void 0&&(e0=new Za,D[N]=e0),e0.getHandSpace()};function X(N){let e0=b.indexOf(N.inputSource);if(e0===-1)return;let U0=D[e0];U0!==void 0&&(U0.update(N.inputSource,N.frame,n||s),U0.dispatchEvent({type:N.type,data:N.inputSource}))}function f(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",f),i.removeEventListener("inputsourceschange",Q);for(let N=0;N<D.length;N++){let e0=b[N];e0!==null&&(b[N]=null,D[N].disconnect(e0))}S=null,G=null,T.reset(),U.setRenderTarget(l),r=null,H=null,d=null,i=null,P=null,S0.stop(),$.isPresenting=!1,U.setPixelRatio(O),U.setSize(m.width,m.height,!1),$.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){a=N,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){_=N,$.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return n||s},this.setReferenceSpace=function(N){n=N},this.getBaseLayer=function(){return H!==null?H:r},this.getBinding=function(){return d},this.getFrame=function(){return h},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(l=U.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",f),i.addEventListener("inputsourceschange",Q),A.xrCompatible!==!0&&await e.makeXRCompatible(),O=U.getPixelRatio(),U.getSize(m),i.renderState.layers===void 0){let e0={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:a};r=new XRWebGLLayer(i,e,e0),i.updateRenderState({baseLayer:r}),U.setPixelRatio(1),U.setSize(r.framebufferWidth,r.framebufferHeight,!1),P=new lt(r.framebufferWidth,r.framebufferHeight,{format:xe,type:Ne,colorSpace:U.outputColorSpace,stencilBuffer:A.stencil})}else{let e0=null,U0=null,g=null;A.depth&&(g=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,e0=A.stencil?yi:Vi,U0=A.stencil?Ni:ti);let E={colorFormat:e.RGBA8,depthFormat:g,scaleFactor:a};d=new XRWebGLBinding(i,e),H=d.createProjectionLayer(E),i.updateRenderState({layers:[H]}),U.setPixelRatio(1),U.setSize(H.textureWidth,H.textureHeight,!1),P=new lt(H.textureWidth,H.textureHeight,{format:xe,type:Ne,depthTexture:new ta(H.textureWidth,H.textureHeight,U0,void 0,void 0,void 0,void 0,void 0,void 0,e0),stencilBuffer:A.stencil,colorSpace:U.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:H.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(c),n=null,s=await i.requestReferenceSpace(_),S0.setContext(i),S0.start(),$.isPresenting=!0,$.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function Q(N){for(let e0=0;e0<N.removed.length;e0++){let U0=N.removed[e0],g=b.indexOf(U0);g>=0&&(b[g]=null,D[g].disconnect(U0))}for(let e0=0;e0<N.added.length;e0++){let U0=N.added[e0],g=b.indexOf(U0);if(g===-1){for(let w=0;w<D.length;w++)if(w>=b.length){b.push(U0),g=w;break}else if(b[w]===null){b[w]=U0,g=w;break}if(g===-1)break}let E=D[g];E&&E.connect(U0)}}let F=new u,J=new u;function k(N,e0,U0){F.setFromMatrixPosition(e0.matrixWorld),J.setFromMatrixPosition(U0.matrixWorld);let g=F.distanceTo(J),E=e0.projectionMatrix.elements,w=U0.projectionMatrix.elements,c0=E[14]/(E[10]-1),o0=E[14]/(E[10]+1),h0=(E[9]+1)/E[5],A0=(E[9]-1)/E[5],C=(E[8]-1)/E[0],k0=(w[8]+1)/w[0],_0=c0*C,m0=c0*k0,P0=g/(-C+k0),C0=P0*-C;if(e0.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(C0),N.translateZ(P0),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),E[10]===-1)N.projectionMatrix.copy(e0.projectionMatrix),N.projectionMatrixInverse.copy(e0.projectionMatrixInverse);else{let B0=c0+P0,L=o0+P0,R=_0-C0,V=m0+(g-C0),a0=h0*o0/L*B0,s0=A0*o0/L*B0;N.projectionMatrix.makePerspective(R,V,a0,s0,B0,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Y(N,e0){e0===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(e0.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let e0=N.near,U0=N.far;T.texture!==null&&(T.depthNear>0&&(e0=T.depthNear),T.depthFar>0&&(U0=T.depthFar)),B.near=I.near=K.near=e0,B.far=I.far=K.far=U0,(S!==B.near||G!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),S=B.near,G=B.far),K.layers.mask=N.layers.mask|2,I.layers.mask=N.layers.mask|4,B.layers.mask=K.layers.mask|I.layers.mask;let g=N.parent,E=B.cameras;Y(B,g);for(let w=0;w<E.length;w++)Y(E[w],g);E.length===2?k(B,K,I):B.projectionMatrix.copy(K.projectionMatrix),j(N,B,g)};function j(N,e0,U0){U0===null?N.matrix.copy(e0.matrixWorld):(N.matrix.copy(U0.matrixWorld),N.matrix.invert(),N.matrix.multiply(e0.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(e0.projectionMatrix),N.projectionMatrixInverse.copy(e0.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ua*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(H===null&&r===null))return c},this.setFoveation=function(N){c=N,H!==null&&(H.fixedFoveation=N),r!==null&&r.fixedFoveation!==void 0&&(r.fixedFoveation=N)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(B)};let $0=null;function I0(N,e0){if(o=e0.getViewerPose(n||s),h=e0,o!==null){let U0=o.views;r!==null&&(U.setRenderTargetFramebuffer(P,r.framebuffer),U.setRenderTarget(P));let g=!1;U0.length!==B.cameras.length&&(B.cameras.length=0,g=!0);for(let w=0;w<U0.length;w++){let c0=U0[w],o0=null;if(r!==null)o0=r.getViewport(c0);else{let A0=d.getViewSubImage(H,c0);o0=A0.viewport,w===0&&(U.setRenderTargetTextures(P,A0.colorTexture,H.ignoreDepthValues?void 0:A0.depthStencilTexture),U.setRenderTarget(P))}let h0=p[w];h0===void 0&&(h0=new YU,h0.layers.enable(w),h0.viewport=new sU,p[w]=h0),h0.matrix.fromArray(c0.transform.matrix),h0.matrix.decompose(h0.position,h0.quaternion,h0.scale),h0.projectionMatrix.fromArray(c0.projectionMatrix),h0.projectionMatrixInverse.copy(h0.projectionMatrix).invert(),h0.viewport.set(o0.x,o0.y,o0.width,o0.height),w===0&&(B.matrix.copy(h0.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),g===!0&&B.cameras.push(h0)}let E=i.enabledFeatures;if(E&&E.includes("depth-sensing")){let w=d.getDepthInformation(U0[0]);w&&w.isValid&&w.texture&&T.init(U,w,i.renderState)}}for(let U0=0;U0<D.length;U0++){let g=b[U0],E=D[U0];g!==null&&E!==void 0&&E.update(g,e0,n||s)}$0&&$0(N,e0),e0.detectedPlanes&&$.dispatchEvent({type:"planesdetected",data:e0}),h=null}let S0=new ml;S0.setAnimationLoop(I0),this.setAnimationLoop=function(N){$0=N},this.dispose=function(){}}},v$=new ve,xD=new N0;function fD(t,U){function e(A,l){A.matrixAutoUpdate===!0&&A.updateMatrix(),l.value.copy(A.matrix)}function $(A,l){l.color.getRGB(A.fogColor.value,Kl(t)),l.isFog?(A.fogNear.value=l.near,A.fogFar.value=l.far):l.isFogExp2&&(A.fogDensity.value=l.density)}function i(A,l,P,D,b){l.isMeshBasicMaterial||l.isMeshLambertMaterial?a(A,l):l.isMeshToonMaterial?(a(A,l),d(A,l)):l.isMeshPhongMaterial?(a(A,l),o(A,l)):l.isMeshStandardMaterial?(a(A,l),H(A,l),l.isMeshPhysicalMaterial&&r(A,l,b)):l.isMeshMatcapMaterial?(a(A,l),h(A,l)):l.isMeshDepthMaterial?a(A,l):l.isMeshDistanceMaterial?(a(A,l),T(A,l)):l.isMeshNormalMaterial?a(A,l):l.isLineBasicMaterial?(s(A,l),l.isLineDashedMaterial&&_(A,l)):l.isPointsMaterial?c(A,l,P,D):l.isSpriteMaterial?n(A,l):l.isShadowMaterial?(A.color.value.copy(l.color),A.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(A,l){A.opacity.value=l.opacity,l.color&&A.diffuse.value.copy(l.color),l.emissive&&A.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(A.map.value=l.map,e(l.map,A.mapTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.bumpMap&&(A.bumpMap.value=l.bumpMap,e(l.bumpMap,A.bumpMapTransform),A.bumpScale.value=l.bumpScale,l.side===fe&&(A.bumpScale.value*=-1)),l.normalMap&&(A.normalMap.value=l.normalMap,e(l.normalMap,A.normalMapTransform),A.normalScale.value.copy(l.normalScale),l.side===fe&&A.normalScale.value.negate()),l.displacementMap&&(A.displacementMap.value=l.displacementMap,e(l.displacementMap,A.displacementMapTransform),A.displacementScale.value=l.displacementScale,A.displacementBias.value=l.displacementBias),l.emissiveMap&&(A.emissiveMap.value=l.emissiveMap,e(l.emissiveMap,A.emissiveMapTransform)),l.specularMap&&(A.specularMap.value=l.specularMap,e(l.specularMap,A.specularMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest);let P=U.get(l),D=P.envMap,b=P.envMapRotation;D&&(A.envMap.value=D,v$.copy(b),v$.x*=-1,v$.y*=-1,v$.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(v$.y*=-1,v$.z*=-1),A.envMapRotation.value.setFromMatrix4(xD.makeRotationFromEuler(v$)),A.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,A.reflectivity.value=l.reflectivity,A.ior.value=l.ior,A.refractionRatio.value=l.refractionRatio),l.lightMap&&(A.lightMap.value=l.lightMap,A.lightMapIntensity.value=l.lightMapIntensity,e(l.lightMap,A.lightMapTransform)),l.aoMap&&(A.aoMap.value=l.aoMap,A.aoMapIntensity.value=l.aoMapIntensity,e(l.aoMap,A.aoMapTransform))}function s(A,l){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,l.map&&(A.map.value=l.map,e(l.map,A.mapTransform))}function _(A,l){A.dashSize.value=l.dashSize,A.totalSize.value=l.dashSize+l.gapSize,A.scale.value=l.scale}function c(A,l,P,D){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,A.size.value=l.size*P,A.scale.value=D*.5,l.map&&(A.map.value=l.map,e(l.map,A.uvTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest)}function n(A,l){A.diffuse.value.copy(l.color),A.opacity.value=l.opacity,A.rotation.value=l.rotation,l.map&&(A.map.value=l.map,e(l.map,A.mapTransform)),l.alphaMap&&(A.alphaMap.value=l.alphaMap,e(l.alphaMap,A.alphaMapTransform)),l.alphaTest>0&&(A.alphaTest.value=l.alphaTest)}function o(A,l){A.specular.value.copy(l.specular),A.shininess.value=Math.max(l.shininess,1e-4)}function d(A,l){l.gradientMap&&(A.gradientMap.value=l.gradientMap)}function H(A,l){A.metalness.value=l.metalness,l.metalnessMap&&(A.metalnessMap.value=l.metalnessMap,e(l.metalnessMap,A.metalnessMapTransform)),A.roughness.value=l.roughness,l.roughnessMap&&(A.roughnessMap.value=l.roughnessMap,e(l.roughnessMap,A.roughnessMapTransform)),l.envMap&&(A.envMapIntensity.value=l.envMapIntensity)}function r(A,l,P){A.ior.value=l.ior,l.sheen>0&&(A.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),A.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(A.sheenColorMap.value=l.sheenColorMap,e(l.sheenColorMap,A.sheenColorMapTransform)),l.sheenRoughnessMap&&(A.sheenRoughnessMap.value=l.sheenRoughnessMap,e(l.sheenRoughnessMap,A.sheenRoughnessMapTransform))),l.clearcoat>0&&(A.clearcoat.value=l.clearcoat,A.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(A.clearcoatMap.value=l.clearcoatMap,e(l.clearcoatMap,A.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(A.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,e(l.clearcoatRoughnessMap,A.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(A.clearcoatNormalMap.value=l.clearcoatNormalMap,e(l.clearcoatNormalMap,A.clearcoatNormalMapTransform),A.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===fe&&A.clearcoatNormalScale.value.negate())),l.dispersion>0&&(A.dispersion.value=l.dispersion),l.iridescence>0&&(A.iridescence.value=l.iridescence,A.iridescenceIOR.value=l.iridescenceIOR,A.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],A.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(A.iridescenceMap.value=l.iridescenceMap,e(l.iridescenceMap,A.iridescenceMapTransform)),l.iridescenceThicknessMap&&(A.iridescenceThicknessMap.value=l.iridescenceThicknessMap,e(l.iridescenceThicknessMap,A.iridescenceThicknessMapTransform))),l.transmission>0&&(A.transmission.value=l.transmission,A.transmissionSamplerMap.value=P.texture,A.transmissionSamplerSize.value.set(P.width,P.height),l.transmissionMap&&(A.transmissionMap.value=l.transmissionMap,e(l.transmissionMap,A.transmissionMapTransform)),A.thickness.value=l.thickness,l.thicknessMap&&(A.thicknessMap.value=l.thicknessMap,e(l.thicknessMap,A.thicknessMapTransform)),A.attenuationDistance.value=l.attenuationDistance,A.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(A.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(A.anisotropyMap.value=l.anisotropyMap,e(l.anisotropyMap,A.anisotropyMapTransform))),A.specularIntensity.value=l.specularIntensity,A.specularColor.value.copy(l.specularColor),l.specularColorMap&&(A.specularColorMap.value=l.specularColorMap,e(l.specularColorMap,A.specularColorMapTransform)),l.specularIntensityMap&&(A.specularIntensityMap.value=l.specularIntensityMap,e(l.specularIntensityMap,A.specularIntensityMapTransform))}function h(A,l){l.matcap&&(A.matcap.value=l.matcap)}function T(A,l){let P=U.get(l).light;A.referencePosition.value.setFromMatrixPosition(P.matrixWorld),A.nearDistance.value=P.shadow.camera.near,A.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:$,refreshMaterialUniforms:i}}function LD(t,U,e,$){let i={},a={},s=[],_=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(P,D){let b=D.program;$.uniformBlockBinding(P,b)}function n(P,D){let b=i[P.id];b===void 0&&(h(P),b=o(P),i[P.id]=b,P.addEventListener("dispose",A));let m=D.program;$.updateUBOMapping(P,m);let O=U.render.frame;a[P.id]!==O&&(H(P),a[P.id]=O)}function o(P){let D=d();P.__bindingPointIndex=D;let b=t.createBuffer(),m=P.__size,O=P.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,m,O),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,D,b),b}function d(){for(let P=0;P<_;P++)if(s.indexOf(P)===-1)return s.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function H(P){let D=i[P.id],b=P.uniforms,m=P.__cache;t.bindBuffer(t.UNIFORM_BUFFER,D);for(let O=0,K=b.length;O<K;O++){let I=Array.isArray(b[O])?b[O]:[b[O]];for(let p=0,B=I.length;p<B;p++){let S=I[p];if(r(S,O,p,m)===!0){let G=S.__offset,X=Array.isArray(S.value)?S.value:[S.value],f=0;for(let Q=0;Q<X.length;Q++){let F=X[Q],J=T(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,t.bufferSubData(t.UNIFORM_BUFFER,G+f,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,f),f+=J.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,G,S.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function r(P,D,b,m){let O=P.value,K=D+"_"+b;if(m[K]===void 0)return typeof O=="number"||typeof O=="boolean"?m[K]=O:m[K]=O.clone(),!0;{let I=m[K];if(typeof O=="number"||typeof O=="boolean"){if(I!==O)return m[K]=O,!0}else if(I.equals(O)===!1)return I.copy(O),!0}return!1}function h(P){let D=P.uniforms,b=0,m=16;for(let K=0,I=D.length;K<I;K++){let p=Array.isArray(D[K])?D[K]:[D[K]];for(let B=0,S=p.length;B<S;B++){let G=p[B],X=Array.isArray(G.value)?G.value:[G.value];for(let f=0,Q=X.length;f<Q;f++){let F=X[f],J=T(F),k=b%m,Y=k%J.boundary,j=k+Y;b+=Y,j!==0&&m-j<J.storage&&(b+=m-j),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=b,b+=J.storage}}}let O=b%m;return O>0&&(b+=m-O),P.__size=b,P.__cache={},this}function T(P){let D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=48,D.storage=48):P.isMatrix4?(D.boundary=64,D.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),D}function A(P){let D=P.target;D.removeEventListener("dispose",A);let b=s.indexOf(D.__bindingPointIndex);s.splice(b,1),t.deleteBuffer(i[D.id]),delete i[D.id],delete a[D.id]}function l(){for(let P in i)t.deleteBuffer(i[P]);s=[],i={},a={}}return{bind:c,update:n,dispose:l}}var L_=class{constructor(U={}){let{canvas:e=CT(),context:$=null,depth:i=!0,stencil:a=!1,alpha:s=!1,antialias:_=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:n=!1,powerPreference:o="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:H=!1}=U;this.isWebGLRenderer=!0;let r;if($!==null){if(typeof WebGLRenderingContext<"u"&&$ instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");r=$.getContextAttributes().alpha}else r=s;let h=new Uint32Array(4),T=new Int32Array(4),A=null,l=null,P=[],D=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gU,this.toneMapping=X$,this.toneMappingExposure=1;let b=this,m=!1,O=0,K=0,I=null,p=-1,B=null,S=new sU,G=new sU,X=null,f=new f0(0),Q=0,F=e.width,J=e.height,k=1,Y=null,j=null,$0=new sU(0,0,F,J),I0=new sU(0,0,F,J),S0=!1,N=new ts,e0=!1,U0=!1,g=new N0,E=new N0,w=new u,c0=new sU,o0={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},h0=!1;function A0(){return I===null?k:1}let C=$;function k0(x,W){return e.getContext(x,W)}try{let x={alpha:!0,depth:i,stencil:a,antialias:_,premultipliedAlpha:c,preserveDrawingBuffer:n,powerPreference:o,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",i0,!1),e.addEventListener("webglcontextrestored",H0,!1),e.addEventListener("webglcontextcreationerror",d0,!1),C===null){let W="webgl2";if(C=k0(W,x),C===null)throw k0(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let _0,m0,P0,C0,B0,L,R,V,a0,s0,z,R0,T0,D0,Z0,r0,G0,X0,u0,p0,w0,t0,L0,M;function n0(){_0=new YI(C),_0.init(),t0=new SD(C,_0),m0=new WI(C,_0,U,t0),P0=new OD(C,_0),m0.reverseDepthBuffer&&H&&P0.buffers.depth.setReversed(!0),C0=new vI(C),B0=new rD,L=new mD(C,_0,P0,B0,m0,t0,C0),R=new qI(b),V=new ZI(b),a0=new a1(C),L0=new MI(C,a0),s0=new NI(C,a0,C0,L0),z=new UP(C,s0,a0,C0),u0=new zI(C,m0,L),r0=new VI(B0),R0=new oD(b,R,V,_0,m0,L0,r0),T0=new fD(b,B0),D0=new HD,Z0=new ID(_0),X0=new QI(b,R,V,P0,z,r,c),G0=new BD(b,z,m0),M=new LD(C,C0,m0,P0),p0=new EI(C,_0,C0),w0=new yI(C,_0,C0),C0.programs=R0.programs,b.capabilities=m0,b.extensions=_0,b.properties=B0,b.renderLists=D0,b.shadowMap=G0,b.state=P0,b.info=C0}n0();let Z=new mo(b,C);this.xr=Z,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let x=_0.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=_0.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(x){x!==void 0&&(k=x,this.setSize(F,J,!1))},this.getSize=function(x){return x.set(F,J)},this.setSize=function(x,W,y=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=x,J=W,e.width=Math.floor(x*k),e.height=Math.floor(W*k),y===!0&&(e.style.width=x+"px",e.style.height=W+"px"),this.setViewport(0,0,x,W)},this.getDrawingBufferSize=function(x){return x.set(F*k,J*k).floor()},this.setDrawingBufferSize=function(x,W,y){F=x,J=W,k=y,e.width=Math.floor(x*y),e.height=Math.floor(W*y),this.setViewport(0,0,x,W)},this.getCurrentViewport=function(x){return x.copy(S)},this.getViewport=function(x){return x.copy($0)},this.setViewport=function(x,W,y,v){x.isVector4?$0.set(x.x,x.y,x.z,x.w):$0.set(x,W,y,v),P0.viewport(S.copy($0).multiplyScalar(k).round())},this.getScissor=function(x){return x.copy(I0)},this.setScissor=function(x,W,y,v){x.isVector4?I0.set(x.x,x.y,x.z,x.w):I0.set(x,W,y,v),P0.scissor(G.copy(I0).multiplyScalar(k).round())},this.getScissorTest=function(){return S0},this.setScissorTest=function(x){P0.setScissorTest(S0=x)},this.setOpaqueSort=function(x){Y=x},this.setTransparentSort=function(x){j=x},this.getClearColor=function(x){return x.copy(X0.getClearColor())},this.setClearColor=function(){X0.setClearColor.apply(X0,arguments)},this.getClearAlpha=function(){return X0.getClearAlpha()},this.setClearAlpha=function(){X0.setClearAlpha.apply(X0,arguments)},this.clear=function(x=!0,W=!0,y=!0){let v=0;if(x){let q=!1;if(I!==null){let l0=I.texture.format;q=l0===$r||l0===tr||l0===er}if(q){let l0=I.texture.type,x0=l0===Ne||l0===ti||l0===va||l0===Ni||l0===zo||l0===Ur,g0=X0.getClearColor(),Q0=X0.getClearAlpha(),y0=g0.r,eU=g0.g,M0=g0.b;x0?(h[0]=y0,h[1]=eU,h[2]=M0,h[3]=Q0,C.clearBufferuiv(C.COLOR,0,h)):(T[0]=y0,T[1]=eU,T[2]=M0,T[3]=Q0,C.clearBufferiv(C.COLOR,0,T))}else v|=C.COLOR_BUFFER_BIT}W&&(v|=C.DEPTH_BUFFER_BIT),y&&(v|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(v)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",i0,!1),e.removeEventListener("webglcontextrestored",H0,!1),e.removeEventListener("webglcontextcreationerror",d0,!1),D0.dispose(),Z0.dispose(),B0.dispose(),R.dispose(),V.dispose(),z.dispose(),L0.dispose(),M.dispose(),R0.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ge),Z.removeEventListener("sessionend",Rt),VU.stop()};function i0(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),m=!0}function H0(){console.log("THREE.WebGLRenderer: Context Restored."),m=!1;let x=C0.autoReset,W=G0.enabled,y=G0.autoUpdate,v=G0.needsUpdate,q=G0.type;n0(),C0.autoReset=x,G0.enabled=W,G0.autoUpdate=y,G0.needsUpdate=v,G0.type=q}function d0(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function E0(x){let W=x.target;W.removeEventListener("dispose",E0),$U(W)}function $U(x){aU(x),B0.remove(x)}function aU(x){let W=B0.get(x).programs;W!==void 0&&(W.forEach(function(y){R0.releaseProgram(y)}),x.isShaderMaterial&&R0.releaseShaderCache(x))}this.renderBufferDirect=function(x,W,y,v,q,l0){W===null&&(W=o0);let x0=q.isMesh&&q.matrixWorld.determinant()<0,g0=be(x,W,y,v,q);P0.setMaterial(v,x0);let Q0=y.index,y0=1;if(v.wireframe===!0){if(Q0=s0.getWireframeAttribute(y),Q0===void 0)return;y0=2}let eU=y.drawRange,M0=y.attributes.position,dU=eU.start*y0,SU=(eU.start+eU.count)*y0;l0!==null&&(dU=Math.max(dU,l0.start*y0),SU=Math.min(SU,(l0.start+l0.count)*y0)),Q0!==null?(dU=Math.max(dU,0),SU=Math.min(SU,Q0.count)):M0!=null&&(dU=Math.max(dU,0),SU=Math.min(SU,M0.count));let XU=SU-dU;if(XU<0||XU===1/0)return;L0.setup(q,v,g0,y,Q0);let Xe,hU=p0;if(Q0!==null&&(Xe=a0.get(Q0),hU=w0,hU.setIndex(Xe)),q.isMesh)v.wireframe===!0?(P0.setLineWidth(v.wireframeLinewidth*A0()),hU.setMode(C.LINES)):hU.setMode(C.TRIANGLES);else if(q.isLine){let W0=v.linewidth;W0===void 0&&(W0=1),P0.setLineWidth(W0*A0()),q.isLineSegments?hU.setMode(C.LINES):q.isLineLoop?hU.setMode(C.LINE_LOOP):hU.setMode(C.LINE_STRIP)}else q.isPoints?hU.setMode(C.POINTS):q.isSprite&&hU.setMode(C.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)hU.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(_0.get("WEBGL_multi_draw"))hU.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let W0=q._multiDrawStarts,jt=q._multiDrawCounts,AU=q._multiDrawCount,_t=Q0?a0.get(Q0).bytesPerElement:1,Oi=B0.get(v).currentProgram.getUniforms();for(let Je=0;Je<AU;Je++)Oi.setValue(C,"_gl_DrawID",Je),hU.render(W0[Je]/_t,jt[Je])}else if(q.isInstancedMesh)hU.renderInstances(dU,XU,q.count);else if(y.isInstancedBufferGeometry){let W0=y._maxInstanceCount!==void 0?y._maxInstanceCount:1/0,jt=Math.min(y.instanceCount,W0);hU.renderInstances(dU,XU,jt)}else hU.render(dU,XU)};function j0(x,W,y){x.transparent===!0&&x.side===TU&&x.forceSinglePass===!1?(x.side=fe,x.needsUpdate=!0,fU(x,W,y),x.side=xt,x.needsUpdate=!0,fU(x,W,y),x.side=TU):fU(x,W,y)}this.compile=function(x,W,y=null){y===null&&(y=x),l=Z0.get(y),l.init(W),D.push(l),y.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),x!==y&&x.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(l.pushLight(q),q.castShadow&&l.pushShadow(q))}),l.setupLights();let v=new Set;return x.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let l0=q.material;if(l0)if(Array.isArray(l0))for(let x0=0;x0<l0.length;x0++){let g0=l0[x0];j0(g0,y,q),v.add(g0)}else j0(l0,y,q),v.add(l0)}),D.pop(),l=null,v},this.compileAsync=function(x,W,y=null){let v=this.compile(x,W,y);return new Promise(q=>{function l0(){if(v.forEach(function(x0){B0.get(x0).currentProgram.isReady()&&v.delete(x0)}),v.size===0){q(x);return}setTimeout(l0,10)}_0.get("KHR_parallel_shader_compile")!==null?l0():setTimeout(l0,10)})};let OU=null;function GU(x){OU&&OU(x)}function Ge(){VU.stop()}function Rt(){VU.start()}let VU=new ml;VU.setAnimationLoop(GU),typeof self<"u"&&VU.setContext(self),this.setAnimationLoop=function(x){OU=x,Z.setAnimationLoop(x),x===null?VU.stop():VU.start()},Z.addEventListener("sessionstart",Ge),Z.addEventListener("sessionend",Rt),this.render=function(x,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(m===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(W),W=Z.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,W,I),l=Z0.get(x,D.length),l.init(W),D.push(l),E.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),N.setFromProjectionMatrix(E),U0=this.localClippingEnabled,e0=r0.init(this.clippingPlanes,U0),A=D0.get(x,P.length),A.init(),P.push(A),Z.enabled===!0&&Z.isPresenting===!0){let l0=b.xr.getDepthSensingMesh();l0!==null&&Ce(l0,W,-1/0,b.sortObjects)}Ce(x,W,0,b.sortObjects),A.finish(),b.sortObjects===!0&&A.sort(Y,j),h0=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,h0&&X0.addToRenderList(A,x),this.info.render.frame++,e0===!0&&r0.beginShadows();let y=l.state.shadowsArray;G0.render(y,x,W),e0===!0&&r0.endShadows(),this.info.autoReset===!0&&this.info.reset();let v=A.opaque,q=A.transmissive;if(l.setupLights(),W.isArrayCamera){let l0=W.cameras;if(q.length>0)for(let x0=0,g0=l0.length;x0<g0;x0++){let Q0=l0[x0];nU(v,q,x,Q0)}h0&&X0.render(x);for(let x0=0,g0=l0.length;x0<g0;x0++){let Q0=l0[x0];b0(A,x,Q0,Q0.viewport)}}else q.length>0&&nU(v,q,x,W),h0&&X0.render(x),b0(A,x,W);I!==null&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),x.isScene===!0&&x.onAfterRender(b,x,W),L0.resetDefaultState(),p=-1,B=null,D.pop(),D.length>0?(l=D[D.length-1],e0===!0&&r0.setGlobalState(b.clippingPlanes,l.state.camera)):l=null,P.pop(),P.length>0?A=P[P.length-1]:A=null};function Ce(x,W,y,v){if(x.visible===!1)return;if(x.layers.test(W.layers)){if(x.isGroup)y=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(W);else if(x.isLight)l.pushLight(x),x.castShadow&&l.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||N.intersectsSprite(x)){v&&c0.setFromMatrixPosition(x.matrixWorld).applyMatrix4(E);let x0=z.update(x),g0=x.material;g0.visible&&A.push(x,x0,g0,y,c0.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||N.intersectsObject(x))){let x0=z.update(x),g0=x.material;if(v&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),c0.copy(x.boundingSphere.center)):(x0.boundingSphere===null&&x0.computeBoundingSphere(),c0.copy(x0.boundingSphere.center)),c0.applyMatrix4(x.matrixWorld).applyMatrix4(E)),Array.isArray(g0)){let Q0=x0.groups;for(let y0=0,eU=Q0.length;y0<eU;y0++){let M0=Q0[y0],dU=g0[M0.materialIndex];dU&&dU.visible&&A.push(x,x0,dU,y,c0.z,M0)}}else g0.visible&&A.push(x,x0,g0,y,c0.z,null)}}let l0=x.children;for(let x0=0,g0=l0.length;x0<g0;x0++)Ce(l0[x0],W,y,v)}function b0(x,W,y,v){let q=x.opaque,l0=x.transmissive,x0=x.transparent;l.setupLightsView(y),e0===!0&&r0.setGlobalState(b.clippingPlanes,y),v&&P0.viewport(S.copy(v)),q.length>0&&rU(q,W,y),l0.length>0&&rU(l0,W,y),x0.length>0&&rU(x0,W,y),P0.buffers.depth.setTest(!0),P0.buffers.depth.setMask(!0),P0.buffers.color.setMask(!0),P0.setPolygonOffset(!1)}function nU(x,W,y,v){if((y.isScene===!0?y.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[v.id]===void 0&&(l.state.transmissionRenderTarget[v.id]=new lt(1,1,{generateMipmaps:!0,type:_0.has("EXT_color_buffer_half_float")||_0.has("EXT_color_buffer_float")?oi:Ne,minFilter:ee,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:cU.workingColorSpace}));let l0=l.state.transmissionRenderTarget[v.id],x0=v.viewport||S;l0.setSize(x0.z,x0.w);let g0=b.getRenderTarget();b.setRenderTarget(l0),b.getClearColor(f),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),h0&&X0.render(y);let Q0=b.toneMapping;b.toneMapping=X$;let y0=v.viewport;if(v.viewport!==void 0&&(v.viewport=void 0),l.setupLightsView(v),e0===!0&&r0.setGlobalState(b.clippingPlanes,v),rU(x,y,v),L.updateMultisampleRenderTarget(l0),L.updateRenderTargetMipmap(l0),_0.has("WEBGL_multisampled_render_to_texture")===!1){let eU=!1;for(let M0=0,dU=W.length;M0<dU;M0++){let SU=W[M0],XU=SU.object,Xe=SU.geometry,hU=SU.material,W0=SU.group;if(hU.side===TU&&XU.layers.test(v.layers)){let jt=hU.side;hU.side=fe,hU.needsUpdate=!0,mU(XU,y,v,Xe,hU,W0),hU.side=jt,hU.needsUpdate=!0,eU=!0}}eU===!0&&(L.updateMultisampleRenderTarget(l0),L.updateRenderTargetMipmap(l0))}b.setRenderTarget(g0),b.setClearColor(f,Q),y0!==void 0&&(v.viewport=y0),b.toneMapping=Q0}function rU(x,W,y){let v=W.isScene===!0?W.overrideMaterial:null;for(let q=0,l0=x.length;q<l0;q++){let x0=x[q],g0=x0.object,Q0=x0.geometry,y0=v===null?x0.material:v,eU=x0.group;g0.layers.test(y.layers)&&mU(g0,W,y,Q0,y0,eU)}}function mU(x,W,y,v,q,l0){x.onBeforeRender(b,W,y,v,q,l0),x.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),q.onBeforeRender(b,W,y,v,x,l0),q.transparent===!0&&q.side===TU&&q.forceSinglePass===!1?(q.side=fe,q.needsUpdate=!0,b.renderBufferDirect(y,W,v,q,x,l0),q.side=xt,q.needsUpdate=!0,b.renderBufferDirect(y,W,v,q,x,l0),q.side=TU):b.renderBufferDirect(y,W,v,q,x,l0),x.onAfterRender(b,W,y,v,q,l0)}function fU(x,W,y){W.isScene!==!0&&(W=o0);let v=B0.get(x),q=l.state.lights,l0=l.state.shadowsArray,x0=q.state.version,g0=R0.getParameters(x,q.state,l0,W,y),Q0=R0.getProgramCacheKey(g0),y0=v.programs;v.environment=x.isMeshStandardMaterial?W.environment:null,v.fog=W.fog,v.envMap=(x.isMeshStandardMaterial?V:R).get(x.envMap||v.environment),v.envMapRotation=v.environment!==null&&x.envMap===null?W.environmentRotation:x.envMapRotation,y0===void 0&&(x.addEventListener("dispose",E0),y0=new Map,v.programs=y0);let eU=y0.get(Q0);if(eU!==void 0){if(v.currentProgram===eU&&v.lightsStateVersion===x0)return qU(x,g0),eU}else g0.uniforms=R0.getUniforms(x),x.onBeforeCompile(g0,b),eU=R0.acquireProgram(g0,Q0),y0.set(Q0,eU),v.uniforms=g0.uniforms;let M0=v.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(M0.clippingPlanes=r0.uniform),qU(x,g0),v.needsLights=fa(x),v.lightsStateVersion=x0,v.needsLights&&(M0.ambientLightColor.value=q.state.ambient,M0.lightProbe.value=q.state.probe,M0.directionalLights.value=q.state.directional,M0.directionalLightShadows.value=q.state.directionalShadow,M0.spotLights.value=q.state.spot,M0.spotLightShadows.value=q.state.spotShadow,M0.rectAreaLights.value=q.state.rectArea,M0.ltc_1.value=q.state.rectAreaLTC1,M0.ltc_2.value=q.state.rectAreaLTC2,M0.pointLights.value=q.state.point,M0.pointLightShadows.value=q.state.pointShadow,M0.hemisphereLights.value=q.state.hemi,M0.directionalShadowMap.value=q.state.directionalShadowMap,M0.directionalShadowMatrix.value=q.state.directionalShadowMatrix,M0.spotShadowMap.value=q.state.spotShadowMap,M0.spotLightMatrix.value=q.state.spotLightMatrix,M0.spotLightMap.value=q.state.spotLightMap,M0.pointShadowMap.value=q.state.pointShadowMap,M0.pointShadowMatrix.value=q.state.pointShadowMatrix),v.currentProgram=eU,v.uniformsList=null,eU}function kU(x){if(x.uniformsList===null){let W=x.currentProgram.getUniforms();x.uniformsList=ji.seqWithValue(W.seq,x.uniforms)}return x.uniformsList}function qU(x,W){let y=B0.get(x);y.outputColorSpace=W.outputColorSpace,y.batching=W.batching,y.batchingColor=W.batchingColor,y.instancing=W.instancing,y.instancingColor=W.instancingColor,y.instancingMorph=W.instancingMorph,y.skinning=W.skinning,y.morphTargets=W.morphTargets,y.morphNormals=W.morphNormals,y.morphColors=W.morphColors,y.morphTargetsCount=W.morphTargetsCount,y.numClippingPlanes=W.numClippingPlanes,y.numIntersection=W.numClipIntersection,y.vertexAlphas=W.vertexAlphas,y.vertexTangents=W.vertexTangents,y.toneMapping=W.toneMapping}function be(x,W,y,v,q){W.isScene!==!0&&(W=o0),L.resetTextureUnits();let l0=W.fog,x0=v.isMeshStandardMaterial?W.environment:null,g0=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:oe,Q0=(v.isMeshStandardMaterial?V:R).get(v.envMap||x0),y0=v.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,eU=!!y.attributes.tangent&&(!!v.normalMap||v.anisotropy>0),M0=!!y.morphAttributes.position,dU=!!y.morphAttributes.normal,SU=!!y.morphAttributes.color,XU=X$;v.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(XU=b.toneMapping);let Xe=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,hU=Xe!==void 0?Xe.length:0,W0=B0.get(v),jt=l.state.lights;if(e0===!0&&(U0===!0||x!==B)){let Ze=x===B&&v.id===p;r0.setState(v,x,Ze)}let AU=!1;v.version===W0.__version?(W0.needsLights&&W0.lightsStateVersion!==jt.state.version||W0.outputColorSpace!==g0||q.isBatchedMesh&&W0.batching===!1||!q.isBatchedMesh&&W0.batching===!0||q.isBatchedMesh&&W0.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&W0.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&W0.instancing===!1||!q.isInstancedMesh&&W0.instancing===!0||q.isSkinnedMesh&&W0.skinning===!1||!q.isSkinnedMesh&&W0.skinning===!0||q.isInstancedMesh&&W0.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&W0.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&W0.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&W0.instancingMorph===!1&&q.morphTexture!==null||W0.envMap!==Q0||v.fog===!0&&W0.fog!==l0||W0.numClippingPlanes!==void 0&&(W0.numClippingPlanes!==r0.numPlanes||W0.numIntersection!==r0.numIntersection)||W0.vertexAlphas!==y0||W0.vertexTangents!==eU||W0.morphTargets!==M0||W0.morphNormals!==dU||W0.morphColors!==SU||W0.toneMapping!==XU||W0.morphTargetsCount!==hU)&&(AU=!0):(AU=!0,W0.__version=v.version);let _t=W0.currentProgram;AU===!0&&(_t=fU(v,W,q));let Oi=!1,Je=!1,La=!1,xU=_t.getUniforms(),Gt=W0.uniforms;if(P0.useProgram(_t.program)&&(Oi=!0,Je=!0,La=!0),v.id!==p&&(p=v.id,Je=!0),Oi||B!==x){P0.buffers.depth.getReversed()?(g.copy(x.projectionMatrix),gT(g),QT(g),xU.setValue(C,"projectionMatrix",g)):xU.setValue(C,"projectionMatrix",x.projectionMatrix),xU.setValue(C,"viewMatrix",x.matrixWorldInverse);let I$=xU.map.cameraPosition;I$!==void 0&&I$.setValue(C,w.setFromMatrixPosition(x.matrixWorld)),m0.logarithmicDepthBuffer&&xU.setValue(C,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(v.isMeshPhongMaterial||v.isMeshToonMaterial||v.isMeshLambertMaterial||v.isMeshBasicMaterial||v.isMeshStandardMaterial||v.isShaderMaterial)&&xU.setValue(C,"isOrthographic",x.isOrthographicCamera===!0),B!==x&&(B=x,Je=!0,La=!0)}if(q.isSkinnedMesh){xU.setOptional(C,q,"bindMatrix"),xU.setOptional(C,q,"bindMatrixInverse");let Ze=q.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),xU.setValue(C,"boneTexture",Ze.boneTexture,L))}q.isBatchedMesh&&(xU.setOptional(C,q,"batchingTexture"),xU.setValue(C,"batchingTexture",q._matricesTexture,L),xU.setOptional(C,q,"batchingIdTexture"),xU.setValue(C,"batchingIdTexture",q._indirectTexture,L),xU.setOptional(C,q,"batchingColorTexture"),q._colorsTexture!==null&&xU.setValue(C,"batchingColorTexture",q._colorsTexture,L));let Fa=y.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0)&&u0.update(q,y,_t),(Je||W0.receiveShadow!==q.receiveShadow)&&(W0.receiveShadow=q.receiveShadow,xU.setValue(C,"receiveShadow",q.receiveShadow)),v.isMeshGouraudMaterial&&v.envMap!==null&&(Gt.envMap.value=Q0,Gt.flipEnvMap.value=Q0.isCubeTexture&&Q0.isRenderTargetTexture===!1?-1:1),v.isMeshStandardMaterial&&v.envMap===null&&W.environment!==null&&(Gt.envMapIntensity.value=W.environmentIntensity),Je&&(xU.setValue(C,"toneMappingExposure",b.toneMappingExposure),W0.needsLights&&Ms(Gt,La),l0&&v.fog===!0&&T0.refreshFogUniforms(Gt,l0),T0.refreshMaterialUniforms(Gt,v,k,J,l.state.transmissionRenderTarget[x.id]),ji.upload(C,kU(W0),Gt,L)),v.isShaderMaterial&&v.uniformsNeedUpdate===!0&&(ji.upload(C,kU(W0),Gt,L),v.uniformsNeedUpdate=!1),v.isSpriteMaterial&&xU.setValue(C,"center",q.center),xU.setValue(C,"modelViewMatrix",q.modelViewMatrix),xU.setValue(C,"normalMatrix",q.normalMatrix),xU.setValue(C,"modelMatrix",q.matrixWorld),v.isShaderMaterial||v.isRawShaderMaterial){let Ze=v.uniformsGroups;for(let I$=0,P$=Ze.length;I$<P$;I$++){let kd=Ze[I$];M.update(kd,_t),M.bind(kd,_t)}}return _t}function Ms(x,W){x.ambientLightColor.needsUpdate=W,x.lightProbe.needsUpdate=W,x.directionalLights.needsUpdate=W,x.directionalLightShadows.needsUpdate=W,x.pointLights.needsUpdate=W,x.pointLightShadows.needsUpdate=W,x.spotLights.needsUpdate=W,x.spotLightShadows.needsUpdate=W,x.rectAreaLights.needsUpdate=W,x.hemisphereLights.needsUpdate=W}function fa(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(x,W,y){B0.get(x.texture).__webglTexture=W,B0.get(x.depthTexture).__webglTexture=y;let v=B0.get(x);v.__hasExternalTextures=!0,v.__autoAllocateDepthBuffer=y===void 0,v.__autoAllocateDepthBuffer||_0.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),v.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,W){let y=B0.get(x);y.__webglFramebuffer=W,y.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(x,W=0,y=0){I=x,O=W,K=y;let v=!0,q=null,l0=!1,x0=!1;if(x){let Q0=B0.get(x);if(Q0.__useDefaultFramebuffer!==void 0)P0.bindFramebuffer(C.FRAMEBUFFER,null),v=!1;else if(Q0.__webglFramebuffer===void 0)L.setupRenderTarget(x);else if(Q0.__hasExternalTextures)L.rebindTextures(x,B0.get(x.texture).__webglTexture,B0.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let M0=x.depthTexture;if(Q0.__boundDepthTexture!==M0){if(M0!==null&&B0.has(M0)&&(x.width!==M0.image.width||x.height!==M0.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(x)}}let y0=x.texture;(y0.isData3DTexture||y0.isDataArrayTexture||y0.isCompressedArrayTexture)&&(x0=!0);let eU=B0.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(eU[W])?q=eU[W][y]:q=eU[W],l0=!0):x.samples>0&&L.useMultisampledRTT(x)===!1?q=B0.get(x).__webglMultisampledFramebuffer:Array.isArray(eU)?q=eU[y]:q=eU,S.copy(x.viewport),G.copy(x.scissor),X=x.scissorTest}else S.copy($0).multiplyScalar(k).floor(),G.copy(I0).multiplyScalar(k).floor(),X=S0;if(P0.bindFramebuffer(C.FRAMEBUFFER,q)&&v&&P0.drawBuffers(x,q),P0.viewport(S),P0.scissor(G),P0.setScissorTest(X),l0){let Q0=B0.get(x.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+W,Q0.__webglTexture,y)}else if(x0){let Q0=B0.get(x.texture),y0=W||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Q0.__webglTexture,y||0,y0)}p=-1},this.readRenderTargetPixels=function(x,W,y,v,q,l0,x0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let g0=B0.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&x0!==void 0&&(g0=g0[x0]),g0){P0.bindFramebuffer(C.FRAMEBUFFER,g0);try{let Q0=x.texture,y0=Q0.format,eU=Q0.type;if(!m0.textureFormatReadable(y0)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!m0.textureTypeReadable(eU)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=x.width-v&&y>=0&&y<=x.height-q&&C.readPixels(W,y,v,q,t0.convert(y0),t0.convert(eU),l0)}finally{let Q0=I!==null?B0.get(I).__webglFramebuffer:null;P0.bindFramebuffer(C.FRAMEBUFFER,Q0)}}},this.readRenderTargetPixelsAsync=async function(x,W,y,v,q,l0,x0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let g0=B0.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&x0!==void 0&&(g0=g0[x0]),g0){let Q0=x.texture,y0=Q0.format,eU=Q0.type;if(!m0.textureFormatReadable(y0))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!m0.textureTypeReadable(eU))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=x.width-v&&y>=0&&y<=x.height-q){P0.bindFramebuffer(C.FRAMEBUFFER,g0);let M0=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,M0),C.bufferData(C.PIXEL_PACK_BUFFER,l0.byteLength,C.STREAM_READ),C.readPixels(W,y,v,q,t0.convert(y0),t0.convert(eU),0);let dU=I!==null?B0.get(I).__webglFramebuffer:null;P0.bindFramebuffer(C.FRAMEBUFFER,dU);let SU=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await JT(C,SU,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,M0),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,l0),C.deleteBuffer(M0),C.deleteSync(SU),l0}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,W=null,y=0){x.isTexture!==!0&&(Wa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,x=arguments[1]);let v=Math.pow(2,-y),q=Math.floor(x.image.width*v),l0=Math.floor(x.image.height*v),x0=W!==null?W.x:0,g0=W!==null?W.y:0;L.setTexture2D(x,0),C.copyTexSubImage2D(C.TEXTURE_2D,y,0,0,x0,g0,q,l0),P0.unbindTexture()},this.copyTextureToTexture=function(x,W,y=null,v=null,q=0){x.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture function signature has changed."),v=arguments[0]||null,x=arguments[1],W=arguments[2],q=arguments[3]||0,y=null);let l0,x0,g0,Q0,y0,eU,M0,dU,SU,XU=x.isCompressedTexture?x.mipmaps[q]:x.image;y!==null?(l0=y.max.x-y.min.x,x0=y.max.y-y.min.y,g0=y.isBox3?y.max.z-y.min.z:1,Q0=y.min.x,y0=y.min.y,eU=y.isBox3?y.min.z:0):(l0=XU.width,x0=XU.height,g0=XU.depth||1,Q0=0,y0=0,eU=0),v!==null?(M0=v.x,dU=v.y,SU=v.z):(M0=0,dU=0,SU=0);let Xe=t0.convert(W.format),hU=t0.convert(W.type),W0;W.isData3DTexture?(L.setTexture3D(W,0),W0=C.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),W0=C.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),W0=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,W.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,W.unpackAlignment);let jt=C.getParameter(C.UNPACK_ROW_LENGTH),AU=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_t=C.getParameter(C.UNPACK_SKIP_PIXELS),Oi=C.getParameter(C.UNPACK_SKIP_ROWS),Je=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,XU.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,XU.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Q0),C.pixelStorei(C.UNPACK_SKIP_ROWS,y0),C.pixelStorei(C.UNPACK_SKIP_IMAGES,eU);let La=x.isDataArrayTexture||x.isData3DTexture,xU=W.isDataArrayTexture||W.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let Gt=B0.get(x),Fa=B0.get(W),Ze=B0.get(Gt.__renderTarget),I$=B0.get(Fa.__renderTarget);P0.bindFramebuffer(C.READ_FRAMEBUFFER,Ze.__webglFramebuffer),P0.bindFramebuffer(C.DRAW_FRAMEBUFFER,I$.__webglFramebuffer);for(let P$=0;P$<g0;P$++)La&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B0.get(x).__webglTexture,q,eU+P$),x.isDepthTexture?(xU&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,B0.get(W).__webglTexture,q,SU+P$),C.blitFramebuffer(Q0,y0,l0,x0,M0,dU,l0,x0,C.DEPTH_BUFFER_BIT,C.NEAREST)):xU?C.copyTexSubImage3D(W0,q,M0,dU,SU+P$,Q0,y0,l0,x0):C.copyTexSubImage2D(W0,q,M0,dU,SU+P$,Q0,y0,l0,x0);P0.bindFramebuffer(C.READ_FRAMEBUFFER,null),P0.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else xU?x.isDataTexture||x.isData3DTexture?C.texSubImage3D(W0,q,M0,dU,SU,l0,x0,g0,Xe,hU,XU.data):W.isCompressedArrayTexture?C.compressedTexSubImage3D(W0,q,M0,dU,SU,l0,x0,g0,Xe,XU.data):C.texSubImage3D(W0,q,M0,dU,SU,l0,x0,g0,Xe,hU,XU):x.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,q,M0,dU,l0,x0,Xe,hU,XU.data):x.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,q,M0,dU,XU.width,XU.height,Xe,XU.data):C.texSubImage2D(C.TEXTURE_2D,q,M0,dU,l0,x0,Xe,hU,XU);C.pixelStorei(C.UNPACK_ROW_LENGTH,jt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,AU),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_t),C.pixelStorei(C.UNPACK_SKIP_ROWS,Oi),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Je),q===0&&W.generateMipmaps&&C.generateMipmap(W0),P0.unbindTexture()},this.copyTextureToTexture3D=function(x,W,y=null,v=null,q=0){return x.isTexture!==!0&&(Wa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),y=arguments[0]||null,v=arguments[1]||null,x=arguments[2],W=arguments[3],q=arguments[4]||0),Wa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,W,y,v,q)},this.initRenderTarget=function(x){B0.get(x).__webglFramebuffer===void 0&&L.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?L.setTextureCube(x,0):x.isData3DTexture?L.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?L.setTexture2DArray(x,0):L.setTexture2D(x,0),P0.unbindTexture()},this.resetState=function(){O=0,K=0,I=null,P0.reset(),L0.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $$}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(U){this._outputColorSpace=U;let e=this.getContext();e.drawingBufferColorspace=cU._getDrawingBufferColorSpace(U),e.unpackColorSpace=cU._getUnpackColorSpace()}},F_=class t{constructor(U,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new f0(U),this.density=e}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends HU{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ve,this.environmentIntensity=1,this.environmentRotation=new ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(U,e){return super.copy(U,e),U.background!==null&&(this.background=U.background.clone()),U.environment!==null&&(this.environment=U.environment.clone()),U.fog!==null&&(this.fog=U.fog.clone()),this.backgroundBlurriness=U.backgroundBlurriness,this.backgroundIntensity=U.backgroundIntensity,this.backgroundRotation.copy(U.backgroundRotation),this.environmentIntensity=U.environmentIntensity,this.environmentRotation.copy(U.environmentRotation),U.overrideMaterial!==null&&(this.overrideMaterial=U.overrideMaterial.clone()),this.matrixAutoUpdate=U.matrixAutoUpdate,this}toJSON(U){let e=super.toJSON(U);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=class{constructor(U,e){this.isInterleavedBuffer=!0,this.array=U,this.stride=e,this.count=U!==void 0?U.length/e:0,this.usage=ro,this.updateRanges=[],this.version=0,this.uuid=Ht()}onUploadCallback(){}set needsUpdate(U){U===!0&&this.version++}setUsage(U){return this.usage=U,this}addUpdateRange(U,e){this.updateRanges.push({start:U,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(U){return this.array=new U.array.constructor(U.array),this.count=U.count,this.stride=U.stride,this.usage=U.usage,this}copyAt(U,e,$){U*=this.stride,$*=e.stride;for(let i=0,a=this.stride;i<a;i++)this.array[U+i]=e.array[$+i];return this}set(U,e=0){return this.array.set(U,e),this}clone(U){U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ht()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(U.arrayBuffers[this.array.buffer._uuid]),$=new this.constructor(e,this.stride);return $.setUsage(this.usage),$}onUpload(U){return this.onUploadCallback=U,this}toJSON(U){return U.arrayBuffers===void 0&&(U.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ht()),U.arrayBuffers[this.array.buffer._uuid]===void 0&&(U.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ie=new u,as=class t{constructor(U,e,$,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=U,this.itemSize=e,this.offset=$,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(U){this.data.needsUpdate=U}applyMatrix4(U){for(let e=0,$=this.data.count;e<$;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(U),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(U){for(let e=0,$=this.count;e<$;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(U),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(U){for(let e=0,$=this.count;e<$;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(U),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}getComponent(U,e){let $=this.array[U*this.data.stride+this.offset+e];return this.normalized&&($=rt($,this.array)),$}setComponent(U,e,$){return this.normalized&&($=bU($,this.array)),this.data.array[U*this.data.stride+this.offset+e]=$,this}setX(U,e){return this.normalized&&(e=bU(e,this.array)),this.data.array[U*this.data.stride+this.offset]=e,this}setY(U,e){return this.normalized&&(e=bU(e,this.array)),this.data.array[U*this.data.stride+this.offset+1]=e,this}setZ(U,e){return this.normalized&&(e=bU(e,this.array)),this.data.array[U*this.data.stride+this.offset+2]=e,this}setW(U,e){return this.normalized&&(e=bU(e,this.array)),this.data.array[U*this.data.stride+this.offset+3]=e,this}getX(U){let e=this.data.array[U*this.data.stride+this.offset];return this.normalized&&(e=rt(e,this.array)),e}getY(U){let e=this.data.array[U*this.data.stride+this.offset+1];return this.normalized&&(e=rt(e,this.array)),e}getZ(U){let e=this.data.array[U*this.data.stride+this.offset+2];return this.normalized&&(e=rt(e,this.array)),e}getW(U){let e=this.data.array[U*this.data.stride+this.offset+3];return this.normalized&&(e=rt(e,this.array)),e}setXY(U,e,$){return U=U*this.data.stride+this.offset,this.normalized&&(e=bU(e,this.array),$=bU($,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this}setXYZ(U,e,$,i){return U=U*this.data.stride+this.offset,this.normalized&&(e=bU(e,this.array),$=bU($,this.array),i=bU(i,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this.data.array[U+2]=i,this}setXYZW(U,e,$,i,a){return U=U*this.data.stride+this.offset,this.normalized&&(e=bU(e,this.array),$=bU($,this.array),i=bU(i,this.array),a=bU(a,this.array)),this.data.array[U+0]=e,this.data.array[U+1]=$,this.data.array[U+2]=i,this.data.array[U+3]=a,this}clone(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return new uU(new this.array.constructor(e),this.itemSize,this.normalized)}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.clone(U)),new t(U.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(U){if(U===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let $=0;$<this.count;$++){let i=$*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[i+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return U.interleavedBuffers===void 0&&(U.interleavedBuffers={}),U.interleavedBuffers[this.data.uuid]===void 0&&(U.interleavedBuffers[this.data.uuid]=this.data.toJSON(U)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var c_=new u,gH=new u,ai=class extends HU{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(U){super.copy(U,!1);let e=U.levels;for(let $=0,i=e.length;$<i;$++){let a=e[$];this.addLevel(a.object.clone(),a.distance,a.hysteresis)}return this.autoUpdate=U.autoUpdate,this}addLevel(U,e=0,$=0){e=Math.abs(e);let i=this.levels,a;for(a=0;a<i.length&&!(e<i[a].distance);a++);return i.splice(a,0,{distance:e,hysteresis:$,object:U}),this.add(U),this}removeLevel(U){let e=this.levels;for(let $=0;$<e.length;$++)if(e[$].distance===U){let i=e.splice($,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(U){let e=this.levels;if(e.length>0){let $,i;for($=1,i=e.length;$<i;$++){let a=e[$].distance;if(e[$].object.visible&&(a-=a*e[$].hysteresis),U<a)break}return e[$-1].object}return null}raycast(U,e){if(this.levels.length>0){c_.setFromMatrixPosition(this.matrixWorld);let i=U.ray.origin.distanceTo(c_);this.getObjectForDistance(i).raycast(U,e)}}update(U){let e=this.levels;if(e.length>1){c_.setFromMatrixPosition(U.matrixWorld),gH.setFromMatrixPosition(this.matrixWorld);let $=c_.distanceTo(gH)/U.zoom;e[0].object.visible=!0;let i,a;for(i=1,a=e.length;i<a;i++){let s=e[i].distance;if(e[i].object.visible&&(s-=s*e[i].hysteresis),$>=s)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<a;i++)e[i].object.visible=!1}}toJSON(U){let e=super.toJSON(U);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let $=this.levels;for(let i=0,a=$.length;i<a;i++){let s=$[i];e.object.levels.push({object:s.object.uuid,distance:s.distance,hysteresis:s.hysteresis})}return e}},QH=new u,MH=new sU,EH=new sU,FD=new u,WH=new N0,n_=new u,Pn=new Me,VH=new N0,Dn=new $i,u_=class extends Y0{constructor(U,e){super(U,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ed,this.bindMatrix=new N0,this.bindMatrixInverse=new N0,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let U=this.geometry;this.boundingBox===null&&(this.boundingBox=new ye),this.boundingBox.makeEmpty();let e=U.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,n_),this.boundingBox.expandByPoint(n_)}computeBoundingSphere(){let U=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Me),this.boundingSphere.makeEmpty();let e=U.getAttribute("position");for(let $=0;$<e.count;$++)this.getVertexPosition($,n_),this.boundingSphere.expandByPoint(n_)}copy(U,e){return super.copy(U,e),this.bindMode=U.bindMode,this.bindMatrix.copy(U.bindMatrix),this.bindMatrixInverse.copy(U.bindMatrixInverse),this.skeleton=U.skeleton,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}raycast(U,e){let $=this.material,i=this.matrixWorld;$!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pn.copy(this.boundingSphere),Pn.applyMatrix4(i),U.ray.intersectsSphere(Pn)!==!1&&(VH.copy(i).invert(),Dn.copy(U.ray).applyMatrix4(VH),!(this.boundingBox!==null&&Dn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(U,e,Dn)))}getVertexPosition(U,e){return super.getVertexPosition(U,e),this.applyBoneTransform(U,e),e}bind(U,e){this.skeleton=U,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let U=new sU,e=this.geometry.attributes.skinWeight;for(let $=0,i=e.count;$<i;$++){U.fromBufferAttribute(e,$);let a=1/U.manhattanLength();a!==1/0?U.multiplyScalar(a):U.set(1,0,0,0),e.setXYZW($,U.x,U.y,U.z,U.w)}}updateMatrixWorld(U){super.updateMatrixWorld(U),this.bindMode===Ed?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===oT?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(U,e){let $=this.skeleton,i=this.geometry;MH.fromBufferAttribute(i.attributes.skinIndex,U),EH.fromBufferAttribute(i.attributes.skinWeight,U),QH.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){let s=EH.getComponent(a);if(s!==0){let _=MH.getComponent(a);WH.multiplyMatrices($.bones[_].matrixWorld,$.boneInverses[_]),e.addScaledVector(FD.copy(QH).applyMatrix4(WH),s)}}return e.applyMatrix4(this.bindMatrixInverse)}},ss=class extends HU{constructor(){super(),this.isBone=!0,this.type="Bone"}},ze=class extends te{constructor(U=null,e=1,$=1,i,a,s,_,c,n=ne,o=ne,d,H){super(null,s,_,c,n,o,i,a,d,H),this.isDataTexture=!0,this.image={data:U,width:e,height:$},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qH=new N0,uD=new N0,k_=class t{constructor(U=[],e=[]){this.uuid=Ht(),this.bones=U.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let U=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(U.length*16),e.length===0)this.calculateInverses();else if(U.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let $=0,i=this.bones.length;$<i;$++)this.boneInverses.push(new N0)}}calculateInverses(){this.boneInverses.length=0;for(let U=0,e=this.bones.length;U<e;U++){let $=new N0;this.bones[U]&&$.copy(this.bones[U].matrixWorld).invert(),this.boneInverses.push($)}}pose(){for(let U=0,e=this.bones.length;U<e;U++){let $=this.bones[U];$&&$.matrixWorld.copy(this.boneInverses[U]).invert()}for(let U=0,e=this.bones.length;U<e;U++){let $=this.bones[U];$&&($.parent&&$.parent.isBone?($.matrix.copy($.parent.matrixWorld).invert(),$.matrix.multiply($.matrixWorld)):$.matrix.copy($.matrixWorld),$.matrix.decompose($.position,$.quaternion,$.scale))}}update(){let U=this.bones,e=this.boneInverses,$=this.boneMatrices,i=this.boneTexture;for(let a=0,s=U.length;a<s;a++){let _=U[a]?U[a].matrixWorld:uD;qH.multiplyMatrices(_,e[a]),qH.toArray($,a*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new t(this.bones,this.boneInverses)}computeBoneTexture(){let U=Math.sqrt(this.bones.length*4);U=Math.ceil(U/4)*4,U=Math.max(U,4);let e=new Float32Array(U*U*4);e.set(this.boneMatrices);let $=new ze(e,U,U,xe,dt);return $.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=$,this}getBoneByName(U){for(let e=0,$=this.bones.length;e<$;e++){let i=this.bones[e];if(i.name===U)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(U,e){this.uuid=U.uuid;for(let $=0,i=U.bones.length;$<i;$++){let a=U.bones[$],s=e[a];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),s=new ss),this.bones.push(s),this.boneInverses.push(new N0().fromArray(U.boneInverses[$]))}return this.init(),this}toJSON(){let U={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};U.uuid=this.uuid;let e=this.bones,$=this.boneInverses;for(let i=0,a=e.length;i<a;i++){let s=e[i];U.bones.push(s.uuid);let _=$[i];U.boneInverses.push(_.toArray())}return U}},pe=class extends uU{constructor(U,e,$,i=1){super(U,e,$),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(U){return super.copy(U),this.meshPerAttribute=U.meshPerAttribute,this}toJSON(){let U=super.toJSON();return U.meshPerAttribute=this.meshPerAttribute,U.isInstancedBufferAttribute=!0,U}},gi=new N0,jH=new N0,o_=[],wH=new ye,kD=new N0,ga=new Y0,Qa=new Me,Lt=class extends Y0{constructor(U,e,$){super(U,e),this.isInstancedMesh=!0,this.instanceMatrix=new pe(new Float32Array($*16),16),this.instanceColor=null,this.morphTexture=null,this.count=$,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<$;i++)this.setMatrixAt(i,kD)}computeBoundingBox(){let U=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ye),U.boundingBox===null&&U.computeBoundingBox(),this.boundingBox.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,gi),wH.copy(U.boundingBox).applyMatrix4(gi),this.boundingBox.union(wH)}computeBoundingSphere(){let U=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Me),U.boundingSphere===null&&U.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let $=0;$<e;$++)this.getMatrixAt($,gi),Qa.copy(U.boundingSphere).applyMatrix4(gi),this.boundingSphere.union(Qa)}copy(U,e){return super.copy(U,e),this.instanceMatrix.copy(U.instanceMatrix),U.morphTexture!==null&&(this.morphTexture=U.morphTexture.clone()),U.instanceColor!==null&&(this.instanceColor=U.instanceColor.clone()),this.count=U.count,U.boundingBox!==null&&(this.boundingBox=U.boundingBox.clone()),U.boundingSphere!==null&&(this.boundingSphere=U.boundingSphere.clone()),this}getColorAt(U,e){e.fromArray(this.instanceColor.array,U*3)}getMatrixAt(U,e){e.fromArray(this.instanceMatrix.array,U*16)}getMorphAt(U,e){let $=e.morphTargetInfluences,i=this.morphTexture.source.data.data,a=$.length+1,s=U*a+1;for(let _=0;_<$.length;_++)$[_]=i[s+_]}raycast(U,e){let $=this.matrixWorld,i=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4($),U.ray.intersectsSphere(Qa)!==!1))for(let a=0;a<i;a++){this.getMatrixAt(a,gi),jH.multiplyMatrices($,gi),ga.matrixWorld=jH,ga.raycast(U,o_);for(let s=0,_=o_.length;s<_;s++){let c=o_[s];c.instanceId=a,c.object=this,e.push(c)}o_.length=0}}setColorAt(U,e){this.instanceColor===null&&(this.instanceColor=new pe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,U*3)}setMatrixAt(U,e){e.toArray(this.instanceMatrix.array,U*16)}setMorphAt(U,e){let $=e.morphTargetInfluences,i=$.length+1;this.morphTexture===null&&(this.morphTexture=new ze(new Float32Array(i*this.count),i,this.count,hs,dt));let a=this.morphTexture.source.data.data,s=0;for(let n=0;n<$.length;n++)s+=$[n];let _=this.geometry.morphTargetsRelative?1:1-s,c=i*U;a[c]=_,a.set($,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _s=class extends Be{static get type(){return"LineBasicMaterial"}constructor(U){super(),this.isLineBasicMaterial=!0,this.color=new f0(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.linewidth=U.linewidth,this.linecap=U.linecap,this.linejoin=U.linejoin,this.fog=U.fog,this}},C_=new u,J_=new u,ZH=new N0,Ma=new $i,r_=new Me,Bn=new u,YH=new u,$a=class extends HU{constructor(U=new iU,e=new _s){super(),this.isLine=!0,this.type="Line",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,$=[0];for(let i=1,a=e.count;i<a;i++)C_.fromBufferAttribute(e,i-1),J_.fromBufferAttribute(e,i),$[i]=$[i-1],$[i]+=C_.distanceTo(J_);U.setAttribute("lineDistance",new F0($,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(U,e){let $=this.geometry,i=this.matrixWorld,a=U.params.Line.threshold,s=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),r_.copy($.boundingSphere),r_.applyMatrix4(i),r_.radius+=a,U.ray.intersectsSphere(r_)===!1)return;ZH.copy(i).invert(),Ma.copy(U.ray).applyMatrix4(ZH);let _=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=_*_,n=this.isLineSegments?2:1,o=$.index,H=$.attributes.position;if(o!==null){let r=Math.max(0,s.start),h=Math.min(o.count,s.start+s.count);for(let T=r,A=h-1;T<A;T+=n){let l=o.getX(T),P=o.getX(T+1),D=d_(this,U,Ma,c,l,P);D&&e.push(D)}if(this.isLineLoop){let T=o.getX(h-1),A=o.getX(r),l=d_(this,U,Ma,c,T,A);l&&e.push(l)}}else{let r=Math.max(0,s.start),h=Math.min(H.count,s.start+s.count);for(let T=r,A=h-1;T<A;T+=n){let l=d_(this,U,Ma,c,T,T+1);l&&e.push(l)}if(this.isLineLoop){let T=d_(this,U,Ma,c,h-1,r);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let _=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[_]=a}}}}};function d_(t,U,e,$,i,a){let s=t.geometry.attributes.position;if(C_.fromBufferAttribute(s,i),J_.fromBufferAttribute(s,a),e.distanceSqToSegment(C_,J_,Bn,YH)>$)return;Bn.applyMatrix4(t.matrixWorld);let c=U.ray.origin.distanceTo(Bn);if(!(c<U.near||c>U.far))return{distance:c,point:YH.clone().applyMatrix4(t.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:t}}var NH=new u,yH=new u,g_=class extends $a{constructor(U,e){super(U,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let U=this.geometry;if(U.index===null){let e=U.attributes.position,$=[];for(let i=0,a=e.count;i<a;i+=2)NH.fromBufferAttribute(e,i),yH.fromBufferAttribute(e,i+1),$[i]=i===0?0:$[i-1],$[i+1]=$[i]+NH.distanceTo(yH);U.setAttribute("lineDistance",new F0($,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Q_=class extends $a{constructor(U,e){super(U,e),this.isLineLoop=!0,this.type="LineLoop"}},si=class extends Be{static get type(){return"PointsMaterial"}constructor(U){super(),this.isPointsMaterial=!0,this.color=new f0(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.alphaMap=U.alphaMap,this.size=U.size,this.sizeAttenuation=U.sizeAttenuation,this.fog=U.fog,this}},vH=new N0,So=new $i,H_=new Me,l_=new u,L$=class extends HU{constructor(U=new iU,e=new si){super(),this.isPoints=!0,this.type="Points",this.geometry=U,this.material=e,this.updateMorphTargets()}copy(U,e){return super.copy(U,e),this.material=Array.isArray(U.material)?U.material.slice():U.material,this.geometry=U.geometry,this}raycast(U,e){let $=this.geometry,i=this.matrixWorld,a=U.params.Points.threshold,s=$.drawRange;if($.boundingSphere===null&&$.computeBoundingSphere(),H_.copy($.boundingSphere),H_.applyMatrix4(i),H_.radius+=a,U.ray.intersectsSphere(H_)===!1)return;vH.copy(i).invert(),So.copy(U.ray).applyMatrix4(vH);let _=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=_*_,n=$.index,d=$.attributes.position;if(n!==null){let H=Math.max(0,s.start),r=Math.min(n.count,s.start+s.count);for(let h=H,T=r;h<T;h++){let A=n.getX(h);l_.fromBufferAttribute(d,A),zH(l_,A,c,i,U,e,this)}}else{let H=Math.max(0,s.start),r=Math.min(d.count,s.start+s.count);for(let h=H,T=r;h<T;h++)l_.fromBufferAttribute(d,h),zH(l_,h,c,i,U,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,$=Object.keys(e);if($.length>0){let i=e[$[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=i.length;a<s;a++){let _=i[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[_]=a}}}}};function zH(t,U,e,$,i,a,s){let _=So.distanceSqToPoint(t);if(_<e){let c=new u;So.closestPointToPoint(t,c),c.applyMatrix4($);let n=i.ray.origin.distanceTo(c);if(n<i.near||n>i.far)return;a.push({distance:n,distanceToRay:Math.sqrt(_),point:c,index:U,face:null,faceIndex:null,barycoord:null,object:s})}}var M_=class extends te{constructor(U,e,$,i,a,s,_,c,n){super(U,e,$,i,a,s,_,c,n),this.isCanvasTexture=!0,this.needsUpdate=!0}},At=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(U,e){let $=this.getUtoTmapping(U);return this.getPoint($,e)}getPoints(U=5){let e=[];for(let $=0;$<=U;$++)e.push(this.getPoint($/U));return e}getSpacedPoints(U=5){let e=[];for(let $=0;$<=U;$++)e.push(this.getPointAt($/U));return e}getLength(){let U=this.getLengths();return U[U.length-1]}getLengths(U=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===U+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],$,i=this.getPoint(0),a=0;e.push(0);for(let s=1;s<=U;s++)$=this.getPoint(s/U),a+=$.distanceTo(i),e.push(a),i=$;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(U,e){let $=this.getLengths(),i=0,a=$.length,s;e?s=e:s=U*$[a-1];let _=0,c=a-1,n;for(;_<=c;)if(i=Math.floor(_+(c-_)/2),n=$[i]-s,n<0)_=i+1;else if(n>0)c=i-1;else{c=i;break}if(i=c,$[i]===s)return i/(a-1);let o=$[i],H=$[i+1]-o,r=(s-o)/H;return(i+r)/(a-1)}getTangent(U,e){let i=U-1e-4,a=U+1e-4;i<0&&(i=0),a>1&&(a=1);let s=this.getPoint(i),_=this.getPoint(a),c=e||(s.isVector2?new K0:new u);return c.copy(_).sub(s).normalize(),c}getTangentAt(U,e){let $=this.getUtoTmapping(U);return this.getTangent($,e)}computeFrenetFrames(U,e){let $=new u,i=[],a=[],s=[],_=new u,c=new N0;for(let r=0;r<=U;r++){let h=r/U;i[r]=this.getTangentAt(h,new u)}a[0]=new u,s[0]=new u;let n=Number.MAX_VALUE,o=Math.abs(i[0].x),d=Math.abs(i[0].y),H=Math.abs(i[0].z);o<=n&&(n=o,$.set(1,0,0)),d<=n&&(n=d,$.set(0,1,0)),H<=n&&$.set(0,0,1),_.crossVectors(i[0],$).normalize(),a[0].crossVectors(i[0],_),s[0].crossVectors(i[0],a[0]);for(let r=1;r<=U;r++){if(a[r]=a[r-1].clone(),s[r]=s[r-1].clone(),_.crossVectors(i[r-1],i[r]),_.length()>Number.EPSILON){_.normalize();let h=Math.acos(Ue(i[r-1].dot(i[r]),-1,1));a[r].applyMatrix4(c.makeRotationAxis(_,h))}s[r].crossVectors(i[r],a[r])}if(e===!0){let r=Math.acos(Ue(a[0].dot(a[U]),-1,1));r/=U,i[0].dot(_.crossVectors(a[0],a[U]))>0&&(r=-r);for(let h=1;h<=U;h++)a[h].applyMatrix4(c.makeRotationAxis(i[h],r*h)),s[h].crossVectors(i[h],a[h])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(U){return this.arcLengthDivisions=U.arcLengthDivisions,this}toJSON(){let U={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return U.arcLengthDivisions=this.arcLengthDivisions,U.type=this.type,U}fromJSON(U){return this.arcLengthDivisions=U.arcLengthDivisions,this}},E_=class extends At{constructor(U=0,e=0,$=1,i=1,a=0,s=Math.PI*2,_=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=U,this.aY=e,this.xRadius=$,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=_,this.aRotation=c}getPoint(U,e=new K0){let $=e,i=Math.PI*2,a=this.aEndAngle-this.aStartAngle,s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(s?a=0:a=i),this.aClockwise===!0&&!s&&(a===i?a=-i:a=a-i);let _=this.aStartAngle+U*a,c=this.aX+this.xRadius*Math.cos(_),n=this.aY+this.yRadius*Math.sin(_);if(this.aRotation!==0){let o=Math.cos(this.aRotation),d=Math.sin(this.aRotation),H=c-this.aX,r=n-this.aY;c=H*o-r*d+this.aX,n=H*d+r*o+this.aY}return $.set(c,n)}copy(U){return super.copy(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}toJSON(){let U=super.toJSON();return U.aX=this.aX,U.aY=this.aY,U.xRadius=this.xRadius,U.yRadius=this.yRadius,U.aStartAngle=this.aStartAngle,U.aEndAngle=this.aEndAngle,U.aClockwise=this.aClockwise,U.aRotation=this.aRotation,U}fromJSON(U){return super.fromJSON(U),this.aX=U.aX,this.aY=U.aY,this.xRadius=U.xRadius,this.yRadius=U.yRadius,this.aStartAngle=U.aStartAngle,this.aEndAngle=U.aEndAngle,this.aClockwise=U.aClockwise,this.aRotation=U.aRotation,this}},Ro=class extends E_{constructor(U,e,$,i,a,s){super(U,e,$,$,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}};function _r(){let t=0,U=0,e=0,$=0;function i(a,s,_,c){t=a,U=_,e=-3*a+3*s-2*_-c,$=2*a-2*s+_+c}return{initCatmullRom:function(a,s,_,c,n){i(s,_,n*(_-a),n*(c-s))},initNonuniformCatmullRom:function(a,s,_,c,n,o,d){let H=(s-a)/n-(_-a)/(n+o)+(_-s)/o,r=(_-s)/o-(c-s)/(o+d)+(c-_)/d;H*=o,r*=o,i(s,_,H,r)},calc:function(a){let s=a*a,_=s*a;return t+U*a+e*s+$*_}}}var h_=new u,pn=new _r,On=new _r,Kn=new _r,cs=class extends At{constructor(U=[],e=!1,$="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=U,this.closed=e,this.curveType=$,this.tension=i}getPoint(U,e=new u){let $=e,i=this.points,a=i.length,s=(a-(this.closed?0:1))*U,_=Math.floor(s),c=s-_;this.closed?_+=_>0?0:(Math.floor(Math.abs(_)/a)+1)*a:c===0&&_===a-1&&(_=a-2,c=1);let n,o;this.closed||_>0?n=i[(_-1)%a]:(h_.subVectors(i[0],i[1]).add(i[0]),n=h_);let d=i[_%a],H=i[(_+1)%a];if(this.closed||_+2<a?o=i[(_+2)%a]:(h_.subVectors(i[a-1],i[a-2]).add(i[a-1]),o=h_),this.curveType==="centripetal"||this.curveType==="chordal"){let r=this.curveType==="chordal"?.5:.25,h=Math.pow(n.distanceToSquared(d),r),T=Math.pow(d.distanceToSquared(H),r),A=Math.pow(H.distanceToSquared(o),r);T<1e-4&&(T=1),h<1e-4&&(h=T),A<1e-4&&(A=T),pn.initNonuniformCatmullRom(n.x,d.x,H.x,o.x,h,T,A),On.initNonuniformCatmullRom(n.y,d.y,H.y,o.y,h,T,A),Kn.initNonuniformCatmullRom(n.z,d.z,H.z,o.z,h,T,A)}else this.curveType==="catmullrom"&&(pn.initCatmullRom(n.x,d.x,H.x,o.x,this.tension),On.initCatmullRom(n.y,d.y,H.y,o.y,this.tension),Kn.initCatmullRom(n.z,d.z,H.z,o.z,this.tension));return $.set(pn.calc(c),On.calc(c),Kn.calc(c)),$}copy(U){super.copy(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(i.clone())}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,$=this.points.length;e<$;e++){let i=this.points[e];U.points.push(i.toArray())}return U.closed=this.closed,U.curveType=this.curveType,U.tension=this.tension,U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(new u().fromArray(i))}return this.closed=U.closed,this.curveType=U.curveType,this.tension=U.tension,this}};function Ul(t,U,e,$,i){let a=($-U)*.5,s=(i-e)*.5,_=t*t,c=t*_;return(2*e-2*$+a+s)*c+(-3*e+3*$-2*a-s)*_+a*t+e}function CD(t,U){let e=1-t;return e*e*U}function JD(t,U){return 2*(1-t)*t*U}function gD(t,U){return t*t*U}function Ya(t,U,e,$){return CD(t,U)+JD(t,e)+gD(t,$)}function QD(t,U){let e=1-t;return e*e*e*U}function MD(t,U){let e=1-t;return 3*e*e*t*U}function ED(t,U){return 3*(1-t)*t*t*U}function WD(t,U){return t*t*t*U}function Na(t,U,e,$,i){return QD(t,U)+MD(t,e)+ED(t,$)+WD(t,i)}var Go=class extends At{constructor(U=new K0,e=new K0,$=new K0,i=new K0){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=U,this.v1=e,this.v2=$,this.v3=i}getPoint(U,e=new K0){let $=e,i=this.v0,a=this.v1,s=this.v2,_=this.v3;return $.set(Na(U,i.x,a.x,s.x,_.x),Na(U,i.y,a.y,s.y,_.y)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},Xo=class extends At{constructor(U=new u,e=new u,$=new u,i=new u){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=U,this.v1=e,this.v2=$,this.v3=i}getPoint(U,e=new u){let $=e,i=this.v0,a=this.v1,s=this.v2,_=this.v3;return $.set(Na(U,i.x,a.x,s.x,_.x),Na(U,i.y,a.y,s.y,_.y),Na(U,i.z,a.z,s.z,_.z)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this.v3.copy(U.v3),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U.v3=this.v3.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this.v3.fromArray(U.v3),this}},xo=class extends At{constructor(U=new K0,e=new K0){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=U,this.v2=e}getPoint(U,e=new K0){let $=e;return U===1?$.copy(this.v2):($.copy(this.v2).sub(this.v1),$.multiplyScalar(U).add(this.v1)),$}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new K0){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},fo=class extends At{constructor(U=new u,e=new u){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=U,this.v2=e}getPoint(U,e=new u){let $=e;return U===1?$.copy(this.v2):($.copy(this.v2).sub(this.v1),$.multiplyScalar(U).add(this.v1)),$}getPointAt(U,e){return this.getPoint(U,e)}getTangent(U,e=new u){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(U,e){return this.getTangent(U,e)}copy(U){return super.copy(U),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Lo=class extends At{constructor(U=new K0,e=new K0,$=new K0){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=U,this.v1=e,this.v2=$}getPoint(U,e=new K0){let $=e,i=this.v0,a=this.v1,s=this.v2;return $.set(Ya(U,i.x,a.x,s.x),Ya(U,i.y,a.y,s.y)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},W_=class extends At{constructor(U=new u,e=new u,$=new u){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=U,this.v1=e,this.v2=$}getPoint(U,e=new u){let $=e,i=this.v0,a=this.v1,s=this.v2;return $.set(Ya(U,i.x,a.x,s.x),Ya(U,i.y,a.y,s.y),Ya(U,i.z,a.z,s.z)),$}copy(U){return super.copy(U),this.v0.copy(U.v0),this.v1.copy(U.v1),this.v2.copy(U.v2),this}toJSON(){let U=super.toJSON();return U.v0=this.v0.toArray(),U.v1=this.v1.toArray(),U.v2=this.v2.toArray(),U}fromJSON(U){return super.fromJSON(U),this.v0.fromArray(U.v0),this.v1.fromArray(U.v1),this.v2.fromArray(U.v2),this}},Fo=class extends At{constructor(U=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=U}getPoint(U,e=new K0){let $=e,i=this.points,a=(i.length-1)*U,s=Math.floor(a),_=a-s,c=i[s===0?s:s-1],n=i[s],o=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return $.set(Ul(_,c.x,n.x,o.x,d.x),Ul(_,c.y,n.y,o.y,d.y)),$}copy(U){super.copy(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(i.clone())}return this}toJSON(){let U=super.toJSON();U.points=[];for(let e=0,$=this.points.length;e<$;e++){let i=this.points[e];U.points.push(i.toArray())}return U}fromJSON(U){super.fromJSON(U),this.points=[];for(let e=0,$=U.points.length;e<$;e++){let i=U.points[e];this.points.push(new K0().fromArray(i))}return this}},VD=Object.freeze({__proto__:null,ArcCurve:Ro,CatmullRomCurve3:cs,CubicBezierCurve:Go,CubicBezierCurve3:Xo,EllipseCurve:E_,LineCurve:xo,LineCurve3:fo,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:W_,SplineCurve:Fo});var _i=class t extends iU{constructor(U=1,e=1,$=1,i=32,a=1,s=!1,_=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:U,radiusBottom:e,height:$,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:_,thetaLength:c};let n=this;i=Math.floor(i),a=Math.floor(a);let o=[],d=[],H=[],r=[],h=0,T=[],A=$/2,l=0;P(),s===!1&&(U>0&&D(!0),e>0&&D(!1)),this.setIndex(o),this.setAttribute("position",new F0(d,3)),this.setAttribute("normal",new F0(H,3)),this.setAttribute("uv",new F0(r,2));function P(){let b=new u,m=new u,O=0,K=(e-U)/$;for(let I=0;I<=a;I++){let p=[],B=I/a,S=B*(e-U)+U;for(let G=0;G<=i;G++){let X=G/i,f=X*c+_,Q=Math.sin(f),F=Math.cos(f);m.x=S*Q,m.y=-B*$+A,m.z=S*F,d.push(m.x,m.y,m.z),b.set(Q,K,F).normalize(),H.push(b.x,b.y,b.z),r.push(X,1-B),p.push(h++)}T.push(p)}for(let I=0;I<i;I++)for(let p=0;p<a;p++){let B=T[p][I],S=T[p+1][I],G=T[p+1][I+1],X=T[p][I+1];(U>0||p!==0)&&(o.push(B,S,X),O+=3),(e>0||p!==a-1)&&(o.push(S,G,X),O+=3)}n.addGroup(l,O,0),l+=O}function D(b){let m=h,O=new K0,K=new u,I=0,p=b===!0?U:e,B=b===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,A*B,0),H.push(0,B,0),r.push(.5,.5),h++;let S=h;for(let G=0;G<=i;G++){let f=G/i*c+_,Q=Math.cos(f),F=Math.sin(f);K.x=p*F,K.y=A*B,K.z=p*Q,d.push(K.x,K.y,K.z),H.push(0,B,0),O.x=Q*.5+.5,O.y=F*.5*B+.5,r.push(O.x,O.y),h++}for(let G=0;G<i;G++){let X=m+G,f=S+G;b===!0?o.push(f,f+1,X):o.push(f+1,f,X),I+=3}n.addGroup(l,I,b===!0?1:2),l+=I}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radiusTop,U.radiusBottom,U.height,U.radialSegments,U.heightSegments,U.openEnded,U.thetaStart,U.thetaLength)}};var uo=class t extends iU{constructor(U=[],e=[],$=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:U,indices:e,radius:$,detail:i};let a=[],s=[];_(i),n($),o(),this.setAttribute("position",new F0(a,3)),this.setAttribute("normal",new F0(a.slice(),3)),this.setAttribute("uv",new F0(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function _(P){let D=new u,b=new u,m=new u;for(let O=0;O<e.length;O+=3)r(e[O+0],D),r(e[O+1],b),r(e[O+2],m),c(D,b,m,P)}function c(P,D,b,m){let O=m+1,K=[];for(let I=0;I<=O;I++){K[I]=[];let p=P.clone().lerp(b,I/O),B=D.clone().lerp(b,I/O),S=O-I;for(let G=0;G<=S;G++)G===0&&I===O?K[I][G]=p:K[I][G]=p.clone().lerp(B,G/S)}for(let I=0;I<O;I++)for(let p=0;p<2*(O-I)-1;p++){let B=Math.floor(p/2);p%2===0?(H(K[I][B+1]),H(K[I+1][B]),H(K[I][B])):(H(K[I][B+1]),H(K[I+1][B+1]),H(K[I+1][B]))}}function n(P){let D=new u;for(let b=0;b<a.length;b+=3)D.x=a[b+0],D.y=a[b+1],D.z=a[b+2],D.normalize().multiplyScalar(P),a[b+0]=D.x,a[b+1]=D.y,a[b+2]=D.z}function o(){let P=new u;for(let D=0;D<a.length;D+=3){P.x=a[D+0],P.y=a[D+1],P.z=a[D+2];let b=A(P)/2/Math.PI+.5,m=l(P)/Math.PI+.5;s.push(b,1-m)}h(),d()}function d(){for(let P=0;P<s.length;P+=6){let D=s[P+0],b=s[P+2],m=s[P+4],O=Math.max(D,b,m),K=Math.min(D,b,m);O>.9&&K<.1&&(D<.2&&(s[P+0]+=1),b<.2&&(s[P+2]+=1),m<.2&&(s[P+4]+=1))}}function H(P){a.push(P.x,P.y,P.z)}function r(P,D){let b=P*3;D.x=U[b+0],D.y=U[b+1],D.z=U[b+2]}function h(){let P=new u,D=new u,b=new u,m=new u,O=new K0,K=new K0,I=new K0;for(let p=0,B=0;p<a.length;p+=9,B+=6){P.set(a[p+0],a[p+1],a[p+2]),D.set(a[p+3],a[p+4],a[p+5]),b.set(a[p+6],a[p+7],a[p+8]),O.set(s[B+0],s[B+1]),K.set(s[B+2],s[B+3]),I.set(s[B+4],s[B+5]),m.copy(P).add(D).add(b).divideScalar(3);let S=A(m);T(O,B+0,P,S),T(K,B+2,D,S),T(I,B+4,b,S)}}function T(P,D,b,m){m<0&&P.x===1&&(s[D]=P.x-1),b.x===0&&b.z===0&&(s[D]=m/2/Math.PI+.5)}function A(P){return Math.atan2(P.z,-P.x)}function l(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.vertices,U.indices,U.radius,U.details)}},V_=class t extends uo{constructor(U=1,e=0){let $=(1+Math.sqrt(5))/2,i=1/$,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-$,0,-i,$,0,i,-$,0,i,$,-i,-$,0,-i,$,0,i,-$,0,i,$,0,-$,0,-i,$,0,-i,-$,0,i,$,0,i],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,s,U,e),this.type="DodecahedronGeometry",this.parameters={radius:U,detail:e}}static fromJSON(U){return new t(U.radius,U.detail)}};var qD={triangulate:function(t,U,e=2){let $=U&&U.length,i=$?U[0]*e:t.length,a=xl(t,0,i,e,!0),s=[];if(!a||a.next===a.prev)return s;let _,c,n,o,d,H,r;if($&&(a=ND(t,U,a,e)),t.length>80*e){_=n=t[0],c=o=t[1];for(let h=e;h<i;h+=e)d=t[h],H=t[h+1],d<_&&(_=d),H<c&&(c=H),d>n&&(n=d),H>o&&(o=H);r=Math.max(n-_,o-c),r=r!==0?32767/r:0}return ns(a,s,e,_,c,r,0),s}};function xl(t,U,e,$,i){let a,s;if(i===_B(t,U,e,$)>0)for(a=U;a<e;a+=$)s=el(a,t[a],t[a+1],s);else for(a=e-$;a>=U;a-=$)s=el(a,t[a],t[a+1],s);return s&&ac(s,s.next)&&(rs(s),s=s.next),s}function ci(t,U){if(!t)return t;U||(U=t);let e=t,$;do if($=!1,!e.steiner&&(ac(e,e.next)||CU(e.prev,e,e.next)===0)){if(rs(e),e=U=e.prev,e===e.next)break;$=!0}else e=e.next;while($||e!==U);return U}function ns(t,U,e,$,i,a,s){if(!t)return;!s&&a&&eB(t,$,i,a);let _=t,c,n;for(;t.prev!==t.next;){if(c=t.prev,n=t.next,a?wD(t,$,i,a):jD(t)){U.push(c.i/e|0),U.push(t.i/e|0),U.push(n.i/e|0),rs(t),t=n.next,_=n.next;continue}if(t=n,t===_){s?s===1?(t=ZD(ci(t),U,e),ns(t,U,e,$,i,a,2)):s===2&&YD(t,U,e,$,i,a):ns(ci(t),U,e,$,i,a,1);break}}}function jD(t){let U=t.prev,e=t,$=t.next;if(CU(U,e,$)>=0)return!1;let i=U.x,a=e.x,s=$.x,_=U.y,c=e.y,n=$.y,o=i<a?i<s?i:s:a<s?a:s,d=_<c?_<n?_:n:c<n?c:n,H=i>a?i>s?i:s:a>s?a:s,r=_>c?_>n?_:n:c>n?c:n,h=$.next;for(;h!==U;){if(h.x>=o&&h.x<=H&&h.y>=d&&h.y<=r&&Ei(i,_,a,c,s,n,h.x,h.y)&&CU(h.prev,h,h.next)>=0)return!1;h=h.next}return!0}function wD(t,U,e,$){let i=t.prev,a=t,s=t.next;if(CU(i,a,s)>=0)return!1;let _=i.x,c=a.x,n=s.x,o=i.y,d=a.y,H=s.y,r=_<c?_<n?_:n:c<n?c:n,h=o<d?o<H?o:H:d<H?d:H,T=_>c?_>n?_:n:c>n?c:n,A=o>d?o>H?o:H:d>H?d:H,l=ko(r,h,U,e,$),P=ko(T,A,U,e,$),D=t.prevZ,b=t.nextZ;for(;D&&D.z>=l&&b&&b.z<=P;){if(D.x>=r&&D.x<=T&&D.y>=h&&D.y<=A&&D!==i&&D!==s&&Ei(_,o,c,d,n,H,D.x,D.y)&&CU(D.prev,D,D.next)>=0||(D=D.prevZ,b.x>=r&&b.x<=T&&b.y>=h&&b.y<=A&&b!==i&&b!==s&&Ei(_,o,c,d,n,H,b.x,b.y)&&CU(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;D&&D.z>=l;){if(D.x>=r&&D.x<=T&&D.y>=h&&D.y<=A&&D!==i&&D!==s&&Ei(_,o,c,d,n,H,D.x,D.y)&&CU(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;b&&b.z<=P;){if(b.x>=r&&b.x<=T&&b.y>=h&&b.y<=A&&b!==i&&b!==s&&Ei(_,o,c,d,n,H,b.x,b.y)&&CU(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ZD(t,U,e){let $=t;do{let i=$.prev,a=$.next.next;!ac(i,a)&&fl(i,$,$.next,a)&&os(i,a)&&os(a,i)&&(U.push(i.i/e|0),U.push($.i/e|0),U.push(a.i/e|0),rs($),rs($.next),$=t=a),$=$.next}while($!==t);return ci($)}function YD(t,U,e,$,i,a){let s=t;do{let _=s.next.next;for(;_!==s.prev;){if(s.i!==_.i&&iB(s,_)){let c=Ll(s,_);s=ci(s,s.next),c=ci(c,c.next),ns(s,U,e,$,i,a,0),ns(c,U,e,$,i,a,0);return}_=_.next}s=s.next}while(s!==t)}function ND(t,U,e,$){let i=[],a,s,_,c,n;for(a=0,s=U.length;a<s;a++)_=U[a]*$,c=a<s-1?U[a+1]*$:t.length,n=xl(t,_,c,$,!1),n===n.next&&(n.steiner=!0),i.push($B(n));for(i.sort(yD),a=0;a<i.length;a++)e=vD(i[a],e);return e}function yD(t,U){return t.x-U.x}function vD(t,U){let e=zD(t,U);if(!e)return U;let $=Ll(e,t);return ci($,$.next),ci(e,e.next)}function zD(t,U){let e=U,$=-1/0,i,a=t.x,s=t.y;do{if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let H=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(H<=a&&H>$&&($=H,i=e.x<e.next.x?e:e.next,H===a))return i}e=e.next}while(e!==U);if(!i)return null;let _=i,c=i.x,n=i.y,o=1/0,d;e=i;do a>=e.x&&e.x>=c&&a!==e.x&&Ei(s<n?a:$,s,c,n,s<n?$:a,s,e.x,e.y)&&(d=Math.abs(s-e.y)/(a-e.x),os(e,t)&&(d<o||d===o&&(e.x>i.x||e.x===i.x&&UB(i,e)))&&(i=e,o=d)),e=e.next;while(e!==_);return i}function UB(t,U){return CU(t.prev,t,U.prev)<0&&CU(U.next,t,t.next)<0}function eB(t,U,e,$){let i=t;do i.z===0&&(i.z=ko(i.x,i.y,U,e,$)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==t);i.prevZ.nextZ=null,i.prevZ=null,tB(i)}function tB(t){let U,e,$,i,a,s,_,c,n=1;do{for(e=t,t=null,a=null,s=0;e;){for(s++,$=e,_=0,U=0;U<n&&(_++,$=$.nextZ,!!$);U++);for(c=n;_>0||c>0&&$;)_!==0&&(c===0||!$||e.z<=$.z)?(i=e,e=e.nextZ,_--):(i=$,$=$.nextZ,c--),a?a.nextZ=i:t=i,i.prevZ=a,a=i;e=$}a.nextZ=null,n*=2}while(s>1);return t}function ko(t,U,e,$,i){return t=(t-e)*i|0,U=(U-$)*i|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,U=(U|U<<8)&16711935,U=(U|U<<4)&252645135,U=(U|U<<2)&858993459,U=(U|U<<1)&1431655765,t|U<<1}function $B(t){let U=t,e=t;do(U.x<e.x||U.x===e.x&&U.y<e.y)&&(e=U),U=U.next;while(U!==t);return e}function Ei(t,U,e,$,i,a,s,_){return(i-s)*(U-_)>=(t-s)*(a-_)&&(t-s)*($-_)>=(e-s)*(U-_)&&(e-s)*(a-_)>=(i-s)*($-_)}function iB(t,U){return t.next.i!==U.i&&t.prev.i!==U.i&&!aB(t,U)&&(os(t,U)&&os(U,t)&&sB(t,U)&&(CU(t.prev,t,U.prev)||CU(t,U.prev,U))||ac(t,U)&&CU(t.prev,t,t.next)>0&&CU(U.prev,U,U.next)>0)}function CU(t,U,e){return(U.y-t.y)*(e.x-U.x)-(U.x-t.x)*(e.y-U.y)}function ac(t,U){return t.x===U.x&&t.y===U.y}function fl(t,U,e,$){let i=T_(CU(t,U,e)),a=T_(CU(t,U,$)),s=T_(CU(e,$,t)),_=T_(CU(e,$,U));return!!(i!==a&&s!==_||i===0&&A_(t,e,U)||a===0&&A_(t,$,U)||s===0&&A_(e,t,$)||_===0&&A_(e,U,$))}function A_(t,U,e){return U.x<=Math.max(t.x,e.x)&&U.x>=Math.min(t.x,e.x)&&U.y<=Math.max(t.y,e.y)&&U.y>=Math.min(t.y,e.y)}function T_(t){return t>0?1:t<0?-1:0}function aB(t,U){let e=t;do{if(e.i!==t.i&&e.next.i!==t.i&&e.i!==U.i&&e.next.i!==U.i&&fl(e,e.next,t,U))return!0;e=e.next}while(e!==t);return!1}function os(t,U){return CU(t.prev,t,t.next)<0?CU(t,U,t.next)>=0&&CU(t,t.prev,U)>=0:CU(t,U,t.prev)<0||CU(t,t.next,U)<0}function sB(t,U){let e=t,$=!1,i=(t.x+U.x)/2,a=(t.y+U.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&($=!$),e=e.next;while(e!==t);return $}function Ll(t,U){let e=new Co(t.i,t.x,t.y),$=new Co(U.i,U.x,U.y),i=t.next,a=U.prev;return t.next=U,U.prev=t,e.next=i,i.prev=e,$.next=e,e.prev=$,a.next=$,$.prev=a,$}function el(t,U,e,$){let i=new Co(t,U,e);return $?(i.next=$.next,i.prev=$,$.next.prev=i,$.next=i):(i.prev=i,i.next=i),i}function rs(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Co(t,U,e){this.i=t,this.x=U,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _B(t,U,e,$){let i=0;for(let a=U,s=e-$;a<e;a+=$)i+=(t[s]-t[a])*(t[a+1]+t[s+1]),s=a;return i}var ds=class t{static area(U){let e=U.length,$=0;for(let i=e-1,a=0;a<e;i=a++)$+=U[i].x*U[a].y-U[a].x*U[i].y;return $*.5}static isClockWise(U){return t.area(U)<0}static triangulateShape(U,e){let $=[],i=[],a=[];tl(U),$l($,U);let s=U.length;e.forEach(tl);for(let c=0;c<e.length;c++)i.push(s),s+=e[c].length,$l($,e[c]);let _=qD.triangulate($,i);for(let c=0;c<_.length;c+=3)a.push(_.slice(c,c+3));return a}};function tl(t){let U=t.length;U>2&&t[U-1].equals(t[0])&&t.pop()}function $l(t,U){for(let e=0;e<U.length;e++)t.push(U[e].x),t.push(U[e].y)}var ia=class t extends iU{constructor(U=1,e=32,$=16,i=0,a=Math.PI*2,s=0,_=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:U,widthSegments:e,heightSegments:$,phiStart:i,phiLength:a,thetaStart:s,thetaLength:_},e=Math.max(3,Math.floor(e)),$=Math.max(2,Math.floor($));let c=Math.min(s+_,Math.PI),n=0,o=[],d=new u,H=new u,r=[],h=[],T=[],A=[];for(let l=0;l<=$;l++){let P=[],D=l/$,b=0;l===0&&s===0?b=.5/e:l===$&&c===Math.PI&&(b=-.5/e);for(let m=0;m<=e;m++){let O=m/e;d.x=-U*Math.cos(i+O*a)*Math.sin(s+D*_),d.y=U*Math.cos(s+D*_),d.z=U*Math.sin(i+O*a)*Math.sin(s+D*_),h.push(d.x,d.y,d.z),H.copy(d).normalize(),T.push(H.x,H.y,H.z),A.push(O+b,1-D),P.push(n++)}o.push(P)}for(let l=0;l<$;l++)for(let P=0;P<e;P++){let D=o[l][P+1],b=o[l][P],m=o[l+1][P],O=o[l+1][P+1];(l!==0||s>0)&&r.push(D,b,O),(l!==$-1||c<Math.PI)&&r.push(b,m,O)}this.setIndex(r),this.setAttribute("position",new F0(h,3)),this.setAttribute("normal",new F0(T,3)),this.setAttribute("uv",new F0(A,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radius,U.widthSegments,U.heightSegments,U.phiStart,U.phiLength,U.thetaStart,U.thetaLength)}};var ni=class t extends iU{constructor(U=1,e=.4,$=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:U,tube:e,radialSegments:$,tubularSegments:i,arc:a},$=Math.floor($),i=Math.floor(i);let s=[],_=[],c=[],n=[],o=new u,d=new u,H=new u;for(let r=0;r<=$;r++)for(let h=0;h<=i;h++){let T=h/i*a,A=r/$*Math.PI*2;d.x=(U+e*Math.cos(A))*Math.cos(T),d.y=(U+e*Math.cos(A))*Math.sin(T),d.z=e*Math.sin(A),_.push(d.x,d.y,d.z),o.x=U*Math.cos(T),o.y=U*Math.sin(T),H.subVectors(d,o).normalize(),c.push(H.x,H.y,H.z),n.push(h/i),n.push(r/$)}for(let r=1;r<=$;r++)for(let h=1;h<=i;h++){let T=(i+1)*r+h-1,A=(i+1)*(r-1)+h-1,l=(i+1)*(r-1)+h,P=(i+1)*r+h;s.push(T,A,P),s.push(A,l,P)}this.setIndex(s),this.setAttribute("position",new F0(_,3)),this.setAttribute("normal",new F0(c,3)),this.setAttribute("uv",new F0(n,2))}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}static fromJSON(U){return new t(U.radius,U.tube,U.radialSegments,U.tubularSegments,U.arc)}};var q_=class t extends iU{constructor(U=new W_(new u(-1,-1,0),new u(-1,1,0),new u(1,1,0)),e=64,$=1,i=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:U,tubularSegments:e,radius:$,radialSegments:i,closed:a};let s=U.computeFrenetFrames(e,a);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let _=new u,c=new u,n=new K0,o=new u,d=[],H=[],r=[],h=[];T(),this.setIndex(h),this.setAttribute("position",new F0(d,3)),this.setAttribute("normal",new F0(H,3)),this.setAttribute("uv",new F0(r,2));function T(){for(let D=0;D<e;D++)A(D);A(a===!1?e:0),P(),l()}function A(D){o=U.getPointAt(D/e,o);let b=s.normals[D],m=s.binormals[D];for(let O=0;O<=i;O++){let K=O/i*Math.PI*2,I=Math.sin(K),p=-Math.cos(K);c.x=p*b.x+I*m.x,c.y=p*b.y+I*m.y,c.z=p*b.z+I*m.z,c.normalize(),H.push(c.x,c.y,c.z),_.x=o.x+$*c.x,_.y=o.y+$*c.y,_.z=o.z+$*c.z,d.push(_.x,_.y,_.z)}}function l(){for(let D=1;D<=e;D++)for(let b=1;b<=i;b++){let m=(i+1)*(D-1)+(b-1),O=(i+1)*D+(b-1),K=(i+1)*D+b,I=(i+1)*(D-1)+b;h.push(m,O,I),h.push(O,K,I)}}function P(){for(let D=0;D<=e;D++)for(let b=0;b<=i;b++)n.x=D/e,n.y=b/i,r.push(n.x,n.y)}}copy(U){return super.copy(U),this.parameters=Object.assign({},U.parameters),this}toJSON(){let U=super.toJSON();return U.path=this.parameters.path.toJSON(),U}static fromJSON(U){return new t(new VD[U.path.type]().fromJSON(U.path),U.tubularSegments,U.radius,U.radialSegments,U.closed)}};var aa=class extends Be{static get type(){return"MeshStandardMaterial"}constructor(U){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new f0(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new f0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.defines={STANDARD:""},this.color.copy(U.color),this.roughness=U.roughness,this.metalness=U.metalness,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.roughnessMap=U.roughnessMap,this.metalnessMap=U.metalnessMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.envMapIntensity=U.envMapIntensity,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}},Ee=class extends aa{static get type(){return"MeshPhysicalMaterial"}constructor(U){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new K0(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new f0(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new f0(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new f0(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(U)}get anisotropy(){return this._anisotropy}set anisotropy(U){this._anisotropy>0!=U>0&&this.version++,this._anisotropy=U}get clearcoat(){return this._clearcoat}set clearcoat(U){this._clearcoat>0!=U>0&&this.version++,this._clearcoat=U}get iridescence(){return this._iridescence}set iridescence(U){this._iridescence>0!=U>0&&this.version++,this._iridescence=U}get dispersion(){return this._dispersion}set dispersion(U){this._dispersion>0!=U>0&&this.version++,this._dispersion=U}get sheen(){return this._sheen}set sheen(U){this._sheen>0!=U>0&&this.version++,this._sheen=U}get transmission(){return this._transmission}set transmission(U){this._transmission>0!=U>0&&this.version++,this._transmission=U}copy(U){return super.copy(U),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=U.anisotropy,this.anisotropyRotation=U.anisotropyRotation,this.anisotropyMap=U.anisotropyMap,this.clearcoat=U.clearcoat,this.clearcoatMap=U.clearcoatMap,this.clearcoatRoughness=U.clearcoatRoughness,this.clearcoatRoughnessMap=U.clearcoatRoughnessMap,this.clearcoatNormalMap=U.clearcoatNormalMap,this.clearcoatNormalScale.copy(U.clearcoatNormalScale),this.dispersion=U.dispersion,this.ior=U.ior,this.iridescence=U.iridescence,this.iridescenceMap=U.iridescenceMap,this.iridescenceIOR=U.iridescenceIOR,this.iridescenceThicknessRange=[...U.iridescenceThicknessRange],this.iridescenceThicknessMap=U.iridescenceThicknessMap,this.sheen=U.sheen,this.sheenColor.copy(U.sheenColor),this.sheenColorMap=U.sheenColorMap,this.sheenRoughness=U.sheenRoughness,this.sheenRoughnessMap=U.sheenRoughnessMap,this.transmission=U.transmission,this.transmissionMap=U.transmissionMap,this.thickness=U.thickness,this.thicknessMap=U.thicknessMap,this.attenuationDistance=U.attenuationDistance,this.attenuationColor.copy(U.attenuationColor),this.specularIntensity=U.specularIntensity,this.specularIntensityMap=U.specularIntensityMap,this.specularColor.copy(U.specularColor),this.specularColorMap=U.specularColorMap,this}},Ft=class extends Be{static get type(){return"MeshPhongMaterial"}constructor(U){super(),this.isMeshPhongMaterial=!0,this.color=new f0(16777215),this.specular=new f0(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new f0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ve,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.specular.copy(U.specular),this.shininess=U.shininess,this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}};var ut=class extends Be{static get type(){return"MeshLambertMaterial"}constructor(U){super(),this.isMeshLambertMaterial=!0,this.color=new f0(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new f0(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new K0(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ve,this.combine=z_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(U)}copy(U){return super.copy(U),this.color.copy(U.color),this.map=U.map,this.lightMap=U.lightMap,this.lightMapIntensity=U.lightMapIntensity,this.aoMap=U.aoMap,this.aoMapIntensity=U.aoMapIntensity,this.emissive.copy(U.emissive),this.emissiveMap=U.emissiveMap,this.emissiveIntensity=U.emissiveIntensity,this.bumpMap=U.bumpMap,this.bumpScale=U.bumpScale,this.normalMap=U.normalMap,this.normalMapType=U.normalMapType,this.normalScale.copy(U.normalScale),this.displacementMap=U.displacementMap,this.displacementScale=U.displacementScale,this.displacementBias=U.displacementBias,this.specularMap=U.specularMap,this.alphaMap=U.alphaMap,this.envMap=U.envMap,this.envMapRotation.copy(U.envMapRotation),this.combine=U.combine,this.reflectivity=U.reflectivity,this.refractionRatio=U.refractionRatio,this.wireframe=U.wireframe,this.wireframeLinewidth=U.wireframeLinewidth,this.wireframeLinecap=U.wireframeLinecap,this.wireframeLinejoin=U.wireframeLinejoin,this.flatShading=U.flatShading,this.fog=U.fog,this}};function b_(t,U,e){return!t||!e&&t.constructor===U?t:typeof U.BYTES_PER_ELEMENT=="number"?new U(t):Array.prototype.slice.call(t)}function cB(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function nB(t){function U(i,a){return t[i]-t[a]}let e=t.length,$=new Array(e);for(let i=0;i!==e;++i)$[i]=i;return $.sort(U),$}function il(t,U,e){let $=t.length,i=new t.constructor($);for(let a=0,s=0;s!==$;++a){let _=e[a]*U;for(let c=0;c!==U;++c)i[s++]=t[_+c]}return i}function Fl(t,U,e,$){let i=1,a=t[0];for(;a!==void 0&&a[$]===void 0;)a=t[i++];if(a===void 0)return;let s=a[$];if(s!==void 0)if(Array.isArray(s))do s=a[$],s!==void 0&&(U.push(a.time),e.push.apply(e,s)),a=t[i++];while(a!==void 0);else if(s.toArray!==void 0)do s=a[$],s!==void 0&&(U.push(a.time),s.toArray(e,e.length)),a=t[i++];while(a!==void 0);else do s=a[$],s!==void 0&&(U.push(a.time),e.push(s)),a=t[i++];while(a!==void 0)}var F$=class{constructor(U,e,$,i){this.parameterPositions=U,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor($),this.sampleValues=e,this.valueSize=$,this.settings=null,this.DefaultSettings_={}}evaluate(U){let e=this.parameterPositions,$=this._cachedIndex,i=e[$],a=e[$-1];t:{U:{let s;e:{$:if(!(U<i)){for(let _=$+2;;){if(i===void 0){if(U<a)break $;return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}if($===_)break;if(a=i,i=e[++$],U<i)break U}s=e.length;break e}if(!(U>=a)){let _=e[1];U<_&&($=2,a=_);for(let c=$-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if($===c)break;if(i=a,a=e[--$-1],U>=a)break U}s=$,$=0;break e}break t}for(;$<s;){let _=$+s>>>1;U<e[_]?s=_:$=_+1}if(i=e[$],a=e[$-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return $=e.length,this._cachedIndex=$,this.copySampleValue_($-1)}this._cachedIndex=$,this.intervalChanged_($,a,i)}return this.interpolate_($,a,U,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(U){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=U*i;for(let s=0;s!==i;++s)e[s]=$[a+s];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jo=class extends F${constructor(U,e,$,i){super(U,e,$,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wd,endingEnd:Wd}}intervalChanged_(U,e,$){let i=this.parameterPositions,a=U-2,s=U+1,_=i[a],c=i[s];if(_===void 0)switch(this.getSettings_().endingStart){case Vd:a=U,_=2*e-$;break;case qd:a=i.length-2,_=e+i[a]-i[a+1];break;default:a=U,_=$}if(c===void 0)switch(this.getSettings_().endingEnd){case Vd:s=U,c=2*$-e;break;case qd:s=1,c=$+i[1]-i[0];break;default:s=U-1,c=e}let n=($-e)*.5,o=this.valueSize;this._weightPrev=n/(e-_),this._weightNext=n/(c-$),this._offsetPrev=a*o,this._offsetNext=s*o}interpolate_(U,e,$,i){let a=this.resultBuffer,s=this.sampleValues,_=this.valueSize,c=U*_,n=c-_,o=this._offsetPrev,d=this._offsetNext,H=this._weightPrev,r=this._weightNext,h=($-e)/(i-e),T=h*h,A=T*h,l=-H*A+2*H*T-H*h,P=(1+H)*A+(-1.5-2*H)*T+(-.5+H)*h+1,D=(-1-r)*A+(1.5+r)*T+.5*h,b=r*A-r*T;for(let m=0;m!==_;++m)a[m]=l*s[o+m]+P*s[n+m]+D*s[c+m]+b*s[d+m];return a}},go=class extends F${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U,e,$,i){let a=this.resultBuffer,s=this.sampleValues,_=this.valueSize,c=U*_,n=c-_,o=($-e)/(i-e),d=1-o;for(let H=0;H!==_;++H)a[H]=s[n+H]*d+s[c+H]*o;return a}},Qo=class extends F${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U){return this.copySampleValue_(U-1)}},Ut=class{constructor(U,e,$,i){if(U===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+U);this.name=U,this.times=b_(e,this.TimeBufferType),this.values=b_($,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(U){let e=U.constructor,$;if(e.toJSON!==this.toJSON)$=e.toJSON(U);else{$={name:U.name,times:b_(U.times,Array),values:b_(U.values,Array)};let i=U.getInterpolation();i!==U.DefaultInterpolation&&($.interpolation=i)}return $.type=U.ValueTypeName,$}InterpolantFactoryMethodDiscrete(U){return new Qo(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodLinear(U){return new go(this.times,this.values,this.getValueSize(),U)}InterpolantFactoryMethodSmooth(U){return new Jo(this.times,this.values,this.getValueSize(),U)}setInterpolation(U){let e;switch(U){case vi:e=this.InterpolantFactoryMethodDiscrete;break;case zi:e=this.InterpolantFactoryMethodLinear;break;case jc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let $="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(U!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error($);return console.warn("THREE.KeyframeTrack:",$),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vi;case this.InterpolantFactoryMethodLinear:return zi;case this.InterpolantFactoryMethodSmooth:return jc}}getValueSize(){return this.values.length/this.times.length}shift(U){if(U!==0){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]+=U}return this}scale(U){if(U!==1){let e=this.times;for(let $=0,i=e.length;$!==i;++$)e[$]*=U}return this}trim(U,e){let $=this.times,i=$.length,a=0,s=i-1;for(;a!==i&&$[a]<U;)++a;for(;s!==-1&&$[s]>e;)--s;if(++s,a!==0||s!==i){a>=s&&(s=Math.max(s,1),a=s-1);let _=this.getValueSize();this.times=$.slice(a,s),this.values=this.values.slice(a*_,s*_)}return this}validate(){let U=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),U=!1);let $=this.times,i=this.values,a=$.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),U=!1);let s=null;for(let _=0;_!==a;_++){let c=$[_];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,_,c),U=!1;break}if(s!==null&&s>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,_,c,s),U=!1;break}s=c}if(i!==void 0&&cB(i))for(let _=0,c=i.length;_!==c;++_){let n=i[_];if(isNaN(n)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,_,n),U=!1;break}}return U}optimize(){let U=this.times.slice(),e=this.values.slice(),$=this.getValueSize(),i=this.getInterpolation()===jc,a=U.length-1,s=1;for(let _=1;_<a;++_){let c=!1,n=U[_],o=U[_+1];if(n!==o&&(_!==1||n!==U[0]))if(i)c=!0;else{let d=_*$,H=d-$,r=d+$;for(let h=0;h!==$;++h){let T=e[d+h];if(T!==e[H+h]||T!==e[r+h]){c=!0;break}}}if(c){if(_!==s){U[s]=U[_];let d=_*$,H=s*$;for(let r=0;r!==$;++r)e[H+r]=e[d+r]}++s}}if(a>0){U[s]=U[a];for(let _=a*$,c=s*$,n=0;n!==$;++n)e[c+n]=e[_+n];++s}return s!==U.length?(this.times=U.slice(0,s),this.values=e.slice(0,s*$)):(this.times=U,this.values=e),this}clone(){let U=this.times.slice(),e=this.values.slice(),$=this.constructor,i=new $(this.name,U,e);return i.createInterpolant=this.createInterpolant,i}};Ut.prototype.TimeBufferType=Float32Array;Ut.prototype.ValueBufferType=Float32Array;Ut.prototype.DefaultInterpolation=zi;var u$=class extends Ut{constructor(U,e,$){super(U,e,$)}};u$.prototype.ValueTypeName="bool";u$.prototype.ValueBufferType=Array;u$.prototype.DefaultInterpolation=vi;u$.prototype.InterpolantFactoryMethodLinear=void 0;u$.prototype.InterpolantFactoryMethodSmooth=void 0;var j_=class extends Ut{};j_.prototype.ValueTypeName="color";var a$=class extends Ut{};a$.prototype.ValueTypeName="number";var Mo=class extends F${constructor(U,e,$,i){super(U,e,$,i)}interpolate_(U,e,$,i){let a=this.resultBuffer,s=this.sampleValues,_=this.valueSize,c=($-e)/(i-e),n=U*_;for(let o=n+_;n!==o;n+=4)ie.slerpFlat(a,0,s,n-_,s,n,c);return a}},s$=class extends Ut{InterpolantFactoryMethodLinear(U){return new Mo(this.times,this.values,this.getValueSize(),U)}};s$.prototype.ValueTypeName="quaternion";s$.prototype.InterpolantFactoryMethodSmooth=void 0;var k$=class extends Ut{constructor(U,e,$){super(U,e,$)}};k$.prototype.ValueTypeName="string";k$.prototype.ValueBufferType=Array;k$.prototype.DefaultInterpolation=vi;k$.prototype.InterpolantFactoryMethodLinear=void 0;k$.prototype.InterpolantFactoryMethodSmooth=void 0;var _$=class extends Ut{};_$.prototype.ValueTypeName="vector";var w_=class{constructor(U="",e=-1,$=[],i=rT){this.name=U,this.tracks=$,this.duration=e,this.blendMode=i,this.uuid=Ht(),this.duration<0&&this.resetDuration()}static parse(U){let e=[],$=U.tracks,i=1/(U.fps||1);for(let s=0,_=$.length;s!==_;++s)e.push(rB($[s]).scale(i));let a=new this(U.name,U.duration,e,U.blendMode);return a.uuid=U.uuid,a}static toJSON(U){let e=[],$=U.tracks,i={name:U.name,duration:U.duration,tracks:e,uuid:U.uuid,blendMode:U.blendMode};for(let a=0,s=$.length;a!==s;++a)e.push(Ut.toJSON($[a]));return i}static CreateFromMorphTargetSequence(U,e,$,i){let a=e.length,s=[];for(let _=0;_<a;_++){let c=[],n=[];c.push((_+a-1)%a,_,(_+1)%a),n.push(0,1,0);let o=nB(c);c=il(c,1,o),n=il(n,1,o),!i&&c[0]===0&&(c.push(a),n.push(n[0])),s.push(new a$(".morphTargetInfluences["+e[_].name+"]",c,n).scale(1/$))}return new this(U,-1,s)}static findByName(U,e){let $=U;if(!Array.isArray(U)){let i=U;$=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<$.length;i++)if($[i].name===e)return $[i];return null}static CreateClipsFromMorphTargetSequences(U,e,$){let i={},a=/^([\w-]*?)([\d]+)$/;for(let _=0,c=U.length;_<c;_++){let n=U[_],o=n.name.match(a);if(o&&o.length>1){let d=o[1],H=i[d];H||(i[d]=H=[]),H.push(n)}}let s=[];for(let _ in i)s.push(this.CreateFromMorphTargetSequence(_,i[_],e,$));return s}static parseAnimation(U,e){if(!U)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let $=function(d,H,r,h,T){if(r.length!==0){let A=[],l=[];Fl(r,A,l,h),A.length!==0&&T.push(new d(H,A,l))}},i=[],a=U.name||"default",s=U.fps||30,_=U.blendMode,c=U.length||-1,n=U.hierarchy||[];for(let d=0;d<n.length;d++){let H=n[d].keys;if(!(!H||H.length===0))if(H[0].morphTargets){let r={},h;for(h=0;h<H.length;h++)if(H[h].morphTargets)for(let T=0;T<H[h].morphTargets.length;T++)r[H[h].morphTargets[T]]=-1;for(let T in r){let A=[],l=[];for(let P=0;P!==H[h].morphTargets.length;++P){let D=H[h];A.push(D.time),l.push(D.morphTarget===T?1:0)}i.push(new a$(".morphTargetInfluence["+T+"]",A,l))}c=r.length*s}else{let r=".bones["+e[d].name+"]";$(_$,r+".position",H,"pos",i),$(s$,r+".quaternion",H,"rot",i),$(_$,r+".scale",H,"scl",i)}}return i.length===0?null:new this(a,c,i,_)}resetDuration(){let U=this.tracks,e=0;for(let $=0,i=U.length;$!==i;++$){let a=this.tracks[$];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].trim(0,this.duration);return this}validate(){let U=!0;for(let e=0;e<this.tracks.length;e++)U=U&&this.tracks[e].validate();return U}optimize(){for(let U=0;U<this.tracks.length;U++)this.tracks[U].optimize();return this}clone(){let U=[];for(let e=0;e<this.tracks.length;e++)U.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,U,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function oB(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return a$;case"vector":case"vector2":case"vector3":case"vector4":return _$;case"color":return j_;case"quaternion":return s$;case"bool":case"boolean":return u$;case"string":return k$}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function rB(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let U=oB(t.type);if(t.times===void 0){let e=[],$=[];Fl(t.keys,e,$,"value"),t.times=e,t.values=$}return U.parse!==void 0?U.parse(t):new U(t.name,t.times,t.values,t.interpolation)}var R$={enabled:!1,files:{},add:function(t,U){this.enabled!==!1&&(this.files[t]=U)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Eo=class{constructor(U,e,$){let i=this,a=!1,s=0,_=0,c,n=[];this.onStart=void 0,this.onLoad=U,this.onProgress=e,this.onError=$,this.itemStart=function(o){_++,a===!1&&i.onStart!==void 0&&i.onStart(o,s,_),a=!0},this.itemEnd=function(o){s++,i.onProgress!==void 0&&i.onProgress(o,s,_),s===_&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(o){i.onError!==void 0&&i.onError(o)},this.resolveURL=function(o){return c?c(o):o},this.setURLModifier=function(o){return c=o,this},this.addHandler=function(o,d){return n.push(o,d),this},this.removeHandler=function(o){let d=n.indexOf(o);return d!==-1&&n.splice(d,2),this},this.getHandler=function(o){for(let d=0,H=n.length;d<H;d+=2){let r=n[d],h=n[d+1];if(r.global&&(r.lastIndex=0),r.test(o))return h}return null}}},sc=new Eo,c$=class{constructor(U){this.manager=U!==void 0?U:sc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(U,e){let $=this;return new Promise(function(i,a){$.load(U,i,e,a)})}parse(){}setCrossOrigin(U){return this.crossOrigin=U,this}setWithCredentials(U){return this.withCredentials=U,this}setPath(U){return this.path=U,this}setResourcePath(U){return this.resourcePath=U,this}setRequestHeader(U){return this.requestHeader=U,this}};c$.DEFAULT_MATERIAL_NAME="__DEFAULT";var vt={},Wo=class extends Error{constructor(U,e){super(U),this.response=e}},Hs=class extends c${constructor(U){super(U)}load(U,e,$,i){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=R$.get(U);if(a!==void 0)return this.manager.itemStart(U),setTimeout(()=>{e&&e(a),this.manager.itemEnd(U)},0),a;if(vt[U]!==void 0){vt[U].push({onLoad:e,onProgress:$,onError:i});return}vt[U]=[],vt[U].push({onLoad:e,onProgress:$,onError:i});let s=new Request(U,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),_=this.mimeType,c=this.responseType;fetch(s).then(n=>{if(n.status===200||n.status===0){if(n.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||n.body===void 0||n.body.getReader===void 0)return n;let o=vt[U],d=n.body.getReader(),H=n.headers.get("X-File-Size")||n.headers.get("Content-Length"),r=H?parseInt(H):0,h=r!==0,T=0,A=new ReadableStream({start(l){P();function P(){d.read().then(({done:D,value:b})=>{if(D)l.close();else{T+=b.byteLength;let m=new ProgressEvent("progress",{lengthComputable:h,loaded:T,total:r});for(let O=0,K=o.length;O<K;O++){let I=o[O];I.onProgress&&I.onProgress(m)}l.enqueue(b),P()}},D=>{l.error(D)})}}});return new Response(A)}else throw new Wo(`fetch for "${n.url}" responded with ${n.status}: ${n.statusText}`,n)}).then(n=>{switch(c){case"arraybuffer":return n.arrayBuffer();case"blob":return n.blob();case"document":return n.text().then(o=>new DOMParser().parseFromString(o,_));case"json":return n.json();default:if(_===void 0)return n.text();{let d=/charset="?([^;"\s]*)"?/i.exec(_),H=d&&d[1]?d[1].toLowerCase():void 0,r=new TextDecoder(H);return n.arrayBuffer().then(h=>r.decode(h))}}}).then(n=>{R$.add(U,n);let o=vt[U];delete vt[U];for(let d=0,H=o.length;d<H;d++){let r=o[d];r.onLoad&&r.onLoad(n)}}).catch(n=>{let o=vt[U];if(o===void 0)throw this.manager.itemError(U),n;delete vt[U];for(let d=0,H=o.length;d<H;d++){let r=o[d];r.onError&&r.onError(n)}this.manager.itemError(U)}).finally(()=>{this.manager.itemEnd(U)}),this.manager.itemStart(U)}setResponseType(U){return this.responseType=U,this}setMimeType(U){return this.mimeType=U,this}};var Vo=class extends c${constructor(U){super(U)}load(U,e,$,i){this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=this,s=R$.get(U);if(s!==void 0)return a.manager.itemStart(U),setTimeout(function(){e&&e(s),a.manager.itemEnd(U)},0),s;let _=za("img");function c(){o(),R$.add(U,this),e&&e(this),a.manager.itemEnd(U)}function n(d){o(),i&&i(d),a.manager.itemError(U),a.manager.itemEnd(U)}function o(){_.removeEventListener("load",c,!1),_.removeEventListener("error",n,!1)}return _.addEventListener("load",c,!1),_.addEventListener("error",n,!1),U.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(_.crossOrigin=this.crossOrigin),a.manager.itemStart(U),_.src=U,_}};var sa=class extends c${constructor(U){super(U)}load(U,e,$,i){let a=new te,s=new Vo(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(U,function(_){a.image=_,a.needsUpdate=!0,e!==void 0&&e(a)},$,i),a}},_a=class extends HU{constructor(U,e=1){super(),this.isLight=!0,this.type="Light",this.color=new f0(U),this.intensity=e}dispose(){}copy(U,e){return super.copy(U,e),this.color.copy(U.color),this.intensity=U.intensity,this}toJSON(U){let e=super.toJSON(U);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Z_=class extends _a{constructor(U,e,$){super(U,$),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(HU.DEFAULT_UP),this.updateMatrix(),this.groundColor=new f0(e)}copy(U,e){return super.copy(U,e),this.groundColor.copy(U.groundColor),this}},mn=new N0,al=new u,sl=new u,ls=class{constructor(U){this.camera=U,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K0(512,512),this.map=null,this.mapPass=null,this.matrix=new N0,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ts,this._frameExtents=new K0(1,1),this._viewportCount=1,this._viewports=[new sU(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(U){let e=this.camera,$=this.matrix;al.setFromMatrixPosition(U.matrixWorld),e.position.copy(al),sl.setFromMatrixPosition(U.target.matrixWorld),e.lookAt(sl),e.updateMatrixWorld(),mn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mn),$.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),$.multiply(mn)}getViewport(U){return this._viewports[U]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(U){return this.camera=U.camera.clone(),this.intensity=U.intensity,this.bias=U.bias,this.radius=U.radius,this.mapSize.copy(U.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let U={};return this.intensity!==1&&(U.intensity=this.intensity),this.bias!==0&&(U.bias=this.bias),this.normalBias!==0&&(U.normalBias=this.normalBias),this.radius!==1&&(U.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(U.mapSize=this.mapSize.toArray()),U.camera=this.camera.toJSON(!1).object,delete U.camera.matrix,U}},qo=class extends ls{constructor(){super(new YU(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(U){let e=this.camera,$=Ua*2*U.angle*this.focus,i=this.mapSize.width/this.mapSize.height,a=U.distance||e.far;($!==e.fov||i!==e.aspect||a!==e.far)&&(e.fov=$,e.aspect=i,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(U)}copy(U){return super.copy(U),this.focus=U.focus,this}},Y_=class extends _a{constructor(U,e,$=0,i=Math.PI/3,a=0,s=2){super(U,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(HU.DEFAULT_UP),this.updateMatrix(),this.target=new HU,this.distance=$,this.angle=i,this.penumbra=a,this.decay=s,this.map=null,this.shadow=new qo}get power(){return this.intensity*Math.PI}set power(U){this.intensity=U/Math.PI}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.angle=U.angle,this.penumbra=U.penumbra,this.decay=U.decay,this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}},_l=new N0,Ea=new u,Sn=new u,jo=class extends ls{constructor(){super(new YU(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new K0(4,2),this._viewportCount=6,this._viewports=[new sU(2,1,1,1),new sU(0,1,1,1),new sU(3,1,1,1),new sU(1,1,1,1),new sU(3,0,1,1),new sU(1,0,1,1)],this._cubeDirections=[new u(1,0,0),new u(-1,0,0),new u(0,0,1),new u(0,0,-1),new u(0,1,0),new u(0,-1,0)],this._cubeUps=[new u(0,1,0),new u(0,1,0),new u(0,1,0),new u(0,1,0),new u(0,0,1),new u(0,0,-1)]}updateMatrices(U,e=0){let $=this.camera,i=this.matrix,a=U.distance||$.far;a!==$.far&&($.far=a,$.updateProjectionMatrix()),Ea.setFromMatrixPosition(U.matrixWorld),$.position.copy(Ea),Sn.copy($.position),Sn.add(this._cubeDirections[e]),$.up.copy(this._cubeUps[e]),$.lookAt(Sn),$.updateMatrixWorld(),i.makeTranslation(-Ea.x,-Ea.y,-Ea.z),_l.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l)}},N_=class extends _a{constructor(U,e,$=0,i=2){super(U,e),this.isPointLight=!0,this.type="PointLight",this.distance=$,this.decay=i,this.shadow=new jo}get power(){return this.intensity*4*Math.PI}set power(U){this.intensity=U/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(U,e){return super.copy(U,e),this.distance=U.distance,this.decay=U.decay,this.shadow=U.shadow.clone(),this}},wo=class extends ls{constructor(){super(new f$(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ca=class extends _a{constructor(U,e){super(U,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(HU.DEFAULT_UP),this.updateMatrix(),this.target=new HU,this.shadow=new wo}dispose(){this.shadow.dispose()}copy(U){return super.copy(U),this.target=U.target.clone(),this.shadow=U.shadow.clone(),this}};var C$=class{static decodeText(U){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(U);let e="";for(let $=0,i=U.length;$<i;$++)e+=String.fromCharCode(U[$]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(U){let e=U.lastIndexOf("/");return e===-1?"./":U.slice(0,e+1)}static resolveURL(U,e){return typeof U!="string"||U===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(U)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(U)||/^data:.*,.*$/i.test(U)||/^blob:.*$/i.test(U)?U:e+U)}},na=class extends iU{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(U){return super.copy(U),this.instanceCount=U.instanceCount,this}toJSON(){let U=super.toJSON();return U.instanceCount=this.instanceCount,U.isInstancedBufferGeometry=!0,U}};var y_=class extends c${constructor(U){super(U),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(U){return this.options=U,this}load(U,e,$,i){U===void 0&&(U=""),this.path!==void 0&&(U=this.path+U),U=this.manager.resolveURL(U);let a=this,s=R$.get(U);if(s!==void 0){if(a.manager.itemStart(U),s.then){s.then(n=>{e&&e(n),a.manager.itemEnd(U)}).catch(n=>{i&&i(n)});return}return setTimeout(function(){e&&e(s),a.manager.itemEnd(U)},0),s}let _={};_.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",_.headers=this.requestHeader;let c=fetch(U,_).then(function(n){return n.blob()}).then(function(n){return createImageBitmap(n,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(n){return R$.add(U,n),e&&e(n),a.manager.itemEnd(U),n}).catch(function(n){i&&i(n),R$.remove(U),a.manager.itemError(U),a.manager.itemEnd(U)});R$.add(U,c),a.manager.itemStart(U)}};var cr="\\[\\]\\.:\\/",dB=new RegExp("["+cr+"]","g"),nr="[^"+cr+"]",HB="[^"+cr.replace("\\.","")+"]",lB=/((?:WC+[\/:])*)/.source.replace("WC",nr),hB=/(WCOD+)?/.source.replace("WCOD",HB),AB=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nr),TB=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nr),bB=new RegExp("^"+lB+hB+AB+TB+"$"),IB=["material","materials","bones","map"],Zo=class{constructor(U,e,$){let i=$||RU.parseTrackName(e);this._targetGroup=U,this._bindings=U.subscribe_(e,i)}getValue(U,e){this.bind();let $=this._targetGroup.nCachedObjects_,i=this._bindings[$];i!==void 0&&i.getValue(U,e)}setValue(U,e){let $=this._bindings;for(let i=this._targetGroup.nCachedObjects_,a=$.length;i!==a;++i)$[i].setValue(U,e)}bind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=U.length;e!==$;++e)U[e].bind()}unbind(){let U=this._bindings;for(let e=this._targetGroup.nCachedObjects_,$=U.length;e!==$;++e)U[e].unbind()}},RU=class t{constructor(U,e,$){this.path=e,this.parsedPath=$||t.parseTrackName(e),this.node=t.findNode(U,this.parsedPath.nodeName),this.rootNode=U,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(U,e,$){return U&&U.isAnimationObjectGroup?new t.Composite(U,e,$):new t(U,e,$)}static sanitizeNodeName(U){return U.replace(/\s/g,"_").replace(dB,"")}static parseTrackName(U){let e=bB.exec(U);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+U);let $={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=$.nodeName&&$.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let a=$.nodeName.substring(i+1);IB.indexOf(a)!==-1&&($.nodeName=$.nodeName.substring(0,i),$.objectName=a)}if($.propertyName===null||$.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+U);return $}static findNode(U,e){if(e===void 0||e===""||e==="."||e===-1||e===U.name||e===U.uuid)return U;if(U.skeleton){let $=U.skeleton.getBoneByName(e);if($!==void 0)return $}if(U.children){let $=function(a){for(let s=0;s<a.length;s++){let _=a[s];if(_.name===e||_.uuid===e)return _;let c=$(_.children);if(c)return c}return null},i=$(U.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(U,e){U[e]=this.targetObject[this.propertyName]}_getValue_array(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)U[e++]=$[i]}_getValue_arrayElement(U,e){U[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(U,e){this.resolvedProperty.toArray(U,e)}_setValue_direct(U,e){this.targetObject[this.propertyName]=U[e]}_setValue_direct_setNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(U,e){this.targetObject[this.propertyName]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++]}_setValue_array_setNeedsUpdate(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(U,e){let $=this.resolvedProperty;for(let i=0,a=$.length;i!==a;++i)$[i]=U[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(U,e){this.resolvedProperty[this.propertyIndex]=U[e]}_setValue_arrayElement_setNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty[this.propertyIndex]=U[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(U,e){this.resolvedProperty.fromArray(U,e)}_setValue_fromArray_setNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(U,e){this.resolvedProperty.fromArray(U,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(U,e){this.bind(),this.getValue(U,e)}_setValue_unbound(U,e){this.bind(),this.setValue(U,e)}bind(){let U=this.node,e=this.parsedPath,$=e.objectName,i=e.propertyName,a=e.propertyIndex;if(U||(U=t.findNode(this.rootNode,e.nodeName),this.node=U),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!U){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if($){let n=e.objectIndex;switch($){case"materials":if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}U=U.material.materials;break;case"bones":if(!U.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}U=U.skeleton.bones;for(let o=0;o<U.length;o++)if(U[o].name===n){n=o;break}break;case"map":if("map"in U){U=U.map;break}if(!U.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!U.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}U=U.material.map;break;default:if(U[$]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}U=U[$]}if(n!==void 0){if(U[n]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,U);return}U=U[n]}}let s=U[i];if(s===void 0){let n=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+n+"."+i+" but it wasn't found.",U);return}let _=this.Versioning.None;this.targetObject=U,U.needsUpdate!==void 0?_=this.Versioning.NeedsUpdate:U.matrixWorldNeedsUpdate!==void 0&&(_=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i==="morphTargetInfluences"){if(!U.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!U.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}U.morphTargetDictionary[a]!==void 0&&(a=U.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(c=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][_]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};RU.Composite=Zo;RU.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};RU.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};RU.prototype.GetterByBindingType=[RU.prototype._getValue_direct,RU.prototype._getValue_array,RU.prototype._getValue_arrayElement,RU.prototype._getValue_toArray];RU.prototype.SetterByBindingTypeAndVersioning=[[RU.prototype._setValue_direct,RU.prototype._setValue_direct_setNeedsUpdate,RU.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[RU.prototype._setValue_array,RU.prototype._setValue_array_setNeedsUpdate,RU.prototype._setValue_array_setMatrixWorldNeedsUpdate],[RU.prototype._setValue_arrayElement,RU.prototype._setValue_arrayElement_setNeedsUpdate,RU.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[RU.prototype._setValue_fromArray,RU.prototype._setValue_fromArray_setNeedsUpdate,RU.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jp=new Float32Array(1);var cl=new N0,v_=class{constructor(U,e,$=0,i=1/0){this.ray=new $i(U,e),this.near=$,this.far=i,this.camera=null,this.layers=new es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(U,e){this.ray.set(U,e)}setFromCamera(U,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(U.x,U.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(U.x,U.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(U){return cl.identity().extractRotation(U.matrixWorld),this.ray.origin.setFromMatrixPosition(U.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cl),this}intersectObject(U,e=!0,$=[]){return Yo(U,this,$,e),$.sort(nl),$}intersectObjects(U,e=!0,$=[]){for(let i=0,a=U.length;i<a;i++)Yo(U[i],this,$,e);return $.sort(nl),$}};function nl(t,U){return t.distance-U.distance}function Yo(t,U,e,$){let i=!0;if(t.layers.test(U.layers)&&t.raycast(U,e)===!1&&(i=!1),i===!0&&$===!0){let a=t.children;for(let s=0,_=a.length;s<_;s++)Yo(a[s],U,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var _c=new Uint16Array([1311,1319,1324,1332,1312,1284,1326,1337,1334,1338,1341,1352,1352,1362,1366,1383,1383,1382,1378,1378,1378,1382,1384,1386,1386,1390,1393,1409,1409,1420,1434,1450,1440,1459,1450,1398,1429,1449,1465,1473,1463,1458,1456,1460,1465,1468,1473,1481,1490,1498,1504,1506,1510,1516,1522,1528,1543,1543,1552,1562,1578,1578,1580,1583,1590,1590,1591,1591,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1311,1319,1324,1332,1312,1284,1326,1334,1334,1338,1341,1352,1352,1362,1366,1375,1375,1372,1368,1370,1370,1366,1367,1371,1371,1374,1378,1385,1393,1404,1416,1427,1446,1456,1451,1439,1393,1400,1447,1464,1458,1454,1453,1455,1458,1463,1469,1478,1489,1494,1500,1504,1507,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1590,1590,1587,1587,1595,1595,1600,1603,1606,1606,1607,1611,1612,1314,1284,1337,1295,1295,1345,1369,1368,1368,1370,1365,1358,1358,1356,1361,1358,1358,1353,1352,1356,1356,1358,1361,1363,1363,1367,1372,1379,1386,1395,1406,1416,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1500,1504,1510,1510,1514,1518,1534,1534,1540,1547,1557,1557,1562,1566,1573,1573,1576,1576,1577,1577,1577,1579,1582,1586,1582,1585,1584,1587,1593,1596,1599,1165,1146,1223,1251,1251,1346,1377,1377,1377,1377,1370,1361,1361,1355,1355,1349,1349,1345,1345,1348,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1429,1445,1460,1459,1445,1447,1458,1459,1452,1449,1450,1450,1453,1458,1466,1476,1487,1493,1498,1501,1504,1504,1506,1510,1516,1516,1521,1527,1535,1535,1540,1543,1548,1548,1550,1553,1557,1557,1560,1566,1570,1573,1574,1575,1574,1579,1582,1588,1591,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1349,1349,1345,1345,1347,1348,1351,1355,1355,1357,1361,1367,1375,1380,1388,1396,1407,1416,1427,1435,1445,1456,1459,1444,1440,1443,1445,1446,1448,1450,1455,1460,1470,1485,1485,1489,1490,1490,1490,1493,1500,1509,1509,1514,1519,1528,1528,1531,1535,1539,1539,1542,1543,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1122,1136,1183,1208,1208,1340,1375,1350,1350,1371,1371,1361,1361,1351,1349,1346,1340,1338,1338,1339,1341,1341,1342,1344,1347,1354,1358,1362,1367,1374,1382,1389,1397,1403,1412,1423,1431,1436,1436,1439,1438,1444,1448,1450,1456,1456,1460,1465,1478,1478,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1544,1548,1552,1560,1563,1565,1566,1566,1567,1573,1575,1578,1584,1196,1169,1177,1347,1347,1347,1319,1359,1359,1365,1365,1351,1351,1340,1336,1332,1329,1327,1327,1330,1333,1336,1336,1341,1343,1351,1355,1358,1362,1371,1375,1382,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1483,1483,1483,1483,1488,1494,1502,1502,1508,1512,1522,1522,1523,1526,1528,1531,1533,1535,1535,1541,1546,1551,1555,1557,1547,1551,1553,1558,1560,1562,1564,1325,1342,1288,1361,1361,1300,1260,1346,1346,1364,1360,1355,1343,1334,1329,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1387,1394,1404,1412,1420,1426,1432,1438,1449,1449,1453,1454,1456,1456,1459,1461,1472,1472,1477,1477,1478,1478,1484,1488,1492,1492,1497,1501,1505,1508,1511,1512,1514,1516,1519,1519,1523,1528,1533,1536,1541,1541,1541,1544,1547,1552,1552,1554,1558,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1326,1323,1322,1323,1326,1331,1333,1334,1341,1346,1353,1354,1356,1359,1367,1370,1375,1381,1389,1396,1403,1422,1422,1437,1449,1466,1466,1473,1475,1468,1468,1461,1457,1462,1462,1466,1469,1472,1472,1477,1479,1483,1487,1492,1496,1499,1502,1505,1507,1509,1510,1512,1514,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1313,1326,1337,1351,1351,1240,1188,1311,1348,1346,1352,1348,1335,1328,1323,1320,1319,1316,1318,1322,1329,1343,1327,1326,1355,1370,1367,1365,1360,1363,1365,1368,1381,1381,1387,1397,1399,1399,1426,1461,1471,1471,1473,1454,1467,1467,1457,1454,1457,1457,1460,1468,1469,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1518,1524,1527,1530,1533,1533,1536,1539,1540,1544,1544,1547,1552,1302,1314,1332,1339,1316,1285,1327,1377,1362,1302,1328,1337,1328,1318,1315,1313,1312,1312,1314,1321,1335,1356,1296,1244,1319,1370,1375,1372,1367,1367,1364,1367,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1453,1453,1460,1468,1468,1469,1472,1474,1478,1483,1489,1493,1494,1497,1502,1503,1504,1505,1508,1511,1516,1520,1521,1525,1525,1528,1525,1527,1529,1530,1530,1535,1538,1285,1329,1305,1315,1311,1360,1356,1354,1357,1337,1342,1337,1324,1314,1311,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1390,1405,1400,1400,1399,1460,1474,1474,1472,1453,1460,1460,1454,1450,1449,1453,1455,1464,1467,1469,1469,1471,1471,1475,1480,1484,1486,1490,1492,1494,1497,1499,1501,1505,1506,1509,1511,1513,1515,1516,1520,1521,1523,1525,1525,1529,1530,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1309,1311,1315,1315,1299,1307,1364,1316,1259,1304,1324,1381,1386,1374,1374,1368,1368,1381,1381,1395,1396,1433,1433,1439,1439,1394,1394,1431,1451,1451,1451,1444,1441,1440,1445,1451,1456,1458,1460,1461,1466,1468,1471,1476,1480,1483,1486,1488,1491,1493,1497,1501,1502,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1309,1338,1315,1277,1340,1341,1283,1286,1322,1350,1351,1334,1319,1312,1308,1308,1312,1320,1326,1292,1302,1302,1250,1241,1272,1272,1349,1397,1397,1397,1389,1383,1384,1384,1392,1406,1436,1436,1409,1430,1402,1402,1430,1451,1451,1447,1441,1438,1439,1443,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1502,1506,1507,1509,1509,1516,1516,1517,1516,1522,1522,1522,1522,1282,1264,1235,1183,1184,1188,1244,1321,1317,1328,1333,1322,1315,1308,1309,1290,1319,1335,1361,1276,1294,1294,1193,1212,1308,1308,1375,1400,1406,1406,1403,1402,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1447,1451,1454,1457,1458,1462,1465,1467,1471,1474,1478,1482,1488,1490,1492,1498,1501,1501,1504,1506,1506,1506,1508,1512,1509,1509,1511,1512,1512,1512,1515,1172,1130,1149,1235,1221,1198,1235,1321,1311,1337,1323,1315,1311,1316,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1389,1389,1392,1398,1378,1378,1397,1443,1454,1413,1440,1452,1448,1442,1440,1426,1439,1442,1442,1445,1449,1453,1454,1457,1455,1461,1460,1463,1467,1474,1480,1484,1493,1508,1508,1485,1464,1504,1504,1510,1506,1504,1504,1507,1510,1509,1509,1510,1514,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1291,1300,1312,1303,1335,1335,1364,1313,1270,1270,1244,1227,1359,1359,1385,1375,1404,1404,1406,1410,1397,1397,1394,1407,1388,1363,1393,1434,1438,1448,1447,1437,1437,1428,1426,1433,1430,1428,1431,1432,1435,1437,1441,1445,1449,1453,1455,1459,1461,1474,1474,1482,1490,1515,1515,1498,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1218,1169,1201,1261,1254,1244,1278,1329,1333,1341,1292,1322,1300,1300,1304,1316,1326,1326,1347,1345,1341,1341,1356,1330,1352,1352,1315,1334,1397,1397,1399,1400,1396,1383,1379,1390,1409,1422,1366,1426,1446,1448,1444,1442,1426,1415,1414,1416,1417,1418,1422,1424,1428,1431,1434,1438,1442,1446,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1468,1499,1499,1511,1506,1503,1503,1506,1508,1508,1508,1511,1513,1288,1239,1246,1304,1287,1291,1302,1305,1300,1300,1294,1291,1269,1269,1286,1288,1295,1295,1299,1306,1318,1318,1328,1337,1348,1348,1341,1368,1393,1393,1392,1391,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1418,1422,1424,1428,1431,1434,1438,1442,1449,1449,1453,1458,1470,1470,1478,1484,1514,1514,1506,1495,1505,1505,1508,1503,1502,1502,1507,1515,1518,1522,1525,1527,1277,1275,1283,1285,1282,1282,1281,1273,1256,1256,1254,1251,1254,1254,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1329,1329,1336,1347,1359,1368,1372,1364,1377,1366,1362,1367,1382,1408,1396,1430,1439,1441,1437,1425,1409,1403,1403,1404,1408,1410,1412,1415,1420,1424,1428,1431,1430,1436,1436,1442,1449,1461,1461,1465,1472,1485,1485,1493,1498,1502,1502,1496,1494,1499,1499,1505,1521,1511,1501,1507,1536,1252,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1262,1274,1275,1275,1282,1288,1301,1301,1306,1313,1321,1329,1336,1347,1359,1368,1372,1364,1353,1346,1346,1351,1360,1374,1361,1369,1374,1377,1378,1378,1378,1379,1382,1384,1388,1392,1396,1400,1404,1414,1414,1418,1422,1432,1432,1437,1443,1454,1454,1459,1466,1476,1476,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1246,1246,1245,1247,1249,1249,1248,1246,1237,1237,1236,1233,1233,1233,1238,1246,1253,1253,1261,1266,1262,1268,1269,1276,1281,1290,1293,1297,1302,1308,1310,1311,1313,1312,1316,1321,1328,1334,1342,1349,1353,1357,1359,1361,1366,1367,1370,1374,1378,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1481,1486,1488,1488,1487,1488,1490,1493,1500,1518,1517,1513,1514,1541,1225,1225,1226,1208,1208,1208,1209,1208,1206,1206,1204,1202,1205,1205,1208,1210,1217,1217,1228,1240,1248,1255,1256,1260,1268,1274,1275,1281,1285,1289,1292,1295,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1387,1387,1391,1396,1407,1407,1411,1415,1428,1428,1432,1437,1447,1447,1453,1459,1465,1465,1472,1476,1478,1481,1480,1483,1479,1482,1488,1495,1504,1512,1513,1511,1195,1195,1195,1192,1192,1192,1194,1192,1190,1190,1190,1188,1193,1193,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1297,1299,1303,1309,1314,1320,1327,1332,1336,1344,1343,1349,1354,1359,1359,1364,1365,1378,1378,1383,1388,1400,1400,1404,1402,1414,1414,1420,1425,1434,1434,1441,1446,1451,1456,1457,1459,1463,1470,1473,1475,1476,1478,1480,1485,1489,1494,1497,1497,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1195,1198,1202,1207,1216,1227,1231,1238,1243,1246,1256,1257,1261,1267,1271,1273,1278,1282,1285,1286,1292,1298,1303,1308,1303,1307,1311,1322,1322,1328,1330,1342,1342,1343,1348,1359,1359,1365,1372,1384,1384,1389,1395,1407,1407,1412,1417,1422,1428,1433,1439,1445,1448,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1184,1184,1182,1179,1178,1178,1178,1178,1177,1177,1176,1177,1180,1181,1183,1187,1191,1197,1207,1214,1204,1212,1217,1221,1232,1235,1242,1245,1249,1251,1256,1260,1264,1268,1274,1278,1282,1291,1291,1295,1300,1313,1313,1316,1321,1333,1333,1335,1340,1350,1350,1355,1363,1374,1374,1382,1387,1398,1398,1404,1410,1417,1421,1427,1431,1437,1443,1451,1453,1460,1466,1471,1475,1477,1476,1475,1479,1480,1481,1483,1483,1173,1173,1160,1158,1154,1154,1152,1151,1152,1153,1154,1157,1159,1163,1168,1173,1178,1183,1188,1191,1194,1202,1209,1214,1219,1225,1233,1235,1238,1245,1249,1253,1256,1261,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1350,1350,1355,1363,1374,1374,1382,1387,1394,1398,1404,1410,1417,1421,1427,1431,1437,1443,1447,1449,1457,1462,1468,1478,1516,1493,1476,1472,1468,1471,1473,1475,1153,1153,1150,1149,1147,1143,1141,1142,1141,1143,1146,1148,1152,1157,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1256,1265,1265,1269,1272,1280,1280,1285,1291,1304,1304,1306,1312,1322,1322,1327,1332,1344,1344,1349,1355,1361,1366,1373,1372,1378,1384,1389,1396,1401,1407,1413,1418,1424,1430,1436,1441,1447,1453,1462,1474,1498,1480,1475,1471,1467,1472,1473,1473,1146,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1162,1168,1174,1180,1183,1186,1191,1194,1200,1208,1213,1217,1224,1229,1232,1239,1243,1247,1249,1256,1256,1259,1264,1270,1262,1268,1277,1284,1284,1290,1295,1305,1305,1312,1318,1330,1330,1335,1340,1344,1351,1357,1364,1370,1376,1382,1387,1393,1399,1403,1409,1419,1426,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1147,1146,1142,1141,1138,1136,1133,1134,1134,1136,1141,1144,1147,1152,1158,1166,1173,1179,1181,1184,1195,1207,1200,1201,1200,1223,1223,1226,1228,1233,1233,1236,1237,1241,1241,1243,1247,1256,1256,1263,1272,1276,1276,1283,1288,1299,1299,1305,1309,1314,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1433,1439,1445,1452,1465,1451,1468,1472,1473,1468,1467,1473,1473,1443,1135,1137,1134,1133,1129,1125,1125,1129,1130,1135,1144,1166,1109,1055,1097,1141,1179,1148,1177,1189,1210,1224,1218,1135,1096,1225,1225,1228,1227,1227,1227,1229,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1321,1327,1332,1339,1344,1350,1356,1362,1367,1374,1379,1384,1390,1396,1402,1411,1420,1428,1436,1443,1452,1465,1460,1439,1462,1462,1463,1466,1464,1464,1457,1120,1126,1128,1131,1130,1129,1129,1133,1137,1108,1096,1171,1046,924,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1232,1233,1233,1237,1241,1249,1249,1257,1263,1270,1270,1277,1282,1286,1292,1297,1302,1308,1313,1319,1325,1332,1337,1336,1342,1346,1353,1357,1362,1367,1375,1383,1388,1396,1404,1417,1430,1444,1453,1453,1414,1418,1457,1457,1447,1460,1460,1460,1475,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,994,984,1143,1123,1177,1203,1229,1175,1175,1046,1011,1158,1158,1224,1228,1220,1220,1218,1223,1227,1227,1232,1236,1245,1243,1249,1246,1252,1260,1263,1268,1273,1279,1285,1292,1296,1301,1305,1311,1317,1322,1328,1334,1339,1345,1348,1353,1362,1366,1370,1378,1385,1410,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1112,1119,1125,1133,1136,1132,1136,1153,1153,1106,1053,1147,1024,943,936,897,1132,1192,1192,1217,1225,1106,1106,1087,1131,1197,1197,1231,1225,1210,1210,1210,1189,1219,1219,1224,1231,1232,1242,1244,1244,1249,1253,1257,1260,1269,1273,1280,1285,1291,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1357,1361,1368,1379,1400,1410,1426,1448,1424,1424,1424,1405,1455,1455,1445,1459,1487,1487,1505,1104,1112,1121,1137,1117,1070,1098,1124,1174,1175,1118,1124,1058,986,986,1090,1176,1214,1214,1221,1221,1100,1100,1131,1229,1222,1222,1220,1216,1205,1205,1210,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1294,1300,1306,1311,1317,1321,1327,1332,1336,1339,1346,1354,1361,1361,1368,1379,1400,1400,1419,1446,1388,1388,1410,1440,1440,1440,1448,1457,1475,1475,1492,1090,1099,1113,1127,1141,1098,1125,1165,1185,1140,1140,1126,1123,1016,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1200,1200,1207,1189,1213,1222,1228,1234,1234,1237,1240,1243,1247,1248,1251,1255,1263,1269,1275,1279,1284,1289,1295,1301,1305,1311,1309,1313,1316,1326,1326,1330,1333,1343,1343,1349,1356,1374,1374,1386,1402,1435,1435,1426,1439,1434,1434,1410,1448,1464,1464,1469,1087,1096,1107,1122,1138,1143,1163,1187,1178,1140,1140,1129,1143,1010,1016,1017,1105,1188,1188,1216,1219,1067,1067,1105,1226,1236,1236,1215,1207,1202,1200,1207,1207,1222,1215,1144,1161,1227,1231,1231,1235,1239,1241,1244,1250,1254,1261,1265,1269,1274,1280,1285,1288,1294,1300,1304,1306,1310,1318,1318,1320,1323,1334,1334,1339,1347,1361,1361,1370,1382,1406,1406,1418,1424,1426,1426,1411,1431,1451,1453,1451,1087,1096,1107,1122,1138,1163,1163,1187,1178,1140,1140,1129,1143,1010,1010,969,1048,1136,1136,1208,1222,1151,1151,1120,1199,1213,1203,1194,1188,1187,1192,1201,1198,1163,1206,1193,1177,1215,1225,1225,1228,1231,1234,1238,1245,1250,1256,1260,1263,1269,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1361,1370,1382,1406,1406,1418,1424,1422,1426,1411,1431,1451,1453,1451,1087,1094,1097,1128,1128,1119,1119,1115,1163,1049,1049,1105,1128,939,939,904,943,1126,1126,1205,1215,1195,1195,1182,1202,1200,1190,1183,1181,1184,1190,1192,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1275,1278,1283,1289,1297,1297,1301,1304,1309,1309,1311,1312,1325,1325,1330,1337,1349,1349,1357,1364,1381,1381,1394,1383,1393,1403,1414,1402,1420,1423,1424,1050,1066,1066,1111,1139,1115,1115,1135,1128,994,994,1013,1089,914,914,826,896,1115,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1205,1198,1212,1225,1211,1216,1218,1220,1222,1224,1228,1234,1243,1246,1251,1254,1259,1263,1273,1273,1275,1283,1289,1282,1287,1295,1294,1294,1297,1296,1309,1309,1315,1316,1326,1326,1331,1338,1344,1350,1359,1365,1373,1383,1409,1412,1407,1408,1413,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,914,826,896,976,1115,1197,1206,1204,1206,1201,1197,1186,1179,1175,1177,1182,1187,1128,1204,1221,1221,1221,1218,1214,1210,1211,1217,1220,1223,1229,1232,1235,1244,1244,1249,1253,1257,1257,1266,1270,1277,1277,1283,1288,1288,1288,1292,1292,1301,1301,1305,1307,1312,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1086,1065,1065,1090,1139,1137,1137,1149,1056,977,977,882,1028,900,900,750,826,941,1063,1177,1191,1190,1192,1181,1174,1169,1165,1166,1181,1187,1198,1180,1212,1220,1208,1214,1213,1212,1210,1201,1200,1216,1223,1223,1226,1229,1238,1238,1242,1247,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1295,1295,1296,1300,1303,1317,1320,1326,1335,1340,1347,1353,1359,1367,1378,1388,1393,1398,1406,1133,1093,1130,1127,1134,1140,1140,1126,907,816,816,782,828,1009,944,703,733,856,1007,1127,1181,1184,1182,1174,1173,1164,1167,1172,1188,1199,1204,1197,1192,1214,1204,1211,1213,1215,1214,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1251,1251,1259,1263,1274,1274,1280,1285,1282,1282,1286,1287,1291,1295,1296,1300,1303,1307,1310,1317,1325,1332,1337,1343,1351,1361,1367,1373,1379,1384,1392,1111,1144,1144,1142,1142,1137,1137,1104,882,737,785,804,876,990,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1197,1192,1214,1204,1211,1213,1215,1194,1194,1155,1204,1219,1219,1220,1223,1231,1231,1234,1238,1246,1246,1252,1258,1270,1267,1267,1265,1256,1210,1262,1276,1280,1278,1280,1284,1286,1292,1300,1306,1313,1319,1333,1342,1356,1371,1375,1356,1374,1382,1386,1106,1105,1105,1128,1141,1133,1133,1045,871,768,754,778,864,955,970,705,717,825,977,1117,1178,1183,1179,1176,1173,1163,1148,1176,1193,1202,1201,1134,1127,1197,1210,1212,1193,1200,1207,1207,1193,1200,1208,1208,1209,1211,1215,1215,1221,1221,1227,1227,1234,1240,1254,1254,1258,1257,1260,1238,1261,1274,1273,1272,1277,1278,1283,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1106,1105,1105,1128,1141,1130,1133,1045,871,768,754,778,864,955,938,756,731,751,941,1075,1171,1170,1174,1182,1184,1189,1153,1129,1177,1183,1058,1058,1004,1145,1210,1210,1200,1195,1206,1206,1206,1202,1201,1201,1203,1205,1209,1209,1213,1215,1221,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1290,1297,1301,1306,1313,1326,1341,1355,1369,1356,1311,1341,1375,1379,1114,1116,1112,1110,1105,1125,1130,1036,851,684,667,799,937,968,943,941,760,728,887,1060,1171,1174,1163,1163,1188,1201,1192,1161,1144,1165,1057,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1215,1218,1221,1226,1229,1235,1239,1247,1251,1255,1261,1262,1266,1263,1267,1273,1276,1280,1294,1297,1298,1300,1306,1320,1332,1348,1349,1323,1319,1326,1372,1372,1098,1091,1096,1099,1114,1121,1116,1054,850,619,617,764,943,1002,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1057,1030,1140,1207,1207,1168,1141,1186,1186,1200,1197,1195,1195,1198,1199,1202,1202,1205,1208,1211,1215,1218,1221,1226,1229,1238,1246,1253,1255,1257,1259,1255,1277,1272,1274,1214,1226,1291,1287,1296,1308,1320,1332,1346,1287,1287,1281,1277,1365,1365,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,1e3,986,789,716,836,976,1136,1178,1163,1140,1180,1207,1202,1202,1168,1161,1003,1003,1049,1136,1204,1204,1094,1056,1100,1100,1175,1188,1186,1186,1186,1185,1187,1189,1191,1194,1198,1201,1206,1211,1218,1227,1236,1246,1259,1265,1267,1257,1253,1274,1270,1269,1186,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1050,1053,1063,1074,1097,1107,1091,1051,851,628,572,732,912,998,904,949,821,750,813,934,1132,1179,1193,1193,1151,1179,1118,1118,1100,1169,945,945,1065,1143,1184,1184,1105,1050,1076,1076,1154,1184,1184,1181,1182,1178,1180,1182,1184,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1221,1265,1198,1209,1323,1323,1336,1345,1304,1304,1280,1247,1355,1355,1004,1013,991,1004,1019,1038,1049,1014,835,689,682,738,869,914,765,875,919,812,1113,1113,1183,1191,1194,1194,1134,1158,1092,1092,1112,1186,972,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1188,1193,1196,1202,1209,1217,1219,1238,1252,1268,1259,1221,1260,1276,1275,1266,1250,1200,1119,1119,1055,1075,1298,1298,1346,1353,1273,1273,1220,1224,1355,1355,948,958,970,984,999,1015,1029,1019,916,817,769,799,868,891,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,972,1117,1169,1185,1185,1097,1052,1126,1129,1154,1181,1181,1177,1176,1172,1173,1176,1177,1182,1187,1191,1198,1207,1217,1232,1245,1259,1279,1224,1207,1282,1286,1298,1298,1264,1184,1098,1098,1103,1129,1324,1324,1339,1304,1313,1313,1292,1274,1357,1357,953,956,957,970,986,1e3,1014,1029,1009,890,788,824,866,860,830,830,927,862,1156,1156,1198,1191,1199,1199,1146,1169,1141,1141,1169,1199,1060,1060,1149,1188,1182,1167,1060,1075,1146,1162,1163,1154,1168,1168,1166,1165,1163,1164,1165,1168,1173,1179,1189,1205,1223,1240,1245,1250,1259,1266,1271,1278,1276,1282,1282,1260,1219,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1349,1349,953,956,957,970,986,1e3,1014,1029,1009,890,824,824,866,860,830,830,916,976,1171,1171,1182,1184,1185,1185,1158,1181,1180,1180,1186,1186,1182,1181,1187,1189,1170,1087,1092,1095,1152,1089,1115,1029,1115,1159,1169,1161,1158,1158,1159,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1205,1205,1208,1152,1313,1313,1276,1259,1352,1352,1346,1327,1335,1349,969,966,978,993,1010,992,1007,1007,1016,1027,1045,1045,1033,1008,1031,1031,1092,1123,1161,1161,1179,1183,1179,1179,1070,1163,1166,1166,1178,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1162,1165,1172,1178,1197,1221,1232,1237,1237,1242,1264,1264,1268,1269,1272,1272,1268,1225,1257,1257,1231,1136,1291,1291,1264,1262,1322,1322,1329,1323,1320,1322,974,979,985,994,998,990,1006,1006,1026,1021,1061,1061,1093,1112,1116,1116,1120,1140,1165,1165,1174,1171,1176,1176,1018,1147,1184,1175,1181,1179,1175,1178,1183,1185,1179,1129,1139,1150,1163,1046,1013,896,1022,1145,1167,1157,1154,1153,1153,1154,1158,1162,1167,1181,1196,1190,1190,1203,1209,1231,1231,1243,1247,1260,1260,1258,1262,1274,1274,1275,1227,1226,1226,1237,1287,1286,1284,1309,1307,1305,1306,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1116,1116,1120,1140,1165,1165,1174,1171,1179,1176,1018,1147,1184,1175,1181,1179,1175,1178,1182,1179,1168,1162,1167,1162,1119,1057,880,875,1003,1131,1091,1139,1152,1147,1145,1143,1143,1144,1144,1149,1159,1174,1174,1183,1191,1214,1214,1229,1229,1254,1254,1258,1268,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,970,974,984,984,986,982,996,996,1011,1016,1039,1039,1064,1086,1122,1122,1121,1119,1155,1155,1160,1158,1163,1164,1166,1171,1174,1175,1172,1170,1168,1170,1175,1164,1154,1160,1162,1149,1062,1044,899,895,1010,1086,1077,1114,1148,1139,1139,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1287,1287,1287,1230,1277,1231,1241,1283,1277,1251,1284,1288,1290,1292,963,967,960,960,958,960,971,971,983,995,1021,1021,1036,1046,1060,1060,1087,1099,1112,1133,1141,1148,1158,1157,1158,1162,1165,1165,1161,1161,1163,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1101,1079,1120,1134,1131,1131,1136,1133,1134,1134,1138,1144,1158,1158,1166,1174,1194,1194,1209,1225,1248,1248,1252,1280,1277,1265,1284,1257,1250,1251,1251,1261,1270,1263,1265,1267,1267,1270,951,952,948,948,946,949,959,959,970,981,1008,1008,1021,1032,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1163,1165,1165,1160,1157,1151,1147,1101,1090,1023,982,1081,1079,1079,1120,1134,1131,1131,1129,1124,1125,1125,1127,1132,1133,1133,1138,1147,1160,1160,1171,1181,1187,1194,1204,1224,1242,1248,1258,1274,1253,1250,1241,1196,1248,1259,1254,1259,1259,1284,950,947,939,939,939,940,948,948,959,971,994,994,1006,1018,1040,1050,1063,1068,1074,1095,1106,1121,1141,1149,1149,1150,1153,1154,1153,1155,1156,1156,1154,1157,1153,1146,1143,1140,1141,1130,1130,1131,1136,1125,1125,1132,1137,1124,1124,1119,1116,1110,1110,1114,1113,1122,1122,1126,1133,1143,1143,1153,1160,1167,1173,1181,1194,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,950,947,939,939,939,940,948,948,959,971,982,994,1006,1018,1028,1038,1048,1055,1057,1040,1050,1065,1081,1111,1124,1119,1116,1123,1123,1125,1134,1138,1139,1138,1118,1131,1131,1135,1132,1130,1130,1129,1126,1129,1129,1125,1125,1117,1117,1111,1111,1106,1106,1108,1108,1115,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1204,1208,1226,1231,1252,1254,1225,1164,1179,1246,1242,1208,1237,1242,946,938,920,920,925,930,935,941,950,958,964,973,983,994,1002,1009,1018,1029,1039,1034,1031,1044,1058,1081,1096,1089,1078,1082,1083,1085,1098,1113,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1111,1111,1106,1106,1108,1108,1111,1115,1117,1121,1124,1130,1134,1140,1149,1155,1162,1170,1177,1183,1190,1197,1244,1235,1225,1223,1192,1203,1260,1213,1213,1221,919,917,925,925,923,927,935,942,950,957,960,963,973,982,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1128,1128,1130,1121,1126,1126,1129,1127,1125,1125,1120,1118,1117,1117,1117,1114,1105,1105,1104,1102,1101,1102,1103,1110,1099,1105,1101,1105,1105,1104,1106,1112,1119,1125,1129,1132,1143,1147,1154,1162,1163,1178,1197,1203,1213,1195,1223,1227,1227,1221,923,925,932,932,928,931,939,947,952,956,958,959,965,971,989,996,1004,1015,1027,1031,1023,1026,1038,1055,1065,1069,1057,1054,1054,1057,1066,1099,1099,1112,1118,1122,1122,1117,1114,1115,1115,1111,1105,1094,1094,1089,1087,1081,1081,1083,1085,1081,1088,1092,1092,1096,1102,1095,1094,1098,1102,1097,1103,1106,1111,1116,1122,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,923,925,932,932,928,931,939,947,952,956,958,959,965,971,975,984,992,1001,1010,1003,1010,1015,1016,1025,1032,1031,1030,1024,1024,1030,1036,1052,1052,1063,1079,1094,1094,1090,1087,1090,1090,1094,1087,1078,1078,1076,1073,1069,1068,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1127,1132,1135,1144,1148,1157,1158,1163,1186,1183,1183,1204,1201,1208,929,932,945,943,936,936,940,945,951,957,958,957,957,960,962,966,972,980,989,998,1007,1014,1015,1029,1029,1031,1025,1019,1019,1025,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1069,1074,1076,1079,1084,1087,1091,1094,1089,1087,1089,1091,1089,1092,1094,1097,1103,1112,1111,1116,1119,1124,1133,1140,1127,1134,1142,1154,1154,1159,1168,1179,933,944,955,944,931,927,933,940,946,952,954,955,957,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1043,1043,1050,1060,1066,1066,1063,1064,1067,1067,1071,1070,1068,1067,1066,1062,1058,1057,1059,1064,1069,1073,1078,1083,1078,1078,1078,1075,1076,1072,1072,1072,1074,1078,1084,1082,1084,1092,1092,1096,1105,1118,1118,1127,1135,1145,1145,1149,1159,1169,930,939,945,936,924,916,925,934,941,946,949,951,952,958,957,958,963,972,983,998,998,1005,1011,1030,1030,1025,1032,994,994,1021,1029,1038,1038,1042,1048,1050,1050,1044,1042,1042,1045,1047,1048,1048,1048,1048,1047,1047,1047,1050,1053,1057,1063,1070,1070,1072,1073,1071,1068,1066,1063,1064,1065,1065,1069,1071,1070,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,930,939,945,936,924,916,925,934,941,946,949,951,952,951,950,955,955,963,974,973,973,977,988,1021,1021,1037,1036,965,965,1010,1039,1041,1041,1040,1042,1047,1050,1044,1040,1037,1037,1039,1041,1043,1044,1047,1044,1046,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1073,1081,1081,1086,1093,1113,1113,1124,1116,1138,1138,1141,1149,1166,917,922,910,917,913,911,915,922,928,934,937,937,937,933,930,938,938,946,955,961,961,966,977,1003,1003,1013,1023,1029,1029,1037,1043,1007,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1046,1049,1049,1051,1056,1066,1069,1067,1066,1063,1060,1059,1056,1056,1058,1058,1058,1058,1060,1063,1072,1072,1078,1084,1098,1098,1108,1113,1121,1121,1125,1134,1154,873,883,893,904,906,904,904,908,915,924,928,922,922,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1037,1037,1042,1036,1024,1007,1033,1044,1047,1047,1028,1039,1036,1033,1034,1036,1037,1034,1046,1044,1048,1041,1044,1047,1045,1040,1018,1057,1056,1049,1049,1045,1045,1044,1044,1045,1046,1045,1045,1046,1050,1061,1061,1069,1073,1089,1089,1097,1102,1113,1113,1118,1128,1140,850,863,875,888,894,891,892,902,902,910,913,908,908,919,917,926,926,931,937,948,948,955,966,990,990,1002,1015,1028,1037,1042,1036,1002,1007,1032,1034,1041,1042,1036,1006,1024,1034,1034,1036,1036,1029,1035,1040,1044,1046,1052,1054,1051,1027,1022,1044,1052,1045,1045,1042,1034,1040,1040,1042,1040,1039,1039,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,850,863,875,888,894,891,892,902,902,910,913,908,908,906,906,912,912,915,922,926,926,934,942,963,963,974,987,1004,1022,1030,1026,1028,1030,1014,976,1016,1033,1036,1031,1031,1035,1038,1035,1033,1030,1028,1030,1035,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1041,1045,1049,1049,1065,1071,1084,1084,1092,1097,1103,1107,1099,1115,1133,834,843,845,864,864,866,872,883,883,885,883,884,884,885,888,893,893,896,902,913,913,920,928,936,946,958,969,983,998,1008,1012,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,1041,1043,1054,1051,1037,1037,1030,1024,1037,1037,1033,1031,1030,1030,1035,1035,1033,1033,1037,1041,1051,1051,1064,1071,1075,1077,1081,1093,1098,1055,1064,1061,1095,811,820,833,854,854,857,863,867,867,862,859,869,869,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,1013,1020,1025,1021,1024,1030,1034,1043,1019,1034,1031,1028,1028,1024,1021,1022,1028,993,993,1028,1022,1022,1022,988,851,1028,1028,1034,1031,964,964,964,1025,1030,1030,1030,1017,1027,1045,1041,1062,1073,1076,1076,1082,1087,1064,1057,1058,1095,806,806,822,843,843,847,850,849,849,842,837,858,858,875,878,884,884,888,890,894,899,905,913,922,930,938,948,959,972,982,991,999,1006,1015,1020,1023,1026,1028,1027,1028,1028,1e3,1020,1017,1008,1008,1010,1017,919,919,813,916,907,907,901,855,1032,1032,1040,1034,881,881,894,1017,1031,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,806,806,822,843,843,847,850,849,849,842,837,858,858,864,867,871,876,879,880,873,878,885,892,898,904,910,918,928,935,943,954,966,975,981,984,992,1006,1015,1023,1028,1015,1015,1011,1003,1001,1001,1005,1012,799,799,761,848,905,905,913,924,1029,1029,1031,1031,856,856,857,999,1032,1031,1026,1005,978,986,955,1006,1052,1068,1073,1078,1080,1080,1072,1072,1088,803,804,810,820,820,826,828,827,827,832,841,850,850,849,849,852,858,864,867,869,873,877,883,889,895,903,912,919,923,926,937,949,959,961,960,973,990,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,799,799,761,848,905,905,913,924,1029,1029,1031,1031,914,856,857,999,1032,1031,1028,1022,928,967,889,859,856,973,1057,1069,1065,1072,1085,1064,1093,800,799,802,808,808,816,823,823,823,825,834,841,844,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,949,959,961,960,973,1004,1004,1018,1023,1017,1017,1001,991,990,990,999,1009,786,786,789,856,974,974,934,980,1006,1013,1016,1015,860,783,683,897,995,1025,1039,939,878,918,932,854,853,954,1048,1065,1065,1069,1083,1083,1098,798,794,794,798,798,809,819,822,819,819,825,831,836,845,845,847,852,857,860,863,865,868,873,879,886,894,902,909,911,912,920,933,946,949,953,963,995,985,1005,1009,992,992,985,981,975,975,982,989,996,996,995,991,1001,1001,995,993,1e3,1004,1007,1009,882,803,820,928,997,1021,1036,1006,949,933,951,870,893,972,1018,1057,1061,1065,1078,1087,1092]);function da(t,U){let e=Math.max(0,Math.min(80,40+t/2)),$=Math.max(0,Math.min(80,40+U/2)),i=Math.min(79,Math.floor(e)),a=Math.min(79,Math.floor($)),s=a*81+i,_=e-i,c=$-a,n=_c[s]*(1-_)+_c[s+1]*_,o=_c[s+81]*(1-_)+_c[s+82]*_;return((1-c)*n+c*o)*.01}var PB=[[80.3,.17,4.73,.47],[67.1,-.51,.73,.42],[55.1,.55,2.91,.91],[49.6,.14,5.84,1],[44.7,-.27,1.63,.93],[40.6,.32,3.56,.86],[37.8,1.52,.11,.65],[34.5,.67,2.29,.72],[32.4,-.85,5.18,.56],[28.9,.19,3.19,.65],[26.7,.43,4.82,.53],[24.2,1.21,2.56,.42],[20.6,-.19,.24,.48],[17.2,.32,4.44,.38],[15.9,1.64,1.35,.27],[13.5,-.58,2.24,.25],[12.1,.84,5.38,.24],[10.6,.21,.68,.21],[8.7,-.25,5.62,.21],[7.3,1.22,.42,.175],[5.9,.41,3.13,.15],[4.8,-1.09,4.14,.09],[3.71,.69,2.47,.083],[2.82,-.34,.3,.063],[2.21,1.57,5.75,.04],[1.56,.38,3.55,.035],[1.19,-.47,4.33,.024],[.86,2.15,2.43,.016]],wU=[];for(let[t,U,e,$]of PB){let i=2*Math.PI/t,a=i*Math.cos(U),s=i*Math.sin(U),_=Math.sqrt(9.81*i);wU.push({kx:a,kz:s,omega:_,phase:e,a:$}),$>.7&&wU.push({kx:2*a,kz:2*s,omega:2*_,phase:2*e-Math.PI/2,a:.095*$})}var DB=Math.sqrt(8*wU.reduce((t,U)=>t+U.a*U.a,0));for(let t of wU)t.a/=DB,t.k=Math.hypot(t.kx,t.kz);var We=t=>t.weather==="storm"?1:t.weather==="rain"?.45:0,or=t=>t.weather==="storm"?3.6:t.weather==="rain"?1.15:.35,bt=t=>Number.isFinite(t.waveHeight)?Math.min(6,Math.max(.1,t.waveHeight)):or(t),n$=bt;function WU(t,U,e,$,i=0){let a=0;for(let s of wU){let _=i>0?Math.exp(-i*s.k):1;a+=_*s.a*Math.sin(U*s.kx+e*s.kz+s.phase-$*s.omega)}return a*n$(t)}function o$(t,U=0){let e=Math.exp(-Math.max(0,U)/6);return t.vis*(1-We(t)*(.28+.34*e))}var re=[{id:"hole",name:"Great Blue Hole",en:"Great Blue Hole",country:"Belize",region:"Lighthouse Reef",kind:"Limestone drop-off",lat:17.316,lon:-87.535,particles:.65,coverage:"Modeled from a geological profile",survey:"The upper rim follows a published 1998 profile and the roughly 300 m diameter of the hole. No local depth grid was available.",spawn:{x:0,z:0,depth:7,pitch:-.09},vis:31,flow:.08,temp:27,radius:42,brief:"Swim right along the shallow reef until the sand drops away into deep blue. Keep the limestone wall on your left and watch for Caribbean reef sharks in the open water.",accuracy:"The wall drops steeply at about 15 m. The model covers only the upper 40 m and excludes the deeper caves. Rock and coral locations are estimates.",source:"https://eo.belspo.be/en/news/great-blue-hole-belize"},{id:"kelp",name:"Kelp Forest",en:"Monterey Bay",country:"USA",region:"Monterey Bay, CA",kind:"Cold-water kelp canopy",lat:36.6288717,lon:-121.9159084,particles:1.3,coverage:"Surveyed seafloor \xB7 2 m grid",survey:"USGS and CSUMB published the survey in 2016. This 160 \xD7 160 m section has 6,561 valid samples spaced 2 m apart. Elevations use NAVD88 with no tidal correction.",spawn:{x:0,z:0,depth:7,pitch:-.07},vis:16,flow:.13,temp:13,radius:38,brief:"Swim between the kelp and look up at the gas bladders that hold the blades near the surface. Look for fish by the rocks. Stop kicking and watch the blades and drifting particles move out of sync in the surge.",accuracy:"The survey off Lovers Point defines the seafloor used for kelp anchoring, obstacle avoidance and collisions. The simulation places the extra rocks, kelp and animals.",source:"https://doi.org/10.5066/F70Z71C8"},{id:"wreck",name:"SS Thistlegorm",en:"SS Thistlegorm",country:"Egypt",region:"Strait of Gubal, Red Sea",kind:"Wreck bow and foredeck",lat:27.8085,lon:33.9187,particles:.8,coverage:"Modeled from ship dimensions",survey:"The model uses published diagrams from the 2017 and 2022 photogrammetry studies. The original point cloud and a seafloor grid were unavailable.",spawn:{x:-7,z:7,depth:15.5,yaw:.4,pitch:-.32},vis:26,flow:.17,temp:25,radius:52,brief:"Approach the bow from the port side and follow the anchor chain to the windlass. Swim above the foredeck to spot paired bollards, hatches and the mast. The current picks up alongside the hull.",accuracy:"The reconstruction follows the published bow layout, 17.7 m beam and approximate seafloor depth of 32 m. It covers the forward exterior only. The deck, anchor chain and marine growth are approximations.",source:"https://thethistlegormproject.com/3d-photogrammetry-survey/"},{id:"reef",name:"Coral Gardens",en:"Carrie Bow Cay",country:"Belize",region:"Carrie Bow Cay",kind:"Sandy reef channel",lat:16.8,lon:-88.08333,particles:1,coverage:"Museum scans \xB7 Modeled habitat",survey:"The grooved brain coral from near Carrie Bow Cay (USNM 74947) and the maze coral from the Bahamas (USNM 1174917) each use 150,000 triangles up close.",spawn:{x:0,z:0,depth:5,pitch:-.15},vis:23,flow:.05,temp:28,radius:38,brief:"Follow the white sand between two reef ridges. Watch a hawksbill turtle feed at the reef edge or see fish scatter if you approach too fast. Kick near the bottom and look back as the current carries the sand away.",accuracy:"No depth survey of the whole reef was available. The layout of the channel, coral patches and fish schools is an estimate based on the local habitat.",source:"https://3d.si.edu/object/3d/diploria-labyrinthiformis:87738412-3acd-45d1-bff4-3ab67093470e"},{id:"anemone",name:"Bunaken Island",en:"Bunaken Island",country:"Indonesia",region:"North Sulawesi",kind:"Shallow anemone reef",lat:1.62379,lon:124.76114,particles:1.7,coverage:"Modeled habitat",survey:"The scene draws on a 2010 survey of anemonefish and a 2018 remote sensing study of the reef. The pin marks the island area. No local depth grid was available.",spawn:{x:-.31,z:-1.1,depth:4.2,pitch:-.29,yaw:-.11},vis:24,flow:.11,temp:29,radius:38,brief:"Look for magnificent sea anemones on the ledge ahead. Stop kicking and wait for the ocellaris clownfish to peek out. Look left for a blue sea star and right for a bullmouth helmet shell in the sand.",accuracy:"The fringing reef and sandy slope are estimates. Museum scans provide the shapes of the corals, sea star and shell. The simulation sets their positions and colors.",source:"https://doi.org/10.1016/j.marpolbul.2017.10.067"}],V0=(t,U,e)=>Math.max(U,Math.min(e,t)),oU=(t,U,e)=>{let $=V0((e-t)/(U-t),0,1);return $*$*(3-2*$)};function lU(t){return()=>(t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296)}var{sin:Pt,cos:r$,abs:It,hypot:ul}=Math;function Ha(t,U){return 154-ul(154-t,U)+.33*Pt(U*.76)+.18*r$(1.24*U)}function la(t,U){return It(t-1.8*Pt(U*.39)-.5*r$(U*.94))}function Dt(t,U,e){let $=.18*Pt(U*1.9+.72*e)*r$(e*1.29)+.42*r$(.46*U+e*.7)*Pt(.31*e-U*.53)+.06*Pt(5.1*U+e)*r$(4.5*e);switch(t.id){case"hole":{let i=Ha(U,e);return 7.8+oU(-12,4.3,i)*6.1+oU(3.9,5.1,i)*28.6+$+.6*Pt(e*.17)}case"kelp":return da(U,e);case"anemone":return 5.94+.61*$+.41*Pt(U*.52-e*.27)+oU(5,27,-e+U*.24)*8.4;case"wreck":return 31.45+.48*$+.24*Pt(e*.22);default:return 8.45+$+.78*Pt(e*.23+U*.32)-oU(1,3.8,la(U,e))*(1.25+1*r$(U*.77-e*.49))}}var kt=t=>t>0||t<-48?0:8.85*Math.min(1,Math.pow(-t/17,.74)),ZU=t=>17.2+2.5*oU(10.8,11,-t)-.018*t;function ha(t,U,e){if(t.id==="wreck"&&Math.abs(U)<kt(e)){if(ul(U,e+23)<.52)return 11.8;if(It(U)<2.1&&(It(e+7.1)<.79||It(e+24.4)<.79))return ZU(e)-1.44;if(It(U)>kt(e)-.16&&(-e<10||-e>12&&-e<30))return ZU(e)-.81;if(It(It(U)-kt(e)+.87)<.35){for(let $ of[5.4,9.3,14.4,22,32])if(It(It(e+$)-.38)<.3)return ZU(-$)-.82}if(It(U)<3.29){for(let $ of[16,31,43])if(It(e+$)<3.4)return ZU(-$)-.46}return ZU(e)}return Dt(t,U,e)}function Bt(t,U,e,$,i){let a=t.flow*(.68+.34*Math.sin(e*.22-U*.05+i*.053)+.26*Math.cos(i*.21+$*.37)),s=(t.id==="wreck"?1.18:t.id==="hole"?-.85:.4)+.48*Math.sin(e*.16+U*.27+i*.06)+.32*r$(i*.39),_=a*r$(s),c=a*Pt(s),n=0,o=n$(t);for(let d of wU){let H=d.k,r=U*d.kx+e*d.kz+d.phase-i*d.omega,h=o*d.a*d.omega*Math.exp(-H*Math.max(0,$)),T=h*Pt(r);_+=T*d.kx/H,c+=T*d.kz/H,n-=h*r$(r)}return{x:_,y:n,z:c}}var rr=`
uniform mat4 hullSpace;
uniform bool vessel;
float hullEdge(vec3 local){
 float bow=max(0.,-3.06-local.z);
 float w=1.485-bow*(.20+.14*bow);
 return max(abs(local.x)-w,max(local.z-4.17,-5.48-local.z));
}
`,kl=`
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

float finWash(vec2 offset,float age){
 if(age<0.)return 0.;
 vec2 q=offset*vec2(.76,1.14);
 return smoothstep(0.,.068,age)*exp(-dot(q,q)/(.023+.135*age)-1.82*age);
}
float aeration(vec2 w){
 vec2 d=w-impact.xy;
 float a=impact.z;
 vec2 jitter=texture2D(surface,d*.68-vec2(.04,.025)*a).gb-.5;
 vec2 twist=d+jitter*.23;
 vec3 flecks=texture2D(wind,twist*1.26+.076*a).gba;
 vec2 film=texture2D(wind,twist*4.84+flecks.xy*.16).ba;
 float radius=length(twist*vec2(.94,1.15))+.105*(flecks.z-.5);
 float ring=(radius-.3-.56*a)/(.104+.165*a);
 float foam=exp(-ring*ring-a*1.4)*1.13;
 float footprint=length((twist-vec2(.27,0.))*vec2(1.14,1.59));
 foam+=exp(-2.85*footprint*footprint/(.52+a*.53)-a*.74);
 foam+=finWash(twist-vec2(.545,-.18),a-.282)+finWash(twist-vec2(.795,.18),a-.587);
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
 float detail=.23+1.6*smoothstep(.19,.87,turbulence.x*.72+turbulence.y*.28+.84*eddy.x);
 float density=exp(-2.19*radial*max(.55,1.+.88*eddy.y))*detail;
 // While the mask passes through the core of the plume, the entrained
 // water still carries its air down. The column thins on the way back up.
 return min(1.,impact.w*(1.-exp(-3.05*(to-from)*density))
   *smoothstep(.01,.18,a)*exp(-1.52*max(0.,a-.38)));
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
  result.xy+=runoff*vec2(.064,.035)*exp(-5.*drain);
  result*=1.-smoothstep(1.75,3.1,drain);
 }
 if(impact.w>0.&&impact.z<.64){
  float wash=impact.w*smoothstep(.02,.145,impact.z)*(1.-smoothstep(.21,.64,impact.z));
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
`;function Cl(){let U=lU(77291),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=new Float32Array(256*256),a=new Float32Array(256*256),s=new Float32Array(256),_=new Float32Array(256),c=96;for(let H=0;H<c;H++){let r=2*Math.PI*U(),h=(U()+U()-1)*1.38,T=3*Math.pow(15,H/c),A=Math.round(T*Math.cos(h)),l=Math.round(T*Math.sin(h));for(let m=0;m<256;m++){let O=2*Math.PI*A*m/256+r;s[m]=Math.sin(O),_[m]=Math.cos(O)}let P=A/T,D=l/T,b=6.7/T;for(let m=0;m<256;m++){let O=2*Math.PI*l*m/256,K=Math.sin(O),I=Math.cos(O);for(let p=0,B=m*256;p<256;p++,B++){let S=_[p]*I-s[p]*K;$[B]+=P*S,i[B]+=D*S,a[B]+=b*(s[p]*I+_[p]*K)}}}let n=H=>Math.max(0,Math.min(255,H+.5)),o=Float32Array.from({length:1024*2},()=>U());for(let H=0;H<256;H++)for(let r=0;r<256;r++){let h=r>>3,T=H>>3,A=H*256+r,l=10,P=10;for(let D=T-1;D<=T+1;D++)for(let b=h-1;b<=h+1;b++){let m=2*((b&31)+32*(D&31)),O=o[m]+b-r/8,K=o[m+1]+D-H/8,I=O*O+K*K;I<l?(P=l,l=I):I<P&&(P=I)}e[4*A]=n(127.5+$[A]*7.5),e[4*A+1]=n(127.5+i[A]*7.5),e[4*A+2]=n(127.5+a[A]*6),e[4*A+3]=n(255*Math.exp(-8*(Math.sqrt(P)-Math.sqrt(l))))}let d=new ze(e,256,256);return d.magFilter=LU,d.minFilter=ee,d.anisotropy=4,d.generateMipmaps=!0,d.wrapS=d.wrapT=De,d.needsUpdate=!0,d}function BB(){let U=lU(945),e=new Uint8Array(256*256*4),$=new Float32Array(256*256),i=Float32Array.from({length:256*256},()=>U()),a=(n,o)=>(n&255)+256*(o&255);function s(n,o,d){let H=Math.floor(n*d),r=Math.floor(o*d),h=n*d-H,T=o*d-r,A=(D,b)=>i[D%d+d*(b%d)],l=h*h*(3-2*h),P=T*T*(3-2*T);return((1-l)*A(H,r)+l*A(H+1,r))*(1-P)+((1-l)*A(H,r+1)+l*A(H+1,r+1))*P}let _=[[3,4],[5,-3],[2,6],[-7,1],[3,-8],[11,3],[-6,9],[4,13]];for(let n=0;n<256*2;n++)for(let o=0;o<256*2;o++){let d=o*.5,H=n*.5;for(let l=0;l<_.length;l++){let[P,D]=_[l],b=Math.sin(Math.PI/256*(P*o+D*n)+l*1.37)*36/(P*P+D*D);d+=b*P,H+=b*D}let r=Math.floor(d),h=Math.floor(H),T=d-r,A=H-h;$[a(r,h)]+=(1-T)*(1-A),$[a(r+1,h)]+=T*(1-A),$[a(r,h+1)]+=(1-T)*A,$[a(r+1,h+1)]+=T*A}for(let n=0;n<256;n++)for(let o=0;o<256;o++){let d=o/256,H=n/256,r=a(o,n)*4,h=$[r/4]*.6+.1*($[a(o+1,n)]+$[a(o-1,n)]+$[a(o,n-1)]+$[a(o,n+1)]);e[r]=Math.min(255,13*h),e[r+1]=255*(.56*s(d,H,4)+.27*s(d,H,8)+.17*s(d,H,16)),e[r+2]=255*(.52*s(d,H,16)+.31*s(d,H,32)+.17*s(d,H,64)),e[r+3]=255*U()}let c=new ze(e,256,256);return c.magFilter=LU,c.minFilter=ee,c.generateMipmaps=!0,c.wrapS=c.wrapT=De,c.needsUpdate=!0,c}function pB(t,{hullSpace:U,vessel:e,wind:$,seaState:i,t:a}){let c=new Le(1,1,256,156),n=c.attributes.position;for(let d=0;d<=156;d++)for(let H=0;H<=256;H++){let r=.71*Math.expm1(5.4*d/156),h=2*Math.PI*H/256;n.setXYZ(d*257+H,r*Math.cos(h),0,r*Math.sin(h))}let o=new Y0(c,new EU({side:TU,uniforms:{harmonics:{value:t},hullSpace:U,vessel:e,wind:$,seaState:i,t:a},vertexShader:`
   varying vec3 local;
   uniform mat4 hullSpace;
   uniform sampler2D wind;
   uniform float t,seaState;
   uniform vec4 harmonics[${wU.length}];
   varying vec4 wave;
   void main(){
    vec2 xz=cameraPosition.xz+position.xz;
    vec2 slope=vec2(0.);
    float y=0.,squeeze=0.,wake=0.;
    // Taper wavelengths below the local sampling limit on the outer rings.
    float spacing=.035*length(position.xz);
    for(int i=0;i<${wU.length};i++){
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
   ${rr}
   varying vec3 local;
   void main(){
    if(vessel && hullEdge(local)<0.)discard;
    gl_FragColor=wave*vec4(.41,.41,.52,.52)+.5;
   }`}));return o.frustumCulled=!1,o}var OB=`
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

${rr}
${kl}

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
}`,Jl={kelp:[[.032,.157,.119],[4.4,2.13,3.4]],hole:[[.003,.128,.309],[4.6,2.36,1.82]],anemone:[[.017,.2,.203],[4.32,2.22,2.3]],wreck:[[.006,.149,.269],[4.55,2.34,1.91]],reef:[[.011,.19,.24],[4.39,2.27,2.01]]};function gl(t){let U=new L_({canvas:t,alpha:!1,powerPreference:"high-performance",antialias:!1});U.info.autoReset=!1,U.shadowMap.enabled=!0,U.shadowMap.type=No;let e=new YU(65,1,.055,110),$=U.extensions.has("EXT_color_buffer_float"),i=l=>new lt(4,4,{depthTexture:new ta(4,4),type:l}),a=i($?oi:Ne),s=i(Ne),_=wU.map(()=>new sU),c=new ii,n,o=!1,d=-10,H={albedo:a.texture,depthMap:a.depthTexture,waveData:s.texture,waveDepth:s.depthTexture,surface:BB(),wind:Cl(),seaState:0,t:0,near:e.near,far:e.far,vis:25,lamp:0,haze:0,storm:0,eyeHeight:0,hullSpace:new N0,vessel:!1,wetGain:1,impact:new sU(0,0,0,0),entrySlope:new K0,waterY:0,drain:10,maskRatio:new K0,slope:new K0,waterTint:new u,extinction:new u,viewWorld:e.matrixWorld,invProjection:e.projectionMatrixInverse},r=Object.fromEntries(Object.entries(H).map(([l,P])=>[l,{value:P}]));c.add(pB(_,r)),e.userData.optics=r;let h=new ii,T=new f$(-1,1,1,-1,0,2);h.add(new Y0(new Le(2,2),new EU({uniforms:r,vertexShader:"varying vec2 uv0;void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:OB})));function A(l=1){let P=Math.max(1,t.clientWidth),D=Math.max(1,t.clientHeight),b=Math.min(devicePixelRatio,Math.sqrt(185e4/(P*D)),2)*l;U.setSize(Math.max(1,Math.floor(P*b)),Math.max(1,Math.floor(D*b)),!1),a.setSize(t.width,t.height),s.setSize(t.width,t.height),H.maskRatio.set(P/D,1),e.aspect=P/D,e.fov=P/D<.85?78:65,e.updateProjectionMatrix()}return A(),{camera:e,renderer:U,resize:A,draw(l,P,D,b,m,O,K){U.info.reset(),Cd(e,D,b,K,P,innerWidth<innerHeight*.84);let{x:I,y:p,z:B}=e.position,[S,G]=Jl[P.id]??Jl.reef;H.waterTint.fromArray(S),H.extinction.fromArray(G),r.t.value=b,r.haze.value=m,r.lamp.value=O?1:0,r.vis.value=o$(P,D.depth),r.storm.value=We(P),r.seaState.value=n$(P),r.wetGain.value=P.brightness??1,r.eyeHeight.value=p-WU(P,I,B,b);let X=l.userData.hull;r.vessel.value=!!X,X&&(X.updateWorldMatrix(!0,!1),H.hullSpace.copy(X.matrixWorld).invert()),(K||n!==D)&&(o=!1,d=-10),n=D,!K&&r.eyeHeight.value<-.065&&(o=!0),o&&r.eyeHeight.value>.015&&(d=b,o=!1),r.drain.value=o?10:b-d;let f=D.impact,Q=f?b-f.time:-1;if(Q>=0&&Q<4.6){let{x:F,z:J,y:k,slopeX:Y=0,slopeZ:j=0}=l.userData.entryCenter||f;H.impact.set(F,J,Q,(f.strength??1)*Math.min(1,(4.6-Q)*2)),H.entrySlope.set(Y,j),r.waterY.value=k??WU(P,F,J,b)}else H.impact.w=0;H.slope.set(0,0);for(let F=0;F<wU.length;F++){let J=wU[F],k=J.phase-J.omega*b,Y=J.a*r.seaState.value;_[F].set(J.kx,J.kz,k,Y);let j=Y*Math.cos(J.kx*I+J.kz*B+k);H.slope.x+=J.kx*j,H.slope.y+=J.kz*j}U.setRenderTarget(a),U.render(l,e),U.setRenderTarget(s),U.render(c,e),U.setRenderTarget(null),U.render(h,T),e.layers.set(1),U.autoClear=!1,U.render(l,e),U.autoClear=!0,e.layers.set(0)}}}var Ql="./atlas-YEI4LZWR.jpg";var Ml=[[-141,-9,"Pacific Ocean"],[-32,6,"Atlantic Ocean"],[78,-16,"Indian Ocean"],[160,32,"Pacific Ocean"]],mB={kelp:[-1,-1],hole:[1,-1],reef:[-1,1],wreck:[1,-1],anemone:[-1,-1]};function El(t){let U=(e,$,i)=>Math.abs(e).toFixed(3)+"\xB0 "+(e<0?i:$);return U(t.lat,"N","S")+"   "+U(t.lon,"E","W")}function Wl(t,U){let e=t.querySelector(".chart");e.style.backgroundImage='url("'+Ql+'")';let $=Ml.map(([r,h,T])=>{let A=document.createElement("span");return A.className="oceanLabel",A.textContent=T,e.append(A),A.style.cssText="left:"+(r+180)/3.6+"%;top:"+(90-h)/1.8+"%",A}),i=re.map(r=>{let h=document.createElement("button");return h.dataset.site=r.id,h.className="site",h.setAttribute("aria-label",r.country+" \xB7 "+r.name),h.innerHTML='<span class="anchor"><svg preserveAspectRatio="none" viewBox="0 0 46 36"><path d="M0 36L36 0H46"/></svg><i></i></span><span class="pinText"><strong>'+r.name+"</strong><small>"+r.country+"</small></span>",h.onclick=T=>{T.target.tagName==="I"&&(r.id==="hole"||r.id==="reef")&&h.getAttribute("aria-pressed")==="true"?U(re.find(A=>A.id===(r.id==="hole"?"reef":"hole"))):U(r)},e.append(h),h}),a=1,s=0,_=4,c,n=()=>Math.min(Math.max(t.clientWidth,t.clientHeight*2),t.clientWidth*1.11);function o(){let r=t.clientWidth,h=t.clientHeight;if(!r||!h)return;let T=r<=700&&window.innerHeight>490,A=n()*a,l=A/360,P=Math.min(0,h/(2*l)-90);_=V0(_,P,-P),s=V0(s,r/(2*l)-180,180-r/(2*l));let D=r/2-s*l,b=h/2+_*l;Object.assign(e.style,{width:A+"px",height:A/2+"px",left:D-A/2+"px",top:b-A/4+"px"}),$.forEach((m,O)=>{let K=D+Ml[O][0]*l;m.hidden=a>2||T||K<64||K>r-64}),re.forEach(({id:m,lat:O,lon:K},I)=>{let[p,B]=mB[m],S=i[I],G=D+K*l,X=b-O*l,f=window.innerHeight<=490?60:140,Q=m==="kelp"?window.innerHeight<=490?100:r<=1060?136:168:164,F=T&&a===1?m==="anemone":G>r-168||p<0&&G>Q,J=T&&a===1?m!=="anemone"&&m!=="reef":X>h-98||B<0&&X>(m==="kelp"?f:105);S.classList.toggle("left",F),S.classList.toggle("up",J),S.style.left=(180+K)*l+"px",S.style.top=(90-O)*l+"px",S.hidden=G<0||G>r||X<0||X>h}),document.getElementById("zoomOut").disabled=a<=1,document.getElementById("zoomIn").disabled=a>=5}function d(r,h=0,T=0){let A=V0(a*r,1,5),l=(1/a-1/A)*360/n();s+=h*l,_-=T*l,a=A,o()}function H(){s=0,_=4,a=1,o()}return t.onwheel=r=>{r.preventDefault();let h=t.getBoundingClientRect();d(Math.exp(-V0(r.deltaY,-120,120)*.0028),r.clientX-h.x-h.width/2,r.clientY-h.y-h.height/2)},t.onpointerdown=r=>{r.target.closest("button")||r.button!==0||(c={x:r.clientX,y:r.clientY,cx:s,cy:_},t.setPointerCapture(r.pointerId))},t.onpointermove=r=>{if(!c)return;let h=360/e.clientWidth;s=c.cx+(c.x-r.clientX)*h,_=c.cy+(r.clientY-c.y)*h,o()},t.onlostpointercapture=()=>c=null,document.getElementById("zoomIn").onclick=()=>d(1.4),document.getElementById("zoomOut").onclick=()=>d(1/1.4),document.getElementById("reset").onclick=H,addEventListener("resize",o),new ResizeObserver(o).observe(t),o(),r=>{i.forEach(T=>T.setAttribute("aria-pressed",String(T.dataset.site===r.id))),i[re.findIndex(T=>T.id===r.id)].hidden&&(s=r.lon,_=r.lat,o())}}function SB(t,U,e=35){return 1448.96+t*(4.591+t*(-.05304+2374e-7*t))+(1.34-.01025*t)*(e-35)+U*(.0163+U*(1675e-10-7139e-16*t*U))}var RB=t=>Math.max(0,Math.min(1,t)),dr=.75;function GB(t,U){let e=Math.max(0,t.submersion),$=Math.max(0,t.clearance),i=SB(U.temp,t.depth),a=RB((t.submersion+.075)/.15),s=a*a*(3-2*a),_=s/i+(1-s)/343,c=s*(U.damping??dr),n=t.yaw??0,o=(U.spawn?.x??0)-2-(t.x??0),d=(U.spawn?.z??0)-5-(t.z??0);return{wet:s,damping:c,reefPan:.16*(o*Math.cos(n)+d*Math.sin(n))/Math.hypot(o,d,$,2),finPan:.17*Math.sin(n-(t.bodyYaw??n))+.084*Math.sin(2*Math.PI*(t.kickPhase??0)),mouth:.19*_,fins:1.63*_,reef:Math.hypot($,2)/i,waves:e/i,topReturn:Math.hypot(.19,2*e)/i,bedReturn:Math.hypot(.19,2*$)/i,topGain:-.29*s/(1+1.35*e),bedGain:(U.id==="wreck"?.37:.21)*s/(1+1.6*$)}}function Vl(t,U){let e=[],$=[];function i(T){let A=t.createBiquadFilter(),l=t.createBiquadFilter();return A.type="highshelf",A.frequency.value=T?1680:970,l.type="lowpass",l.Q.value=-3,l.frequency.value=Math.min(19e3,.45*t.sampleRate),A.connect(l).connect(U),e.push({shelf:A.gain,low:l.frequency,near:T}),A}let a=i(!0),s=i(!1);function _(T,A,l=!1){let P=t.createDelay(.25);if(l){let D=t.createGain(),b=t.createBiquadFilter();D.gain.value=0,b.frequency.value=T==="topReturn"?3200:1480,b.Q.value=-3,P.connect(b).connect(D).connect(A),$.push({time:P.delayTime,key:T,gain:D.gain})}else P.connect(A),$.push({time:P.delayTime,key:T});return P}let c=t.createGain();c.connect(_("mouth",a)),c.connect(_("topReturn",s,!0)),c.connect(_("bedReturn",s,!0));let n=t.createStereoPanner(),o=t.createStereoPanner();n.connect(s),o.connect(s);let d=_("fins",n),H=_("waves",s),r=_("reef",o),h;return{mouth:c,fins:d,waves:H,reef:r,water:s,tick(T,A,l){let P=GB(T,A),D=h!==T;h=T;function b(m,O,K){D?(m.cancelScheduledValues(l),m.setValueAtTime(O,l)):m.setTargetAtTime(O,l,K)}b(n.pan,P.finPan,.048),b(o.pan,P.reefPan,.12);for(let{key:m,time:O,gain:K}of $)b(O,Math.min(.245,P[m]),.084),K&&b(K,m==="bedReturn"?P.bedGain:P.topGain,.046);for(let{shelf:m,low:O,near:K}of e){b(m,-(K?5.8:10.8)*P.damping,.052);let I=18500*Math.pow(K?.239:.119,P.damping);b(O,Math.min(I,t.sampleRate*.45),.046)}}}}var ql="da.preferences.v1",jl=()=>({height:{},flocVersion:2,density:1,brightness:1.1,sensitivity:1,damping:dr});function wl(t){try{localStorage.setItem(ql,JSON.stringify(t))}catch{}}var XB={BracketLeft:["density",-.25],BracketRight:["density",.25],Minus:["brightness",-.05],Equal:["brightness",.05]},Hr={density:["Suspended particles",0,5],brightness:["Underwater brightness",.75,1.75]};function Zl(t,U,e){let $=XB[e];if(!$)return;let[i,a]=$,[s,_,c]=Hr[i];return U[i]=V0(Math.round(100*(U[i]+a))/100,_,c),Ts(t,U),wl(U),s+" \xB7 "+U[i].toFixed(2)+" \xD7"}function Yl(){let t=jl();try{let U=JSON.parse(localStorage.getItem(ql));Number.isFinite(U?.sensitivity)&&(t.sensitivity=V0(U.sensitivity,.25,2.5)),Number.isFinite(U?.damping)&&(t.damping=V0(U.damping,0,1)),Number.isFinite(U?.brightness)&&(t.brightness=V0(U.brightness,.75,1.75)),(U?.flocVersion===2||U?.density===0)&&Number.isFinite(U.density)&&(t.density=V0(U.density,0,5));for(let e of["clear","rain","storm"]){let $=U?.height?.[e];Number.isFinite($)&&(t.height[e]=V0($,.1,6))}}catch{}return t}function Ts(t,U){t.waveHeight=U.height[t.weather],t.particleDensity=U.density,t.damping=U.damping,t.brightness=U.brightness}function lr(t,U,e,$){let i=(_,c,n,o,d)=>`<label for="${_}"><span>${c}</span><output for="${_}"></output>
   <input type="range" id="${_}" min="${n}" max="${o}" step="${d}"></label>`;t.innerHTML=i("waves","Significant wave height",.1,6,.05)+'<div class="note">Typical height of the larger waves. Individual waves can be higher. Each weather setting saves its own value.</div>'+i("density",...Hr.density,.05)+i("brightness",...Hr.brightness,.05)+'<div class="note">While diving, use [ and ] to vary particles or \u2212 and = to adjust brightness. These controls leave the visibility distance unchanged.</div>'+i("sensitivity","Mouse sensitivity",.25,2.5,.05)+i("damping","Underwater treble reduction",0,1,.05)+'<div class="note">Higher values soften high frequencies underwater. Sound clears at the surface. Set to 0% to turn this filter off.</div><button id="defaults" type="button">Reset to defaults</button>';let a=()=>{Ts(U,e);for(let[_,c,n]of[["waves",bt(U)," m"],["density",e.density," \xD7"],["brightness",e.brightness," \xD7"],["sensitivity",e.sensitivity," \xD7"],["damping",e.damping,"%"]]){let o=t.querySelector("#"+_);o.value=c,o.previousElementSibling.value=(n==="%"?Math.round(c*100):c.toFixed(2))+n}};t.oninput=_=>{let c=_.target,n=c.valueAsNumber;c.id==="waves"?n===or(U)?delete e.height[U.weather]:e.height[U.weather]=n:e[c.id]=n,s()};function s(){a(),wl(e),$()}t.querySelector("#defaults").onclick=()=>{delete e.height[U.weather],Object.assign(e,jl(),{height:e.height}),s()},a()}function Nl(t,U,e,$){let i=!1,a=!1,s=!1,_=null,c=()=>document.pointerLockElement===t,n=()=>{a=!1,U()&&!c()&&(s=!0)};function o(){if(!(!U()||c()||a||!matchMedia("(any-pointer:fine)").matches)){if(!t.requestPointerLock){n();return}a=!0;try{t.requestPointerLock()?.catch(n)}catch{n()}}}function d(){s=!1,_=null,c()&&document.exitPointerLock()}return document.addEventListener("pointerlockerror",n),document.addEventListener("pointerlockchange",()=>{let H=i&&!c();if(i=c(),a=s=!1,!U()){d();return}H&&$()}),document.addEventListener("mousemove",H=>{U()&&(c()?e(H.movementX,H.movementY):s&&H.target===t&&!H.buttons?(_&&e(H.clientX-_.x,H.clientY-_.y),_={x:H.clientX,y:H.clientY}):_=null)}),t.addEventListener("mouseleave",()=>{_=null}),t.addEventListener("click",H=>{(!H.pointerType||H.pointerType==="mouse")&&o()}),{engage:o,release:d,locked:c,get fallback(){return s}}}var xB={tune:"M3 6h5m4 0h9M3 18h9m4 0h5M10 3v6M14 15v6M3 12h11m4 0h3M16 9v6",plus:"M4 12H20M12 4V20",minus:"M4 12H20",focus:"M12 1v5m0 12v5M1 12h5m12 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0",sun:"M16.5 12A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 16.5 12M12 2V4M12 20V22M2 12H4M20 12H22M5 5l1.4 1.4M19 19l-1.4-1.4M19 5l-1.4 1.4M5 19l1.4-1.4",rain:"M5 14A4 4 0 0 1 6 6a6 6 0 0 1 11.5 1A3.5 3.5 0 0 1 19 14M9 13l-2 5M13 15l-2 6M17 13l-2 5",storm:"M6 15A4.5 4.5 0 0 1 6 6a6 6 0 0 1 11.5 1A4 4 0 0 1 18 15M14 10l-5 7h5l-3 5",prev:"M15 5l-7 7 7 7",next:"M9 5l7 7-7 7",arrow:"M3 12h17m-7-7 7 7-7 7",pin:"M20 10C20 16 12 22 12 22S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0",book:"M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21",thermo:"M14 13.5V5a3 3 0 1 0-6 0v8.5a5 5 0 1 0 6 0M11 9V17M17 5h3M17 9h2",eye:"M1 12Q12-4 23 12Q12 28 1 12ZM15.3 12a3.3 3.3 0 1 0-6.6 0 3.3 3.3 0 1 0 6.6 0",flow:"M2 7H13a2.5 2.5 0 1 0-2.5-2.5M5 12h14a2.7 2.7 0 1 0-2.6-3.5M2 17h11a2.7 2.7 0 1 1-2.6 3",help:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M9 9a3 3 0 1 1 5 2.2L12 13v1M12 17h.01",info:"M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 11v6M12 7h.01",close:"M6 6L18 18M6 18L18 6",pause:"M8 5v14M16 5v14",torch:"M3 17l8-8V5l3-3 8 8-3 3h-4l-8 8zM11 9l4 4M12.5 4l7.5 7.5",mask:"M2 9q0-3 4-3H18q4 0 4 3l-1 7q-.5 2-3 2h-2q-1.5 0-2.5-2L12 13l-1.5 3q-1 2-2.5 2H6q-2.5 0-3-2zM6 12l2-2M16 12l2-2",on:"M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q6 7 0 14",off:"M3 9h4l5-5v16l-5-5H3zM16 9l6 6M16 15l6-6"};function hr(t){return'<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="'+xB[t]+'"/></svg>'}var zl=9.80665,Aa=1.01325,U4=1.025,e4=zl*U4/100,Ar=12,t4=200,$4=15,fB=.00119,nc=3.5,cc=1.2,ri=(t,U,e)=>Math.max(U,Math.min(e,t)),Ct=(t,U,e,$)=>t+(U-t)*-Math.expm1(-e/$),i4=t=>Aa+t*e4,a4=t=>(t-.0627)*.79,s4=t=>3*(1-Aa/t),yl=.85,Tr=[[4,1.2599,.505],[8,1,.6514],[12.5,.8618,.7222],[18.5,.7562,.7825],[27,.62,.8126],[38.3,.5043,.8434],[54.3,.441,.8693],[77,.4,.891],[109,.375,.9092],[146,.35,.9222],[187,.3295,.9319],[239,.3065,.9403],[305,.2835,.9477],[390,.261,.9544],[498,.248,.9602],[635,.2327,.9653]].map(([t,U,e])=>{let $=yl*U,i=1+yl*(1/e-1);return{k:Math.LN2/(t*60),intercept:$,slope:i,surface:Aa*i+$}});function _4(t,U){let e=a4(t.pressure),$=99,i=0;for(let a=0;a<Tr.length;++a){let{k:s,intercept:_,slope:c,surface:n}=Tr[a],o=t.n2[a]+=(e-t.n2[a])*-Math.expm1(-s*U);i=Math.max(i,((o-_)/c-Aa)/e4),o>=n?$=0:e>n&&($=Math.min($,Math.log((e-o)/(e-n))/(60*s)))}t.ceiling=i,t.ndl=Math.floor($)}function br({depth:t=6,x:U=0,z:e=0,yaw:$=0,pitch:i=0}={}){t=Math.max(0,t);let a=i4(t),s=2.6+s4(a),_={x:U,z:e,depth:t,yaw:$,pitch:i,vx:0,vz:0,vd:0,ascent:0,elapsed:0,pressure:a,ppo2:.21*a,maxDepth:t,clearance:1/0,phase:.2,tidal:cc,previousTidal:cc,lungs:nc,bias:0,rmv:12*cc,bpm:12,inhale:0,exhale:0,ventRate:0,fillRate:0,effort:0,work:0,recovery:0,speed:0,bodyYaw:$,bodyPitch:i,legForward:0,legSide:0,kickPhase:0,kick:0,surfaceY:0,heave:0,chest:0,eyeY:-t,submersion:t,submerged:t>0,bcd:s,bcdGas:s*a,initialBCDGas:s*a,buoyancy:0,bar:t4,outOfGas:!1,ear:0,earPressure:a,alerts:[],trimDepth:t,n2:Tr.map(()=>a4(Aa))};return o4(_,{},0,0),_4(_,0),_}function vl(t,U){let e=Math.max(0,t.bar+Aa-t.pressure)*Ar,$=Math.min(e,U);return t.bar=Math.max(0,t.bar-$/Ar),$>=e&&(t.outOfGas=!0),$}function LB(t,U,e){let $=t.yaw-t.bodyYaw;t.bodyYaw+=Ct(0,Math.atan2(Math.sin($),Math.cos($)),e,.28),t.bodyPitch=Ct(t.bodyPitch,t.pitch,e,.32);let i=ri(U.forward||0,-1,1),a=ri(U.strafe||0,-1,1),s=Math.max(1,Math.hypot(i,a));t.legForward=Ct(t.legForward,i/s,e,i?.24:.11),t.legSide=Ct(t.legSide,a/s,e,a?.24:.11);let _=Math.hypot(t.legForward,t.legSide);if(_<.001)return t.kickPhase=t.kick=0,0;t.kickPhase=(t.kickPhase+e*(.5+.41*_))%1;let c=Math.sin(2*Math.PI*t.kickPhase)**2;return t.kick=_*c,2*c}function c4(t,U){let e=2*t.kick;t.work=Ct(t.work,e,U,3.2),t.recovery=Ct(t.recovery,t.work,U,t.work>t.recovery?11:20),t.effort=ri(.12*t.work+.88*t.recovery,0,1)}function n4(t,U,e){c4(t,e),t.phase+=e*t.bpm/60,t.phase>=1&&(t.phase-=1,t.previousTidal=t.tidal,t.tidal=cc+.75*(1.4-.4*t.effort)*t.effort,t.bpm=12+9.6*t.effort**1.22,t.rmv=t.tidal*t.bpm);let $=t.phase<.4?-.5*t.previousTidal+.25*(t.previousTidal+t.tidal)*(1-Math.cos(Math.PI*t.phase/.4)):.5*t.tidal*Math.cos(Math.PI*(t.phase-.4)/.6);(U.vent||U.inflate||U.forward&&Math.abs(t.pitch)>.05)&&(t.trimDepth=t.depth);let i=ri((t.depth-t.trimDepth)*1.1+t.vd*1.25,-.18,.18);t.bias=Ct(t.bias,i,e,.8);let a=nc+t.bias+$,s=vl(t,Math.max(0,a-t.lungs)*t.pressure)/t.pressure,_=Math.max(0,t.lungs-a);if(t.inhale=s/e,t.exhale=_/e,t.lungs+=s-_,t.ventRate=t.fillRate=0,U.vent){let c=Math.min(t.bcdGas,1.75*t.pressure*e);t.ventRate=c/(t.pressure*e),t.bcdGas-=c}else if(U.inflate){let c=Math.max(0,$4*t.pressure-t.bcdGas),n=vl(t,Math.min(2.65*e,c));t.fillRate=n/(t.pressure*e),t.bcdGas+=n}}function bs(t){t.pressure=i4(t.depth),t.ppo2=t.pressure*.21,t.bcdGas=Math.min(t.bcdGas,$4*t.pressure),t.bcd=t.bcdGas/t.pressure;let U=fB*((t4-t.bar)*Ar+t.initialBCDGas-t.bcdGas);t.buoyancy=U4*(t.bcd-2.6-s4(t.pressure)+t.lungs-nc)+U}function FB(t){let U=t.alerts;U.length=0,t.outOfGas&&U.push("Out of air"),t.depth<t.ceiling&&U.push("Above the simulated decompression ceiling"),t.ascent>9&&U.push("Ascending too fast"),t.ppo2>1.4&&U.push("High oxygen partial pressure"),t.bar<=50&&!t.outOfGas&&U.push("Low tank pressure"),t.ceiling>0?U.push("Simulated decompression required"):t.ndl<5&&U.push("Low no-decompression time")}function o4(t,U,e,$){t.surfaceY=U.site?WU(U.site,t.x,t.z,e):0;let i=U.site&&t.depth>0?WU(U.site,t.x,t.z,e,t.depth):t.surfaceY,a=ri((t.clearance-.32)/2,0,1);t.heave=Ct(t.heave,i*a,$,.3);let s=(.14+.07*ri(t.buoyancy/5,0,1))*Math.exp(-3*t.depth),_=.095*(t.lungs-nc)*Math.cos(t.bodyPitch);t.chest=Ct(t.chest,_,$,.13);let c=s+t.heave+t.chest;t.eyeY=-t.depth+Math.max(.32-t.clearance,c),t.submersion=t.surfaceY-t.eyeY,t.submerged=t.submersion>0}function uB(t,U,e){let $=U.floor||CB,{radius:i,spawn:a}=U.site||{};if(i&&a){let r=t.x+e*t.vx-a.x,h=t.z+e*t.vz-a.z,T=Math.hypot(r,h);if(T>i){let A=(T-i)/(e*T);t.vx-=A*r,t.vz-=A*h}}let s=t.depth+.65-e*.35,_=t.x+e*t.vx,c=t.z+e*t.vz,n=(r,h)=>{if(i&&a&&Math.hypot(r-a.x,h-a.z)>i+1e-8)return!1;let T=Math.sign(r-t.x)*.085,A=Math.sign(h-t.z)*.085;return $(r,h)>=s&&$(r+T,h+A)>=t.depth+.12};n(_,c)?(t.x=_,t.z=c):t.vx&&n(_,t.z)?(t.x=_,t.vz=0):(t.vx=0,n(t.x,c)?t.z=c:t.vz=0);let o=$(t.x,t.z),d=Math.min(U.maxDepth??1/0,Math.max(0,o-.65)),H=t.depth;t.depth=ri(t.depth+e*t.vd,0,d),t.depth>=d&&(t.vd=Math.min(0,t.vd)),t.depth<=0&&(t.vd=Math.max(0,t.vd)),t.ascent=Ct(t.ascent,(H-t.depth)*60/e,e,.65),t.clearance=o-t.depth,t.maxDepth=Math.max(t.maxDepth,t.depth)}function kB(t,U,e,$,i){t.elapsed+=$;let a=LB(t,U,$);n4(t,U,$),bs(t);let s=(t.legForward<0?22:54)*t.legForward*a,_=27*t.legSide*a,c=Math.cos(t.bodyPitch)*s,n=Math.sin(t.bodyYaw),o=Math.cos(t.bodyYaw),d=e.current?.x||0,H=e.current?.z||0,r=t.vx-d,h=t.vz-H,T=15+65*Math.hypot(r,h),A=o*r+n*h,l=45*A*Math.abs(A),P=112;t.vx+=$*(n*c+o*(_-l)-r*T)/P,t.vz+=$*(-o*c+n*(_-l)-h*T)/P,t.vd+=$*(-t.buoyancy*zl-Math.sin(t.bodyPitch)*s-t.vd*(45+360*Math.abs(t.vd)))/P,uB(t,e,$),t.speed=Math.hypot(t.vx-d,t.vz-H,t.vd),bs(t),o4(t,e,i??t.elapsed,$),Ir(t,$)}function r4(t){bs(t),Ir(t,0)}function Ir(t,U){t.earPressure=t.pressure,t.ear=0,_4(t,U),FB(t)}var CB=()=>1/0;function d4(t,U={},e={},$=1/60){if(!($>0&&Number.isFinite($)))return t;let i=Math.ceil($*60),a=$/i;for(let s=0;s<i&&!t.outOfGas;++s){let _=e.time==null?void 0:e.time-(i-1-s)*a;kB(t,U,e,a,_)}return t}function H4(t,U,e){t.ascent=t.speed=t.kick=t.legForward=t.legSide=0,t.vx=t.vz=t.vd=t.ventRate=t.fillRate=0,e?(t.elapsed+=U,bs(t),U>0&&n4(t,{},U),t.maxDepth=Math.max(t.depth,t.maxDepth)):(t.inhale=t.exhale=0,c4(t,U)),bs(t),Ir(t,U)}var et;function J$(){if(et)return et;let t=64,U=8,e=lU(4804),$=new Uint8Array(t*t*t*4),i=Float32Array.from({length:U**3*4},()=>e());for(let a=0,s=0;a<t;a++)for(let _=0;_<t;_++)for(let c=0;c<t;c++,s+=4){let n=c>>3,o=_>>3,d=a>>3,H=10,r=10,h=0,T=0;for(let A=d-1;A<=d+1;A++)for(let l=o-1;l<=o+1;l++)for(let P=n-1;P<=n+1;P++){let D=((A&7)*64+(l&7)*8+(P&7))*4,b=P+i[D]-c/8,m=l+i[D+1]-_/8,O=A+i[D+2]-a/8,K=b*b+m*m+O*O;K<H?(r=H,H=K):K<r&&(r=K);let I=Math.max(0,1.68-K)**3;h+=I,T+=i[D+3]*I}$[s]=Math.min(255,Math.sqrt(H)*228),$[s+1]=Math.min(255,(Math.sqrt(r)-Math.sqrt(H))*478),$[s+2]=255*T/Math.max(1e-4,h),$[s+3]=255*e()}return et=new Us($,t,t,t),et.format=xe,et.magFilter=LU,et.minFilter=ee,et.generateMipmaps=!0,et.wrapS=et.wrapT=et.wrapR=De,et.needsUpdate=!0,et}var di=`
 #include <normal_fragment_maps>
 vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
 vec3 ax=cross(dy,normal),ay=cross(normal,dx);
 float det=dot(dx,ax);
 vec3 grad=sign(det)*(ax*dFdx(relief)+ay*dFdy(relief));
 normal=normalize(normal-grad/max(max(abs(det),.0000000001),length(grad)*.82));
`;function Pr(t,U){if(U===Dl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(U===As||U===ec){let e=t.getIndex();if(e===null){let s=[],_=t.getAttribute("position");if(_!==void 0){for(let c=0;c<_.count;c++)s.push(c);t.setIndex(s),e=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let $=e.count-2,i=[];if(U===As)for(let s=1;s<=$;s++)i.push(e.getX(0)),i.push(e.getX(s)),i.push(e.getX(s+1));else for(let s=0;s<$;s++)s%2===0?(i.push(e.getX(s)),i.push(e.getX(s+1)),i.push(e.getX(s+2))):(i.push(e.getX(s+2)),i.push(e.getX(s+1)),i.push(e.getX(s)));i.length/3!==$&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let a=t.clone();return a.setIndex(i),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",U),t}var oc=class extends c${constructor(U){super(U),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Sr(e)}),this.register(function(e){return new Rr(e)}),this.register(function(e){return new Cr(e)}),this.register(function(e){return new Jr(e)}),this.register(function(e){return new gr(e)}),this.register(function(e){return new Xr(e)}),this.register(function(e){return new xr(e)}),this.register(function(e){return new fr(e)}),this.register(function(e){return new Lr(e)}),this.register(function(e){return new mr(e)}),this.register(function(e){return new Fr(e)}),this.register(function(e){return new Gr(e)}),this.register(function(e){return new kr(e)}),this.register(function(e){return new ur(e)}),this.register(function(e){return new Or(e)}),this.register(function(e){return new Qr(e)}),this.register(function(e){return new Mr(e)})}load(U,e,$,i){let a=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let n=C$.extractUrlBase(U);s=C$.resolveURL(n,this.path)}else s=C$.extractUrlBase(U);this.manager.itemStart(U);let _=function(n){i?i(n):console.error(n),a.manager.itemError(U),a.manager.itemEnd(U)},c=new Hs(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(U,function(n){try{a.parse(n,s,function(o){e(o),a.manager.itemEnd(U)},_)}catch(o){_(o)}},$,_)}setDRACOLoader(U){return this.dracoLoader=U,this}setKTX2Loader(U){return this.ktx2Loader=U,this}setMeshoptDecoder(U){return this.meshoptDecoder=U,this}register(U){return this.pluginCallbacks.indexOf(U)===-1&&this.pluginCallbacks.push(U),this}unregister(U){return this.pluginCallbacks.indexOf(U)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(U),1),this}parse(U,e,$,i){let a,s={},_={},c=new TextDecoder;if(typeof U=="string")a=JSON.parse(U);else if(U instanceof ArrayBuffer)if(c.decode(new Uint8Array(U,0,4))===b4){try{s[_U.KHR_BINARY_GLTF]=new Er(U)}catch(d){i&&i(d);return}a=JSON.parse(s[_U.KHR_BINARY_GLTF].content)}else a=JSON.parse(c.decode(U));else a=U;if(a.asset===void 0||a.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let n=new Yr(a,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});n.fileLoader.setRequestHeader(this.requestHeader);for(let o=0;o<this.pluginCallbacks.length;o++){let d=this.pluginCallbacks[o](n);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),_[d.name]=d,s[d.name]=!0}if(a.extensionsUsed)for(let o=0;o<a.extensionsUsed.length;++o){let d=a.extensionsUsed[o],H=a.extensionsRequired||[];switch(d){case _U.KHR_MATERIALS_UNLIT:s[d]=new Kr;break;case _U.KHR_DRACO_MESH_COMPRESSION:s[d]=new Wr(a,this.dracoLoader);break;case _U.KHR_TEXTURE_TRANSFORM:s[d]=new Vr;break;case _U.KHR_MESH_QUANTIZATION:s[d]=new qr;break;default:H.indexOf(d)>=0&&_[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}n.setExtensions(s),n.setPlugins(_),n.parse($,i)}parseAsync(U,e){let $=this;return new Promise(function(i,a){$.parse(U,e,i,a)})}};function JB(){let t={};return{get:function(U){return t[U]},add:function(U,e){t[U]=e},remove:function(U){delete t[U]},removeAll:function(){t={}}}}var _U={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Or=class{constructor(U){this.parser=U,this.name=_U.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let U=this.parser,e=this.parser.json.nodes||[];for(let $=0,i=e.length;$<i;$++){let a=e[$];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&U._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(U){let e=this.parser,$="light:"+U,i=e.cache.get($);if(i)return i;let a=e.json,c=((a.extensions&&a.extensions[this.name]||{}).lights||[])[U],n,o=new f0(16777215);c.color!==void 0&&o.setRGB(c.color[0],c.color[1],c.color[2],oe);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":n=new ca(o),n.target.position.set(0,0,-1),n.add(n.target);break;case"point":n=new N_(o),n.distance=d;break;case"spot":n=new Y_(o),n.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,n.angle=c.spot.outerConeAngle,n.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,n.target.position.set(0,0,-1),n.add(n.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return n.position.set(0,0,0),n.decay=2,d$(n,c),c.intensity!==void 0&&(n.intensity=c.intensity),n.name=e.createUniqueName(c.name||"light_"+U),i=Promise.resolve(n),e.cache.add($,i),i}getDependency(U,e){if(U==="light")return this._loadLight(e)}createNodeAttachment(U){let e=this,$=this.parser,a=$.json.nodes[U],_=(a.extensions&&a.extensions[this.name]||{}).light;return _===void 0?null:this._loadLight(_).then(function(c){return $._getNodeRef(e.cache,_,c)})}},Kr=class{constructor(){this.name=_U.KHR_MATERIALS_UNLIT}getMaterialType(){return ft}extendParams(U,e,$){let i=[];U.color=new f0(1,1,1),U.opacity=1;let a=e.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let s=a.baseColorFactor;U.color.setRGB(s[0],s[1],s[2],oe),U.opacity=s[3]}a.baseColorTexture!==void 0&&i.push($.assignTexture(U,"map",a.baseColorTexture,gU))}return Promise.all(i)}},mr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name].emissiveStrength;return a!==void 0&&(e.emissiveIntensity=a),Promise.resolve()}},Sr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_CLEARCOAT}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];if(s.clearcoatFactor!==void 0&&(e.clearcoat=s.clearcoatFactor),s.clearcoatTexture!==void 0&&a.push($.assignTexture(e,"clearcoatMap",s.clearcoatTexture)),s.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=s.clearcoatRoughnessFactor),s.clearcoatRoughnessTexture!==void 0&&a.push($.assignTexture(e,"clearcoatRoughnessMap",s.clearcoatRoughnessTexture)),s.clearcoatNormalTexture!==void 0&&(a.push($.assignTexture(e,"clearcoatNormalMap",s.clearcoatNormalTexture)),s.clearcoatNormalTexture.scale!==void 0)){let _=s.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new K0(_,_)}return Promise.all(a)}},Rr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_DISPERSION}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}},Gr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_IRIDESCENCE}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.iridescenceFactor!==void 0&&(e.iridescence=s.iridescenceFactor),s.iridescenceTexture!==void 0&&a.push($.assignTexture(e,"iridescenceMap",s.iridescenceTexture)),s.iridescenceIor!==void 0&&(e.iridescenceIOR=s.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),s.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=s.iridescenceThicknessMinimum),s.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=s.iridescenceThicknessMaximum),s.iridescenceThicknessTexture!==void 0&&a.push($.assignTexture(e,"iridescenceThicknessMap",s.iridescenceThicknessTexture)),Promise.all(a)}},Xr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_SHEEN}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[];e.sheenColor=new f0(0,0,0),e.sheenRoughness=0,e.sheen=1;let s=i.extensions[this.name];if(s.sheenColorFactor!==void 0){let _=s.sheenColorFactor;e.sheenColor.setRGB(_[0],_[1],_[2],oe)}return s.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=s.sheenRoughnessFactor),s.sheenColorTexture!==void 0&&a.push($.assignTexture(e,"sheenColorMap",s.sheenColorTexture,gU)),s.sheenRoughnessTexture!==void 0&&a.push($.assignTexture(e,"sheenRoughnessMap",s.sheenRoughnessTexture)),Promise.all(a)}},xr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_TRANSMISSION}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.transmissionFactor!==void 0&&(e.transmission=s.transmissionFactor),s.transmissionTexture!==void 0&&a.push($.assignTexture(e,"transmissionMap",s.transmissionTexture)),Promise.all(a)}},fr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_VOLUME}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];e.thickness=s.thicknessFactor!==void 0?s.thicknessFactor:0,s.thicknessTexture!==void 0&&a.push($.assignTexture(e,"thicknessMap",s.thicknessTexture)),e.attenuationDistance=s.attenuationDistance||1/0;let _=s.attenuationColor||[1,1,1];return e.attenuationColor=new f0().setRGB(_[0],_[1],_[2],oe),Promise.all(a)}},Lr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_IOR}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let i=this.parser.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=i.extensions[this.name];return e.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}},Fr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_SPECULAR}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];e.specularIntensity=s.specularFactor!==void 0?s.specularFactor:1,s.specularTexture!==void 0&&a.push($.assignTexture(e,"specularIntensityMap",s.specularTexture));let _=s.specularColorFactor||[1,1,1];return e.specularColor=new f0().setRGB(_[0],_[1],_[2],oe),s.specularColorTexture!==void 0&&a.push($.assignTexture(e,"specularColorMap",s.specularColorTexture,gU)),Promise.all(a)}},ur=class{constructor(U){this.parser=U,this.name=_U.EXT_MATERIALS_BUMP}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return e.bumpScale=s.bumpFactor!==void 0?s.bumpFactor:1,s.bumpTexture!==void 0&&a.push($.assignTexture(e,"bumpMap",s.bumpTexture)),Promise.all(a)}},kr=class{constructor(U){this.parser=U,this.name=_U.KHR_MATERIALS_ANISOTROPY}getMaterialType(U){let $=this.parser.json.materials[U];return!$.extensions||!$.extensions[this.name]?null:Ee}extendMaterialParams(U,e){let $=this.parser,i=$.json.materials[U];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let a=[],s=i.extensions[this.name];return s.anisotropyStrength!==void 0&&(e.anisotropy=s.anisotropyStrength),s.anisotropyRotation!==void 0&&(e.anisotropyRotation=s.anisotropyRotation),s.anisotropyTexture!==void 0&&a.push($.assignTexture(e,"anisotropyMap",s.anisotropyTexture)),Promise.all(a)}},Cr=class{constructor(U){this.parser=U,this.name=_U.KHR_TEXTURE_BASISU}loadTexture(U){let e=this.parser,$=e.json,i=$.textures[U];if(!i.extensions||!i.extensions[this.name])return null;let a=i.extensions[this.name],s=e.options.ktx2Loader;if(!s){if($.extensionsRequired&&$.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(U,a.source,s)}},Jr=class{constructor(U){this.parser=U,this.name=_U.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(U){let e=this.name,$=this.parser,i=$.json,a=i.textures[U];if(!a.extensions||!a.extensions[e])return null;let s=a.extensions[e],_=i.images[s.source],c=$.textureLoader;if(_.uri){let n=$.options.manager.getHandler(_.uri);n!==null&&(c=n)}return this.detectSupport().then(function(n){if(n)return $.loadTextureImage(U,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return $.loadTexture(U)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(U){let e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){U(e.height===1)}})),this.isSupported}},gr=class{constructor(U){this.parser=U,this.name=_U.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(U){let e=this.name,$=this.parser,i=$.json,a=i.textures[U];if(!a.extensions||!a.extensions[e])return null;let s=a.extensions[e],_=i.images[s.source],c=$.textureLoader;if(_.uri){let n=$.options.manager.getHandler(_.uri);n!==null&&(c=n)}return this.detectSupport().then(function(n){if(n)return $.loadTextureImage(U,s.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return $.loadTexture(U)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(U){let e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){U(e.height===1)}})),this.isSupported}},Qr=class{constructor(U){this.name=_U.EXT_MESHOPT_COMPRESSION,this.parser=U}loadBufferView(U){let e=this.parser.json,$=e.bufferViews[U];if($.extensions&&$.extensions[this.name]){let i=$.extensions[this.name],a=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(_){let c=i.byteOffset||0,n=i.byteLength||0,o=i.count,d=i.byteStride,H=new Uint8Array(_,c,n);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(o,d,H,i.mode,i.filter).then(function(r){return r.buffer}):s.ready.then(function(){let r=new ArrayBuffer(o*d);return s.decodeGltfBuffer(new Uint8Array(r),o,d,H,i.mode,i.filter),r})})}else return null}},Mr=class{constructor(U){this.name=_U.EXT_MESH_GPU_INSTANCING,this.parser=U}createNodeMesh(U){let e=this.parser.json,$=e.nodes[U];if(!$.extensions||!$.extensions[this.name]||$.mesh===void 0)return null;let i=e.meshes[$.mesh];for(let n of i.primitives)if(n.mode!==tt.TRIANGLES&&n.mode!==tt.TRIANGLE_STRIP&&n.mode!==tt.TRIANGLE_FAN&&n.mode!==void 0)return null;let s=$.extensions[this.name].attributes,_=[],c={};for(let n in s)_.push(this.parser.getDependency("accessor",s[n]).then(o=>(c[n]=o,c[n])));return _.length<1?null:(_.push(this.parser.createNodeMesh(U)),Promise.all(_).then(n=>{let o=n.pop(),d=o.isGroup?o.children:[o],H=n[0].count,r=[];for(let h of d){let T=new N0,A=new u,l=new ie,P=new u(1,1,1),D=new Lt(h.geometry,h.material,H);for(let b=0;b<H;b++)c.TRANSLATION&&A.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&l.fromBufferAttribute(c.ROTATION,b),c.SCALE&&P.fromBufferAttribute(c.SCALE,b),D.setMatrixAt(b,T.compose(A,l,P));for(let b in c)if(b==="_COLOR_0"){let m=c[b];D.instanceColor=new pe(m.array,m.itemSize,m.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&h.geometry.setAttribute(b,c[b]);HU.prototype.copy.call(D,h),this.parser.assignFinalMaterial(D),r.push(D)}return o.isGroup?(o.clear(),o.add(...r),o):r[0]}))}},b4="glTF",Is=12,l4={JSON:1313821514,BIN:5130562},Er=class{constructor(U){this.name=_U.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(U,0,Is),$=new TextDecoder;if(this.header={magic:$.decode(new Uint8Array(U.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==b4)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Is,a=new DataView(U,Is),s=0;for(;s<i;){let _=a.getUint32(s,!0);s+=4;let c=a.getUint32(s,!0);if(s+=4,c===l4.JSON){let n=new Uint8Array(U,Is+s,_);this.content=$.decode(n)}else if(c===l4.BIN){let n=Is+s;this.body=U.slice(n,n+_)}s+=_}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wr=class{constructor(U,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_U.KHR_DRACO_MESH_COMPRESSION,this.json=U,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(U,e){let $=this.json,i=this.dracoLoader,a=U.extensions[this.name].bufferView,s=U.extensions[this.name].attributes,_={},c={},n={};for(let o in s){let d=wr[o]||o.toLowerCase();_[d]=s[o]}for(let o in U.attributes){let d=wr[o]||o.toLowerCase();if(s[o]!==void 0){let H=$.accessors[U.attributes[o]],r=Ta[H.componentType];n[d]=r.name,c[d]=H.normalized===!0}}return e.getDependency("bufferView",a).then(function(o){return new Promise(function(d,H){i.decodeDracoFile(o,function(r){for(let h in r.attributes){let T=r.attributes[h],A=c[h];A!==void 0&&(T.normalized=A)}d(r)},_,n,oe,H)})})}},Vr=class{constructor(){this.name=_U.KHR_TEXTURE_TRANSFORM}extendTexture(U,e){return(e.texCoord===void 0||e.texCoord===U.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(U=U.clone(),e.texCoord!==void 0&&(U.channel=e.texCoord),e.offset!==void 0&&U.offset.fromArray(e.offset),e.rotation!==void 0&&(U.rotation=e.rotation),e.scale!==void 0&&U.repeat.fromArray(e.scale),U.needsUpdate=!0),U}},qr=class{constructor(){this.name=_U.KHR_MESH_QUANTIZATION}},rc=class extends F${constructor(U,e,$,i){super(U,e,$,i)}copySampleValue_(U){let e=this.resultBuffer,$=this.sampleValues,i=this.valueSize,a=U*i*3+i;for(let s=0;s!==i;s++)e[s]=$[a+s];return e}interpolate_(U,e,$,i){let a=this.resultBuffer,s=this.sampleValues,_=this.valueSize,c=_*2,n=_*3,o=i-e,d=($-e)/o,H=d*d,r=H*d,h=U*n,T=h-n,A=-2*r+3*H,l=r-H,P=1-A,D=l-H+d;for(let b=0;b!==_;b++){let m=s[T+b+_],O=s[T+b+c]*o,K=s[h+b+_],I=s[h+b]*o;a[b]=P*m+D*O+A*K+l*I}return a}},gB=new ie,jr=class extends rc{interpolate_(U,e,$,i){let a=super.interpolate_(U,e,$,i);return gB.fromArray(a).normalize().toArray(a),a}},tt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},h4={9728:ne,9729:LU,9984:yo,9985:qa,9986:Qi,9987:ee},A4={33071:t$,33648:ya,10497:De},Dr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},g$={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},QB={CUBICSPLINE:void 0,LINEAR:zi,STEP:vi},Br={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function MB(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new aa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:xt})),t.DefaultMaterial}function Hi(t,U,e){for(let $ in e.extensions)t[$]===void 0&&(U.userData.gltfExtensions=U.userData.gltfExtensions||{},U.userData.gltfExtensions[$]=e.extensions[$])}function d$(t,U){U.extras!==void 0&&(typeof U.extras=="object"?Object.assign(t.userData,U.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+U.extras))}function EB(t,U,e){let $=!1,i=!1,a=!1;for(let n=0,o=U.length;n<o;n++){let d=U[n];if(d.POSITION!==void 0&&($=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(a=!0),$&&i&&a)break}if(!$&&!i&&!a)return Promise.resolve(t);let s=[],_=[],c=[];for(let n=0,o=U.length;n<o;n++){let d=U[n];if($){let H=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):t.attributes.position;s.push(H)}if(i){let H=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):t.attributes.normal;_.push(H)}if(a){let H=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):t.attributes.color;c.push(H)}}return Promise.all([Promise.all(s),Promise.all(_),Promise.all(c)]).then(function(n){let o=n[0],d=n[1],H=n[2];return $&&(t.morphAttributes.position=o),i&&(t.morphAttributes.normal=d),a&&(t.morphAttributes.color=H),t.morphTargetsRelative=!0,t})}function WB(t,U){if(t.updateMorphTargets(),U.weights!==void 0)for(let e=0,$=U.weights.length;e<$;e++)t.morphTargetInfluences[e]=U.weights[e];if(U.extras&&Array.isArray(U.extras.targetNames)){let e=U.extras.targetNames;if(t.morphTargetInfluences.length===e.length){t.morphTargetDictionary={};for(let $=0,i=e.length;$<i;$++)t.morphTargetDictionary[e[$]]=$}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function VB(t){let U,e=t.extensions&&t.extensions[_U.KHR_DRACO_MESH_COMPRESSION];if(e?U="draco:"+e.bufferView+":"+e.indices+":"+pr(e.attributes):U=t.indices+":"+pr(t.attributes)+":"+t.mode,t.targets!==void 0)for(let $=0,i=t.targets.length;$<i;$++)U+=":"+pr(t.targets[$]);return U}function pr(t){let U="",e=Object.keys(t).sort();for(let $=0,i=e.length;$<i;$++)U+=e[$]+":"+t[e[$]]+";";return U}function Zr(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function qB(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var jB=new N0,Yr=class{constructor(U={},e={}){this.json=U,this.extensions={},this.plugins={},this.options=e,this.cache=new JB,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let $=!1,i=-1,a=!1,s=-1;if(typeof navigator<"u"){let _=navigator.userAgent;$=/^((?!chrome|android).)*safari/i.test(_)===!0;let c=_.match(/Version\/(\d+)/);i=$&&c?parseInt(c[1],10):-1,a=_.indexOf("Firefox")>-1,s=a?_.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||$&&i<17||a&&s<98?this.textureLoader=new sa(this.options.manager):this.textureLoader=new y_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(U){this.extensions=U}setPlugins(U){this.plugins=U}parse(U,e){let $=this,i=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([$.getDependencies("scene"),$.getDependencies("animation"),$.getDependencies("camera")])}).then(function(s){let _={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:$,userData:{}};return Hi(a,_,i),d$(_,i),Promise.all($._invokeAll(function(c){return c.afterRoot&&c.afterRoot(_)})).then(function(){for(let c of _.scenes)c.updateMatrixWorld();U(_)})}).catch(e)}_markDefs(){let U=this.json.nodes||[],e=this.json.skins||[],$=this.json.meshes||[];for(let i=0,a=e.length;i<a;i++){let s=e[i].joints;for(let _=0,c=s.length;_<c;_++)U[s[_]].isBone=!0}for(let i=0,a=U.length;i<a;i++){let s=U[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&($[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(U,e){e!==void 0&&(U.refs[e]===void 0&&(U.refs[e]=U.uses[e]=0),U.refs[e]++)}_getNodeRef(U,e,$){if(U.refs[e]<=1)return $;let i=$.clone(),a=(s,_)=>{let c=this.associations.get(s);c!=null&&this.associations.set(_,c);for(let[n,o]of s.children.entries())a(o,_.children[n])};return a($,i),i.name+="_instance_"+U.uses[e]++,i}_invokeOne(U){let e=Object.values(this.plugins);e.push(this);for(let $=0;$<e.length;$++){let i=U(e[$]);if(i)return i}return null}_invokeAll(U){let e=Object.values(this.plugins);e.unshift(this);let $=[];for(let i=0;i<e.length;i++){let a=U(e[i]);a&&$.push(a)}return $}getDependency(U,e){let $=U+":"+e,i=this.cache.get($);if(!i){switch(U){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(a){return a.loadNode&&a.loadNode(e)});break;case"mesh":i=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(U,e)}),!i)throw new Error("Unknown type: "+U);break}this.cache.add($,i)}return i}getDependencies(U){let e=this.cache.get(U);if(!e){let $=this,i=this.json[U+(U==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(a,s){return $.getDependency(U,s)})),this.cache.add(U,e)}return e}loadBuffer(U){let e=this.json.buffers[U],$=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&U===0)return Promise.resolve(this.extensions[_U.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(a,s){$.load(C$.resolveURL(e.uri,i.path),a,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(U){let e=this.json.bufferViews[U];return this.getDependency("buffer",e.buffer).then(function($){let i=e.byteLength||0,a=e.byteOffset||0;return $.slice(a,a+i)})}loadAccessor(U){let e=this,$=this.json,i=this.json.accessors[U];if(i.bufferView===void 0&&i.sparse===void 0){let s=Dr[i.type],_=Ta[i.componentType],c=i.normalized===!0,n=new _(i.count*s);return Promise.resolve(new uU(n,s,c))}let a=[];return i.bufferView!==void 0?a.push(this.getDependency("bufferView",i.bufferView)):a.push(null),i.sparse!==void 0&&(a.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(a).then(function(s){let _=s[0],c=Dr[i.type],n=Ta[i.componentType],o=n.BYTES_PER_ELEMENT,d=o*c,H=i.byteOffset||0,r=i.bufferView!==void 0?$.bufferViews[i.bufferView].byteStride:void 0,h=i.normalized===!0,T,A;if(r&&r!==d){let l=Math.floor(H/r),P="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+l+":"+i.count,D=e.cache.get(P);D||(T=new n(_,l*r,i.count*r/o),D=new is(T,r/o),e.cache.add(P,D)),A=new as(D,c,H%r/o,h)}else _===null?T=new n(i.count*c):T=new n(_,H,i.count*c),A=new uU(T,c,h);if(i.sparse!==void 0){let l=Dr.SCALAR,P=Ta[i.sparse.indices.componentType],D=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,m=new P(s[1],D,i.sparse.count*l),O=new n(s[2],b,i.sparse.count*c);_!==null&&(A=new uU(A.array.slice(),A.itemSize,A.normalized)),A.normalized=!1;for(let K=0,I=m.length;K<I;K++){let p=m[K];if(A.setX(p,O[K*c]),c>=2&&A.setY(p,O[K*c+1]),c>=3&&A.setZ(p,O[K*c+2]),c>=4&&A.setW(p,O[K*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=h}return A})}loadTexture(U){let e=this.json,$=this.options,a=e.textures[U].source,s=e.images[a],_=this.textureLoader;if(s.uri){let c=$.manager.getHandler(s.uri);c!==null&&(_=c)}return this.loadTextureImage(U,a,_)}loadTextureImage(U,e,$){let i=this,a=this.json,s=a.textures[U],_=a.images[e],c=(_.uri||_.bufferView)+":"+s.sampler;if(this.textureCache[c])return this.textureCache[c];let n=this.loadImageSource(e,$).then(function(o){o.flipY=!1,o.name=s.name||_.name||"",o.name===""&&typeof _.uri=="string"&&_.uri.startsWith("data:image/")===!1&&(o.name=_.uri);let H=(a.samplers||{})[s.sampler]||{};return o.magFilter=h4[H.magFilter]||LU,o.minFilter=h4[H.minFilter]||ee,o.wrapS=A4[H.wrapS]||De,o.wrapT=A4[H.wrapT]||De,o.generateMipmaps=!o.isCompressedTexture&&o.minFilter!==ne&&o.minFilter!==LU,i.associations.set(o,{textures:U}),o}).catch(function(){return null});return this.textureCache[c]=n,n}loadImageSource(U,e){let $=this,i=this.json,a=this.options;if(this.sourceCache[U]!==void 0)return this.sourceCache[U].then(d=>d.clone());let s=i.images[U],_=self.URL||self.webkitURL,c=s.uri||"",n=!1;if(s.bufferView!==void 0)c=$.getDependency("bufferView",s.bufferView).then(function(d){n=!0;let H=new Blob([d],{type:s.mimeType});return c=_.createObjectURL(H),c});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+U+" is missing URI and bufferView");let o=Promise.resolve(c).then(function(d){return new Promise(function(H,r){let h=H;e.isImageBitmapLoader===!0&&(h=function(T){let A=new te(T);A.needsUpdate=!0,H(A)}),e.load(C$.resolveURL(d,a.path),h,void 0,r)})}).then(function(d){return n===!0&&_.revokeObjectURL(c),d$(d,s),d.userData.mimeType=s.mimeType||qB(s.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[U]=o,o}assignTexture(U,e,$,i){let a=this;return this.getDependency("texture",$.index).then(function(s){if(!s)return null;if($.texCoord!==void 0&&$.texCoord>0&&(s=s.clone(),s.channel=$.texCoord),a.extensions[_U.KHR_TEXTURE_TRANSFORM]){let _=$.extensions!==void 0?$.extensions[_U.KHR_TEXTURE_TRANSFORM]:void 0;if(_){let c=a.associations.get(s);s=a.extensions[_U.KHR_TEXTURE_TRANSFORM].extendTexture(s,_),a.associations.set(s,c)}}return i!==void 0&&(s.colorSpace=i),U[e]=s,s})}assignFinalMaterial(U){let e=U.geometry,$=U.material,i=e.attributes.tangent===void 0,a=e.attributes.color!==void 0,s=e.attributes.normal===void 0;if(U.isPoints){let _="PointsMaterial:"+$.uuid,c=this.cache.get(_);c||(c=new si,Be.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,c.sizeAttenuation=!1,this.cache.add(_,c)),$=c}else if(U.isLine){let _="LineBasicMaterial:"+$.uuid,c=this.cache.get(_);c||(c=new _s,Be.prototype.copy.call(c,$),c.color.copy($.color),c.map=$.map,this.cache.add(_,c)),$=c}if(i||a||s){let _="ClonedMaterial:"+$.uuid+":";i&&(_+="derivative-tangents:"),a&&(_+="vertex-colors:"),s&&(_+="flat-shading:");let c=this.cache.get(_);c||(c=$.clone(),a&&(c.vertexColors=!0),s&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(_,c),this.associations.set(c,this.associations.get($))),$=c}U.material=$}getMaterialType(){return aa}loadMaterial(U){let e=this,$=this.json,i=this.extensions,a=$.materials[U],s,_={},c=a.extensions||{},n=[];if(c[_U.KHR_MATERIALS_UNLIT]){let d=i[_U.KHR_MATERIALS_UNLIT];s=d.getMaterialType(),n.push(d.extendParams(_,a,e))}else{let d=a.pbrMetallicRoughness||{};if(_.color=new f0(1,1,1),_.opacity=1,Array.isArray(d.baseColorFactor)){let H=d.baseColorFactor;_.color.setRGB(H[0],H[1],H[2],oe),_.opacity=H[3]}d.baseColorTexture!==void 0&&n.push(e.assignTexture(_,"map",d.baseColorTexture,gU)),_.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,_.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(n.push(e.assignTexture(_,"metalnessMap",d.metallicRoughnessTexture)),n.push(e.assignTexture(_,"roughnessMap",d.metallicRoughnessTexture))),s=this._invokeOne(function(H){return H.getMaterialType&&H.getMaterialType(U)}),n.push(Promise.all(this._invokeAll(function(H){return H.extendMaterialParams&&H.extendMaterialParams(U,_)})))}a.doubleSided===!0&&(_.side=TU);let o=a.alphaMode||Br.OPAQUE;if(o===Br.BLEND?(_.transparent=!0,_.depthWrite=!1):(_.transparent=!1,o===Br.MASK&&(_.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&s!==ft&&(n.push(e.assignTexture(_,"normalMap",a.normalTexture)),_.normalScale=new K0(1,1),a.normalTexture.scale!==void 0)){let d=a.normalTexture.scale;_.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&s!==ft&&(n.push(e.assignTexture(_,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(_.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&s!==ft){let d=a.emissiveFactor;_.emissive=new f0().setRGB(d[0],d[1],d[2],oe)}return a.emissiveTexture!==void 0&&s!==ft&&n.push(e.assignTexture(_,"emissiveMap",a.emissiveTexture,gU)),Promise.all(n).then(function(){let d=new s(_);return a.name&&(d.name=a.name),d$(d,a),e.associations.set(d,{materials:U}),a.extensions&&Hi(i,d,a),d})}createUniqueName(U){let e=RU.sanitizeNodeName(U||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(U){let e=this,$=this.extensions,i=this.primitiveCache;function a(_){return $[_U.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(_,e).then(function(c){return T4(c,_,e)})}let s=[];for(let _=0,c=U.length;_<c;_++){let n=U[_],o=VB(n),d=i[o];if(d)s.push(d.promise);else{let H;n.extensions&&n.extensions[_U.KHR_DRACO_MESH_COMPRESSION]?H=a(n):H=T4(new iU,n,e),i[o]={primitive:n,promise:H},s.push(H)}}return Promise.all(s)}loadMesh(U){let e=this,$=this.json,i=this.extensions,a=$.meshes[U],s=a.primitives,_=[];for(let c=0,n=s.length;c<n;c++){let o=s[c].material===void 0?MB(this.cache):this.getDependency("material",s[c].material);_.push(o)}return _.push(e.loadGeometries(s)),Promise.all(_).then(function(c){let n=c.slice(0,c.length-1),o=c[c.length-1],d=[];for(let r=0,h=o.length;r<h;r++){let T=o[r],A=s[r],l,P=n[r];if(A.mode===tt.TRIANGLES||A.mode===tt.TRIANGLE_STRIP||A.mode===tt.TRIANGLE_FAN||A.mode===void 0)l=a.isSkinnedMesh===!0?new u_(T,P):new Y0(T,P),l.isSkinnedMesh===!0&&l.normalizeSkinWeights(),A.mode===tt.TRIANGLE_STRIP?l.geometry=Pr(l.geometry,ec):A.mode===tt.TRIANGLE_FAN&&(l.geometry=Pr(l.geometry,As));else if(A.mode===tt.LINES)l=new g_(T,P);else if(A.mode===tt.LINE_STRIP)l=new $a(T,P);else if(A.mode===tt.LINE_LOOP)l=new Q_(T,P);else if(A.mode===tt.POINTS)l=new L$(T,P);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);Object.keys(l.geometry.morphAttributes).length>0&&WB(l,a),l.name=e.createUniqueName(a.name||"mesh_"+U),d$(l,a),A.extensions&&Hi(i,l,A),e.assignFinalMaterial(l),d.push(l)}for(let r=0,h=d.length;r<h;r++)e.associations.set(d[r],{meshes:U,primitives:r});if(d.length===1)return a.extensions&&Hi(i,d[0],a),d[0];let H=new FU;a.extensions&&Hi(i,H,a),e.associations.set(H,{meshes:U});for(let r=0,h=d.length;r<h;r++)H.add(d[r]);return H})}loadCamera(U){let e,$=this.json.cameras[U],i=$[$.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return $.type==="perspective"?e=new YU(oa.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):$.type==="orthographic"&&(e=new f$(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),$.name&&(e.name=this.createUniqueName($.name)),d$(e,$),Promise.resolve(e)}loadSkin(U){let e=this.json.skins[U],$=[];for(let i=0,a=e.joints.length;i<a;i++)$.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?$.push(this.getDependency("accessor",e.inverseBindMatrices)):$.push(null),Promise.all($).then(function(i){let a=i.pop(),s=i,_=[],c=[];for(let n=0,o=s.length;n<o;n++){let d=s[n];if(d){_.push(d);let H=new N0;a!==null&&H.fromArray(a.array,n*16),c.push(H)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[n])}return new k_(_,c)})}loadAnimation(U){let e=this.json,$=this,i=e.animations[U],a=i.name?i.name:"animation_"+U,s=[],_=[],c=[],n=[],o=[];for(let d=0,H=i.channels.length;d<H;d++){let r=i.channels[d],h=i.samplers[r.sampler],T=r.target,A=T.node,l=i.parameters!==void 0?i.parameters[h.input]:h.input,P=i.parameters!==void 0?i.parameters[h.output]:h.output;T.node!==void 0&&(s.push(this.getDependency("node",A)),_.push(this.getDependency("accessor",l)),c.push(this.getDependency("accessor",P)),n.push(h),o.push(T))}return Promise.all([Promise.all(s),Promise.all(_),Promise.all(c),Promise.all(n),Promise.all(o)]).then(function(d){let H=d[0],r=d[1],h=d[2],T=d[3],A=d[4],l=[];for(let P=0,D=H.length;P<D;P++){let b=H[P],m=r[P],O=h[P],K=T[P],I=A[P];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let p=$._createAnimationTracks(b,m,O,K,I);if(p)for(let B=0;B<p.length;B++)l.push(p[B])}return new w_(a,void 0,l)})}createNodeMesh(U){let e=this.json,$=this,i=e.nodes[U];return i.mesh===void 0?null:$.getDependency("mesh",i.mesh).then(function(a){let s=$._getNodeRef($.meshCache,i.mesh,a);return i.weights!==void 0&&s.traverse(function(_){if(_.isMesh)for(let c=0,n=i.weights.length;c<n;c++)_.morphTargetInfluences[c]=i.weights[c]}),s})}loadNode(U){let e=this.json,$=this,i=e.nodes[U],a=$._loadNodeShallow(U),s=[],_=i.children||[];for(let n=0,o=_.length;n<o;n++)s.push($.getDependency("node",_[n]));let c=i.skin===void 0?Promise.resolve(null):$.getDependency("skin",i.skin);return Promise.all([a,Promise.all(s),c]).then(function(n){let o=n[0],d=n[1],H=n[2];H!==null&&o.traverse(function(r){r.isSkinnedMesh&&r.bind(H,jB)});for(let r=0,h=d.length;r<h;r++)o.add(d[r]);return o})}_loadNodeShallow(U){let e=this.json,$=this.extensions,i=this;if(this.nodeCache[U]!==void 0)return this.nodeCache[U];let a=e.nodes[U],s=a.name?i.createUniqueName(a.name):"",_=[],c=i._invokeOne(function(n){return n.createNodeMesh&&n.createNodeMesh(U)});return c&&_.push(c),a.camera!==void 0&&_.push(i.getDependency("camera",a.camera).then(function(n){return i._getNodeRef(i.cameraCache,a.camera,n)})),i._invokeAll(function(n){return n.createNodeAttachment&&n.createNodeAttachment(U)}).forEach(function(n){_.push(n)}),this.nodeCache[U]=Promise.all(_).then(function(n){let o;if(a.isBone===!0?o=new ss:n.length>1?o=new FU:n.length===1?o=n[0]:o=new HU,o!==n[0])for(let d=0,H=n.length;d<H;d++)o.add(n[d]);if(a.name&&(o.userData.name=a.name,o.name=s),d$(o,a),a.extensions&&Hi($,o,a),a.matrix!==void 0){let d=new N0;d.fromArray(a.matrix),o.applyMatrix4(d)}else a.translation!==void 0&&o.position.fromArray(a.translation),a.rotation!==void 0&&o.quaternion.fromArray(a.rotation),a.scale!==void 0&&o.scale.fromArray(a.scale);return i.associations.has(o)||i.associations.set(o,{}),i.associations.get(o).nodes=U,o}),this.nodeCache[U]}loadScene(U){let e=this.extensions,$=this.json.scenes[U],i=this,a=new FU;$.name&&(a.name=i.createUniqueName($.name)),d$(a,$),$.extensions&&Hi(e,a,$);let s=$.nodes||[],_=[];for(let c=0,n=s.length;c<n;c++)_.push(i.getDependency("node",s[c]));return Promise.all(_).then(function(c){for(let o=0,d=c.length;o<d;o++)a.add(c[o]);let n=o=>{let d=new Map;for(let[H,r]of i.associations)(H instanceof Be||H instanceof te)&&d.set(H,r);return o.traverse(H=>{let r=i.associations.get(H);r!=null&&d.set(H,r)}),d};return i.associations=n(a),a})}_createAnimationTracks(U,e,$,i,a){let s=[],_=U.name?U.name:U.uuid,c=[];g$[a.path]===g$.weights?U.traverse(function(H){H.morphTargetInfluences&&c.push(H.name?H.name:H.uuid)}):c.push(_);let n;switch(g$[a.path]){case g$.weights:n=a$;break;case g$.rotation:n=s$;break;case g$.position:case g$.scale:n=_$;break;default:switch($.itemSize){case 1:n=a$;break;case 2:case 3:default:n=_$;break}break}let o=i.interpolation!==void 0?QB[i.interpolation]:zi,d=this._getArrayFromAccessor($);for(let H=0,r=c.length;H<r;H++){let h=new n(c[H]+"."+g$[a.path],e.array,d,o);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(h),s.push(h)}return s}_getArrayFromAccessor(U){let e=U.array;if(U.normalized){let $=Zr(e.constructor),i=new Float32Array(e.length);for(let a=0,s=e.length;a<s;a++)i[a]=e[a]*$;e=i}return e}_createCubicSplineTrackInterpolant(U){U.createInterpolant=function($){let i=this instanceof s$?jr:rc;return new i(this.times,this.values,this.getValueSize()/3,$)},U.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function wB(t,U,e){let $=U.attributes,i=new ye;if($.POSITION!==void 0){let _=e.json.accessors[$.POSITION],c=_.min,n=_.max;if(c!==void 0&&n!==void 0){if(i.set(new u(c[0],c[1],c[2]),new u(n[0],n[1],n[2])),_.normalized){let o=Zr(Ta[_.componentType]);i.min.multiplyScalar(o),i.max.multiplyScalar(o)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=U.targets;if(a!==void 0){let _=new u,c=new u;for(let n=0,o=a.length;n<o;n++){let d=a[n];if(d.POSITION!==void 0){let H=e.json.accessors[d.POSITION],r=H.min,h=H.max;if(r!==void 0&&h!==void 0){if(c.setX(Math.max(Math.abs(r[0]),Math.abs(h[0]))),c.setY(Math.max(Math.abs(r[1]),Math.abs(h[1]))),c.setZ(Math.max(Math.abs(r[2]),Math.abs(h[2]))),H.normalized){let T=Zr(Ta[H.componentType]);c.multiplyScalar(T)}_.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(_)}t.boundingBox=i;let s=new Me;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,t.boundingSphere=s}function T4(t,U,e){let $=U.attributes,i=[];function a(s,_){return e.getDependency("accessor",s).then(function(c){t.setAttribute(_,c)})}for(let s in $){let _=wr[s]||s.toLowerCase();_ in t.attributes||i.push(a($[s],_))}if(U.indices!==void 0&&!t.index){let s=e.getDependency("accessor",U.indices).then(function(_){t.setIndex(_)});i.push(s)}return cU.workingColorSpace!==oe&&"COLOR_0"in $&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${cU.workingColorSpace}" not supported.`),d$(t,U),wB(t,U,e),Promise.all(i).then(function(){return U.targets!==void 0?EB(t,U.targets,e):t})}var I4=(function(){"use strict";var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",U="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),$=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(e)?U:t,a,s=WebAssembly.instantiate(_(i),{}).then(function(l){a=l.instance,a.exports.__wasm_call_ctors()});function _(l){for(var P=new Uint8Array(l.length),D=0;D<l.length;++D){var b=l.charCodeAt(D);P[D]=b>96?b-97:b>64?b-39:b+4}for(var m=0,D=0;D<l.length;++D)P[m++]=P[D]<60?$[P[D]]:(P[D]-60)*64+P[++D];return P.buffer.slice(0,m)}function c(l,P,D,b,m,O){var K=a.exports.sbrk,I=D+3&-4,p=K(I*b),B=K(m.length),S=new Uint8Array(a.exports.memory.buffer);S.set(m,B);var G=l(p,D,b,B,m.length);if(G==0&&O&&O(p,I,b),P.set(S.subarray(p,p+D*b)),K(p-K(0)),G!=0)throw new Error("Malformed buffer data: "+G)}var n={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},o={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],H=0;function r(l){var P={object:new Worker(l),pending:0,requests:{}};return P.object.onmessage=function(D){var b=D.data;P.pending-=b.count,P.requests[b.id][b.action](b.value),delete P.requests[b.id]},P}function h(l){for(var P="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(_(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+A.toString(),D=new Blob([P],{type:"text/javascript"}),b=URL.createObjectURL(D),m=0;m<l;++m)d[m]=r(b);URL.revokeObjectURL(b)}function T(l,P,D,b,m){for(var O=d[0],K=1;K<d.length;++K)d[K].pending<O.pending&&(O=d[K]);return new Promise(function(I,p){var B=new Uint8Array(D),S=H++;O.pending+=l,O.requests[S]={resolve:I,reject:p},O.object.postMessage({id:S,count:l,size:P,source:B,mode:b,filter:m},[B.buffer])})}function A(l){s.then(function(){var P=l.data;try{var D=new Uint8Array(P.count*P.size);c(a.exports[P.mode],D,P.count,P.size,P.source,a.exports[P.filter]),self.postMessage({id:P.id,count:P.count,action:"resolve",value:D},[D.buffer])}catch(b){self.postMessage({id:P.id,count:P.count,action:"reject",value:b})}})}return{ready:s,supported:!0,useWorkers:function(l){h(l)},decodeVertexBuffer:function(l,P,D,b,m){c(a.exports.meshopt_decodeVertexBuffer,l,P,D,b,a.exports[n[m]])},decodeIndexBuffer:function(l,P,D,b){c(a.exports.meshopt_decodeIndexBuffer,l,P,D,b)},decodeIndexSequence:function(l,P,D,b){c(a.exports.meshopt_decodeIndexSequence,l,P,D,b)},decodeGltfBuffer:function(l,P,D,b,m,O){c(a.exports[o[m]],l,P,D,b,a.exports[n[O]])},decodeGltfBufferAsync:function(l,P,D,b,m){return d.length>0?T(l,P,D,o[b],n[m]):s.then(function(){var O=new Uint8Array(l*P);return c(a.exports[o[b]],O,l,P,D,a.exports[n[m]]),O})}}})();var P4="./diploria-XM4MTMWV.glb";var D4="./meandrina-JEVCDQLL.glb";var B4="./acropora-DVQPKMMU.glb";var p4="./pocillopora-J6R5OZ6I.glb";var O4="./damicornis-7UNPOVC2.glb";var K4="./linckia-EYXEC26R.glb";var m4="./cypraecassis-5PA4PP3P.glb";/*!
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
 */var e8={diploria:P4,meandrina:D4,acropora:B4,pocillopora:p4,damicornis:O4,linckia:K4,cypraecassis:m4},dc=new Map,t8=new oc().setMeshoptDecoder(I4);function S4(t){let U=t?1024:1,e=new Uint8Array(U*U),$=new ze(e,U,U,hs);$.magFilter=$.minFilter=LU,$.needsUpdate=!0;let i=`
  uniform sampler2D contactMask;
  float ambientContact(vec2 p){
   return 1.-.79*texture2D(contactMask,(p+vec2(4.,8.25))*.125).r;
  }
 `;function a(s,_,c,n){let{x:o,z:d,w:H,yaw:r}=s,h=H*Math.cos(r),T=H*Math.sin(r),A=_.attributes.position,l=Math.ceil((H*.78+.1)*U/8),P=Math.floor((o+4)*U/8),D=Math.floor((d+8.25)*U/8),b=2*l,m=new Float32Array(b*b);for(let K=0;K<A.count;K+=3){let I=A.getX(K),p=A.getZ(K),B=Math.floor((o+4+h*I+T*p)*U/8)-P+l,G=(Math.floor((d+8.25+h*p-T*I)*U/8)-D+l)*b+B,X=Math.max(0,n+A.getY(K)*H-c(I,p));m[G]=Math.max(m[G],Math.exp(-X/(H*.34)))}let O=new Float32Array(m.length);for(let K=0;K<3;K++){let I=K===0?1:Math.round(H*5);for(let B=I;B<m.length-I;B++)O[B]=(m[B-I]+m[B]+m[B+I])/3;let p=I*b;for(let B=p;B<m.length-p;B++)m[B]=(O[B-p]+O[B]+O[B+p])/3}for(let K=0;K<m.length;K++){let I=(D-l+Math.floor(K/b))*U+P-l+K%b;e[I]=Math.max(e[I],255*Math.sqrt(m[K]))}$.needsUpdate=!0}return{shader:i,imprint:a,texture:$}}function $8(t){return dc.has(t)||dc.set(t,t8.loadAsync(e8[t]).then(U=>{let e=U.scenes.map(i=>i.children[0]),$=e[0].material;return $.map.anisotropy=4,$.normalMap.anisotropy=4,{lod:e.map(i=>i.geometry),material:$}}).catch(U=>{throw dc.delete(t),U})),dc.get(t)}function R4(t,U,e){let $=t?[["pocillopora",.49,"#c77f71",.4],["damicornis",.34,"#d7a26a",1.7],["acropora",.32,"#a39b73",-.4],["pocillopora",.36,"#a09b65",2.5]]:[["diploria",.48,"#a6a964",.35],["meandrina",.51,"#c3a365",1.46],["meandrina",.36,"#a79a68",-.9],["diploria",.39,"#b69851",2.6]],i=[];function a(s,_,[c,n,o,d]){i.push({name:c,w:n,x:s,z:_,y:e(s,_),color:o,yaw:d,radius:n*.54})}for(let[s,_,c]of U)a(_,c,$[s]);return t&&(a(-2.29,-2.22,["linckia",.254,"#304eac",.73]),a(.57,-2.42,["cypraecassis",.166,"#fff1dc",-1.03])),i}function i8({x:t,z:U,w:e,yaw:$},i,a,s){let _=[];for(let[P,D,b,m,O,K]of i){if(Math.abs(t-P)>m+e||Math.abs(U-b)>K+e)continue;let I=new Y0(s);I.position.set(P,D,b),I.scale.set(m,O,K),I.updateMatrixWorld(),_.push(I)}let{width:c,widthSegments:n}=a.parameters,o=a.attributes.position;function d(P,D){let b=(P/c+.5)*n,m=(D/c+.5)*n,O=b%1,K=m%1,I=Math.floor(b)+Math.floor(m)*(n+1);return O+K<=1?o.getY(I)*(1-O-K)+o.getY(I+1)*O+o.getY(I+n+1)*K:o.getY(I+n+2)*(O+K-1)+o.getY(I+1)*(1-K)+o.getY(I+n+1)*(1-O)}let H=new v_;H.ray.direction.set(0,-1,0);let r=12,h=r+1,T=new Float32Array(h*h),A=e*Math.cos($),l=e*Math.sin($);for(let P=0;P<T.length;P++){let D=P%h/r-.5,b=Math.floor(P/h)/r-.5,m=t+A*D+l*b,O=U+A*b-l*D;H.ray.origin.set(m,1,O),T[P]=Math.max(d(m,O),H.intersectObjects(_,!1)[0]?.point.y??-100)}return(P,D)=>{let b=Math.min(r-1e-4,Math.max(0,(P+.5)*r)),m=Math.min(r-1e-4,Math.max(0,(D+.5)*r)),O=Math.floor(b)+Math.floor(m)*h;return oa.lerp(oa.lerp(T[O],T[O+1],b%1),oa.lerp(T[O+h],T[O+h+1],b%1),m%1)}}function a8(t,U,e,$){let i=t[0].attributes.position,a=32,s=new Float32Array(a*a).fill(1),_=n=>Math.min(a-1,Math.max(0,Math.floor((n+.5)*a))),c=new uU(new Float32Array(i.count*3),3);for(let n=0;n<i.count;n++){let o=_(i.getX(n))+a*_(i.getZ(n));s[o]=Math.min(s[o],i.getY(n))}for(let n=0;n<i.count;n++){let o=i.getX(n),d=i.getZ(n),H=_(o),r=_(d),h=0,T=0;for(let A=Math.max(0,r-1);A<=Math.min(a-1,r+1);A++)for(let l=Math.max(0,H-1);l<=Math.min(a-1,H+1);l++){let P=s[A*a+l];if(P===1)continue;let D=Math.max(0,1.5-Math.abs((o+.5)*a-l-.5))*Math.max(0,1.5-Math.abs((d+.5)*a-A-.5));h+=P*D,T+=D}c.setXYZ(n,o,(U(o,d)-e-.002)/$+i.getY(n)-h/T,d)}return t.map(n=>{let o=new iU;return o.setIndex(n.index),o.setAttribute("uv",n.attributes.uv),o.setAttribute("position",c),o.setAttribute("normal",n.attributes.normal),o})}function s8(t,U){let e=t.clone();return e.color.set(U.color),e.aoMapIntensity=.83,U.name==="cypraecassis"?(e.roughness=.51,e):U.name==="linckia"?(e.color.multiplyScalar(2.55),e.onBeforeCompile=$=>{$.uniforms.mottling={value:J$()},$.vertexShader=`varying vec3 arm;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
arm=position;`),$.fragmentShader=`varying vec3 arm;uniform highp sampler3D mottling;
`+$.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec3 pigment=texture(mottling,arm*2.85).rgb;
    vec3 pore=texture(mottling,arm*19.8+.027*pigment).rgb;
    diffuseColor.rgb*=vec3(.86+.38*pigment.r,.79+.41*pigment.b,.89+.22*pigment.g);
    diffuseColor.rgb*=.68+.69*pore.b-.38*smoothstep(.69,.90,pore.r);
   `)},e):(e.color.multiplyScalar(1.28),e.onBeforeCompile=$=>{$.uniforms.mottling={value:J$()},$.uniforms.branching={value:U.name==="diploria"||U.name==="meandrina"?0:1},$.uniforms.colonyWidth={value:U.w},$.vertexShader=`varying vec3 colony;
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
  `).replace("#include <normal_fragment_maps>",di)},e)}function G4(t,U,e,$,i,a,s,_){let c=[],n=!0;for(let o of U){let{x:d,z:H,w:r,name:h,yaw:T}=o,A=i8(o,e,$,i);$8(h).then(({lod:l,material:P})=>{if(!n)return;let D=h==="linckia",b=h==="cypraecassis",m=A(0,0);if(D)l=a8(l,A,m,r);else{let K=[],I=l[0].attributes.position;for(let B=0;B<I.count;B+=71)K.push(A(I.getX(B),I.getZ(B))-r*I.getY(B));K.sort((B,S)=>S-B);let p=h==="diploria"||h==="meandrina";m=K[Math.floor(K.length*(b?.09:p?.22:.12))]-(b?.005:.012)}s.imprint(o,l[0],A,m),_.stamp(l[0],[[d,m,H,r,r,r,null,T]]);let O=new Y0(l[2],s8(P,o));O.name="Smithsonian "+h,O.position.set(d,m,H),O.scale.setScalar(r),O.rotation.y=T,O.castShadow=O.receiveShadow=!0,t.add(O),c.push({mesh:O,lod:l,slot:o,y:m,shell:b,level:2})}).catch(console.error)}return{update(o){for(let d of c){let{mesh:H,lod:r,slot:{w:h,x:T,z:A},y:l,shell:P,level:D}=d;P&&(H.position.y=l+a.elevation(T,A));let b=Math.hypot(o.x-T,o.depth+H.position.y+h*.25,o.z-A);if(H.visible=b<Math.min(17,42*h),!H.visible)continue;let m=Math.max(.85,3.45*h);d.level=b<m*(D===0?1.12:1)?0:b<h*(D===2?11:12.4)?1:2,H.geometry=r[d.level]}},dispose(){n=!1,s.texture.dispose();let o=new Set;for(let{mesh:d,lod:H}of c){t.remove(d),d.material.dispose();for(let r of H)o.add(r)}for(let d of o)d.dispose()}}}function X4(){let t=new Map,U=16;function e(i,a){let s=i.attributes.position,_=new Map;for(let c=0;c<s.count;++c){let n=Math.round(s.getX(c)*24),o=Math.round(s.getZ(c)*24),d=n*128+o,H=s.getY(c);H>(_.get(d)?.y??-1/0)&&_.set(d,{x:n/24,y:H,z:o/24})}for(let[c,n,o,d,H,r,,h]of a){let T=Math.cos(h),A=Math.sin(h);for(let l of _.values()){let P=Math.floor(U*(c+T*l.x*d+A*l.z*r)),D=Math.floor(U*(o+T*l.z*r-A*l.x*d)),b=-(n+l.y*H);for(let m=P-1;m<=P+1;++m)for(let O=D-1;O<=D+1;++O){let K=m*8192+O;(t.get(K)??1/0)>b&&t.set(K,b)}}}}function $(i,a){return t.get(Math.floor(U*i)*8192+Math.floor(U*a))??1/0}return{stamp:e,depthAt:$}}function x4(t,U,e){let $=U*(e?.68:.55),i=e?.1:.15,a=[],s=$/i+1;for(let n=-Math.floor(s);n<=s;n++)for(let o=-Math.floor(s);o<=s;o++)n*n+o*o<=s*s&&a.push([n,o]);let _=new Map,c=new Map;return(n,o,d)=>{let H=Math.round(n/i),r=Math.round(o/i),h=H*4096+r,T=c.get(h);if(T&&T.until>d)return T.depth;_.size>8192&&_.clear(),c.size>2048&&c.clear();let A=1/0;for(let[l,P]of a){let D=(H+l)*4096+r+P,b=_.get(D);(!b||b.until<=d)&&(b={depth:t((H+l)*i,(r+P)*i),until:d+.75},_.set(D,b)),A=Math.min(A,b.depth)}return c.set(h,{depth:A,until:d+.25}),A}}function Nr(t,U,e){switch(t.id){case"kelp":return .53+.34*Math.sin(U*.86+e*.48);case"hole":return oU(2,4.1,Ha(U,e))*.9+.42*Math.abs(Math.sin(U*.77+.34*e));case"reef":case"anemone":return oU(.9,3.8,la(U,e));default:return .02}}function f4(t,U){let e=new Le(160,160,320,320).rotateX(-Math.PI/2),$=e.attributes.position,i=[];for(let a=0;a<$.count;a++){let s=$.getX(a),_=$.getZ(a);$.setY(a,-Dt(t,s,_)),i.push(Math.min(1,Nr(t,s,_)),.72+.27*U(),0)}return e.setAttribute("color",new F0(i,3)),e.computeVertexNormals(),e}var li=16,Jt=4,Ve=li,_8=8192,L4=(t,U)=>t*_8+U,c8=.022,n8=.012;function F4(t,U){return(e,$)=>{let i=Nr(t,e,$);if(i>.58)return 0;let a=Dt(t,e,$);if(U(e,$,ha(t,e,$))<a-.018)return 0;let s=Math.abs(Dt(t,e+.12,$)-a)+Math.abs(Dt(t,e,$+.12)-a);return(1-oU(.12,.58,i))*(1-oU(.045,.114,s))}}function u4(t){let U=new Map,e=new Set,$=(s,_)=>U.get(L4(s,_))||0;function i(s,_){if(!U.size)return 0;let c=Math.floor(s*Ve),n=Math.floor(_*Ve),o=s*Ve-c,d=_*Ve-n;return o+d<=1?(1-o-d)*$(c,n)+o*$(c+1,n)+d*$(c,n+1):(o+d-1)*$(c+1,n+1)+(1-d)*$(c+1,n)+(1-o)*$(c,n+1)}function a(s,_,c,n,o,d){if(o<.045||d<=0||!t(s,_))return;let H=s+.33*c,r=_+.33*n,h=[],T=0,A=0;for(let P=Math.ceil(Ve*(r-.76));P<=Ve*(r+.76);P++)for(let D=Math.ceil(Ve*(H-.76));D<=Ve*(H+.76);D++){let b=D/Ve-s,m=P/Ve-_,O=b*c+m*n,K=b*n-m*c;if(O<-.23||O>1.03||Math.abs(K)>.49)continue;let I=K+.034*Math.sin(s*6.23+_*9.8+O*7.35),p=Math.max(0,1-((O-.15)/.38)**2-(I/(.177+.083*O))**2),B=Math.max(0,1-((O-.67)/.36)**2-(I/.31)**2),S=Math.max(0,1-((O-.31)/.49)**2-((Math.abs(I)-.26-.094*O)/.134)**2),G=B*B+.5*S*S-p*p;if(!G)continue;let X=$(D,P),f=G*o*d*.044*t(D/Ve,P/Ve),Q=Math.min(n8-X,Math.max(-c8-X,f));Q&&(Q<0?T-=Q:A+=Q,h.push({i:D,j:P,h:X,delta:Q}))}if(!T||!A)return;let l=Jt*Ve;for(let{i:P,j:D,h:b,delta:m}of h){let O=b+m*Math.min(1,m<0?A/T:T/A);U.set(L4(P,D),O);for(let K=Math.floor((P-1)/l);K<=Math.floor(P/l);K++)for(let I=Math.floor((D-1)/l);I<=Math.floor(D/l);I++)e.add(K+","+I)}}return{elevation:i,disturbBed:a,dirty:e,read:$}}function k4(t,U,e,$){let i=new Map,a=new Map,s=li*Jt,_=1/0,c=1/0,{width:n,widthSegments:o}=U.parameters,d=o/n,H=U.attributes;function r(T,A){let l=T*Jt,P=A*Jt,D=new Le(Jt,Jt,s,s).rotateX(-Math.PI/2),b=D.attributes.position,m=D.attributes.normal,O=new F0(new Float32Array(b.count*3),3);D.setAttribute("color",O);let K=new Float32Array(b.count);for(let G=0;G<b.count;G++){let X=l+G%(s+1)/li,f=P+Math.floor(G/(s+1))/li,Q=(X+n/2)*d,F=(f+n/2)*d,J=Q-Math.floor(Q),k=F-Math.floor(F),Y=Math.floor(F)*(o+1)+Math.floor(Q),j=Y+1,$0=Y+o+1,I0=(S0,N)=>{let e0=U0=>S0.array[U0*3+N];return J+k<=1?e0(Y)*(1-J-k)+e0(j)*J+e0($0)*k:e0($0+1)*(J+k-1)+e0(j)*(1-k)+e0($0)*(1-J)};b.setXYZ(G,X,K[G]=I0(H.position,1),f),O.setXYZ(G,I0(H.color,0),I0(H.color,1),0),m.setXYZ(G,I0(H.normal,0),I0(H.normal,1),I0(H.normal,2))}let I=U.index,p=Jt*d,B=[];for(let G=0;G<p;G++){let X=6*(((P+n/2)*d+G)*o+(l+n/2)*d);B.push([X,I.array.slice(X,X+6*p)]),I.array.fill(I.array[X],X,X+6*p),I.addUpdateRange(X,6*p)}I.needsUpdate=!0;let S=new Y0(D,e);return S.name="Disturbed sand",S.receiveShadow=!0,t.add(S),{height:K,pos:b,pigment:O,nrm:m,original:m.array.slice(),discard(){for(let[G,X]of B)I.array.set(X,G),I.addUpdateRange(G,X.length);I.needsUpdate=!0,t.remove(S),D.dispose()}}}function h(T){if(T&&(T.x-_)**2+(T.z-c)**2>1){_=T.x,c=T.z;for(let[A,[l,P]]of a){let D=(l-T.x)**2+(P-T.z)**2;D>18**2&&i.has(A)&&(i.get(A).discard(),i.delete(A)),D<14**2&&!i.has(A)&&$.dirty.add(A)}}for(let A of $.dirty){let[l,P]=A.split(",").map(Number);i.has(A)||(i.set(A,r(l,P)),a.set(A,[(l+.5)*Jt,(P+.5)*Jt]));let{pos:D,height:b,pigment:m,nrm:O,original:K}=i.get(A);for(let I=0;I<b.length;I++){let p=l*s+I%(s+1),B=P*s+Math.floor(I/(s+1)),S=$.read(p,B);D.setY(I,b[I]+S),m.setZ(I,S);let G=($.read(p-1,B)-$.read(p+1,B))*li*.5,X=($.read(p,B-1)-$.read(p,B+1))*li*.5,f=K[3*I]+G,Q=K[3*I+1],F=K[3*I+2]+X,J=Math.sqrt(f*f+Q*Q+F*F);O.setXYZ(I,f/J,Q/J,F/J)}D.needsUpdate=m.needsUpdate=O.needsUpdate=!0}$.dirty.clear()}return h}var C4="./coral_ground_02-MN3CPHS6.jpg";var Hc="./sand_02-FXKWHY5C.jpg";var lc="./rock_3-DAX2ZBXR.jpg";var qe=[{x:-.62,z:-2.55,r:.47},{x:2.84,z:-7.36,r:.39},{x:-4.8,z:-11.08,r:.43},{x:6.4,z:4.05,r:.32},{x:-8.7,z:6.42,r:.45}];var{sin:pU,cos:JU,PI:Q4,sqrt:yr,max:J4,pow:H8}=Math,hc=2*Q4,Oe=(...t)=>new u(...t);function vr(){let t=[],U=[],e=[],$=[];function i(c,n,o){let d=t.length/3;for(let H=0;H<c;H++){let[r,h,T=0]=o(hc*H/c);if(t.push(r.x,r.y,r.z),$.push(T),U.push(h[0],h[1],h[2]),n){let A=d+H,l=d+(H+1)%c;e.push(A-c,l-c,l,A-c,l,A)}}}function a(c,n,o,d,H,r,h,T=0,A=0){i(H,h,l=>{let P=d*(1+T*(pU(6*l+c.y*17)+JU(3*l+c.x*12)));return[c.clone().addScaledVector(n,P*JU(l)).addScaledVector(o,P*pU(l)),r,A]})}function s(c,n,o,d,H){let r=n.clone().sub(c).normalize(),h=r.clone().cross(Oe(.4,.26,1)).normalize(),T=r.cross(h);H.forEach(([A,l,P,D],b)=>a(c.clone().lerp(n,A),h,T,o*l,d,P,b,D))}function _(c=4){let n=new iU;return n.setAttribute("position",new F0(t,3)),n.setAttribute("color",new F0(U,3)),n.setAttribute("flex",new F0($,1)),n.setAttribute("tissue",new S_(new Uint8Array($.length).fill(c),1)),n.setIndex(e),n.computeVertexNormals(),n}return{finish:_,tube:s,ring:a,loop:i}}var de=t=>[t,t,t];function zr(t,U=!0){let{finish:e,tube:$,loop:i}=vr(),a=lU(t+453);if(t===0){$(Oe(0,-.32,0),Oe(0,.073,0),.24,U?19:8,[[0,.49,de(.09)],[.55,.84,de(.23),.14],[.76,1,de(.4),.12],[.92,.72,de(.54),.16],[1,.04,de(.31)]]);for(let _=0;_<7;_++){let c=_*2.4,n=yr(_/7)*.39,o=JU(c)*n,d=pU(c)*n,H=.29+.58*a(),r=.058+.05*a(),h=a()*hc,T=.045*a()+.025,A=U?[[0,.84,.13],[.19,.98,.28],[.41,1.03,.44],[.55,.96,.58],[.69,1.06,.75],[.81,1.07,.87],[.91,.94,.98],[.975,.93,1.06],[1,.91,1.36],[.997,.77,1.22],[.972,.7,.52],[.89,.69,.22],[.56,.42,.018],[.55,0,0]]:[[0,1,.15],[.56,.99,.6],[.91,1,1],[1,.93,1.32],[.975,.62,.58],[.64,0,.02]];for(let[l,P,D]of A){let b=pU(Q4*l)*T,m=.32+.68*l,O=o*m+b*JU(h),K=d*m+b*pU(h);i(U?17:6,l>0,I=>{let p=.115*pU(3*I+h+2*l)+.067*JU(5*I-3*l)+.045*pU(8*I+h+4*l),B=r*P*(1+p),S=r*P*(.24*pU(2*I+c)+.16*JU(I*4+h)+.078*pU(I*6+1));return[Oe(O+JU(I)*B,(H+.19)*l-.19+S,K-pU(I)*B*.88),de(D*(.94+p))]})}}}else if(t===1||t===2){let n=function(o,d,H,r,h,T){let A=T===c?r*(1+c*.48):r,l=o.clone().add(Oe(A*pU(d)*JU(H),A*JU(d),A*pU(d)*pU(H))),P=.31+J4(0,l.y)*.88;if(T>=c&&$(o,l,h,_||!U?3:6,[[-.155,1,de(P*.78),.047],...U?[[.75,T?.84:.76,de(P),.091]]:[],[1,T?.77:.52,T?de(P):[1.8,1.9,2.04],.06],...U&&!_?[[1.091,.03,T?de(P):[2.12,2.16,2.3]]]:[]]),!!T)for(let D of[-1,1]){let b=_?H+a()*.29-.145:H+D*(.7+a()*.83);n(l,d*.72+D*(.22+a()*.59),b,r*(.6+a()*.27),h*.74,T-1)}},_=t===1,c=U?0:_?2:1;for(let o=0;o<(_?3:11);o++){let d=o*2.4;n(Oe(.09*pU(d),-.095,.09*JU(d)),_?(o-1)*.87:a()*1.16,_?0:d,.24+a()*.14,_?.027:.051,_?6:3)}}else{let _=U?[[0,-.25,.19],[.34,-.066,.32],[.71,-.013,.54],[.9,-.01,.77],[.981,-.006,1.05],[1,.001,1.35],[.986,.009,1.49],[.93,.009,.97],[.77,.015,.87],[.57,.021,.72],[.29,.033,.59],[0,.041,.31]]:[[0,-.24,.17],[.74,-.02,.5],[1,-.004,1.18],[.97,.013,1.3],[.61,.02,.77],[0,.04,.33]];for(let c=0;c<7;c++){let n=2.4*c+a()*.52,o=.27+.106*a(),d=.21+.143*a(),H=c*.042-.07,r=.036+a()*.072,h=a()*hc,T=a()*.29+.7,A=JU(n),l=pU(n);for(let P=0;P<_.length;P++){let[D,b,m]=_[P];i(U?52:10,P>0,O=>{let K=.117*pU(3*O+h)+.056*JU(5*O-1.3)+.057*pU(8*O+h)+.018*JU(13*O-2*c),I=D*(1+D*K*T),p=o*(1+I*JU(O)),B=d*I*pU(O)*(.82+.18*JU(O)),S=D*D*(.034*JU(3*O+h)+.014*pU(6*O+h)+.012*pU(11*O)+.016*K),G=H+b+r*I*I+.167*p+S,X=Oe(p*A+B*l,G,p*l-B*A);P===0&&(X.x*=.18,X.z*=.18,X.y=-.21);let f=m*(.93+.13*JU(O+h)*D+.093*pU(6*O)*D);return[X,[f,f*(.83+.18*D),f*(.76+.39*D)]]})}}}let s=e(t);if(t===1){let{position:_,flex:c}=s.attributes;for(let n=0;n<_.count;n++)c.setX(n,J4(0,_.getY(n))**2)}return s}function M4(){let t=new ut({vertexColors:!0,side:TU}),U={value:0},e={value:new K0},$={value:new sU};return t.userData.step=(i,a,s,_)=>{U.value=i,e.value.set(a.x,a.z);let c=1.23*JU(s.bodyPitch),n=s.explore?0:$.value.w+(s.kick-$.value.w)*-Math.expm1(-_*4);$.value.set(s.x-c*pU(s.bodyYaw),-s.depth-.14-1.23*pU(s.bodyPitch),s.z+c*JU(s.bodyYaw),n)},t.onBeforeCompile=i=>{Object.assign(i.uniforms,{time:U,flow:e,fin:$,reefTissue:{value:J$()}}),i.vertexShader=`varying vec3 colonyPos; varying float species; attribute float tissue; attribute float flex; uniform vec2 flow; uniform float time; uniform vec4 fin;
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
  `).replace("#include <normal_fragment_maps>",di)},t}function g4(t){let U=lU(729),{tube:e,ring:$,finish:i}=vr();e(Oe(0,-.31,0),Oe(0,.38,0),1,46,[[0,.43,[.12,.026,.032]],[.41,.61,[.21,.052,.063],.074],[.71,.72,[.29,.069,.108],.13],[.89,.82,[.36,.16,.11],.097],[.9,.67,[.21,.14,.06]],[.87,.06,[.1,.067,.025]],[.81,.01,[.04,.015,.001]]]);let a=t?1150:345,s=t?8:4;for(let _=0;_<a;_++){let c=_*2.39996+U()*.17,n=.07+.82*yr(_/a),o=JU(c)*n,d=pU(c)*n,H=.234+.202*U(),r=hc*U(),h=(.014+U()*.013)*(t?1:1.45),T=.64+.52*U(),A=.255+.058*n+.045*pU(o*6+d*4);for(let[l,P,D]of[[0,1.16,.09],[.32,1,.32],[.65,.91,.64],[.86,.82,.83],[.958,.75,1.04],[1,.06,1.12]]){let b=l*l,m=Oe(o*(1+b*.22)+.058*l*pU(r+l*5),A+l*H-.208*b*n*n,d*(1+b*.22)+.053*l*JU(r+l*5)),O=H8(l,11),K=Oe(o*.43*l+.054*pU(r+l*5),H-.39*l*n*n,d*.43*l+.049*JU(r+l*5)).normalize(),{x:I,y:p,z:B}=K,S=1/(1+p),G=Oe(1-S*I*I,-I,-S*I*B),X=Oe(S*I*B,B,S*B*B-1);$(m,G,X,h*P,s,[T*D*(.51+.46*O),T*D*(.47+.25*O),T*D*(.116+.29*O)],l>0,0,b)}}return i()}function E4(t,U){let e=g4(!0),$=g4(!1),i=new ut({vertexColors:!0,side:TU}),a={value:0},s={value:new K0};i.onBeforeCompile=_=>{Object.assign(_.uniforms,{time:a,flow:s,reefTissue:{value:J$()}}),_.vertexShader=`varying vec3 mantle;uniform float time; uniform vec2 flow; attribute float flex;
`+_.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   mantle=position;
   float phase=position.x*4.+position.z*3.-time*1.82;
   transformed.xz+=flex*(flow*.51+vec2(.09*sin(phase)+.05*sin(phase*1.6),.068*cos(phase+time*.32)));
   transformed.y+=flex*.032*cos(phase*.91);`),_.fragmentShader=`varying vec3 mantle;uniform highp sampler3D reefTissue;
`+_.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec3 pores=texture(reefTissue,mantle*2.4).rgb;
   vec3 ridges=texture(reefTissue,mantle*vec3(.81,.31,.81)+.042*pores).rgb;
   float foot=1.-smoothstep(.21,.39,mantle.y);
   diffuseColor.rgb*=1.+(ridges.b-.5)*(.17+.44*foot)+(pores.r-.5)*.21;
   float relief=foot*(.0005*pores.r+.0026*ridges.g);
  `).replace("#include <normal_fragment_maps>",di)};for(let{x:_,z:c,r:n}of qe){let o=new ai;o.position.set(_,-U(_,c),c),o.scale.setScalar(n),o.addLevel(new Y0(e,i),0),o.addLevel(new Y0($,i),5,.12),o.addLevel(new FU,18,.1),t.add(o)}return{update(_,c){a.value=_,s.value.set(c.x,c.z)}}}function W4(){let{tube:t,finish:U}=vr(),e=lU(653);for(let $=0;$<13;$++){let i=$*2.4,a=yr($/13)*.82,s=JU(i)*a,_=pU(i)*a,c=.17+e()*.47,n=.15+e()*.18;t(Oe(s*.83,-.36,_*.83),Oe(s,c,_),n,7,[[0,1,de(.26)],[.72,.84,de(.8),.096],[1,.62,de(1.45),.115],[.99,.39,de(1.02)],[.79,.32,de(.06)],[.81,.01,de(.03)]])}return U()}var{sin:H$,cos:M$,max:Ps,min:Q$,sqrt:Ac,PI:l8,hypot:pt}=Math,Tc=2*l8,Ud=new Map;function h8(t){let U=lU(5119),e=128,$=t===Hc?[97,86,73]:t===lc?[114,95,78]:[151,120,89],i=new Uint8Array(e*e*4);for(let s=0;s<e*e;s++){let _=(U()+U()-1)*(t===Hc?.24:.57)+1;for(let c=0;c<3;c++)i[4*s+c]=$[c]*_;i[4*s+3]=255}let a=new ze(i,e,e);return a.minFilter=ee,a.magFilter=LU,a.generateMipmaps=!0,a.needsUpdate=!0,a}function ed(t){if(Ud.has(t))return Ud.get(t);let U=i=>(i.anisotropy=4,i.colorSpace=gU,i.wrapS=i.wrapT=De,i),e={value:U(h8(t))};Ud.set(t,e);function $(i){new sa().load(t,a=>{e.value.dispose(),e.value=U(a)},void 0,()=>{i&&!t.startsWith("data:")&&setTimeout(()=>$(!1),1200)})}return $(!0),e}function V4(t,U){return 1+.091*H$(6*t+U*4)*M$(5*U)+.084*H$(12*U-3*t)*M$(t*8)+.036*H$(25*t-13*U)}function td(t){let U=t===13?23:t===6?7:4,e=new ia(1,U*2,U),$=e.attributes.position;for(let i=0;i<$.count;i++){let a=$.getX(i),s=$.getZ(i),_=$.getY(i);$.setY(i,_*V4(a,s)*(t===4&&_<0?1.58:1))}return e.computeVertexNormals(),e}function A8(t,U,e){let $=new ut;return $.onBeforeCompile=i=>{i.uniforms.stoneMap=t,i.uniforms.lithic=U,i.uniforms.grit={value:J$()},i.uniforms.contactMask={value:e.texture};let a=`uniform highp sampler3D grit; varying vec3 reefPos,reefN; varying float level;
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
  `).replace("#include <normal_fragment_maps>",di)},$}function q4(t,U){let e=lU(349),$=U.id==="hole",i=U.id==="anemone",a=U.id==="reef"||i,s=U.id==="kelp",_=$||a,c=(g,E)=>Dt(U,g,E),n=f4(U,e),o=n.attributes.position,d=S4(_),H=ed(s?lc:C4),r=ed(Hc),h=ed(lc),T=new ut({vertexColors:!0});T.onBeforeCompile=g=>{Object.assign(g.uniforms,{sand:r,rock:H}),g.vertexShader=`varying vec3 local;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
local=position;`),g.uniforms.contactMask={value:d.texture},g.fragmentShader=d.shader+`uniform sampler2D sand,rock; varying vec3 local;
`+g.fragmentShader.replace("#include <color_fragment>",`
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
   `)};let A=new Y0(n,T);A.receiveShadow=!0,t.add(A);let l=["#a07047","#908643","#765e40","#767546","#9d8159","#aa7352","#625952"],P=A8(H,h,d),D=M4(),b=Array.from({length:9},()=>[]),m=[],O=new Map,K=[];function I(g,E,w,c0,o0,h0,A0=0){let C=M$(A0),k0=H$(A0),_0={x:g,z:E,y:w,w:c0,h:o0,d:h0,c:C,s:k0},m0=A0?pt(c0*C,h0*k0):c0,P0=A0?pt(h0*C,c0*k0):h0;_&&g*g+E*E<441&&K.push(_0);for(let C0=Math.floor(g-m0);C0<=g+m0;C0++)for(let B0=Math.floor(E-P0);B0<=E+P0;B0++){let L=C0*1e3+B0;O.has(L)||O.set(L,[]),O.get(L).push(_0)}}function p(g,E,w){let c0=O.get(Math.floor(g)*1e3+Math.floor(E));if(c0)for(let o0 of c0){let h0=g-o0.x,A0=E-o0.z,C=(h0*o0.c-A0*o0.s)/o0.w,k0=(A0*o0.c+h0*o0.s)/o0.d,_0=1-C*C-k0*k0;_0>0&&(w=Q$(w,o0.y-o0.h*Ac(_0)*V4(C,k0)))}return w}let B=[["#994051","#ed8b39","#ca5030","#c69834"],["#cf663b","#d49957","#a36e97","#b84835"],["#c6a060","#cf8d53","#c19b77","#929649"],["#977a44","#b69156","#b66548","#bf8c79"]],S=g=>g[Math.floor(e()*g.length)];function G(g,E,w,c0,o0){for(let h0=0;h0<o0;h0++){let A0=e()*Tc,C=e()*.54*c0,k0=Math.floor(e()*4),_0=(.16+.64*e())*Q$(c0*1.55,1.24),m0=g+C*M$(A0),P0=w+C*H$(A0),C0=p(m0,P0,c(m0,P0));C0>E+.62||C0<E-.42||i&&qe.some(B0=>pt(B0.x-m0,B0.z-P0)<B0.r+.36*_0)||b[2+k0].push([m0,-C0-.025*_0,P0,_0,_0*(.75+e()*.5),_0,S(B[k0]),A0])}}for(let g=0;g<(_?730:390);g++){let E=e()*Tc,w=2.9+42*e(),c0=w*M$(E),o0=w*H$(E);if($&&Ha(c0,o0)>3.3||a&&la(c0,o0)<1.55)continue;let h0=(.31+e()**2*1.75)*(_?1:.68),A0=h0*(1+e()),C=A0*(.62+e()*.49);if(i&&qe.some(_0=>pt(_0.x-c0,_0.z-o0)<Ps(A0,C)+_0.r)||a&&la(c0,o0)<A0+.62)continue;U.id==="wreck"&&(h0*=.27);let k0=c(c0,o0)+h0*.31;b[w<15?0:1].push([c0,-k0,o0,A0,h0,C,S(l),0]),I(c0,o0,k0,A0,h0,C),_&&w<22&&e()<.78&&G(c0,k0-h0,o0,A0,w<10?5:1)}let X=b[1].length;if($)for(let g=0;g<650;g++){let E=(e()-.5)*86,w=154-Ac(150**2-E*E)+.94,c0=13+29*e(),o0=.36+e()*1.32;b[1].push([w,-c0,E,o0,o0*.88,o0*1.36,S(l),e()])}if(_)for(let g=0;g<6;g++){let E=g%2?2.34+g*.59:-2.52-g*.45,w=-2.9-g*1.69,c0=c(E,w);if($&&Ha(E,w)>3.6)continue;let o0=($?2.85:1.24)+e()*.72;if(b[0].push([E,-c0,w,1.93,o0,1.44,S(l),0]),I(E,w,c0,1.93,o0,1.44),G(E,c0-o0,w,1.3,6),g<=3){let h0=E+Math.sign(-E)*.75,A0=w+.37;m.push([g,h0,A0])}}if(i)for(let{x:g,z:E,r:w}of qe){let c0=w*2.32,o0=w*2.08,h0=w*2.08,A0=c(g,E)+.04;b[0].push([g,-A0,E,c0,o0,h0,"#987754",0]),I(g,E,A0,c0,o0,h0);for(let C=0;C<14;C++){let k0=C*2.4,_0=g+.71*c0*M$(k0),m0=E+.71*h0*H$(k0);G(_0,p(_0,m0,c(_0,m0)),m0,.29,2)}}let f=lU(5763),Q=["#716455","#9c7358","#877d49","#737f4b","#b4746a","#71585c"];for(let{x:g,z:E,w,h:c0,d:o0}of K){let h0=Math.min(84,Math.ceil(w*o0*10));for(let A0=0;A0<h0;A0++){let C=f()*Tc,k0=.98*Ac(f()),_0=g+k0*w*M$(C),m0=E+k0*o0*H$(C),P0=p(_0,m0,c(_0,m0));if(P0>c(_0,m0)-.08||i&&qe.some(X0=>pt(X0.x-_0,X0.z-m0)<X0.r))continue;let C0=(.074+f()**2*.34)*Q$(1,w),B0=Q[Math.floor(f()*Q.length)],L=Q$(.16,C0*.67),R=(X0,u0)=>p(X0,u0,c(X0,u0)),V=R(_0+L,m0)-R(_0-L,m0),a0=R(_0,m0+L)-R(_0,m0-L),s0=pt(V,a0),z=i&&qe.some(X0=>pt(_0-X0.x,m0-X0.z)<X0.r+.2),R0=z?.012:Q$(.12,.42*C0)*Q$(1,s0/L),T0=_0-R0*V/Ps(1e-4,s0),D0=m0-R0*a0/Ps(1e-4,s0),Z0=C0*(.51+f()*.43),r0=Q$(-P0,-R(T0,D0))-(z?.27:.57)*Z0-($?.158:.021),G0=r0+Z0;if(b[7].push([T0,r0,D0,C0,Z0,C0*(.58+f()*.43),B0,C]),A0%5===0){let X0=f()<.4?3:f()<.65?2:4,u0=.21+C0*1.25;b[X0].push([T0,G0-.16*Z0,D0,u0,u0*(.68+f()*.63),u0,S(B[X0-2]),C])}else if(f()<.23){let X0=.04+.048*f();b[8].push([T0,G0-.041*Z0,D0,X0,X0,X0,"#c3b399",C])}}}let F=lU(44218);for(let{x:g,z:E,w,h:c0,d:o0}of K){if(c0<.54||$)continue;let h0=Math.min(19,Math.ceil(5*w));for(let A0=0;A0<h0;A0++){let C=F()*Tc,k0=M$(C),_0=H$(C),m0=.19+.44*F(),P0=Ac(1-m0*m0),C0=.097+.188*F(),B0=.049+.104*F(),L=g+k0*P0*w,R=E+_0*P0*o0,V=p(L,R,c(L,R));if(V>c(L,R)-.06||i&&qe.some(R0=>pt(L-R0.x,R-R0.z)<R0.r+C0)||p(L+.12*k0,R+.12*_0,c(L,R))<V+.091)continue;let a0=Q[Math.floor(F()*Q.length)],s0=L-k0*C0*.74,z=R-_0*C0*.74;b[7].push([s0,-V-B0*.74-.044,z,C0,B0,C0*(.9+F()*.77),a0,-C])}}if(i)for(let g of b[2]){let[E,,w,c0]=g;for(let o0 of qe){let h0=pt(E-o0.x,w-o0.z),A0=o0.r+.29*c0;h0<A0&&h0>o0.r&&(g[0]=o0.x+(E-o0.x)*A0/h0,g[2]=o0.z+(w-o0.z)*A0/h0,g[1]=Ps(g[1]-.075*c0,-p(g[0],g[2],c(g[0],g[2]))))}}let J=_?R4(i,m,(g,E)=>-p(g,E,c(g,E))):[],k=J.map(({x:g,y:E,z:w,w:c0,radius:o0})=>({x:g,y:E-c0*.62,z:w,rad:o0,top:E+c0}));for(let g of[7,8])b[g]=b[g].filter(([E,w,c0,o0,h0,A0])=>!J.some(C=>pt(E-C.x,c0-C.z)<C.radius+.84*Ps(o0,A0)));for(let g of[5,2,4,3]){let E=[0,0,.209,.16,.274,.58][g];b[g]=b[g].sort((w,c0)=>c0[3]-w[3]).filter(([w,c0,o0,h0,A0])=>{let C=E*h0,k0=c0+A0*(g===5?.48:.77);if(-p(w,o0,c(w,o0))>=k0-.02)return!1;if(g===5&&A0<.16){for(let[_0,m0]of[[C,0],[-C,0],[0,C],[0,-C]])if(-p(w+_0,o0+m0,c(w+_0,o0+m0))>k0)return!1}if(i&&qe.some(_0=>pt(w-_0.x,o0-_0.z)<_0.r+C*.76))return!1;for(let _0 of k)if(!(k0<_0.y||_0.top<c0)&&(w-_0.x)**2+(o0-_0.z)**2<(C+_0.rad)**2)return!1;return k.push({x:w,y:c0,z:o0,rad:C,top:k0}),!0})}for(let g=0;g<o.count;g++){let E=o.getX(g),w=o.getZ(g);p(E,w,100)<-o.getY(g)+.24&&n.attributes.color.setY(g,.36)}function Y(g,E,w,c0=null){let o0=g===b[7]||g===b[8],h0=new Map,A0=c0?4:9;for(let k0 of g){let _0=Math.floor(k0[0]/A0)*1e3+Math.floor(k0[2]/A0);h0.has(_0)||h0.set(_0,[]),h0.get(_0).push(k0)}let C=new HU;for(let k0 of h0.values()){let _0=new Lt(E,w,k0.length);k0.forEach(([m0,P0,C0,B0,L,R,V,a0],s0)=>{C.position.set(m0,P0,C0),C.scale.set(B0,L,R),C.rotation.y=a0,C.updateMatrix(),_0.setMatrixAt(s0,C.matrix),_0.setColorAt(s0,new f0(V).multiplyScalar(w===P?1.32:1.21))}),_0.receiveShadow=!0,_0.castShadow=!o0,_0.computeBoundingSphere(),$0.push({mesh:_0,near:E,coarse:c0,limit:o0?9:w===D?19:U.vis*1.68}),t.add(_0)}}let j=X4(),$0=[],I0=td(13);b[7].length&&Y(b[7],td(4),P),b[8].length&&Y(b[8],W4(),D);for(let g=0;g<6;g++){if(!b[g].length)continue;let E=g===0?I0:g===1?td(6):zr(g-2);Y(b[g],E,g<2?P:D,g<2?null:zr(g-2,!1)),g>=2&&g!==3&&j.stamp(E,b[g])}for(let[g,E,w,c0,o0,h0,,A0]of b[1].slice(X))I(g,w,-E,c0,o0,h0,A0);let S0=F4(U,p),N=u4(S0),e0=G4(t,J,b[0],n,I0,N,d,j),U0=k4(t,n,T,N);return{disturbBed:N.disturbBed,looseSand:S0,support:(g,E,w)=>Q$(j.depthAt(g,E),p(g,E,w-N.elevation(g,E))),update(g,E,w,c0){U0(g),e0.update(g),D.userData.step(E,w,g,c0);for(let{mesh:o0,near:h0,coarse:A0,limit:C}of $0){let{center:k0,radius:_0}=o0.boundingSphere,m0=(g.x-k0.x)**2+(g.z-k0.z)**2+(g.depth+k0.y)**2;o0.visible=m0<(C+_0)**2,A0&&(o0.geometry=m0<(o0.geometry===h0?7.6:7.1)**2?h0:A0)}},dispose(){e0.dispose();let g=new Set;for(let{mesh:E,near:w,coarse:c0}of $0)g.add(w),c0&&g.add(c0),t.remove(E),E.dispose();for(let E of g)E.dispose();for(let E of new Set($0.map(w=>w.mesh.material)))E.dispose()}}}var{sin:He,cos:gt,PI:Pc,max:bc,min:ba,pow:$d}=Math,Ai=2*Pc,Dc=(t,U,e)=>new u(t,U,e),hi=(t,U,e)=>Dc(gt(t)*U,e,He(t)*U);function Ic(t,U,e=!1){let $=lU(t),i=lU(t+831),a=[],s=[],_=[],c=[];function n(r,h,T,A=0,l=0,P=-1){return a.push(r.x,r.y,r.z),c.push(h.r,h.g,h.b),s.push(T,A,l,P),c.length/3-1}function o(r,h,T,A,l=4){let P=Dc(1,.01,.13);for(let D=0;D<r.length;D++){let b=r[D],m=r[ba(D+1,r.length-1)].clone().sub(r[bc(0,D-1)]).normalize(),O=m.clone().cross(P).normalize();P=O.clone().cross(m).normalize();let K=a.length/3;for(let I=0;I<l;I++){let p=Ai*I/l,B=Array.isArray(h)?h[D]:h,S=b.clone().addScaledVector(P,gt(p)*B).addScaledVector(O,He(p)*B),G=n(S,T,A??(b.y+6)/12),X=K+(I+1)%l;D&&_.push(G-l,X-l,G,G,X-l,X)}}}function d(r,h,T,A,l,P,D,b=!1){let m=$()*Ai,O=$()-.5,K=3*($()-.5),I=($()-.5)*1.9,p=hi(h,1,0),B=hi(h+Pc/2,1,0),S=(r.y+6)/12,G=U?8:3,X=U?3:2,f=e?.027:.094;function Q(J){let k=T*J,Y=1-gt(4.9*J+m)*.18,j=r.clone().addScaledVector(p,f+k*(e?.48:.77)).addScaledVector(B,O*k*Y+.031*He(J*8+m)*J);return j.y+=f*l+k*(l-P*J)+.055*He(J*6+m)*J,b&&(j.y=ba(j.y,5.91-.05*He(J*4+m))),j}let F=Q(0);if(U&&!e){let J=r.clone().lerp(F,.59),k=D.clone().multiplyScalar(1.27);o([r,r.clone().lerp(F,.25),J,F],[.006,.015,.022,.009],k,S,5)}for(let J=0;J<=G;J++){let k=J/G,Y=I+K*k+.52*He(7.5*k+m),j=J===0&&!U?r:Q(k),$0=A*(.065+$d(bc(0,He(Pc*$d(k,.82))),.72))*(.95+.13*gt(m+22*k));for(let I0=0;I0<X;I0++){let S0=2*I0/(X-1)-1,N=j.clone().addScaledVector(B,S0*$0*gt(Y));N.y+=S0*$0*He(Y)+$0*(.24*S0*S0*He(m+25*k)-.12*(1-S0*S0));let e0=n(N,D,S,k,S0,m);J&&I0&&_.push(e0-X-1,e0-X,e0,e0,e0-1,e0-X-1)}}}if(e){let r=new f0(t%2?9601071:10699826);for(let h=0;h<11;h++){let T=$()*Ai;d(hi(T,.08*$(),-6.04),T,.35+.6*$(),.045+.055*$(),1+$()*.3,.2+$()*.49,r.clone().multiplyScalar(.65+$()*.56))}}else{let r=new f0(9466661);if(U)for(let T=0;T<38;T++){let A=T*2.4,l=.19+i()*.35;o([Dc(0,-5.6,0),hi(A,l*.28,-5.79),hi(A+.32,l*.64,-5.86),hi(A,l,-6.18)],[.035,.029,.019,.005],r.clone().multiplyScalar(.29+.34*i()),0)}let h=4+t%3;for(let T=0;T<h;T++){let A=T*2.4+$()*.37,l=.38+1.04*$(),P=$()*Ai,D=T===h-1?5+5*$():13+2.5*$(),b=new f0().setHSL(.11+.079*$(),.67+.19*$(),.119+.097*$()),m=[];for(let O=0;O<=D;O+=.265+.165*$()){let K=ba(1,O/12),I=l*$d(K,.84),p=hi(A+.38*He(O*.7+P),I,-6.05+ba(O,11.83));p.x+=.23*He(O*.89+P)*ba(O,1)+.77*bc(0,O-11.58),p.z+=.18*gt(O*.92+P)*ba(O,1)+.47*bc(0,O-11.58),m.push(p)}o(m,U?.013:.019,r,void 0,U?5:3);for(let O=1;O<m.length;O++){let K=m[O],I=K.y>4.89,p=A+1.02*He(O*.76+P)+O%2*Pc+$()*.72,B=.59+$()*.86,S=b.clone().multiplyScalar((.71+$()*.67)*(.61+.045*(K.y+6)));d(K,p,B,.064+$()*.067,I?.15:.25+.78*$(),I?.33:.24+.65*$(),S,I)}}}let H=new iU;return H.setIndex(_),H.setAttribute("position",new F0(a,3)),H.setAttribute("pigment",new F0(c,3)),H.setAttribute("blade",new F0(s,4)),H.computeVertexNormals(),H.computeBoundingSphere(),H.boundingSphere.radius+=1.8,H}function T8(){return new EU({side:TU,uniforms:{clock:{value:0},flow:{value:new K0},foot:{value:Dc(0,0,0)},jet:{value:new K0},swell:{value:wU.map(()=>new sU)}},vertexShader:`
      uniform float clock;
      uniform vec2 flow,jet;
      uniform vec3 foot;
      uniform vec4 swell[${wU.length}];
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
          for(int i=0;i<${wU.length};i++){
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
    `})}function j4(t,U){let e=lU(98374),$=new FU,i=T8(),a=[325,147,896,477].map(c=>[Ic(c,!0),Ic(c,!1)]),s=[Ic(93,!1,!0),Ic(42,!1,!0)],_=[[-2.67,-3.69],[3.47,-4.65],[-3.86,-7.46],[4.5,-8.12],[-.58,-10.15],[1.94,-13.7],[-5.8,-1.5],[5.4,-.99]];for(let c=0;c<670;c++){let n=Ai*e(),o=Math.sqrt(e())*45,d=o*gt(n),H=o*He(n);o<5||Math.abs(d)<2.9&&H<0&&H>-9||.76*He(.24*d+.09*H)+gt(.39*H-.1*d)<-.84&&e()<.87||_.some(([r,h])=>(r-d)**2+(h-H)**2<10.45)||_.push([d,H])}_.push([-2.3,-6.65],[2.82,-8.3]);for(let[c,n]of _){let[o,d]=a[Math.floor(e()*a.length)],H=new ai,r=U(c,n);H.position.set(c,-r*.5,n),H.rotation.y=Ai*e(),H.scale.set(1,r/12,1),H.addLevel(new Y0(o,i),0),H.addLevel(new Y0(d,i),8.6,.09),H.addLevel(new FU,20,.05),$.add(H);for(let h=0;h<3;h++){let T=c+e()*3-1.5,A=n+e()*3-1.5,l=new ai,P=.5+e()*.8;l.position.set(T,-U(T,A)-.02,A),l.rotation.y=Ai*e();let D=new Y0(s[h%2],i);D.position.y=6,l.scale.setScalar(P),l.addLevel(D,0),l.addLevel(new FU,9.5,.05),$.add(l)}}return t.add($),{update(c,n,o,d,H){let r=i.uniforms;r.clock.value=c;let h=Bt(d,0,0,3.5,c);if(r.flow.value.lerp(new K0(h.x,h.z).clampLength(0,.49),1-Math.exp(-H*1.1)),!o)return;let T=He(o.bodyYaw),A=-gt(o.bodyYaw),l=1.23*gt(o.bodyPitch);r.foot.value.set(o.x-T*l,-o.depth-.14-1.23*He(o.bodyPitch),o.z-A*l);let P=o.explore?1:-Math.expm1(-H*5);r.jet.value.x+=(-T*o.kick-r.jet.value.x)*P,r.jet.value.y+=(-A*o.kick-r.jet.value.y)*P,wU.forEach((D,b)=>r.swell.value[b].set(D.kx,D.kz,D.phase-D.omega*c,D.a*n$(d)))},dispose(){t.remove($),i.dispose();for(let c of[...a.flat(),...s])c.dispose()}}}function w4(t){let U=new FU,e=lU(9401);U.name="Forecastle";let $=new ut({side:TU});$.onBeforeCompile=O=>{O.vertexShader=`varying vec3 iron;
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
  `)};let i=[],a=[];for(let O=0;O<=240;O++){let K=-O*.2,I=kt(K),p=-ZU(K),B=i.length/3;if(i.push(-I,-32.3,K,-I,p,K,I,p,K,I,-32.3,K),O)for(let S=B;S<B+3;S++)a.push(S-4,S,S+1,S-4,S+1,S-3)}let s=new iU;s.setAttribute("position",new F0(i,3)),s.setIndex(a),s.computeVertexNormals();let _=$.clone();_.color.set("#706255"),_.onBeforeCompile=$.onBeforeCompile,U.add(new Y0(s,_));let c=new Map,n=(...O)=>new u(...O),o=n(0,1,0),d=new HU,H=new ht,r=new _i(1,1,1,12),h=new ni(1,.22,6,14),T=new V_,A=6577229,l=9863262,P=4143404;function D(O,K,I,p,B){d.position.set(...K),d.scale.set(...I),B?.isQuaternion?d.quaternion.copy(B):d.rotation.set(...B||[0,0,0]),d.updateMatrix(),c.has(O)||c.set(O,[]),c.get(O).push([d.matrix.clone(),new f0(p).multiplyScalar(.72+e()*.55)])}function b(O,K,I,p=A){let B=n(...K).sub(n(...O)),S=B.length();S<1e-4||D(r,n(...O).lerp(n(...K),.5).toArray(),[I,S,I],p,new ie().setFromUnitVectors(o,B.normalize()))}function m(O,K,I,p,B=A,S=0){D(h,[O,K,I],[p,p,p],B,[0,S,0])}for(let O of[-1,1]){for(let I=0;I<48;I++){let p=-I,B=p-1,S=O*kt(p),G=O*kt(B);b([S,-ZU(p),p],[G,-ZU(B),B],.11,l);for(let X=1;X<=5;X++)b([S,-19.6-X*2,p],[G,-19.6-X*2,B],.032);if(I%4===1&&b([S,-ZU(p),p],[S,-31,p],.027),I<10||I>12&&I<30&&I%7!==0){b([S,-ZU(p),p],[S,-ZU(p)+.78,p],.034);for(let X of[.39,.78])b([S,-ZU(p)+X,p],[G,-ZU(B)+X,B],.031,l)}for(let X=0;X<28;X++){let f=p-e(),Q=O*kt(f),F=-ZU(f)-(X<12?e()*.2:e()**2*9),J=.035+e()**3*.15;if(D(T,[Q,F,f],[J,J*.73,J*1.5],[9865577,11295797,9797960,9594713][X%4]),X<7){let k=J*.29;D(r,[Q,F+J*.64,f],[k,k*1.4,k],14865073),D(r,[Q,F+J*.64+k*.71,f],[k*.6,.003,k*.6],P)}}}let K=O*kt(-3.8);m(K,-19.24,-3.8,.5,P,O*1.12),b([K,-19.24,-3.8],[K+O*.54,-22.6,-3.5],.122);for(let I of[-1,1])b([K+O*.54,-22.6,-3.5],[K+O*.75,-22.1,-3.5+I*.9],.15),D(H,[K+O*.75,-21.97,-3.5+I*.93],[.31,.76,.49],P,[I*.42,0,0]);for(let I=0;I<42;I++){let p=-2.05-I*.122,B=O*(.92+.16*Math.sin(I*.073));D(h,[B,-ZU(p)+.12+Math.pow(I/41,6)*.83,p],[.066,.108,.076],P,[Math.PI/2,I%2*Math.PI/2,0])}for(let I of[5.4,9.3,14.4,22,32]){let p=O*(kt(-I)-.87),B=-ZU(-I);D(H,[p,B,-I],[.81,.27,1.64],A);for(let S of[-I-.38,-I+.38])b([p,B,S],[p,B+.75,S],.236,P),b([p,B+.68,S],[p,B+.82,S],.305,l)}for(let I of[-7.1,-24.4]){let p=-ZU(I);D(H,[O*1.23,p+.37,I],[.32,.82,1.39],P),b([O*.08,p+.92,I],[O*2.02,p+.92,I],.34);for(let B of[.4,.85,1.41,1.83])b([O*B,p+.92,I],[O*(B+.09),p+.92,I],.52,l)}for(let I of[-13,-31])b([0,-12,-23],[O*6.4,-ZU(I),I],.026)}for(let O of[-16,-31,-43]){let K=-ZU(O);D(H,[0,K+.02,O],[6.2,.09,6.4],1776403);for(let I of[-1,1])D(H,[I*3.18,K+.17,O],[.18,.58,6.8],A),D(H,[0,K+.17,O+I*3.3],[6.46,.58,.18],l);for(let I=-2;I<=2;I++)b([-3.15,K+.23,O+1.18*I],[3.15,K+.23,O+1.18*I],.084)}b([0,-20.5,-23],[0,-11.8,-23],.37),b([-3.7,-12.8,-23],[3.7,-12.8,-23],.115);for(let O=0;O<17;O++)b([-.33,-19.8+O*.42,-22.62],[.33,-19.8+O*.42,-22.62],.046);D(H,[0,-26.1,-48],[17.7,11.5,.07],A);for(let[O,K]of c){let I=new Lt(O,$,K.length);K.forEach(([p,B],S)=>{I.setMatrixAt(S,p),I.setColorAt(S,B)}),U.add(I)}return t.add(U),{dispose(){t.remove(U),s.dispose(),_.dispose(),$.dispose();for(let O of c.keys())O.dispose();for(let O of U.children)O.isInstancedMesh&&O.dispose()}}}var id=[[0,.8,.45,-1.04,-.04,.73],[.2,-.63,.19,-1.04,.16,.22],[.39,-.4,-.27,0,-.44,0],[.58,0,.16,.47,-.68,.05],[.86,.72,.42,.47,-.24,0],[1,.8,.45,-1.04,-.04,0]],Z4=Math.PI*2;function Bc(t,U){let e=(t/Z4+.6)%1,$=0;for(;id[$+1][0]<=e;)$++;let i=id[$],a=id[$+1],s=a[0]-i[0],_=Math.PI*(e-i[0])/s;if(U){let c=.5-.5*Math.cos(_);for(let n=0;n<4;n++)U[n]=i[n+1]+c*(a[n+1]-i[n+1])}return 2*i[5]*Math.sin(_)**2/s}function Y4(t,U,e){let $=t([[.079,.233,.152,.011,.022],[.157,.269,.115,.009,.036],[.223,.287,.105,.012,.032],[.265,.296,.098,.013,.024],[.341,.278,.112,.009,.019],[.415,.252,.104,-.008,.016],[.489,.202,.076,-.026,.013],[.55,.142,.049,-.049,.011],[.588,.089,.038,-.069,.007],[.601,.054,.054,-.073,0]]),i=16;for(let a of[-1,1]){let s;for(let[_,c,n,o,d]of $){let H;for(let r=0;r<i;r++){let h=Z4*r/i,T=Math.cos(h),A=d*(Math.sin(h)*(.92+.39*T)+.22*(1-T*T)),l=U(.5*(c+n+(c-n)*T),o+A,a*_,2,Math.sin(h));r===0&&(H=l)}if(s!==void 0)for(let r=0;r<i;r++){let h=(r+1)%i,T=s+r,A=s+h,l=H+r,P=H+h;a>0?e.push(T,A,l,A,P,l):e.push(T,l,A,A,l,P)}s=H}}}var N4=`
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
`;var je={leopard:{length:1.85,speed:1.85*.47,frequency:.9,turn:.78},wrasse:{length:.227,speed:.311,frequency:1.79,turn:2.94},rockfish:{length:.392,speed:.243,frequency:1.42,turn:1.93},turtle:{length:1.045,speed:.29,frequency:.32,turn:.92},shark:{length:2.35,speed:2.35*.36,frequency:.526,headFrequency:.619,turn:.65},batfish:{length:.56,speed:.245,frequency:1.13,turn:1.61},angel:{length:.385,speed:.23,frequency:1.28,turn:1.76},grunt:{length:.316,speed:.34,frequency:1.52,turn:2.74},fusilier:{length:.194,speed:.436,frequency:1.94,turn:2.83},clown:{length:.098,speed:.139,frequency:3.6,turn:6.8},anthias:{length:.064,speed:.156,frequency:3.1,turn:5.6},hind:{length:.348,speed:.182,frequency:1.36,turn:2.6}},pc=2*Math.PI;function y4(t,U,e,$){let i=U===je.turtle,a=U===je.shark,s=a||U===je.leopard,_=s&&t.length?U.speed*t.length/U.length:U.speed,c=i?.29:U===je.shark?.614:U===je.leopard?.79:Math.min(3.3,1.9*U.frequency),n=i&&e===0?0:Math.max(.28,Math.pow(e,a?.26:.66)),o=n===0?0:Math.min(i?1.11:1.48,e/n),d=(i?.19:s?.206:.12)/t.rate,H=a?.21*Math.max(-1,Math.min(1,(t.angular||0)/U.turn)):0,r=1/Math.sqrt(1-H*H);a&&(t.headStroke??(t.headStroke=t.stroke));let h=Math.ceil($*120),T=$/h,A=-Math.expm1(-T/d),l=0;for(let P=0;P<h;P++){t.cadence+=(n-t.cadence)*A,t.flex+=(o-t.flex)*A;let D=pc*t.rate*t.cadence*T,b=H?D*r*(1-H*Math.cos(t.stroke+.5*D)):D;a&&(t.headStroke=(t.headStroke+D*U.headFrequency/U.frequency)%pc);let m=t.stroke+.5*b,O=b/(T*pc*U.frequency)*t.flex,I=(i?Bc(m):2*Math.cos(m)**2)*O*O,p=t.speed/_,B=p*(.17+.83*p),S=c*_*(I-B)*T;l+=(t.speed+.5*S)*T,t.speed+=S,t.stroke=(t.stroke+b)%pc}return l}var{sin:l$,cos:Qt,atan2:b8,hypot:ad,PI:v4}=Math,I8=(t,U,e)=>Math.max(U,Math.min(e,t)),P8={shark:[0,0,1],leopard:[0,0,.88],turtle:[1,4,.83],fusilier:[.5,2,1.14],grunt:[5,11,.68],angel:[1,4,.84],rockfish:[7,16,.62],wrasse:[1,3,1.07],batfish:[4,12,.64],hind:[3,10,.45],anthias:[5,11,.64]};function z4(t,U){let e=lU(3683+U*89461),$=t.dir>0?v4:0;return{x:t.x,z:t.z,heading:$,velocity:0,leg:0,hold:0,cruise:0,rnd:e,first:!0}}function Uh(t,U,e){let $=t.route;if(t.kind==="clown")return;let[i,a,s]=P8[t.kind],_=je[t.kind],c=$.rnd;if($.leg<=0){if($.hold>0){$.hold=Math.max(0,$.hold-U),$.velocity*=Math.exp(-3*U);return}let d=t.radius*(.45+.67*c()),H=-1/0,r=$.heading;for(let h=0;h<10;h++){let T=$.heading+($.first?.16*(c()-.5):2*v4*h/10+.25*(c()-.5)),A=$.x+d*Qt(T),l=$.z+d*l$(T),P=ad(A-t.x,l-t.z)/t.radius,D=e(A,l),b=e(.5*($.x+A),.5*($.z+l)),m=Math.max(0,t.depth+.39*_.length-Math.min(D,b)),O=.61*Qt(T-$.heading)-.81*P-4*Math.max(0,P-1)-Math.min(3.2,.73*m)+c()*.94;O>H&&(H=O,r=T)}$.first=!1,$.leg=d,$.bearing=r,$.cruise=_.speed*s*(.87+.26*c()),$.wait=i+(a-i)*c()}let n=$.bearing-$.heading,o=.69*_.turn*U;$.heading+=I8(b8(l$(n),Qt(n)),-o,o),$.velocity+=($.cruise-$.velocity)*-Math.expm1(-1.6*U),$.x+=$.velocity*U*Qt($.heading),$.z+=$.velocity*U*l$($.heading),$.leg-=$.velocity*U,$.leg<=0&&($.hold=$.wait)}var D8={wrasse:[3,8,1.39,1.1],anthias:[1.4,6,1.72,.63],fusilier:[4,10,1.29,.78],rockfish:[8,18,.94,1.87],angel:[6,13,1.49,13],turtle:[17,29,1.8,22]};function sd(t,U,e){if(U<t.shut)return;let $=t.school.kind;t.open=U,t.shut=U+($==="turtle"?.45:$==="angel"?.29:.22),e.bites++}function eh(t,U){if(!(U<t.shut))return 0;let e=(U-t.open)/(t.shut-t.open),$=e<.33?e/.33:(1-e)/.67;return $*$*(3-2*$)}function B8(t,U,e){let $=1.32,i;for(let a of U){if(a.alarm>.09||a.servicedUntil>e||a.speed>.24)continue;let s=a.x-t.x,_=a.z-t.z;if(s*Qt(t.heading)+_*l$(t.heading)<0)continue;let c=ad(s,a.y-t.y,_);c<$&&($=c,i=a)}return i}function th(t,U,e,$,i){let a=t.school,s=D8[a.kind];if(!s)return;let _=a.kind==="turtle",c=_||a.kind==="angel",[n,o,d,H]=s,r=a.route.rnd,h=t.alarm>.12||_&&U>=t.nextBreath-5||t.food?.client?.alarm>.09;if(!t.food&&U>=t.nextFeed&&!h){let A=t.heading+(r()-.5)*1.92,l=d*(.65+.45*r())*t.length,P=t.x+l*Qt(A),D=t.z+l*l$(A),b=c?-e(P,D)+.23*t.length:Math.max(-e(P,D)+.34,t.y+(.27+r()*.72)*t.length);t.food={x:P,y:b,z:D,until:U+H*(.73+.47*r()),bottom:c};let m=a.kind==="wrasse"&&r()<.21&&B8(t,i,U);if(m){let O=(t.z-m.z)*Qt(m.heading)-(t.x-m.x)*l$(m.heading);t.food.client=m,t.food.side=O<0?-1:1,t.food.until=U+3.7,m.servicedUntil=U+15}else c?$.browses++:$.darts++}let T=t.food;if(T?.client){let A=T.client,l=.128*A.length*T.side;T.x=A.x-l*l$(A.heading),T.z=A.z+l*Qt(A.heading),T.y=A.y}T&&(h||U>=T.until)&&(t.food=null,t.nextFeed=U+n+o*r())}function $h(t,U,e){let $=t.food;if(!$||$.tasted||t.alarm>.12)return;let i=.48*t.length,a=i*Qt(t.pitch);ad($.x-t.x-a*Qt(t.heading),$.y-t.y-i*l$(t.pitch),$.z-t.z-a*l$(t.heading))>t.length*($.bottom?.33:.29)||($.tasted=!0,$.until=Math.min($.until,U+($.bottom?.92:.17)),sd(t,U,e),$.client&&e.cleaning++)}function ih(t,U,e,$){let i=r=>t.map(h=>h[r]),a=Math.max(...i(0)),s=Math.min(...i(0)),_=Math.max(...i(1)),c=Math.min(...i(1)),n=Math.min(...i(2)),o=Math.max(...i(2)),d=$?22:14,H=$?7:4;for(let r of[-1,1]){let h=t[0],T=t.at(-1);for(let A=0;A<=H;A++){let l=A/H;for(let P=0;P<=d;P++){let D=P/d,b=Math.sin(Math.PI*D),m=($?.59+.41*b**.62:.77+.23*b**.77)*(P%2?.988:1),O=a+(T[0]-a)*D*(1-l)-l*(a-s)*m+.012*l*D,K=$?D:.18+.82*D,I=(1-l)*(h[1]+(T[1]-h[1])*D)+l*(_+(c-_)*K)+.004*b*Math.sin(l*3.1),p=(n-.011)*(1-l)+l*(n+(o-n)*m)+.018*Math.sin(l*3.14)*b,B=U(O,I,p*r,2,Math.max(l**8,(2*D-1)**12));if(!P||!A)continue;let S=B-d-2,G=B-d-1;r>0?e.push(S,B-1,G,G,B-1,B):e.push(S,G,B-1,G,B,B-1)}}}}var p8={clown:[48,73],grunt:[60,97],hind:[87,135],angel:[32,45],batfish:[98,141],wrasse:[39,62],rockfish:[67,95],fusilier:[63,93],anthias:[44,64]};function ah(t){let U=t==="batfish"||t==="angel",[e,$]=p8[t];return`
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
  }`}var{sin:sh,cos:O8,abs:Ia,PI:K8,exp:m8}=Math,we=(t,U,e)=>{let $=Math.max(0,Math.min(1,(e-t)/(U-t)));return $*$*(3-2*$)},Fe=(t,U)=>m8(-(t*t)/(U*U)),S8=[[.5,-.002,-.002,0],[.497,.005,-.007,.015],[.487,.013,-.014,.031],[.467,.021,-.018,.046],[.437,.029,-.024,.055],[.414,.035,-.035,.06],[.391,.04,-.042,.062],[.35,.05,-.05,.065],[.314,.055,-.056,.068],[.269,.062,-.064,.073],[.205,.067,-.07,.074],[.129,.068,-.068,.071],[.042,.063,-.06,.063],[-.045,.051,-.046,.051],[-.129,.037,-.032,.035],[-.204,.026,-.019,.022],[-.244,.022,-.014,.018],[-.277,.023,-.013,.017],[-.316,.045,.004,.011],[-.363,.082,.052,.006],[-.409,.112,.112,0]],R8=[[.5,-.004,-.004,0],[.496,.003,-.01,.025],[.481,.011,-.015,.044],[.458,.02,-.018,.052],[.431,.027,-.022,.057],[.403,.033,-.029,.059],[.35,.041,-.037,.06],[.265,.049,-.048,.061],[.138,.056,-.055,.061],[.015,.05,-.043,.052],[-.085,.039,-.03,.037],[-.16,.031,-.022,.027],[-.239,.023,-.014,.017],[-.276,.024,-.011,.015],[-.329,.037,.014,.01],[-.393,.062,.042,.005],[-.459,.08,.08,0]];function _h(t,U,e){for(let $=0;$<t.length-1;$++){let o=function(d,H,r,h){if(d===H||H===r)return 0;let T=(H[h]-d[h])/(H[0]-d[0]),A=(r[h]-H[h])/(r[0]-H[0]);return T*A>0?c*2*T*A/(T+A):0},i=t[$-1]||t[$],a=t[$],s=t[$+1],_=t[$+2]||s,c=s[0]-a[0],n=Math.max(3,Math.ceil(Ia(c)/U(s[0])));for(let d=0;d<n;d++){let H=d/n,r=1-H;e(...a.map((h,T)=>T===0?h+H*c:h*r*r*(1+2*H)+s[T]*H*H*(3-2*H)+r*r*H*o(i,a,s,T)-H*H*r*o(a,s,_,T)))}}e(...t.at(-1))}function ch(t){let U=t==="leopard",e=[],$=[],i=[],a=[];function s(l,P=!1){let D;return b=>{let m=$.length;for(let O=0;O<l;O++){let K=O*2*K8/l,[I,p,B,S,G=0]=b(O8(K),sh(K));if(e.push(I,p,B),$.push(S),i.push(G),D!==void 0){let X=(O+1)%l,f=D+O,Q=D+X,F=m+O,J=m+X;P?a.push(f,F,Q,F,J,Q):a.push(f,Q,F,F,Q,J)}}D=m}}let _=s(64),c=U?.431:.419,n=U?.0558:.058,o=U?.009:-.002,d=U?.0064:.0076;_h(U?R8:S8,l=>l>.24?.0018:.011,(l,P,D,b)=>{_((m,O)=>{let K=we(.322,.438,l),I=.5*(P+D+(P-D)*O),p=b*m;if(O<0&&K>0){I-=K*.004*m*m*-O;let B=(l-.431+23*p*p)/Math.sqrt(1+2116*p*p);I-=.0054*Fe(l-.393,.019)*Fe(-O-.66,.23)+.0023*Fe(l-.405,.024)*Fe(-O-.89,.31);let S=we(.11,.42,-O)*we(.384,.402,l);I+=S*(.0012*Fe(B,.0049)-67e-5*Fe(B+.006,.005))}if(l>.37){let B=Math.hypot((l-c)*.91,(I-o)*1.16),S=Fe(B-.0088,.0036);p+=m*((.0014+.0016*we(o-.002,o+.004,I))*S-.0016*Fe(B,.007)+.0013*Fe(l-c,.017)*Fe(I-o-.011,.006)),p+=m*(.0018*Fe(l-.407,.018)*Fe(I+.013,.012))}else if(l>.224){let B=(I+.007)*(U?49:40),S=(l-(U?.294:.306))*(U?78:72)+.228*B+.32*B*B+.008*sh(139*l),G=S-Math.round(S),X=1-we(.58,1,Ia(B)+.056*Math.max(0,-S));Ia(S)<2.5&&(p+=m*X*(62e-5*Fe(G-.16,.17)-54e-5*Fe(G,.1)))}if(!U){let B=we(-.175,-.095,l)*(1-we(-.047,.031,l));I+=.0036*B*we(.964,1,O)}return[l,I,p,0]})});function H(l,P=!1){for(let D of P?[-1,1]:[1]){let b=s(18,P?D<0:l[0][0]<l[1][0]);_h(l,()=>.009,(m,O,K,I,p=0)=>{b((B,S)=>{let G=.5*(O+K+B*(O-K)),X=I*S*(.93+.49*B),f=I*(1-B*B)*.24;return P?[G,p+X+f+.4*B*I,D*m,2,S]:[G,m,X,1,-B]})})}}U?(H([[.037,.188,-.051,.016],[.056,.155,-.043,.012],[.078,.121,-.008,.009],[.113,.072,.009,.006],[.134,.039,.007,.003],[.138,.014,.014,0]]),H([[.012,-.104,-.248,.013],[.03,-.125,-.242,.01],[.051,-.147,-.216,.007],[.077,-.177,-.21,.004],[.089,-.205,-.205,0]]),H([[-.01,-.163,-.249,.009],[-.026,-.18,-.225,.006],[-.049,-.222,-.222,0]]),H([[.029,.294,.088,.015,-.024],[.057,.272,.082,.012,-.027],[.096,.249,.105,.01,-.038],[.148,.202,.115,.007,-.05],[.181,.158,.1,.004,-.061],[.197,.112,.112,0,-.068]],!0),H([[-.054,-.367,-.367,0],[-.036,-.326,-.363,.003],[-.009,-.286,-.344,.008],[.013,-.26,-.36,.013],[.034,-.295,-.401,.01],[.058,-.354,-.455,.006],[.064,-.374,-.447,.006],[.07,-.395,-.478,.004],[.087,-.46,-.496,.002],[.089,-.5,-.5,0]])):(H([[.044,.187,-.013,.017],[.061,.17,-.018,.016],[.073,.147,.008,.013],[.098,.127,.024,.01],[.131,.099,.029,.006],[.152,.067,.029,.003],[.159,.036,.036,0]]),H([[.017,-.112,-.212,.011],[.028,-.124,-.214,.008],[.045,-.148,-.189,.005],[.062,-.171,-.189,.002],[.064,-.19,-.19,0]]),H([[-.01,-.136,-.228,.01],[-.022,-.155,-.224,.007],[-.036,-.17,-.201,.004],[-.053,-.207,-.207,0]]),H([[.034,.332,.153,.019,-.022],[.065,.308,.145,.016,-.033],[.088,.285,.167,.012,-.04],[.121,.257,.169,.01,-.052],[.158,.225,.149,.008,-.063],[.193,.18,.116,.005,-.077],[.215,.143,.093,.003,-.09],[.234,.091,.079,.001,-.105],[.235,.08,.08,0,-.106]],!0),H([[-.106,-.413,-.413,0],[-.098,-.378,-.404,.0026],[-.076,-.34,-.38,.005],[-.039,-.308,-.352,.007],[-.008,-.268,-.342,.012],[.02,-.25,-.358,.016],[.051,-.296,-.386,.011],[.083,-.333,-.414,.008],[.102,-.359,-.44,.006],[.11,-.37,-.436,.005],[.116,-.38,-.458,.004],[.14,-.434,-.49,.0024],[.157,-.5,-.5,0]])),H([[.012,-.008,-.124,.01,-.031],[.035,-.024,-.115,.008,-.039],[.052,-.044,-.114,.005,-.045],[.068,-.076,-.104,.003,-.055],[.072,-.098,-.098,0,-.057]],!0);for(let l of[-1,1]){let P=s(26,l===1);for(let[D,b]of[[0,.4],[.6,.31],[.81,.21],[1,0],[1.18,-.53]])P((m,O)=>{let K=D*d*m,I=D*d*O;return[c+K,o+I,l*(n+d*b-K*.254-I*.148),3+D*.8]})}let r=new iU;r.setAttribute("position",new F0(e,3)),r.setAttribute("part",new F0($,1)),r.setAttribute("rim",new F0(i,1)),r.setIndex(a),r.computeVertexNormals();let h=r.getAttribute("normal"),T=new u,A=new u;for(let l=0;l<$.length;l++){let P=e[l*3],D=e[l*3+1],b=e[l*3+2],m=0;$[l]===2&&P>.05?(m=.9*(1-we(.057,.099,Ia(b))),A.set(.05,D/.066,b/.071)):P<-.236&&($[l]===0||$[l]===1)&&(m=we(.236,.284,-P)*(1-we(.31,.374,-P))*(1-we(.01,.045,Ia(D-.011)))*we(.001,.006,Ia(b)),A.set(-.122,.17*(D-.011)/.02,Math.sign(b))),m>0&&(T.fromBufferAttribute(h,l).lerp(A.normalize(),m).normalize(),h.setXYZ(l,T.x,T.y,T.z))}return r}function _d(t){let U=t==="leopard";return`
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
  `}function nh(t){let U=t==="leopard";return`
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
`}var{sin:Pa,cos:Oc,PI:oh}=Math;function rh(t){if(t==="shark"||t==="leopard")return ch(t);let U=[],e=[],$=[],i=[],a=(T,A,l,P,D=0)=>(U.push(T,A,l),i.push(D),e.push(P)-1),s=t==="turtle",_=s||t==="batfish"||t==="angel"||t==="clown"||t==="hind";function c(T){let A=[];for(let l=0;l<T.length-1;l++){let P=T[Math.max(0,l-1)],D=T[l],b=T[l+1],m=T[Math.min(l+2,T.length-1)],O=_?5:3;for(let K=0;K<O;K++){let I=K/O,p=1-I,B=(S,G)=>S*G<=0?0:2*S*G/(S+G);A.push(D.map((S,G)=>G===0?S*p+b[G]*I:S*p*p*(1+2*I)+b[G]*I*I*(3-2*I)+p*p*I*B(S-P[G],b[G]-S)-p*I*I*B(b[G]-S,m[G]-b[G])))}}return A.concat([T.at(-1)])}function n(T,A=0,l=16,P=0){s||(l+=6),T=c(T);let D=e.length;for(let b=0;b<T.length;b++){let[m,O,K,I]=T[b],p=e.length;for(let B=0;B<l;B++){let S=Math.PI*2*B/l,X=s&&A===0&&m<-.153?Math.max(0,Math.cos(S*12+m*73))*.027:0,f=(O+K)*.5,Q=!s&&!b?.33:1,F=f+(O-K)*Pa(S)*Q*.5,J=P+I*(1+X)*Oc(S);if(!s){let k=t==="angel"||t==="batfish"?.53*F:F,Y=Math.hypot((m-.4)*.93,k*.77)-.178;m>.12&&m<.31&&(J*=1+.058*Math.exp(-2600*(Y+.011)**2)-.036*Math.exp(-3100*(Y-.009)**2))}if(a(m,F,J,A),b){let k=p+B,Y=p+(B+1)%l;$.push(k-l,Y-l,k,k,Y-l,Y)}}}if(!s){let[b,m,O]=T[0],K=a(b-.014,(m+O)*.5,0,4);for(let I=0;I<l;I++){let p=3*(D+I);a(b,U[p+1],U[p+2],4),$.push(K+1+I,K+1+(I+1)%l,K)}}}function o(T,A=!1,l=A?2:1){if(!s&&l===2)return ih(T,a,$,_);T=T.flatMap((K,I)=>{let[p,B]=K;if(p<-.48||(t==="rockfish"||t==="clown"||t==="hind")&&B>.144&&!A)return[K];let S=A?.23:.188;return[-1,1].map(G=>K.map((X,f)=>X*(1-S)+S*T[(I+G+T.length)%T.length][f]))});let P=T.map(([K,I,p])=>new K0(K,A?p:I)),D=ds.triangulateShape(P,[]),b=T.length,m=ds.isClockWise(P),O=s?.019:_?.004:.0028;for(let K of A?[-1,1]:[1]){let I=e.length;for(let[p,B,S=0]of T)a(p,B,S*K,l,1);for(let p of[1,-1]){let S=function(G,X,f){(A?-K:1)*p===1?$.push(G,X,f):$.push(G,f,X)},B=e.length;for(let G=0;G<b;G++){let[X,f,Q=0]=T[G],F=P[(G+1)%b].clone().sub(P[G]),J=P[G].clone().sub(P[(G+b-1)%b]),k=Math.min(.28*F.length(),.28*J.length(),O*1.78),Y=F.normalize().add(J.normalize()).normalize().multiplyScalar(m?-k:k),j=p*O*(A?Math.max(.21,1.16-Math.abs(Q)*(s?1.6:4.3)):.83);a(X-Y.y,f+(A?j:Y.x),K*(Q+(A?Y.x:j)),l)}for(let[G,X,f]of D)S(B+G,B+X,B+f);for(let G=0;G<b;G++){let X=(G+1)%b,f=m?X:G,Q=m?G:X;S(I+f,I+Q,B+f),S(B+f,I+Q,B+Q)}}}}function d(T,A,l,P){let D=_?32:22;for(let b of[-1,1]){let m=!0;for(let[O,K]of[[.001,.405],[.32,.394],[.57,.35],[.85,.206],[.94,.142],[1,.086],[1.09,.065],[1.22,-.38]]){let I=e.length;for(let p=0;p<D;p++){let B=p*2*oh/D,S=O*P*Oc(B),G=O*P*Pa(B);if(a(T+S,A+G,(l+P*K-S*.164-G*.177)*b,3+O*.8),m)continue;let X=I+p,f=I+(p+1)%D;b===1?$.push(X-D,X,f,f,f-D,X-D):$.push(X-D,f,X,f,X-D,f-D)}m=!1}}}if(t==="turtle"){n([[.267,.048,.04,.001],[.24,.086,-.023,.12],[.15,.142,-.06,.216],[.04,.176,-.082,.259],[-.08,.18,-.086,.266],[-.2,.148,-.07,.243],[-.32,.087,-.043,.187],[-.416,.033,-.022,.095],[-.468,.006,.005,.001]],0,40);for(let[T,A,l]of[[18,13,.014],[19,13,.009],[20,6,.011],[13,14,.007],[20,7,.006]]){let P=(T*40+A)*3,D=new u().fromArray(U,P),b=new u().fromArray(U,P-120).sub(D).normalize(),m=new u().fromArray(U,P+3).sub(D).cross(b).normalize();m.y<0&&m.negate();let O=m.clone().cross(b),K;for(let[I,p,B]of[[1.1,-.3,9],[.8,.43,9],[.46,.7,9],[.33,.64,10],[.01,.41,10]]){let S=e.length;for(let G=0;G<18;G++){let X=G*oh/9,f=I*l*(G%3===0?.901:1),Q=D.clone().addScaledVector(b,Oc(X)*f).addScaledVector(O,Pa(X)*f).addScaledVector(m,p*l*(1+.067*Oc(5*X)));if(a(Q.x,Q.y,Q.z,B),K!==void 0){let F=(G+1)%18;$.push(K+G,K+F,S+G,S+G,K+F,S+F)}}K=S}}n([[.541,.004,.001,.004],[.538,.029,.001,.014],[.528,.05,.013,.028],[.503,.079,.008,.049],[.482,.096,-.005,.064],[.424,.104,-.023,.076],[.376,.087,-.027,.069],[.34,.061,-.024,.058],[.26,.058,-.026,.07],[.17,.078,-.047,.09]],7,28),d(.461,.057,.068,.0133),Y4(c,a,$),o([[-.24,-.02,.08],[-.285,-.02,.179],[-.378,-.045,.255],[-.438,-.067,.269],[-.47,-.077,.232],[-.444,-.056,.163],[-.34,-.026,.071]],!0,7)}else if(t==="clown"){n([[.5,-.002,-.014,.008],[.486,.025,-.028,.03],[.443,.072,-.067,.057],[.39,.112,-.099,.075],[.321,.139,-.133,.088],[.202,.169,-.158,.094],[.071,.168,-.146,.081],[-.09,.135,-.123,.06],[-.197,.083,-.077,.039],[-.258,.057,-.054,.025],[-.302,.053,-.046,.009]],0,24),d(.387,.038,.075,.033);let T=[[.249,.149]];for(let A=0;A<11;A++){let l=.229-.024*A,P=.198+.036*Pa(.48*A);T.push([l,P],[l-.006,P-.009])}o(T.concat([[-.045,.185],[-.098,.197],[-.152,.194],[-.208,.17],[-.24,.133],[-.237,.091],[-.183,.064],[.063,.125]])),o([[.019,-.134],[-.035,-.169],[-.133,-.17],[-.204,-.14],[-.231,-.112],[-.212,-.076],[-.157,-.065]]),o([[-.271,.05],[-.338,.092],[-.413,.116],[-.454,.1],[-.481,.069],[-.5,.014],[-.496,-.042],[-.476,-.079],[-.444,-.104],[-.397,-.107],[-.35,-.089],[-.269,-.043]]),o([[.228,.022,.08],[.154,.046,.129],[.075,.046,.178],[.043,.015,.187],[.045,-.032,.181],[.083,-.073,.153],[.186,-.043,.088]],!0),o([[.205,-.122,.033],[.139,-.198,.084],[.062,-.201,.089],[.098,-.164,.059],[.173,-.121,.032]],!0,6)}else if(t==="hind"){n([[.5,.013,-.018,.013],[.482,.03,-.044,.042],[.417,.065,-.074,.073],[.337,.098,-.108,.089],[.216,.143,-.131,.093],[.077,.156,-.127,.085],[-.091,.122,-.089,.065],[-.205,.073,-.047,.044],[-.277,.051,-.045,.023],[-.319,.046,-.041,.004]],0,20),d(.372,.046,.073,.026);let T=[[.25,.125]];for(let A=0;A<9;A++){let l=.214-.032*A,P=.171+.048*Pa(A*.4);T.push([l,P],[l-.006,P-.017])}o(T.concat([[-.086,.18],[-.154,.187],[-.22,.173],[-.247,.149],[-.25,.107],[-.193,.061],[.014,.094]])),o([[-.059,-.069],[-.127,-.117],[-.187,-.122],[-.236,-.093],[-.227,-.048],[-.166,-.039]]),o([[-.275,.043],[-.369,.096],[-.435,.106],[-.472,.087],[-.496,.042],[-.5,-.007],[-.484,-.065],[-.452,-.095],[-.39,-.101],[-.278,-.041]]),o([[.197,.019,.078],[.104,.026,.131],[.025,.026,.173],[-.012,.005,.185],[-.018,-.038,.183],[.021,-.068,.164],[.067,-.08,.147],[.173,-.053,.077]],!0),o([[.206,-.09,.037],[.119,-.154,.088],[.057,-.159,.073],[.076,-.126,.025]],!0,6)}else if(t==="anthias")n([[.5,.011,-.007,.005],[.465,.035,-.028,.032],[.38,.081,-.071,.053],[.231,.128,-.119,.067],[.113,.134,-.113,.063],[-.063,.102,-.073,.043],[-.19,.043,-.029,.022],[-.265,.03,-.024,.012]],0,14),d(.379,.034,.052,.039),o([[.246,.115],[.202,.182],[.164,.16],[.136,.169],[.022,.143],[-.089,.15],[-.183,.118],[-.171,.057],[-.089,.068]]),o([[-.033,-.066],[-.115,-.123],[-.195,-.083],[-.133,-.037]]),o([[-.217,.033],[-.329,.114],[-.5,.176],[-.407,.094],[-.369,.01],[-.394,-.077],[-.488,-.151],[-.352,-.107],[-.226,-.019]]),o([[.249,-.007,.047],[.163,.014,.103],[.077,-.015,.141],[.111,-.063,.119],[.21,-.043,.047]],!0),o([[.213,-.092,.031],[.098,-.164,.082],[.094,-.126,.057],[.145,-.083,.021]],!0,6);else if(t==="batfish"||t==="angel"){let T=t==="batfish";n([[.5,.008,-.012,.009],[.493,.012,-.022,.022],[.472,.016,-.026,.024],[.45,.052,-.063,.04],[.41,T?.152:.095,-.102,.053],[.383,T?.197:.14,-.13,.064],[.325,T?.222:.198,T?-.199:-.17,.073],[.19,.282,-.27,.086],[.043,.306,-.28,.092],[-.118,.266,-.226,.08],[-.24,.145,-.128,.047],[-.291,.068,-.054,.026],[-.344,.04,-.039,.006]],0,24),d(.365,.055,.063,.027),o([[.219,.25],[.116,.326],[.019,.365],[-.091,.391],[-.184,.384],[T?-.295:-.45,T?.353:.306],[-.267,.28],[-.32,.217],[-.315,.145],[-.274,.057],[-.19,.071],[.01,.16]]),o([[.066,-.242],[-.029,-.321],[-.183,-.352],[T?-.304:-.423,T?-.31:-.247],[-.279,-.249],[-.317,-.224],[-.306,-.129],[-.249,-.058],[-.14,-.106]]),o([[-.28,.04],[-.396,.111],[-.45,.119],[-.488,.099],[-.498,.055],[-.5,-.033],[-.488,-.092],[-.461,-.117],[-.419,-.113],[-.284,-.035]]),o([[.196,-.214,.03],[.162,-.337,.086],[.036,-.39,.116],[.084,-.274,.051]],!0,6),o([[.207,.028,.069],[.134,.051,.121],[.068,.046,.147],[.008,.012,.169],[-.004,-.046,.158],[.014,-.079,.139],[.038,-.083,.139],[.117,-.064,.119],[.18,-.049,.074]],!0)}else if(t==="grunt")n([[.5,-.014,-.027,.005],[.476,.007,-.034,.026],[.399,.066,-.069,.056],[.316,.12,-.113,.068],[.184,.169,-.139,.081],[.051,.162,-.121,.069],[-.117,.096,-.067,.048],[-.245,.037,-.032,.021],[-.318,.024,-.023,.005]],0,14),d(.373,.022,.058,.026),o([[.24,.131],[.215,.19],[.196,.178],[.168,.211],[.156,.188],[.129,.226],[.112,.198],[.084,.219],[.072,.191],[.019,.189],[-.029,.151],[-.072,.156],[-.13,.141],[-.201,.095],[-.219,.08],[-.166,.045],[.026,.089]]),o([[-.052,-.077],[-.082,-.143],[-.112,-.126],[-.163,-.119],[-.218,-.075],[-.156,-.034]]),o([[-.265,.029],[-.381,.113],[-.5,.147],[-.446,.095],[-.4,.011],[-.421,-.043],[-.493,-.133],[-.438,-.115],[-.381,-.088],[-.269,-.028]]),o([[.207,.008,.062],[.112,-.005,.114],[.019,-.037,.143],[.033,-.063,.133],[.133,-.059,.081],[.19,-.025,.059]],!0),o([[.16,-.103,.029],[.083,-.178,.089],[.055,-.185,.083],[.082,-.112,.022]],!0,6);else if(t==="rockfish"){n([[.5,.013,.004,.014],[.485,.024,-.021,.031],[.451,.044,-.046,.046],[.401,.084,-.086,.065],[.305,.117,-.116,.082],[.139,.161,-.142,.088],[.011,.143,-.118,.073],[-.119,.1,-.078,.062],[-.228,.05,-.034,.04],[-.305,.029,-.03,.006]],0,16),d(.389,.046,.062,.032);let T=[[.262,.085]];for(let A=0;A<12;A++){let l=.217+.024*Pa(.4*A)-.0033*A;T.push([.24-A*.026,l],[.233-A*.026,l-.028])}o(T.concat([[-.064,.121],[-.094,.154],[-.12,.172],[-.173,.161],[-.209,.129],[-.239,.053],[-.085,.056]])),o([[-.083,-.062],[-.133,-.125],[-.212,-.113],[-.189,-.026]]),o([[-.238,.034],[-.405,.095],[-.48,.102],[-.5,.076],[-.488,.005],[-.494,-.085],[-.45,-.101],[-.34,-.073],[-.242,-.031]]),o([[.212,.004,.063],[.137,-.018,.117],[.063,-.032,.171],[.036,-.061,.188],[.035,-.092,.173],[.071,-.112,.141],[.166,-.049,.057]],!0),o([[.151,-.117,.035],[.062,-.18,.089],[.038,-.177,.069],[.063,-.137,.02]],!0,6)}else t==="wrasse"?(n([[.5,-.009,-.014,.006],[.48,.003,-.017,.013],[.42,.039,-.052,.041],[.3,.083,-.073,.067],[.134,.095,-.078,.071],[.011,.083,-.069,.064],[-.137,.059,-.053,.048],[-.251,.042,-.037,.033],[-.325,.024,-.018,.009]],0,14),d(.368,.023,.05,.022),o([[.262,.052],[.189,.115],[.09,.123],[-.086,.103],[-.173,.096],[-.242,.076],[-.255,.034],[.035,.032]]),o([[-.031,-.052],[-.181,-.082],[-.246,-.042],[-.159,-.014]]),o([[-.24,.031],[-.414,.075],[-.463,.068],[-.484,.055],[-.501,.02],[-.498,-.033],[-.478,-.064],[-.436,-.072],[-.239,-.026]]),o([[.251,.006,.054],[.182,.005,.094],[.11,-.014,.122],[.119,-.049,.117],[.178,-.052,.062]],!0),o([[.165,-.061,.035],[.106,-.102,.073],[.083,-.101,.061],[.121,-.069,.029]],!0,6)):(n([[.5,-.009,-.018,.005],[.473,.011,-.036,.024],[.407,.054,-.063,.042],[.305,.089,-.08,.065],[.139,.117,-.098,.079],[.011,.103,-.081,.068],[-.137,.065,-.052,.042],[-.248,.031,-.022,.022],[-.318,.028,-.02,.005]],0,14),d(.373,.02,.05,.029),o([[.224,.084],[.111,.162],[.035,.146],[-.113,.115],[-.166,.092],[-.206,.043],[-.069,.031]]),o([[-.04,-.064],[-.128,-.096],[-.192,-.076],[-.219,-.036],[-.115,-.034]]),o([[-.268,.028],[-.404,.104],[-.5,.132],[-.426,.059],[-.398,.001],[-.424,-.053],[-.491,-.119],[-.425,-.098],[-.268,-.022]]),o([[.214,-.012,.061],[.094,-.04,.112],[.023,-.063,.121],[.17,-.051,.06]],!0),o([[.151,-.068,.028],[.078,-.119,.078],[.057,-.121,.057],[.104,-.073,.02]],!0,6));let H=1/0,r=-1/0;for(let T=0;T<U.length;T+=3)H=Math.min(H,U[T]),r=Math.max(r,U[T]);for(let T=0;T<U.length;T++)U[T]/=r-H;let h=new iU;return h.setAttribute("position",new F0(U,3)),h.setAttribute("part",new F0(e,1)),h.setAttribute("rim",new F0(i,1)),h.setIndex($),h.computeVertexNormals(),h}var G8={clown:`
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
  `,leopard:_d("leopard"),rockfish:`
    vec3 c=mix(vec3(.535,.606,.593),vec3(.04,.097,.133),smoothstep(-.132,.103,p.y));
    float blotch=noise1d(p.xy*22.+variation)+.31*noise1d(p.xy*56.);
    c*=.55+.56*smoothstep(.44,.76,blotch);
    float bars=min(abs(p.y-.046-.43*(p.x-.389)),abs(p.y-.046-1.029*(p.x-.389)));
    c*=1.-.56*smoothstep(.204,.271,p.x)*(1.-smoothstep(.005,.026,bars));

    if(id>.5) c=vec3(.115,.208,.215)*(.68+.48*blotch);`,wrasse:`
    vec3 c=mix(vec3(.98,.63,.216),vec3(.93,.162,.043),smoothstep(-.073,.035,p.y));
    c*=.915+.084*cos(147.*p.x+sin(219.*p.y)*.83);
    if(id>.5) c*=.83;
    c=mix(vec3(.029,.019,.015),c,smoothstep(.059,.07,length(vec2(p.x+.346,p.y*1.29))));`,shark:_d("shark"),turtle:`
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
    if(id>.5) c=abs(p.y)>.103&&p.x<-.32?vec3(.04,.062,.08):vec3(.31,.46,.475);`};function dh(t,U,e=!1){let $=U==="shark"||U==="leopard",i=U==="turtle",a=`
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
    `,s=`
      #include <beginnormal_vertex>
      animal=vec4(position,part);
      edgeMask=rim;
      variation=action.z;
      jawOpen=feeding;
      vec3 posed=position;
      float flex=action.x, rudder=action.y, ventilate=action.w;
      ${$?nh(U):i?`
        ${N4}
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
    `,_=t.vertexShader;t.vertexShader=a+(e?_.replace("#include <begin_vertex>",s+`
vec3 transformed=posed;`):_.replace("#include <beginnormal_vertex>",s).replace("#include <begin_vertex>","vec3 transformed=posed;"))}function Hh(t){let U=new $s({depthPacking:ir,side:TU});return U.customProgramCacheKey=()=>t+"Depth",U.onBeforeCompile=e=>dh(e,t,!0),U}function lh(t){let U=t==="shark"||t==="leopard",e=new Ft({shininess:U?10:21,specular:U?2239276:t==="turtle"?2695958:3098190,side:TU});return e.customProgramCacheKey=()=>t,e.onBeforeCompile=$=>{let i=t==="turtle";dh($,t),$.fragmentShader=`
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
      ${G8[t]}
      c*=mix(vec3(.845,.884,.902),vec3(1.04,1.02,.993),variation);
      ${U||i?"":ah(t)}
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
    `)},e}var{sin:QU,cos:$e,atan2:cd,hypot:Ot,PI:h$}=Math,$t=(t,U)=>Math.max(-U,Math.min(U,t)),hh=t=>cd(QU(t),$e(t));function X8(t,U,e,$,i,a){if(e<t.ready)return;if(!t.target&&t.alarm<.2){let d=1.9;for(let H of U.all){let r=H.x-t.x,h=H.z-t.z,T=Ot(r,h,H.y-t.y);if(T>=d||r*$e(t.heading)+h*QU(t.heading)<.2*T)continue;let A=!0;for(let l=1;l<6;l++){let P=l/6;if($(t.x+P*r,t.z+P*h)+t.y+P*(H.y-t.y)<.11){A=!1;break}}A&&(d=T,t.target=H)}if(!t.target){t.ready=e+.7;return}i.pursuits++,t.until=e+2.3}let s=t.target;if(!s)return;if(!U.all.includes(s)){t.target=null,t.ready=e+49+a()*90;return}let _=.5*t.length,c=_*$e(t.pitch),n=Ot(s.x-t.x-c*$e(t.heading),s.y-t.y-_*QU(t.pitch),s.z-t.z-c*QU(t.heading));n<.149&&sd(t,e,i);let o=n<.052;o&&(U.all.splice(U.all.indexOf(s),1),s.school.members.splice(s.school.members.indexOf(s),1),U.mesh.count=U.all.length,i.captures++),(o||t.alarm>.38||e>t.until)&&(t.target=null,t.ready=e+(o?135:49)+a()*90)}function x8(t,U,e,$,i){let a=570+$()*890,s,_=0,c=[...e.values()].flatMap(d=>d.all).filter(d=>d.length>.13&&d.length<.6);function n(){s&&(t.remove(s),s.geometry.dispose(),s.material.dispose(),s=void 0)}function o(d,H,r){if(H>=a&&c.length){let T=c[Math.floor($()*c.length)],A=new iU;A.setAttribute("position",new F0([0,0,0,.003,-.004,.002,-.002,-.009,0],3)),s=new L$(A,new si({size:.006,color:8413501,transparent:!0,depthWrite:!1})),s.position.set(T.x-.07*T.length*$e(T.heading),T.y-.14*T.length,T.z-.07*T.length*QU(T.heading)),t.add(s),_=0,a=H+780+$()*950,i.detritus++}if(!s)return;_+=d;let h=s.position;h.x+=r.x*d,h.z+=r.z*d,h.y-=d*.026,s.scale.setScalar(1+.21*_),s.material.opacity=.65-.065*_,(_>=10||h.y<=-U(h.x,h.z))&&n()}return{update:o,clear:n}}function Ah(t,U,e){let $=U.id==="wreck",i=U.id==="hole",a=U.id==="kelp",s=2087,_=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,c=new Map,n=[],o={pursuits:0,captures:0,detritus:0,surfaceVisits:0,browses:0,darts:0,alerts:0,bites:0,cleaning:0},d=(I,p,B,S,G,X,f=1,Q=!1)=>{let F=je[I],J={x:B,z:G,depth:S,radius:X,dir:f,members:[],kind:I};J.route=z4(J,n.length),n.push(J),c.has(I)||c.set(I,{all:[]});let k=c.get(I).all,Y=F.length*1.47;for(let j=0;j<p;j++){let $0=Q&&j===0,I0=j%2===0?-1:1,S0=I==="clown",N=S0?I0*X*.36:$0?0:Y*I0*(.98+_())*(1+j*.117),e0=S0?X*.16:$0?0:(_()-.55)*Y*(1.71+Math.sqrt(p)*.7),U0=S0?j===0?.129:.068:$0?0:(_()-.5)*Y*(1.42+Math.sqrt(p)*.35),g=I==="turtle"?.26:I==="fusilier"?.29:.34,E=F.length*(S0?j===0?1:.71:$0?1:.74+_()*g),w={school:J,x:B+N,z:G+e0,y:Math.max(-S+U0,-e(B+N,G+e0)+E*.54),sx:N,sy:U0,sz:e0,length:E,heading:f>0?h$-($0?I==="turtle"?.63:.36:_()*.24):-.167,pitch:I==="turtle"?-.115:0,roll:I==="turtle"?-.57:I==="shark"||I==="leopard"?-.15:0,speed:F.speed,phase:$0?.48:_()*h$*2,rate:F.frequency*($0?1:.8+_()*.35),alarm:0,angular:0,flex:1,cadence:1,variation:_(),ready:6+k.length*23+_()*13,target:null};if(w.stroke=w.phase,w.nextFeed=(I==="turtle"?5:1)+w.variation*5,w.coast=0,w.beats=.53+w.variation*2.7,(I==="shark"||I==="leopard")&&(w.heading=f>0?h$-.27:-.19,w.speed*=w.length/F.length,w.headStroke=w.phase+1.2),S0&&(w.heading=j===0?.19:h$-.23),I==="turtle"&&(w.nextBreath=145+w.variation*670),I==="shark"||I==="leopard"||I==="turtle"){if(w.room=x4(e,E,I==="turtle"),i&&S>14){for(;w.x<B+3&&w.room(w.x,w.z,0)<S+.6*E;)w.x+=.33;w.sx=w.x-B}w.y=Math.max(-S+U0,-w.room(w.x,w.z,0)+E*.54)}J.members.push(w),k.push(w)}},{x:H=0,z:r=0,depth:h=5}=U.spawn||{};if(U.id==="anemone"){for(let{x:I,z:p,r:B}of qe)d("clown",2,I,e(I,p)-.65*B,p,B);for(let[I,p,B]of[[1.31,-4.2,1],[-3.34,-8.47,-1],[5.84,-12.64,1],[-6.31,3.1,1]]){let S=e(I,p);d("anthias",21,I,S-1.12,p,.76,B),d("hind",1,I+.89*B,S-.49,p-.25,.97,B,!0)}}else if(a)d("leopard",1,H+1.52,h+.65,r-3.95,5.72,1,!0),d("wrasse",18,H-1.86,h-.22,r-3.92,3.61,-1),d("wrasse",16,H+4.95,h+1.73,r-9.65,2.85),d("rockfish",15,H-.91,h+.74,r-7.06,3.34),d("rockfish",13,-5.87,6.16,6.4,4.12,-1),d("rockfish",11,7.47,4.12,-17.7,2.6),d("wrasse",14,-5.34,8.7,-12.4,3.16,-1);else{d($?"batfish":i?"shark":"turtle",$?3:1,H+1.52,h+.65,r-3.95,i?8:3.3,1,!0);let I=$?"fusilier":"grunt",p=$?"batfish":"angel";d(I,24,H-1.47,h+.07,r-6.1,4.2,-1),d(I,18,H+3.25,h+2.83,r-14,5.1),d(p,2,H-1.66,h+1.35,r-3.3,2.46,-1),d(p,3,H+4.4,h+3.45,r-9.42,2.8),d(I,15,H-8.55,h+3.56,r+5.2,3.61,-1),i?(d("shark",1,8.65,19.52,-13.7,8.9,-1),d("shark",1,10.4,28.7,4.67,6),d(I,21,7.9,15,-4.4,3.61,-1)):$?(d(I,23,-11.96,24.55,-17.68,3),d(I,19,1.68,16.9,-27.6,5.27),d(p,4,5.3,16,-17.4,5.41)):(d(I,23,7.42,5.64,8.47,4),d(p,2,-6.17,5.62,-12.36,3),d("turtle",1,-11,5.4,-14.7,3.4,-1))}for(let[I,p]of c){let B=rh(I);p.stroke=new pe(new Float32Array(p.all.length),1),B.setAttribute("stroke",p.stroke.setUsage(Tt)),I==="turtle"&&(p.paddle=new pe(new Float32Array(4*p.all.length),4),B.setAttribute("paddle",p.paddle.setUsage(Tt))),je[I].headFrequency&&(p.headStroke=new pe(new Float32Array(p.all.length),1),B.setAttribute("headStroke",p.headStroke.setUsage(Tt))),p.feeding=new pe(new Float32Array(p.all.length),1),B.setAttribute("feeding",p.feeding.setUsage(Tt)),p.action=new pe(new Float32Array(4*p.all.length),4),B.setAttribute("action",p.action.setUsage(Tt)),p.mesh=new Lt(B,lh(I),p.all.length),p.mesh.instanceMatrix.setUsage(Tt),p.mesh.frustumCulled=!1,p.mesh.name=I,p.mesh.receiveShadow=!0,je[I].length>.3&&(p.mesh.castShadow=!0,p.mesh.customDepthMaterial=Hh(I)),t.add(p.mesh)}let T=[];a&&t.traverse(I=>{I.isLOD&&I.levels.length===3&&T.push(I.getWorldPosition(new u))});let A=x8(t,e,c,_,o),l=c.get("hind")?.all,P=c.get("rockfish")?.all,D=c.get("shark")?.all||c.get("leopard")?.all,b=new HU,m=0;function O(I,p,B,S,G,X){let f=I.school,Q=f.current,F=f.kind==="shark"||f.kind==="leopard",J=f.kind==="turtle",k=f.kind==="clown",Y=f.kind==="hind",j=f.kind==="anthias",$0=I.room||e,I0=$0(I.x,I.z,S),S0=k?.054:Y?.186:j?.24:J?.46*I.length:f.kind==="angel"?.22:F?.333*I.length:$?.42:a?.51:.61,N=I.x-G.x,e0=I.y+G.depth,U0=I.z-G.z,g=Math.max(.01,Ot(N,e0,U0)),E=X*Math.max(0,1-g/5),w=Math.max(0,((G.vx||0)*N-(G.vd||0)*e0+(G.vz||0)*U0)/g),c0=1.52*(G.effort||0)+.74*(G.kick||0)+.78*w+.082*(G.exhale||0),o0=(k?.62:F?.95:1.39)+.92*I.length+1.8*E+c0,h0=G.explore||G.onDeck?0:Math.max(0,1-g/o0);I.alarm=Math.max(h0,I.alarm*Math.exp(-B*(k?.53:.97))),th(I,S,e,o,P);let A0=f.route,C=A0.velocity/p.speed,k0=f.kind==="leopard"?.82+.098*$e(.117*S):Y?.89:0,_0=F?.33*QU(S*.174+I.phase):.085*QU(.47*S+I.phase),m0=-(1-k0)*f.depth+k0*(-I0+S0+.281)+_0+I.sy,P0=A0.x+I.sx-I.x,C0=A0.z+I.sz-I.z,B0=F?.36:j?1.83:.87,L=$e(A0.heading)*C+$t(P0*B0,1.56),R=QU(A0.heading)*C+$t(C0*B0,1.56),V=$t((m0-I.y)*.87,F?.43:1.44),a0=Ot(P0,C0),s0=!F&&A0.hold>0,z=F?.96+.106*QU(.59*S+I.phase)+$t((a0-.71)*.095,.19):C+$t((a0-.23)*.65,.61);if(I.food){let b0=I.food,nU=Ot(b0.x-I.x,b0.z-I.z,b0.y-I.y),rU=b0.bottom?.59:b0.client?1.43:2.26;L=(b0.x-I.x)*rU/p.speed,R=(b0.z-I.z)*rU/p.speed,V=(b0.y-I.y)*rU/p.speed,z=b0.bottom?Math.max(.13,Math.min(1.02,nU-.23*I.length)):Math.min(2.35,nU*rU/p.speed),b0.bottom&&nU<.79*I.length&&(V-=.31+.29*QU(S*4.9+I.phase),b0.until=Math.min(b0.until,S+1.72))}if(S>I.beats&&(!J||I.stroke>5&&I.stroke<5.68)){let b0=F?.21:J?3.2:Y?1.29:.48;I.coast=S+b0*(.5+A0.rnd()),I.beats=I.coast+(.61+A0.rnd()*2.14)*(F?2:J?1.6:1)}if(Y&&(z*=.79),k){let b0=Math.min(1,2.16*I.alarm);if(!I.watch||S>=I.watch.until){let mU=2*h$*A0.rnd();I.watch={until:S+.48+1.55*A0.rnd(),x:$e(mU),z:QU(mU),raise:.116*(A0.rnd()-.5)}}let nU=f.radius*(.51-.39*b0),rU=(1-b0)*(I.sy+I.watch.raise)-.037*b0;L=f.x+nU*I.watch.x+.39*I.sx-I.x,R=f.z+.75*nU*I.watch.z-I.z,V=1.47*(-f.depth+rU-I.y),z=Math.min(2.47,Ot(L,R,V)*6.8),L*=4.1,R*=4.1,V*=4.1}else if(h0>0){let b0=h0*(F?4.21:11)/g;L+=b0*N,V+=b0*(e0+.45*E),R+=b0*U0}let R0=0,T0=0,D0=0;for(let b0 of f.members){if(b0===I)continue;let nU=I.x-b0.x,rU=I.z-b0.z,mU=I.y-b0.y,fU=nU*nU+rU*rU+mU*mU;if(fU>3.5)continue;R0++,T0+=$e(b0.heading),D0+=QU(b0.heading);let kU=(k?1.19:1.78)*.5*(I.length+b0.length);if(fU<kU*kU){let qU=(kU/Math.sqrt(fU+1e-4)-1)/I.length;L+=nU*qU,V+=mU*qU,R+=rU*qU}}if(!k){if(R0){let b0=I.food?.08:s0?.19:.49;L+=b0*T0/R0,R+=b0*D0/R0}if(!F&&D)for(let b0 of D){let nU=I.x-b0.x,rU=I.z-b0.z,mU=I.y-b0.y,fU=nU*$e(b0.heading)+rU*QU(b0.heading),kU=$t(fU,.4*b0.length),qU=nU-kU*$e(b0.heading),be=rU-kU*QU(b0.heading),Ms=mU-kU*QU(b0.pitch),fa=Ot(qU,Ms,be),x=b0.length*(fU>.12?1.08:.56);if(fa>=x)continue;let W=1-fa/x,y=5.7*W/Math.max(.05,fa);L+=qU*y,V+=Ms*y,R+=be*y,.72*W>.19&&I.alarm<=.19&&o.alerts++,I.alarm=Math.max(I.alarm,.72*W)}if(j)for(let b0 of l){let nU=I.x-b0.x,rU=I.z-b0.z,mU=I.y-b0.y,fU=Ot(nU,mU,rU),kU=b0.target?.89:.41;if(fU>kU)continue;let qU=1-fU/kU,be=9*qU/Math.max(.01,fU);L+=nU*be,V+=mU*be,R+=rU*be,I.alarm=Math.max(I.alarm,qU)}if(z=Math.max(0,z)+I.alarm*(F?1.11:3.22),I.target){let b0=I.target,nU=Math.min(.41,Ot(b0.x-I.x,b0.z-I.z)/.85);L=5*(b0.x-I.x+nU*b0.speed*$e(b0.heading)),R=5*(b0.z-I.z+nU*b0.speed*QU(b0.heading)),V=6*(b0.y-I.y+nU*b0.speed*QU(b0.pitch)),z=4.4}}let Z0=k?.22:Y?.48:.78,r0=Q.x*Z0,G0=Q.z*Z0,X0=(Q.y||0)*Z0,u0=Z0/p.speed;L-=f.driftX*u0,R-=f.driftZ*u0,s0&&!I.food&&!I.target&&I.alarm<.18&&(z=Math.min(1.35,Ot(L,V,R))),S<I.coast&&!I.target&&!k&&I.alarm<.07&&!I.food&&(z*=F?.46:J?0:s0?.62:.08);let p0=QU(I.heading),w0=$e(I.heading),t0=I.length*.74+1.07*I.speed;if(a){let b0=I.x+w0*t0*.51,nU=I.z+p0*t0*.51,rU=F?1.56:.72;for(let mU of T){let fU=b0-mU.x,kU=nU-mU.z,qU=fU*fU+kU*kU;if(qU>rU*rU)continue;let be=3.9*(1/Math.sqrt(.001+qU)-1/rU);L+=fU*be,R+=kU*be}}let L0=$0(I.x+w0*t0,I.z+p0*t0,S),M=k?.008:Y||I.food?.bottom?.059:.27,n0=I.room?$0(I.x+w0*t0*.43,I.z+p0*t0*.43,S):L0,Z=-I.y+S0+M-Math.min(n0,L0);if(Z>0){let b0=$0(I.x+(w0+p0)*t0*.71,I.z+(p0-w0)*t0*.71,S),nU=$0(I.x+(w0-p0)*t0*.71,I.z+(p0+w0)*t0*.71,S),rU=$t(b0-nU,1.6),mU=Math.min(1,Z/(F?.95:.24));V+=mU*(F?1.06:1.94),L+=mU*(p0*rU-w0*.72),R-=mU*(w0*rU+p0*.72),z=Math.max(.84*mU,z)}let H0=I.y>-(1.4+bt(U))?WU(U,I.x,I.z,S):0;J&&S>=I.nextBreath?(I.breathUntil===void 0&&I.y>=H0-.31*I.length&&(o.surfaceVisits++,I.breathUntil=S+37+27*_()),I.breathUntil!==void 0&&S>=I.breathUntil?(I.nextBreath=S+60*(19+7*_()),I.breathUntil=void 0):(V=3.2,z=I.breathUntil?.18:1.23)):I.y>Math.min(0,H0)-.91&&(V-=1.62);let E0=(F?Math.min(1,.24+.83*I.speed/p.speed):1)*p.turn*(1+I.alarm+(I.target?.83:0)),$U=$t(hh(cd(R,L)-I.heading)*(k?7:F?1.37:3.42),E0);I.angular+=($U-I.angular)*-Math.expm1(-B*(k?13:F?2.51:3.6+1.45*p.turn)),I.heading=hh(I.heading+I.angular*B);let aU=I.breathUntil?.33+.14*$e(1.17*S):$t(cd(V,Math.max(.12,Ot(L,R))),k?.96:F?.38:.75);I.pitch+=$t((aU-I.pitch)*(k?8:F?1.21:3),k?4.1:F?.29:1.73)*B,I.roll+=($t(I.angular*(F?.293:.102),.42)-I.roll)*-Math.expm1(-B*(F?2:4));let j0=y4(I,p,z,B),OU=j0*$e(I.pitch),GU=I.x+$e(I.heading)*OU+r0*B,Ge=I.z+QU(I.heading)*OU+G0*B,Rt=$0(GU,Ge,S),VU=I.y+QU(I.pitch)*j0+X0*B;if(I.breathUntil){let b0=H0-(.236-.029*$e(1.17*S))*I.length;VU+=(b0-VU)*-Math.expm1(-B*6)}Rt+VU>S0-.008||Rt>=I0?(I.x=GU,I.z=Ge):(I.room&&($0(GU,I.z,S)+VU>=S0?I.x=GU:$0(I.x,Ge,S)+VU>=S0&&(I.z=Ge)),I.speed*=Math.exp(-3*B));let Ce=J?H0-.18*I.length:Math.min(0,H0)-.73;I.y=Math.max(-$0(I.x,I.z,S)+S0,Math.min(Ce,VU)),$h(I,S,o)}function K(I,p,B,S={x:0,z:0},G=0){let X=Math.ceil(I/.1),f=X>0?I/X:0;for(let Q=0;Q<X;Q++){m+=f;for(let F of n){let J=F.members[0];if(!J)continue;Uh(F,f,e),F.current=Bt(U,J.x,J.z,Math.max(0,-J.y),m);let k=-Math.expm1(-f*.69);F.driftX=(F.driftX??F.current.x)*(1-k)+k*F.current.x,F.driftZ=(F.driftZ??F.current.z)*(1-k)+k*F.current.z}if(l)for(let F of l)X8(F,c.get("anthias"),m,e,o,_);A.update(f,m,S);for(let[F,J]of c)for(let k of J.all)O(k,je[F],f,m,B,G)}for(let[Q,F]of c){let J=je[Q],k=Q==="shark"||Q==="leopard";for(let Y=0;Y<F.all.length;Y++){let j=F.all[Y],$0=m>0?j.stroke:(j.phase+p*j.rate*2*h$)%(2*h$),I0=QU((m||p)*(2.9+j.rate*2.8)+j.phase);F.stroke.setX(Y,$0),F.paddle&&Bc($0,F.paddle.array.subarray(Y*4,Y*4+4)),F.headStroke&&F.headStroke.setX(Y,m>0?j.headStroke:(j.headStroke+p*j.rate*2*h$*J.headFrequency/J.frequency)%(2*h$)),F.feeding.setX(Y,eh(j,m)),F.action.setXYZW(Y,j.flex,$t(j.angular/J.turn,1),j.variation,I0),b.position.set(j.x,j.y,j.z),b.rotation.set(j.roll+.017*j.flex*$e($0),-j.heading+(k?0:.016*j.flex*QU($0)),j.pitch,"YZX"),b.scale.setScalar(j.length),b.updateMatrix(),F.mesh.setMatrixAt(Y,b.matrix)}F.mesh.instanceMatrix.needsUpdate=!0,F.stroke.needsUpdate=!0,F.paddle&&(F.paddle.needsUpdate=!0),F.headStroke&&(F.headStroke.needsUpdate=!0),F.feeding.needsUpdate=!0,F.action.needsUpdate=!0}}return K(0,0),{update:K,events:o,dispose(){A.clear();for(let{mesh:I}of c.values())t.remove(I),I.dispose(),I.geometry.dispose(),I.customDepthMaterial?.dispose(),I.material.dispose();c.clear()}}}var f8=29,L8=`
 attribute vec3 center;
 attribute float size,strength,seed,reach;
 uniform vec2 resolution,slope;
 uniform float t,vis,lamp,eyeHeight,near,ambient;
 uniform vec3 waterTint,extinction,relative,transport;
 uniform sampler2D surface;
 varying vec4 grain;
 varying vec4 frame;
 varying vec2 shape;

 // Independent, deterministic neighbours. Neither turning the head nor
 // changing the density should move an existing grain.
 vec3 random3(vec3 p){
  p=fract(p*vec3(.1031,.103,.0973));
  p+=dot(p,p.yxz+33.33);
  return fract((p.xxy+p.yzz)*p.zyx);
 }
 void main(){
  gl_Position=vec4(2.,2.,2.,1.);
  gl_PointSize=1.;
  float i=float(gl_VertexID);
  vec3 v=random3(vec3(seed*992.,i,seed*1337.));

  // Most flecks spread through the water parcel. A fraction remain on
  // short, ragged strings of mucus. There is no point fixed to the eye.
  vec3 offset=(v-.5)*reach*.48;
  if(i<4.){
   float drift=seed*83.;
   offset=vec3(cos(drift),.6*sin(drift*2.),sin(drift))*(i*.018)+(v-.5)*.011;
  }
  if(i==0.)offset=vec3(0.);
  vec3 r=center-cameraPosition+offset;
  // When the parcel is recycled at a face, its neighbours can still be
  // in view. Wrap each one separately BEFORE the radial edge fade.
  r-=2.*reach*floor(r*(.5/reach)+.5);
  vec3 p=mat3(viewMatrix)*r;
  float d2=dot(r,r);
  float z=-p.z;
  if(z<.065 || d2>reach*reach || abs(p.y)*projectionMatrix[1][1]>1.06*z
      || abs(p.x)*projectionMatrix[0][0]>1.06*z)return;
  // Oblique, crossed eddies bend each trail. Displacement is continuous
  // across frames. Inner members follow their local current most closely.
  vec3 parcel=cameraPosition+r;
  vec3 traits=random3(v*121.37);
  vec3 eddy=parcel-transport;
  vec3 direction=vec3(.61,.47,.27)*t+eddy.yzx*vec3(18.,31.,23.);
  vec3 drift=sin(direction+eddy.zxy*vec3(6.,-7.,9.))*.015;
  r+=drift;
  p=mat3(viewMatrix)*r;
  z=max(.04,-p.z);
  float aperture=eyeHeight+near*(r.y-dot(slope,r.xz))/z;
  if(aperture>-.001)return;
  float d=length(r);
  float weight=(1.-smoothstep(.65*reach,reach,d))*smoothstep(.105,.38,z)
               *(1.-smoothstep(-.008,-.001,aperture));
  // Coarse flecks remain resolvable farther from the mask. Size is the
  // physical diameter (m), independent of camera range and zoom.
  float variety=traits.x;
  float diameter=i==0.?size:.00037+.00178*variety*variety+.00068*traits.y;
  if(i>0.&&i<=3.)diameter*=1.23;
  float lens=.5*resolution.y*projectionMatrix[1][1];
  float solid=diameter*lens/z;
  float defocus=.00256*lens*max(0.,1./z-.88);
  vec3 surge=mat3(viewMatrix)*relative;
  vec2 screen=surge.xy+p.xy*surge.z/z;
  float exposure=min(1.85,length(screen)*lens*.006/z);
  float width=sqrt(solid*solid+defocus*defocus+5.83+1.92*traits.z)+.68*exposure;
  float focus=solid/width;
  float beam=lamp*smoothstep(.88,.991,z/max(d,.1))/(1.+d*d*.19);
  float sun=max(0.,dot(r,vec3(.3375,.8882,-.3108))/d);
  float depth=min(0.,cameraPosition.y+r.y);
  // Mostly pale translucent material with tea-brown, olive and charcoal
  // inclusions, and a smaller population of strongly scattering grains.
  float pigment=traits.z;
  float close=1.-smoothstep(.95,2.65,d);
  vec3 organic=mix(vec3(.021,.019,.008),vec3(.38,.237,.063),pow(traits.y,2.5));
  vec3 mineral=mix(vec3(.69,.52,.36),vec3(1.,.96,.73),traits.y);
  vec3 pale=mix(vec3(.31,.39,.32),vec3(.81,.83,.72),traits.y);
  vec3 body=pigment<.25?organic:pigment<.66?pale:mineral;
  // Nearby plant fragments retain some amber and olive before the
  // intervening water absorbs the long wavelengths.
  if(pigment<.39){
   vec3 chip=pigment<.26?organic:mix(vec3(.27,.18,.058),vec3(.89,.57,.21),traits.y);
   body=mix(body,chip,close);
  }
  float phase=seed*551.+traits.y*9.+sin(direction.x)*.42;
  float tilt=phase+t*(.07+.32*traits.z);
  float face=.5+.5*sin(tilt);
  // A sunlit patch lights many flecks together. Only a small fraction
  // ever flash silver at a favourable orientation.
  vec2 sky=(parcel.xz+vec2(-.38,.35)*parcel.y)*.104+vec2(.013,-.008)*t;
  vec2 light=texture2D(surface,sky).gb;
  float shaft=smoothstep(.24,.76,.67*light.x+.33*light.y);
  float scatter=ambient*(.84+.91*shaft+1.26*pow(sun,4.));
  vec3 lightColor=exp(depth*vec3(.102,.027,.022));
  vec3 radiance=body*scatter*lightColor;
  radiance+=lightColor*.62*pow(face,13.)*shaft*step(.74,pigment);
  radiance+=beam*(body+.14);
  vec3 tr=exp(-extinction*d/vis);
  vec3 color=mix(waterTint,radiance,tr);
  // Sunlight makes strands easier to see. Tidal transport also moves
  // dense wisps and quieter pockets across the view, on a slower clock.
  vec2 warp=texture2D(surface,eddy.yz*.061+eddy.x*vec2(.031,.059)).gb-.5;
  vec2 layerUV=eddy.xz*vec2(.051,.045)+eddy.y*vec2(.068,-.129)+warp*.17;
  vec2 strata=texture2D(surface,layerUV).gb;
  float layer=.5+.5*sin(eddy.y*4.2+eddy.z*.93+eddy.x*1.47+warp.x*4.32);
  float concentration=.51*strata.x+.16*strata.y+.33*layer;
  // Fade individual grains in and out of bent sheets, keeping their
  // colour soft even where the number of suspended grains is high.
  float load=smoothstep(.28,.65,concentration);
  float threshold=fract(traits.y*197.48);
  float filling=.09+.91*smoothstep(threshold-.16,threshold+.16,.12+load);
  if(i<4.)filling=.44+.56*load;
  float alpha=strength*weight*pow(focus,.39)*(.63+.45*face)*(1.22+.32*shaft+.48*beam);
  alpha*=filling*(.65+.49*load)*(.77+.46*traits.x);
  if(pigment<.39)alpha*=1.+.31*close;
  alpha/=1.+.22*exposure;
  alpha*=exp(-1.62*d/vis);
  if(alpha<.008)return;
  // A drifting grain turns in the world. Project the axis through the
  // view so it doesn't rotate with a roll of the mask.
  vec2 axis=(mat3(viewMatrix)*vec3(cos(phase),sin(tilt),sin(phase))).xy;
  axis=axis*.57+screen*2.13;
  axis=dot(axis,axis)>.0001?normalize(axis):vec2(1.,0.);
  grain=vec4(color,alpha);
  frame=vec4(axis,z,min(1.,focus+.22*exposure));
  shape=vec2(variety,pigment);
  gl_Position=projectionMatrix*vec4(p,1.);
  gl_PointSize=clamp(width,1.,17.);
 }`,F8=`
 uniform sampler2D depthMap,waveDepth;
 uniform vec2 resolution;
 uniform float near,far,wetGain;
 varying vec4 grain;
 varying vec4 frame;
 varying vec2 shape;
 void main(){
  vec2 q=gl_PointCoord*2.-1.;
  q.y=-q.y;
  float f=frame.w,seed=shape.x;
  vec2 u=vec2(dot(q,vec2(-frame.y,frame.x)),dot(q,frame.xy));
  // Compact flecks, thin slivers and translucent uneven clumps. Features
  // below a pixel gradually disappear into their antialiased footprint.
  u.x+=f*(u.y*u.y*.42+u.y*.22)*(shape.y-.5);
  u.x*=1.+f*(.26+1.84*seed*seed*seed);
  float radius=length(u)+f*.13*sin(6.*u.y+seed*32.)*cos(4.*u.x);
  float coverage=1.-smoothstep(.106+.43*f,1.,radius);
  if(coverage<.01)discard;
  vec2 uv=gl_FragCoord.xy/resolution;
  float z=min(texture2D(depthMap,uv).x,texture2D(waveDepth,uv).x);
  float gap=near*far/(far-z*(far-near))-frame.z;
  float alpha=grain.a*coverage*smoothstep(.0,.03,gap);
  if(alpha<.002)discard;
  vec3 color=grain.rgb*wetGain;
  gl_FragColor=vec4(color*1.21/(1.+color*.64),min(.92,alpha));
  #include <colorspace_fragment>
 }`;function Th(t,U){let e=new na;e.setAttribute("position",new F0(new Float32Array(3*f8),3));for(let a of["center","size","strength","seed","reach"])e.setAttribute(a,U.geometry.attributes[a]);e.instanceCount=0,U.material.uniforms.relative={value:new u},U.material.uniforms.transport={value:new u};let $=new EU({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:U.material.uniforms,vertexShader:L8,fragmentShader:F8}),i=new L$(e,$);return i.name="Particles carried by the current",i.layers.set(1),i.frustumCulled=!1,i.renderOrder=-1,i.onBeforeRender=U.onBeforeRender,t.add(i),i}var u8=`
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
  if(kind<.5||strength<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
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
  if(kind>3.5){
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
 }`,k8=`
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
  if(typ>3.5){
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
  gl_FragColor=vec4(color*ambient,min(.96,alpha));
  #include <colorspace_fragment>
 }`;function Hd(t,U,e){let $=new na;$.setIndex([0,1,2,2,3,0]),$.setAttribute("position",new F0([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));for(let[_,c]of Object.entries(U)){let n=new pe(c,_==="center"||_==="trajectory"?3:1);["center","size","strength","trajectory"].includes(_)&&n.setUsage(Tt),$.setAttribute(_,n)}$.instanceCount=e;let i={resolution:{value:new K0},t:{value:0},vis:{value:25},lamp:{value:0},ambient:{value:1},near:{value:.055},far:{value:110},depthMap:{value:null},waveDepth:{value:null},surface:{value:null},haze:{value:0},slope:{value:new K0},eyeHeight:{value:0},wetGain:{value:1},waterTint:{value:null},extinction:{value:null}},a=new EU({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:i,vertexShader:u8,fragmentShader:k8});a.defaultAttributeValues.trajectory=[0,0,0];let s=new Y0($,a);return s.layers.set(1),s.frustumCulled=!1,s.onBeforeRender=(_,c,n)=>{_.getDrawingBufferSize(i.resolution.value);for(let o of["depthMap","waveDepth","near","far","surface","slope","eyeHeight","waterTint","extinction","wetGain"])i[o].value=n.userData.optics[o].value},t.add(s),s}var{sin:Kt,cos:A$,abs:Kc,max:Ti,min:nd,exp:od}=Math,bh=1680,Ih=1400,rd=(t,U)=>t>U||t<-U?t-2*U*Math.floor((t+U)/(2*U)):t,C8=wU.reduce((t,U)=>t+U.a,0);function dd(t,U,e,$,i){let a=t[U]*(1-e)+t[U+1]*e,s=t[U+7]*(1-e)+t[U+8]*e,_=t[U+49]*(1-e)+t[U+50]*e,c=t[U+56]*(1-e)+t[U+57]*e;return(a*(1-$)+s*$)*(1-i)+(_*(1-$)+c*$)*i}function Ph(t,U,e=(a,s)=>ha(U,a,s),$,i){let a=lU(841),s=V0(U.particles??1,0,2),_=Math.round(1920*s),c=_+Math.round(2950*s),n=c+Math.round(2550*s),o=5*n,d=o+Ih,H=d+bh,r=new Float32Array(H*3),h=new Float32Array(H),T=new Float32Array(H),A=new Float32Array(H),l=new Float32Array(H),P=new Float32Array(H),D=new Float32Array(H),b=new Float32Array(H),m=new Float32Array(H),O=new Float32Array(H),K=new Float32Array(H),I=new Float32Array(343),p=new Float32Array(343),B=new Float32Array(343),S=new Float32Array(H),G=new Float32Array(H),X=new Float32Array(o),f,Q=0;function F(){let U0=V0(U.particleDensity??1,0,5);f!==U0&&(f=U0,Q=Math.round(U0*n),T.set(X.subarray(0,Q)),T.fill(0,Q,o),k.geometry.instanceCount=Q)}for(let U0=0;U0<H;U0++){let g=l[U0]=a();if(U0<o){let E=U0<3?0:.61803398875*U0%1*n,w=P[U0]=E<_?1.55:E<c?3.75:8.25,c0=U0*3;r[c0]=U.spawn.x+w*(2*a()-1),r[c0+1]=-U.spawn.depth+w*(2*a()-1),r[c0+2]=U.spawn.z+w*(2*a()-1),h[U0]=83e-5+.00155*a()+.00277*a()**6,X[U0]=.41+.48*a()**2}else U0<d?(A[U0]=U0%5===0?2:3,P[U0]=10):(A[U0]=1,P[U0]=8,b[U0]=.0011+.005*g*g+.012*g**8)}let J=Hd(t,{center:r,size:h,strength:T,kind:A,seed:l,reach:P},H),k=Th(t,J);F();let Y=J.material.uniforms,j=0,$0=0,I0=0,S0=0,N=0,e0=null;return(U0,g,E,w,c0,o0,h0,A0=!1)=>{let C=E.eyeY??-E.depth,k0=o0&&!E.explore,_0=E.bodyYaw??E.yaw,m0=E.bodyPitch??E.pitch,P0=Kt(_0),C0=-A$(_0),B0=k0&&E.kick||0,L=E.x-P0*1.23*A$(m0),R=E.z-C0*1.23*A$(m0),V=-E.depth-.14-1.23*Kt(m0),a0=k0&&E.speed||0;F(),Y.t.value=g,Y.vis.value=o$(U,E.depth),Y.lamp.value=A0?1:0;let s0=Y.transport.value,z=Y.relative.value;z.set(w.x-(E.vx||0),(w.y||0)+(E.vd||0),w.z-(E.vz||0)),E.explore?(e0&&U0>0&&(z.x-=(E.x-e0.x)/U0,z.y-=(C-e0.y)/U0,z.z-=(E.z-e0.z)/U0),e0??(e0=new u),e0.set(E.x,C,E.z)):e0=null,Y.ambient.value=od(-E.depth*.045)*(1-.46*We(U)),J.visible=C<WU(U,E.x,E.z,g)+.12,k.visible=J.visible&&Q>0;let R0=k0&&E.submerged!==!1&&E.exhale||0,T0=k0&&E.ventRate||0;for(j+=U0*(R0+T0)*396;j>=1;){j--;let t0=d+I0++%bh,L0=3*t0,M=a()*(R0+T0)<T0,n0=M||a()<.5+.28*Kt(g*12.8+.7*Kt(g*5))?-1:1,Z=Kt(22*g+n0*2.1+A$(g*9.7)),i0=M?_0:E.yaw,H0=M?-.15:.127+.062*a()+.022*Z,d0=n0*(M?.25:.079+.046*a()),E0=Kt(i0),$U=-A$(i0);r[L0]=E.x+E0*H0-$U*d0,r[L0+1]=C-(M?.18:.105)+.028*(a()-.5),r[L0+2]=E.z+$U*H0+E0*d0;let aU=n0*(.18+.28*a()+.115*Z),j0=.17*A$(12.1*g-n0)-.037;m[t0]=-$U*aU+.38*E.vx+E0*j0,K[t0]=E0*aU+.38*E.vz+$U*j0,O[t0]=.1+a()*.21+.065*Z,G[t0]=E.depth,D[t0]=.001}if(B0>.005&&E.clearance<3.4){let t0=(E.kickPhase??0)<.5?-1:1,L0=L-C0*.19*t0,M=R+P0*.19*t0,n0=-e(L0,M),Z=V-n0,i0=i?i(L0,M):+(Dt(U,L0,M)+n0<.2);if(Z<1.34&&Z>-.55&&i0>0){let H0=V0((1.34-Z)/.98,0,1);for(U0>0&&$?.(L0,M,-P0,-C0,B0*H0,U0),$0+=U0*410*B0*H0*i0;$0>=1;){$0--;let d0=o+S0++%Ih,E0=3*d0,$U=l[d0],aU=L0+.48*(a()-.5),j0=M+.48*(a()-.5);if(S[d0]=-e(aU,j0),Kc(S[d0]-n0)>.29){D[d0]=T[d0]=0;continue}r[E0]=aU,r[E0+1]=S[d0]+.025+.055*a(),r[E0+2]=j0;let OU=(a()-.5)*1.37+t0*.18,GU=(.13+.76*a())*H0;m[d0]=-P0*GU-C0*OU,K[d0]=-C0*GU+P0*OU,O[d0]=(.44+1.04*$U)*(.65+.35*B0)*H0,D[d0]=.001}}}let D0=0,Z0=Math.round(E.x*.25)*4,r0=Math.round(C*.25)*4,G0=Math.round(E.z*.25)*4;if(U0>0){let t0=0;for(let L0=-12;L0<=12;L0+=4)for(let M=-12;M<=12;M+=4)for(let n0=-12;n0<=12;n0+=4){let Z=Bt(U,Z0+n0,G0+L0,Ti(0,-r0-M),g);I[t0]=Z.x,p[t0]=Z.y||0,B[t0++]=Z.z}}let X0=-C8*n$(U),u0=od(-2.7*U0),p0=N++%9,w0=(E.kickPhase??0)<.5?1:-1;for(let t0=0;t0<H;t0++){if(t0===Q&&Q<o&&(t0=o),t0>=o&&!D[t0])continue;let L0=t0*3,M=l[t0],n0=r[L0],Z=r[L0+1],i0=r[L0+2],H0=w.x,d0=w.y||0,E0=w.z;if(P[t0]>2){let aU=V0(3+(n0-Z0)*.25,0,5.9999),j0=V0(3+(Z-r0)*.25,0,5.9999),OU=V0(3+(i0-G0)*.25,0,5.9999),GU=aU|0,Ge=j0|0,Rt=OU|0,VU=GU+Ge*7+Rt*49,Ce=aU-GU,b0=j0-Ge,nU=OU-Rt;H0=dd(I,VU,Ce,b0,nU),d0=dd(p,VU,Ce,b0,nU),E0=dd(B,VU,Ce,b0,nU)}if(t0<o){let aU=n0-s0.x,j0=Z-s0.y,OU=i0-s0.z,GU=Kt(.76*g+OU*4.7+j0*2.53),Ge=Kt(.55*g+aU*3.9+OU*2.32),Rt=Kt(.71*g+j0*4.1-aU*4.26),VU=12e-5+.00158*M*M,Ce=P[t0];if((a0>.04||B0>.02)&&Kc(Z-C)<2.3&&Kc(n0-E.x)<2.5&&Kc(i0-E.z)<2.5){let b0=n0-E.x,nU=Z-C+.25,rU=i0-E.z,mU=Ti(0,1-(b0*b0+nU*nU+rU*rU)/.84)*a0*4*U0,fU=n0-L,kU=Z-V,qU=i0-R,be=Ti(0,1-(fU*fU+kU*kU+qU*qU)/1.08)*B0*3.7*U0;m[t0]+=mU*b0+be*(fU-P0*.82+C0*kU*w0),O[t0]+=mU*nU+be*(kU-.34+(P0*qU-C0*fU)*w0),K[t0]+=mU*rU+be*(qU-C0*.82-P0*kU*w0)}m[t0]*=u0,O[t0]*=u0,K[t0]*=u0,r[L0]=E.x+rd(n0-E.x+U0*(H0+.009*GU+m[t0]),Ce),r[L0+1]=C+rd(Z-C+U0*(d0+.007*Ge-VU+O[t0]),Ce),r[L0+2]=E.z+rd(i0-E.z+U0*(E0+.01*Rt+K[t0]),Ce);continue}let $U=D[t0]+=U0;if(A[t0]===1){let aU=$U*(6+5*M)+t0,j0=.037+.099*M*M;r[L0]+=U0*(H0+m[t0]+j0*Kt(aU)),r[L0+2]+=U0*(E0+K[t0]+j0*A$(aU*.87)),r[L0+1]+=U0*(d0+O[t0]+.187+.199*M+.047*A$(aU*.39)),m[t0]*=u0,K[t0]*=u0,O[t0]*=u0,h[t0]=b[t0]*Math.cbrt((10+G[t0])/(10+Ti(0,-Z))),T[t0]=V0(1.2-$U*.163,0,.94),r[L0+1]>=X0&&r[L0+1]>=WU(U,r[L0],r[L0+2],g)&&(T[t0]=0)}else{let aU=A[t0]===2,j0=aU?.029+.049*M:.071+.166*M,OU=od(-U0*(aU?.98:1.62));r[L0]+=U0*(H0+m[t0]+.077*Kt($U*1.4+t0)),r[L0+2]+=U0*(E0+K[t0]+.074*A$($U*1.7+t0)),r[L0+1]+=U0*(O[t0]-j0),m[t0]*=OU,O[t0]*=OU,K[t0]*=OU,t0%9===p0&&(S[t0]=-e(r[L0],r[L0+2]));let GU=V0((r[L0+1]-S[t0])/.085,0,1);if(aU){h[t0]=(.26+.73*M)*nd(1.68,.21+$U*.86),T[t0]=GU*.29*Ti(0,1-$U/14)**1.5;let Ge=(E.x-n0)**2+(C-Z)**2+(E.z-i0)**2;D0+=T[t0]*Ti(0,1-Ge/2.9)*.042}else h[t0]=.0035+.009*M*M,T[t0]=GU*.79*Ti(0,1-$U/5)}T[t0]<=0&&(D[t0]=0,T[t0]=0)}for(let t0 of["center","size","strength"])J.geometry.attributes[t0].needsUpdate=!0;if(U0>0){let{x:t0,z:L0,depth:M}=U.spawn,n0=Bt(U,t0,L0,M,g);s0.x+=U0*n0.x,s0.y+=U0*n0.y,s0.z+=U0*n0.z}return Y.haze.value=nd(1,D0),nd(1,D0)}}var Ds=new u;function it(t,U,e,$,i,a){let s=2*Math.PI*i/4,_=Math.max(a-2*i,0),c=Math.PI/4;Ds.copy(U),Ds[$]=0,Ds.normalize();let n=.5*s/(s+_),o=1-Ds.angleTo(t)/c;return Math.sign(Ds[e])===1?o*n:_/(s+_)+n+n*(1-o)}var mc=class extends ht{constructor(U=1,e=1,$=1,i=2,a=.1){if(i=i*2+1,a=Math.min(U/2,e/2,$/2,a),super(1,1,1,i,i,i),i===1)return;let s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;let _=new u,c=new u,n=new u(U,e,$).divideScalar(2).subScalar(a),o=this.attributes.position.array,d=this.attributes.normal.array,H=this.attributes.uv.array,r=o.length/6,h=new u,T=.5/i;for(let A=0,l=0;A<o.length;A+=3,l+=2)switch(_.fromArray(o,A),c.copy(_),c.x-=Math.sign(c.x)*T,c.y-=Math.sign(c.y)*T,c.z-=Math.sign(c.z)*T,c.normalize(),o[A+0]=n.x*Math.sign(_.x)+c.x*a,o[A+1]=n.y*Math.sign(_.y)+c.y*a,o[A+2]=n.z*Math.sign(_.z)+c.z*a,d[A+0]=c.x,d[A+1]=c.y,d[A+2]=c.z,Math.floor(A/r)){case 0:h.set(1,0,0),H[l+0]=it(h,c,"z","y",a,$),H[l+1]=1-it(h,c,"y","z",a,e);break;case 1:h.set(-1,0,0),H[l+0]=1-it(h,c,"z","y",a,$),H[l+1]=1-it(h,c,"y","z",a,e);break;case 2:h.set(0,1,0),H[l+0]=1-it(h,c,"x","z",a,U),H[l+1]=it(h,c,"z","x",a,$);break;case 3:h.set(0,-1,0),H[l+0]=1-it(h,c,"x","z",a,U),H[l+1]=1-it(h,c,"z","x",a,$);break;case 4:h.set(0,0,1),H[l+0]=1-it(h,c,"x","y",a,U),H[l+1]=1-it(h,c,"y","x",a,e);break;case 5:h.set(0,0,-1),H[l+0]=it(h,c,"x","y",a,U),H[l+1]=1-it(h,c,"y","x",a,e);break}}};function ld(){let t=new FU;t.name="North Sulawesi horizon";let U=lU(17701),e=[],$=[],i=[],{cos:a,sin:s,PI:_,exp:c}=Math,n=(h,T,A,l)=>(e.push(A*s(h),T,-A*a(h)),$.push(...l),e.length/3-1);function o(h,T,A,l,P){let D=O=>P(O)+.077*s(129*O+1.8)+.038*s(322*O)+.091*a(61*O),b=l===1?12:7,m;for(let O=0;O<=A;O++){let K=h+(T-h)*O/A,I=D(K),p=s(K*51)*a(K*13.3)+.45*a(K*97),B=l===1?74+a(K*9.1)+3.2*s(K*7.8):l===3?84.5+1.4*a(K*6.7):93+1.4*s(K*11.5),S=e.length/3;for(let F=0;F<=b;F++){let J=F/b,k=(I+.29)*J-.29,Y=B+J*(l?4.72:7.3)+p*(.7+J*.62),j=l&&F===b?U()*.26:0,$0=n(K,k+j,Y,[l,J,p]);F&&O&&i.push(m+F-1,m+F,$0,$0,$0-1,m+F-1)}if(m=S,l!==1||O%3||I<1.38||U()>.3+.24*s(K*22.4))continue;let G=B+3.93,X=(U()-.5)*.011,f=I+.18+U()*1.48,Q=n(K-96e-5,I-.63,G,[2,0,.28]);n(K+96e-5,I-.63,G,[2,0,.33]),n(K+X-67e-5,f,G,[2,0,.78]),n(K+X+67e-5,f,G,[2,0,.69]),i.push(Q,Q+1,Q+2,Q+2,Q+1,Q+3);for(let F=0;F<10;F++){let J=(.47+.6*U())/G,k=F*2*_/10,Y=.13+U()*.77,j=K+X,$0=n(j,f,G,[2,1,.57]),I0=j+a(k)*J,S0=(j+I0)*.5;n(S0,f+Y*.46+.08,G+s(k)*J*41,[2,1,U()]),n(S0,f+Y*.46-.166,G+s(k)*J*41,[2,1,U()]),n(I0,f-.46+U()*.42,G+s(k)*J*74,[2,1,.56]),i.push($0,$0+1,$0+2,$0+1,$0+2,$0+3)}}}o(-.9,2.45,570,0,h=>-.69+3.6*c(-((h-.25)**2)*3)+18.6*c(-5.2*Math.abs(h-.907)**1.66)+5.8*c(-((h-1.55)**2)*5.8)+.47*s(h*18.2)+.32*a(h*31.31)),o(-.44,1.98,810,1,h=>-.48+3.33*c(-((h-.61)**2)*3.62)+2.35*c(-((h-1.28)**2)*6.75)+.3*s(24.6*h)+.275*a(11.6*h)+.17*s(8*h)),o(-2.93,-.72,386,0,h=>-.47+6.81*c(-((h+1.58)**2)*2.8)+.647*s(10.37*h)+.45*s(19*h)),o(-2.61,-1.37,405,1,h=>-.61+3.74*c(-((h+2.1)**2)*9)+.22*s(h*19)+.21*a(18.81*h)),o(-.39,2.19,536,3,h=>-.91+5.38*c(-((h-.27)**2)*7.92)+2.44*c(-((h-.9)**2)*5.31)+6.84*c(-((h-1.42)**2)*8.17)+.56*s(19.1*h)+.35*s(28.5*h)+.77*a(10.8*h));let d=new iU;d.setAttribute("position",new F0(e,3)),d.setAttribute("shade",new F0($,3)),d.setIndex(i);let H=new EU({side:TU,uniforms:{storm:{value:0}},vertexShader:`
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
  `}),r=new Y0(d,H);return r.onBeforeRender=(h,T,A)=>{H.uniforms.storm.value=A.userData.optics?.storm.value||0},r.frustumCulled=!1,t.add(r),t}var Sc={x:-.409,z:-2.435},{PI:le,sin:Mt,cos:Os}=Math,at=(t,U,e)=>new u(t,U,e),Ke=14802894,Ks=10332579,KU=11384245,vU=1647658,ue=2503225,ps=1922677,ms=1587538,bi=14636838,E$=15774516,V$=11903356,W$=10976083;function Rc(){let t=[],U=[],e=[],$=[],i=[],a=at(0,0,0),s=at(0,0,0),_=new f0,c=new HU,n=new z0,o=new ht,d=at(0,1,0),H=new Map;function r(O,K,I,p){t.push(O.x,O.y,O.z),U.push(K.x,K.y,K.z),e.push(I.r,I.g,I.b),$.push(p)}function h(O,K,I=0,p=[0,0,0],B=[1,1,1],S){c.position.fromArray(p),c.scale.fromArray(B),S?.isQuaternion?c.quaternion.copy(S):c.rotation.set(...S||[0,0,0]),c.updateMatrix(),n.getNormalMatrix(c.matrix);let G=$.length,X=O.attributes;_.set(K);for(let f=0;f<X.position.count;f++)a.fromBufferAttribute(X.position,f).applyMatrix4(c.matrix),s.fromBufferAttribute(X.normal,f).applyNormalMatrix(n),r(a,s,_,I);if(O.index)for(let f of O.index.array)i.push(f+G);else for(let f=0;f<X.position.count;f++)i.push(f+G)}function T(O,K,I,p,B,S=0){let G=$.length,X=at(...O),f=at(...K),Q=at(...I),F=at(...p);e$.getNormal(X,f,Q,s),_.set(B);for(let J of[X,f,Q,F])r(J,s,_,S);i.push(G,G+1,G+2,G+2,G+3,G)}function A(O,K,I,p=0,B=0,S){B?h(new mc(...K,1,B),I,p,O,[1,1,1],S):h(o,I,p,O,K,S)}function l(O,K,I,p=KU,B=2,S=10,G=I){let X=at(...K).sub(at(...O)),f=X.length();if(f<1e-4)return;H.has(S)||H.set(S,new _i(1,1,1,S));let Q=I===G?H.get(S):new _i(G/I,1,1,S);h(Q,p,B,at(...O).lerp(at(...K),.5).toArray(),[I,f,I],new ie().setFromUnitVectors(d,X.normalize()))}function P(O,K,I=KU,p=2,B=4,S=8){let G=new cs(O.map(X=>at(...X)));h(new q_(G,B*(O.length-1),K,S),I,p)}function D(O,K,I,p=KU,B=2,S=[0,0,0],G=32){h(new ni(K,I,8,G),p,B,O,[1,1,1],S)}function b(O,K,I,p=0){h(new ia(1,16,10),I,p,O,K)}function m(){let O=new iU;for(let[K,I]of Object.entries({position:t,normal:U,color:e,finish:$}))O.setAttribute(K,new F0(I,K==="finish"?1:3));return O.setIndex(i),O}return{add:h,quad:T,box:A,rod:l,tube:P,ring:D,ball:b,geometry:m}}var Bs=[[-5.6,.05],[-5.15,.55],[-4.6,.96],[-3.9,1.27],[-3.1,1.46],[-2.15,1.55],[-1.8,1.55],[.45,1.55],[1.85,1.55],[2.48,1.55],[3.4,1.55],[3.8,1.55],[4.2,1.52]];function J8({quad:t,box:U,rod:e,ring:$,tube:i},a){let s=[[-.57,.01,2370867],[-.37,.64,2504510],[-.22,.84,3488832],[-.06,.9,1521998],[.1,.94,ps],[.145,.951,Ke],[.56,.992,ps],[.625,.996,Ke],[.72,1]];for(let _=1;_<Bs.length;_++){let[c,n]=Bs[_-1],[o,d]=Bs[_];t([-n,.72,c],[-d,.72,o],[d,.72,o],[n,.72,c],_<6?Ke:4274482),t([-n*.01,-.57,c],[n*.01,-.57,c],[d*.01,-.57,o],[-d*.01,-.57,o],2370867);for(let H of[-1,1]){for(let b=1;b<s.length;b++){let[m,O,K]=s[b-1],[I,p]=s[b];t([H*n*O,m,c],[H*d*O,m,o],[H*d*p,I,o],[H*n*p,I,c],K)}let r=H*n,h=H*d;if(e([r,.675,c],[h,.675,o],.029,ue,3),_===10&&H===1)continue;let T=b=>1.18+Math.max(0,-b-2)*.105,A=T(c),l=T(o),P=H*Math.max(0,n-.18),D=H*Math.max(0,d-.18);t([r,.72,c],[h,.72,o],[h,l,o],[r,A,c],Ke),t([P,.72,c],[D,.72,o],[D,l,o],[P,A,c],Ks),t([r,A,c],[h,l,o],[D,l,o],[P,A,c],W$,1),_===11&&H===1&&t([r,.72,c],[r,A,c],[P,A,c],[P,.72,c],Ke),_===9&&H===1&&t([h,.72,o],[h,l,o],[D,l,o],[D,.72,o],Ke),e([r,A-.04,c],[h,l-.04,o],.035,ps,0),e([r,A-.155,c],[h,l-.155,o],.017,3376524,0),e([P,A,c],[D,l,o],.025,W$,1),c>=-2.15&&(e([r,1.16,c],[h,1.16,o],.033,vU,3),U([H*1.342,.921,c+.085],[.066,.4,.058],Ke,0,.011))}}for(let[_,c]of[Bs[0],Bs.at(-1)])for(let n=1;n<s.length;n++){let[o,d,H]=s[n-1],[r,h]=s[n];t([-c*d,o,_],[c*d,o,_],[c*h,r,_],[-c*h,r,_],H)}U([0,1.095,-5.61],[.105,.827,.069],ps,0,.023),U([0,.95,4.125],[3.03,.46,.15],Ke,0,.024),U([0,1.188,4.125],[3.04,.045,.17],W$,1,.016),U([0,.782,3.97],[2.76,.145,.24],Ks,0,.022);for(let _=-10;_<=10;_++){let c=.128*_,n=-1.7+4.85*a();for(let[o,d]of[[-2.15,n],[n,4.06]]){let H=new f0(W$).multiplyScalar(.78+a()*.41);U([c,.713,(o+d)/2],[.124,.023,d-o-.005],H,1,.003);for(let r of[o+.054,d-.054])e([c,.724,r],[c,.7252,r],.0075,4797993,0,7)}}for(let _ of[-.93,1.91]){U([0,.727,_],[.76,.006,.57],vU,3);for(let c=-2;c<=2;c++)U([c*.146,.731,_],[.142,.007,.545],11042905,1);for(let c of[-.263,.263])U([c,.738,_],[.068,.013,.119],KU,2,.004),e([c,.744,_-.044],[c,.744,_+.044],.016,vU,3),$([c,.747,_],.021,.004,KU,2,[le/2,0,0],12)}for(let _ of[-1,1])for(let c of[-2.65,-1.29,.52,2.17,3.8]){if(_===1&&c===.52)continue;let n=1.437*_,o=c<-2.15?1.246:1.184;U([n,o,c],[.096,.016,.223],KU,2,.005);for(let d of[-1,1])e([n,o,c+d*.05],[n,o+.064,c+d*.072],.014);e([n,o+.064,c-.15],[n,o+.064,c+.15],.016)}for(let _=0;_<8;_++)$([-.34,.75+_*.012,-3.88],.235+_%3*.037,.016,V$,4,[le/2,0,0]);i([[-.5,.846,-3.71],[-.57,.85,-4],[-.47,.766,-4.3],[-.18,.805,-4.5],[0,1.58,-5.55],[0,.48,-5.76]],.016,V$,4)}function g8({box:t,tube:U,rod:e,ring:$}){t([1.365,1.181,1.15],[.37,.064,1.4],W$,1,.016),t([1.365,1.22,1.15],[.37,.04,1.4],1923164,3,.017);for(let i of[.48,1.82])t([1.365,1.221,i],[.374,.042,.056],E$,3,.006);for(let i of[.57,1.73])U([[1.315,.77,i],[1.22,.895,i],[1.215,1.02,i],[1.215,1.153,i]],.015),e([1.186,1.15,i],[1.19,1.15,i],.012);t([1.3,.725,2.94],[.5,.016,.915],vU,3,.007);for(let i of[2.515,3.365])t([1.3,.737,i],[.5,.011,.049],E$,3,.004);for(let i=0;i<6;i++)t([1.12+i*.075,.737,2.94],[.026,.009,.76],4674386,3,.003);for(let i of[-1,1]){let a=2.94+i*.366;e([1.77,-1.11,a],[1.77,1.472,a],.025,KU,2,16);for(let s of[.31,.67])e([1.47,s,a],[1.77,s,a],.022);U([[1.77,1.47,a],[1.75,1.565,a],[1.65,1.619,a],[1.51,1.608,a],[1.43,1.554,a],[1.403,1.466,a],[1.4,1.19,a+i*.122]],.025,KU,2,5,12);for(let s of[.709,1.146])e([1.77,s,a],[1.77,s+.049,a],.032,KU),e([1.74,s+.023,a],[1.805,s+.023,a],.013,KU,2,6);e([1.77,1.194,a],[1.77,1.46,a],.027,E$,3,16);for(let s=0;s<10;s++)$([1.77,1.207+.025*s,a],.024,.004,9857332,3,[le/2,0,0],12)}for(let i=0;i<7;i++){let a=.688-i*.287;t([1.77,a,2.94],[.141,.05,.736],KU,2,.01);for(let s of[1.73,1.77,1.81])t([s,a+.026,2.94],[.028,.012,.638],vU,3,.005);t([1.842,a,2.94],[.011,.045,.513],i%2===0?E$:ue,3)}}function Q8({box:t,rod:U,ball:e,quad:$}){for(let i of[-.56,.56]){t([i,1.1,4.25],[.342,.21,.36],ue,3,.037),t([i,1.17,4.52],[.62,.674,.686],3556688,5,.153),t([i,1.098,4.52],[.635,.116,.7],ms,0,.05),t([i,1.058,4.52],[.64,.028,.704],10396576,2,.013);for(let a=0;a<5;a++)t([i,1.237+.032*a,4.184],[.27,.012,.023],vU,3);U([i,.89,4.51],[i,-.56,4.53],.19,3490123,0,14,.088),t([i,-.28,4.59],[.29,.025,.49],3030084,0,.012),e([i,-.61,4.56],[.083,.094,.24],3359821,5),U([i,-.61,4.67],[i,-.61,4.821],.059,KU);for(let a=0;a<3;a++){let s=(_,c,n)=>[i+_*Mt(2*le*a/3+c),-.61+_*Os(2*le*a/3+c),n];$(s(.04,0,4.75),s(.24,.1,4.71),s(.23,.75,4.8),s(.04,.67,4.8),KU,2)}}}function M8({rod:t,box:U,ball:e,tube:$,ring:i},a){for(let s of[-1,1]){let c=s===1?.206:2.42,n=1.204*s;U([n,.889,(-1.93+c)*.5],[.31,.299,c- -1.93],Ks,0,.021),U([n,1.042,(-1.93+c)*.5],[.321,.044,c- -1.93+.02],W$,1,.009),U([n,1.067,(-1.93+c)*.5],[.293,.013,c- -1.93-.065],ue,3);for(let d of[-1.93+.08,c-.08])t([s*1.318,1.046,d],[s*1.318,1.58,d],.016),t([s*1.059,.872,d],[s*1.02,.872,d],.011);t([1.318*s,1.58,-1.93+.08],[1.318*s,1.58,c-.08],.017);let o=s===1?4:5;for(let d=0;d<o;d++){let H=1.226*s,r=-1.68+d*.466,h=new f0(11383988).multiplyScalar(.8+.18*a()),T=(P,D,b,m,O=2,K=b)=>t([H,P,r],[H,P+D,r],b,m,O,20,K);T(1.067,.08,.106,vU,3),T(1.12,.517,.092,h,5),e([H,1.633,r],[.092,.085,.092],h,5),T(1.613,.031,.094,d%3===1?E$:5672826,0),T(1.709,.019,.041,KU),T(1.711,.087,.02,KU),t([H,1.774,r],[H,1.774,r+.08],.016,KU),t([H,1.774,r+.046],[H,1.774,r+.086],.034,ue,3),t([H,1.774,r+.086],[H,1.774,r+.089],.014,KU);for(let P of[1.277,1.52])T(P,.034,.095,vU,3),U([H-s*.09,P+.017,r],[.018,.041,.065],KU,2,.004);if(d===0&&s===1||d===2||d===4)continue;let A=d===1?1864824:bi;t([H+.02*s,1.774,r],[H-.106*s,1.774,r],.026,KU),U([1.102*s,1.386,r],[.083,.44,.282],vU,3,.038),U([1.047*s,1.368,r],[.033,.391,.13],ue,4,.013);for(let P=0;P<8;P++)U([1.029*s,1.238+P*.035,r],[.013,.008,.098],vU,3);for(let P of[-1,1]){let D=r+.155*P;U([1.155*s,1.354,D],[.196,.377,.088],ue,3,.034),$([[1.174*s,1.601,D],[1.124*s,1.665,D],[1.058*s,1.63,D],[1.05*s,1.424,r+.14*P]],.026,vU,3),U([1.047*s,1.33,D],[.028,.106,.063],A,4,.007),U([1.044*s,1.311,D],[.039,.029,.061],KU,2,.006)}for(let P of[-1,1]){let D=P===1?1.79:1.752;$([[1.12*s,D,r],[1.089*s,D+.023,r+.136*P],[1.076*s,1.62,r+.21*P],[1.081*s,1.124,r+.208*P],[1.056*s,1.11,r+.152*P],[1.069*s,1.25,r+.098*P]],.008,P===1?E$:vU,3),t([1.105*s,1.25,r+.098*P],[1.034*s,1.25,r+.098*P],.039,ue,3,16),t([1.034*s,1.25,r+.098*P],[1.03*s,1.25,r+.098*P],.028,P===1?E$:KU,2,16)}let l=r+.086*s;$([[1.166*s,1.531,l],[1.131*s,1.67,l],[1.067*s,1.631,l],[1.049*s,1.477,l]],.016,vU,3);for(let P=0;P<13;P++){let D=1.455+.011*P,b=1.048+P*79e-5;t([s*b,D,l],[s*b,D+.007,l],.02,4211784,3,8)}U([1.05*s,1.431,l],[.035,.071,.051],ue,3,.008),t([s*1.036,1.415,l],[s*1.026,1.415,l],.011,bi,3)}}U([-1.213,1.21,.967],[.32,.29,.51],bi,0,.039),U([-1.213,1.316,.967],[.328,.02,.52],vU,3,.01);for(let s of[.814,1.12])U([-1.036,1.307,s],[.027,.063,.066],ue,3,.008);U([-1.047,1.206,.967],[.01,.146,.047],Ke),U([-1.045,1.206,.967],[.011,.047,.146],Ke);for(let s=0;s<6;s++)i([-1.215,1.082+s*.021,1.925],.115+.022*Mt(s*1.7),.011,V$,4,[le/2,0,0],20);$([[-1.313,1.19,1.96],[-1.263,1.17,2.196],[-1.257,1.188,2.27],[-1.473,1.268,2.28],[-1.554,1.2,2.23],[-1.589,.64,2.27]],.012,V$,4);for(let s of[-1.51,.26,2.27]){let c=.62+.036*a();$([[-1.44,1.242,s],[-1.58,1.21,s],[-1.655,c+.25,s]],.011,V$,4),t([-1.655,c-.19,s],[-1.655,c+.19,s],.106,Ke,3,16);for(let n of[-1,1])e([-1.655,c+.179*n,s],[.107,.109,.107],ps,3),i([-1.655,c+.247*n,s],.039,.014,ms,3,[0,le/2,0])}}function E8({box:t,quad:U,rod:e,ring:$,tube:i,ball:a}){t([0,1.13,-2.723],[1.33,.82,.835],Ke,0,.05),t([0,1.17,-2.29],[1.16,.411,.045],W$,1,.015),t([0,1.53,-2.685],[1.393,.128,.871],W$,1,.041),t([0,1.48,-2.234],[1.338,.062,.056],ms,0,.011),t([0,1.17,-2.265],[.008,.4,.008],vU,3);for(let s of[-1,1]){let _=s*.087;$([_,1.26,-2.258],.022,.005,KU,2,[0,0,0],14),e([_,1.26,-2.264],[_,1.26,-2.251],.016,vU,3),e([_-.014,1.26,-2.248],[_+.014,1.26,-2.248],.004);for(let c of[1.053,1.294])t([s*.546,c,-2.255],[.072,.026,.018],KU,2,.004);for(let c=0;c<6;c++)t([s*.314,1.109+.028*c,-2.266],[.277,.012,.009],3680284,3,.004)}for(let s of[-.56,.56]){e([s,1.49,-2.185],[s,1.49,-2.23],.017),t([s*.71,1.655,-2.71],[.255,.12,.135],vU,3,.017),t([s*.71,1.66,-2.64],[.205,.073,.009],5011322,2);for(let _=0;_<5;_++){let c=s*.71+(_-2)*.038;t([c,1.608,-2.636],[.019,.012,.011],_===4?bi:Ks,3,.003);let n=.018+.024*(.5+.5*Mt(_*3.85+s));t([c,1.632+n*.5,-2.634],[.018,n,.005],10861226,0)}}for(let s of[-.67,.67])e([s,1.53,-3.1],[s,2.23,-2.832],.023),e([s,2.23,-2.832],[s,1.58,-2.385],.015);e([-.67,2.23,-2.832],[.67,2.23,-2.832],.022),U([-.654,1.59,-3.07],[-.654,2.22,-2.836],[.654,2.22,-2.836],[.654,1.59,-3.07],7577257,6),e([-.181,1.59,-3.063],[-.181,2.22,-2.83],.01),e([0,1.59,-2.81],[0,1.631,-2.81],.078,ue,3),a([0,1.625,-2.81],[.067,.056,.067],ms,2),$([0,1.644,-2.81],.067,.006,KU,2,[le/2,0,0]),e([0,1.566,-2.56],[0,1.721,-2.295],.049);for(let s=0;s<5;s++){let _=2*le*s/5;e([0,1.721,-2.295],[.203*Os(_),1.721+.174*Mt(_),-2.295-.105*Mt(_)],.011)}$([0,1.721,-2.295],.201,.022,ue,3,[-.542,0,0]),a([0,1.72,-2.295],[.062,.062,.062],KU,2),i([[.42,1.54,-2.39],[.425,1.67,-2.385],[.425,1.726,-2.33]],.011),a([.425,1.726,-2.33],[.043,.036,.049],ue,3)}function W8({add:t,box:U,rod:e,tube:$,ring:i,quad:a}){let s=[-2.96,-1.59,-.15,2.216,3.696];for(let r of s){let T=r>0?1.004:1.41;for(let A of[-1,1]){let l=A===-1?-1.402:T,P=(r<-2.5?1.316:1.41)*A;e([P,r<-2.5?1.274:1.186,r],[l,2.991-.078*l*l,r],.021),e([P,r<-2.5?1.27:1.18,r],[P+(l-P)*.156,r<-2.5?1.517:1.437,r],.029),e([l+(P-l)*.178,2.547,r],[l-A*.423,2.991-.079*(l-A*.423)**2,r],.015);for(let D of[-1,1]){if(r===s.at(-1)&&D===1||r===s[0]&&D===-1)continue;let b=r===-.15&&D===1&&A===1?1.202:l;e([l+(P-l)*.16,2.562,r],[b,2.991-.078*b*b,r+D*.25],.014)}}$([[-1.405,2.84,r],[-.67,2.952,r],[0,2.991,r],[.61,2.963,r],[T,2.995-.079*T*T,r]],.016)}for(let r of[-1.401,0,.997]){let h=2.991-.078*r*r;e([r,h,-3.18],[r,h,3.84],.017)}e([1.41,2.839,-3.18],[1.41,2.839,-.16],.019),e([1.41,2.839,-.16],[1,2.909,.311],.019);let _=new Le(1,1,32,68),c=_.attributes.position;for(let r=0;r<c.count;r++){let h=c.getY(r)*7.22+.34,T=(c.getX(r)+.5)*(2.57+.404*Math.max(0,Math.min(1,(.297-h)*2.144)))-1.482,A=Mt(31*T+Mt(h*3))*.005+Mt(55*T+h*6)*.002-.019*(1-Os(h*4.43+.82));c.setXYZ(r,T,3.063-.084*T*T+A,h)}_.computeVertexNormals(),t(_,3171712,4);for(let r of[-1.456,1.074]){let h=3.024-.084*r*r,T=r<0?-3.26:.309;U([r,h-.046,(T+3.942)/2],[.019,.14,3.942-T],2182244,4),e([r,h-.104,T],[r,h-.104,3.93],.01,Ke,4);for(let A=T+.111;A<3.93;A+=.366)i([r-Math.sign(r)*.01,h-.058,A],.011,.003,KU,2,[0,le/2,0],9),$([[r,h-.06,A],[r-.05*Math.sign(r),h-.097,A],[r-.068*Math.sign(r),h-.017,A]],.004,V$,4,2,5)}let n=[[1.467,-3.26],[1.467,-.17],[1.074,.309]];for(let r=1;r<n.length;r++){let[h,T]=n[r-1],[A,l]=n[r],P=3.024-.084*h*h,D=3.024-.084*A*A;a([h,P-.117,T],[h,P+.024,T],[A,D+.024,l],[A,D-.117,l],2182244,4),e([h,P-.104,T],[A,D-.104,l],.01,Ke,4)}for(let r of[-1.76,-1.43,-1.1,-.77]){U([-.74,2.806,r],[.74,.151,.301],bi,4,.065);for(let h of[-1.017,-.459])U([h,2.727,r],[.068,.01,.144],Ks,4,.004);for(let h of[-.931,-.549])e([h,2.857,r],[h,2.953,r],.02,vU,4),U([h,2.8,r],[.054,.166,.301],vU,4,.02),U([h,2.72,r],[.068,.012,.084],ue,3)}let o=-1.32,d=1.978,H=2.34;$([[o,2.24,H-.072],[-1.403,2.431,2.21],[-1.402,2.492,2.239],[o,2.293,H+.072]],.012,V$,4),i([o,d,H],.273,.082,bi,3,[0,le/2,0],54);for(let r=0;r<4;r++){let h=le*r*.5+.77,T=(l,P,D=0)=>[o+D,d+P*Mt(l),H+P*Os(l)],A=new ni(.273,.084,12,6,.305);A.rotateZ(h-.1525),A.rotateY(-le*.5),t(A,Ke,4,[o,d,H]),$([T(h,.322,.036),T(h+.425,.393,.023),T(h+1.02,.415,.014),T(h+le*.5,.322,.033)],.009,V$,4)}}function V8(t,{box:U,rod:e,ring:$}){let{x:i,z:a}=Sc,s=.72,_=.282,c=.318,n=1.716,o=Mt(s),d=Os(s),H=[-le/2+s,0,0],r=(b,m,O)=>[i+b,n+m*o+O*d,a-m*d+O*o];for(let b of[-1,1]){let m=.113*b;e([i+m,1.594,a-.096],r(m,.079,-.021),.006),e([i+m,1.597,a-.096],r(m,-.152,-.018),.005)}U(r(0,0,-.018),[_+.009,c+.011,.008],ms,3,.003,H),U(r(0,0,0),[_,c,.031],16050637,0,.004,H),U(r(0,0,.017),[_+.008,c+.01,.006],E$,0,.002,H),U(r(.144,-.104,.01),[.023,.049,.002],bi,0,0,H);for(let b=-5;b<=5;b++)$(r(-.141,b*.028,0),.027,.003,KU,2,[s,0,0],12);if(typeof document>"u")return;let h=document.createElement("canvas");h.width=512,h.height=588;let T=h.getContext("2d");T.fillStyle="#f6bf4e",T.fillRect(0,0,512,588),T.fillStyle="#053741",T.textAlign="center",T.font="bold 34px Arial",T.fillText("B U N A K E N",256,75),T.font="bold 84px Georgia",T.fillText("Reef fish",256,175),T.font="bold 31px Arial",T.fillText("FIELD GUIDE",256,544);let A=new Path2D("M -162 1 Q -110 -54 -50 -54 L -24 -80 L 30 -52 L 28 -40 Q 60 -32 101 -10 L 160 -50 Q 132 2 158 46 L 99 10 Q 54 19 20 39 L 23 55 L -42 47 Q -132 40 -162 1 Z");for(let[b,m,O]of[[253,305,1.17],[195,430,.56],[373,410,.34]]){T.save(),T.translate(b,m),T.scale(O,O),T.fillStyle="#084255",T.fill(A),T.clip(A),T.fillStyle="#faf0cc",T.beginPath(),T.arc(-110,-8,8,0,le*2),T.fill();for(let K of[-80,-14,60])T.beginPath(),T.moveTo(K,-70),T.quadraticCurveTo(K+32,-11,K+6,65),T.lineWidth=16,T.strokeStyle="#faf0cc",T.stroke();T.restore()}let l=new M_(h);l.colorSpace=gU,l.anisotropy=4;let P=new Ft({map:l,shininess:14,specular:2564641});P.addEventListener("dispose",()=>l.dispose());let D=new Y0(new Le(_-.008,c+.001),P);D.name="Bunaken reef fish guide",D.position.fromArray(r(.002,0,.0205)),D.rotation.set(...H),D.receiveShadow=!0,t.add(D)}function Dh(){let t=new FU,U=Rc(),e=lU(6221);t.name="Bunaken dive boat",J8(U,e),g8(U),Q8(U),E8(U),V8(t,U),M8(U,e),W8(U);let $=new Y0(U.geometry(),Gc());return $.name="Timber, cylinders, entry rail and boarding ladder",$.castShadow=!0,$.receiveShadow=!0,t.add($),t}function Gc(){let t=new Ft({vertexColors:!0,shininess:49,specular:4212552,side:TU});return t.onBeforeCompile=U=>{let e=`varying vec3 local;varying float style;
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
   `)},t}var{PI:Xc,cos:T$,sin:Rs,max:Bh,min:ph,atan2:q8,acos:j8,hypot:w8}=Math,he=(t,U,e)=>t+(U-t)*e,Gs=t=>ph(1,Bh(0,t)),Ss=[[-.19,.043,.038,0],[-.13,.084,.091,-.001],[-.07,.103,.105,-.011],[0,.103,.102,-.008],[.15,.096,.101,-.005],[.33,.091,.096,0],[.54,.081,.091,.006],[.68,.073,.079,.005],[.76,.066,.072,.003],[.79,.064,.07,.002],[.84,.061,.068,.004],[.9,.059,.072,.005],[.96,.06,.074,.006],[1,.062,.073,.008],[1.05,.061,.068,.004],[1.105,.057,.065,-.001],[1.15,.056,.064,-.004],[1.24,.061,.071,-.009],[1.36,.064,.076,-.013],[1.45,.063,.074,-.015],[1.56,.057,.066,-.011],[1.71,.048,.051,-.004],[1.8,.044,.047,0],[1.875,.041,.046,0],[1.92,.041,.043,0],[1.98,.04,.043,0],[2,.038,.041,0]],MU=36;function Z8(t){let U=new iU,e=new uU(new Float32Array(Ss.length*MU*3),3);e.setUsage(Tt);let $=[],i=[];for(let c=0;c<Ss.length;c++)for(let n=0;n<MU;n++){let o=n*2*Xc/MU;if(i.push(o,Ss[c][0]),!c)continue;let d=c*MU+n,H=c*MU+(n+1)%MU;$.push(d-MU,H-MU,d,d,H-MU,H)}U.setIndex($),U.setAttribute("position",e),U.setAttribute("uv",new F0(i,2));let a=N8(),s=Y8();a.add(s);function _(c,n,o,d){let H=Rs(c)*n,r=Bh(0,T$(c))*n,h=he(1.637+.016*n*T$(c*2),1.339,o),T=he(.113,.052,o),A=Gs((d-.14-.12*t)/1.75),l=.825+.089*r+A*(.084-.04*t),P=he(.045-.211*H,-.48,o)-A*(.054+.02*t),D=w8(h-l,T-P),b=q8(T-P,h-l),m=j8(ph(.999,D/.852)),O=b+m,K=b-m,I=h-.5*D/T$(m)*T$(O),p=T-.5*D/T$(m)*Rs(O),B=t*.106,S=t*he(.107+.009*r,.17,o),G=t*he(.125,.142,o);for(let X=0;X<Ss.length;X++){let[f,Q,F,J]=Ss[X],k=he(O,K,Gs((f-.83)/.34)),Y=Gs(1-Math.abs(1-f)*4),j=f<1?he(B,S,f):he(S,G,f-1),$0=f<1?he(h,I,f):he(I,l,f-1),I0=f<1?he(T,p,f):he(p,P,f-1);for(let S0=0;S0<MU;S0++){let N=S0*2*Xc/MU,e0=T$(N),U0=Rs(N),g=Gs((e0-.31)*5)*Y,E=e0*(F+.0045*g)+J;e.setXYZ(X*MU+S0,j+Q*U0,$0+Rs(k)*E,I0-T$(k)*E)}}e.needsUpdate=!0,U.computeVertexNormals(),a.position.set(G,l-.099,P),a.rotation.set(.11*r-A*(.28+.14*t),-t*he(.046,.138,o),0),s.visible=o>.16}return{mesh:U,shoe:a,pose:_}}function Y8(){let{box:t,quad:U,rod:e,tube:$,geometry:i}=Rc(),a=1648427,s=2312020,_=3308936;t([0,.021,-.119],[.122,.039,.204],a,3,.016),t([0,.043,-.174],[.119,.072,.116],s,3,.029),$([[-.061,.061,-.058],[-.052,.065,.045],[0,.067,.079],[.052,.065,.045],[.061,.061,-.058]],.009,a,3);let c=(o,d)=>[d*(.059+.044*o),.014+.008*d*d+.005*o,-.176-o*(.388+.03*d*d)+.013*d**8*o];for(let o of[-1,1]){for(let H of[.36,1]){let r=H*o;e(c(0,r),c(1,r),H===1?.014:.007,s,3,8,H===1?.007:.004)}let d=[0,.36,.66,.82,1];for(let H=0;H<4;H++){let r=o*d[H],h=o*d[H+1];U(c(0,r),c(0,h),c(1,h),c(1,r),[s,a,_,s][H],3)}}let n=new Y0(i(),Gc());return n.name="Open-heel fin",n.castShadow=n.receiveShadow=!0,n}function N8(){let t=[[.077,.021,.103,.035],[.068,.044,.147,.006],[.041,.051,.206,0],[.029,.053,.211,0],[-.018,.052,.211,0],[-.044,.051,.19,0],[-.063,.047,.141,.001],[-.088,.049,.108,.001],[-.128,.054,.085,0],[-.158,.055,.077,0],[-.186,.051,.073,0],[-.208,.041,.068,.002],[-.221,.029,.056,.009],[-.227,.007,.043,.017]],U=[],e=[],$=[],i=new f0,a=n=>Math.sign(n)*Math.abs(n)**.51;for(let n=0;n<t.length;n++){let[o,d,H,r]=t[n];for(let h=0;h<MU;h++){let T=2*Xc*h/MU,A=he(r,H,.5+.5*a(Rs(T)));U.push(d*a(T$(T)),A,o);let l=A<.027||o<-.181||o>.042;if(i.set(l?1252643:A>.185?2174518:3161671),$.push(i.r,i.g,i.b),n){let P=n*MU+h,D=n*MU+(h+1)%MU;e.push(P-MU,P,D-MU,D-MU,P,D)}}}for(let n=1;n<MU-1;n++){let o=(t.length-1)*MU;e.push(0,n,n+1,o,o+n+1,o+n)}let s=new iU;s.setAttribute("position",new F0(U,3)),s.setAttribute("color",new F0($,3)),s.setIndex(e),s.computeVertexNormals();let _=new Ft({vertexColors:!0,specular:2503992,shininess:29,side:TU});_.onBeforeCompile=n=>{n.vertexShader=`varying vec3 shoe;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
shoe=position;`),n.fragmentShader=`varying vec3 shoe;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   if(shoe.y<.034)diffuseColor.rgb*=.87+.56*step(.47,fract(shoe.z*57.));
   if(shoe.y>.155&&shoe.y<.174)diffuseColor.rgb*=.51;
   if(shoe.z<-.082&&shoe.z>-.181&&shoe.y>.045){
    float seam=smoothstep(.001,.003,abs(abs(shoe.x)-.032));
    diffuseColor.rgb*=.4+.6*seam;
    diffuseColor.rgb*=.79+.21*smoothstep(.05,.24,abs(fract(shoe.z*72.+shoe.x*shoe.x*44.)-.5));
   }
  `)};let c=new Y0(s,_);return c.name="Reinforced neoprene dive boot",c.castShadow=c.receiveShadow=!0,c}function y8(){let t=new Ft({color:16777215,side:TU,specular:2303784,shininess:18});return t.onBeforeCompile=U=>{U.vertexShader=`varying vec3 weave;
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
  `)},t}function v8(){let{box:t,rod:U,ball:e,ring:$,tube:i,geometry:a}=Rc(),s=1713193,_=3227202,c=11252917;e([0,.075,0],[.2,.156,.137],2240571,3),t([0,.267,.028],[.349,.438,.209],s,3,.066),t([0,.124,-.048],[.401,.094,.228],_,4,.046);for(let o of[-1,1]){let d=o*.137;t([d,.324,-.078],[.109,.379,.133],s,3,.039,[0,0,o*.13]),t([d,.321,-.14],[.059,.32,.026],_,4,.011,[0,0,o*.13]),t([d,.29,-.15],[.072,.051,.022],s,3,.01),t([d,.289,-.164],[.047,.025,.008],_,4,.003),$([d,.263,-.171],.028,.004,c,2,[.087,0,0],18),U([d-.026,.283,-.172],[d+.026,.283,-.172],.005,c,2),t([d,.124,-.154],[.076,.065,.025],s,3,.012)}t([0,.127,-.156],[.28,.05,.028],s,4,.009),t([0,.127,-.169],[.094,.067,.029],4739929,3,.009),t([0,.127,-.177],[.069,.051,.024],s,3,.009);for(let o=-1;o<=1;o++)t([.012*o,.127,-.192],[.004,.036,.008],_,4,.002);i([[.178,.463,-.025],[.211,.348,-.112],[.208,.143,-.152],[.17,.071,-.135],[.154,.114,-.1]],.008,13083191,3);let n=new Y0(a(),Gc());return n.name="BCD harness and buckle",n.castShadow=n.receiveShadow=!0,n}function Oh(t){let U=new FU,e=y8();U.name="Diver on deck",U.visible=!1,t.add(U);let $=v8();U.add($);let i=[-1,1].map(n=>{let o=Z8(n),d=new Y0(o.mesh,e);return d.castShadow=d.receiveShadow=!0,d.frustumCulled=!1,U.add(d,o.shoe),o}),a,s,_,c;return n=>{let o=n.onDeck;if(U.visible=!!o,!o)return;let{x:d,z:H,yaw:r,stride:h=0,speed:T=0,sitting:A=0,roll:l=0}=o;U.position.set(d,o.lift||0,H),U.rotation.set(l,-r,0,"YXZ");let P=Gs(T/.98)*(1-A);if(!(a===A&&c===l&&s===P&&(!P||_===h))){a=A,s=P,_=h,c=l,$.position.set(0,he(1.637+.016*P*T$(h*2),1.339,A),he(.196,.142,A));for(let D=0;D<i.length;D++)i[D].pose(h+Xc*D,P,A,l)}}}function Kh(t,U){let e=!!t.onDeck,$=e?U.spawn:t;return{explore:!0,mode:"explore",x:$.x,z:$.z,yaw:$.yaw||0,pitch:$.pitch||0,depth:$.depth,eyeY:e?-$.depth:t.eyeY,elapsed:0,bodyYaw:0,bodyPitch:0,vx:0,vd:0,vz:0,speed:0,kick:0,effort:0,kickPhase:0,inhale:0,exhale:0,ventRate:0,fillRate:0,travel:0,submersion:0,submerged:!0,surfaceY:0,clearance:0,heave:0,impactAge:1/0}}function mh(t,U,e,$,i,a,s=()=>!1){let _=U.fast?15:U.slow?.85:5,c=U.forward||0,n=U.strafe||0,o=U.lift||0,d=Math.sin(t.yaw),H=Math.cos(t.yaw),r=c*Math.cos(t.pitch),h=r*d+n*H,T=-r*H+n*d,A=c*Math.sin(t.pitch)+o,l=Math.hypot(h,A,T),P=i*_/Math.max(1,l),D=Math.max(1,Math.ceil(l*P/.1)),b=P/D,{x:m,z:O}=e.spawn,K=e.radius-.15,I=t.x,p=t.eyeY,B=t.z,S=(G,X,f)=>f>=-a(G,X)+.17&&!s(G,f,X);for(let G=0;G<D;G++){let X=V0(t.eyeY+b*A,Math.max(-39.95,-a(t.x,t.z)+.18),-.08);s(t.x,X,t.z)||(t.eyeY=X);let f=t.x+b*h,Q=t.z+b*T,F=Math.hypot(f-m,Q-O);F>K&&(f=m+K*(f-m)/F,Q=O+K*(Q-O)/F),S(f,Q,t.eyeY)?(t.x=f,t.z=Q):S(f,t.z,t.eyeY)?t.x=f:S(t.x,Q,t.eyeY)&&(t.z=Q)}t.surfaceY=t.heave=WU(e,t.x,t.z,$),t.eyeY=Math.max(-a(t.x,t.z)+.16,Math.min(t.surfaceY-.12,t.eyeY));for(let G=0;G<90&&s(t.x,t.eyeY,t.z)&&t.eyeY>-a(t.x,t.z)+.21;G++)t.eyeY-=.05;t.depth=-t.eyeY,t.submersion=t.surfaceY-t.eyeY,t.clearance=a(t.x,t.z)-t.depth,t.bodyYaw=t.yaw,t.bodyPitch=t.pitch,t.elapsed+=i,t.travel=i?Math.hypot(t.x-I,t.z-B,t.eyeY-p)/i:0,t.edge=Math.hypot(t.x-m,t.z-O)>=K-.1}var Sh=-3.6,Rh=.45,Ii=1.15,hd=2.94,q$=-Math.PI/2,{sin:Ae,cos:Et,hypot:xc,min:z8,max:xs,PI:Da}=Math,me=(t,U,e)=>t+(U-t)*e,bd=t=>Math.atan2(Ae(t),Et(t)),Xs=(t,U,e)=>t+bd(U-t)*e,Ad=Math.atan2(1.18,1.75);function Bd(t,U,e){let $=(d,H)=>WU(U,Sh+d,Rh+H,e,.58),i=$(0,-3.6),a=$(0,3.6),s=$(-1.4,0),_=$(1.4,0),c=.19*(i+a)+.31*(s+_),n=V0(Math.atan((_-s)/2.8),-.34,.34),o=V0(Math.atan((i-a)/7.2),-.23,.23);t.position.set(Sh,c,Rh),t.rotation.set(o,0,n,"ZXY"),t.updateMatrixWorld()}var Td=[[-5.6,.05],[-5.15,.55],[-4.6,.96],[-3.9,1.27],[-3.1,1.46],[-2.15,1.55]];function Up(t){for(let U=1;U<Td.length;U++){let[e,$]=Td[U-1],[i,a]=Td[U];if(t<i)return me($,a,V0((t-e)/(i-e),0,1))}return 1.55}function xh(t,U){if(U>4.18&&U<5.02&&Math.abs(t)<1.19)return[-1.19,1.19,-1.27];if(U<-5.83||U>4.44)return null;let e=Up(U)+.25;return U>2.28&&U<3.6&&t>1.23?[-e,2.1,-1.36]:[-e,e,-.94]}var IU=new u;function fh(t,U,e,$){t.worldToLocal(IU.set(U,e,$));let i=xh(IU.x,IU.z);return!!i&&IU.x>i[0]&&IU.x<i[1]&&IU.y>i[2]}function Lh(t,U){IU.set(U.x,U.eyeY,U.z),t.worldToLocal(IU);let e=xh(IU.x,IU.z);if(!(!e||IU.x<=e[0]||IU.x>=e[1]||IU.y<=e[2]))if(IU.y<e[2]+.21){let $=(IU.y-e[2])/t.matrixWorld.elements[5];U.eyeY-=$,U.depth+=$,U.vd=xs(0,U.vd),U.clearance-=$,U.maxDepth=xs(U.maxDepth,U.depth),U.ascent=z8(0,U.ascent),U.submersion=U.surfaceY-U.eyeY,U.submerged=!0,r4(U)}else{let $=IU.z<0?-5.83:Math.abs(IU.x)<1.19?5.02:4.44,i=IU.x<0?e[0]:e[1];Math.abs(IU.z-$)<Math.abs(IU.x-i)?(IU.z=$,U.vz=0):(IU.x=i,U.vx=0),t.localToWorld(IU),U.x=IU.x,U.z=IU.z}}var Id=.27,fc=.93,Lc=fc+.13,ep=2.72,Fh=Lc-Id,Pd=2.07,Gh=.92,Dd=2.34,tp=1.339+.589*Et(Dd)+.108*Ae(Dd);function Xh(t,U){let e=t.impactAge-(Lc-fc),$=oU(.21,2.17,e),i=.16+.53*oU(-.07,.71,e)-.86*oU(.64,2.21,e)+.22*oU(2.1,2.99,e)-.05*oU(2.99,3.83,e),a=-.79+Pd+Gh*(1-Math.exp(-2*Pd*e/(Gh*Fh)))-2.31*$+.15*oU(2.17,3.13,e)-.02*oU(3.13,3.8,e);t.entryBank=U*i,t.entryPitch=a-.02}function uh(t,U,e,$){let i={x:0,z:2.9,yaw:Ad,stride:0,speed:0,sitting:0},a=new ie,s=new u,_=new u,c=0,n=0,o=0,d=0,H=0,r=0,h=0;U.mode="swim",U.impact=U.onDeck=U.rig=null,U.steps=0,U.impactAge=1/0;let T=0;U.entryPitch=U.entryBank=0;function A(B){d=U.yaw,H=U.pitch,s.set(U.x,U.eyeY,U.z),e.worldToLocal(s),c=0,n=o=0,U.entryBank=U.entryPitch=0,U.mode=B}function l(B,S,G,X=1){IU.set(B,S,G).applyMatrix4(e.matrixWorld),U.x=IU.x,U.z=IU.z,U.eyeY=IU.y,U.surfaceY=WU(t,U.x,U.z,h),U.submersion=U.surfaceY-U.eyeY,U.heave=U.surfaceY,U.submerged=U.submersion>0,U.depth=xs(0,U.submersion),U.clearance=$(U.x,U.z)-U.depth,U.rig=a.identity().slerp(e.quaternion,X)}function P(){Object.assign(i,{x:0,z:2.9,yaw:Ad,speed:0,stride:0,sitting:0}),U.yaw=Ad,U.pitch=-.32,U.bodyYaw=U.yaw,U.bodyPitch=0,U.mode="deck",c=0,U.onDeck=i,U.submerged=!1,p(0,{},h)}function D(){if(U.mode==="deck"){let B=xc(i.x-1.18,i.z-Ii);return{action:B<.83?"Sit down":"",distance:B}}if(U.mode==="seat")return{action:"Roll back"};if(U.mode==="swim"){_.set(1.91,.08,hd).applyMatrix4(e.matrixWorld);let B=_.x-U.x,S=_.z-U.z,G=xc(B,S),X=bd(Math.atan2(B,-S)-U.yaw);return{action:G<=1.23&&U.depth<=.82&&U.submersion<1.05&&U.x>e.position.x+1.18?"Climb aboard":"",distance:G,dir:X}}return{}}function b(B=!1){if(B){if(U.mode!=="seat")return!1;A("rise")}else{if(!D().action)return!1;A({deck:"sit",seat:"roll",swim:"climb"}[U.mode]),U.mode==="roll"&&(U.impact=null,T=.82+.18*Ae(h*1.37)+.48*e.rotation.z,U.onDeck=i)}return!0}function m(B,S){let G=U.yaw,X=S.forward||0,f=S.strafe||0,Q=.96/xs(1,xc(X,f)),F=1-Math.exp(-B/(X||f?.14:.084));n=me(n,(Ae(G)*X+Et(G)*f)*Q,F),o=me(o,(-Et(G)*X+Ae(G)*f)*Q,F);let J=i.x,k=i.z;i.x=V0(J+n*B,-.72,k>.45&&k<1.85?.84:.72),i.z=V0(k+o*B,-1.69,3.24);let Y=xc(i.x-J,i.z-k);i.speed=B>0?Y/B:0,i.yaw=Xs(i.yaw,G,1-Math.exp(-B*6)),i.stride+=Y*Da/.52;let j=Math.floor(i.stride/Da+.5);j!==r&&(r=j,U.steps++);let $0=.023*i.speed;l(i.x+$0*Et(G)*Ae(i.stride),2.36+$0*Et(i.stride*2),i.z+$0*Ae(G)*Ae(i.stride))}function O(){let B=U.mode==="seat"?1:U.mode==="sit"?oU(0,.92,c):1-oU(0,.76,c);U.mode==="sit"?(i.x=me(s.x,1.34,B),i.z=me(s.z,Ii,B),i.yaw=Xs(d,q$,B),U.yaw=i.yaw,U.pitch=me(H,-.54,B)-.16*Ae(Da*B)):U.mode==="rise"?(i.x=me(.7,1.34,B),i.z=Ii,i.yaw=q$,U.yaw=Xs(d,q$,1-B),U.pitch=me(-.21,H,B)):(U.yaw=q$+V0(bd(U.yaw-q$),-1.28,1.28),U.pitch=V0(U.pitch,-1.39,1.12)),i.sitting=B,i.speed=0,l(i.x,2.36-.39*B,i.z),U.mode==="sit"&&B===1&&(U.mode="seat"),U.mode==="rise"&&B===0&&(U.mode="deck")}function K(){let B=oU(0,Id,c),S=V0((c-Id)/Fh,0,1),G=Pd*S**2,X=xs(0,c-Lc),f=1-Math.exp(-4.45*X),Q=oU(.54,2.13,X),F=Dd*S**2,J=V0((S-.38)/.62,0,1),k=1.392+.62*S**1.6+.14*S**5,Y=1.339-tp*J**2,j=.052+.056*B,$0=.631-.042*B;X>.16?(U.onDeck=null,i.roll=i.lift=0,i.x=1.34,i.z=Ii):(i.roll=F+X*3.8,i.x=k-.052*Et(i.roll)-1.339*Ae(i.roll)+X*.86,i.lift=Y-1.339*Et(i.roll)+.052*Ae(i.roll)-X*1.35,i.z=Ii+.096*T*S*S);let I0=k-j*Et(F)+$0*Ae(F)+.45*(1-Math.exp(-1.82*X)),S0=Ii+.096*T*(S*S+Q),N=Y+$0*Et(F)+j*Ae(F);l(I0,N,S0,1-oU(.72,1,S));let e0=1.055*f-1.043*Q;if(U.eyeY=S<1?me(U.eyeY,U.surfaceY+N,oU(.72,1,S)):U.surfaceY-e0,U.submersion=U.surfaceY-U.eyeY,U.submerged=U.submersion>0,U.depth=e0+.105*oU(1.04,1.7,X),U.clearance=$(U.x,U.z)-U.depth,!U.impact&&c>=fc){U.impactAge=c-fc;let U0=h-U.impactAge;_.set(2.34,0,Ii+.07*T).applyMatrix4(e.matrixWorld),U.impact={x:_.x,y:WU(t,_.x,_.z,U0),z:_.z,time:U0,strength:V0(1+.42*e.rotation.z,.88,1.12)}}U.yaw=Xs(d,q$,B)-T*(.1*S**2+.21*oU(0,.83,X)-.16*oU(.84,1.65,X)),c<Lc?(U.pitch=me(H,-.79,B)+G,U.entryBank=.16*T*S**2):(U.pitch=.02,Xh(U,T))}function I(){let B=oU(0,.74,c),S=oU(.54,2.89,c),G=oU(2.43,3.68,c),X=Ae(S*Da*10)*Ae(S*Da),f=me(s.x,2.18,B)-1.53*G,Q=me(s.z,hd,B)+.037*X,F=me(me(s.y,.31,B),2.36,S)+.048*X-.14*Ae(G*Da);l(f,F,Q,B),U.yaw=Xs(d,q$,B),U.pitch=me(H,.37,B)-1.06*oU(.83,2.69,c)+.43*G;let J=Math.floor(S*5);J>r&&(U.steps++,r=J),c>=3.68&&(Object.assign(i,{x:.65,z:hd,yaw:q$,speed:0,stride:0,sitting:0}),U.mode="deck",U.onDeck=i,r=0)}function p(B,S,G){if(h=G,U.impactAge=U.impact?G-U.impact.time:1/0,Bd(e,t,G),U.mode==="swim")return U.impactAge<4?Xh(U,T):U.entryPitch=U.entryBank=0,!1;c+=B;let X=U.mode==="roll"||U.mode==="climb";return U.mode==="deck"?m(B,S):U.mode==="climb"?(c<=B&&(r=0),I()):U.mode==="roll"?K():O(),U.bodyPitch=0,U.bodyYaw=U.yaw,H4(U,B,X),U.mode==="roll"&&c>=ep&&(U.mode="swim",U.rig=null,U.vx=.083,U.vz=.034,U.vd=-.62,U.bodyPitch=U.pitch,U.trimDepth=0,U.chest=0),!0}return{step:p,interact:b,info:D,stand:P}}var{cos:kh,sin:Ch,exp:Fc,min:uc}=Math,kc=1560,$p=5680,ke=kc+$p,pd=4.6,ip=140,ap=590;function sp(t){let e=new Float32Array(289);return{update($,i,a){for(let s=0;s<17;s++)for(let _=0;_<17;_++)e[s*17+_]=WU(t,$+_*.25-2,i+s*.25-2,a)},at($,i){let a=V0($*4+8,0,15.999),s=V0(i*4+8,0,15.999),_=a|0,c=s|0,n=c*17+_,o=a-_,d=s-c,H=e[n]+(e[n+1]-e[n])*o,r=e[n+17]+(e[n+17+1]-e[n+17])*o;return H+(r-H)*d}}}function _p(t,U){let e=new Float32Array(3*ke),$=new Float32Array(3*ke),i=new Float32Array(ke),a=new Float32Array(ke),s=new Float32Array(ke),_=new Float32Array(ke),c=new Float32Array(ke),n=Hd(t,{center:e,trajectory:$,size:i,strength:a,seed:_,kind:s,reach:c},ke);n.name="Backward roll \xB7 spray and entrained air",n.renderOrder=2;let o=n.material.uniforms,d=new Float32Array(ke),H=new Float32Array(ke),r=new Float32Array(5*ke),h=sp(U),T,A=0,l=0;function P(D){T=D,A=l=0;let b=lU(Math.floor(1973+D*157)),m,O,K,I,p;for(let B=0;B<ke;B++){let S=B<kc,G=B<230,X=S?(kc-B)/ip:(ke-B)/ap,f=X>2?0:X>1?-1:1;B%10===0&&(m=b()*Math.PI*2,O=.17+.22*b(),K=.4+b()*1.42,I=.75+b()**1.26*2.88,p=b()**1.95*.25,f&&(p=(f<0?.282:.587)+p*.23,O*=.52,K*=.71,I*=.78),G&&(m=(b()-.5)*1.44,O=.195+.122*b(),K=.39+.57*b(),I=2.44+1.95*b(),p*=.115,B<100&&(O*=.59,p*=.19,I=4.35+b())));let Q=_[B]=b(),F=m+(b()-.5)*(G?.38:S?.13:.54),J=kh(F),k=Ch(F),Y=O*(G?.876+.248*b():S?.965+.07*b():.13+b()*.96),j=5*B;r[j]=J*Y+(f?(S?.67:.44)+.125*f:.89*p),r[j+1]=k*Y*1.17+.18*f,r[j+2]=J*K+.53,r[j+3]=k*K,r[j+4]=I*(.76+.34*b()),d[B]=p+b()*(G?.01:f?.036:S?.045:.19),s[B]=S?4:1,c[B]=6,H[B]=S?.002+.013*Q**3:.0015+.0052*Q+.019*Q**21,G&&(H[B]*=.45)}for(let B of["seed","kind","reach"])n.geometry.attributes[B].needsUpdate=!0}return{cloud:n,update(D,b,m,O){let K=D.impact,I=b-K.time;T!==K.time&&P(K.time);let p=V0(K.strength??1,.55,1.55),B=uc(I,m)*oU(.13,.72,I);A+=O.x*B,l+=O.z*B;let S=K.x+A,G=K.z+l;h.update(S,G,b);let X=.49*(1-Fc(-Math.max(I-.03,0)*4)),f=h.at(X,0),Q=(h.at(X+.25,0)-h.at(X-.25,0))*2,F=(h.at(X,.25)-h.at(X,-.25))*2;t.userData.entryCenter={x:S,z:G,y:f,slopeX:Q,slopeZ:F};for(let J=0;J<ke;J++){let k=I-d[J],Y=_[J],j=5*J,$0=3*J;if(a[J]=0,!(k<=0))if(J<kc){if(k>.93)continue;let I0=r[j+4]*p,S0=I0*k-4.905*k*k;if(S0<=0)continue;let N=Fc(-k*1.63),e0=(1-N)/1.63*p,U0=r[j]+r[j+2]*e0,g=r[j+1]+r[j+3]*e0;e[$0]=S+U0,e[$0+1]=h.at(U0,g)+S0,e[$0+2]=G+g,$[$0]=r[j+2]*p*N,$[$0+1]=I0-9.81*k,$[$0+2]=r[j+3]*p*N,i[J]=H[J]*(1+.71*N),a[J]=uc(1,S0*21)*(.94-.27*k)}else{let I0=1-Fc(-k*3.85),S0=(.102+.27*Y)*k,N=(.08+.276*r[j+4])*I0*p-S0+.018;if(N<0||k>pd)continue;let e0=J*73.57+9*k,U0=(.073+.047*k)*I0,g=r[j]+r[j+2]*U0+.52*I0+.053*Ch(e0),E=r[j+1]+r[j+3]*U0+.095*kh(e0*.71);e[$0]=S+g,e[$0+1]=h.at(g,E)-N,e[$0+2]=G+E;let w=V0((pd-I)*.79,0,1);a[J]=uc(1,N*27)*uc(1,k*49)*w*(.99-.15*k),i[J]=H[J]*(1+.56*(1-I0))}}for(let J of["center","size","strength","trajectory"])n.geometry.attributes[J].needsUpdate=!0;o.t.value=b,o.vis.value=o$(U,D.depth),o.ambient.value=Fc(-D.depth*.045)*(1-.46*We(U))}}}function Jh(t,U){let e;return{update($,i,a,s){let _=$.impact?i-$.impact.time:1/0;if(_<0||_>=pd){e?.cloud.visible&&(e.cloud.visible=!1,delete t.userData.entryCenter);return}e??(e=_p(t,U)),e.cloud.visible=!0,e.update($,i,a,s)},dispose(){e&&(delete t.userData.entryCenter,t.remove(e.cloud),e.cloud.geometry.dispose(),e.cloud.material.dispose(),e=null)}}}function gh(t,U){let e=new ii;e.fog=new F_(27553,0);let $=new ca(16775398,2.25),i=new u(.38,1,-.35).multiplyScalar(32);$.castShadow=!0,$.shadow.mapSize.set(1024,1024),Object.assign($.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:.5,far:74}),$.shadow.camera.updateProjectionMatrix(),$.shadow.normalBias=.018,$.shadow.bias=-18e-5,e.add($.target),e.add(new Z_(13957887,6654616,1.83),$);let a=q4(e,t),s=(b,m)=>a.support(b,m,ha(t,b,m)),_=t.id==="kelp"?j4(e,s):t.id==="wreck"?w4(e,s):t.id==="anemone"?E4(e,s):null,c=Ah(e,t,s),n=Ph(e,t,s,a.disturbBed,a.looseSand),o=0,d=0,H=br(t.spawn);H.clearance=s(H.x,H.z)-H.depth;let r=t.id==="anemone"?Dh():null,h=r&&ld(),T=r&&uh(t,H,r,s),A=r&&Oh(r),l=r&&Jh(e,t);r&&(e.add(r,h),e.userData.hull=r);let P={d:H,site:t,vessel:T,haze:d,edge:!1,lamp:!1,flow:{x:0,z:0},floor:s};P.surfaceStart=()=>{Object.assign(H,br({...t.spawn,depth:0,pitch:0})),H.bcd+=2.4,H.initialBCDGas=H.bcdGas=H.bcd*H.pressure,H.buoyancy=2.4*1.025,H.surfaceY=H.heave=WU(t,H.x,H.z,o),H.eyeY=H.surfaceY+.174,H.submersion=-.174,H.clearance=s(H.x,H.z)},T&&(P.boatStart=()=>{P.surfaceStart(),T.stand()});let D=r?(b,m,O)=>fh(r,b,m,O):void 0;return P.viewer=H,P.canSwitch=()=>!H.mode||["swim","deck","seat"].includes(H.mode),P.switchView=()=>P.canSwitch()?(P.viewer=P.viewer===H?Kh(H,t):H,!0):!1,P.tick=(b,m,O)=>{o+=b;let K=P.viewer;if(K.explore)r&&Bd(r,t,o),mh(K,m,t,o,b,s,D);else{let G=T?.step(O?b:0,m,o);if(O&&!G){let X=Bt(t,H.x,H.z,H.depth,o);d4(H,m,{current:X,floor:s,site:t,time:o,maxDepth:40},b),r&&Lh(r,H)}}let I=P.flow=Bt(t,K.x,K.z,K.depth,o);P.edge=K.explore?K.edge:Math.hypot(H.x-t.spawn.x,H.z-t.spawn.z)>=t.radius-.4||H.depth>=39.95,r&&($.intensity=2.25*(1-.68*We(t)*Math.min(1,Math.max(0,1-K.submersion*.5))),h.visible=K.submersion<1.75,A(K),l.update(K,o,b,I));let p=P.lamp&&!K.explore;P.haze=d=n(b,o,K,I,m,O&&!K.explore,U.renderer.domElement.height,p);let B=Bt(t,t.spawn.x,t.spawn.z,t.spawn.depth,o);a.update(K,o,B,b);let S=G=>Math.round(G*44)/44;$.target.position.set(S(K.x),-S(K.depth+2),S(K.z)),$.position.copy($.target.position).add(i),c.update(O?b:0,o,K,B,d),_?.update?.(o,B,K,t,b),U.draw(e,t,K,o,d,p,!O)},P.dispose=()=>{l?.dispose(),$.shadow.dispose(),c.dispose(),_?.dispose?.(),a.dispose(),e.traverse(b=>{b.geometry?.dispose(),b.material?.dispose(),b.isInstancedMesh&&b.dispose()})},P}var cp={reef:"keys",hole:"keys",anemone:"gardner",kelp:"pinos",wreck:"shelf"},np=t=>Math.max(0,Math.min(1,t));function op(t,U){let e=np((t.submersion+.08)/.15),$=Math.exp(-Math.max(0,t.submersion)/7),i=Math.exp(-Math.max(0,t.clearance)/6),a=We(U),s=Math.sqrt(bt(U)/3.6),_=cp[U.id],c={kelp:.76,hole:.78,wreck:.84}[U.id]??1,n={[_]:[e*c*(.13+.25*i),1950+5300*i],waves:[e*s*(.06+.32*$),1100+3500*$]};return a&&(n.rain=[e*Math.sqrt(a)*(.06+.34*$),1250+6200*$]),U.weather==="storm"&&(n.storm=[e*s*(.17+.23*$),430+780*$]),{mix:n,wet:e,bed:_}}function rp(t,U){let e=U.getChannelData(0),$=U.sampleRate,i=Math.round(.12*$),a=Math.round(1.85*$),s=e.length-2*i-a;if(s<=a)throw new RangeError("Short hydrophone recording");let _=t.createBuffer(1,s,$),c=_.getChannelData(0);c.set(e.subarray(i,i+s));for(let n=0;n<a;n++){let o=Math.PI*.5*n/(a-1);c[n]=e[i+s+n]*Math.cos(o)+c[n]*Math.sin(o)}return _}async function Od(t){if(t.startsWith("data:")){let e=atob(t.slice(t.indexOf(",")+1)),$=new Uint8Array(e.length);for(let i=0;i<e.length;i++)$[i]=e.charCodeAt(i);return $.buffer}let U=await fetch(t);if(!U.ok)throw new Error("HTTP "+U.status);return U.arrayBuffer()}function Qh(t,U,e,$=U){let i=new Map;async function a(s,_){try{let c=await t.decodeAudioData(await Od(e[s]));if(i.get(s)!==_)return;let n=t.createBufferSource(),o=t.createBiquadFilter(),d=t.createGain();n.buffer=rp(t,c),n.loop=!0,o.frequency.value=_.cutoff,o.Q.value=-3,d.gain.value=0;let H=s==="waves"||s==="rain"||s==="storm";n.connect(o).connect(d).connect(H?$:U),n.start(0,Math.random()*n.buffer.duration),n.onended=()=>{n.disconnect(),o.disconnect(),d.disconnect()},Object.assign(_,{source:n,gain:d.gain,frequency:o.frequency})}catch(c){console.warn("Hydrophone recording unavailable",s,c)}}return(s,_,c,n)=>{let{mix:o,wet:d,bed:H}=op(s,_);for(let[r,h]of i)r in o||(i.delete(r),h.gain?.setTargetAtTime(0,n,.055),h.source?.stop(n+.4));for(let[r,[h,T]]of Object.entries(o)){if(!e[r])continue;let A=i.get(r);if(A)A.source&&(A.gain.setTargetAtTime(h,n,.065),A.frequency.setTargetAtTime(T,n,.14));else{let l={cutoff:T};i.set(r,l),a(r,l)}}i.get(H)?.source&&(c.deep*=.4,c.snaps=0),i.get("waves")?.source&&(c.surf*=1-.7*d),i.get("rain")?.source&&(c.rain*=1-.84*d)}}var Cc=t=>Math.max(0,Math.min(1,t)),{sin:Pi,cos:Kd,PI:md,exp:Ls,sqrt:fs,random:Se}=Math;function dp(t,U={}){let e=t.elapsed,$=We(U),i=Cc((t.submersion+.08)/.15),a=1-i,s=Ls(-t.depth/4.5),_=.8+.12*Pi(.77*e)+.08*Pi(1.32*e+.4),c=.75+.25*Pi(.26*e+.41*Kd(.7*e)),n=Math.min(1.3,Math.sqrt(bt(U)/3.6)),o=Cc((.18-Math.abs(t.submersion))/.18)*Cc(Math.abs(t.surfaceY-t.heave)*4),d=fs(Math.min(2.8,t.inhale)),H=fs(Math.min(2,t.exhale)),r=Cc(t.speed)*(.6+.4*_);return{deep:i*(.023+.012*c+s*$*.021),current:i*(.006+.024*r),fins:(.32+.68*i)*.054*t.kick,regulator:.046*d*(.87+.13*Pi(33*e)),intake:(.031+.011*a)*d,exhaust:(.034+.031*i)*H*(.8+.2*Pi(41*e+Kd(23*e))),fill:.046*fs(t.fillRate),vent:.051*fs(t.ventRate),surf:(.012+.075*n)*_*(a+.55*s*i)+.039*o,wind:(.017+.059*$)*c*a,rain:$*(.064*a+.029*s*i)*_,bubbles:i*(t.exhale*11+t.ventRate*5),snaps:i*(U.id==="kelp"?.25:.95)*Ls(-t.clearance/7)}}var Hp={deep:[104,.86,-.15,.21],current:[359,.7,.23,.11],fins:[177,1.2,0,.042],regulator:[750,1.8,-.07,.036],intake:[2310,.91,.1,.041],exhaust:[253,1.36,.12,.033],fill:[2990,1.12,-.48,.02],vent:[537,.84,-.43,.024],surf:[432,.58,-.31,.13],wind:[148,.65,.27,.15],rain:[3590,.74,.15,.08]};function Mh(t,U){let e=t.sampleRate,$=t.createBuffer(2,Math.ceil(e*(U?.042:.17)),e),i=$.getChannelData(0),a=$.getChannelData(1),s=Se();for(let _=0;_<(U?1:8);++_){let c=Math.floor(_*(.007+.006*Se())*e),n=U?2100+1700*Se():129+615*Se()**2,o=U?.0025:.005+2.3/n,d=.5*md*(.73*s+.27*Se()),H=Kd(d),r=Pi(d);for(let h=c;h<i.length;++h){let T=(h-c)/e,A=T/o;if(A>6)break;let l=(1-Ls(-22*A))*Ls(-A),P=Pi(2*md*n*T*(1+.063*A)),D=2*Se()-1,b=l*(U?D+.2*P:.36*P+.11*D);i[h]+=H*b,a[h]+=r*b}}return $}function lp(t){let U=t.createGain(),e=t.createDynamicsCompressor();U.gain.value=0,e.threshold.value=-9,e.knee.value=7,e.ratio.value=8,e.attack.value=.003,e.release.value=.19,U.connect(e).connect(t.destination);let $=Vl(t,U),i={deep:$.water,current:$.water,fins:$.fins,surf:$.waves,wind:$.water,rain:$.waves},a=t.createBuffer(1,t.sampleRate*5,t.sampleRate),s=a.getChannelData(0);for(let d=0;d<s.length;d++)s[d]=2*Se()-1;let _=Object.entries(Hp).map(([d,[H,r,h,T]])=>{let A=t.createBufferSource(),l=t.createBiquadFilter(),P=t.createStereoPanner(),D=t.createGain();return A.buffer=a,A.loop=!0,A.playbackRate.value=.94+.12*Se(),P.pan.value=h,l.type="bandpass",l.frequency.value=H,l.Q.value=r,D.gain.value=0,A.connect(l).connect(P).connect(D).connect(i[d]||$.mouth),A.start(0,Se()*a.duration),{key:d,gain:D.gain,tau:T,scale:fs(3*t.sampleRate*r/(md*H))}}),c=Array.from({length:12},()=>Mh(t,!1)),n=Array.from({length:5},()=>Mh(t,!0));function o(d,H,r){let h=t.createBufferSource(),T=t.createGain();h.buffer=d[Math.floor(Se()*d.length)],h.playbackRate.value=.82+.38*Se(),T.gain.value=r,h.connect(T).connect(d===n?$.reef:$.mouth),h.onended=()=>{h.disconnect(),T.disconnect()},h.start(H)}return{master:U,ears:$,channels:_,play:o,bubbles:c,snaps:n}}function Eh(t,U){let e,$,i,a,s,_,c,n=!1,o=0,d=0,H=1,r;return{enable(h){if(h&&!e){let T=globalThis.AudioContext||globalThis.webkitAudioContext;if(!T)return;e=new T,$=lp(e),t&&(i=Qh(e,$.ears.reef,t,$.ears.waves)),a=U?.(e,$.ears.mouth,$.ears)}e&&(clearTimeout(s),n=h,_=e.currentTime,c=void 0,o=d=0,h?e.resume().catch(()=>{}):(a?.reset(_),s=setTimeout(()=>e.suspend().catch(()=>{}),280)),$.master.gain.setTargetAtTime(h?.73:0,_,.045))},tick(h,T,A){if(!n||e.state!=="running")return;let l=e.currentTime,P=Math.min(.25,Math.max(0,l-_));_=l,r!==h&&(r=h,c=h.submerged,o=d=0),$.ears.tick(h,A,l);let D=dp(h,A);i?.(h,A,D,l),a?.tick(h,A,D,l,P),c==null&&(c=h.submerged),(c?h.submersion<-.04:h.submersion>.04)&&(c=!c,d=h.explore?0:h.impactAge<3.4?.018:.11,h.explore||(o+=2)),d*=Ls(-P/.27),D.surf+=d,D.rain+=d*.36;for(let{key:b,gain:m,tau:O,scale:K}of $.channels)m.setTargetAtTime(D[b]*K,l,O);for(o+=D.bubbles*P;o>=1;)$.play($.bubbles,l+Se()*.046,.19+Se()*.17),o--;H-=D.snaps*P,H<=0&&($.play($.snaps,l,.026+.059*Se()),H=.17-Math.log(1-Se()))}}}var Wh="./pinos-7ITHK5IG.mp3";var Vh="./keys-JMGU4XMP.mp3";var qh="./shelf-NLFAHQKD.mp3";var jh="./gardner-6LXVBP6C.mp3";var wh="./waves-NGH5W6MC.mp3";var Zh="./rain-CRQI27WN.mp3";var Yh="./storm-RU7XV24X.mp3";var Nh={pinos:Wh,keys:Vh,shelf:qh,gardner:jh,waves:wh,rain:Zh,storm:Yh};var yh="./regulator-NZJXX3CF.mp3";var vh={inhale:[[.1,1.84],[2.04,1.8],[3.94,1.9],[5.94,1.13],[7.17,1.54],[8.81,1.37]],exhale:[[10.28,3],[13.38,2.87],[16.35,2.83],[19.28,2.77],[22.15,2.76],[25.01,2.17],[27.28,1.76],[29.14,2.02]]};var zh="./entry-3MJEKMCA.mp3";var Wt={foot:[[.1,.33],[.53,.35]],rung:[[.98,.31],[1.39,.39]],shift:[[1.88,.51]],impact:[[2.49,.84]],plunge:[[3.43,2.34]],emerge:[[5.87,.86]],air:[[6.83,1.93501],[8.86501,1.83701]]};var Ba=(t,U,e)=>Math.max(U,Math.min(e,t));function UA(t,U,e){let $,i=1/0;for(let a of t){if(e===a)continue;let s=Math.abs(Math.log(a[1]/U))+.3*Math.random();s<i&&(i=s,$=a)}return $}function eA(t,U,e={}){let $,i,a,s,_,c,n,o,d,H,r,h={},T=new Set,A=K=>Od(K).then(I=>t.decodeAudioData(I)),l=Promise.all([A(yh).then(K=>{$=K}).catch(K=>console.warn("Regulator recording unavailable",K)),A(zh).then(K=>{i=K}).catch(K=>console.warn("Entry recording unavailable",K))]);function P(K,[I,p],B,S,G=U,X=0,f=0){let Q=p*f,F=t.createBufferSource(),J=t.createGain();F.buffer=K,F.playbackRate.value=S,J.gain.value=X,F.connect(J).connect(G);let k={source:F,gain:J.gain};return T.add(k),F.onended=()=>{F.disconnect(),J.disconnect(),T.delete(k),k.finished=!0},F.start(B,I+Q,p-Q),k}function D(K,I){!K||K.finished||K.released||(K.gain.setTargetAtTime(0,I,.022),K.source.stop(I+.12),K.released=!0)}function b(K){for(let I of T)D(I,K);a=s=null,_=null}function m(K,I){if(K===_&&i&&K.steps>n){let B=K.mode==="climb"?Wt.rung:Wt.foot;P(i,B[K.steps%B.length],I,.91+.16*Math.random(),e.fins,.68)}i&&K.mode==="roll"&&!r&&!K.impact&&P(i,Wt.shift[0],I+.18,.98,e.fins,.34),r=K.mode==="roll";let p=K.impactAge;if(K.impact&&i){let B=K.impact,S=B.strength??1;o!==B&&p<.25&&(o=B,P(i,Wt.impact[0],I,1,e.waves,1.72*S,p/Wt.impact[0][1])),d!==B&&p>=.13&&p<1.9&&K.submersion>0&&(d=B,P(i,Wt.plunge[0],I,1,e.mouth,1.28*S,(p-.13)/Wt.plunge[0][1])),d===B&&H!==B&&p>1.1&&p<4&&K.submersion<-.025&&(H=B,P(i,Wt.emerge[0],I,1,e.waves,.54))}n=K.steps,o=K.impact}function O(K,I,p){let B=I==="inhale",S=(B?24:36)/K.bpm,G=UA(vh[I],S,h[I]);h[I]=G;let X=Ba(B?K.phase/.4:(K.phase-.4)/.6,0,1),f=X<.98?X:0;if(a=P($,G,p,Ba(G[1]/S,.88,1.12),U,0,f),a.direction=I,!B&&i&&K.submersion<1.5){let Q=h.air=UA(Wt.air,S,h.air);s=P(i,Q,p,Ba(Q[1]/S,.84,1.12),U,0,f)}}return{ready:l,reset:b,tick(K,I,p,B){if(K!==_&&b(B),m(K,B),_=K,!$)return;let S=Ba((K.submersion+.06)/.13,0,1),G=Math.max(K.inhale,K.exhale),X=K.inhale>K.exhale?"inhale":"exhale";if((B-c>.23||X!==a?.direction||!G)&&(D(a,B),D(s,B),a=s=null),c=B,!a&&G>.028&&O(K,X,B),!a)return;let f=X==="inhale",F=(K.impactAge<1.5?.31+.69*Ba((K.impactAge-.48)/1.02,0,1):1)*Math.min(2.35,G)**.36;a.gain.setTargetAtTime((f?.94:1.12*S)*F,B,.023),s?.gain.setTargetAtTime(.82*(1-S)*F,B,.026),!a.finished&&(f?(p.regulator*=.13,p.intake*=.15):(p.exhaust*=s&&!s.finished?.13:1-.87*S,p.bubbles-=S*.9*K.exhale*11*Ba((K.submersion+.08)/.15,0,1)))}}}function tA(t,U){t.innerHTML=`<canvas width="481" height="481" tabindex="0" aria-label="Seafloor survey. Move the pointer or use the arrow keys to sample depths."></canvas>
 <div><strong>Lovers Point</strong><p>North up \xB7 160 \xD7 160 m<br>The dashed circle marks the dive area.</p><output></output>
 <small>Survey grid only.<br>Point or use the arrow keys to check depth.</small></div>`;let e=t.querySelector("canvas"),$=t.querySelector("output"),i=e.getContext("2d"),a=i.createImageData(481,481);for(let n=0;n<=480;n++)for(let o=0;o<=480;o++){let d=(o-240)/3,H=(n-240)/3,r=da(d,H),h=V0((16.2-r)/10.6,0,1),T=V0(1+(da(d+1,H+1)-r)*.79,.48,1.35),A=(1-V0(Math.abs(r-Math.round(r))*26,0,1))*29,l=(n*481+o)*4;a.data[l]=(6+125*h*h)*T+A,a.data[l+1]=(43+202*h)*T+A,a.data[l+2]=(67+139*h)*T+A,a.data[l+3]=255}let s=0,_=0;function c(){s=V0(s,-80,80),_=V0(_,-80,80),i.putImageData(a,0,0),i.lineWidth=2,i.strokeStyle="#ecffffcc",i.setLineDash([8,7]),i.beginPath(),i.arc(240,240,U.radius*3,0,2*Math.PI),i.stroke(),i.setLineDash([]),i.strokeStyle="#ffdea6",i.lineWidth=4;let n=s*3+240,o=_*3+240;i.beginPath(),i.moveTo(n-15,o),i.lineTo(n+15,o),i.moveTo(n,o-15),i.lineTo(n,o+15),i.stroke(),$.textContent="E "+(596926.663+s).toFixed(1)+` m
N `+(4054250322e-3-_).toFixed(1)+` m
Depth `+da(s,_).toFixed(2)+" m"}e.onpointermove=n=>{let o=e.getBoundingClientRect();s=Math.round(80*(n.clientX-o.left)/o.width-40)*2,_=Math.round(80*(n.clientY-o.top)/o.height-40)*2,c()},e.onkeydown=n=>{n.code.startsWith("Arrow")&&(n.preventDefault(),s+=2*((n.code==="ArrowRight")-(n.code==="ArrowLeft")),_+=2*((n.code==="ArrowDown")-(n.code==="ArrowUp")),c())},c()}var $A="./guide-clown-OD7QKFZJ.jpg";var iA="./guide-hind-P3P4PIY2.jpg";var aA="./guide-anthias-NCNNGM74.jpg";var sA="./guide-butterfly-J6WZLCXC.jpg";var _A="./guide-lion-FMDNADXK.jpg";var cA="./guide-trumpet-6AFEIXDM.jpg";var nA="./guide-trevally-D5H7NWXQ.jpg";var oA="./guide-skunk-HRCCQNOD.jpg";var Fs=[{name:"Ocellaris clownfish",latin:"Amphiprion ocellaris",kind:"clown",species:1275,image:$A,artist:"Bernard DUPONT",photo:161003585,record:96874660,date:"1 Oct 2009",location:"Alungbanua, Bunaken",alt:"Two orange clownfish peering through the tentacles of a sea anemone.",marks:"Count three broad white bars across an orange body. The middle bar bends forward. The last one wraps around the base of the tail.",behavior:"Start with the anemone. Watch the fish leave its tentacles, turn and duck back into the same patch of cover.",tip:"On this dive, pause by the anemone and wait for the smaller fish to emerge."},{name:"Coral hind",latin:"Cephalopholis miniata",kind:"hind",species:4414,image:iA,artist:"desertnaturalist",photo:282339197,record:163249316,date:"22 May 2023",location:"Near Siladen, North Sulawesi",alt:"A red grouper with blue spots, a broad head and a rounded tail.",marks:"Look for a heavy jaw and a rounded tail. Tiny blue spots, smaller than the pupil, cover the red body and extend onto the fins.",behavior:"This grouper eats mainly fish. Track the lower edge of an outcrop while the small fish above it feed.",tip:"On this dive, watch for a sudden dash into the anthias. A chase can end in a miss."},{name:"Orange anthias",latin:"Pseudanthias spp.",kind:"anthias",species:4402,image:aA,artist:"Bernard DUPONT",photo:161361501,record:97072707,date:"4 Oct 2009",location:"Mandolin, Bunaken",alt:"An orange anthias with an elongated dorsal ray against a dark coral ledge.",marks:"Look for small, slender fish with forked tails. Females in this group often look golden orange. Males can have a long, trailing dorsal ray.",behavior:"Schools feed on tiny drifting animals above coral heads. Watch for quick bursts into the current and sudden retreats toward the reef.",tip:"The photo shows Pseudanthias cheirospilos. The simulation represents the broader group."},{name:"Pink anemonefish",latin:"Amphiprion perideraion",species:1276,image:oA,artist:"Gregor Bailar",photo:776358472,record:421121057,date:"13 Nov 2026",location:"Bunaken, North Sulawesi",alt:"A peach-colored anemonefish with a slim white bar behind the eye and a pale stripe along its back.",marks:"A thin white line runs along the top of the peach-colored body. One narrow vertical bar crosses the cheek just behind the eye.",behavior:"Search among the tentacles of a magnificent sea anemone. The fish may show only its head as the tentacles sway.",tip:"Compare the single white cheek bar with the three wide bars on the ocellaris clownfish."},{name:"Pyramid butterflyfish",latin:"Hemitaurichthys polylepis",species:426,image:sA,artist:"Gregor Bailar",photo:776422813,record:421129712,date:"14 Nov 2026",location:"Bunaken, North Sulawesi",alt:"A butterflyfish with a white triangular flank, dark face and yellow fins in open blue water.",marks:"Follow the outline of the white triangle on each side. A dark head and yellow patches above and below frame it.",behavior:"Look out over a steep reef edge. The current carries zooplankton past the slope, drawing schools of butterflyfish high into the water.",tip:"Watch a fish turn. Its broad, flat side almost disappears when it faces you."},{name:"Common lionfish",latin:"Pterois volitans",species:2113,image:_A,artist:"rashidchan",photo:431479588,record:242051130,date:"6 Sep 2024",location:"Manado waters, North Sulawesi",alt:"Two striped lionfish with long dorsal spines and outspread, spotted fins.",marks:"Alternating dark and pale stripes break up the outline. Long spines rise along the back and large pectoral fins fan out to either side.",behavior:"A lionfish can slowly herd a small fish or crustacean into a corner with those broad fins. It does much of its hunting after dark.",tip:"Look for the separate rays at the outer edge of each fan."},{name:"Pacific trumpetfish",latin:"Aulostomus chinensis",species:1875,image:cA,artist:"Jean-Paul Boerekamps",cc0:!0,photo:241718975,record:141138631,date:"15 Oct 2022",location:"Bunaken, North Sulawesi",alt:"A bright yellow trumpetfish with a long tube-shaped snout over branching coral.",marks:"Trace the long body to a narrow tube ending in a small mouth. Color varies widely, even within one fish. This one is yellow.",behavior:"A trumpetfish may hover head down among corals or swim beside a larger fish. Both tactics help it get close enough to suck in prey.",tip:"Check for a tiny barbel at the tip of the lower jaw when the fish turns sideways."},{name:"Bluefin trevally",latin:"Caranx melampygus",species:1652,image:nA,artist:"Ben Costamagna",photo:729414924,record:397674442,date:"6 Sep 2026",location:"Bunaken, North Sulawesi",alt:"A silvery bluefin trevally with blue fins and a deeply forked tail.",marks:"Look for a pointed snout, bright blue fins and a deeply forked tail. Adults carry scattered dark and blue spots along their silver sides.",behavior:"Scan beyond the reef for a passing hunter. Bluefin trevally move from outer reefs and deeper lagoons into channels and shallows to feed.",tip:"The forked tail gives this fish a very different silhouette from the round-tailed coral hind."}];function Jc(t){return t.mode!=="deck"||!t.onDeck?1/0:Math.hypot(t.onDeck.x-Sc.x,t.onDeck.z-Sc.z)}var Rd=t=>Jc(t)<=1.38,Sd=t=>String(t).padStart(2,"0"),us=(t,U)=>`<a target="_blank" rel="noreferrer" href="${t}">${U}</a>`,rA='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>',Fp='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.85" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6"/><path class="plus" d="M10 7v6"/></svg>',up='<svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="1.45" aria-hidden="true"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14"/></svg>';function dA(t){let U=t.closest("dialog");U.classList.add("guideOpen"),U.setAttribute("aria-labelledby","guideTitle"),t.innerHTML=`
  <div class="guideBar" id="guideTitle">${up}<b>Reef fish guide</b><span>Bunaken Island</span></div>
  <div class="guidePages" aria-live="polite" aria-atomic="true"></div>
  <div class="guideBrowse" role="group" aria-label="Choose a fish">
   <button id="guidePrev" aria-label="Previous fish" title="Previous fish (\u2190)">${rA}</button>
   <div class="guideStrip">${Fs.map((_,c)=>`<button data-fish="${c}" aria-label="${_.name}" title="${_.name}"><img src="${_.image}" alt=""><span>${Sd(c+1)}</span></button>`).join("")}</div>
   <button id="guideNext" aria-label="Next fish" title="Next fish (\u2192)">${rA}</button>
  </div>`;let e=t.querySelector(".guidePages"),$=t.querySelectorAll("[data-fish]"),i=0;function a(_){i=(_+Fs.length)%Fs.length;let c=Fs[i];for(let[h,T]of $.entries())T.setAttribute("aria-pressed",h===i);let n=c.cc0?us("https://creativecommons.org/publicdomain/zero/1.0/","CC0 1.0"):us("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0"),o=c.kind?"In this dive":"Guide only",d=document.activeElement?.id==="guideInspect";e.innerHTML=`
   <figure>
    <div class="guideCaption"><span class="guideRegion">North Sulawesi</span><span class="guideName">${c.name}</span><span>${Sd(i+1)} / ${Sd(Fs.length)}</span></div>
    <button id="guideInspect" type="button">
     <img class="guidePhoto" src="${c.image}" alt="${c.alt}">
     <span>${Fp}</span>
    </button>
    <figcaption>
     <b>${c.location}</b> \xB7 ${c.date}<br>
     ${us("https://www.inaturalist.org/photos/"+c.photo,(c.cc0?"":"\xA9 ")+c.artist)} \xB7 ${n}
    </figcaption>
   </figure>
   <article>
    <div class="guideTag ${c.kind?"inDive":""}">${o}</div>
    <h3>${c.name}</h3>
    <i lang="la">${c.latin}</i>
    <h4>Field marks</h4><p>${c.marks}</p>
    <h4>Where to look</h4><p>${c.behavior}</p>
    <p class="guideTip">${c.tip}</p>
    <div class="guideSources">${us("https://www.inaturalist.org/observations/"+c.record,"iNaturalist record")} \xB7 ${us("https://fishesofaustralia.net.au/home/species/"+c.species,"Fishes of Australia")}</div>
   </article>`;let H=t.querySelector("#guideInspect");function r(){let h=e.classList.contains("enlarged");H.title=h?"Back to notes":"Enlarge photo",H.setAttribute("aria-label",H.title+" \xB7 "+c.alt)}H.onclick=()=>{e.classList.toggle("enlarged"),r(),U.scrollTop=0},r(),d&&H.focus({preventScroll:!0}),U.scrollTop=0}function s(_){_.altKey||_.ctrlKey||_.metaKey||_.shiftKey||(_.key==="ArrowLeft"||_.key==="ArrowRight")&&(_.preventDefault(),a(i+(_.key==="ArrowLeft"?-1:1)))}t.querySelector("#guidePrev").onclick=()=>a(i-1),t.querySelector("#guideNext").onclick=()=>a(i+1);for(let[_,c]of $.entries())c.onclick=()=>a(_);return U.addEventListener("keydown",s),a(0),()=>{U.removeEventListener("keydown",s),U.classList.remove("guideOpen"),U.removeAttribute("aria-labelledby")}}var se=(t,U)=>'<a href="'+t+'" target="_blank" rel="noreferrer">'+U+"</a>",kp=se("https://creativecommons.org/publicdomain/zero/1.0/","CC0"),Di=(t,U,e,$=kp)=>"<li>"+t+" \xB7 "+se("https://freesound.org/people/"+t+"/sounds/"+U+"/",e)+" \xB7 "+$+"</li>";function HA(){return`<article class="sources">
    <h3>Scuba breathing and boat entry</h3>
    <p>We cut, filtered and mixed four dive recordings with a breath performed through a funnel. We adjusted its pitch and timing to follow the airflow. We layered boat and water recordings to follow the tank, mask, fins and resurfacing. Timing reference from ${se("https://www.dvidshub.net/video/323036/eod-divers-utilize-ccb-dive-ops","DVIDS, 01:55\u201302:06")}. No footage or soundtrack from the reference is included.</p>
    <ul>
    ${Di("klankbeeld","734301","240426 Scuba diving breathing apparatus bubbles 02",se("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0"))}
    ${Di("timsc","274491","Under water sounds while scuba diving")}
    ${Di("sbvitug","634225","Scuba_bubbles.mp3")}
    ${Di("TheScarlettWitch89","414940","Scuba Diver Breathing.m4a",se("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0"))}
    ${Di("davi-sh","490661","Underwater scuba diver")}
    ${Di("Nox_Sound","585744","Foley_Natural_Water_Jump_Mono.wav")}
    ${Di("Mixigodo","553563","Diver going underwater")}
    </ul>
    <h3>Ocean soundscapes</h3>
    <p>We filtered and mixed excerpts from seven hydrophone recordings from Monterey Bay, the Florida Keys and the Hawaiian Islands. The kelp forest uses recordings from elsewhere in Monterey Bay. Other sites use audio from similar habitats.</p>
    <p lang="en">NOAA Office of National Marine Sanctuaries and U.S. Navy (2020). ${se("https://doi.org/10.25921/saca-sp25","SanctSound Raw Passive Acoustic Data")}. NOAA NCEI. Accessed 2026-12-29.</p>
    <h3>Seafloor specimens</h3>
    <p>We simplified and colored seven public domain scans from the ${se("https://3d.si.edu/corals","Smithsonian National Museum of Natural History")} and The Hydrous. Colors and placement are estimates. At Bunaken Island, look left for a blue sea star and right for a bullmouth helmet shell in the sandy channel.</p>
    <p>USNM 74947, 1174917, 47056, 81450, 93379, E15868, 1127926.</p>
    <h3>Bunaken fish guide</h3>
    <p>Find the yellow field guide beside the wheel. Each of the eight photographs links to its photographer, license and local observation. The guide distinguishes fish in the simulation from other species seen in the region.</p>
    <h3>Swimming motion</h3>
    <p>Rico Singleton \xB7 ${se("https://commons.wikimedia.org/wiki/File:Shark_diving.webm","Shark diving")} \xB7 ${se("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0")}. We measured tail beats frame by frame in footage from Nassau. We calibrated our models using these measurements and studies of ${se("https://par.nsf.gov/servlets/purl/10328655","Caribbean reef sharks")} and ${se("https://spo.nmfs.noaa.gov/sites/default/files/pdf-content/1982/804/webb.pdf","leopard sharks")}.</p>
    <p>Alexander R. Jenner \xB7 ${se("https://commons.wikimedia.org/wiki/File:Hawksbill_Turtle_on_the_GBR.webm","Hawksbill Turtle on the GBR")} \xB7 ${se("https://creativecommons.org/licenses/by-sa/4.0/","CC BY-SA 4.0")}. We estimated flipper stroke rates from hawksbill footage and modeled stroke phases using a ${se("https://pmc.ncbi.nlm.nih.gov/articles/PMC9622894/","green turtle study")}. Both videos were used only for analysis.</p>
    <h3>Maps and depth surveys</h3>
    <p>${se("https://doi.org/10.1029/2019EA000658","SRTM15+")} \xB7 GMT \xB7 ${se("https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/","Natural Earth")}. The kelp forest uses measured seafloor depths from ${se("https://cmgds.marine.usgs.gov/data/csmp/OffshoreMonterey/metadata/Bathymetry_2m_OffshoreMonterey_metadata.faq.html","USGS Offshore Monterey")}.</p>
    <p class="note">All simulation assets are available offline. You need an internet connection to open these source links.</p>
  </article>`}var Xd="dive-atlas/survey/1";function mt(t,U){if(!t)throw new Error(U)}var pa=(t,U,e)=>Number.isFinite(t)&&t>=U&&t<=e;function hA(t){mt(Array.isArray(t)&&t.length>=2&&t.length<=5e4,"Use a profile with 2 to 50,000 samples.");let U=-1;return t.map((e,$)=>(mt(Array.isArray(e)&&e.length===2&&pa(e[0],0,86400)&&e[0]>U&&pa(e[1],0,500),"Check sample "+($+1)+". Times must increase and depths must be in meters."),U=e[0],[U,e[1]]))}function Cp(t){let U=t.trim().split(/\r?\n/).filter(s=>s.trim()),e=s=>s.split(/[,;\t]/).map(_=>_.trim().replace(/^"(.*)"$/,"$1").trim()),$=e(U[0]||"").map(s=>s.toLowerCase().replace(/[\s_()[\]]/g,"")),i=$.findIndex(s=>["time","times","elapsed","elapseds","seconds","\u65F6\u95F4","\u65F6\u95F4\u79D2","\u79D2"].includes(s)),a=$.findIndex(s=>["depth","depthm","\u6DF1\u5EA6","\u6DF1\u5EA6\u7C73"].includes(s));return i!==-1&&a!==-1?U.shift():(i=0,a=1),hA(U.map(s=>{let _=e(s),c=_[i]||"",n=c.split(":");return[n.length<=3&&n.every((H,r)=>/^\d+(\.\d+)?$/.test(H)&&(!r||+H<60))?n.reduce((H,r)=>H*60+Number(r),0):NaN,/^\d+(\.\d+)?$/.test(_[a])?Number(_[a]):NaN]}))}function AA(t,U){let e=0,$=t.length-1;for(;$-e>1;){let c=e+$>>1;t[c][0]<=U?e=c:$=c}let[i,a]=t[e],[s,_]=t[$];return a+(_-a)*Math.max(0,Math.min(1,(U-i)/(s-i)))}function lA(t,U){mt(t?.schema===Xd&&t.site===U,"Choose a field survey JSON file for this site. Simulated dive logs cannot be imported.");let e=hA(t.profile),$=(a,s)=>typeof a=="string"&&a.trim()&&a.length<=s&&!/[\u0000-\u0008]/.test(a);mt($(t.source,150),"Enter the creator or data source."),mt(typeof t.date=="string"&&/^\d{4}-\d\d-\d\d$/.test(t.date)&&Number.isFinite(Date.parse(t.date))&&new Date(t.date).toISOString().slice(0,10)===t.date,"Enter a valid survey date."),mt(["private","CC BY 4.0","CC0 1.0"].includes(t.license)&&t.consent===!0,"Select a license and confirm that you have permission to use this record."),mt(pa(t.offset,-86400,86400),"Enter a video offset between \u221286,400 and 86,400 seconds."),mt(Array.isArray(t.observations)&&t.observations.length<=300,"A survey can have up to 300 observations.");let i=t.observations.map(a=>(mt(pa(a?.time,e[0][0],e.at(-1)[0])&&$(a.note,280),"Check that each observation falls within the profile and has a note of 1 to 280 characters."),{time:a.time,depth:+AA(e,a.time).toFixed(2),note:a.note.trim()}));return{schema:Xd,site:U,source:t.source.trim(),date:t.date,license:t.license,consent:!0,offset:t.offset,profile:e,observations:i}}function Gd(t){return Math.floor(t/60)+" min "+(t%60).toFixed(1)+" s"}function TA(t,U){t.innerHTML=`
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
  </section>`;let e=t.querySelector(".record-input"),$=P=>e.querySelector("[data-"+P+"]"),i=e.querySelector("video"),a=$("slider"),s=$("offset"),_,c=0,n=[],o=[],d,H,r;function h(){i.pause(),i.removeAttribute("src"),i.load(),i.hidden=!0,_&&URL.revokeObjectURL(_),_=null,$("sync").textContent=""}function T(P,D=!0){r=Math.min(H,Math.max(d,P));let b=400*(r-d)/(H-d),m=e.querySelector("line");if(m.setAttribute("x1",b),m.setAttribute("x2",b),a.value=r,$("read").textContent=Gd(r)+" \xB7 "+AA(n,r).toFixed(2)+" m",D&&_&&Number.isFinite(i.duration)){let O=r-s.valueAsNumber,K=pa(O,0,i.duration);$("sync").textContent=K?"Video synced to profile":"Selected time is outside the video",K?i.currentTime=O:i.pause()}}let A=e.querySelector("svg");A.onclick=P=>T(d+(H-d)*(P.clientX-A.getBoundingClientRect().left)/A.clientWidth),a.oninput=()=>T(+a.value),s.oninput=()=>T(r),$("video").onchange=P=>{let D=P.target.files[0];D&&(h(),i.src=_=URL.createObjectURL(D),i.hidden=!1,P.target.value="")},i.onloadedmetadata=()=>{_&&T(r)},i.onerror=()=>{_&&($("sync").textContent="This browser cannot play the video. Try another format.")},i.ontimeupdate=()=>{let P=i.currentTime+s.valueAsNumber;_&&pa(P,d,H)&&!i.seeking&&(T(P,!1),$("sync").textContent="Video synced to profile")};function l(){let P=$("notes");P.replaceChildren();for(let D of o){let b=document.createElement("div"),m=document.createElement("button"),O=document.createElement("button");O.type=m.type="button",m.textContent=Gd(D.time)+" \xB7 "+D.note,m.onclick=()=>{i.pause(),T(D.time)},O.textContent="Delete",O.onclick=()=>{o=o.filter(K=>K!==D),l()},b.append(m,O),P.append(b)}}return $("add").onclick=()=>{let P=$("note").value.trim();if(!P){$("note").focus();return}if(o.length>=300){$("result").textContent="A survey can have up to 300 observations.";return}o.push({time:Math.max(d,Math.min(H,+r.toFixed(3))),note:P}),o.sort((D,b)=>D.time-b.time),$("note").value="",l()},$("file").onchange=async P=>{let D=P.target.files[0];if(!D)return;let b=++c;P.target.value="";try{mt(D.size<=4*1024*1024,"Choose a CSV or JSON file no larger than 4 MB.");let m=await D.text();if(b!==c)return;let O=/\.json$/i.test(D.name)?lA(JSON.parse(m),U.id):{profile:Cp(m)};h(),n=O.profile,o=O.observations||[];for(let p of["source","date","note","license"])$(p).value=O[p]??(p==="license"?"private":"");$("consent").checked=!1,$("result").textContent="",s.value=O.offset??0,a.min=d=n[0][0],a.max=H=n.at(-1)[0];let K=n.reduce((p,B)=>Math.max(p,B[1]),0),I=n.map(([p,B])=>(400*(p-d)/(H-d)).toFixed(2)+" "+(3+84*B/(K||1)).toFixed(2));A.querySelector("path").setAttribute("d","M"+I.join(" L")+" L400 0 L0 0 Z"),$("info").textContent=n.length+" samples \xB7 Max depth "+K+" m \xB7 "+Gd(H-d),$("editor").hidden=!1,l(),T(d)}catch(m){$("info").textContent=m instanceof SyntaxError?"Invalid JSON file.":m.message}},$("save").onclick=()=>{try{mt(!$("note").value.trim(),"Add or clear your pending note before exporting.");let P=lA({schema:Xd,site:U.id,profile:n,observations:o,source:$("source").value,date:$("date").value,license:$("license").value,consent:$("consent").checked,offset:s.valueAsNumber},U.id),D=document.createElement("a");D.download="survey-"+U.id+"-"+P.date+".json",D.href=URL.createObjectURL(new Blob([JSON.stringify(P)],{type:"application/json"})),D.click(),setTimeout(()=>URL.revokeObjectURL(D.href),3e4),$("result").textContent="Survey exported. Review your notes and credits before sharing."}catch(P){$("result").textContent=P.message}},()=>{c++,h(),e.remove()}}var J0=t=>document.getElementById(t),DU=(t,U)=>J0(t).onclick=U,PU=(t,U)=>J0(t).textContent=U,St=J0("panel"),BA=Eh(Nh,eA),v0,UU,q0,Te=!1,j$=!1,st=!1,Ka=performance.now(),gc=0,ks=1,Qc=[],Bi=[],Mc=!1,ma,Oa=0,Vc=new Set,Vt={x:0,y:0},Ec=new Map,Ra=Yl(),bA;function pA(t,U,e=.0026*Ra.sensitivity){if(!v0.canSwitch())return;let $=v0.viewer;$.yaw+=t*e,$.pitch=V0($.pitch-U*e,-1.52,1.52)}var Ga=Nl(J0("look"),()=>Te&&!st,pA,Qs),Xa,pi="clear",IA;J0("preview").append(J0("ocean"));try{Xa=gl(J0("ocean"))}catch(t){throw PU("boot","WebGL 2 is unavailable. Enable hardware acceleration or try a recent version of Chrome or Safari."),t}try{Bi=JSON.parse(localStorage.getItem("da.logs.v1")||"[]")}catch{}var xd=t=>[Math.floor(t/60),Math.floor(t%60)].map(U=>String(U).padStart(2,"0")).join(":"),Jp=t=>(Math.round(t/Math.PI*180)%360+360)%360;document.querySelectorAll("[data-icon]").forEach(t=>t.insertAdjacentHTML("afterbegin",hr(t.dataset.icon)));var gp=Wl(J0("map"),t=>{!Te&&!st&&OA(t)}),Wc={clear:"Clear",rain:"Rain",storm:"Storm"};function qc(){cancelAnimationFrame(IA),IA=requestAnimationFrame(()=>{!Te&&v0&&J0("preview").clientWidth&&(Xa.resize(),v0.tick(0,{},!1))})}sc.onLoad=qc;sc.onProgress=t=>{!Te&&(t.startsWith("data:image/jpeg")||/\.jpg(?:\?|$)/i.test(t))&&qc()};function fd(){UU.weather=pi,Ts(UU,Ra),PU("vis",Math.round(o$(UU,UU.spawn.depth)));for(let t of J0("weather").children)t.setAttribute("aria-pressed",t.dataset.sky===pi);qc()}function Cs(t){v0?.dispose(),UU={...t,weather:pi},Ts(UU,Ra),v0=gh(UU,Xa),q0=v0.d,PU("name",t.name),PU("eng",t.kind),PU("place",t.country+"  /  "+t.region),PU("flow",t.flow.toFixed(2)),PU("temp",t.temp),PU("ordinal",String(re.findIndex(U=>U.id===t.id)+1).padStart(2,"0")+" / "+String(re.length).padStart(2,"0")),PU("position",El(t)),J0("start").firstChild.nodeValue=v0.vessel?"Start on boat":"Start dive",gp(UU),fd(),Ka=performance.now()}function OA(t){t.id!==UU.id&&Cs(t),window.history.replaceState(null,"","#"+UU.id)}function Ld(t){let U=re.findIndex(e=>e.id===UU.id);OA(re[(U+t+re.length)%re.length])}DU("settings",()=>{b$(UU.name+" \xB7 "+Wc[pi],"Settings",'<div class="tuning"></div><div class="buttons"><button id="apply" class="primary">Done</button><button id="surface" class="outline">Start at surface</button></div>'),lr(St.querySelector(".tuning"),UU,Ra,fd),v0.vessel&&(J0("surface").insertAdjacentHTML("afterend",'<button id="underwater" class="outline">Start underwater</button>'),DU("underwater",()=>Sa("underwater"))),DU("apply",qt),DU("surface",()=>Sa("surface"))});DU("prev",()=>Ld(-1));DU("next",()=>Ld(1));for(let t of J0("weather").children)t.onclick=()=>{pi=t.dataset.sky,fd()};onhashchange=()=>{let t=re.find(U=>U.id===location.hash.slice(1));t&&!Te&&!st&&t.id!==UU.id&&Cs(t)};function xa(){J0("sound").innerHTML=hr(j$?"off":"on"),J0("sound").setAttribute("aria-pressed",!j$),BA.enable(Mc&&!j$&&!st&&!document.hidden)}DU("sound",()=>{j$=!j$,xa()});function gs(){Vc.clear(),Ec.clear(),Vt.x=Vt.y=0,J0("stick").firstChild.style.transform="",document.querySelectorAll(".pressed").forEach(t=>t.classList.remove("pressed"))}function qt(){ma?.(),ma=null,St.close(),st=!1,Ka=performance.now(),gs(),xa(),Te&&Ga.engage()}function b$(t,U,e){ma?.(),ma=null,gs(),st=!0,Ga.release(),xa(),J0("dialogBody").innerHTML='<div class="eyebrow">'+t+"</div><h2>"+U+"</h2>"+e,St.open||St.showModal(),St.scrollTop=0}DU("close",qt);St.oncancel=t=>{t.preventDefault(),qt()};St.onclick=t=>{if(t.target===St){let U=St.getBoundingClientRect();(t.clientX<U.left||t.clientX>U.right||t.clientY<U.top||t.clientY>U.bottom)&&qt()}};var KA='<p class="note">Simulation only. Conditions, gas supply and nitrogen loading are estimates. Do not use this simulation for dive planning, training or navigation.</p>',mA="Walk to the helm to read the reef fish guide. Press E to interact. At the yellow-edged seat on the right, press E to sit, then E again to roll back. X stands up. At the surface, swim to the yellow ladder and press E to climb aboard.",SA=`<p>At Bunaken Island, start on deck. ${mA} For a different entry, open Settings on the map.</p>
 <div class="row"><span>Walk or swim</span><b>WASD</b></div>
 <div class="row"><span>Look around</span><b>Mouse or arrow keys</b></div>
 <div class="row"><span>Interact / stand up</span><b>E / X</b></div>
 <div class="row"><span>Inflate / vent BCD</span><b>Space / C</b></div>
 <div class="row"><span>Dive light / hide gauges</span><b>F / H</b></div>
 <div class="row"><span>Particles / brightness</span><b>[ ] / \u2212 =</b></div>
 <div class="row"><span>Explore / return to diver</span><b>V</b></div>
 <div class="row"><span>Pause</span><b>Esc or P</b></div>
 <p><b>Immersion</b> \xB7 Breathing and ear equalization are automatic. A series of kicks gradually deepens and speeds up breathing. Rest to recover. Air use increases with depth. Vent the BCD, look down and kick to descend. Tap Space to add small amounts of air.</p>
 <p><b>Explore</b> \xB7 Fly with WASD. Use Space to rise and C to descend. Hold Shift for speed or Alt for a close look. Your diver stays in place while the reef keeps moving. You can observe wildlife without disturbing it. Press V to return.</p>
 <p>Esc releases the pointer. Click Resume to recapture it, or drag to look around. The simulation starts with a 12 L tank at 200 bar. End a dive from the pause menu to see your depth profile.</p>`+KA,RA=()=>b$("FIELD SOURCES","Recordings and specimens",HA());DU("credits",RA);DU("help",()=>{b$("FIELD MANUAL","Controls",SA+'<button id="manualCredits" class="outline">Credits</button>'),DU("manualCredits",RA)});var Qp={hole:["Caribbean reef sharks, bluestriped grunts and French angelfish","https://www.travelbelize.org/attraction/blue-hole/"],kelp:["leopard sharks, blue rockfish and se\xF1orita wrasses","https://www.montereybayaquarium.org/animals-the-ocean/ecosystems/kelp-forest"],wreck:["longfin batfish and goldband fusiliers","https://fishesofaustralia.net.au/home/species/542"],anemone:["ocellaris clownfish, coral hinds and anthias","https://doi.org/10.1007/s10641-010-9606-0"],reef:["hawksbill turtles, bluestriped grunts and French angelfish","https://naturalhistory.si.edu/research/ccre"]},PA=(t,U)=>'<a href="'+t+'" target="_blank" rel="noreferrer">'+U+"</a>";function Mp(){let[t,U]=Qp[UU.id];b$(UU.kind,UU.name,(v0.vessel?"<p>"+mA+"</p>":"")+"<p>"+UU.brief+'</p><div class="row"><span>Entry</span><b>'+(v0.vessel?"Boat \xB7 backward roll":UU.spawn.depth+" m \xB7 neutral buoyancy")+'</b></div><div class="row"><span>Temp / visibility / current</span><b>'+UU.temp+" \xB0C \xB7 "+Math.round(o$(UU,UU.spawn.depth))+" m \xB7 "+UU.flow+" m/s</b></div><p>Look for "+t+".</p><b>"+UU.coverage+"</b>"+(UU.id==="kelp"?'<div id="survey"></div>':"")+"<p>"+UU.survey+" "+UU.accuracy+'</p><p class="note">Fish locations and numbers, weather, temperature and currents are simulated. No live data is used. '+PA(UU.source,"Site source")+"\u2002"+PA(U,"Wildlife source")+"</p>"+KA+'<div class="buttons"><button class="primary" id="begin">Start dive</button><button class="outline" id="submit">Add field notes</button></div>'),UU.id==="kelp"&&tA(J0("survey"),UU),v0.vessel&&PU("begin","Start on boat"),DU("begin",()=>Sa()),DU("submit",GA)}function GA(){b$("FIELD NOTES",UU.name,'<div id="records"></div>'),ma=TA(J0("records"),UU)}DU("brief",Mp);function Ep(t){let U=t.profile,e=U.reduce((i,a)=>Math.max(i,a),1),$=U.map((i,a)=>(a?"L":"M")+(a*400/Math.max(1,U.length-1)).toFixed(1)+","+(i*78/e+4).toFixed(1)).join(" ");return'<svg class="profile" viewBox="0 0 400 90" preserveAspectRatio="none"><path d="'+$+' L400 0H0Z" fill="#7effe218"/><path d="'+$+'" stroke="#85ffdf" stroke-width="2" fill="none"/></svg>'}function XA(t){return'<div class="row"><b>'+re.find(U=>U.id===t.site)?.name+(Wc[t.weather]?" \xB7 "+Wc[t.weather]:"")+(t.waveHeight?" \xB7 "+t.waveHeight+" m waves":"")+"</b><small>"+new Date(t.date).toLocaleString("en",{dateStyle:"medium",timeStyle:"short"})+"</small></div>"+Ep(t)+'<div class="row"><span>'+xd(t.time)+"</span><span>Max depth "+t.depth+" m</span><span>Air used "+t.gas+" bar</span></div>"}DU("logs",()=>{b$("LOCAL HISTORY","Dive log",'<p class="note">This browser keeps your 30 most recent simulated dives on this device.</p>'+(Bi.length?Bi.map(XA).join(""):"<p>Finish your first dive to see your depth profile, time underwater and air use here.</p>")+'<div class="buttons"><button class="outline" id="submit">Add field notes for '+UU.name+"</button></div>"),DU("submit",GA)});function Sa(t){Te||(t==="surface"?v0.surfaceStart():t==="explore"?v0.switchView():v0.vessel&&t!=="underwater"&&v0.boatStart(),Te=!0,Mc=!0,Qc=[q0.depth],gc=0,ks=1,Oa=0,document.body.prepend(J0("ocean")),Xa.resize(),PU("tuningStatus",""),J0("game").dataset.mode=q0.mode||"swim",J0("menu").hidden=!0,J0("game").hidden=!1,J0("game").classList.remove("minimal"),J0("torch").classList.remove("active"),PU("area",UU.name+" \xB7 "+Wc[pi]),qt(),v0.tick(0,{},!0),ud(),Ka=performance.now())}DU("start",()=>Sa());DU("explore",()=>Sa("explore"));function Fd(){!Te||st||!v0.switchView()||(gs(),v0.tick(0,{},!0),ud(),Ka=performance.now())}DU("switchMode",Fd);function xA(t){if(!q0.elapsed&&(v0.viewer.explore||q0.onDeck)){Te=!1,Mc=!1,J0("game").hidden=!0,J0("menu").hidden=!1,J0("preview").append(J0("ocean")),Cs(UU),qt();return}let U={site:UU.id,weather:pi,waveHeight:bt(UU),date:Date.now(),time:q0.elapsed,depth:q0.maxDepth.toFixed(1),gas:(200-q0.bar).toFixed(1),profile:Qc.concat([+q0.depth.toFixed(2)])};Bi.unshift(U),Bi=Bi.slice(0,30);try{localStorage.setItem("da.logs.v1",JSON.stringify(Bi))}catch{}Te=!1,Mc=!1,J0("game").hidden=!0,J0("menu").hidden=!1,J0("preview").append(J0("ocean")),Cs(UU),b$("DIVE LOG",t,XA(U)+'<div class="buttons"><button id="again" class="primary">Dive again</button><button class="outline" id="return">Back to map</button></div>'),DU("again",()=>Sa()),DU("return",qt)}var DA=()=>j$?"Unmute":"Mute";function Qs(){if(!Te||st)return;let t=v0.viewer.explore,U='<div class="row"><span>'+UU.name+"\u2002"+xd(q0.elapsed)+"</span><b>"+q0.depth.toFixed(1)+" m \xB7 "+q0.bar.toFixed(1)+' bar</b></div><div class="row"><span>Oxygen / ambient pressure</span><b>'+q0.ppo2.toFixed(2)+" / "+q0.pressure.toFixed(2)+' bar</b></div><div class="row"><span>Ventilation / net buoyancy</span><b>'+q0.rmv.toFixed(1)+" L/min \xB7 "+q0.buoyancy.toFixed(2)+' kg</b></div><div class="row"><span>Current / bottom clearance</span><b>'+Math.hypot(v0.flow.x,v0.flow.z).toFixed(2)+" m/s \xB7 "+q0.clearance.toFixed(1)+" m</b></div>",e=t?"Explore paused":"Dive paused",$=t?"<p>Your diver is resting at "+q0.depth.toFixed(1)+" m. The camera is at "+v0.viewer.depth.toFixed(1)+" m. Your dive time and gas supply are unchanged.</p>":U;b$("OCEAN",e,$+'<div class="buttons"><button class="primary" id="resume">Resume</button><button class="outline" id="end">End dive</button><button class="outline" id="toggleSound">'+DA()+'</button></div><div class="tuning"></div><details><summary style="margin-top:24px;cursor:pointer">Controls</summary>'+SA+"</details>"),!q0.elapsed&&(t||q0.onDeck)&&PU("end","Back to map"),v0.canSwitch()&&(J0("resume").insertAdjacentHTML("afterend",'<button id="viewMode" class="outline">'+(t?"Return to diver":"Explore")+"</button>"),DU("viewMode",()=>{qt(),Fd()})),lr(St.querySelector(".tuning"),UU,Ra,()=>{}),DU("resume",qt),DU("end",()=>xA("Dive complete")),DU("toggleSound",()=>{j$=!j$,PU("toggleSound",DA()),xa()})}DU("pause",Qs);function fA(){v0.viewer.explore||q0.mode&&q0.mode!=="swim"||(v0.lamp=!v0.lamp,J0("torch").classList.toggle("active",v0.lamp))}DU("torch",fA);function Js(t=!1){return!Te||st||v0.viewer.explore||!v0.vessel?!1:!t&&Rd(q0)?(b$("Bunaken Island","Reef fish guide",'<div id="fieldGuide"></div>'),ma=dA(J0("fieldGuide")),!0):v0.vessel.interact(t)?(gs(),gc=0,!0):!1}DU("interact",()=>Js());DU("standUp",()=>Js(!0));J0("look").addEventListener("pointerdown",t=>{t.button===0&&Ga.locked()&&Js()});addEventListener("keydown",t=>{if(st){St.classList.contains("guideOpen")&&t.code==="KeyE"&&!t.repeat&&(t.preventDefault(),qt());return}if(!Te){!t.repeat&&(t.code==="ArrowRight"||t.code==="ArrowLeft")&&(t.preventDefault(),Ld(t.code==="ArrowRight"?1:-1));return}if(t.code==="Escape"||t.code==="KeyP"){t.preventDefault(),Qs();return}if((t.code==="Space"||t.code.startsWith("Arrow"))&&t.preventDefault(),t.repeat||t.ctrlKey||t.metaKey)return;if(t.code==="KeyV"){Fd();return}let U=Zl(UU,Ra,t.code);if(U){t.preventDefault(),PU("tuningStatus",U),clearTimeout(bA),bA=setTimeout(()=>PU("tuningStatus",""),1550);return}if(t.code==="KeyE"||t.code==="Enter"){t.preventDefault(),Js();return}if(t.code==="KeyX"){Js(!0);return}t.code==="KeyF"&&fA(),t.code==="KeyH"&&J0("game").classList.toggle("minimal"),Vc.add(t.code)});addEventListener("keyup",t=>Vc.delete(t.code));addEventListener("blur",()=>{gs(),Qs()});document.onvisibilitychange=()=>{document.hidden&&Qs(),xa()};var Re=t=>Vc.has(t)||[...Ec.values()].includes(t);for(let t of document.querySelectorAll("[data-act]"))t.onpointerdown=U=>{t.setPointerCapture(U.pointerId),Ec.set(U.pointerId,t.dataset.act),t.classList.add("pressed")},t.onlostpointercapture=U=>{Ec.delete(U.pointerId),t.classList.remove("pressed")};function LA(t,U,e){let $,i,a;t.onpointerdown=s=>{$!=null||t===J0("look")&&Ga.locked()||($=s.pointerId,i=s.clientX,a=s.clientY,t.setPointerCapture($),U(0,0,i,a))},t.onpointermove=s=>{$===s.pointerId&&(U(s.clientX-i,s.clientY-a,s.clientX,s.clientY),i=s.clientX,a=s.clientY)},t.onlostpointercapture=s=>{s.pointerId===$&&($=null,e?.())}}LA(J0("look"),(t,U)=>{!Ga.locked()&&!st&&pA(t,U,.005)});LA(J0("stick"),(t,U,e,$)=>{let i=J0("stick").getBoundingClientRect(),a=e-i.left-i.width/2,s=$-i.top-i.height/2,_=Math.max(36,Math.hypot(a,s));Vt.x=a/_,Vt.y=-s/_,J0("stick").firstChild.style.transform="translate("+Vt.x*36+"px,"+-Vt.y*36+"px)"},()=>{Vt.x=Vt.y=0,J0("stick").firstChild.style.transform=""});function Wp(t){let U=v0.viewer;v0.canSwitch()&&(U.yaw+=(Re("ArrowRight")-Re("ArrowLeft"))*1.33*t,U.pitch=V0(U.pitch+(Re("ArrowUp")-Re("ArrowDown"))*t,-1.52,1.52));let e=Vt.y+Re("KeyW")-Re("KeyS"),$=Vt.x+Re("KeyD")-Re("KeyA"),i=Re("Space"),a=Re("KeyC")||Re("KeyQ");return U.explore?{forward:e,strafe:$,lift:i-a,fast:Re("ShiftLeft")||Re("ShiftRight"),slow:Re("AltLeft")||Re("AltRight")}:{forward:e,strafe:$,inflate:i,vent:a}}function Vp(){let t=v0.viewer.mode||"swim",U=t==="deck"&&Rd(q0),{action:e,distance:$,dir:i}=v0.viewer.explore?{}:v0.vessel?.info()||{},a=U?"Read fish guide":e,s=t==="swim"&&q0.impactAge<2.8;J0("game").dataset.mode=t,J0("game").classList.toggle("recovering",s),J0("entryPanel").hidden=s||!a&&t!=="deck",J0("interact").hidden=!a,J0("standUp").hidden=t!=="seat",J0("interact").lastElementChild.textContent=a||"";let c=t==="deck"&&Jc(q0)<$?"Fish guide \xB7 "+Jc(q0).toFixed(1)+" m":"Starboard seat \xB7 "+$?.toFixed(1)+" m";PU("deckNote",t==="deck"&&!U?c:t==="seat"?"Seated":"");let n="";if(!s&&v0.vessel&&t==="swim"&&!a&&q0.depth<1.45&&$<18){let o=Math.round(i*180/Math.PI);n=["\u2191","\u2197","\u2192","\u2198","\u2193","\u2199","\u2190","\u2196"][(Math.round(o/45)+8)%8]+" Ladder \xB7 "+$.toFixed(1)+" m",$<1.24&&q0.depth>.82&&(n+=" \xB7 Surface to climb")}return PU("ladder",n),s||!!a}function ud(){let t=v0.viewer,U=!!t.explore,e=Vp();J0("switchMode").hidden=!v0.canSwitch(),J0("switchMode").lastElementChild.textContent=U?"Return to diver":"Explore",J0("flight").hidden=!U,J0("pad").firstElementChild.textContent=U?"Up":"BCD +",J0("pad").lastElementChild.textContent=U?"Down":"BCD \u2212";let $=Jp(t.yaw);if(PU("bearing",["N","NE","E","SE","S","SW","W","NW"][Math.round($/45)%8]+"  "+String($).padStart(3,0)+"\xB0"),J0("ticks").style.backgroundPositionX=-$*1.2+"px",U){PU("cameraDepth",t.depth.toFixed(1)+" m"),PU("travel",t.travel.toFixed(1)+" m/s"),PU("hint",t.edge?"Edge of the dive site \xB7 Turn back":"");return}PU("depth",q0.depth.toFixed(1)),PU("bar",q0.bar.toFixed(1)),PU("ndl",q0.ndl>=99?"99+":q0.ndl),PU("timer",xd(q0.elapsed)),J0("air").style.width=q0.bar/2+"%",J0("lungs").firstChild.style.width=V0(100*(q0.lungs-1.5)/4,2,100)+"%",PU("detail","BCD "+q0.bcd.toFixed(1)+" L\u2002"+(q0.ascent>=0?"Up ":"Down ")+Math.abs(q0.ascent).toFixed(1)+" m/min\u2002"+(q0.inhale>0?"Inhale":"Exhale")+" "+Math.round(q0.bpm)+" breaths/min");let i=q0.alerts.slice();v0.haze>.085&&i.push("Stirred-up sand \xB7 Reduced visibility"),v0.edge&&i.push("Edge of the dive site \xB7 Turn back"),PU("warning",i.join(" \xB7 "));let a="";q0.mode==="deck"&&!e?a="WASD to walk \xB7 Fish guide at the helm \xB7 Yellow-edged seat on the right":e||q0.mode&&q0.mode!=="swim"?a="":q0.depth<.35?a="Surface \xB7 Hold C, look down and kick to descend \xB7 Esc to pause":q0.elapsed<6?matchMedia("(pointer:coarse)").matches?a="Left stick to swim \xB7 Drag to look around":a=Ga.fallback?"Move the mouse to look \xB7 Click to recapture \xB7 Esc to pause":"Mouse to look \xB7 W to swim \xB7 Esc to pause":q0.elapsed<11&&(a="Tap Space or C to adjust buoyancy \xB7 Breathing and ears are automatic"),PU("hint",a)}function FA(t){let U=(t-Ka)*.001,e=V0(U,0,.25);if(Ka=t,Te&&!st&&!document.hidden){let $=Wp(e);v0.tick(e,$,!0),BA.tick(v0.viewer,$,UU),t>=gc&&(ud(),gc=t+80),q0.elapsed>=Qc.length&&Qc.push(+q0.depth.toFixed(2)),q0.outOfGas&&xA("Out of air"),Oa=U>.043?Oa+1:Math.max(0,Oa-1),Oa>24&&ks>.61&&(ks*=.8,Xa.resize(ks),Oa=0)}requestAnimationFrame(FA)}addEventListener("resize",()=>Te?Xa.resize(ks):qc());Cs(re.find(t=>t.id===location.hash.slice(1))||re[0]);xa();J0("boot").hidden=!0;requestAnimationFrame(FA);})();
